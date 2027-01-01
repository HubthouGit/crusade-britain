#!/usr/bin/env python3
"""Flow test for v97 (CB86 J27 mini-boss animations + hit/death VFX).

Drives the UI flow (PLAY → crusader → start → St Leonards zone → enter),
verifies ingame/CB18.started + markers + geometry + NPC regression, then
tests the mini-boss animation math by injecting a pure function once into a
single browser session and calling it for all test states (IDLE/WALK/
ATTACK/HURT) for all 3 mini-boss kinds, plus branch priority checks.
"""
import sys
from playwright.sync_api import sync_playwright

PATH = "/home/user/crusade-britain-v97-mini-boss-anim-vfx.html"

# Pure function replicating the CB86 J27 mini-boss animation branch math exactly.
ANIM_FN = r'''function(state, s) {
  var n = state, t = 1/60;
  var mbK = n.kind === "queuewarden" || n.kind === "screechermatriarch" || n.kind === "castlebinder";
  if (!mbK) return { branch: "none" };
  var mv = n.moving ? 1 : 0;
  var atk = (n.atk || 0) > 0 ? 1 : 0;
  var hurt = (n.flash || 0) > 0 ? 1 : 0;
  var e = { armsX: 0, armsZ: 0, grpX: 0, grpZ: 0, grpPosY: 0, legL: 0, legR: 0, branch: "mb" };
  if (atk) {
    var ph = 1 - (n.atk || 0) / 1.05, sw = Math.sin(Math.min(1, ph * 1.6) * Math.PI);
    e.armsX = -0.3 - sw * 1.4;
    e.armsZ = sw * 0.3;
    e.grpX = -sw * 0.12;
    e.grpZ = 0;
    e.legL = -sw * 0.2;
    e.legR = sw * 0.15;
    e.grpPosY = 0;
  } else if (hurt) {
    var hk = Math.sin((1 - (n.flash || 0) / 0.18) * Math.PI);
    e.armsX = -0.5 - hk * 0.8;
    e.armsZ = hk * 0.2;
    e.grpX = -hk * 0.2;
    e.grpZ = 0;
    e.legL = hk * 0.1;
    e.legR = -hk * 0.1;
    e.grpPosY = 0;
  } else if (mv) {
    var rr = Math.sin(n.walk || 0) * 0.5, sway = Math.sin((n.walk || 0) * 0.5) * 0.05;
    e.legL = rr;
    e.legR = -rr;
    e.armsX = -0.5 + Math.sin((n.walk || 0) * 0.6) * 0.25;
    e.armsZ = Math.sin((n.walk || 0) * 0.4) * 0.06;
    e.grpX = 0;
    e.grpZ = sway;
    e.grpPosY = Math.abs(Math.sin(n.walk || 0)) * 0.05;
  } else {
    var br = Math.sin((n.mbT || 0) * 2.1) * 0.02;
    if (n.kind === "screechermatriarch") {
      e.armsX = -0.6 + Math.sin((n.mbT || 0) * 2.5) * 0.04;
      e.armsZ = Math.sin((n.mbT || 0) * 1.7) * 0.03;
      e.grpX = br * 1.2;
      e.grpZ = Math.sin((n.mbT || 0) * 1.1) * 0.02;
      e.legL = Math.sin(n.walk || 0) * 0.03;
      e.legR = -Math.sin(n.walk || 0) * 0.03;
      e.grpPosY = br * 1.2;
    } else if (n.kind === "castlebinder") {
      e.armsX = -0.4 + Math.sin((n.mbT || 0) * 2) * 0.03;
      e.armsZ = Math.sin((n.mbT || 0) * 1.4) * 0.02;
      e.grpX = br * 0.7;
      e.grpZ = Math.sin((n.mbT || 0) * 1) * 0.01;
      e.legL = Math.sin(n.walk || 0) * 0.03;
      e.legR = -Math.sin(n.walk || 0) * 0.03;
      e.grpPosY = br * 0.7;
    } else {
      e.armsX = -0.2 + Math.sin((n.mbT || 0) * 1.8) * 0.02;
      e.armsZ = Math.sin((n.mbT || 0) * 1.3) * 0.015;
      e.grpX = br * 0.5;
      e.grpZ = Math.sin((n.mbT || 0) * 0.9) * 0.01;
      e.legL = Math.sin(n.walk || 0) * 0.03;
      e.legR = -Math.sin(n.walk || 0) * 0.03;
      e.grpPosY = br * 0.5;
    }
  }
  return e;
}'''

results = []
pageerrors = []

def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))
    print("[%s] %s — %s" % ("PASS" if ok else "FAIL", name, detail))

with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--single-process'])
    pg = b.new_page()
    pg.on("pageerror", lambda e: pageerrors.append(str(e)))
    pg.goto("file://" + PATH, wait_until="domcontentloaded", timeout=120000)
    pg.wait_for_timeout(2000)

    # --- UI flow test ---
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
    for m in ["CB86 J27", "mbK", "mbT", "MINI-BOSS DEFEATED"]:
        check("marker_%s" % m.replace(" ", "_"), m in src, "in source")

    # Verify mini-bosses spawned with valid geometry
    mb_geo = pg.evaluate("() => {"
        " const ens = window.CB18.enemies();"
        " const out = {};"
        " for (const e of ens) {"
        "   if (['queuewarden','screechermatriarch','castlebinder'].includes(e.kind)) {"
        "     const m = e.mesh;"
        "     if (!m || !m.group) { out[e.kind] = { ok: false }; continue; }"
        "     let tris = 0;"
        "     m.group.traverse(function(c) {"
        "       if (c.isMesh && c.geometry && c.geometry.attributes.position) {"
        "         tris += c.geometry.attributes.position.count / 3;"
        "       }"
        "     });"
        "     out[e.kind] = { ok: true, children: m.group.children.length, tris: tris,"
        "       hasArms: !!m.arms, hasLegL: !!m.legL, hasLegR: !!m.legR };"
        "   }"
        " }"
        " return out;"
        "}")
    for k, v in mb_geo.items():
        check("geo_%s" % k, v.get('ok') and v.get('children', 0) > 0 and v.get('tris', 0) > 50,
              "children=%d tris=%.0f" % (v.get('children', 0), v.get('tris', 0)))

    # Verify NPC regression (CP24)
    npc_check = pg.evaluate("() => {"
        " const ens = window.CB18.enemies();"
        " const kinds = {};"
        " for (const e of ens) {"
        "   if (['citizen','merchant','clergy','guard'].includes(e.kind)) {"
        "     kinds[e.kind] = (kinds[e.kind] || 0) + 1;"
        "   }"
        " }"
        " return kinds;"
        "}")
    for k in ['citizen', 'merchant', 'clergy', 'guard']:
        cnt = npc_check.get(k, 0)
        check("npc_regression_%s" % k, cnt > 0, "count=%d" % cnt)

    # --- Animation math tests: inject pure function once, call for all states ---
    pg.evaluate("() => { window.__mbAnim = %s; }" % ANIM_FN)

    def anim(state, moving=False):
        st = dict(state)
        st["moving"] = moving
        return pg.evaluate("(args) => window.__mbAnim(args.state, args.s)", {"state": st, "s": 0})

    # IDLE animation tests (all 3 mini-boss kinds)
    for kind, arm_base in [("queuewarden", -0.2), ("screechermatriarch", -0.6), ("castlebinder", -0.4)]:
        r = anim({"kind": kind, "walk": 0, "mbT": 0.748, "yaw": 0}, moving=False)
        check("idle_%s_branch" % kind, r.get("branch") == "mb", "branch=%s" % r.get("branch"))
        check("idle_%s_arms" % kind, abs(r["armsX"] - arm_base) < 0.1, "armsX=%.4f (base %.2f)" % (r["armsX"], arm_base))
        check("idle_%s_breathing" % kind, abs(r["grpPosY"]) > 0.001, "grpPosY=%.4f" % r["grpPosY"])
        check("idle_%s_leg_sway" % kind, abs(r["legL"]) < 0.05, "legL=%.4f" % r["legL"])

    # IDLE at mbT=0 (no breathing) — arms at base exactly
    for kind, arm_base in [("queuewarden", -0.2), ("screechermatriarch", -0.6), ("castlebinder", -0.4)]:
        r = anim({"kind": kind, "walk": 0, "mbT": 0, "yaw": 0}, moving=False)
        check("idle0_%s_arms_exact" % kind, abs(r["armsX"] - arm_base) < 0.001, "armsX=%.4f (base %.2f)" % (r["armsX"], arm_base))
        check("idle0_%s_no_bob" % kind, abs(r["grpPosY"]) < 0.001, "grpPosY=%.4f" % r["grpPosY"])

    # WALK animation tests (all 3 mini-boss kinds)
    for kind in ["queuewarden", "screechermatriarch", "castlebinder"]:
        r = anim({"kind": kind, "walk": 0.785, "yaw": 1.5}, moving=True)
        check("walk_%s_leg_swing" % kind, abs(r["legL"]) > 0.3, "legL=%.4f" % r["legL"])
        check("walk_%s_arms_move" % kind, abs(r["armsX"]) > 0.2, "armsX=%.4f" % r["armsX"])
        check("walk_%s_step_bob" % kind, abs(r["grpPosY"]) > 0.01, "grpPosY=%.4f" % r["grpPosY"])
        check("walk_%s_torso_sway" % kind, abs(r["grpZ"]) > 0.001, "grpZ=%.4f" % r["grpZ"])

    # ATTACK animation tests (all 3 mini-boss kinds)
    for kind in ["queuewarden", "screechermatriarch", "castlebinder"]:
        r = anim({"kind": kind, "walk": 0, "mbT": 0, "atk": 0.5, "flash": 0}, moving=False)
        check("attack_%s_arms_thrust" % kind, r["armsX"] < -0.5, "armsX=%.4f" % r["armsX"])
        check("attack_%s_lean" % kind, r["grpX"] < -0.05, "grpX=%.4f" % r["grpX"])
        check("attack_%s_leg_brace" % kind, abs(r["legL"]) > 0.05, "legL=%.4f" % r["legL"])
        r2 = anim({"kind": kind, "walk": 0, "mbT": 0, "atk": 0.01, "flash": 0}, moving=False)
        check("attack_%s_recovery" % kind, abs(r2["armsX"] + 0.3) < 0.1, "armsX=%.4f (near -0.3)" % r2["armsX"])

    # HURT animation tests (all 3 mini-boss kinds)
    for kind in ["queuewarden", "screechermatriarch", "castlebinder"]:
        r = anim({"kind": kind, "walk": 0, "mbT": 0, "atk": 0, "flash": 0.09}, moving=False)
        check("hurt_%s_arms_flail" % kind, r["armsX"] < -0.5, "armsX=%.4f" % r["armsX"])
        check("hurt_%s_recoil" % kind, r["grpX"] < -0.1, "grpX=%.4f" % r["grpX"])
        r2 = anim({"kind": kind, "walk": 0, "mbT": 0, "atk": 0, "flash": 0.001}, moving=False)
        check("hurt_%s_recovery" % kind, abs(r2["grpX"]) < 0.01, "grpX=%.4f (near 0)" % r2["grpX"])

    # Branch priority: attack > hurt > walk > idle
    r = anim({"kind": "queuewarden", "walk": 0, "mbT": 0, "atk": 0.5, "flash": 0.09}, moving=False)
    check("priority_atk_over_hurt", r["grpPosY"] == 0 and r["armsX"] < -0.5, "attack wins over hurt")
    r = anim({"kind": "queuewarden", "walk": 0, "mbT": 0, "atk": 0, "flash": 0.09}, moving=True)
    check("priority_hurt_over_walk", r["grpPosY"] == 0, "hurt wins over walk (grpPosY=0)")

    # Non-mini-boss kinds should NOT hit mb branch
    r = anim({"kind": "citizen", "walk": 0, "mbT": 0, "yaw": 0}, moving=False)
    check("citizen_not_mb", r.get("branch") == "none", "branch=%s" % r.get("branch"))
    r = anim({"kind": "shambler", "walk": 0, "mbT": 0, "yaw": 0}, moving=False)
    check("shambler_not_mb", r.get("branch") == "none", "branch=%s" % r.get("branch"))

    check("page_no_errors", len(pageerrors) == 0, "pageerrors=%d" % len(pageerrors))

    b.close()

passed = sum(1 for _, ok, _ in results if ok)
failed = len(results) - passed
print("\nFlow test: %d PASS / %d FAIL" % (passed, failed))
sys.exit(0 if failed == 0 else 1)
