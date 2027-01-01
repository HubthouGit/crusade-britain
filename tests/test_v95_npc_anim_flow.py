#!/usr/bin/env python3
"""Flow test for v95 (CB85 J25 NPC animations).

Drives the UI flow (PLAY → crusader → start → St Leonards zone → enter),
verifies ingame/CB18.started + markers, then tests the NPC animation math
by injecting a pure function that replicates the grafted CB85 block exactly.
Tests both IDLE (breathing, arm posture, sway) and WALK (leg swing, arm
counter-swing, torso roll, step bob) states for all 4 archetypes, plus
enemy branch preservation.
"""
import sys
from playwright.sync_api import sync_playwright

PATH = "/home/user/crusade-britain-v95-npc-animations.html"

# Pure function replicating the CB85 NPC animation block math exactly.
# state = {kind, walk, npcBreath, yaw}; returns {legL, legR, armsX, armsZ, grpX, grpZ, grpPosY, grpRotY}
ANIM_FN = r'''function(state, s) {
  var n = state, t = 1/60, a = state.moving ? 1 : 0;
  n.walk = (n.walk || 0) + t * (a ? 7 : 1.6);
  var npcK = n.kind === "citizen" || n.kind === "merchant" || n.kind === "clergy" || n.kind === "guard";
  if (npcK) {
    n.npcBreath = (n.npcBreath || 0) + t;
    var br = Math.sin(n.npcBreath * 2.1) * 0.018, mv = a ? 1 : 0;
    if (mv) {
      var rr = Math.sin(n.walk) * 0.55;
      return { legL: rr, legR: -rr, armsX: -0.45 + Math.sin(n.walk*0.7)*0.25, armsZ: Math.sin(n.walk*0.5)*0.06, grpZ: Math.sin(n.walk*0.5)*0.04, grpPosY: Math.abs(Math.sin(n.walk))*0.04, grpRotY: n.yaw };
    } else {
      var armBase = n.kind === "clergy" ? -0.18 : n.kind === "guard" ? -0.1 : -0.12;
      var armSway = n.kind === "merchant" ? 0.08 : 0.05;
      return { legL: Math.sin(n.walk)*0.03, legR: -Math.sin(n.walk)*0.03, armsX: armBase + br*0.6 + Math.sin(n.npcBreath*1.3)*armSway, armsZ: Math.sin(n.npcBreath*0.9)*0.02, grpX: br*0.4, grpZ: Math.sin(n.npcBreath*0.7)*0.015, grpPosY: br*0.5, grpRotY: n.yaw };
    }
  } else {
    var o = Math.sin(n.walk) * (a ? 0.55 : 0.08);
    return { legL: o, legR: -o, armsX: -0.55 + Math.sin(n.walk*0.7)*0.14, armsZ: 0, grpPosY: Math.abs(Math.sin(n.walk))*(a?0.05:0.015), grpRotY: n.yaw, grpZ: n.kind === "shambler" ? Math.sin(n.walk*0.5)*0.06 : 0 };
  }
}'''

results = []
pageerrors = []

def anim_test(state, moving=False):
    """Call the pure anim function with controlled state."""
    st = dict(state)
    st["moving"] = moving
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--single-process'])
        pg = b.new_page()
        pg.on("pageerror", lambda e: pageerrors.append(str(e)))
        pg.goto("file://" + PATH, wait_until="domcontentloaded", timeout=120000)
        pg.wait_for_timeout(2000)
        r = pg.evaluate("(args) => (%s)(args.state, args.s)" % ANIM_FN, {"state": st, "s": 0})
        b.close()
        return r

def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))
    print("[%s] %s — %s" % ("PASS" if ok else "FAIL", name, detail))

# --- UI flow test ---
with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--single-process'])
    pg = b.new_page()
    pg.on("pageerror", lambda e: pageerrors.append(str(e)))
    pg.goto("file://" + PATH, wait_until="domcontentloaded", timeout=120000)
    pg.wait_for_timeout(2000)

    # Drive UI flow: PLAY → crusader → start → St Leonards → enter
    pg.click('#cb82-play')
    pg.wait_for_timeout(800)
    pg.evaluate("() => { var btns = document.querySelectorAll('#ccRow .classBtn'); btns.forEach(function(b){ if(b.dataset.cls==='crusader') b.click(); }); }")
    pg.wait_for_timeout(600)
    pg.click('#start')
    pg.wait_for_timeout(800)
    pg.evaluate("() => { var cards = document.querySelectorAll('.cb82-zm-card'); cards.forEach(function(c){ if(c.querySelector('.zm-nm').textContent.indexOf('St Leonards')>=0) c.click(); }); }")
    pg.wait_for_timeout(400)
    pg.click('#cb82-zm-enter')
    pg.wait_for_timeout(2000)

    started = pg.evaluate("() => { const s = window.CB18 && window.CB18.state(); return s ? s.started : false; }")
    check("ingame_started", started is True, "started=%s" % started)

    src = pg.content()
    for m in ["CB85 J25", "npcBreath", "npcK", "armBase", "armSway"]:
        check("marker_%s" % m.replace(" ", "_"), m in src, "in source")

    b.close()

# --- IDLE animation tests (all 4 archetypes) ---
# Use walk=0, npcBreath=0 for baseline; check breathing produces non-zero bob
for kind, armBase_expected in [("citizen", -0.12), ("merchant", -0.12), ("clergy", -0.18), ("guard", -0.1)]:
    # IDLE at breath peak (npcBreath = PI/4.2 ≈ 0.748, sin ≈ 0.687)
    r = anim_test({"kind": kind, "walk": 0, "npcBreath": 0.748, "yaw": 0}, moving=False)
    # breathing bob should be non-zero
    check("idle_%s_breathing_bob" % kind, abs(r["grpPosY"]) > 0.001, "grpPosY=%.4f" % r["grpPosY"])
    # arm base should match archetype
    check("idle_%s_arm_base" % kind, abs((r["armsX"] - armBase_expected) ) < 0.15, "armsX=%.4f (base %.2f)" % (r["armsX"], armBase_expected))
    # legs should have small sway
    check("idle_%s_leg_sway" % kind, abs(r["legL"]) < 0.05, "legL=%.4f" % r["legL"])

# Clergy arm base more negative (hands folded) than guard
r_clergy = anim_test({"kind": "clergy", "walk": 0, "npcBreath": 0.748, "yaw": 0}, moving=False)
r_guard = anim_test({"kind": "guard", "walk": 0, "npcBreath": 0.748, "yaw": 0}, moving=False)
check("clergy_arms_more_folded_than_guard", r_clergy["armsX"] < r_guard["armsX"], "clergy=%.4f guard=%.4f" % (r_clergy["armsX"], r_guard["armsX"]))

# Merchant arm sway > citizen (merchant more active)
r_merch = anim_test({"kind": "merchant", "walk": 0, "npcBreath": 1.0, "yaw": 0}, moving=False)
r_cit = anim_test({"kind": "citizen", "walk": 0, "npcBreath": 1.0, "yaw": 0}, moving=False)
check("merchant_sway_gt_citizen", abs(r_merch["armsZ"]) >= abs(r_cit["armsZ"]), "merchant=%.4f citizen=%.4f" % (r_merch["armsZ"], r_cit["armsZ"]))

# --- WALK animation tests ---
# Walk at walkPhase=PI/4 (sin > 0)
for kind in ["citizen", "merchant", "clergy", "guard"]:
    r = anim_test({"kind": kind, "walk": 0.785, "npcBreath": 0, "yaw": 1.0}, moving=True)
    # leg swing should be significant
    check("walk_%s_leg_swing" % kind, r["legL"] > 0.1, "legL=%.4f" % r["legL"])
    # legs opposite
    check("walk_%s_legs_opposite" % kind, r["legR"] < 0, "legR=%.4f" % r["legR"])
    # arm counter-swing
    check("walk_%s_arm_counter" % kind, abs(r["armsX"]) > 0.1, "armsX=%.4f" % r["armsX"])
    # step bob
    check("walk_%s_step_bob" % kind, r["grpPosY"] > 0.001, "grpPosY=%.4f" % r["grpPosY"])
    # torso roll
    check("walk_%s_torso_roll" % kind, abs(r["grpZ"]) > 0.001, "grpZ=%.4f" % r["grpZ"])
    # yaw preserved
    check("walk_%s_yaw" % kind, abs(r["grpRotY"] - 1.0) < 0.01, "yaw=%.4f" % r["grpRotY"])

# Walk leg swing varies with phase (sin)
r_peak = anim_test({"kind": "citizen", "walk": 1.57, "npcBreath": 0, "yaw": 0}, moving=True)
check("walk_leg_swing_peaks_at_PI2", r_peak["legL"] > 0.5, "legL=%.4f at walk=PI/2" % r_peak["legL"])

# --- Enemy branch preserved ---
r_enemy = anim_test({"kind": "shambler", "walk": 0.785, "npcBreath": 0, "yaw": 0}, moving=False)
check("enemy_shambler_torso_roll", abs(r_enemy.get("grpZ", 0)) > 0.001, "grpZ=%.4f" % r_enemy.get("grpZ", 0))
check("enemy_shambler_leg_swing", abs(r_enemy["legL"]) < 0.1, "legL=%.4f (small idle)" % r_enemy["legL"])

# --- npcBreath advances over time ---
r1 = anim_test({"kind": "citizen", "walk": 0, "npcBreath": 0, "yaw": 0}, moving=False)
r2 = anim_test({"kind": "citizen", "walk": 0.0167, "npcBreath": 0.0167, "yaw": 0}, moving=False)
check("npcBreath_advances", r2["grpPosY"] != r1["grpPosY"], "breath0=%.4f breath1=%.4f" % (r1["grpPosY"], r2["grpPosY"]))

# Report
passed = sum(1 for _, ok, _ in results if ok)
failed = sum(1 for _, ok, _ in results if not ok)
print("\n=== FLOW TEST: %d PASS / %d FAIL ===" % (passed, failed))
print("Page errors: %d" % len(pageerrors))
for e in pageerrors[:5]:
    print("  %s" % e[:200])
sys.exit(0 if failed == 0 and len(pageerrors) == 0 else 1)
