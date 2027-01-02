# Crusade Britain — Graphics Swarm 3: Lighting / Grade / Post

For Neil (boss, final word) and the v19+ implementers. £0, Three.js, phone
browser, low-end phone-class (Helio G99 / Mali-G57 MC2, 720×1600, 90 Hz).
Companions: `GRAPHICS_VERDICT.md` (Style 1 world / Style 2 proportions),
`PERF_CHECKLIST.md` + `V18_THREEJS_PERF.md` (budgets are law),
`WORLD_ARCHITECTURE.md` (per-area liberation), `PLACE_AUTHENTICITY.md`.
**No game files edited by this doc.** Nothing published.

## 0. The one-sentence brief

The painting is 80% light and grade, 20% detail — so spend the phone's
budget on **one good colour script, faked practicals, wet ground and fog**,
and refuse every effect that needs a second full-screen pass on Low/Medium.
Grey→colour liberation is a *lighting* event first and a texture event
second: if the grade doesn't sell it, no amount of banners will.

Budgets inherited, non-negotiable: stable 30 fps floor (33.3 ms), 60 stretch;
≤60 draw calls; ≤150k visible tris; 1 directional + ≤2 real point lights;
transparent coverage <~30% of screen; dynamic resolution 0.7–1.25× native;
never cut input, HUD or telegraph readability for a prettier pixel.

---

## 1. Colour script — ACES teal/amber, blue hour

### 1.1 Pipeline order (get this wrong and everything washes out)

1. Author/render in **linear HDR-ish** values: material colours and light
   intensities are linear; diffuse textures tagged `SRGBColorSpace`,
   normal/rough/AO tagged `NoColorSpace`.
2. `renderer.toneMapping = ACESFilmicToneMapping` — built into every
   material shader, **zero extra passes, zero render targets**. This is the
   grade on Low/Medium. Exposure is the master brightness knob.
3. `renderer.outputColorSpace = SRGBColorSpace` (default in modern three;
   state it anyway).
4. Split-tone / vignette / grain / liberation desaturation: **only** via the
   single combined post pass on High (§7), or baked into light colours,
   fog colour and material tints on Low/Medium (preferred — see §1.4).

Trap: if a post composer is used, three disables renderer tone mapping for
render-to-target and the OutputPass re-applies it. Double-ACES = milky,
desaturated mush. Exactly one place in the chain may tone-map. Decide per
tier and write it in a comment at the renderer setup.

### 1.2 Palette (starting values — tune on Neil's phone, not headless)

| Element | Grey / occupied | Freed / colour returns | Notes |
|---|---|---|---|
| Sky zenith | `#232e3a` cold slate | `#2c4258` blue-hour | gradient dome or clear colour + fog |
| Sky horizon (sea, S/SW) | `#4a4a44` dead amber-grey | `#c98a4b` warm amber break | the painting's amber wound in the sky |
| Fog colour | `#39434c` | `#46586a` | must match horizon or silhouettes halo |
| Hemisphere sky | `#5a6b7d` × 0.55 | `#7d94ad` × 0.75 | cold bounce, always |
| Hemisphere ground | `#2e2a26` | `#4a3d30` | wet tarmac bounce, warm-dark |
| Directional "storm-break" | `#b8c4cc` × 1.6, low from SW/sea | `#ffd9a8` × 3.0 | warm only when freed/near Beacon |
| Lamp practicals | dead or `#8a97a3` cold flicker | `#ffb45e` sodium-warm | emissive + sprite + pool decal (§3) |
| Lit windows | rare, `#6b7a86` curtained | `#ffc978` warm, silhouettes | atlas variants, §3.3 |
| Beacon flame | `#ff9a3c` (always warm) | `#ffb45e`, bigger halo | the one warm thing in a grey town — hero of every grey screenshot |
| Hero rim/key accent | faint cool rim | warm rim from Beacon side | readability, §2.3 |

Rules:
- **Teal lives in shadows, amber lives in practicals.** Never tint the whole
  frame teal (that's a filter, not a colour script) and never make daylight
  amber (that's a sepia postcard). Split-tone means shadows go teal-charcoal
  while highlights stay warm-neutral.
- Saturation budget: occupied areas ~35–50% of freed saturation. Grey must
  still read as *place* (brick is brown-grey, sea is slate-green), not as a
  black-and-white photo — total desaturation looks like a broken build, and
  Neil's rule is run-down/decaying, not monochrome.
- Exposure: start `toneMappingExposure = 1.15` grey, `1.28` freed (v18
  already sits at 1.28). Animate exposure *slightly* during liberation
  (+0.1 over the transition) — a brightness breath sells "colour returns"
  before the eye registers hue.
- Red is rationed: postbox, banners, enemy telegraphs, HP. In a teal/amber
  world red pops for free — don't spend it on shop signs everywhere.

### 1.3 Blue-hour fog

- `scene.fog = new FogExp2(fogColour, density)` — per-fragment math inside
  materials that already shade those pixels; nearly free on Mali. **Never** a
  full-screen fog quad (overdraw) and never volumetric fog (fill-rate death).
- Density starting points for the compressed loop (~240×160 m, iso camera):
  grey `0.011`, freed `0.0075`. At density 0.011, transmittance at 60 m is
  e^-(0.66²)≈0.65, at 120 m ≈0.18 — Pier silhouette ghosts, street reads.
  Tune so the *next* grey area is visibly greyer through the fog than the
  freed street you're standing in: fog colour itself lerps with the
  *camera area's* liberation value (§6), so looking from colour into grey
  feels like looking into weather.
- Fog = cull distance: camera `far` ≈ 140, chunks beyond fog-invisible
  distance `visible=false`. One number drives both; write it once.
- Fog colour must equal sky horizon colour at eye level or building
  silhouettes get a light halo against the sky. Check every screenshot for
  haloing first — it's the #1 "cheap 3D" tell.
- Haar/Mandate fog distinction (canon, `LOCAL_VOICE_LANDMARKS.md`): natural
  sea haar is soft blue-grey and *thins* when an area frees; Mandate fog is
  the grey grade itself. Don't add a second fog system to tell that story —
  density + colour lerp already does.

### 1.4 Split-tone without post (Low/Medium cheat)

You can get 70% of the split-tone look with zero passes:
- Hemisphere light teal-sky / warm-ground (§1.2) tints shadows and bounce.
- Directional warm vs ambient cold = warm highlights, teal shadows, free.
- Per-instance house tints biased cool in grey areas, warm in freed areas.
- Fog colour teal-slate; practicals amber. The contrast *is* the grade.
Reserve the shader split-tone for High, where it polishes rather than rescues.

---

## 2. Light rig — fixed at load, never rebuilt

Adding/removing a light at runtime recompiles every lit material (hitch).
**Fix the rig at load; animate intensity/colour only.** Same for maps:
never toggle `material.map` presence mid-session.

### 2.1 The rig

| Light | Count | Role | Shadows |
|---|---|---|---|
| Directional (storm-break, low SW over sea) | 1 | key light, long shadows, wet specular streaks | frozen map 512/1024, or none on Low (§2.2) |
| Hemisphere (teal sky / warm ground) | 1 | ambient bounce, split-tone cheat | — |
| Point (Beacon flame) | 1 | warm hero practical, flicker | **never** |
| Point (nearest lamp / quest light) | 0–1, High only | local warmth pool that follows hero | **never** |
| Everything else (lamps, windows, signs) | faked | emissive + sprite + decal (§3) | — |

Physical lights (r155+): directional intensity ~1.6–3.0 with ACES; point
lights need candela-scale intensity (tens) with `decay=2` and a `distance`
cutoff so the shader can early-out. A lamp at intensity 1 is invisible —
pre-r155 tutorials will betray you.

### 2.2 Shadows — freeze or fake, never per-frame

Street is static, sun doesn't move: render the shadow map **once**
(`shadowMap.autoUpdate=false; needsUpdate=true` on load/tier-change/chunk
change), reuse forever. Characters: blob shadows (one merged transparent
mesh, 1 call). Casters: house instances + merged chunks only. Receivers:
ground/road/walls only — every receiver pays per-fragment shadow sampling.
`PCFShadowMap`, not PCFSoft (extra taps), not VSM (blur passes).
`normalBias ≈ 0.03` kills brick acne. Low tier: no shadow map at all —
baked AO in vertex colours + blobs carry it; A/B on device, the difference
at iso distance in fog is smaller than pride suggests.

### 2.3 Hero readability lighting

At 2 cm tall in rain and fog the hero is a silhouette problem:
- Constant faint rim: hemisphere + a cheap fresnel emissive term in the hero
  material (custom `onBeforeCompile` or a second inverted-hull mesh is
  *not* worth a draw call — fresnel in-shader or nothing).
- Beacon-warm point light travels with/near hero at low intensity so the
  coat's warm side always faces camera-ish. This is the "nearest lamp"
  point light doing double duty — justify it as gameplay readability.
- Blob shadow darker than enemy blobs; hero never loses contact with ground.
- Telegraph rings (silence/slam) render **above** grade influence: bright,
  saturated, unaffected by liberation desaturation. Fairness beats mood —
  a grey-washed purple ring in a grey street is a bug, not atmosphere.

---

## 3. Lamp glow fakes — emissive + sprite + pool

Real point light per lamp is how Mali dies. Three fakes per lamp, all
instanced/merged, total ≤3 draw calls for every lamp in the zone:

1. **Emissive lamp head** — atlas tile / vertex-coloured geometry in the
   merged chunk; emissive intensity animated by liberation value (dead grey
   → warm). Emissive >1.0 in linear feeds bloom on High and ACES rolloff
   glow on Low. Flicker: per-instance phase via instance colour alpha or a
   shader time uniform — one broken lamp per street flickers in grey areas,
   steadies when freed. Storytelling for free.
2. **Halo sprite** — one `InstancedMesh`/`Points` of camera-facing quads,
   radial-gradient texture (256², shared with rain/particles atlas),
   additive blending, `depthWrite:false`. Size ~1.2–1.8 m, alpha 0.25–0.4.
   Additive sprites are overdraw: keep them *small* and count coverage.
   In fog, halos should grow slightly and dim (scattering) — scale by fog
   factor at hero distance, cheap uniform, big mood.
3. **Ground light pool** — merged transparent decal quads under lamps,
   warm radial gradient, elongated toward camera/street for wet smear (§4).
   One merged mesh for the whole zone, polygon-offset to avoid z-fight,
   `depthWrite:false`, renderOrder after ground, before rain.

Windows follow the same grammar: emissive atlas variants (lit warm /
curtained cold / boarded / broken) chosen per house instance; freed areas
swap variant weights toward lit-warm. No per-window lights, ever. A street
coming back to life = window variants flipping warm house by house during
the liberation transition — stagger by distance from Beacon for a ripple.

Beacon brazier: emissive coals + halo sprite (bigger, animated scale) +
the one real point light + ember particles (Points, ≤60, additive, small).
It is the warm heart of every grey screenshot; spend here, save elsewhere.

---

## 4. Wet reflections — specular and smears, never planar

Planar reflections re-render the scene. SSR needs depth+normal buffers and
marching. Both are banned on this GPU. The painting's wet street is faked
with four cheap layers, in impact order:

1. **Low-roughness ground + directional specular.** Wet asphalt/paving
   material: roughness ~0.35–0.5 (uniform or atlas channel), metalness 0,
   normal map (High/Med) breaking the highlight into texture. Low sun over
   the sea gives long specular streaks down Grand Parade for free. Roughness
   *variation* (puddles smoother than tarmac) sells wet more than uniformly
   shiny — bake variation into the ground atlas alpha/rough channel.
2. **Lamp smear decals** (§3.3 pools, elongated vertically in screen terms:
   stretch along the street/camera axis ~2.5:1, alpha gradient fading with
   distance from lamp base). This is the single most convincing wet cue at
   iso distance. Merged, one call, liberation-animated alpha.
3. **Puddle specular cards** — a handful of flat quads with fresnel-ish
   emissive (sky colour, brighter at grazing angle via shader or baked
   gradient), placed in road dips/gutters. Sky reflection, not scene
   reflection; nobody at iso distance can tell, everybody feels "wet".
4. **Character/house contact darkening** — blob shadows + baked AO darken
   where geometry meets wet ground; wet streets without contact darkening
   look like ice rinks. AO in vertex colours, zero per-frame cost.

Env map: a tiny PMREM (64–128px) from a gradient sky makes Standard
materials' wet sheen 10× better for one texture sample/fragment. A/B on
device vs hemisphere-only; if kept, set `scene.environment` once at load,
never reassign (recompile), and keep `envMapIntensity` low (0.25–0.5) so
it doesn't flatten the teal/amber script. On Low, drop env, keep specular
from the directional only.

Rain-wet ≠ always-wet: as an area frees and weather eases (§5), roughness
rises slightly (0.4→0.55) and smear alpha drops — streets dry as colour
returns. One uniform lerp, lovely storytelling.

---

## 5. Rain — instanced streaks inside the transparency budget

- One `Points` or instanced-quad system, cylinder radius ~18 m around
  camera, height ~14 m, recycled in shader by time uniform (no CPU per-drop
  updates, no allocations). Streak texture: thin vertical gradient, slight
  slant from wind uniform; additive or alpha blend at low alpha (0.18–0.3).
- Counts: Low ~400, Med ~900, High ~1600 — via `setDrawRange`, one buffer.
  Coverage check: rain + halos + pools + fog sprites together <30% screen.
  Rain is the first transparency cut and the last mood cut — reduce count
  before reducing lamp glow.
- Splashes: High only, small ring sprites on ground near hero (≤80
  instanced, shader-animated scale/alpha). First thing cut under load.
- Rain reacts to liberation: grey areas rain harder/colder (count ×1.0,
  alpha up, slant stronger); freed areas ease (count ×0.55, warmer tint
  from lamp light). Weather as progress bar — Neil's grey→colour rule,
  felt on skin. Never fully stops in Act I; St Leonards is still St Leonards.
- `material.precision='mediump'` on rain/glow/grade custom shaders (Mali
  16-bit path up to 2× throughput). Not on standard materials — world-space
  math bands.
- Rain must not obscure telegraphs/HUD: renderOrder below telegraph rings,
  alpha capped, and Low FX toggle kills rain+fog sprites+reflections first
  (existing v16 behaviour — keep it).

---

## 6. Grey→colour liberation grade — the signature system

Architecture (from `WORLD_ARCHITECTURE.md`): per-area state machine
grey → contested → freed, one `liberation` float 0..1 per area, persisted
in the versioned save. Lighting/grade consumes that float; it never owns it.

### 6.1 What the float drives (all lerps, no pops)

| Channel | 0 (grey) | 1 (freed) |
|---|---|---|
| Material saturation (per-area tint/instance colour) | ×0.45, cool-biased | ×1.0, warm-biased |
| Fog density / colour | 0.011, `#39434c` | 0.0075, `#46586a` |
| Directional intensity / colour | 1.6, `#b8c4cc` | 3.0, `#ffd9a8` |
| Hemisphere intensity | 0.55 | 0.75 |
| Exposure | 1.15 | 1.28 |
| Lamp emissive / halo / pool alpha | dead-cold, flicker | warm steady, full alpha |
| Window variant weights | boarded/broken/cold | lit warm, silhouettes |
| Rain count/alpha/slant | full, cold | ×0.55, warm-tinted |
| Ground roughness / smear alpha | 0.4 / strong | 0.55 / softer (drying) |
| Banners, debris, repair props | debris visible | banners up, debris cleared (mesh swap at thresholds) |

Implementation rules:
- **Per-area, not global.** The freed street is in colour while the next
  street stays grey *in the same frame*. That forbids a single global
  saturation post pass as the mechanism. Liberation lives in: per-instance
  colours (houses/props), per-chunk material uniforms (ground/walls merged
  per area), emissive intensities, and decal alphas. Global channels (fog,
  sun, exposure) follow the **camera/hero area's** value, lerped smoothly
  as hero crosses boundaries — looking from freed into grey, fog and light
  stay freed-warm while the grey street itself stays desaturated. Correct
  and readable.
- **Transition:** on area clear, animate 0→1 over ~4–6 s with ease-out,
  rippling by distance from the Beacon/hero (per-instance delay =
  distance × 0.15 s). Lamps warm in sequence down the street; windows flip
  house by house. This is the screenshot that sells the game — choreograph
  it, don't just lerp a uniform. Skippable/never blocks input; combat
  already over by design.
- **Contested state** (0.3–0.7 while fighting for an area): grade creeps as
  objectives complete — each cleared pocket warms its chunk. Progress you
  can see from across the street.
- **Persistence:** freed stays freed on reload (save), transition does not
  replay. New zones always start at 0. NG+/replay resets per Neil's ruling.
- **Colour-blind / readability check:** liberation must read in luminance
  and warmth, not hue alone — freed = brighter, warmer, lamps on, windows
  lit. Test a greyscale screenshot: freed street should still look alive.
- **Telegraphs, HP, quest markers exempt** from desaturation (§2.3).

### 6.2 Where desaturation actually happens (cheapest first)

1. **Instance colour / vertex colour** (houses, props): precompute grey and
   colour variants per instance, lerp on CPU only during transition frames,
   upload once. Zero per-frame shader cost. **Default choice.**
2. **Chunk material uniform** (`uLiberation` via `onBeforeCompile` mixing
   diffuse toward luminance): ground, merged walls per area. One uniform
   per area-chunk, negligible cost, smooth.
3. **Post-pass saturation with area mask**: needs mask render or depth/
   stencil tricks — a second pass to do worse what 1+2 do free. **Rejected**
   except as High-tier global polish (§7), never as the mechanism.

---

## 7. Post-processing & bloom — cost honesty

Every post pass = full-screen render-target write + read. On Mali tile GPUs
that's a tile flush to DRAM: bandwidth, the scarcest resource. Numbers to
plan with (720×1600 native, scale 1.0): one RGBA8 target ≈ 4.6 MB;
write+read per pass ≈ 9 MB/frame ≈ 270 MB/s at 30 fps just for that pass,
before the scene itself. HalfFloat doubles it. Dynamic resolution (§8)
scales this quadratically — post at 0.7 scale costs ~half of native.

| Effect | Passes | Verdict |
|---|---|---|
| ACES + sRGB (built-in) | 0 | **Always.** The grade. |
| Combined grade pass (split-tone+vignette+grain+slight saturation) | 1 | **High only**, UnsignedByte target, mediump, half-res if possible. One pass doing four jobs or none. |
| UnrealBloomPass | ~6–10 (mip chain down/up + composite) | **High only, half/quarter res, first cut.** See below. |
| SSAO | depth+normals+blur ≈ 4+ | **No.** Baked AO + vertex AO + blobs. |
| SSR / planar reflection | scene re-render | **No.** §4 fakes. |
| DOF / motion blur | 2–4 | **No.** Iso camera, phone screen; blur reads as lag. |
| FXAA/SMAA | 1 | Only if MSAA off *and* scale ≥1.0 *and* High; render scale usually wins. A/B on device. |
| Chromatic aberration | in grade pass | Maybe, tiny (≤1px edges), High; first to go. |

**Bloom specifically:** UnrealBloom at full res on Mali-G57 will eat the
frame. If bloom ships: threshold high (only Beacon, lamp heads, Tesla
Kettle, telegraphs bloom — emissive >1.0 authored for it), strength
0.35–0.55, radius 0.4, internal resolution ≤½, and it is the **first
effect cut** by auto-quality, before rain, before shadows. Honest A/B:
halo sprites (§3) already fake 80% of bloom's mood at 2% of its cost;
bloom's real contribution is Beacon/combat flashes. If Neil's phone can't
hold 30 fps with it at minute 10 (thermal), it doesn't ship — sprites carry
the look alone and nobody mourns.

Grain: in grade pass, fine, animated, alpha ≤0.04 — hides banding in fog
gradients (8-bit targets band badly in blue-hour skies; grain is the cheap
dither). Vignette: gentle, corners only, never darkens HUD (HUD is DOM,
unaffected — keep it that way).

Composer hygiene if used: `UnsignedByteType` targets (not default
HalfFloat), `samples:0` (MSAA on targets = resolve cost), resize targets
with dynamic resolution, dispose on tier drop, tone-map exactly once (§1.1).

---

## 8. Dynamic resolution × lighting/post interaction

Tiers (from `V18_THREEJS_PERF.md`): Low scale 0.7–1.0, no post, no shadow
map, 0 extra point lights; Med 0.85–1.25, frozen 512 shadow, 1 point;
High 1.0–1.5, frozen 1024, 2 points, combined grade + bloom.
First run on unknown Android/Mali = Low/Auto; auto only ever lowers
mid-session; never auto-raise tier in combat; scale steps within tier with
hysteresis (drop after >28 ms sustained 2 s, raise after <14 ms for 5 s).

Lighting-specific rules:
- **Post resolution follows render scale**, never native. Bloom at 0.7
  scale is a different (affordable) effect than bloom at 1.25.
- **Cut order under load:** bloom → grade pass → rain count → halo size →
  shadow map → render scale → LOD/cull. Wait — checklist order puts render
  scale first because it's the biggest lever; reconcile thus: auto-quality
  drops *scale* first for frame-time rescue, but *tier* drops remove bloom/
  post first because they're mood garnish. Never cut: telegraphs, HUD,
  hero rim/blob, Beacon light.
- Soft image at low scale + grain + fog = filmic; soft image + sharp HUD
  (DOM, native res) = readable. That contrast is our friend — the world
  can breathe at 0.85 while text stays crisp.
- Thermal truth: judge at minute 10, not minute 1. reference phone throttles; the
  30 fps floor must hold hot. Lighting rig is fixed-cost (good); post and
  transparencies are the thermal variables (cuttable).

---

## 9. Per-place lighting identity (PLACE_AUTHENTICITY applies to light)

Kit is grammar, place is accent — including light:
- **St Leonards/Hastings:** blue-hour sea light from south, amber practicals,
  wet shingle/prom specular, pier silhouette in fog. Liberation = lamps
  along the front warming eastward.
- **Edinburgh:** haar (pale, directionless, denser fog, sun weaker/higher
  latitude angle), sandstone warm-grey bounce, closes as dark slots with
  one warm window. Liberation = haar thins, castle rock catches light.
- **Wales valleys:** green-grey bounce, slate roofs wet-sheening, chapel
  windows warm. Liberation sound = singing; light = valley walls catching
  sun top-down.
- **North (Whitby/Carlisle/Kendal):** colder hemisphere, red-sandstone/
  limestone bounce, harbour water specular. **London:** sodium + neon
  accents rationed, Thames specular spine, Great Beacon as sun-substitute.
Each zone table carries `lighting {sunColour, sunAngle, fogColour,
fogDensity, hemiSky, hemiGround, practicalColour}` — data, not code.
Screenshot gate applies: hide HUD, can someone name the place *and* say
whether it's freed?

---

## 10. Implementation checklist for v19+

- [ ] ACES + sRGB once; exposure grey 1.15 / freed 1.28; no double-tonemap.
- [ ] Rig fixed at load: 1 dir + 1 hemi + ≤2 point; animate values only.
- [ ] Shadows frozen or baked/blob; no point-light shadows ever.
- [ ] Lamps/windows/Beacon = emissive + halo sprite + pool decal, ≤3 calls.
- [ ] Wet ground: roughness variation + smear decals + puddle cards + AO;
      no planar/SSR/transmission.
- [ ] Rain one Points system, draw-range counts per tier, <30% transparency
      total, mediump, eases as area frees.
- [ ] Liberation float per area drives instance colours + chunk uniforms +
      practicals + fog/sun/exposure (camera area); 4–6 s ripple transition;
      persisted; telegraphs exempt.
- [ ] Post: none Low/Med; High = one combined grade pass, bloom half-res
      threshold-high, first cut; UnsignedByte targets.
- [ ] Dynamic resolution + auto-drop wired; post res follows scale; cut
      order honoured; minute-10 thermal check on Neil's phone.
- [ ] Zone lighting table per place; fog colour = horizon colour; halo
      check on every screenshot.
- [ ] A/B screenshots same spot: grey vs freed, Low vs High, vs v16 painted
      and engine proof. No "AAA" label unless Neil's phone earns it.

**Bottom line:** teal shadows, amber practicals, blue-hour fog, faked glow,
wet smears, rain that eases as colour returns — all cheap, all mood. Bloom
and post are garnish for High and the first to go. The liberation grade is
the signature: per-area, rippling, persisted, readable in greyscale. Get
that right and the game looks expensive on a phone that isn't.
