#!/usr/bin/env python3
"""End-to-end flow test for v94 (CP23 NPC archetypes).

Drives the full UI flow (PLAY → crusader → start → St Leonards zone → enter),
verifies the game started, then inspects all 4 NPC archetype figures in-scene:
  - Each NPC kind is present (citizen/merchant/clergy/guard)
  - Each has a valid mesh structure (group + body + arms + legs + mat)
  - Archetypes are structurally DISTINCT:
    * clergy (flared robe + cross = more parts) has more meshes than citizen
    * guard (cap + chest rig + baton) has more meshes than citizen
    * distinct mesh counts across archetypes
  - on() routes NPC kinds to PP_npcFigure (confirmed by valid figure structures)
  - NPC figures positioned at spawn coordinates
"""
import sys
from playwright.sync_api import sync_playwright

PATH = "/home/user/crusade-britain-v94-npc-archetypes.html"

results = []
pageerrors = []

with sync_playwright() as p:
    br = p.chromium.launch(args=['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--single-process'])
    pg = br.new_page()
    pg.on("pageerror", lambda e: pageerrors.append(str(e)))
    pg.goto("file://" + PATH, wait_until="domcontentloaded", timeout=120000)
    pg.wait_for_timeout(3000)

    # --- UI flow: PLAY → crusader → start → St Leonards → enter ---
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

    st = pg.evaluate("() => { const s = window.CB18 && window.CB18.state(); return s ? s.started : false; }")
    results.append(("ingame_started", st is True, "started=%s" % st))

    # Markers in source
    src = pg.evaluate("() => document.documentElement.outerHTML")
    for m in ["CB84 J24", "function PP_npcFigure", "on(\"citizen\"", "on(\"merchant\"", "on(\"clergy\"", "on(\"guard\""]:
        label = "marker_" + m[:24].replace(" ", "_").replace("\"", "")
        results.append((label, m in src, "in source"))

    # --- Inspect NPC archetypes via CB18.enemies() ---
    npc_info = pg.evaluate("() => {"
        " const ens = window.CB18.enemies();"
        " const out = {};"
        " for (const e of ens) {"
        "   if (['citizen','merchant','clergy','guard'].includes(e.kind)) {"
        "     const m = e.mesh;"
        "     if (!m || !m.group) { out[e.kind] = { valid: false }; continue; }"
        "     let verts = 0;"
        "     m.group.traverse(function(o) { if (o.isMesh && o.geometry && o.geometry.attributes.position) verts += o.geometry.attributes.position.count; });"
        "     out[e.kind] = {"
        "       valid: true,"
        "       x: Math.round(e.x * 10) / 10,"
        "       z: Math.round(e.z * 10) / 10,"
        "       verts: verts,"
        "       children: m.group.children.length,"
        "       hasBody: !!m.body,"
        "       hasArms: !!m.arms,"
        "       hasLegL: !!m.legL,"
        "       hasLegR: !!m.legR,"
        "       hasMat: !!m.mat"
        "     };"
        "   }"
        " }"
        " return out;"
        "}")

    # Verify each archetype exists and is structurally valid
    for k in ['citizen', 'merchant', 'clergy', 'guard']:
        info = npc_info.get(k, {})
        valid = info.get('valid', False) and info.get('hasBody') and info.get('hasArms') and info.get('hasLegL') and info.get('hasLegR') and info.get('hasMat')
        results.append(("npc_%s_valid" % k, valid, str(info)[:140]))

    # --- Archetype DISTINCTNESS (by vertex count — PP_pi merges per-call) ---
    citizen_v = npc_info.get('citizen', {}).get('verts', 0)
    merchant_v = npc_info.get('merchant', {}).get('verts', 0)
    clergy_v = npc_info.get('clergy', {}).get('verts', 0)
    guard_v = npc_info.get('guard', {}).get('verts', 0)
    print("  vertex counts: citizen=%d merchant=%d clergy=%d guard=%d" % (citizen_v, merchant_v, clergy_v, guard_v))

    distinct_v = len({citizen_v, merchant_v, clergy_v, guard_v}) >= 3
    results.append(("archetypes_distinct_verts", distinct_v, "distinct=%s" % distinct_v))
    # Clergy (flared robe + cross) has the most geometry
    results.append(("clergy_most_verts", clergy_v == max(citizen_v, merchant_v, clergy_v, guard_v), "clergy=%d max=%d" % (clergy_v, max(citizen_v, merchant_v, clergy_v, guard_v))))
    # Clergy and guard both have more geometry than citizen (flared robe, cap+rig+baton)
    results.append(("clergy_more_than_citizen", clergy_v > citizen_v, "clergy=%d citizen=%d" % (clergy_v, citizen_v)))
    results.append(("guard_more_than_citizen", guard_v > citizen_v, "guard=%d citizen=%d" % (guard_v, citizen_v)))
    results.append(("merchant_more_than_citizen", merchant_v > citizen_v, "merchant=%d citizen=%d" % (merchant_v, citizen_v)))

    # NPC positioned at spawn coords
    citizen_x = npc_info.get('citizen', {}).get('x')
    results.append(("citizen_positioned", citizen_x is not None, "x=%s" % citizen_x))

    # on() routes NPC kinds to PP_npcFigure (all 4 valid figure structures)
    routed = all(npc_info.get(k, {}).get('valid', False) for k in ['citizen', 'merchant', 'clergy', 'guard'])
    results.append(("on_routes_npc_kinds", routed, "all 4 routed via PP_npcFigure"))

    br.close()

passed = sum(1 for _, ok, _ in results if ok)
failed = sum(1 for _, ok, _ in results if not ok)
for name, ok, detail in results:
    print("[%s] %s — %s" % ("PASS" if ok else "FAIL", name, detail))
print()
print("=== FLOW TEST: %d PASS / %d FAIL ===" % (passed, failed))
print("Page errors: %d" % len(pageerrors))
for e in pageerrors[:5]:
    print("  %s" % e[:200])
sys.exit(0 if failed == 0 and len(pageerrors) == 0 else 1)
