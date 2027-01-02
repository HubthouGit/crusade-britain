#!/usr/bin/env bash
# Headless QA runner for Crusade Britain.
# Runs every tests/test-*.mjs via node, prints a per-test PASS/FAIL summary,
# and exits non-zero if any test fails. No npm deps required — Node 22+
# and a Chrome/Chromium binary (google-chrome or $CHROME_BIN) must be on PATH.
#
# Targeting: most tests pin the exact build they were written for and must
# not be redirected. The J8/J9 tests instead require CB_GAME_PATH naming
# the build under test; when the caller has not set it, they default to
# the live build (repo-root index.html). Setting CB_GAME_PATH explicitly
# still targets every test at that build, as before.
# The live smoke test likewise defaults CB_EXPECT_VER from the version in
# index.html's <title>, so it does not go stale at every release.
set -uo pipefail

cd "$(dirname "$0")/.."
ROOT="$PWD"

if ! command -v node >/dev/null 2>&1; then
  echo "ERROR: node is not installed. Install Node 22+ (WebSocket/fetch globals are required)." >&2
  exit 1
fi

NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
if [ "$NODE_MAJOR" -lt 22 ]; then
  echo "WARNING: Node $(node -v) detected; WebSocket global needs Node 22+. Tests may fail." >&2
fi

if ! command -v "${CHROME_BIN:-google-chrome}" >/dev/null 2>&1; then
  echo "ERROR: no Chrome/Chromium found. Set CHROME_BIN to the chrome/chromium path." >&2
  echo "  e.g.  CHROME_BIN=/usr/bin/chromium-browser npm test" >&2
  exit 1
fi

shopt -s nullglob
tests=(tests/test-*.mjs)
if [ "${#tests[@]}" -eq 0 ]; then
  echo "ERROR: no tests/test-*.mjs files found." >&2
  exit 1
fi

# Per-test hard timeout so one hung browser cannot eat the whole CI budget.
TIMEOUT=()
if command -v timeout >/dev/null 2>&1; then
  TIMEOUT=(timeout --kill-after=10s 240s)
fi

# Smoke-test version comes from the build actually being opened: the
# CB_GAME_PATH override when set, otherwise the live index.html.
SMOKE_TARGET="${CB_GAME_PATH:-index.html}"
LIVE_VER="$(sed -n 's/.*<title>[^<]*\(v[0-9][0-9]*\).*/\1/p' "$SMOKE_TARGET" 2>/dev/null | head -n 1)"

# J9 writes its screenshot with exclusive creation (wx) into
# docs/team/qa/shots by default, which collides with the committed PNG on
# a clean checkout. Give it a fresh directory unless the caller chose one.
J9_SHOT_DIR=""
if [ -z "${CB_SCREENSHOT_DIR:-}" ]; then
  J9_SHOT_DIR="$(mktemp -d)"
  trap 'rm -rf "$J9_SHOT_DIR"' EXIT
fi

pass=0
fail=0
failed_tests=()

echo "=== Crusade Britain QA suite ==="
echo "Running ${#tests[@]} test file(s) with node $(node -v)"
echo "CHROME_BIN=${CHROME_BIN:-google-chrome}"
echo "CB_GAME_PATH=${CB_GAME_PATH:-<unset: J8/J9 default to index.html>}"
echo "Live build version (index.html title): ${LIVE_VER:-unknown}"
echo "----------------------------------"

for t in "${tests[@]}"; do
  name="$(basename "$t")"
  env_args=()
  if [ -z "${CB_GAME_PATH:-}" ]; then
    case "$name" in
      test-j8-*.mjs|test-j9-*.mjs)
        env_args+=("CB_GAME_PATH=$ROOT/index.html")
        ;;
    esac
  fi
  if [ "$name" = "test-live-smoke.mjs" ] && [ -z "${CB_EXPECT_VER:-}" ] && [ -n "$LIVE_VER" ]; then
    env_args+=("CB_EXPECT_VER=$LIVE_VER")
  fi
  if [ "$name" = "test-j9-interior-instances.mjs" ] && [ -n "$J9_SHOT_DIR" ]; then
    env_args+=("CB_SCREENSHOT_DIR=$J9_SHOT_DIR")
  fi
  out="$(env "${env_args[@]}" "${TIMEOUT[@]}" node "$t" 2>&1)"
  status=$?
  printf '%s\n' "$out"
  if [ "$status" -eq 0 ]; then
    echo "PASS  $name"
    pass=$((pass + 1))
  else
    echo "FAIL  $name (exit $status)"
    # Surface the failure, with its FAIL/error lines, as a check
    # annotation so it is visible without admin access to the job log.
    detail="$(printf '%s\n' "$out" | grep -E 'FAIL|Error|error' | tail -n 6 | sed 's/%/%25/g' | awk '{printf "%s%%0A", $0}')"
    echo "::error title=QA test failed::$name failed (exit $status)%0A$detail"
    fail=$((fail + 1))
    failed_tests+=("$name")
  fi
done

echo "----------------------------------"
echo "Summary: $pass passed, $fail failed, ${#tests[@]} total"
if [ "$fail" -gt 0 ]; then
  echo "Failed: ${failed_tests[*]}"
  exit 1
fi
echo "ALL TESTS PASSED"
exit 0
