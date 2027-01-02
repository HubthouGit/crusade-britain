# Crusade Britain v29 lane B — CPU-skinned rounded hero

For Neil (boss, final word) and the v29 integrator. £0, nothing hosted,
canon untouched. Neil's v28 verdict (OK, ~90 FPS, graphics unfinished) is
the baseline this lane must not regress: **base v28 is untouched**; this
lane delivers exactly two files:

- `slice/v29-hero-overlay.js` (~60 KB, self-contained, no external refs)
- `V29_HERO.md` (this file)

Screenshot: `slice/shot-v29-740-hero.png` (740×360, Breakwater in street).

## What was built

A feasible CPU-skinned hero **now**, without waiting for the MPFB/Mixamo
pack in `V25_SKINNED_HERO.md`:

- **Procedural rounded body generated in code** — ellipsoids, tapered
  capsule limbs, lathe torso/coat/vest, superellipsoid (rounded-box) kit,
  torus coils/goggles/straps. No visible boxes (`CHARACTER_MODELS.md`
  vocabulary). Indexed geometry, smooth normals from face accumulation,
  vertex colours, **≤2 bone influences/vertex, 17 bones, 1 draw call**.
- **Body-mesh takeover** per V25 §2: swaps `heroMesh.body` geometry +
  material, hides the four limb pivots and sway accessory, **adds no
  children** (group stays at 6, so v21 `applyKit` does not thrash),
  self-heals every frame after class swaps. Constructors are stolen from
  live objects (no `window.THREE` exists); index is passed as a plain
  array so Three picks Uint16 itself — wrapping a `Uint16Array` in the
  stolen Float32 attribute constructor silently converts indices to
  float and the mesh draws nothing (found by screenshot, fixed, commented
  in code).
- **All four class silhouettes**, built lazily and cached:
  Breakwater (`crusader`: flat cap, suit, waistcoat + watch chain, long
  open coat, forearm shield with hi-vis stripe, baton), Street Medic
  (`warden`: hi-vis vest + reflective bands, defib case, medic bag,
  head torch, paddle), Scrapper (`scout`: tee, jeans, bare forearms,
  red taped fists, cricket bat), Boffin (`mage`: forehead goggles,
  tool belt + pouches, coil backpack, rivet gun).
- **Animation library hooks**: 13 built-in hand-keyed blockout clips
  (`cb_idle/walk/run/melee/bat_swing/charge/cast/kneel/defib/hit/dodge/
  taunt/death`) plus `CB29Hero.registerClip(name, clip)` and
  `registerLibrary({tPose, clips})` accepting the
  `slice/v24-assets/motion_clips.py` / Mixamo format (bone-name mapping,
  T-pose arm-offset conversion, finger/toe pruning, validation with
  rejection reasons — a bad pack cannot break the hero). Locomotion
  blends idle→walk→run from measured hero speed, phase-locked to metres
  travelled; one-shots ride over locomotion with a weight envelope;
  hit/death detected from HP; buttons mapped per class (additive
  `pointerdown` listeners, visual only). **Being silenced plays no
  clip** — that pose is the Canceller's telegraph.
- **Fallback ladder** (V25 §7): `?skin=0` / `localStorage.cbSkin='0'`
  skips init; any init throw leaves the v21 kit hero untouched
  (all-or-nothing: build + first skin happen before the swap); skinning
  runs at ~30 Hz when idle, on `lowFx`/Potato tier, or when the rolling
  skin-cost EMA exceeds 1.2 ms; sustained >2.5 ms disables to the v21
  kit and latches. `CB29Hero.disable()/enable()` for live A/B.
  `CB29Hero.state()/perf()/play()/socket()` are the debug surface.

### Deviation from V25 spec (evidence-based)

V25 assumed `heroMesh.group.scale` was a one-off 0.92 to override to 1.0.
In v28 the base loop forces **scale 1.1 every frame** (probed live), so
asserting 1.0 would fight the base. The bind pose is therefore authored
in v28 hero local space (height 2.09–2.15 m local, arm pivots
x±0.34/y1.46, leg pivots x±0.15/y0.92) and the overlay never touches
group position/rotation/scale. True-metre rescaling remains a
base-game/camera decision for Neil + integrator.

## Budgets (measured headless, per class)

| Class | Verts | Tris | Height (local) | Upload/frame |
|---|---|---|---|---|
| Breakwater | 4,420 | 7,100 | 2.105 m | ~104 KB |
| Street Medic | 4,015 | 6,472 | 2.085 m | ~94 KB |
| Scrapper | 3,647 | 5,924 | 2.090 m | ~85 KB |
| Boffin | 4,894 | 7,980 | 2.154 m | ~115 KB |

All inside the 9k-tri aim / 12k cap; 1 draw call replaces body + 4 limbs
(+ sway). Direct `skinOnce()` measured **0.1–0.4 ms** per skin headless.
Scene ledger observed 49–58 calls / ~125k tris in-game states (world
dominates; hero is 1 call). No texture binds added (vertex colour only,
material cloned from the hero's own, maps nulled, DoubleSide for the
open coat).

## Integration instructions (integrator, not this lane)

1. Copy `slice/Crusade_Britain_v28_Framework.html` to the v29 build file
   (never edit v28 in place).
2. Append the overlay as the **last** `<script>` before `</body>`,
   inlined or `<script src="v29-hero-overlay.js"></script>` — after all
   v28 overlays so it sees final `CB18/CB19/CB21` hooks.
3. Verify: `CB29Hero.state()` → `enabled:true`, class matches, tris as
   table; `CB29Hero.assertSilence()` → `true`; class-swap round trip
   all four classes (no stuck hidden limbs, children ≤6); A/B with
   `?skin=0`; `CB29Hero.perf()` skin EMA on Neil's reference phone after a soak —
   if it latches off, `state().errors` says why and the v21 kit is the
   floor, not a broken hero.
4. Phone gate is Neil's: feel, silhouette at 740×360, FPS vs his v28
   ~90. Headless QA pass is sufficient test evidence.

## Test evidence (headless Chromium/SwiftShader, v28 + overlay injected)

- Boot takeover, silence assertion, children ≤6, limbs hidden: PASS.
- All 4 classes skin (tris ≤9k, 0 NaN verts), swap round trip: PASS.
- Clips melee/charge/cast/kneel/dodge/taunt/death play, 0 NaN: PASS.
  Kneel pose verified lowering hero (maxY 2.10 → 1.66) with a
  long-duration registered variant — at headless ~1 fps the stock 1.0 s
  clip expires before the next frame, which is a harness artefact.
- Walk blend: simulated 1.4 m/s movement → `cb_walk`, blend walk=1,
  measured speed 1.32 m/s: PASS.
- `registerLibrary` (Mixamo names + T-pose) accepted; invalid clip
  rejected with reason: PASS.
- Fallback `disable()` restores visible v21 limbs; `enable()` re-skins:
  PASS. Kill switch `?skin=0` latches off, kit hero untouched: PASS
  (boot is delayed a few seconds headless while the 1.9 MB base parses;
  the v21 hero shows meanwhile — never worse than today).
- Screenshot `slice/shot-v29-740-hero.png`: Breakwater from behind —
  flat cap, broad shoulders, long coat, baton read clearly.
- Honest fails/artefacts: first screenshot run caught the float-index
  bug (hero invisible) — fixed and re-shot. Skin-cost EMA read
  3–6 ms in contended headless runs vs 0.1–0.4 ms direct measurement;
  the perf ladder needs 60+60 sustained slow frames before disabling,
  so it did not latch in tests, but **reference phone cost is unverified**.

## Known limits / not claimed

- This is **procedural blockout, not MPFB/Mixamo mocap and not AAA**.
  No texture/AO detail (vertex colour only); arms read thin; the shield
  is hard to read from behind; kneel foot clips ~9 cm into ground;
  dodge/death ground contact not visually verified; keyboard attack has
  no pose hook (buttons + API only); walk/run foot-skate not measured
  against real input. The register hooks are the upgrade path: when the
  MPFB body + mocap pack lands, it replaces clip data (and eventually
  geometry via the V25 packer) without changing this runtime's shape.
- **Pre-existing v28 Potato bug found, not caused by this lane, not
  fixed here** (two-file limit): with `?tier=potato`, after the Potato
  overlay builds chunks, `CB18.start()` throws
  `Cannot read properties of null (reading 'morphAttributes')` in
  renderer compile — reproduced on unmodified v28 with no hero overlay
  (a chunk geometry can be null). Also `v28-potato-overlay.js`
  `isProtected()` compares ancestors against `CB19.heroMesh`, a plain
  object never in the scene graph, so hero protection relies on the
  10 m radius check only. Integrator/Potato lane: please pick both up
  before v29 ships Potato + hero together.

## Silence fairness

Visual only; touches no gameplay, stats, timing or input. Invariant
held: 0 HP loss, no movement slow, main/skill1/move/potion/dodge
always work, only skills 2–3 lock 2.0 s, 0.9 s telegraph, potion
cleanses, no stacking, 3 s grace. `CB29Hero.assertSilence()` PASS.
