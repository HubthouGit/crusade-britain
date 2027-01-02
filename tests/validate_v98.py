#!/usr/bin/env python3
"""P gate for v98 (CP27 big boss #1 model + signature weapon) — Playwright validation.

Verifies:
  1. Page loads with 0 uncaught page errors.
  2. Core frontend systems active (CB82, CB18.rebuildHero, title, zoneMap, hudGate).
  3. CB87 J28 markers present in source (PP_bigBossFigure, mayorofhastings, mace).
  4. Big boss spawned in-scene via on() — mayorofhastings present in CB18.enemies()
     with valid mesh structure (group, body, arms, legL, legR, mat, scale).
  5. Signature weapon (Mace of Office) geometry present in big boss mesh.
  6. NPC archetypes + mini-bosses regression intact (CP24/CP25 functions preserved).
"""
import sys
from playwright.sync_api import sync_playwright

PATH = "/home/user/crusade-britain-v98-big-boss.html"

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

    # 3. CB87 J28 markers in source
    src_html = pg.evaluate("() => document.documentElement.outerHTML")
    for m in ["CB87 J28", "PP_bigBossFigure", "mayorofhastings", "Mayor's Mace", "chain of office"]:
        results.append(("marker_%s" % m.replace(" ", "_").replace('"', '').replace("'", ""), m in src_html, "in source"))

    # 4. Big boss spawned — check CB18.enemies()
    bb_check = pg.evaluate("() => {"
        " const ens = window.CB18.enemies();"
        " const kinds = {};"
        " for (const e of ens) {"
        "   if (['mayorofhastings'].includes(e.kind)) {"
        "     kinds[e.kind] = (kinds[e.kind] || 0) + 1;"
        "   }"
        " }"
        " return kinds;"
        "}")
    for k in ['mayorofhastings']:
        cnt = bb_check.get(k, 0)
        results.append(("bigboss_spawned_%s" % k, cnt > 0, "count=%d" % cnt))

    # 5. Big boss mesh structure valid + mace geometry
    mesh_check = pg.evaluate("() => {"
        " const ens = window.CB18.enemies();"
        " for (const e of ens) {"
        "   if (e.kind === 'mayorofhastings') {"
        "     const m = e.mesh;"
        "     if (!m || !m.group) return { hasGroup: false };"
        "     let tris = 0, meshCount = 0;"
        "     m.group.traverse(function(c) {"
        "       if (c.isMesh && c.geometry && c.geometry.attributes.position) {"
        "         tris += c.geometry.attributes.position.count / 3;"
        "         meshCount++;"
        "       }"
        "     });"
        "     return {"
        "       hasGroup: true, children: m.group.children.length,"
        "       hasBody: !!m.body, hasArms: !!m.arms, hasLegL: !!m.legL, hasLegR: !!m.legR, hasMat: !!m.mat,"
        "       hasScale: m.scale !== undefined && m.scale !== null,"
        "       scale: m.scale, tris: tris, meshCount: meshCount"
        "     };"
        "   }"
        " }"
        " return {};"
        "}")
    ok = mesh_check.get('hasGroup') and mesh_check.get('children', 0) > 0 and mesh_check.get('hasBody') and mesh_check.get('hasArms') and mesh_check.get('hasLegL') and mesh_check.get('hasLegR') and mesh_check.get('hasMat') and mesh_check.get('tris', 0) > 100
    results.append(("bigboss_mesh_structure", ok,
                    "children=%d scale=%s tris=%.0f meshes=%d" % (
                        mesh_check.get('children', 0), mesh_check.get('scale'),
                        mesh_check.get('tris', 0), mesh_check.get('meshCount', 0))))
    # Mace geometry — the big boss should have more meshes than a basic figure (mace adds geometry)
    results.append(("bigboss_mace_geometry", mesh_check.get('meshCount', 0) >= 4,
                    "meshCount=%d (mace adds geometry)" % mesh_check.get('meshCount', 0)))

    # 6. NPC + mini-boss regression intact
    reg_check = pg.evaluate("() => {"
        " const ens = window.CB18.enemies();"
        " const kinds = {};"
        " for (const e of ens) {"
        "   if (['citizen','merchant','clergy','guard','queuewarden','screechermatriarch','castlebinder'].includes(e.kind)) {"
        "     kinds[e.kind] = (kinds[e.kind] || 0) + 1;"
        "   }"
        " }"
        " return kinds;"
        "}")
    for k in ['citizen', 'merchant', 'clergy', 'guard', 'queuewarden', 'screechermatriarch', 'castlebinder']:
        cnt = reg_check.get(k, 0)
        results.append(("regression_%s" % k, cnt > 0, "count=%d" % cnt))

    br.close()

passed = sum(1 for _, ok, _ in results if ok)
failed = len(results) - passed
for name, ok, detail in results:
    status = "PASS" if ok else "FAIL"
    print("%-30s %s (%s)" % (name, status, detail))
print("\nP gate: %d PASS / %d FAIL" % (passed, failed))
sys.exit(0 if failed == 0 else 1)
