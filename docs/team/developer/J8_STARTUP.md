# J8 Potato startup graft for Nox

Status: **patch and headless regression only; not a new game build**. Exact
v72 was merged into main by PR #6 at
`c80db2c8d723abdb4d82aa5d91c03aab455e7764` on 2026-12-30 at 22:14 UTC,
but is not in this J8 branch's current base until refreshed. The tested source
was `origin/copilot/j16-v71-phone-graft` at
`4f02721486f72b93ea134c3828c5d481df8a15b3`,
`game/Crusade_Britain_v72_PhoneHUD.html`, SHA-256
`c7395d3d0db00b39d809f80e9cabbd1376fd0c889a09a2983bd165a3456db307`.
Source was extracted with `git show`, not repaired. v72 remains unhosted and
unverified on Neil's reference phone. Apply to a **newly named build**, never
overwrite v72.

## Graft

`J8_STARTUP_morph.patch` applies cleanly to the exact v72 file (dry-run and
byte comparison verified). Nox should copy the agreed source into a new build,
then target that copy explicitly, for example:

```sh
patch --dry-run game/NEW_BUILD.html < docs/team/developer/J8_STARTUP_morph.patch
patch game/NEW_BUILD.html < docs/team/developer/J8_STARTUP_morph.patch
CB_GAME_PATH=game/NEW_BUILD.html node tests/test-j8-startup.mjs
```

Replace `NEW_BUILD.html` with Nox's allocated new filename. If the source
differs, review the hunks and retest rather than force-applying.

The separately produced v67 analysis in `performance-morph-fix/README.md`
applies to v72: empty L0 decimation gives a null geometry and Three's start-time
compile reads its `morphAttributes`. This graft retains null in the LOD table
so empty LODs stay hidden, but puts an empty geometry on the mesh. Unlike
disposing only the mesh's current geometry, it retains an explicit placeholder
reference so a later LOD geometry swap cannot lose it before teardown.

## Evidence, 2026-12-30

Chrome 159.0.8154.112, Node 26.13.1, headless SwiftShader, 740×360,
network blocked. Actual HTML is opened directly via `file:`, no fixture
rewriting or silent syntax repairs. The start button's DOM click invokes the
real handler; it is not a touch/phone test.

| Case | Result |
|---|---|
| Exact unmodified v72 | **Expected failure**, exit 1. 67 chunks, 4 null geometries on Potato boot/start and after the medium→Potato round trip; start page error `Cannot read properties of null (reading 'morphAttributes')`; manual compile throws the same. Zero console errors. |
| Patched copy | **Pass**, exit 0. 67 Potato chunks, 4 invisible placeholders, 0 null geometries on boot/start and after the round trip; medium has 0 chunks and 0 null geometries. Start, tier switches, explicit compile, silence assertion and overlay error checks passed; 0 page/console errors. |
| Disposal | During the patched run the harness deliberately replaced each of the 4 placeholder mesh geometries, then switched to medium: all 4 original placeholders emitted `dispose`. This mutation is solely a lifecycle test, not a repair to the HTML. |
| Malformed negative control | A separately created patched copy with deliberately invalid `const = ;` script failed, exit 1, reporting `SyntaxError: Unexpected token '='` at boot. It was removed. |

`node --check tests/test-j8-startup.mjs` passed. A first run could not launch
Chrome because the temporary profile path exceeded the socket limit; shortening
the profile path fixed it. One subsequent baseline run timed out on
`Runtime.enable`; the rerun produced the expected baseline failure above.
All extracted/modified HTML test copies were removed after checks.

No performance claims, other tier coverage, portrait, quest-chain, physical
phone or reference phone testing are implied. Nox should run the regression on the
actual new build and obtain Neil's on-device verdict.
