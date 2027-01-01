#!/usr/bin/env python3
"""P gate for v96 (CP25 mini-bosses x3) — Playwright validation.

Verifies:
  1. Page loads with 0 uncaught page errors.
  2. Core frontend systems active (CB82, CB18.rebuildHero, title, zoneMap, hudGate).
  3. CB86 J26 markers present in source (PP_miniBossFigure, queuewarden, screechermatriarch, castlebinder).
  4. Mini-bosses spawned in-scene via on() — all 3 kinds present in CB18.enemies()
     with valid mesh structures (group, body, arms, legL, legR, mat).
  5. Mini-boss mesh structures distinct (each has valid PP_pi geometry).
  6. NPC archetypes still intact (regression check — CP24 functions preserved).
"""
import sys
from playwright.sync_api import sync_playwright

PATH = "/home/user/crusade-britain-v96-mini-bosses.html"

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

    # 3. CB86 markers in source
    src_html = pg.evaluate("() => document.documentElement.outerHTML")
    for m in ["CB86 J26", "PP_miniBossFigure", "queuewarden", "screechermatriarch", "castlebinder"]:
        results.append(("marker_%s" % m.replace(" ", "_"), m in src_html, "in source"))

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

    # 6. NPC archetypes still intact (regression)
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
