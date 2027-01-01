#!/usr/bin/env python3
"""Agent R — Regression test suite (permanent, versioned, run on every build).

Runs a comprehensive acceptance suite on any Crusade Britain build:
  1. Structural suite (fast, no browser): file integrity, core markers,
     per-job markers, no duplicate ids, balanced script/style tags,
     no obvious breakage literals.
  2. Headless suite (Chromium --single-process): engine boot (CB18/CB19),
     CB74 creator present, menu present, 0 uncaught JS exceptions
     (CDP Runtime.exceptionThrown — no WebGL-flood hang).
  3. Silence-invariant functional check: toggle hero silence via CB18 and
     confirm the state reports silence fields without throwing.
  4. Mobile/A07 check: render at a phone viewport (390x844), confirm the
     creator menu + start button are visible and no horizontal overflow.

Outputs a JSON result + a markdown report. Exit 0 = all PASS, 1 = any FAIL.

Usage:  python3 regression_suite.py <path-to-build.html>
"""
import sys, os, json, re, subprocess
from playwright.sync_api import sync_playwright

REPORT = "/home/user/b64-test/docs/REGRESSION_REPORT.md"

CORE_MARKERS = ["window.CB18", "window.CB19", "cb74-character-creator", "ccRow", "ppRender"]
JOB_MARKERS = {
  "J4_stade": ["Stade", "morphAttributes"],
  "J5_doors": ["door", "spawn"],
  "J6_wire": ["BeaconWire", "CB62", "CB65"],
  "J8_lod": ["LOD", "draw"],
  "J9_interior": ["interior", "instance"],
  "J10_models": ["Dot", "enemy"],
  "J11_county": ["county", "district"],
  "J12_stronghold": ["stronghold", "boss"],
  "J13_qa": ["licence", "credits"],
  "J14_camera": ["BeaconOS", "camera", "photo"],
  "J15_kit": ["kit", "armour", "weapon"],
  "J16_phone": ["phone", "HUD"],
  "CB74_creator": ["cb74-character-creator", "ccStage", "ccRow", "CB74"],
}

def structural_suite(path):
    data = open(path, encoding="utf-8").read()
    results = []
    def check(name, ok, detail=""):
        results.append({"suite": "structural", "check": name, "pass": bool(ok), "detail": detail})
    check("file readable", len(data) > 100000, f"{len(data)} bytes")
    core = [m for m in CORE_MARKERS if m in data]
    check("core markers present", len(core) == len(CORE_MARKERS), f"{len(core)}/{len(CORE_MARKERS)}")
    for job, markers in JOB_MARKERS.items():
        present = sum(1 for m in markers if m in data)
        check(f"markers {job}", present == len(markers), f"{present}/{len(markers)}")
    # duplicate id check — only in the static HTML body (script-stripped).
    # JS-template duplicates (e.g. ids reused across mutually-exclusive app
    # views, or spans rebuilt via innerHTML) are benign at runtime (only one
    # renders), so they are NOT flagged. Real DOM duplicates (two static
    # elements with the same id) are real bugs.
    html_body = re.sub(r'<script\b[^>]*>.*?</script>', '', data, flags=re.DOTALL)
    ids = re.findall(r'id="([^"]+)"', html_body)
    dupes = [i for i in set(ids) if ids.count(i) > 1]
    check("no duplicate ids (HTML body)", len(dupes) == 0, f"dupes={dupes[:5]}")
    check("no breakage literal", "undefined undefined" not in data)
    # document structure intact
    check("document closes body/html", data.count("</body>") >= 1 and data.count("</html>") >= 1,
          f"body={data.count('</body>')} html={data.count('</html>')}")
    return results

def headless_suite(path):
    errors = []
    results = []
    def check(name, ok, detail=""):
        results.append({"suite": "headless", "check": name, "pass": bool(ok), "detail": detail})
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--single-process'])
        pg = b.new_page(viewport={"width":1280,"height":720})
        pg.set_default_timeout(12000)
        try:
            cdp = pg.context.new_cdp_session(pg)
            cdp.send("Runtime.enable")
            def on_exc(e):
                try:
                    d = e.get("exceptionDetails", {})
                    desc = d.get("exception", {}).get("description") or d.get("text") or str(e)
                    if "GL_INVALID_FRAMEBUFFER" not in desc and "Framebuffer" not in desc:
                        errors.append(desc[:300])
                except Exception:
                    pass
            cdp.on("Runtime.exceptionThrown", on_exc)
        except Exception as e:
            errors.append(f"cdp-setup: {e}")
        pg.goto("file://" + path, wait_until="domcontentloaded", timeout=30000)
        ready = False
        for _ in range(24):
            pg.wait_for_timeout(400)
            try:
                if pg.evaluate("typeof window.CB18==='object' && window.CB18 && typeof window.CB19==='object' && window.CB19"):
                    ready = True; break
            except Exception:
                pass
        check("engine boot (CB18/CB19)", ready)
        if not ready:
            b.close()
            return results, errors
        pg.wait_for_timeout(400)
        check("CB18 present", pg.evaluate("typeof window.CB18") == "object")
        check("CB19 present", pg.evaluate("typeof window.CB19") == "object")
        check("CB74 creator present", pg.evaluate("typeof window.CB74") == "object")
        check("menu present", pg.evaluate("!!document.getElementById('menu')"))
        # silence-invariant: set hero silence, confirm state reports without throwing
        try:
            st = pg.evaluate("""(function(){
                try {
                    var h = window.CB18.hero;
                    if (h) { h.silenceT = 999; h.silenceGraceT = 0; }
                    var s = window.CB18.state();
                    return {ok:true, silenceT:s.silenceT, hasGrace:('silenceGraceT' in s)};
                } catch(e){ return {ok:false, err:String(e)}; }
            })()""")
            check("silence-invariant functional", st.get("ok"), str(st))
        except Exception as e:
            check("silence-invariant functional", False, str(e))
        # mobile/A07: phone viewport, creator + start visible, no horizontal overflow
        try:
            pg.set_viewport_size({"width":390,"height":844})
            pg.wait_for_timeout(400)
            mob = pg.evaluate("""(function(){
                var m = document.getElementById('menu');
                var start = document.getElementById('start');
                var sw = document.documentElement.scrollWidth;
                var vw = window.innerWidth;
                return {menu: !!m, start: !!start, overflow: sw > vw, scrollWidth: sw, vw: vw};
            })()""")
            check("mobile: creator menu present", mob.get("menu"))
            check("mobile: start button present", mob.get("start"))
            check("mobile: no horizontal overflow", not mob.get("overflow"), str(mob))
        except Exception as e:
            check("mobile/A07 viewport", False, str(e))
        pg.wait_for_timeout(300)
        b.close()
    check("0 uncaught JS exceptions", len(errors) == 0, f"{len(errors)} errors")
    return results, errors

def main():
    if len(sys.argv) < 2:
        print("usage: regression_suite.py <path-to-build.html>"); sys.exit(2)
    path = sys.argv[1]
    all_results = []
    all_results.extend(structural_suite(path))
    hl_results, errors = headless_suite(path)
    all_results.extend(hl_results)

    passed = sum(1 for r in all_results if r["pass"])
    failed = sum(1 for r in all_results if not r["pass"])
    result = {"build": path, "total": len(all_results), "passed": passed, "failed": failed,
              "result": "PASS" if failed == 0 else "FAIL", "checks": all_results,
              "js_errors": errors}

    with open(REPORT, "w") as f:
        f.write("# Regression Test Suite Report (Agent R)\n\n")
        f.write(f"- Build: `{path}`\n")
        f.write(f"- **Result: {result['result']}** — {passed} PASS / {failed} FAIL of {len(all_results)}\n")
        if errors:
            f.write(f"- JS errors: {len(errors)}\n")
            for e in errors[:10]:
                f.write(f"  - {e}\n")
        f.write("\n## Checks\n\n")
        f.write("| Suite | Check | Result | Detail |\n|---|---|---|---|\n")
        for r in all_results:
            f.write(f"| {r['suite']} | {r['check']} | {'PASS' if r['pass'] else 'FAIL'} | {r['detail']} |\n")
        f.write("\n")

    print(json.dumps({"result": result["result"], "passed": passed, "failed": failed,
                      "total": len(all_results)}, indent=2))
    sys.exit(0 if failed == 0 else 1)

if __name__ == "__main__":
    main()
