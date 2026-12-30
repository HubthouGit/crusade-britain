<script>
/* CB Developer Quests - v68 slice: CB66 bark / boss-intro triggers + shared bark queue.
   Slice for CB Developer to fold into v68. Not a build; no version minted.
   Appended after the CB66 block. Wraps public APIs and DOM writes only; no existing line edited.
   ON by default; kill-switch ?barktriggers=0.
   Canon locked: no new lines. Every text shown comes from the CB66 PACK or existing #cb24bark output.
   The gate reads live game state itself at enqueue, at display and every frame. Caller flags are extra only. */
(function () {
  'use strict';
  var root = window;
  var qs = '';
  try { qs = location.search || ''; } catch (e) {}
  var ENABLED = !/[?&]barktriggers=0(&|$)/.test(qs);
  var VERSION = 'v68-slice-bark-triggers';

  var CFG = {
    pollMs: 100,
    holdMs: 3400,            // CB66 caption hold (caption(), v67 line 29780)
    cb24DefaultMs: 2600,     // CB24 default pill time (v67 line 6541)
    postSilenceQuietMs: 500, // CB Audio/QA acceptance: 0.5 s quiet after Silence
    bossGraceMs: 1000,       // PACK boss graceSeconds >= 1
    bossIntroMaxMs: 20000,   // safety cap on a held intro
    heckleWarn: '\u201cProblematic!\u201d \u2014 move!' // existing CB24 heckle warning (v67 line 6879)
  };
  var PRIORITY = { cue: 4, boss: 3, cb24: 2, bark: 1 };
  /* CB18 enemy kind -> CB66 PACK faction. shambler->zombie is a proposal (open detail). */
  var KIND_FACTION = { official: 'caseworker', heckler: 'heckler', shambler: 'zombie' };

  var stats = { enqueued: 0, shown: 0, droppedGateEnqueue: 0, droppedGateDisplay: 0, droppedQueueByGate: 0,
    droppedDedupe: 0, droppedBusy: 0, cb66Declined: 0, clearedByGate: 0, triggers: 0,
    bossIntros: 0, bossHeld: 0, bossSkippedByGate: 0, bySource: {}, dropReasons: {} };
  var log = [];
  function note(ev, d) { log.push({ t: Math.round(performance.now()), ev: ev, d: d }); if (log.length > 500) log.shift(); }
  function countReasons(rs) { rs.forEach(function (r) { stats.dropReasons[r] = (stats.dropReasons[r] || 0) + 1; }); }

  /* ---------------- live gate ---------------- */
  var quietUntil = 0;
  function gate() {
    var g = { silence: false, telegraph: false, talk: false, serious: false, finale: false, paused: false, reasons: [] };
    try {
      var st = root.CB18 && root.CB18.state && root.CB18.state();
      if (st) {
        if (!st.started) { g.paused = true; g.reasons.push('not-started'); }
        if (st.silenceT > 0) { g.silence = true; g.reasons.push('cb18.silenceT'); }
      }
      var es = root.CB18 && root.CB18.enemies ? root.CB18.enemies() : [];
      for (var i = 0; i < es.length; i++) {
        var t = es[i] && es[i].telegraph;
        if (!t) continue;
        if (t.kind === 'silence') { g.silence = true; g.reasons.push('cb18.telegraph:silence'); }
        else { g.telegraph = true; g.reasons.push('cb18.telegraph:' + t.kind); }
      }
      var s26 = root.CB26Stronghold && root.CB26Stronghold.state && root.CB26Stronghold.state();
      if (s26 && s26.inInstance) {
        if (s26.telegraph) { g.silence = true; g.reasons.push('cb26.telegraph'); }
        if (s26.hero && s26.hero.silenceT > 0) { g.silence = true; g.reasons.push('cb26.hero.silenceT'); }
      }
      if (document.getElementById('cb26Ring')) { g.silence = true; g.reasons.push('dom#cb26Ring'); }
      // NB: a stray parsed element with id cb27-telefill exists outside #cb27 in v67, so scope to the panel.
      var tf = document.querySelector('#cb27 #cb27-telefill');
      if (tf && tf.getClientRects().length) { g.telegraph = true; g.reasons.push('dom#cb27-telefill'); }
      if (root.CB27 && root.CB27.isOpen && root.CB27.isOpen()) { g.paused = true; g.reasons.push('cb27-open'); }
      var qd = document.getElementById('qdlg');
      if (qd && qd.style.display === 'block') { g.talk = true; g.reasons.push('qdlg'); }
      if (root.CB23Cutscene && root.CB23Cutscene.isActive && root.CB23Cutscene.isActive()) { g.talk = true; g.reasons.push('CB23Cutscene'); }
      var dl = document.getElementById('cb-dialogue');
      if (dl && !introActive) { g.talk = true; g.reasons.push('cb-dialogue'); }
      if (root.CBDialogue && root.CBDialogue.isActive && root.CBDialogue.isActive() && !introActive) { g.talk = true; g.reasons.push('CBDialogue'); }
      if (root.CB23 && root.CB23.isOpen && root.CB23.isOpen()) { g.paused = true; g.reasons.push('phone'); }
      if (document.hidden) { g.paused = true; g.reasons.push('hidden'); }
      var s65 = root.CB65 && root.CB65.state && root.CB65.state();
      if (s65 && s65.serious) { g.serious = true; g.reasons.push('cb65.serious'); }
      if (s65 && s65.finale) { g.finale = true; g.reasons.push('cb65.finale'); }
    } catch (e) { g.silence = true; g.reasons.push('gate-error-fail-closed'); }
    var hard = g.silence || g.telegraph;
    var now = performance.now();
    if (hard) quietUntil = now + CFG.postSilenceQuietMs;
    g.hard = hard;
    g.tail = !hard && now < quietUntil;
    g.blocked = hard || g.tail || g.talk || g.serious || g.finale || g.paused;
    return g;
  }
  function callerFlags(o) { o = o || {}; return !!(o.serious || o.finale || o.telegraph || o.talk); }
  function reduced() {
    try { var d = root.CBDialogue && root.CBDialogue.state && root.CBDialogue.state(); return !!(d && d.settings && d.settings.familiar === 'reduced'); } catch (e) { return false; }
  }

  /* ---------------- DOM slot ---------------- */
  var rawText = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
  var rawDisplay = { get: function (st) { return st.getPropertyValue('display'); } };
    function el66() { return document.getElementById('cb66-caption'); }
  function el24() { return document.getElementById('cb24bark'); }
  function hide66() { var e = el66(); if (e) { if (e.style.display !== 'none') setDisp(e, 'none'); if (e._t) { clearTimeout(e._t); e._t = null; } } }
  function hide24() { var e = el24(); if (e && e.style.display !== 'none') setDisp(e, 'none'); }
  function visible66() { var e = el66(); return !!(e && e.style.display !== 'none' && rawText.get.call(e)); }
  function visible24() { var e = el24(); return !!(e && e.style.display === 'block'); }

  var current = null;   // {source, priority, until, cue, born}
  var queue = [];
  var seq = 0;
  var introActive = false;

  function slotBusy(now) {
    if (!current) return false;
    if (now >= current.until) { current = null; return false; }
    if (current.source === 'cb24' ? !visible24() : !visible66()) { current = null; return false; }
    return true;
  }

  function clearAll(reasons) {
    if (visible66() || visible24()) { stats.clearedByGate++; note('clear-visible', reasons); }
    hide66(); hide24(); current = null;
    if (queue.length) { stats.droppedQueueByGate += queue.length; note('drop-queue', { n: queue.length, reasons: reasons }); queue = []; }
  }

  function enqueue(item) {
    item.seq = ++seq;
    var g = gate();
    if (g.blocked || callerFlags(item.opts)) {
      stats.droppedGateEnqueue++; countReasons(g.reasons.concat(callerFlags(item.opts) ? ['caller-flag'] : []));
      note('drop-enqueue', { src: item.source, reasons: g.reasons });
      return { status: 'suppressed', reasons: g.reasons };
    }
    stats.enqueued++;
    queue.push(item);
    pump();
    return item.result || { status: 'queued' };
  }

  function show(item, now) {
    var g = gate();                                   // display-time gate
    if (g.blocked || callerFlags(item.opts)) {
      stats.droppedGateDisplay++; countReasons(g.reasons);
      note('drop-display', { src: item.source, reasons: g.reasons });
      return false;
    }
    if (item.source === 'bark' || item.source === 'boss') {
      hide24();
      var r = item.source === 'bark' ? orig.bark(item.faction, item.passOpts) : orig.bossIntro(item.id);
      item.result = r;
      if (!r || (r.status !== 'bark' && r.status !== 'boss-intro')) { stats.cb66Declined++; note('cb66-declined', r && r.status); return false; }
      current = { source: item.source, priority: item.priority, until: now + CFG.holdMs, born: now };
    } else {
      hide66();
      var e = el24(); if (!e) return false;
      rawText.set.call(e, item.text);
      setDisp(e, 'block');
      current = { source: 'cb24', priority: item.priority, until: now + item.ms, cue: item.priority === PRIORITY.cue, born: now };
    }
    stats.shown++; stats.bySource[item.source] = (stats.bySource[item.source] || 0) + 1;
    if (item.source === 'boss') stats.bossIntros++;
    note('show', { src: item.source });
    audioHook(item.source === 'boss' ? 'boss-intro-shown' : 'bark-shown', item);
    return true;
  }

  function pump() {
    if (!ENABLED) return;
    var now = performance.now();
    var g = gate();
    if (g.blocked) { clearAll(g.reasons); return; }
    if (!queue.length) return;
    queue.sort(function (a, b) { return b.priority - a.priority || a.seq - b.seq; });
    var item = queue[0];
    if (slotBusy(now)) {
      var canPreempt = item.priority > current.priority && !current.cue;
      if (!canPreempt) {
        if (item.source === 'cb24' || item.source === 'bark') { queue.shift(); stats.droppedBusy++; note('drop-busy', item.source); return pump(); }
        return; // boss intro waits for the slot
      }
    }
    queue.shift();
    show(item, now);
    if (queue.length && !slotBusy(performance.now())) pump();
  }

  function sweep() {
    if (!ENABLED) return;
    var g = gate();
    if (g.blocked) { clearAll(g.reasons); return; }
    if (current) slotBusy(performance.now());
    if (queue.length) pump();
  }

  /* ---------------- audio hooks: no-op stubs until CB Audio S1-S3 ---------------- */
  function audioHook(name, detail) { /* intentionally empty */ }

  /* ---------------- wrappers ---------------- */
  var orig = {};
  function wrapCB66() {
    var c = root.CB66; if (!c || c.__barkQueueWrapped) return;
    orig.bark = c.bark; orig.bossIntro = c.bossIntro;
    c.bark = function (faction, opts) {
      opts = opts || {};
      if (!ENABLED) return orig.bark(faction, opts);
      var pass = {}; for (var k in opts) pass[k] = opts[k];
      if (reduced()) pass.reduced = true;
      var key = 'bark:' + faction + ':' + (opts.enemyId || 'enemy');
      if (queue.some(function (x) { return x.key === key; })) { stats.droppedDedupe++; return { status: 'deduped' }; }
      var item = { source: 'bark', priority: PRIORITY.bark, faction: faction, opts: opts, passOpts: pass, key: key };
      var r = enqueue(item);
      return item.result || r;
    };
    c.bossIntro = function (id) {
      if (!ENABLED) return orig.bossIntro(id);
      var item = { source: 'boss', priority: PRIORITY.boss, id: id, key: 'boss:' + id };
      if (queue.some(function (x) { return x.key === item.key; })) { stats.droppedDedupe++; return { status: 'deduped' }; }
      var r = enqueue(item);
      return item.result || r;
    };
    c.__barkQueueWrapped = true;
  }

  /* #cb24bark: every CB24 pill goes through the queue.
     textContent writes to #cb24bark are captured; the following display:block is caught by a
     MutationObserver, whose callback runs before the browser paints, so a blocked pill is never drawn. */
  var pending24 = null, bypass24 = false, cb24Writes = 0;
  function setDisp(e, v) { if (!e) return; bypass24 = true; try { e.style.setProperty('display', v); } finally { bypass24 = false; } }
  function installCb24Interceptors() {
    Object.defineProperty(Node.prototype, 'textContent', {
      configurable: true, enumerable: rawText.enumerable, get: rawText.get,
      set: function (v) {
        if (ENABLED && this && this.nodeType === 1 && this.id === 'cb24bark') { pending24 = String(v); return; }
        return rawText.set.call(this, v);
      }
    });
    function onPillWrite() {
      var e = el24(); if (!e || bypass24) return;
      if (e.style.display !== 'block') return;
      cb24Writes++;
      var text = pending24 !== null ? pending24 : rawText.get.call(e);
      pending24 = null;
      var cue = text === CFG.heckleWarn;
      var now = performance.now();
      var item = { source: 'cb24', priority: cue ? PRIORITY.cue : PRIORITY.cb24, text: text,
        ms: cue ? 1100 : CFG.cb24DefaultMs, key: 'cb24:' + text };
      setDisp(e, 'none');                       // hold until the queue decides
      if (slotBusy(now) && current.cue && !cue) { stats.droppedBusy++; note('drop-protect-cue', text); return; }
      var g = gate();
      if (g.blocked) { stats.droppedGateEnqueue++; countReasons(g.reasons); note('drop-cb24', g.reasons); return; }
      if (slotBusy(now) && current.source !== 'cb24' && item.priority <= current.priority) { stats.droppedBusy++; return; }
      if (current && current.source !== 'cb24') { hide66(); current = null; }
      enqueue(item);
    }
    function hook24() {
      var e = el24();
      if (!e) { setTimeout(hook24, 200); return; }
      new MutationObserver(onPillWrite).observe(e, { attributes: true, attributeFilter: ['style'] });
    }
    hook24();
  }

  /* ---------------- gameplay triggers: poll live enemy state ---------------- */
  var ids = new WeakMap(), idSeq = 0, prev = new WeakMap();
  var encounterN = 0, inCombat = false, lastCombatSeen = 0;
  function eid(e) { if (!ids.has(e)) ids.set(e, 'e' + (++idSeq)); return ids.get(e); }
  function requestBark(e, why) {
    var f = KIND_FACTION[e.kind]; if (!f) return;
    stats.triggers++;
    var r = root.CB66.bark(f, { enemyId: eid(e), encounterId: 'enc' + encounterN });
    note('trigger', { why: why, kind: e.kind, faction: f, status: r && r.status });
  }
  function scanTriggers() {
    if (!ENABLED || !root.CB18 || !root.CB18.state) return;
    var st = root.CB18.state(); if (!st.started) return;
    var es = root.CB18.enemies(), combat = false;
    for (var i = 0; i < es.length; i++) {
      var e = es[i]; if (!e) continue;
      var p = prev.get(e);
      var engaged = !!e.active && !e.dead && Math.hypot(e.x - st.heroX, e.z - st.heroZ) < 16;
      if (engaged) combat = true;
      if (p) {
        if (engaged && !p.active) requestBark(e, 'aggro');
        else if (engaged && e.hp < p.hp) requestBark(e, 'damaged');
        else if (engaged && p.telegraph && !e.telegraph && p.telegraph.kind !== 'silence') requestBark(e, 'after-telegraph');
        if (p.telegraph && !e.telegraph && p.telegraph.kind === 'silence') quietUntil = Math.max(quietUntil, performance.now() + CFG.postSilenceQuietMs);
      }
      prev.set(e, { active: engaged, hp: e.hp, telegraph: e.telegraph });
    }
    var now = performance.now();
    if (combat) lastCombatSeen = now;
    if (combat && !inCombat) { inCombat = true; encounterN++; }
    if (!combat && inCombat && now - lastCombatSeen > 6000) inCombat = false;
  }

  /* ---------------- boss intros: mini/big only, pre-fight, Skip to fight, 1 s grace ---------------- */
  var introShown = {};
  function sceneFor(id) {
    return { queue_warden: 'queue-warden-intro', castle_binder: 'castle-binder-intro', prime_mandator: 'prime-mandator-intro' }[id] || null;
  }
  function playBossIntro(id, done) {
    done = done || function () {};
    var g = gate();
    if (g.hard || g.serious || g.finale) { stats.bossSkippedByGate++; note('boss-intro-suppressed', g.reasons); done('suppressed'); return; }
    introActive = true;
    var finished = false;
    function finish(how) {
      if (finished) return; finished = true; introActive = false;
      note('boss-intro-end', how);
      setTimeout(function () { done(how); }, CFG.bossGraceMs);
    }
    var scene = sceneFor(id);
    if (scene && root.CB61 && root.CB61.playBossIntro && !document.getElementById('cb-dialogue')) {
      var r = root.CB61.playBossIntro(scene, { onExit: function () { finish('scene-exit'); } });
      if (r && r.ok) { stats.bossIntros++; note('boss-scene', scene); setTimeout(function () { var d = document.getElementById('cb-dialogue'); if (d && introActive) { /* leave to player */ } }, 0); return; }
    }
    // deputy_registrar has no CBDialogue scene: CB66 caption through the queue + existing "Skip to fight" label.
    var res = root.CB66.bossIntro(id);
    if (!res || (res.status !== 'boss-intro' && res.status !== 'queued')) { introActive = false; done('not-shown'); return; }
    stats.bossIntros++;
    var b = document.createElement('button');
    b.id = 'cbq-skip-intro'; b.type = 'button'; b.textContent = 'Skip to fight';
    b.style.cssText = 'position:fixed;right:14px;bottom:calc(140px + env(safe-area-inset-bottom));min-height:48px;z-index:9;background:rgba(10,10,14,.82);color:#f5e9d0;border:1px solid #666;border-radius:8px;padding:0 14px';
    b.onclick = function () { if (b.parentNode) b.parentNode.removeChild(b); hide66(); finish('skip'); };
    document.body.appendChild(b);
    setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); finish('caption-end'); }, CFG.holdMs);
  }

  /* Queue Warden: the last correct Form 27B stamp advances form-27b -> mini-boss and starts combat.
     Hold that click, play the intro, wait 1 s grace, then replay the click. */
  function formsState() {
    var forms = Array.prototype.slice.call(document.querySelectorAll('#cb26 .cb26Form'));
    var undone = forms.filter(function (f) { return !/\bstamped\b/.test(f.textContent); });
    var sel = forms.filter(function (f) { return f.classList.contains('sel'); })[0];
    return { total: forms.length, undone: undone, sel: sel };
  }
  function installBossHooks() {
    document.addEventListener('click', function (ev) {
      if (!ENABLED || introActive) return;
      var t = ev.target && ev.target.closest && ev.target.closest('[data-tray]');
      if (!t || t.__cbqReplay) return;
      var s; try { s = root.CB26Stronghold.state(); } catch (e) { return; }
      if (!s || !s.inInstance || s.stage !== 'form-27b' || introShown.queue_warden) return;
      var fs = formsState();
      if (fs.total !== 6 || fs.undone.length !== 1 || !fs.sel || fs.undone[0] !== fs.sel) return;
      var vouched = /Vouched by:\s*nobody/.test(fs.sel.textContent) ? 'void' : 'freed';
      if (t.getAttribute('data-tray') !== vouched) return; // wrong tray: no advance
      ev.stopImmediatePropagation(); ev.preventDefault();
      introShown.queue_warden = true; stats.bossHeld++;
      var tray = t.getAttribute('data-tray'), formId = fs.sel.getAttribute('data-form');
      playBossIntro('queue_warden', function () {
        var f = document.querySelector('#cb26 .cb26Form[data-form="' + formId + '"]');
        if (f && !f.classList.contains('sel')) f.click();
        var b = document.querySelector('#cb26 [data-tray="' + tray + '"]');
        if (b) { b.__cbqReplay = true; b.click(); b.__cbqReplay = false; }
        note('boss-replay-stamp', tray);
      });
    }, true);
    var S = root.CB26Stronghold;
    if (S && S.enter && !S.__cbqWrapped) {
      var oe = S.enter;
      S.enter = function () {
        var cp = null; try { cp = S.state().checkpoint; } catch (e) {}
        if (ENABLED && cp === 'mini-boss' && !introShown.queue_warden && !introActive) {
          introShown.queue_warden = true; stats.bossHeld++;
          var args = arguments, self = this;
          playBossIntro('queue_warden', function () { oe.apply(self, args); });
          return null;
        }
        return oe.apply(this, arguments);
      };
      S.__cbqWrapped = true;
    }
  }

  /* ---------------- boot ---------------- */
  function boot() {
    if (!root.CB66 || !root.CB18) { setTimeout(boot, 150); return; }
    root.CBBarkQueue = {
      version: VERSION, enabled: ENABLED, cfg: CFG, kindFaction: KIND_FACTION,
      gate: gate, stats: function () { return JSON.parse(JSON.stringify(stats)); },
      log: function () { return log.slice(); },
      queue: function () { return queue.map(function (x) { return { source: x.source, key: x.key }; }); },
      current: function () { return current; },
      playBossIntro: playBossIntro, sweep: sweep, scan: scanTriggers
    };
    if (!ENABLED) return;
    installCb24Interceptors();
    wrapCB66();
    installBossHooks();
    setInterval(function () { sweep(); scanTriggers(); }, CFG.pollMs);
    (function raf() { sweep(); requestAnimationFrame(raf); })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
</script>
