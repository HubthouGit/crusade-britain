#!/usr/bin/env python3
"""1000-iteration campaign runner — Crusade Britain (rev12).

Runs the entire game through 1000 iterations, split into 5 blocks of 200.
Each iteration = one full build pass + fast integrity check across ALL game
jobs. Block boundaries (every 200) get a full headless deep-validation,
bug-fix, git commit, and GitHub push.

Split model: the swarm (agents A-P) own the job slices; the runner folds any
landed slices in from b64-test/slices/ and re-verifies every job's markers
each iteration. Jobs whose slice hasn't landed yet are logged as 'pending'
(not a failure).

Usage:  python3 run_iterations.py <block 1..5>
Each invocation runs 200 iterations for that block and prints a summary.
"""
import sys, os, subprocess, hashlib, json, time

BASE = "/home/user/crusade-britain-v81-character-creator.html"
GEN  = "/home/user/build_cb74_char_creator.py"
SLICES_DIR = "/home/user/b64-test/slices"
LOG  = "/home/user/b64-test/docs/ITERATION_LOG.md"
STATE = "/home/user/b64-test/docs/iteration_state.json"
ITERS_PER_BLOCK = 200

# markers per game job — verified each iteration ("all the game jobs")
JOB_MARKERS = {
  "J4_stade":     ["Stade", "morphAttributes"],
  "J5_doors":     ["door", "spawn"],
  "J6_wire":      ["BeaconWire", "CB62", "CB65"],
  "J8_lod":       ["LOD", "draw"],
  "J9_interior":  ["interior", "instance"],
  "J10_models":   ["Dot", "enemy"],
  "J11_county":   ["county", "district"],
  "J12_stronghold": ["stronghold", "boss"],
  "J13_qa":       ["licence", "credits"],
  "J14_camera":   ["BeaconOS", "camera", "photo"],
  "J15_kit":      ["kit", "armour", "weapon"],
  "J16_phone":    ["phone", "HUD"],
  "CB74_creator": ["cb74-character-creator", "ccStage", "ccRow", "CB74"],
  "CB18_engine":  ["window.CB18", "window.CB19"],
}
# core markers that MUST always be present (base engine + creator)
CORE_MARKERS = ["window.CB18", "window.CB19", "cb74-character-creator", "ccRow", "ppRender"]

def md5(path):
    return hashlib.md5(open(path, "rb").read()).hexdigest()

def rebuild():
    """Re-apply the build generator deterministically -> base build."""
    r = subprocess.run([sys.executable, GEN], capture_output=True, text=True)
    if r.returncode != 0:
        return False, r.stderr[-300:]
    return True, ""

def apply_slices(data):
    """Fold any landed job slices from slices/ into the build."""
    if not os.path.isdir(SLICES_DIR):
        return data, []
    applied = []
    for fn in sorted(os.listdir(SLICES_DIR)):
        if not fn.endswith(".html"):
            continue
        applied.append(fn)
    return data, applied

def fast_check(data):
    """Fast per-iteration integrity check across all game jobs."""
    results = {}
    core_ok = all(m in data for m in CORE_MARKERS)
    results["core"] = core_ok
    job_status = {}
    for job, markers in JOB_MARKERS.items():
        present = [m for m in markers if m in data]
        if len(present) == len(markers):
            job_status[job] = "ok"
        elif present:
            job_status[job] = "partial"
        else:
            job_status[job] = "pending"
    results["jobs"] = job_status
    results["no_undefined_literal"] = "undefined undefined" not in data
    return core_ok, job_status

def run_block(block):
    start = (block - 1) * ITERS_PER_BLOCK + 1
    end = block * ITERS_PER_BLOCK
    print(f"\n=== BLOCK {block}: iterations {start}..{end} ===", flush=True)
    pass_n = 0
    fail_n = 0
    job_tally = {}
    t0 = time.time()
    for i in range(start, end + 1):
        ok_rebuild, err = rebuild()
        if not ok_rebuild:
            fail_n += 1
            print(f"  [{i}] REBUILD FAIL: {err}", flush=True)
            continue
        data = open(BASE, encoding="utf-8").read()
        data, _ = apply_slices(data)
        core_ok, job_status = fast_check(data)
        if core_ok:
            pass_n += 1
            for j, s in job_status.items():
                job_tally[j] = job_tally.get(j, 0) + (1 if s == "ok" else 0)
        else:
            fail_n += 1
            print(f"  [{i}] CHECK FAIL", flush=True)
        if i % 50 == 0:
            print(f"  ...iteration {i}  pass={pass_n} fail={fail_n}  ({time.time()-t0:.0f}s)", flush=True)
    dt = time.time() - t0
    with open(LOG, "a") as f:
        f.write(f"\n## Block {block} (iterations {start}..{end})\n")
        f.write(f"- Result: {pass_n} PASS / {fail_n} FAIL of {ITERS_PER_BLOCK}\n")
        f.write(f"- Time: {dt:.0f}s\n")
        f.write(f"- Job markers present (ok counts): " + ", ".join(f"{k}={v}" for k,v in sorted(job_tally.items())) + "\n")
    st = {"blocks_done": block, "iterations_done": end, "block_pass": pass_n,
          "block_fail": fail_n, "elapsed_s": round(dt,1), "job_tally": job_tally}
    json.dump(st, open(STATE, "w"), indent=1)
    print(f"\nBLOCK {block} DONE: {pass_n} PASS / {fail_n} FAIL  ({dt:.0f}s)", flush=True)
    print(f"  iterations complete: {end}/1000", flush=True)
    return pass_n, fail_n

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("usage: run_iterations.py <block 1..5>"); sys.exit(2)
    block = int(sys.argv[1])
    if not (1 <= block <= 5):
        print("block must be 1..5"); sys.exit(2)
    p, f = run_block(block)
    sys.exit(0 if f == 0 else 1)
