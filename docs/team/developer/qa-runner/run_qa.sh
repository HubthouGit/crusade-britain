#!/usr/bin/env bash
# QA runner for Crusade Britain.
# Runs the repo's own headless CDP test suite (tests/test-*.mjs) against a
# build file. No external suite, no Playwright — the tests use Node built-ins
# and a local Chrome/Chromium via the CDP harness in tests/lib/cdp-game.mjs.
# Usage: docs/team/developer/qa-runner/run_qa.sh <build.html> [--quick]
set -u

fail() {
  printf 'run_qa: %s\n' "$*" >&2
  exit 2
}

# Resolve repo root from this script's location:
# qa-runner -> developer -> team -> docs -> repo root (4 levels up).
script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(cd "$script_dir/../../../.." && pwd)"
cd "$repo_root" || fail "Cannot enter repository root."

command -v node >/dev/null 2>&1 || fail "Node.js was not found. Install Node 22+ and try again."
NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
if [ "$NODE_MAJOR" -lt 22 ]; then
  fail "Node $(node -v) detected; WebSocket global needs Node 22+. Install Node 22+."
fi

if ! command -v "${CHROME_BIN:-google-chrome}" >/dev/null 2>&1; then
  fail "No Chrome/Chromium found. Set CHROME_BIN to the chrome/chromium path and try again."
fi

harness="tests/run-all.sh"
if [ ! -f "$harness" ]; then
  fail "QA harness not found: $harness"
fi

# Parse args: first non-flag arg is the build path; --quick runs only the smoke test.
build=""
quick=0
for a in "$@"; do
  case "$a" in
    --quick) quick=1 ;;
    --baseline) : ;;   # accepted for compatibility; this harness has no baseline diff
    --*) : ;;          # other flags ignored
    *) build="$a" ;;
  esac
done

if [ -z "$build" ]; then
  fail "Usage: run_qa.sh <build.html> [--quick]"
fi
if [ ! -f "$build" ]; then
  fail "Build file not found: $build"
fi

# Point tests that support it at the requested build.
export CB_GAME_PATH="$build"

if [ "$quick" -eq 1 ]; then
  echo "run_qa: quick mode — smoke test only against $build"
  node tests/test-v75-live-smoke.mjs
  exit $?
fi

echo "run_qa: running full QA suite against $build"
bash "$harness"
