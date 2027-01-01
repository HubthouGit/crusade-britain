#!/usr/bin/env python3
"""P gate for v95 (CP24 NPC animations) — Playwright validation.

Verifies:
  1. Page loads with 0 uncaught page errors.
  2. Core frontend systems active (CB82, CB18.rebuildHero, title, zoneMap, hudGate).
  3. CB85 J25 markers present in source (npcBreath, npcK, armBase, armSway, NPC branch).
  4. NPC archetypes spawned in-scene via on() — citizen/merchant/clergy/guard
     present in CB18.enemies() with valid mesh structures.
  5. npcBreath state field present on NPC entities.
  6. Enemy animation branch still intact (shambler check preserved).
"""
import sys
from playwright.sync_api import sync_playwright

PATH = "/home/user/crusade-britain-v95-npc-animations.html"

results = []
pageerrors = []

with sync_playwright() as p:
    br = p.chromium.launch(args=['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--single-process'])
    pg = br.new_page()
    pg.on("pageerror", lambda e: pageerrors.append(str(e)))
    pg.goto("file://" + PATH, wait_until="domcontentloaded", timeout=120000)
    pg.wait_for_timeout(5000)

    # 1. Page errors
    results.append(("page_no_errors", len(pageerrors) == 0, "pageerrors=%d" % len(pageerrors)))

    # 2. Frontend systems
    syscheck = pg.evaluate("() => {"
        " return {"
        "   cb82: !!window.CB82,"
        "   rebuildHero: !!(window.CB18 && window.CB18.rebuildHero),"
        "   titleScreen: !!document.getElementById('cb82-title'),"
        "   zoneMap: !!document.getElementById('cb82-zonemap'),"
        "   hudGate: !!document.getElementById('cb82-hud-gate')"
        " };"
        "}")
    for k, v in syscheck.items():
        results.append((k, v is True, "value=%s" % v))

    # 3. CB85 markers in source
    src_html = pg.evaluate("() => document.documentElement.outerHTML")
    for m in ["CB85 J25", "npcBreath", "npcK", "armBase", "armSway", "n.kind===\"citizen\""]:
        results.append(("marker_%s" % m.replace(" ", "_").replace('"', ''), m in src_html, "in source"))

    # 4. NPC archetypes spawned — check CB18.enemies()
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
        results.append(("npc_spawned_%s" % k, cnt > 0, "count=%d" % cnt))

    # 5. NPC mesh structures valid
    mesh_check = pg.evaluate("() => {"
        " const ens = window.CB18.enemies();"
        " const out = {};"
        " for (const e of ens) {"
        "   if (['citizen','merchant','clergy','guard'].includes(e.kind)) {"
        "     const m = e.mesh;"
        "     out[e.kind] = m && m.group ? {"
        "       hasGroup: true, children: m.group.children.length,"
        "       hasBody: !!m.body, hasArms: !!m.arms, hasLegL: !!m.legL, hasLegR: !!m.legR, hasMat: !!m.mat"
        "     } : { hasGroup: false };"
        "   }"
        " }"
        " return out;"
        "}")
    for k, v in mesh_check.items():
        ok = v.get('hasGroup') and v.get('children', 0) > 0 and v.get('hasBody') and v.get('hasArms') and v.get('hasLegL') and v.get('hasLegR') and v.get('hasMat')
        results.append(("npc_mesh_%s" % k, ok, str(v)[:120]))

    # 6. npcBreath state field on NPC entities
    npcBreath_check = pg.evaluate("() => {"
        " const ens = window.CB18.enemies();"
        " const e = ens.find(x => x.kind === 'citizen');"
        " return e ? ('npcBreath' in e && typeof e.npcBreath === 'number') : false;"
        "}")
    results.append(("npcBreath_state_field", npcBreath_check, "on citizen=%s" % npcBreath_check))

    # 7. Enemy animation branch intact
    enemy_anim = "e.group.rotation.z=n.kind===\"shambler\"?Math.sin(n.walk*.5)*.06:0" in src_html
    results.append(("enemy_anim_intact", enemy_anim, "shambler anim preserved"))

    br.close()

# Report
passed = sum(1 for _, ok, _ in results if ok)
failed = sum(1 for _, ok, _ in results if not ok)
for name, ok, detail in results:
    print("[%s] %s — %s" % ("PASS" if ok else "FAIL", name, detail))
print()
print("=== P GATE: %d PASS / %d FAIL ===" % (passed, failed))
print("Page errors: %d" % len(pageerrors))
for e in pageerrors[:5]:
    print("  %s" % e[:200])
sys.exit(0 if failed == 0 and len(pageerrors) == 0 else 1)
