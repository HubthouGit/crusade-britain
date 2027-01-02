# QA CI fix — diagnosis (2 Jan 2027)

QA CI had never gone green: 38 failed push runs, then 2 `action_required`
runs (v99 commits) that never started. This was a harness problem, not
evidence the live game is broken.

## Root causes found

1. **Five tests could never pass in CI.** `test-j8-optim-render`,
   `test-j8-potato-ledger`, `test-j8-silence`, `test-j8-startup` and
   `test-j9-interior-instances` assert `CB_GAME_PATH` is set, but neither
   `.github/workflows/qa-ci.yml` nor `tests/run-all.sh` set it. Every CI
   run failed those five before Chrome even launched.
   Setting `CB_GAME_PATH` globally is **not** the fix: other tests pin
   exact builds (v72 hash in `test-graphics-mood`, v73/v76/v99 feature
   tests) and use the variable as an override, so a global value would
   redirect them onto the wrong build.
2. **Live smoke test was stale.** `test-live-smoke` defaulted
   `CB_EXPECT_VER` to `v76` while the live build moved to v99, so its
   title check failed on every run since v77 shipped.

## Fix in this PR (`tests/run-all.sh` only)

- When `CB_GAME_PATH` is unset, J8/J9 tests default to the live build
  (repo-root `index.html`, absolute path). Explicit `CB_GAME_PATH` still
  targets the whole suite at one build, as before.
- `CB_EXPECT_VER` for the live smoke test is derived from the version in
  `index.html`'s `<title>` when unset, so it cannot go stale again.
- Per-test hard timeout (240s) so one hung browser cannot eat the CI
  budget, and a `::error::` annotation per failed test so failures are
  visible in the check UI without admin access to raw job logs.

## Still to apply by hand (workflow file)

The Muse GitHub App integration cannot write `.github/workflows/*`
(403 "Resource not accessible by integration"), so this part needs Neil
or a pool AI with workflow permission. Recommended `qa-ci.yml` additions:

```yaml
permissions:
  contents: read

concurrency:
  group: qa-ci-${{ github.ref }}
  cancel-in-progress: true

jobs:
  qa:
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      # ...existing checkout / Node / Chrome steps unchanged...
      - name: Run QA suite
        run: |
          set -o pipefail
          npm test 2>&1 | tee qa.log
        env:
          CHROME_BIN: ${{ env.CHROME_BIN }}
      - name: Upload QA log
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: qa-log
          path: qa.log
          if-no-files-found: ignore
```

## `action_required` runs

The two v99 push runs concluded `action_required` with no jobs — they
never ran and need approval in the Actions tab (or a check of
Settings → Actions → General workflow-approval settings). No repo file
change fixes that; until approved, "no result" must not be read as green.

## Gate

Do not merge to `main` until this PR's QA CI run is green, or remaining
failures are named test-by-test with a decision on each. A red suite that
is understood beats a green claim nobody verified.
