#!/usr/bin/env python3
"""Flow test for v98 (CB87 J28 big boss #1 model + signature weapon).

Drives the UI flow (PLAY → crusader → start → St Leonards zone → enter),
verifies ingame/CB18.started + markers, then verifies the big boss figure
structure (proper arms pivot, mace geometry, scale, vertex count) and
regression of NPC + mini-boss figures. The big boss routes to the enemy
animation branch (arms pivot non-null, so the enemy branch targets arms
safely).
"""
import sys
from playwright.sync_api import sync_playwright

PATH = "/home/user/crusade-britain-v98-big-boss.html"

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
    for m in ["CB87 J28", "PP_bigBossFigure", "mayorofhastings", "Mayor's Mace"]:
        check("marker_%s" % m.replace(" ", "_").replace('"', '').replace("'", ""), m in src, "in source")

    # Big boss figure structure
    bb_geo = pg.evaluate("() => {"
        " const ens = window.CB18.enemies();"
        " for (const e of ens) {"
        "   if (e.kind === 'mayorofhastings') {"
        "     const m = e.mesh;"
        "     if (!m || !m.group) return { ok: false };"
        "     let tris = 0, meshCount = 0;"
        "     m.group.traverse(function(c) {"
        "       if (c.isMesh && c.geometry && c.geometry.attributes.position) {"
        "         tris += c.geometry.attributes.position.count / 3;"
        "         meshCount++;"
        "       }"
        "     });"
        "     return {"
        "       ok: true, children: m.group.children.length, tris: tris,"
        "       hasBody: !!m.body, hasArms: !!m.arms, hasLegL: !!m.legL, hasLegR: !!m.legR, hasMat: !!m.mat,"
        "       hasScale: m.scale !== undefined, scale: m.scale, meshCount: meshCount,"
        "       hp: e.hp, maxHp: e.maxHp, aggro: e.aggro"
        "     };"
        "   }"
        " }"
        " return {};"
        "}")
    check("bigboss_spawned", bb_geo.get('ok') is True, "spawned=%s" % bb_geo.get('ok'))
    check("bigboss_has_arms", bb_geo.get('hasArms') is True, "arms pivot present (mace attached)")
    check("bigboss_has_scale", bb_geo.get('hasScale') is True, "scale=%s" % bb_geo.get('scale'))
    check("bigboss_scale_1_25", bb_geo.get('scale') == 1.25, "scale=%s (expected 1.25)" % bb_geo.get('scale'))
    check("bigboss_tris", bb_geo.get('tris', 0) > 100, "tris=%.0f" % bb_geo.get('tris', 0))
    check("bigboss_mesh_count", bb_geo.get('meshCount', 0) >= 4, "meshes=%d (body+arms+2legs, mace in arms)" % bb_geo.get('meshCount', 0))
    check("bigboss_stats", bb_geo.get('hp', 0) > 0 and bb_geo.get('maxHp', 0) > 0, "hp=%s maxHp=%s aggro=%s" % (bb_geo.get('hp'), bb_geo.get('maxHp'), bb_geo.get('aggro')))

    # NPC + mini-boss regression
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
        check("regression_%s" % k, cnt > 0, "count=%d" % cnt)

    # Verify big boss animation safety — arms pivot must be non-null so
    # the enemy animation branch (e.arms.rotation.x) doesn't crash
    anim_safe = pg.evaluate("() => {"
        " const ens = window.CB18.enemies();"
        " for (const e of ens) {"
        "   if (e.kind === 'mayorofhastings') {"
        "     return e.mesh && e.mesh.arms && typeof e.mesh.arms.rotation !== 'undefined';"
        "   }"
        " }"
        " return false;"
        "}")
    check("bigboss_anim_safe", anim_safe is True, "arms pivot non-null for enemy anim branch")

    # Verify big boss is distinct from basic PP_bossFigure (arms non-null vs null)
    pp_boss_arms_null = pg.evaluate("() => {"
        " const src = document.documentElement.outerHTML;"
        " return src.indexOf('arms:null') > -1;"
        "}")
    check("pp_bossFigure_arms_null_preserved", pp_boss_arms_null is True, "PP_bossFigure arms:null preserved (big boss uses PP_bigBossFigure instead)")

    check("page_no_errors", len(pageerrors) == 0, "pageerrors=%d" % len(pageerrors))

    b.close()

passed = sum(1 for _, ok, _ in results if ok)
failed = len(results) - passed
print("\nFlow test: %d PASS / %d FAIL" % (passed, failed))
sys.exit(0 if failed == 0 else 1)
