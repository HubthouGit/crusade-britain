#!/usr/bin/env python3
"""P gate for v97 (CP26 mini-boss animations + hit/death VFX) — Playwright validation.

Verifies:
  1. Page loads with 0 uncaught page errors.
  2. Core frontend systems active (CB82, CB18.rebuildHero, title, zoneMap, hudGate).
  3. CB86 J27 markers present in source (mbK, mbT, MINI-BOSS DEFEATED, mini-boss anim branch).
  4. Mini-bosses spawned with valid mesh structures (all 3 kinds).
  5. Mini-boss animation branch active — mbK check present, anim code in source.
  6. Enhanced hit VFX markers present (os/gi/fi in as() for mini-boss kinds).
  7. Enhanced death VFX markers present (MINI-BOSS DEFEATED text in death block).
  8. NPC archetypes + mini-boss figures regression intact (CP25 functions preserved).
"""
import sys
from playwright.sync_api import sync_playwright

PATH = "/home/user/crusade-britain-v97-mini-boss-anim-vfx.html"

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

    # 3. CB86 J27 markers in source
    src_html = pg.evaluate("() => document.documentElement.outerHTML")
    for m in ["CB86 J27", "mbK", "mbT", "MINI-BOSS DEFEATED", "mbT*2.1", "screechermatriarch", "castlebinder"]:
        results.append(("marker_%s" % m.replace(" ", "_").replace('"', ''), m in src_html, "in source"))

    # 4. Mini-bosses spawned — check CB18.enemies()
    mini_check = pg.evaluate("() => {"
        " const ens = window.CB18.enemies();"
        " const kinds = {};"
        " for (const e of ens) {"
        "   if (['queuewarden','screechermatriarch','castlebinder'].includes(e.kind)) {"
        "     kinds[e.kind] = (kinds[e.kind] || 0) + 1;"
        "   }"
        " }"
        " return kinds;"
        "}")
    for k in ['queuewarden', 'screechermatriarch', 'castlebinder']:
        cnt = mini_check.get(k, 0)
        results.append(("miniboss_spawned_%s" % k, cnt > 0, "count=%d" % cnt))

    # 5. Mini-boss mesh structures valid
    mesh_check = pg.evaluate("() => {"
        " const ens = window.CB18.enemies();"
        " const out = {};"
        " for (const e of ens) {"
        "   if (['queuewarden','screechermatriarch','castlebinder'].includes(e.kind)) {"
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
        results.append(("miniboss_mesh_%s" % k, ok, "children=%d" % v.get('children', 0)))

    # 6. Enhanced hit VFX markers — verify the mini-boss hit VFX code is in as()
    hit_vfx_check = pg.evaluate("() => {"
        " const src = document.documentElement.outerHTML;"
        " return {"
        "   hitVfx: src.indexOf('gi(n.x,n.z,2.5') > -1,"
        "   hitShake: src.indexOf('fi=Math.min(.4,fi+.12)') > -1,"
        "   hitOs: src.indexOf('os(n.x,1.4,n.z,i?24:14') > -1"
        " };"
        "}")
    for k, v in hit_vfx_check.items():
        results.append((k, v is True, "value=%s" % v))

    # 7. Enhanced death VFX markers
    death_vfx_check = pg.evaluate("() => {"
        " const src = document.documentElement.outerHTML;"
        " return {"
        "   deathText: src.indexOf('MINI-BOSS DEFEATED') > -1,"
        "   deathOs: src.indexOf('os(n.x,1.3,n.z,40') > -1,"
        "   deathRing: src.indexOf('gi(n.x,n.z,3.5') > -1,"
        "   deathShake: src.indexOf('fi=Math.min(.5,fi+.2)') > -1"
        " };"
        "}")
    for k, v in death_vfx_check.items():
        results.append((k, v is True, "value=%s" % v))

    # 8. NPC archetypes + mini-boss figures regression intact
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
        results.append(("npc_regression_%s" % k, cnt > 0, "count=%d" % cnt))

    br.close()

passed = sum(1 for _, ok, _ in results if ok)
failed = len(results) - passed
for name, ok, detail in results:
    status = "PASS" if ok else "FAIL"
    print("%-30s %s (%s)" % (name, status, detail))
print("\nP gate: %d PASS / %d FAIL" % (passed, failed))
sys.exit(0 if failed == 0 else 1)
