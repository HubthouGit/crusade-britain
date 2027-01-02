# Crusade Britain — CPU-SKINNED ROUNDED HERO (spec, no game edits yet)

For Neil (boss, final word) and the implementer. £0. 2026-12-30.
Inputs: `V24_ROUNDED_BODY_PREP.md`, `slice/v24-assets/` (Breakwater
prototype 8,936 tris / 22 bones / ≤2 influences / 18 blockout clips),
current graft build `slice/Crusade_Britain_v24_Graft.html` (857,676 B).

**Bottom line:** we do not need GLTFLoader, `SkinnedMesh`, or a second
Three.js copy. The prototype mesh + clips pack into a ~125 KB custom
binary (~167 KB base64 in the single file, vs 602 KB for the raw
`.gltf`), decode at boot, and skin on the CPU into the hero mesh the
game already owns — 5,069 vertices, 1 draw call, ~122 KB of GPU upload
per skinned frame. If anything fails or the phone is slow, the game
falls back to today's v21 kit hero untouched. Breakwater (`crusader`)
first; other classes keep their v21 kits until their own packs exist.

Naming warning: `slice/Crusade_Britain_3D_v25.html` already exists from
the old numbering. Name the graft build distinctly (next graft number),
not "v25", whatever this spec is called.

---

## 1. Why CPU skinning (constraints found in the actual build)

Verified in `Crusade_Britain_v24_Graft.html`, not assumed:

- Three.js core is bundled minified inside an IIFE. There is **no
  `window.THREE`, no GLTFLoader, no examples/jsm** — overlays cannot
  write `new THREE.BufferGeometry()`, `new THREE.SkinnedMesh()`,
  `new THREE.Bone()` or `new THREE.AnimationMixer()`.
- Overlays *can* steal constructors from live objects — v21 already
  does: `new geo.constructor()`, `new a.constructor(arr, a.itemSize)`
  in `mergeInto`, plus numeric GL enums (`t.wrapS = 1000` for
  RepeatWrapping). That is the established pattern to follow.
- Hooks available: `window.CB19 = {scene, camera, makeFigure, heroMesh,
  box, ground, buildParts, project}`, `window.CB18 = {hero, enemies,
  state, attack, skill1, …}`, `window.CB21.applyKit` is exposed.
  `heroMesh = {group, body, armL, armR, legL, legR, mat}`; hero state
  fields overlays already use: `x, z, cls, hp, moving, walkPhase,
  silenceT`. Classes: `crusader` (Breakwater), `warden`, `scout`,
  `mage`. Buttons: `btnAtk, btnSk1, btnSk2, btnSk3, btnPot, btnFx,
  btnFs`.
- Front is **+Z** in both worlds (v21 cap peak/chain at +z; prototype
  faces +Z), so no facing flip. The base game drives
  `heroMesh.group` position/rotation; a skinned mesh living inside
  that group inherits movement, facing and collision alignment free.
- v22 sets `heroMesh.group.scale.setScalar(0.92)`. The prototype is
  true-metre (1.80 m body, 1.85 m with cap): skinned mode must assert
  scale **1.0** or he shrinks to ~1.70 m and the door-head gate lies.

GPU skinning via stolen `SkinnedMesh`/`Bone` constructors was
considered and rejected for v25: constructing a Skeleton, binding,
bone textures and an AnimationMixer without the THREE namespace is
possible in principle (constructors hang off live objects) but brittle,
untestable headlessly, and buys nothing at 5k vertices — CPU skinning
also makes clip blending, half-rate updates and the fallback trivial.
Revisit only if many skinned characters (crowd) make CPU cost real;
the pack format below is skinning-method agnostic.

## 2. Architecture: one overlay, body-mesh takeover, self-healing

New overlay script appended after the v24 overlays (same graft pattern
as v19–v24), plus a generated data include. No base-game edits.

**Takeover trick (avoids fighting v21's `applyKit`):** the skinned
mesh *is* `heroMesh.body` with its geometry swapped.

- v21's internal frame loop re-runs its closure `applyKit(cls)` when
  the class changes, or every 200 ms if `group.children.length > 6`.
  Adding a new child mesh invites that thrash and `applyKit` strips
  children beyond index 5. So: **add no children**. Swap
  `heroMesh.body.geometry` for the skinned geometry, hide the four
  limb pivots (`armL/armR/legL/legR.visible = false`), hide/remove the
  sway accessory if present. Children count stays ≤6.
- Self-healing: each frame, if `cls === 'crusader'` and skinned mode
  is enabled and `body.geometry !== skinGeo`, re-assert (swap geometry,
  hide limbs, scale 1.0). This absorbs the one `applyKit` run on class
  change with at most one frame of v21 kit.
- Class change away from `crusader`: v21 `applyKit` rebuilds that
  class's kit on body+limbs itself; our loop just unhides limbs and
  restores scale 0.92. Class change back: `applyKit` builds the
  crusader kit, next frame we swap the skinned geometry back in.
- Material: `skinMat = heroMesh.mat.clone()`, then `map = null`,
  `normalMap = null`, `roughnessMap = null`, `vertexColors = true`,
  `side = 2` (DoubleSide — the open coat shell needs it; glTF
  prototype material is double-sided), `roughness ≈ 0.75`,
  `metalness = 0`, `needsUpdate = true`. Keep a dummy `uv` attribute
  anyway (all zeros) so nothing in the pipeline misses it. Swap
  `body.material` alongside geometry; restore the original on exit.
  Liberation grey→colour is a CSS grade overlay in v21, so it applies
  to the skinned hero unchanged — verify in the grey/freed shot pair.
- Shadows: `castShadow = receiveShadow = false` on the body while
  skinned (blob shadow + frozen shadow map per bible; characters never
  cast into it). Restore prior flags on exit if they differed.
- Frustum culling: CPU-moved vertices invalidate the bind-pose
  bounding sphere. After `skinGeo.computeBoundingSphere()`, mutate the
  existing sphere object: `center.set(0, 0.95, 0)`, `radius = 1.35`
  (covers raised arms, charge lunge, death fall). Do not set
  `frustumCulled = false` — a correct sphere is cheaper and honest.
- Init must be all-or-nothing: decode, build geometry, skin one idle
  pose, *then* swap. Any throw before the swap leaves today's hero
  exactly as-is (§7).

## 3. Pack format (offline packer → base64 string)

`slice/v24-assets/pack_hero.py` (new) reads
`breakwater_prototype.gltf` + `motion_clips.py` and emits
`v25-hero-data.js`: a small JS header object + one base64 string.
The packer is the durable pipeline: when the MPFB/Mixamo body lands,
it eats that export (same bones/weights/clip names) and the runtime
does not change. Body + shield/baton meshes are **merged into one**
(weapon verts are already skinned to forearm/hand; index offset only)
→ 1 draw call instead of the budget's 2. Weapon swapping later =
split it back out, +1 call, same loop.

Measured prototype facts the packer starts from: 5,069 verts
(4,481 body/kit + 588 shield/baton), 8,936 tris, influences: 3,514
verts ×1 bone, 1,555 ×2 bones, weight sums exact, ≤13 unique vertex
colours across both meshes.

| Stream | Encoding | Bytes |
|---|---|---|
| Position | int16 ×3, 0.5 mm units (range ±16.4 m) | 30,414 |
| Normal | int8 ×3, /127 | 15,207 |
| Colour | uint8 palette index (palette ≤16 RGB in header) | 5,069 |
| Skin | bone1 uint8, bone2 uint8 (255 = none), w1 uint8 (/255) | 15,207 |
| Index | uint16 (5,069 verts fits; assert in packer) | 53,616 |
| **Mesh subtotal** | | **119,513** |
| Clips (hero 13, §5) | sparse Euler int16 (0.1°), hips int16 mm, times uint16 ms, per-clip bone list | ~3,749 |
| Header (bones, palette, clip table) | JS object literal, human-readable | ~1–2 KB |
| **Total raw / base64** | | **~125 KB / ~167 KB** |

Compare: embedding the `.gltf` as-is = 602 KB; float32 pack ≈ 355 KB
base64. Quantization error ≤0.25 mm position, ≤0.5° normal — invisible
at 740×360, and the packer must *prove* it (round-trip max error
printed, gate §8). Vertices are **sorted by (bone1, bone2) signature**
at pack time (indices remapped) so the runtime loop runs in tight
per-bone segments with matrix values in locals. All stream offsets
2-byte aligned so runtime can use `Int16Array`/`Uint16Array` views
directly on the decoded buffer — no per-vertex DataView calls.

Rejected: porting `generate_rounded_body.py` to JS and generating the
mesh at boot (~10 KB of code, smallest file). Rejected because it
only works for procedural geometry — the MPFB/Mixamo body, the actual
destination, cannot be generated — and a subtly wrong port ships a
wrong hero. Optional phase 2 if size ever gates: gzip the pack and
inflate via `DecompressionStream('gzip')` with the plain base64 path
as fallback; not v25, async complexity for ~60 KB.

Decode at boot: `atob` → `Uint8Array` (chunked loop, no spread),
expand static attributes once (colour palette → Float32 `color`,
dummy `uv`), keep bind position/normal/skin streams as typed-array
views for the per-frame loop. Never block first paint: decode+build
is a few ms of typed-array work; if it ever grows, defer to class
select / first spawn per prep §6.

## 4. Runtime skinning loop

Bones: 22, Mixamo names stripped (`mixamorigHips`…), parent indices +
bind positions in the header (identity bind rotations — true for the
prototype; packer asserts it, and a future rig with non-identity bind
rotations adds inverse-bind 3×4s to the header, loop unchanged).

Per skinned frame:

1. Sample pose: per-bone quaternion + hips offset (§5 blending).
2. FK in bone order (parents precede children): world rotation
   `R_b`, world translation `T_b`. Skin matrix per bone:
   `R_b` and `t_b = T_b − R_b · bindPos_b`. Store 22 × (3×3 + 3) in a
   preallocated `Float32Array(22*12)`. No allocations in the loop.
3. Vertex pass over sorted segments:
   - 1-influence (69% of verts): `p' = R·p + t`, `n' = R·n` (already
     unit length — no renormalize).
   - 2-influence: `p' = w·(R1·p + t1) + (1−w)·(R2·p + t2)`, same for
     normals, then renormalize.
   Write into the existing `position`/`normal` Float32Arrays;
   set `needsUpdate = true` on both. `attribute.setUsage(35048)`
   (DynamicDrawUsage) once at build.
4. Sockets for future weapon/VFX use: expose hand/head world
   positions computed from bone matrices (`CB25.socket(name)`),
   using the prototype socket offsets. Cheap, do it now.

Cost model (to be measured, §8 — not claimed): 5,069 verts × ~60–90
flops ≈ 0.4 Mflop/frame; upload 5,069 × 6 × 4 B ≈ **122 KB/frame**
(7.3 MB/s at 60 fps, 3.6 MB/s at 30). Upload, not maths, is the cost
to watch on Mali-class GPUs. Mitigations in §6.

## 5. Animation state machine (existing signals only)

Clips embedded (13 of 18; NPC/enemy clips stay out of the hero pack):
`cb_idle, cb_walk, cb_run, cb_melee_baton, cb_bat_swing,
cb_shoulder_charge, cb_cast_overhead, cb_kneel_patch, cb_defib_push,
cb_hit_react, cb_dodge_roll, cb_taunt_point, cb_death_fall`.
Euler keys → quaternions at load (R = Rx·Ry·Rz, per `motion_clips.py`
convention; sign-continuity flip so slerp takes the short path —
matters for dodge-roll hips 72°→196°).

Blending is per-bone slerp between two sampled poses, then one FK —
cross-fades 0.15–0.25 s per bible, one-shots ride over locomotion
with a weight envelope (in 0.08 s, out 0.15 s).

Signals, in priority order:

- **Death:** `hero.hp <= 0` → `cb_death_fall`, hold last key.
- **Hit:** hp drop detected frame-to-frame → `cb_hit_react`
  (rate-limited, don't restart mid-swing).
- **One-shots from buttons:** `btnAtk` → `cb_melee_baton`
  (hit lands ~0.20 s, matches clip), `btnSk1/2/3` → charge / cast /
  kneel-or-defib by class kit mapping (implementer maps to what the
  skills actually do in v24; if a skill has no matching clip, no
  one-shot — locomotion continues, never a wrong pose), `btnPot` →
  kneel patch. Listeners are additive; if an id is absent, that
  trigger simply doesn't exist. Keyboard attack, if any, is a known
  gap until a hook exists — locomotion still animates.
- **Locomotion:** speed estimated from hero `x/z` displacement per
  frame (smoothed), not just `moving`: <0.15 m/s idle, walk clip
  rate-scaled to speed (clip authored 0.9 s ≈ 1.4 m/s, step ~0.63 m),
  blend to run above ~2.6 m/s (clip 0.62 s ≈ 3.7 m/s). Phase-lock to
  `hero.walkPhase` if calibration shows a stable ratio (measure
  walkPhase delta vs metres travelled in the test harness; if it
  drifts, free-run phase from speed — feet skating is the gate,
  §8). Idle never T-pose: clips already start from relaxed stance.
- **Silenced:** `silenceT > 0` is something done *to* the hero, not a
  cast — no clip; optionally slump via idle variant later. Do not
  play `cb_silence_cast` (that's the Canceller's telegraph).

## 6. Budgets

| Item | Budget | This design |
|---|---|---|
| Hero tris (aim 9k, cap 12k) | 9,000 | 8,936 ✓ |
| Hero draw calls | ≤2 | **1** (merged weapon) |
| Bones | ≤60, target ~30 | 22 |
| Influences/vert | ≤4, aim 2 | ≤2 |
| Embedded payload (all characters+clips) | ≤3 MB | ~167 KB hero-only |
| Animation data | ≤2 MB | ~5 KB base64 |
| Character GPU memory | ≤8 MB | ~0.25 MB (pos/normal/colour/uv/index) |
| CPU skin + upload | ≤1.2 ms/frame avg on reference-phone-class | measure; degrade §7 |
| Scene calls / tris | ≤60 / ≤150k | hero calls drop ~6→1 vs v21 kit |

Update-rate policy: skin every frame while moving/attacking; 30 Hz
while idle (pose holds between); skip entirely when menu open, paused,
tab hidden, or hero off-screen. `state().lowFx` (existing quality
flag) forces 30 Hz always. NPC-tier geometry (4,900 tris) is **not**
embedded as a degrade step — half-rate then fallback (§7) is enough,
and a second pack is +~88 KB base64 for a case we haven't measured.

## 7. Fallback ladder (never worse than today)

1. **Kill switch:** `?skin=0` in URL or `localStorage.cbSkin='0'`
   skips init; `window.CB25.disable()` restores v21 hero live
   (unhide limbs, `CB21.applyKit(cls)`, scale 0.92, original
   material) and latches off until reload. QA uses this for A/B shots.
2. **Init failure:** any throw during decode/build/first skin →
   caught, logged once, v21 hero untouched (swap happens last, §2).
   Corrupt/short base64, palette overflow, >65,535 verts, non-identity
   bind rotations the packer didn't handle — all land here, not in a
   broken hero.
3. **Runtime perf:** rolling EMA of skin-loop ms. >1.2 ms avg over
   60 skinned frames → 30 Hz. Still >1.2 ms at 30 Hz, or >2.5 ms in
   any sustained window → `disable()` to v21 kit, latch, report via
   `CB25.state()`. Thermal minute-10 behaviour is the real test (§8).
4. **Context loss:** three re-uploads attributes from the same arrays;
   our bind data persists in JS. Nothing to do, verify once.
5. **Non-crusader classes:** v21 kits, by design, until their packs
   exist. Honest label in any screenshot set: skinned Breakwater only.

## 8. QA gates (measure, don't claim)

Packer gates (printed, build fails if violated): tris/verts/bones/
influences as §3; weight sums 1±0.004 after uint8 quantization;
round-trip position error ≤0.5 mm, normal ≤1°; bounds y 0…1.85 m;
pack bytes, base64 bytes, gzip-of-whole-HTML delta vs v24 graft.

Node harness (no browser): FK+skin implementation shared/tested
against `motion_preview.py` sampler — same clip/time must give same
min-y (ground contact −0.017…+0.057 m per prep), hand heights, root y
within 1 cm. This catches Euler-order and bind-matrix bugs before a
phone ever sees them.

In-game (`window.CB25 = {state, perf, play(clip), disable, socket}`):
740×360 primary + 915×412 shots — idle/walk/run/melee-hit/cast/kneel
poses, silhouette in grey street (cap/coat/shield named by shape),
close-up ~2× for facet banding, beside 1.981 m door (cap clears,
handle at hip), grey/freed pair, A/B `?skin=0` same camera.
`CB18.state()` calls/tris before/after; skin ms EMA + fps at spawn
and after 10 min thermal soak on Neil's phone; feet-skate check at
walk and run speeds; class-swap round trip crusader→warden→crusader
(no stuck hidden limbs, no double hero, scale correct each time);
menu→game→pause→resume (no T-pose flash, no stale pose).

## 9. Implementation sequence (each step gated)

1. `pack_hero.py` + generated `v25-hero-data.js`; packer gates green.
2. Node FK/skin harness vs `motion_preview.py` numbers.
3. Overlay `v25-skin-overlay.js`: decode, geometry build via stolen
   constructors, takeover/self-heal, idle+locomotion only. Screenshot
   gate: silhouette + scale + grey/freed.
4. One-shot triggers + blending + hit/death. Gate: pose shots, timing
   (melee hit frame ≈ damage frame).
5. Perf policy + fallback ladder + `CB25` debug surface. Gate: forced
   slow-path test (artificial delay) degrades and recovers as specced;
   `?skin=0` A/B.
6. Graft into next build copy (never edit v24 graft in place), full
   regression shots, phone soak, Neil's verdict.

## 10. Open decisions for Neil

- **Breakwater-only first** (other classes stay v21 kit until packs
  are made) — recommended, or wait until all four classes are packed?
- Skinned hero is true-metre 1.85 m with cap at scale 1.0; today's
  kit hero reads larger on screen. Camera is unchanged in this spec —
  if he looks small, that's a camera decision, not a scale fudge.
- Shield/baton merged into the body mesh (1 call, no weapon swap yet)
  vs split weapon mesh (+1 call, swap-ready). Recommended: merged now.

**Bottom line:** rounded hero in-game with no loader, no new engine
dependency and no account — ~167 KB embedded, 1 draw call, CPU cost
measured and degradable, and today's hero as the floor if anything
misbehaves. The same packer/runtime carries the MPFB/Mixamo body when
it arrives; only the data changes.
