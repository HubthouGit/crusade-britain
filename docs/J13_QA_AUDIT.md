# J13 QA / audit sweep

Date: 2026-12-30
Audited repository revision: `3876403` (`origin/main`)
Scope: licence register, in-game credits, and documentation drift. Read-only
review of game builds; no build HTML or assets changed.

## Summary

The v70 opening credits include the Three.js MIT notice, and its legacy
Software Build panel includes the named CC BY and ODbL attributions. However,
that panel is not synchronized with the newer credits data embedded in v70,
and its version label is stale. The repository also has conflicting
live/latest-build status across its handoff documents. These are
handoff/documentation defects; this audit does not establish new licence
violations or legal clearance.

## Findings

### High — v70 Software Build panel is stale and newer credits data is not wired to it

- `docs/LICENCES.md` says the in-game credits are the v46 Software Build
  screen and requires the register and screen to stay in sync (lines 27–29).
- In `game/Crusade_Britain_v70_FreeCoders.html`, the CB46 renderer still
  generates the visible panel with the hard-coded label `Credits & licences ·
  v47 · £0 build` (around lines 21930–21933). Its `CB46.open` API is the
  renderer used by the phone tile.
- The same v70 file contains a later, version-agnostic credits dataset with
  additional lines for the traditional “God Save the King” melody and
  original Beacon Wire/pub writing (around lines 26247–26280). But the
  `CB58` export near line 26782 exposes validation and silence checks, not
  the credits renderer or dataset. No connection from that dataset to the
  CB46 phone panel was found.
- The currently visible panel does retain the named 100STYLE CC BY 4.0,
  game-icons.net CC BY 3.0, and OpenStreetMap ODbL credits. The opening menu
  separately contains the Three.js MIT notice. The stale panel label and
  unconnected newer data make its completeness/version representation
  unreliable.

**Recommended follow-up:** when Nox integrates J16 into v71, wire the current
version-agnostic credits data into the actual Software Build phone view,
remove the stale `v47` label, and test the rendered panel against
`docs/LICENCES.md`.

### High — live/latest build status conflicts across documents

- Root `README.md` identifies live v68 and latest local v70 (lines 4–7);
  `docs/POOL_JOB_LIST.md` also says v68 is live and v70 is the latest local
  build (lines 44–48). The latest session-log entry records v70 pushed and
  v68 live (`docs/SESSION_LOG.md`, lines 703–707); repository history includes
  the v68 go-live commit `121ae25`.
- `docs/STATE.md` has a header saying live v68, but its Builds table says
  live v59 and lists v61/v66 as latest local builds (lines 3, 18–20).
- `docs/state.json` likewise says v59 is live and v68 is latest local
  (`latestLocalBuild`, `liveBuild`, and the allocation note around lines
  13, 53–65).
- `docs/README.md` says v59 live and v66 latest local (lines 4, 17), while
  `docs/TODO.md` still titles current work v67/v68 and includes v67-era
  gates (lines 12–30).

**Recommended follow-up:** Nox should reconcile `STATE.md`, `state.json`,
`docs/README.md`, and `TODO.md` against the v68 go-live record and v70
repository build, preserving historical notes but clearly labeling them.
This audit did not change version ownership or declare a new live build.

### Medium — merged J2 is still described as an unreleased graft handoff

- The current pool list says J2 PR #3 merged as `83cf939` and identifies the
  v71 graft as follow-on J16 (`docs/POOL_JOB_LIST.md`, lines 30–32, 44–48).
- `docs/CHANGELOG.md` still places the HUD shortcut and J2 entries under
  **Unreleased** and says both are ready for Nox to graft (lines 7–11).
- The J2 and HUD rows in `docs/WORK_ALLOCATION.md` record delivery but do
  not record the PR merge; the latest session-log entry predates that merge.

**Recommended follow-up:** record PR #3’s merge in the changelog and session
log, mark J2 delivered/merged in the allocation record, and keep J16 as the
separate v71 integration gate.

### Medium — provenance references in the licence register are not tracked here

- `docs/LICENCES.md` links the per-asset texture register and 100STYLE
  credit source to `slice/v28-cc0-provenance.json` and
  `slice/v25-assets/LICENCE_CREDITS.md` (lines 35–37), and identifies the
  Software Build source as `slice/v46-software-build-overlay.js` (line 28).
- None of those `slice/` paths is present in the tracked tree at `3876403`;
  the repository has embedded game files under `game/` instead. Therefore
  this review could compare the register with v70's embedded text, but could
  not independently recheck the per-asset provenance records.
- The v70 credits dataset names the “God Save the King” synth arrangement and
  original Beacon Wire/pub text (around lines 26269–26270), while
  `docs/LICENCES.md` does not list those explicitly in its “Currently in the
  build” table. Its broad “Everything else” project-owned row may cover the
  original writing/audio, but the register would be clearer with explicit
  entries matching the credits dataset.
- The current tree has no tracked package or dependency manifest with which
  to verify the in-game list of build/test tools. The panel labels them as
  tools not shipped in the game; this remains unverified, not a finding of
  shipped third-party software.

**Recommended follow-up:** restore or replace the linked provenance records,
or update the paths to tracked evidence; add explicit project-owned/public-
domain rows where useful. Keep the existing holds in `LICENCES.md` visible:
unverified generated art, Quaternius-tagged clips, raw mocap redistribution,
unchecked Rye source terms, and unnamed walking-guide sources.

## Checks and limits

- `docs/allocation.json` parses, reports revision 7, and its shares total
  100. `docs/state.json` parses as JSON, but its values conflict with the
  newer repository handoff as noted above.
- No game tests, asset downloads, external licence research, browser
  rendering test, or reference phone verification was performed for this
  documentation audit.
- No build HTML, assets, or licence data were modified.
