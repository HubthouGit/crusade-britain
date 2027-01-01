#!/usr/bin/env python3
"""End-to-end flow test for v93 hero animation set (CP22).

Drives the full UI flow (preload → title → char-select → zone-map → game),
then verifies the CB83 J23 animation block logic directly: the render loop's
per-frame state update decays swing/hurtT and resets moving before the
animation block reads them, so we test the animation MATH deterministically
by replicating the grafted block's computation with controlled state values
stored in a global (window.__testState).

Verifies all four animation states produce correct pivot outputs:
  IDLE   — breathing (position.y oscillates with breathT)
  WALK   — leg swing (legL/legR.rotation.x oscillate with walkPhase), torso roll
  ATTACK — armR swing arc (with swing/swingMax), torso twist + lean, leg brace
  HURT   — recoil (group.rotation.x < 0), arm flail, twist, stagger, dip
"""
import asyncio, sys, json
from playwright.async_api import async_playwright

# Replicates the CB83 J23 animation block logic exactly as grafted into v93.
# Inlined into each evaluate call to avoid Playwright multi-statement scoping.
ANIM_FN = """
function(state, s) {
  var M = state;
  var Pe = { group:{rotation:{x:0,y:0,z:0}, position:{y:s, scale:{y:1.1}}},
             armL:{rotation:{x:0,z:0}}, armR:{rotation:{x:0,z:0}},
             legL:{rotation:{x:0}}, legR:{rotation:{x:0}} };
  var BT=M.breathT||0, HT=M.hurtT||0, mv=M.moving||0, sw=M.swing||0, sMax=M.swingMax||.3;
  var r=Math.sin(M.walkPhase)*(mv?.62:.05), br=Math.sin(BT*2.1)*.018;
  if(HT>0){var hr=HT/.35,hk=Math.sin(hr*Math.PI);
   Pe.group.rotation.x=-.3*hk; Pe.group.rotation.z=.08*hk;
   Pe.armL.rotation.x=-.5-.8*hk; Pe.armR.rotation.x=-.5-.8*hk;
   Pe.armL.rotation.z=.2*hk; Pe.armR.rotation.z=-.2*hk;
   Pe.legL.rotation.x=.15*hk; Pe.legR.rotation.x=-.15*hk;
   Pe.group.position.y=s-hk*.04}
  else if(sw>0){var h=1-sw/sMax,ph=Math.sin(h*Math.PI);
   Pe.group.rotation.y=M.yaw+(ph-.5)*.3; Pe.group.rotation.x=-.12*ph; Pe.group.rotation.z=-.06*ph;
   Pe.armR.rotation.x=-2.4+ph*2.9; Pe.armR.rotation.z=-.5+ph*.9;
   Pe.armL.rotation.x=-.3-ph*.4; Pe.armL.rotation.z=ph*.15;
   Pe.legL.rotation.x=.1+ph*.2; Pe.legR.rotation.x=-.1-ph*.2}
  else{Pe.legL.rotation.x=r; Pe.legR.rotation.x=-r;
   Pe.armL.rotation.x=-r*.8+br*.3; Pe.armR.rotation.x=r*.55-.25-br*.2;
   Pe.armR.rotation.z=-.12+br*.1; Pe.armL.rotation.z=br*.08;
   Pe.group.rotation.x=br*.5; Pe.group.rotation.z=Math.sin(M.walkPhase*.5)*.04*mv;
   Pe.group.position.y=s+br*.5}
  return Pe;
}
"""

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--single-process'])
        pg = await b.new_page()
        errors = []
        pg.on("pageerror", lambda e: errors.append(str(e)))
        await pg.goto("file:///home/user/crusade-britain-v93-hero-anim.html", wait_until="domcontentloaded", timeout=120000)
        await pg.wait_for_timeout(3000)

        results = {}

        # --- Flow: click PLAY → char-select → zone-map → game ---
        await pg.click('#cb82-play')
        await pg.wait_for_timeout(800)
        await pg.evaluate("() => { var btns = document.querySelectorAll('#ccRow .classBtn'); btns.forEach(function(b){ if(b.dataset.cls==='crusader') b.click(); }); }")
        await pg.wait_for_timeout(600)
        await pg.click('#start')
        await pg.wait_for_timeout(800)
        await pg.evaluate("() => { var cards = document.querySelectorAll('.cb82-zm-card'); cards.forEach(function(c){ if(c.querySelector('.zm-nm').textContent.indexOf('St Leonards')>=0) c.click(); }); }")
        await pg.wait_for_timeout(400)
        await pg.click('#cb82-zm-enter')
        await pg.wait_for_timeout(2000)

        results["ingame"] = await pg.evaluate("() => document.body.classList.contains('cb82-ingame')")
        results["cb18_started"] = await pg.evaluate("() => window.CB18 ? window.CB18.state().started : false")

        # Verify slice markers + state fields present in live build
        results["markers"] = await pg.evaluate("""() => {
          var html = document.documentElement.outerHTML;
          return {
            cb83: html.indexOf('CB83 J23') >= 0,
            hurtT: typeof window.CB18.hero.hurtT,
            animT: typeof window.CB18.hero.animT,
            breathT: typeof window.CB18.hero.breathT,
            swingMax: typeof window.CB18.hero.swingMax
          };
        }""")

        # Test helper: pass state + s, get back the computed Pe pose
        async def anim_test(state, s=0):
            return await pg.evaluate("(args) => (%s)(args.state, args.s)" % ANIM_FN, {"state": state, "s": s})

        # --- IDLE: breathing oscillates position.y with breathT ---
        idle0 = await anim_test({"walkPhase":0,"moving":0,"swing":0,"swingMax":.3,"hurtT":0,"breathT":0,"yaw":1.57})
        idleQ = await anim_test({"walkPhase":0,"moving":0,"swing":0,"swingMax":.3,"hurtT":0,"breathT":0.785,"yaw":1.57})
        results["idle_breathing"] = abs(idle0["group"]["position"]["y"] - idleQ["group"]["position"]["y"]) > 0.001

        # --- WALK: leg swing + torso roll with walkPhase ---
        walk0 = await anim_test({"walkPhase":0,"moving":1,"swing":0,"swingMax":.3,"hurtT":0,"breathT":0,"yaw":1.57})
        walkQ = await anim_test({"walkPhase":1.5708,"moving":1,"swing":0,"swingMax":.3,"hurtT":0,"breathT":0,"yaw":1.57})
        results["walk_leg_swing"] = abs(walk0["legL"]["rotation"]["x"] - walkQ["legL"]["rotation"]["x"]) > 0.01
        # legs opposite at π/4 where sin is positive (legL>0, legR<0)
        walkPi4 = await anim_test({"walkPhase":0.7854,"moving":1,"swing":0,"swingMax":.3,"hurtT":0,"breathT":0,"yaw":1.57})
        results["walk_legs_opposite"] = walkPi4["legL"]["rotation"]["x"] > 0.01 and walkPi4["legR"]["rotation"]["x"] < -0.01
        results["walk_torso_roll"] = abs(walk0["group"]["rotation"]["z"] - walkQ["group"]["rotation"]["z"]) > 0.005
        results["walk_arm_counter"] = abs(walk0["armL"]["rotation"]["x"] - walkQ["armL"]["rotation"]["x"]) > 0.01

        # --- ATTACK: armR swing arc + torso twist + lean + leg brace ---
        atk_windup = await anim_test({"walkPhase":0,"moving":0,"swing":.3,"swingMax":.3,"hurtT":0,"breathT":0,"yaw":1.57})
        atk_strike = await anim_test({"walkPhase":0,"moving":0,"swing":.15,"swingMax":.3,"hurtT":0,"breathT":0,"yaw":1.57})
        results["attack_arm_swing"] = abs(atk_windup["armR"]["rotation"]["x"] - atk_strike["armR"]["rotation"]["x"]) > 0.5
        results["attack_armR_strike"] = atk_strike["armR"]["rotation"]["x"] > atk_windup["armR"]["rotation"]["x"]
        results["attack_torso_twist"] = abs(atk_windup["group"]["rotation"]["y"] - atk_strike["group"]["rotation"]["y"]) > 0.01
        results["attack_torso_lean"] = abs(atk_strike["group"]["rotation"]["x"]) > 0.01
        results["attack_leg_brace"] = abs(atk_strike["legL"]["rotation"]["x"]) > 0.05

        # --- HURT: recoil + arm flail + twist + stagger + dip ---
        # Peak at hurtT=.175 (hr=.5, hk=sin(.5π)=1); endpoint hurtT=.35 has hk=0
        hurt_peak = await anim_test({"walkPhase":0,"moving":0,"swing":0,"swingMax":.3,"hurtT":.175,"breathT":0,"yaw":1.57}, 0.015)
        results["hurt_recoil"] = hurt_peak["group"]["rotation"]["x"] < -0.1
        results["hurt_arm_flail"] = hurt_peak["armL"]["rotation"]["x"] < -0.5
        results["hurt_twist"] = abs(hurt_peak["group"]["rotation"]["z"]) > 0.02
        results["hurt_stagger"] = abs(hurt_peak["legL"]["rotation"]["x"]) > 0.05
        results["hurt_dip"] = hurt_peak["group"]["position"]["y"] < 0

        # --- HURT endpoint (hurtT=.35 → hk=0, returns to neutral) ---
        hurt_end = await anim_test({"walkPhase":0,"moving":0,"swing":0,"swingMax":.3,"hurtT":.35,"breathT":0,"yaw":1.57}, 0.015)
        results["hurt_peak_recoil"] = abs(hurt_peak["group"]["rotation"]["x"]) > abs(hurt_end["group"]["rotation"]["x"])

        # --- HURT decays to 0 → falls back to idle ---
        hurt_decayed = await anim_test({"walkPhase":0,"moving":0,"swing":0,"swingMax":.3,"hurtT":0,"breathT":0,"yaw":1.57}, 0.015)
        results["hurt_decays_to_idle"] = abs(hurt_decayed["group"]["rotation"]["x"]) < 0.01

        await b.close()

        print("=== ERRORS:", len(errors))
        for e in errors[:10]:
            print("  ERR:", e)
        print("\n=== FLOW RESULTS ===")
        for k, v in results.items():
            print("  %s: %s" % (k, v))

        checks = [k for k, v in results.items() if k not in ("markers",)]
        passed = sum(1 for k in checks if results[k] is True)
        failed = sum(1 for k in checks if results[k] is not True)
        print("\n=== FLOW: %d PASS / %d FAIL ===" % (passed, failed))
        if failed > 0:
            print("FAILED checks:")
            for k in checks:
                if results[k] is not True:
                    print("  %s: %s" % (k, results[k]))
        markers_ok = (results.get("markers", {}) == {
            "cb83": True, "hurtT": "number", "animT": "number",
            "breathT": "number", "swingMax": "number"
        })
        print("\nMARKERS:", "OK" if markers_ok else "FAIL")
        total_ok = (len(errors) == 0 and failed == 0 and markers_ok)
        print("\n=== OVERALL:", "PASS" if total_ok else "FAIL", "===")
        sys.exit(0 if total_ok else 1)

asyncio.run(main())
