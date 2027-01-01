/* J7 (v76): enemies must not act during Talk, boss intros or Silence.
   Core enemy update cannot be hooked (minified), so:
   - Talk / boss intro: each live enemy is parked at a far sentinel position
     (the core update returns early for enemies >=62m away, so no move, no
     timers, no telegraph progress) and restored exactly when Talk ends. The
     core re-activation code runs on active enemies near the hero, which is why
     setting active=false does not work. Enemies that spawn AFTER the freeze
     starts are parked on the next sync tick, so a late summon or reinforcement
     cannot act mid-Talk either.
   - Silence (hero locked/grace or a silence telegraph in progress): other
     enemies' special timers are held above zero, so no second cast or summon
     can start. The casting enemy and hero Silence values are never written. */
(function (root) {
  "use strict";
  var FAR = 1e5, INTRO_MS = 4300;
  var S = { frozen: null, reason: null, introUntil: 0, freezes: 0, holds: 0, late: 0 };

  function enemies() { try { return root.CB18.enemies() || []; } catch (e) { return []; } }
  function hero() { try { return root.CB18.hero; } catch (e) { return null; } }

  function talk() {
    var d = document.getElementById("qdlg");
    if (d && d.style.display && d.style.display !== "none") return "talk";
    try { if (root.CB23Cutscene && root.CB23Cutscene.isActive()) return "talk"; } catch (e) {}
    try { if (root.CB23 && root.CB23.isOpen()) return "talk"; } catch (e2) {}
    if (Date.now() < S.introUntil) return "boss-intro";
    return null;
  }
  function silence() {
    var h = hero();
    if (h && (h.silenceT > 0 || h.silenceGraceT > 0)) return true;
    return enemies().some(function (e) { return !e.dead && e.telegraph && e.telegraph.kind === "silence"; });
  }

  // Park a single live enemy at the far sentinel. Skips dead enemies and any
  // enemy already parked (x > FAR/2), so calling this repeatedly is safe.
  function park(e) {
    if (e.dead || e.x > FAR / 2) return;
    S.frozen.push({ e: e, x: e.x, z: e.z });
    e.x = FAR; e.z = FAR;
    S.late++;
  }

  function freeze(reason) {
    S.frozen = [];
    enemies().forEach(park);
    S.reason = reason; S.freezes++;
  }
  function thaw() {
    if (!S.frozen) return;
    S.frozen.forEach(function (f) {
      // a reset or respawn may already have moved the enemy; only restore parked ones
      if (f.e.x > FAR / 2) { f.e.x = f.x; f.e.z = f.z; }
    });
    S.frozen = null; S.reason = null;
    if (typeof root.CBJ7.onThaw === "function") { try { root.CBJ7.onThaw(); } catch (e) {} }
  }

  function sync() {
    var h2 = document.querySelector("#menu h2");
    if (h2 && /v7[45]/.test(h2.textContent)) h2.textContent = h2.textContent.replace(/v7[45]/, "v76");
    var r = talk();
    if (r) {
      if (!S.frozen) freeze(r);
      else enemies().forEach(park);   // catch enemies that spawned after the freeze started
    }
    else if (S.frozen) thaw();
    if (!S.frozen && silence()) {
      enemies().forEach(function (e) {
        if (!e.dead && !e.telegraph && e.special < 0.25) { e.special = 0.25; S.holds++; }
      });
    }
  }

  function wrapIntro() {
    var c = root.CB66;
    if (!c || c._j7 || !c.bossIntro) return !!c;
    var orig = c.bossIntro;
    c.bossIntro = function (id) {
      var res = orig.apply(c, arguments);
      if (res && res.status === "boss-intro") { S.introUntil = Date.now() + Math.min(INTRO_MS, 20000); sync(); }
      return res;
    };
    c._j7 = true;
    return true;
  }

  var tries = 0, wt = setInterval(function () { if (wrapIntro() || ++tries > 100) clearInterval(wt); }, 200);
  setInterval(sync, 50);
  var q = document.getElementById("qdlg");
  if (q && root.MutationObserver) new MutationObserver(sync).observe(q, { attributes: true, attributeFilter: ["style", "class"] });
  root.addEventListener("pagehide", thaw);
  root.CBJ7 = { sync: sync, state: function () { return { frozen: !!S.frozen, reason: S.reason, freezes: S.freezes, holds: S.holds, late: S.late }; } };
})(window);
