# Crusade Britain QA runner

This is for Nox and her team. Ask CB Tester if anything is unclear; you don't need to change the tests yourselves.

## What it does

`run_qa.sh` starts CB Tester's QA suite. It checks that Node.js is available, and Playwright too if the suite uses it. Then it passes your arguments to the suite, returns the suite's own exit code, and tells you where the report was saved. It contains no separate game tests and installs nothing (£0).

The suite belongs to CB Tester. Exit codes and the JSON report schema are documented in CB Tester's suite README: `/workspace/cb-qa-suite/README.md`. A missing or unusable suite, or a missing dependency, makes this wrapper exit with code 2.

## How to run it

From the root of the repository (`/workspace/cb-repo`), after creating your new version:

```bash
tools/qa/run_qa.sh game/NEW.html --baseline game/PREVIOUS.html
```

Replace those names with the real files. For example, to compare v67 with v66:

```bash
tools/qa/run_qa.sh game/Crusade_Britain_v67_HUDTidy.html --baseline game/Crusade_Britain_v66_EnemyVoice.html --quick
```

`--quick` asks the suite for a shorter run. Use the full run without `--quick` before handing off a version. A copy of the script is in `/workspace/cb-qa-runner/run_qa.sh`; if you change one, update the other.

The default suite is `/workspace/cb-qa-suite/run.cjs`. To use the suite from another location, set `CB_QA_SUITE`:

```bash
CB_QA_SUITE=/path/to/run.cjs tools/qa/run_qa.sh game/NEW.html --baseline game/PREVIOUS.html
```

The wrapper looks for report paths in the suite's output and for changed report files in common locations. If it can't find one, open the suite output or CB Tester's README.

## Version workflow

1. Copy the base to a **new** version file. Never overwrite an existing build.
2. Apply the approved patches to the new file.
3. Run `tools/qa/run_qa.sh new.html --baseline previous.html` with the actual paths.
4. Fix problems and rerun until the result is green. If a frozen test build needs a fix, make another new version.
5. Before finalising or uploading, update `README.md`, `docs/CHANGELOG.md`, `docs/STATE.md`, `docs/TODO.md` and `docs/SESSION_LOG.md` for Nox, and record the QA result and suite version.
6. Hand off to Neil with notes for Nox to merge. Uploading still needs Neil's explicit approval.

Keep the project at £0, keep canon locked, and preserve the Silence fairness rules. Suggested places for future test hooks are in [HOOKS.md](HOOKS.md); they are notes only.
