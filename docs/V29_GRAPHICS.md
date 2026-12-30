# Crusade Britain v29 — graphics lane A: CC0 look + lighting/materials

Neil boss, £0, canon locked, silence fairness untouched, **not hosted**.
2026-12-30. Base: v28 Framework (`slice/Crusade_Britain_v28_Framework.html`,
**untouched**; Neil phone verdict: boot/Hastings/interior OK, ~90 FPS,
graphics worst/unfinished). Spec: `GRAPHICS_BIBLE.md` §1/§3/§4/§9,
`REF_GAP_ANALYSIS.md`. **No shared docs or build files edited by lane A.**

## Deliverables (only these)

| File | What |
|---|---|
| `slice/v29-graphics-overlay.js` | Overlay, `window.CB29Graphics` |
| `V29_GRAPHICS.md` | This doc: integration, licences, evidence, limits |
| `slice/shot-v29-740-graphics.png` | Headless 740×360, overlay injected into v28, in-world spawn |

## Diagnosis (why v28 looked unfinished)

1. **The CC0 scans were never the default.** v28 lane B shipped real Poly
   Haven CC0 atlases behind `?tex=cc0` only; a normal boot showed the
   procedural atlas. Biggest single look win available at £0: default it.
2. **Hero unlit / shadows crushed** (REF_GAP: lighting 45%, "hero unlit,
   contrast crushed"): fixed exposure 1.28, hemisphere 1.3, no hero
   practical once you walk away from the spawn lamps.
3. **Flat bright window rectangles** (REF_GAP environment/materials):
   one emissive material, uniform intensity, no curtain/dark variation.
4. **Ground checker/tiling read**: mapped materials had no world-space
   breakup; asphalt/paving roughness sat at 1.0/0.96 (dry matte) despite
   the rain-soaked bible look.

## What the overlay does

- **CC0 default, safely.** No `tex` param (or `?tex=cc0`) → one async
  `CB28CC0.setMode('cc0')` at boot; procedural renders first, textures
  swap on decode (~189 KB WebP, already in the build — no file growth
  beyond this overlay). Any failure/timeout (8 s) → automatic
  `setMode('proc')` fallback, reason in `state().cc0Default.fallback`.
  `?tex=proc` opts out; `?gfx=off` = pure v28 (CC0 stays opt-in);
  `?gfx=grade` = grade/CC0/wet only, no hero light or shader patches.
- **Grade (bible §1.1, liberation-lerped).** Hemisphere teal/warm lifted
  1.45→1.70, directional 2.9→3.7 cooling→amber, fog 34/118→44/134,
  background/fog colours = bible table, window emissive 0.95→1.35.
  Grey areas stay grey; only the freed amount warms the frame. Night
  (canvas `brightness(0.84)` filter) boosts hero light/windows ×1.3.
  **Exposure** 1.18 grey → 1.30 freed is applied only via the
  `attachRenderer()` hook (step 2 below) because v28 core does not
  expose the renderer; until attached, `state().exposureHook` honestly
  reports `"pending-integrator"` and the core's fixed 1.28 stands.
- **Material variation.** World-space two-scale value noise + ground
  grime (±8% max) injected via `onBeforeCompile` into mapped opaque
  `MeshStandardMaterial`s. Breaks atlas tiling; vertex colour/liberation
  hue still drives. No new textures.
- **Windows.** Per-window cell-hash variation (warm/cool tint, ~22%
  curtained-dark, curtain striping) injected into the single emissive
  window material (signature: emissive `0xffb45e`, roughness 0.24, no
  map). Freed streets read lit house-by-house, not as a lightbox grid.
- **Wet ground.** Asphalt roughness 1.0→0.68, paving 0.96→0.76 (bible
  wet range), brick 0.94→0.88, puddle-card `envMapIntensity` 1.25,
  mapped `envMapIntensity` 0.45 (reads once an env map exists; no-op
  until then). Directional/hero specular now streaks on the street.
- **Hero light.** One warm point light (0xffc98a, distance 9 m, decay 2,
  intensity 9 grey → 7 freed, no shadow) cloned from the existing rig —
  no THREE global needed — following the hero with pooled lerp, no
  per-frame allocation. **Skipped on Potato/Low** (bible §9.4: Beacon
  light only) and in `?gfx=grade`.

## Invariants / budgets (A07 design centre)

- **Silence fairness:** transparent/basic materials (telegraph rings,
  halos, markers, rain) and semantic emissives are never patched
  (`state().excludedTransparent` counts them); no gameplay/stats/timing/
  input touched. `CB29Graphics.assertSilence()` + frozen `SILENCE`.
- **CC0 identity safety:** `normalScale`/`metalness` of mapped materials
  are never changed — they are v28-cc0's `identifyMaterial` signature.
  Only roughness/env/emissive-intensity/shader colour are touched.
- **Added cost:** +0 draw calls, +0 triangles, +0 textures, +1 point
  light (Medium+/Auto only; 0 Potato), ≤2 extra shader programs,
  4 Hz grade tick + hero-light lerp. One material recompile at boot
  (hero light + patches); integrator should graft before first render
  in the v29 build to hide even that.
- **Pre-existing overage, not hidden:** headless in-world spawn measured
  **61 calls / 186,620 tris with overlay AND 61 / 186,620 with
  `?gfx=off`** — v28 already sits 1 call / ~37k tris over the ≤60/≤150k
  Medium budget at spawn (Auto ×0.85). This lane adds zero; closing that
  gap is LOD/culling work, not graphics-look work. Potato spawn:
  34 calls / 25,566 tris, in budget.

## £0 licences (logged here per lane scope; integrator copies to LICENCES.md)

No new third-party assets, downloads, fonts or code. Everything in the
overlay is original project code (grade values from `GRAPHICS_BIBLE.md`).
The CC0 textures it defaults on are the v28 set, already provenance-logged
in `slice/v28-cc0-provenance.json` / `V28_CC0.md`:

| Cell | Asset (Poly Haven, CC0 1.0, £0) | Author |
|---|---|---|
| brick | `red_brick_03` | Rob Tuytel |
| stucco | `beige_wall_001` | Dimitrios Savva / Rico Cilliers |
| roof | `clay_roof_tiles_02` | Amal Kumar |
| asphalt | `asphalt_02` | Rob Tuytel |
| paving | `concrete_pavement` | Charlotte Baglioni |
| shingle | `dry_river_pebbles` | Amal Kumar |
| wood | `wood_planks_grey` | Rob Tuytel |
| hedge | procedural (project-owned) | — |

Credit string: `CB29Graphics.credits()` (ship in Beacon Phone Settings).
No NC/ND/SA material. Three.js MIT notice already in build.

## Integration instructions (front lane / Nox — exact)

1. Copy `slice/v29-graphics-overlay.js` into the v29 build as a
   `<script>` **last**, after the v28 Hastings overlay script. Do not
   edit v28. Nothing else moves; boot order CB18→…→CB28CC0→CB29Graphics.
2. **Exposure hook (one line in the core copy):** where `window.CB19`
   is assigned, add the renderer: `window.CB19={…,renderer:xe}` (core
   renderer var). The overlay auto-attaches `CB19.renderer` at boot and
   then owns `toneMappingExposure` (1.18→1.30 by liberation). If the
   core var name differs in the v29 copy, call
   `CB29Graphics.attachRenderer(<renderer>)` once after the overlay
   script instead. Do not also set exposure elsewhere (one grade owner;
   CB21's 5 Hz fog/hemi/dir writes are overridden by this overlay's
   4 Hz tick — if CB21 is ever removed, values here already stand alone).
3. Keep defaults: no `tex` param = CC0 on. `?tex=proc`, `?gfx=grade`,
   `?gfx=off`, `?tier=potato` are the A/B + fallback switches; keep
   them in the proof build for Neil's phone A/B.
4. Add to the v29 test: `CB29Graphics.assertSilence()`,
   `CB29Graphics.selfTest().pass===7`,
   `CB29Graphics.state().cc0Default.applied===true` on a no-param boot,
   `state().budget.addedDrawCalls===0`, and calls/tris vs `?gfx=off`
   at the same spot (must be equal).
5. Copy the licence table above into `LICENCES.md` and
   `CB29Graphics.credits()` into Settings/CREDITS in the integration
   commit (lane A did not edit shared docs).
6. Neil phone gate before hosting (separate approval, as always):
   same seed/spot A/B `?gfx=off` vs default vs `?tex=proc`, grey +
   freed, Norman Road + Grand Parade + promenade; check amber is not
   blown at spawn (3 legacy point lights + hero light overlap there),
   silence/slam telegraphs on wet asphalt at liberation 0/0.5/1,
   minute-10 FPS/thermal. Kill criteria: if hero light costs >5 FPS
   sustained on the A07, ship `?gfx=grade` values as default (hero
   light off) — CC0 default + grade + windows still stand.

## Verification done by lane A (headless, honest limits)

- Node: `node --check` clean; `selfTest()` **7/7 pass** (silence,
  exposure band/monotonic grade, fog, hero-light ease, licence/budget).
- Headless Chromium (SwiftShader), overlay injected into untouched v28,
  740×360, **no tex param**: CC0 default applied — 12 textures swapped,
  cells brick/shingle/paving/asphalt, `fallback:null`; hero light on
  (Auto), variation patched 9 materials, windows 1, wet-tuned 5,
  26 transparent/basic materials excluded; silence asserts
  (CB29+CB28+CB28Potato) pass; 0 page errors on this run.
  Screenshot `slice/shot-v29-740-graphics.png` (in-world spawn, started
  game): CC0 brick reads, hero lit and readable, windows varied/dark
  mix. First shot blew amber at spawn (hero intensity 16 over the 3
  legacy spawn point lights); retuned to 9 and re-shot — still warm at
  spawn, which is why step 6 names it for Neil's eye.
- `?tier=potato`: no hero light, no shader patches, CC0 still defaults
  on, 34 calls / 25,566 tris. One `morphAttributes` page error occurred
  on the potato run — **reproduced on untouched v28 with no overlay
  injected**, so pre-existing v28 Potato bug, not lane A; flag for
  the Potato lane.
- `?gfx=off`: CC0 stays opt-in (`requested:false`), no hero light,
  calls/tris identical to overlay-on (61 / 186,620) proving +0 cost.
- **Not verified:** A07 look/FPS/thermal (SwiftShader ≠ Mali-G57),
  exposure hook in a real graft (renderer not exposed in v28 — hook
  unit-path only), freed-state/night/interior/Hastings look, shader
  patch compile on Mali drivers (GLSL kept minimal, but only Neil's
  phone proves it), liberation-wave moment. **Not AAA/hyperreal** —
  this is the bible's cinematic stylised-real step, and Neil's phone
  verdict is the gate.
