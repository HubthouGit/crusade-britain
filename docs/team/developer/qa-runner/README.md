# QA Runner

Runs the Crusade Britain headless QA suite against a build file. This is for
Nox and her team — run it to check a new build before handoff.

## What it does

`run_qa.sh` runs the repo's own CDP-based test suite in `tests/` (every
`tests/test-*.mjs` file) against a build you specify. It:

1. Checks that Node.js (22+) is available.
2. Checks that a Chrome/Chromium binary is on `PATH` (or `$CHROME_BIN`).
3. Points the suite at your build file via `CB_GAME_PATH`.
4. Runs the full suite (or just the smoke test with `--quick`) and returns
   the suite's own exit code.

It installs nothing and spends nothing (£0). The tests use only Node.js
built-ins; a local Chrome/Chromium drives the game via the CDP harness in
`tests/lib/cdp-game.mjs`. There is no external suite or third-party
dependency to fetch.

## Usage

From the root of the repository:

```
docs/team/developer/qa-runner/run_qa.sh game/Crusade_Britain_v76_EnemyFreeze.html
```

Add `--quick` to run only the live-build smoke test:

```
docs/team/developer/qa-runner/run_qa.sh index.html --quick
```

### Options

- `<build.html>` — the build file to test (required). Any file the
  `tests/` harness can load via `file://` works.
- `--quick` — run only `tests/test-v75-live-smoke.mjs` instead of the full
  suite. Faster; use it for a quick sanity check after a build.
- `--baseline <older.html>` — accepted for compatibility but ignored; this
  harness has no baseline-diff mode.

## Environment

- `CHROME_BIN` — path to the Chrome/Chromium binary. Defaults to
  `google-chrome`. Set it if Chrome lives elsewhere:
  `CHROME_BIN=/usr/bin/chromium-browser docs/team/developer/qa-runner/run_qa.sh index.html`
- `CB_GAME_PATH` — set automatically by the script to your `<build.html>`.
  You can also set it yourself to override which file the tests target.

## Exit codes

- `0` — all tests passed.
- non-zero — one or more tests failed (the suite's own exit code is passed
  through). A missing Node, Node < 22, or missing Chrome exits with code 2.

## Running the suite directly

You can skip the wrapper and run the harness yourself:

```
npm test                       # full suite (all tests/test-*.mjs)
npm run test:smoke             # live-build smoke test only
node tests/test-j7-freeze.mjs  # a single test
```

See `tests/run-all.sh` for the runner and `tests/lib/cdp-game.mjs` for the
CDP harness details.
