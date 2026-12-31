# J8 Potato investigation — 2026-12-30

**Status: no graft recommended.** The 40-call / 60,000-triangle gate is
not met. Nox integrates; Neil decides. No production build or gameplay was
changed. Do not treat either chunk-size experiment as a safe optimization.

## Candidate and method

Exact unmodified baseline:
`origin/copilot/j16-v71-phone-graft:game/Crusade_Britain_v72_PhoneHUD.html`,
commit `4f02721486f72b93ea134c3828c5d481df8a15b3`, SHA-256
`c7395d3d0db00b39d809f80e9cabbd1376fd0c889a09a2983bd165a3456db307`.

Headless Chrome, SwiftShader WebGL, mobile device emulation, device scale 1.
Select Medium, wait for deactivation, start, select Potato, wait 2.5 seconds,
then teleport between places. At each location wait 2.5 seconds and sample
six animation frames of `CB18.state()` renderer calls/triangles; values below
are maxima, not necessarily from the same frame. Initial is (-57.5,-24),
junction (0,0), west (-35,-20), centre (0,-20), east (30,0), south (0,40).
The second viewport is sampled in the same session after the first. Random
game state and governor history can affect results.

The test ran against exact v72 first; separate scratch copies changed only
the v28 chunk grid from 48 to 64 or 96. Larger cells retain larger areas
rather than introducing additional object culling, but change LOD selection
and geometry, so they still require visual/fairness validation. Scratch
copies are removed. No files belonging to the startup-fix or independent
ledger owners were changed.

## Results (calls / triangles)

| Viewport and place | Baseline 48 | Trial 64 | Trial 96 |
|---|---:|---:|---:|
| 740×360 initial | 41 / 32,427 | 39 / 35,553 | 31 / 40,295 |
| 740×360 junction | 40 / 40,219 | 43 / 57,665 | 36 / 65,964 |
| 740×360 west | 37 / 30,347 | 36 / 37,767 | 30 / 51,450 |
| 740×360 centre | 38 / 37,927 | 36 / 58,946 | 32 / 54,284 |
| 740×360 east | 56 / 52,788 | 53 / 55,055 | 49 / 64,379 |
| 740×360 south | 34 / 35,666 | 27 / 43,047 | 21 / 48,939 |
| 915×412 initial | 43 / 32,889 | 39 / 35,560 | 31 / 40,315 |
| 915×412 junction | 40 / 40,239 | 43 / 57,676 | 37 / 71,406 |
| 915×412 west | 37 / 30,375 | 35 / 37,718 | 31 / 51,502 |
| 915×412 centre | 38 / 37,923 | 36 / 58,858 | 31 / 53,497 |
| 915×412 east | 56 / 48,825 | 54 / 55,210 | 48 / 59,537 |
| 915×412 south | 34 / 35,666 | 28 / 47,426 | 22 / 48,975 |

Baseline fails at initial in both viewports and east in both. Trial 64 fails
at junction and east in both; it regresses junction calls and raises triangle
load considerably. Trial 96 fails triangles at 740 junction/east and 915
junction, and calls at east in both. Three completed runs reported no browser
exceptions and no Potato errors. An earlier baseline attempt timed out after
30 seconds in a CDP Runtime.evaluate call; the completed runs used a
180-second command timeout. Startup morphAttributes failure remains possible
and is separately owned.

East still exceeds the call budget even at governor escalation 3 in all
three runs. The actor constructor makes body, arms and two legs separate
meshes under animated groups; combining them naively would freeze or alter
animation and is not justified by these numbers. No extra culling of
characters, telegraphs or landmarks was attempted.

**Not verified:** screenshots/visual equivalence, active combat and telegraph
visibility, silence gameplay, actual phone performance, portrait, other
districts and repeated randomized runs. Counters establish rendered work,
not visual correctness or a universal budget guarantee. Next investigation
should identify actual per-frame draw sources and evaluate animation-preserving
batching with explicit visibility and non-Potato regression checks before
proposing a graft.

## Follow-up: reconciled east render submissions

**Stopped at Neil's direction; no optimization graft.** On the exact v72
baseline above, `tests/test-j8-optim-render.mjs` wraps
`renderer.renderBufferDirect`, attributes the actual change in
`renderer.info.render` around every submission, and requires the per-draw
sums to equal the renderer's end-of-frame calls and triangles. It selects
Medium, waits two seconds, starts, selects Potato, teleports to (30,0),
and waits five seconds. The 915×412 frame follows the 740×360 frame in the
same session. These are individual frames, not maxima.

| Category | 740×360 calls / tris | 915×412 calls / tris |
|---|---:|---:|
| Potato chunks | 18 / 32,701 | 18 / 32,701 |
| Hero | 1 / 5,924 | 1 / 5,924 |
| `CB18.enemies()` rigs | 8 / 2,784 | 8 / 2,784 |
| Other four-part figure rigs | 24 / 7,652 | 24 / 7,652 |
| Other scene objects/effects | 5 / 724 | 4 / 676 |
| **Total** | **56 / 49,785** | **55 / 49,737** |

All observed submissions were main-camera submissions: zero
shadow-or-other-camera submissions in these frames. The remaining other
category includes one existing instanced transparent mesh, two 140-triangle
basic-material meshes at the hero, and one or two small standard-material
scene meshes; it is not safe to assume they are disposable props. Zero
browser exceptions and zero Potato errors were recorded. Escalation was 3.
Counters do not include clears or non-draw GPU work; other scenes and active
effects may submit additional passes.

The six other rigs match `CB24.state().queue` positions: five are the v23
bandstand Queue and the sixth is spawned by v24. Each submitted body, arms,
and two leg meshes (four calls each). In this snapshot the first five rigs'
corresponding geometry attribute/index arrays, groups and draw ranges compare
equal; their left and right leg geometries also compare equal. Their material
objects are distinct and full material equivalence was **not** established.
The sixth rig's compared arrays differ, including its body, because it was
spawned separately after the earlier figure-geometry pass. Geometry equality
at one instant does not establish lifetime or animation equivalence.

**Important pre-existing visibility observation:** in both frames the
hero body submitted, but four limb meshes had visible=false on their parent
groups, despite the mesh objects themselves being visible. This investigation
did not cause or fix that state, prove its cause, or determine whether the
limbs were visible at other times/tiers. It is a visual/fairness blocker, not
an acceptable optimization. Investigate independently before certifying
Potato; do not infer a visually correct player from the budget numbers.

Next bounded experiment for Nox: evaluate per-part instancing for the five
matching Queue rigs only, with per-frame world matrices for each independently
animated body/arms/leg and rigorous material compatibility; retain the sixth
separately unless its geometry and material genuinely match. Do not remove
or hide the actual characters without a verified equivalent visible
replacement. The CB24 Queue can escort, sit, move and disappear, and v28 can
swap LOD geometry or change visibility: support all transitions, tier
switching, teardown, transparent sorting, frustum bounds and live material
changes or fall back to original draws. Per-actor and per-part transforms,
material/geometry changes, all actor and telegraph visibility, gameplay and
non-Potato behavior require tests. Measure rendering and CPU cost at both
viewports plus other locations and combat; capture screenshots and obtain
Neil's phone verdict. Instancing is an investigation target, not a proven
solution or an approved graft.

Reproduce the diagnostic using an exact candidate placed in an owned path,
then `CB_GAME_PATH="$PWD/tests/test-j8-optim-v72.html" node
tests/test-j8-optim-render.mjs`. It asserts counter reconciliation and
error-free boot, not the 40/60,000 budget, image correctness or fairness.
