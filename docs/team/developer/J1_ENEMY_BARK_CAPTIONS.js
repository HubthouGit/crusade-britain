/* Crusade Britain J1 — live enemy barks into the CB69 shared caption queue.
 * Overlay only: no base code edited, no new draw calls, no audio, canon untouched.
 * 1. Live trigger: an enemy that starts chasing the hero fires one CB66 faction bark.
 * 2. CB66.bark / CB66.bossIntro captions and the CB24 #cb24bark pill are
 *    rerouted into CB69.enqueueCaption (one caption slot, no overlap).
 * 3. Suppression held: Silence telegraph / Silence lock / grace, Talk Screen,
 *    Beacon Phone and cutscenes drop barks and clear the queue. Silence cue,
 *    timings and rules are only read, never written. */
(function (root) {
  "use strict";
  if (root.CBJ1) return;
  var FACTION = { shambler: "zombie", heckler: "heckler", official: "caseworker" };
  var WHO = { zombie: "Shambler", heckler: "Heckler", caseworker: "Official" };
  var RANGE = 16, POLL_MS = 150, RETRY_MS = 2500;
  var S = { routed: { cb66: 0, cb24: 0 }, dropped: { silence: 0, talk: 0 }, live: 0, started: false };

  function hero() { return root.CB18 && root.CB18.hero; }
  function enemies() { try { return root.CB18.enemies() || []; } catch (e) { return []; } }
  function silenceReason() {
    var h = hero();
    if (h && (h.silenceT > 0 || h.silenceGraceT > 0)) return "silence";
    var es = enemies();
    for (var i = 0; i < es.length; i++) {
      var t = es[i].telegraph;
      if (!es[i].dead && t && t.kind !== "heckle") return "silence";
    }
    return null;
  }
  function talkReason() {
    var d = document.getElementById("qdlg");
    if (d && d.style.display && d.style.display !== "none") return "talk";
    try { if (root.CB23Cutscene && root.CB23Cutscene.isActive()) return "talk"; } catch (e) {}
    try { if (root.CB23 && root.CB23.isOpen()) return "talk"; } catch (e2) {}
    return null;
  }
  function reason() { return silenceReason() || talkReason(); }
  function drop(r) { S.dropped[r] = (S.dropped[r] || 0) + 1; }

  function enqueue(item) {
    if (!root.CB69 || !root.CB69.enqueueCaption) return { ok: false };
    return root.CB69.enqueueCaption(item);
  }
  function hideCb66() {
    var el = document.getElementById("cb66-caption");
    if (el) { clearTimeout(el._t); el.style.display = "none"; }
  }

  function wrapCb66() {
    var c = root.CB66;
    if (!c || c._j1) return;
    var bark = c.bark, intro = c.bossIntro;
    c.bark = function (faction, opts) {
      opts = opts || {};
      var r = reason();
      if (r) { drop(r); return { status: "suppressed-" + r }; }
      var res = bark.call(c, faction, opts);
      hideCb66();
      if (res && res.status === "bark") {
        S.routed.cb66++;
        enqueue({ speaker: WHO[faction] || faction.replace("_", " "), text: res.text, durationMs: 3400 });
      }
      return res;
    };
    c.bossIntro = function (id) {
      var r = silenceReason();
      if (r) { drop(r); return { status: "suppressed-" + r, id: id }; }
      var res = intro.call(c, id);
      hideCb66();
      if (res && res.status === "boss-intro") {
        S.routed.cb66++;
        enqueue({ speaker: id.replace(/_/g, " "), text: res.text, durationMs: 4200, priority: "high" });
      }
      return res;
    };
    c._j1 = true;
  }

  function watchCb24Pill() {
    var el = document.getElementById("cb24bark");
    if (!el || el._j1) return !!el;
    el._j1 = true;
    new MutationObserver(function () {
      if (el.style.display !== "block" || !el.textContent) return;
      var text = el.textContent;
      el.style.display = "none";
      var urgent = /Problematic|interrupted|dodged/.test(text);
      var r = urgent ? silenceReason() : reason();
      if (r) { drop(r); return; }
      S.routed.cb24++;
      var m = /^([A-Za-z ]{2,14}):\s*(.*)$/.exec(text);
      enqueue({
        speaker: m ? m[1] : "", text: m ? m[2] : text,
        durationMs: urgent ? 1100 : 2600, priority: urgent ? "high" : "normal"
      });
    }).observe(el, { attributes: true, childList: true, characterData: true, subtree: true });
    return true;
  }

  function syncSuppression() {
    var c = root.CB69;
    if (!c || !c.setSilenceActive) return;
    var on = !!reason();
    if (on !== c.getState().silenceActive) c.setSilenceActive(on);
  }

  function scanEnemies(now) {
    var h = hero(), es = enemies();
    if (!h || !root.CB66 || !S.started) return;
    var counts = {};
    for (var i = 0; i < es.length; i++) {
      var e = es[i], faction = FACTION[e.kind];
      if (!faction) continue;
      counts[e.kind] = (counts[e.kind] || 0) + 1;
      var chasing = !e.dead && e.active && e.aggro;
      if (!chasing) { e._j1done = false; continue; }
      if (e._j1done || now - (e._j1t || 0) < RETRY_MS) continue;
      if (Math.hypot(e.x - h.x, e.z - h.z) > RANGE) continue;
      e._j1t = now;
      var res = root.CB66.bark(faction, { enemyId: e.kind + counts[e.kind], encounterId: "zone1" });
      if (res && res.status === "bark") { e._j1done = true; S.live++; }
    }
  }

  function tick() {
    wrapCb66();
    watchCb24Pill();
    syncSuppression();
    scanEnemies(Date.now());
  }
  function boot() {
    var tries = 0;
    var t = setInterval(function () {
      if (root.CB18 && root.CB66 && root.CB69 && document.body) { S.started = true; }
      if (S.started) { wrapCb66(); watchCb24Pill(); }
      if (S.started && ++tries > 1) { clearInterval(t); setInterval(tick, POLL_MS); }
    }, 300);
  }

  root.CBJ1 = {
    version: "j1-enemy-bark-captions",
    state: function () {
      return JSON.parse(JSON.stringify({ routed: S.routed, dropped: S.dropped, live: S.live,
        suppressed: reason(), caption: root.CB69 && root.CB69.getState() }));
    },
    reason: reason,
    tick: tick
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})(window);
