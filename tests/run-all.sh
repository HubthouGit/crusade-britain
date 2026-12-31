#!/usr/bin/env bash
# Headless QA runner for Crusade Britain.
# Runs every tests/test-*.mjs via node, prints a per-test PASS/FAIL summary,
# and exits non-zero if any test fails. No npm deps required — Node 22+
# and a Chrome/Chromium binary (google-chrome or $CHROME_BIN) must be on PATH.
set -uo pipefail

cd "$(dirname "$0")/.."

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

pass=0
fail=0
failed_tests=()

echo "=== Crusade Britain QA suite ==="
echo "Running ${#tests[@]} test file(s) with node $(node -v)"
echo "CHROME_BIN=${CHROME_BIN:-google-chrome}"
echo "----------------------------------"

for t in "${tests[@]}"; do
  name="$(basename "$t")"
  if node "$t"; then
    echo "PASS  $name"
    pass=$((pass + 1))
  else
    echo "FAIL  $name"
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
