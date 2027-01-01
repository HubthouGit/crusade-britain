#!/usr/bin/env python3
"""Custom Playwright P gate for v93 hero animation build."""
import asyncio, sys
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--single-process'])
        pg = await b.new_page()
        errors = []
        pg.on("pageerror", lambda e: errors.append(str(e)))
        await pg.goto("file:///home/user/crusade-britain-v93-hero-anim.html", wait_until="domcontentloaded", timeout=120000)
        await pg.wait_for_timeout(3000)
        r = await pg.evaluate("""() => {
          var out = {};
          out.cb19 = !!window.CB19;
          out.cb18 = !!window.CB18;
          out.cb82 = !!window.CB82;
          out.cb74 = !!window.CB74;
          out.rebuildHero = !!(window.CB18 && window.CB18.rebuildHero);
          out.titleScreen = !!document.getElementById('cb82-title');
          out.zoneMap = !!document.getElementById('cb82-zonemap');
          out.hudGate = !!document.getElementById('cb82-hud-gate');
          var dock = document.getElementById('dock22');
          out.dockComputed = dock ? getComputedStyle(dock).display : 'none';
          var bars = document.getElementById('bars');
          out.barsComputed = bars ? getComputedStyle(bars).display : 'none';
          var map22 = document.getElementById('map22');
          out.map22Computed = map22 ? getComputedStyle(map22).display : 'none';
          out.cb82Screen = window.CB82 ? window.CB82.screen : 'no-cb82';
          out.cb18Started = window.CB18 ? window.CB18.state().started : 'no-cb18';
          out.sex = window.CB82 ? window.CB82.sex : 'none';
          out.heroMesh = !!(window.CB19 && window.CB19.heroMesh && window.CB19.heroMesh.group);
          out.pee = typeof window.Pe !== 'undefined';
          // CB83 J23 hero animation set — check new state fields + animation block
          var M = window.CB18 && window.CB18.hero;
          out.heroStateFields = M ? {
            hurtT: typeof M.hurtT,
            animT: typeof M.animT,
            breathT: typeof M.breathT,
            swingMax: typeof M.swingMax
          } : 'no-hero';
          out.animMarker = src => src.indexOf('CB83 J23') >= 0;
          // check the animation block exists in source (via the page's own src)
          out.cb83InSource = document.documentElement.outerHTML.indexOf('CB83 J23') >= 0;
          return out;
        }""")
        await b.close()
        print("ERRORS:", len(errors))
        for e in errors[:10]:
            print("  ERR:", e)
        print("RESULT:")
        for k, v in r.items():
            print(f"  {k}: {v}")
        ok = (len(errors) == 0 and r.get('cb82') and r.get('rebuildHero') and
              r.get('titleScreen') and r.get('zoneMap') and r.get('hudGate') and
              r.get('cb83InSource') and r.get('heroStateFields') and
              r['heroStateFields'].get('hurtT') == 'number' and
              r['heroStateFields'].get('animT') == 'number' and
              r['heroStateFields'].get('breathT') == 'number' and
              r['heroStateFields'].get('swingMax') == 'number')
        print("\nGATE:", "PASS" if ok else "FAIL")
        sys.exit(0 if ok else 1)

asyncio.run(main())
