#!/usr/bin/env python3
"""Agent Q — Auto-graft pipeline.

Folds landed swarm slices into the base build automatically:
  - Scans b64-test/slices/ for *.slice.json files.
  - Each slice declares its job, agent, and a list of {find, replace, label}
    string-replacement patches + the markers that must appear after graft.
  - Applies patches to the base build; flags CONFLICTS when an anchor string
    is missing (so a stale/mismatched slice is caught, not silently dropped).
  - Writes the grafted build, verifies markers, and runs the headless
    validator (agent P) to confirm the grafted build still passes.
  - Reports a graft report (applied / conflicts / validation).

Usage:
  python3 autograft.py                 # dry-run report (no write)
  python3 autograft.py --apply         # write grafted build + validate
  python3 autograft.py --apply --out <path>

Slice format (b64-test/slices/<job>.slice.json):
{
  "job": "J4",
  "agent": "A",
  "description": "Stade recipe + morph guard",
  "patches": [{"find": "<anchor>", "replace": "<new>", "label": "..."}],
  "markers": ["Stade", "morphAttributes"]
}
"""
import sys, os, json, subprocess, argparse

BASE = "/home/user/crusade-britain-v81-character-creator.html"
SLICES_DIR = "/home/user/b64-test/slices"
VALIDATE = "/home/user/b64-test/tools/validate_slice.py"
REPORT = "/home/user/b64-test/docs/GRAFT_REPORT.md"

def load_slices():
    slices = []
    if not os.path.isdir(SLICES_DIR):
        return slices
    for fn in sorted(os.listdir(SLICES_DIR)):
        if not fn.endswith(".slice.json"):
            continue
        try:
            slices.append(json.load(open(os.path.join(SLICES_DIR, fn), encoding="utf-8")))
        except Exception as e:
            slices.append({"job": fn, "agent": "?", "error": str(e), "patches": [], "markers": []})
    return slices

def graft(base_data, slices):
    applied = []
    conflicts = []
    data = base_data
    for s in slices:
        job = s.get("job", "?")
        agent = s.get("agent", "?")
        if "error" in s:
            conflicts.append({"job": job, "agent": agent, "type": "slice-parse", "detail": s["error"]})
            continue
        for p in s.get("patches", []):
            find = p.get("find", "")
            repl = p.get("replace", "")
            label = p.get("label", "")
            n = data.count(find)
            if n == 0:
                conflicts.append({"job": job, "agent": agent, "type": "anchor-missing",
                                  "detail": f"label={label!r} find={find[:60]!r}"})
            else:
                data = data.replace(find, repl)
                applied.append({"job": job, "agent": agent, "label": label, "count": n})
        # marker check after graft
        for m in s.get("markers", []):
            if m not in data:
                conflicts.append({"job": job, "agent": agent, "type": "marker-missing",
                                  "detail": f"marker={m!r}"})
    return data, applied, conflicts

def validate(path):
    if not os.path.exists(VALIDATE):
        return {"result": "no-validator", "errors": []}
    r = subprocess.run([sys.executable, VALIDATE, path, "--expect", "CB74"],
                       capture_output=True, text=True, timeout=180)
    # parse the JSON the validator prints
    out = r.stdout
    # find the JSON object
    start = out.find("{")
    if start == -1:
        return {"result": "parse-fail", "raw": out[-200:], "errors": []}
    try:
        return json.loads(out[start:])
    except Exception:
        return {"result": "parse-fail", "raw": out[-200:], "errors": []}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--apply", action="store_true", help="write grafted build + validate")
    ap.add_argument("--out", default=None, help="output path for grafted build")
    a = ap.parse_args()

    base_data = open(BASE, encoding="utf-8").read()
    slices = load_slices()
    data, applied, conflicts = graft(base_data, slices)

    report = {
        "base": BASE,
        "slices_loaded": len(slices),
        "patches_applied": len(applied),
        "conflicts": len(conflicts),
        "apply": a.apply,
        "validation": None,
        "applied": applied,
        "conflicts_detail": conflicts,
    }

    if a.apply:
        out = a.out or BASE
        # only write if something changed; otherwise keep base
        if data != base_data:
            with open(out, "w", encoding="utf-8") as f:
                f.write(data)
            report["grafted_to"] = out
            report["changed"] = True
        else:
            report["grafted_to"] = out
            report["changed"] = False
        report["validation"] = validate(out)

    # write report
    with open(REPORT, "w") as f:
        f.write("# Auto-Graft Pipeline Report (Agent Q)\n\n")
        f.write(f"- Base: `{BASE}`\n")
        f.write(f"- Slices loaded: {report['slices_loaded']}\n")
        f.write(f"- Patches applied: {report['patches_applied']}\n")
        f.write(f"- Conflicts: {report['conflicts']}\n")
        f.write(f"- Applied mode: {report['apply']}\n")
        if report.get("validation"):
            v = report["validation"]
            f.write(f"- Validation: {v.get('result')} ({len(v.get('errors', []))} errors)\n")
        if applied:
            f.write("\n## Applied patches\n")
            for p in applied:
                f.write(f"- {p['job']} ({p['agent']}): {p['label']} (x{p['count']})\n")
        if conflicts:
            f.write("\n## Conflicts\n")
            for c in conflicts:
                f.write(f"- {c['job']} ({c['agent']}): {c['type']} — {c['detail']}\n")
        f.write("\n")

    print(json.dumps({k: report[k] for k in ('slices_loaded','patches_applied','conflicts','apply','validation')}, indent=2, default=str))
    # exit non-zero only if conflicts in apply mode
    sys.exit(1 if (a.apply and conflicts) else 0)

if __name__ == "__main__":
    main()
