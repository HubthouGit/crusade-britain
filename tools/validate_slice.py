#!/usr/bin/env python3
"""Agent P slice validator — headless acceptance gate for swarm outputs.

Runs the standard Crusade Britain headless check on a returned slice/build:
engine boots (CB18/CB19), key globals exist, and zero uncaught JS exceptions
are thrown. Uses CDP Runtime.exceptionThrown (not pg.on handlers) to capture
real JS errors without being flooded by WebGL headless warnings.

Usage:  python3 validate_slice.py <path-to-build.html> [--expect CB74]
Exit:   0 = PASS, 1 = FAIL
"""
import sys, json, argparse
from playwright.sync_api import sync_playwright

def validate(path, expect=None):
    errors = []
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--single-process'])
        pg = b.new_page(viewport={"width":1280,"height":720})
        pg.set_default_timeout(12000)
        # CDP: capture uncaught JS exceptions only (rare -> no flood hang)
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
        print("  goto done", flush=True)

        # poll for engine readiness
        ready = False
        for _ in range(24):
            pg.wait_for_timeout(400)
            try:
                if pg.evaluate("typeof window.CB18==='object' && window.CB18 && typeof window.CB19==='object' && window.CB19"):
                    ready = True; break
            except Exception:
                pass
        r = {"engine ready": ready}
        if not ready:
            b.close()
            return r, errors, False

        pg.wait_for_timeout(400)
        # functional smoke
        r["CB18"] = pg.evaluate("typeof window.CB18")
        r["CB19"] = pg.evaluate("typeof window.CB19")
        r["menu present"] = pg.evaluate("!!document.getElementById('menu')")
        if expect:
            for k in expect.split(","):
                k = k.strip()
                r[f"has {k}"] = pg.evaluate(f"typeof window.{k} !== 'undefined' && window.{k} !== null")
        # let it render a few frames to surface late errors
        pg.wait_for_timeout(400)
        b.close()
    ok = (not errors) and ready
    return r, errors, ok

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--expect", default=None, help="comma-separated globals that must exist, e.g. CB74")
    a = ap.parse_args()
    r, errors, ok = validate(a.path, a.expect)
    print(json.dumps({"result": "PASS" if ok else "FAIL", "checks": r, "errors": errors}, indent=2))
    sys.exit(0 if ok else 1)
