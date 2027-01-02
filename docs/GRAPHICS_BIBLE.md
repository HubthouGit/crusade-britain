# Crusade Britain — GRAPHICS BIBLE (unified final)

For Neil (boss, final word) and every graphics/build agent. £0 only,
licence-clean, canon untouched, **no game files edited by this document**.
2026-12-30.

This bible is the synthesis of the whole graphics swarm talking to each
other: `GRAPHICS_VERDICT.md`, `GRAPHICS_SWARM_TEXTURES.md`,
`GRAPHICS_SWARM_CHARACTERS.md`, `GRAPHICS_SWARM_LIGHTING.md`,
`GRAPHICS_SWARM_ENVIRONMENT.md`, `GRAPHICS_SWARM_VFX.md`,
`GRAPHICS_SWARM_UI.md`, `PLACE_AUTHENTICITY.md`,
`LOCAL_VOICE_LANDMARKS.md`. Where those documents disagree, **this bible
wins** until Neil rules otherwise. Conflicts resolved are listed in §11 so
nobody re-litigates them in build.

**Neil's directive served:** everybody in the graphics team talks to each
other for the final product; it has to look crisp and like his reference
images — flat/black cap, suit, long coat, rain, gritty cinematic.
References are **style only**: original St Leonards hero, no likeness, no
borrowed identity, no copied imagery/textures.

---

## 0. The look in one breath

**Style 1 world, Style 2 character construction.** Gritty, rain-soaked,
cinematic Britain at blue hour: teal-charcoal shadows, amber practicals,
wet reflective streets, fog, silhouette-first terraces and landmarks —
populated by clean, readable, slightly exaggerated 3D characters in
modern British clothes. Every place recognisably itself (Edinburgh ≠
St Leonards, seaside = actual beach). Every area starts run-down,
broken, decaying and grey; freeing it returns colour to **that area
only**, next area stays grey. UI is part of the same world: rain-soaked
British street signs and official forms defaced by neighbours, liberated
along with the street.

Honest ceiling, stated once and binding: **high-end mobile, cinematic
stylised-real, stable 30fps floor on low-end phone-class (Mali-G57)**.
Not AAA, not photoreal faces, not Diablo Immortal. No agent labels a
build "AAA/hyperrealistic" unless Neil's phone screenshots earn it.

---

## 1. Single palette & grade (one colour script for world, VFX, UI)

The painting is 80% light and grade. There is exactly **one** palette;
UI tokens, VFX colours and world lighting all derive from it.

### 1.1 Core palette

| Role | Grey / occupied | Freed / colour returns | Notes |
|---|---|---|---|
| Sky zenith | `#232e3a` | `#2c4258` | blue-hour slate |
| Sky horizon (sea S/SW) | `#4a4a44` dead amber-grey | `#c98a4b` amber break | the painting's amber wound |
| Fog | `#39434c`, density 0.011 | `#46586a`, density 0.0075 | fog colour = horizon colour, always (halo check) |
| Hemisphere sky / ground | `#5a6b7d`×0.55 / `#2e2a26` | `#7d94ad`×0.75 / `#4a3d30` | cold bounce, warm-dark ground = free split-tone |
| Directional storm-break | `#b8c4cc`×1.6 low SW/sea | `#ffd9a8`×3.0 | warm only when freed / near Beacon |
| Lamp practicals | dead or `#8a97a3` cold flicker | `#ffb45e` sodium-warm | emissive + halo + pool, never real lights |
| Lit windows | rare `#6b7a86` curtained | `#ffc978` warm + silhouettes | atlas variants |
| Beacon flame | `#ff9a3c` always warm | `#ffb45e`, bigger halo | the one warm thing in a grey town |
| Exposure (ACES) | 1.15 | 1.28 | +0.1 breath during liberation |

UI tokens (same script, DOM side): `--ink #0d1216`,
`--panel rgba(13,18,22,.78)`, `--paper #e8e0cc`, `--amber #f0a832`,
`--amber-hot #ffd27a`, `--teal #3d6b6e`, `--grey-form #8a9296`,
`--red-stamp #c33b2e`, `--green-freed #7fb069`, HP `#d9534f`→amber low.

### 1.2 Colour rules (binding on every agent)

1. **Teal in shadows, amber in practicals.** Never tint the whole frame
   teal; never make daylight amber. Split-tone = teal-charcoal shadows,
   warm-neutral highlights.
2. **Amber is sacred:** Beacon / quest / liberation / XP only, in world,
   VFX and UI alike. Never decoration, never shop signs everywhere.
3. **Red is rationed:** postbox, danger telegraphs, HP-low, Mandate
   stamps, Scrapper tape accent. In a teal/amber world red pops for
   free — don't spend it casually.
4. **Semantic VFX colours are the only exceptions**, and they are a
   fixed language, never recoloured per zone: **violet = silence,
   red = damage/slam, gold = liberation, cyan = Boffin gadgets,
   green = Medic heal/freed.** Telegraphs, HP and quest markers are
   exempt from liberation desaturation at every value. Fairness > mood.
5. **Grey is not monochrome.** Occupied saturation = 35–50% of freed
   (material saturation ×0.45 cool-biased). Brick stays brown-grey, sea
   stays slate-green. Total desaturation reads as a broken build.
   (Resolves VFX spec's 0.12 saturation floor — rejected, see §11.)
6. **Liberation reads in luminance + warmth, not hue alone** (colour-
   blind safety): freed = brighter, warmer, lamps on, windows lit,
   banners up, UI stamp word FREED. Greyscale screenshot test applies.
7. **Per-place palette underneath, global grade on top.** Each zone
   samples 5 colours (wall, roof, ground, accent, sky/sea); the
   teal/amber script never changes, so the game feels like one game and
   Edinburgh still looks like Edinburgh (§5).

### 1.3 Grade pipeline (exactly one tone-map, ever)

- Linear authoring; diffuse `SRGBColorSpace`, normal/ORM `NoColorSpace`.
- `renderer.toneMapping = ACESFilmic`, `outputColorSpace = SRGB`.
  Built into materials = **zero extra passes. This is the grade on
  Low/Medium**, with split-tone faked by hemisphere teal/warm, warm sun
  vs cold ambient, fog colour and instance tints (70% of the look, free).
- **High only:** one combined post pass (split-tone + vignette + grain
  ≤0.04 + slight saturation), UnsignedByte target, mediump, half-res if
  possible. If a composer is used, tone-mapping happens in exactly one
  place (OutputPass) — double-ACES milky mush is a build-blocking bug.
- **Bloom: High only, first cut.** Half/quarter-res, threshold high
  (only emissive >1.0: Beacon, lamp heads, Tesla, telegraphs),
  strength 0.35–0.55. Halo sprites fake 80% of bloom at 2% cost; if
  minute-10 thermal fps fails with bloom, bloom doesn't ship.
- **Banned on this GPU:** SSAO (bake AO), SSR/planar reflections (§4
  fakes), DOF/motion blur, volumetric fog, shadow-casting point lights,
  backdrop-filter in UI. FXAA only if MSAA off + scale ≥1.0 + High.

---

## 2. Characters — Neil's looks, one body, readable silhouettes

**One hero body + overlay kits** (not 4–8 models — the scope trap).
One Mixamo rig, one mocap set; classes differ by swapped kit, palette
and silhouette. NPCs/enemies reuse the rig. Gender/skin/hair variants
later = texture/head swaps. Style 2 proportions (slightly large
head/hands, sharp jaw, layered tailoring), Style 1 lighting/weather.
Face detail is wasted at iso distance — spend on coat, cap, hands,
weapon read. No facial rig, no morph targets.

| Class | Look (Neil-approved) | Palette (bible-resolved) | Silhouette cue |
|---|---|---|---|
| **Breakwater** (tank) | Suit, **flat/black cap, long coat**, waistcoat + watch chain, harbour shield + baton | Charcoal/navy suit, amber chain glint; hi-vis orange **only** as a thin shield-edge stripe (see §11) | Widest shoulders, coat flare, shield block |
| **Street Medic** (healer) | Modern paramedic/street-medic kit, defib paddles + cable, medic bag, head torch | Dark green/black, **muted** hi-vis stripe (desaturated to grade), green-freed accent | Bright vest block, bag bump |
| **Scrapper** (melee) | **Jeans, t-shirt**, taped fists, cricket bat | Faded denim, off-white tee, red tape accent | Bare forearms, bat diagonal |
| **Boffin** (gadget DPS) | Goggles on forehead, tool belt, coil backpack, Arc Rivet Gun | Brown leather, brass, teal glass; cyan = gadget energy only | Backpack hump, goggle band |

- Coat = skinned lower panels weighted to thigh/shin + procedural sway
  (global `uWind` uniform, shared with rain/banners/embers). No cloth sim.
- Pipeline £0: Mixamo body + clips (FBX, in-place, root stripped,
  bone names never renamed) → Blender re-dress/overlays (original
  geometry) → glTF `SkinnedMesh` + `AnimationMixer`, cross-fades
  0.15–0.25s, weapon hand-sockets. Licence: Mixamo royalty-free incl.
  paid release, ship inside finished game only, no raw redistribution,
  re-check Adobe FAQ pre-release; Blender output commercial-safe;
  Quaternius CC0 fallback. **Mixamo needs Neil's own free Adobe ID** —
  exact clip list is prepared (22 hero + 10 enemy/NPC, ≤2MB) so download
  is one short session. Timings trimmed to mechanics (melee
  0.32–0.38s, silence cast 0.9s rooted telegraph pose).
- Budgets: hero 8–12k tris incl. kit (aim 9k), NPC 4–6k, crowd 2–3k,
  ≤60 bones (prune fingers/toes), 1 material + one 1024² atlas,
  emissive via map channel/vertex colour (no extra draw call).
  **Alive animated cap: 10 typical, 14 hard** (see ledger §9 — the cap
  is a graphics budget, not just a summon rule). Off-screen animators
  paused, distant at half rate.
- Hero readability: fresnel rim in-shader (no extra mesh/call), Beacon-
  warm point light near hero, blob shadow darker than enemies'.
  Screenshot gate: name each class by silhouette alone at 740×360.

---

## 3. Lighting rig (fixed at load, animate values only)

Adding/removing a light recompiles every material — rig is fixed at
load; same for map presence. Physical light units (r155+): point lights
need candela-scale intensity, `decay=2`, `distance` cutoff.

| Light | Count | Role | Shadows |
|---|---|---|---|
| Directional storm-break (low SW/sea) | 1 | key, long shadows, wet specular | frozen 512 Med / 1024 High; **none on Low** |
| Hemisphere teal/warm | 1 | bounce + split-tone cheat | — |
| Point: Beacon flame | 1 | warm hero practical, flicker synced to flame shader | never |
| Point: nearest lamp/quest | 0 Low/Med, 1 High | local warmth, doubles as hero readability | never |
| Lamps/windows/signs | faked | emissive + halo sprite + pool decal, ≤3 calls total | — |

- Shadows: street is static — render shadow map **once**, freeze
  (`autoUpdate=false`), reuse. Casters = house instances/merged chunks;
  receivers = ground/road/walls only. PCF (not Soft/VSM),
  `normalBias≈0.03`. Characters = blob shadows (1 merged mesh).
  Low tier: baked vertex AO + blobs only — at iso distance in fog the
  difference is smaller than pride suggests. (Resolves verdict vs
  lighting spec: frozen-or-none is the rule, §11.)
- Lamp grammar (every practical): emissive head (liberation-animated,
  one flickering broken lamp per grey street, steadies when freed) +
  additive halo sprite 1.2–1.8m alpha 0.25–0.4 (grows/dims in fog) +
  elongated ground pool/smear decal. Windows same grammar: emissive
  atlas variants flipping warm house-by-house, staggered by distance
  from Beacon during liberation.
- Env map: tiny PMREM 64–128px gradient sky, `envMapIntensity`
  0.25–0.5, set once at load, **Low drops it**. A/B on device.

---

## 4. Wet streets, rain, fog (the painting's mood, faked cheap)

- **Wet ground:** roughness variation (puddles 0.25–0.45, dry 0.7) in
  ground atlas ORM + directional specular streaks + lamp smear decals
  (2.5:1 stretch, the single most convincing wet cue) + puddle specular
  cards (sky colour, grazing-bright) + contact AO/blobs. No planar
  reflections, no render targets. Streets dry slightly as colour
  returns (roughness 0.4→0.55, smear alpha down) — one uniform lerp.
- **Rain:** 1 draw call, instanced streaks in camera cylinder, shader-
  recycled, wind slant from `uWind`, alpha 0.18–0.3, mediump.
  Counts (bible-resolved, §11): **Low 400 / Med 800 / High 1,200** via
  draw-range on one buffer. Splash ring decals Med 20/s, High 40/s,
  Low off. Grey areas rain harder/colder; freed eases ×0.55 warmer —
  never fully stops in Act I. Rain renders below telegraphs, always.
- **Fog:** `FogExp2` in materials (nearly free), never a fullscreen
  quad, never volumetric. Fog = cull distance (camera far ≈140,
  chunks beyond invisible). Haar vs Mandate fog is told by density/
  colour lerp + grade, not a second system.
- **Transparency budget:** rain + halos + pools + particles + fog
  sprites together **<30% screen coverage** (Mali is fill-rate limited).
  VFX worst-case estimate ~19% leaves headroom; rain count is the first
  transparency cut, lamp glow the last.

---

## 5. Environment & place identity (kit is grammar, place is accent)

One shared **British street kit** + per-place **identity layer** + per-
area **liberation state**. Build kit once, instance ruthlessly, spend
saved budget on identity. Neil's test: HUD-hidden screenshot, someone
who knows the place names it — or it isn't done.

### 5.1 Kit & anti-clone rules

- Modular houses: 2/3/4-storey stucco seafront, semi pair; pitched
  tile/slate, mansard, flat parapet; chimneys with pots; square/canted/
  full-height bays with mini roofs; **gabled porch** (Neil's refs
  signature); panelled/glazed/boarded doors; sash/casement/shopfront/
  boarded/broken/lit windows; hedge / low brick wall + gate pillars /
  railings / paved drive; sporadic dishes, aerials, alarm boxes,
  hanging baskets (freed only). Width jitter ±10%, ridge jitter.
- **Anti-clone lottery (sporadic, not uniform — Neil's taste):**
  per-instance tint hue ±6% / value ±8%, roughness jitter, window-state
  lottery, roof colour in runs of 1–3, bay/porch/dish/hedge weighted
  lottery seeded per street, damage decal density by liberation.
  No two neighbours match. Seafront stucco rows stay grand and even —
  that's their identity.
- Props instanced/merged: Victorian + curved lamps, postbox, phone box
  (generic), bus shelter, street-name plates, wheelie bins, bags
  (grey piles, gone when freed), 3–4 generic cars (cover-solid),
  stalls, benches, bollards, hedges, trees, scaffolding/skip/cones,
  beach huts/groynes/boats. Placement protects fair-fight space:
  silence rings need ≥6m clear readable ground; arena centres clear.
  Houses/hedges/walls/cars/stalls solid; bins/bags/litter walk-through.
- Ground: wet asphalt, paving, kerbs, faded road paint, cobbles/setts
  where true, towpath, lawn, shingle. **Telegraph readability tested on
  every local ground material at liberation 0 / 0.5 / 1.**

### 5.2 Textures (two atlases, bound-texture ledger §9)

- **ATLAS_A architecture + ATLAS_B ground**, each 2048² High / 1024²
  Low, 3 maps each (albedo sRGB, normal OpenGL, ORM packed) = 6 bound.
  One brick, one render, one roof, one asphalt, one paving per zone;
  variation by instance tint, never extra bound textures. Place swaps
  (Edinburgh sandstone, Welsh slate) replace atlas cells, same budget.
  (Resolves environment spec's "one atlas ≤1024²" — superseded, §11.)
- CC0 picks named in textures spec (Poly Haven `red_brick_03`,
  `beige_wall_001`, `clay_roof_tiles_02`, `asphalt_02`,
  `concrete_pavement`, `sandstone_blocks_05`; ambientCG `Bricks059`,
  `RoofingTiles013A`, `Asphalt010`, `PavingStones055` — verify at
  download, log + licence screenshot regardless).
- Ship KTX2 Basis (ETC1S albedo, UASTC normal/ORM — ETC1S wrecks
  normals), self-hosted transcoder; fallback WebP 1024² if inlining
  bloats single file. ≤64MB GPU textures, file add ≤2–3MB. World-scale
  UVs (brick tile 2–3m) — mismatched texel density is what looks fake.
  8px gutters + edge extrusion, mipmaps, anisotropy ≤4.
- **Procedural fallback is permanent:** seeded canvas atlas (brick
  courses/jitter, stucco noise/cracks, roof rows, asphalt speckle +
  puddle roughness, paving, hedge) with Sobel normals, <100ms, identical
  UVs so CC0 cells swap with zero code change. Ship procedural first,
  A/B vs CC0, Neil's phone decides. Honest ceiling: clean/stylised vs
  scan irregularity.

### 5.3 Place identity (binding per zone)

Real geography compressed ~3:1, junction order + compass true, from
OpenStreetMap facts (ODbL, credit in pause/footer — not permanent HUD)
+ general knowledge. **No Google imagery/tiles/tracing, no logos,**
generic unbranded shops, real street-name plates + direction signs.
Identity levers that must change: materials, roofline, scale, street
plan, terrain, water, landmarks, palette, signage, props/life, weather,
liberation dressing. Identity brief approved **before** build.

| Lever | St Leonards | Edinburgh | Wales valley | N. mill town | London |
|---|---|---|---|---|---|
| Walls | stucco cream + red brick | honey-grey sandstone | stone + render | dark red brick | stock brick + Portland stone |
| Roof | tile/slate, mansard | slate, crow-stepped | slate, steep | slate, shallow | slate, parapets |
| Scale | 2–4 storey | 4–6 tenements | 2-storey hillside | 2 + mill mass | 3–6, taller |
| Plan/terrain | parade + square, slope to sea | ridge + closes, steep | hillside terraces, valley walls | grid + alleys, moor horizon | squares, flat, Thames spine |
| Water | shingle beach, groynes | haar, no centre beach | river/bay | canal + locks | Thames + bridges |
| Palette | cream/teal/amber | grey-gold, haar white | green-grey, slate blue | brick red, moor purple-grey | stone cream, bus-red accents |
| Weather/light | coastal rain, sea light S | haar, pale directionless | green-grey bounce, chapel warm | cold hemi, stone bounce | sodium rationed, river mist |
| Liberation tell | pier/prom lights, huts repainted | castle floodlit, closes relit | chapel singing, greens return | mill windows lit, canal boats | district-by-district colour |

Zone lighting is data: `lighting {sunColour, sunAngle, fogColour,
fogDensity, hemiSky, hemiGround, practicalColour}` per zone table.

### 5.4 Beach rule (seaside = beach, visible, true direction)

St Leonards cross-section N→S, order-true: Grand Parade stucco →
promenade + Bottle Alley arches → beach steps/ramps (walkable to
shingle edge, soft boundary) → **shingle band** (pebble speckle, dark
wet waterline sheen, seaweed/driftwood; grey adds litter/broken
deckchair) → **timber groynes** every ~25–35m compressed, algae stain,
foam edge → sea shader plane (teal, foam lines, sky-break specular,
fog horizon; no planar reflection) → Pier silhouette east (dead lights
grey, warm string lights freed). **Beach huts:** muted/boarded grey →
repainted bright on liberation — cheapest, most joyful colour-return
moment; one instanced hut, instance colour by liberation.
Other coasts differ: Hastings net shops/boats, Pevensey marsh + castle,
Dungeness shingle desert + lighthouses, Whitby abbey harbour, Oban
harbour + McCaig's Tower, Swansea bay + slate hills, Seven Sisters
chalk. **Shingle where shingle is true — never generic sand.**

### 5.5 Landmarks (silhouette first, detail second)

One hero silhouette + 2–3 supporting per zone, merged low-poly
(hero ≤3–5k tris, supporting ≤1.5k), true compass bearings, grey/freed
light states driven by liberation. Detail lives in emissive
windows/lights, not geometry. Full 12-zone table in environment spec
§5 is adopted (Pier, West Hill castle, Rye tower, Pevensey walls,
Dungeness lighthouses, Seven Sisters, market cross/canal, chapel,
mill chimney/Whitby abbey, Edinburgh Castle rock, McCaig's Tower,
Great Beacon + bridges). If a zone can't hit the draw ledger, cut prop
types before identity landmarks — never the reverse.

---

## 6. Liberation grey→colour (the signature system, one timeline)

Per-area `lib` 0..1 (grey → contested → freed), architecture state
machine owns it, persisted in validated save; graphics/UI/VFX/voice
consume it. **Per-area, not global:** freed street in colour, next
street grey, same frame. Mechanism = per-instance colours (houses/
props, CPU lerp during transition only) + per-chunk `uLiberation`
uniform (ground/walls) + emissive/decal alphas. Global channels (fog,
sun, exposure) follow hero/camera area, lerped across boundaries.
Post-pass area-mask saturation is rejected (second pass doing worse
what instance colour does free).

What `lib` drives: saturation ×0.45→1.0 cool→warm, fog, sun, hemi,
exposure, lamp/window warmth, rain ease, ground drying, doors/huts
repaint, debris→bunting/planters, banners swap, vegetation green,
repairs (scaffolding down, damage decals fade), Beacon flame height/
colour (low blue-grey pilot → tall gold), embers (grey ash falling →
gold rising — same system, one uniform), UI theme grey-form →
hand-painted warm, liberation sound (bell/gulls, chapel singing, mill
whistle, market noise — heard before explained).

**One choreographed timeline (resolves 2.5s vs 4–6s conflict, §11):**
1. Final enemy/official falls → 0.6s slow beat, HUD fades to 40%
   (input never locked, joystick/buttons live).
2. `lib` animates 0→1 over **4–6s ease-out**, rippling by distance
   from Beacon/hero (delay = distance × 0.15s): gold wave-front ring
   decal + ≤120 motes along circumference, lamps warm in sequence,
   windows flip house-by-house, banners unfurl, birds scatter from
   rooftops (12 alpha sprites), rain eases 3s, fog warms.
   Wave radius **clamps at area boundary** — front visibly stops at
   the grey street. That hard edge is the progression promise.
3. Banner at ~1.5s in: `NORMAN ROAD — FREED`, green FREED stamp slam
   −6°, amber rules expand, local-voice subline (*"Colour's back on
   Norman Road, love."*), tracker updates to next grey area. Holds
   2.5s, fades, tap-skippable. Reduced-motion: fade only.
4. Contested creep: objectives complete → chunk warms 0.3–0.7 before
   full clear. Freed persists on reload, no wave replay. New zones
   start at 0. Reverse (area falls) is free in this system; decide later.
5. Capture grey/freed screenshot pair, same camera, every zone (QA gate).

---

## 7. VFX & juice (one system, fairness first)

Architecture: **one additive particle pool + one alpha pool** (2,048
cap, Low 1,024; GPU-simulated, ring buffer, CPU writes spawns only) +
**one ribbon pool** (256 segments, lightning/tracers) + **one ground
decal pool** (128, telegraphs/scorch/pools/liberation ring) + rain 1 +
Beacon flame 1 = **≤6 VFX draw calls combat, ≤3 ambient**, zero
per-frame allocation, zero extra render targets Low/Med. One procedural
256² VFX atlas (generated at load, £0, no licence question) shared by
pools/ribbons; halo sprites share it too. No soft particles (depth
texture pass banned); small fast-fading sprites fake it.

- **Beacon Flame** (spend here): cross-plane shader flame (fbm scroll,
  white→amber→orange ramp), 24–40 embers/s, glow sprite pulse, pool
  decal, one real point light flicker-synced. <2% screen.
- **Boffin:** Arc Rivet (glint + 4 sparks + 60ms cyan tracer + recoil +
  coil flash; whiff = **no VFX**, visual honesty), Tesla Kettle
  (charge arcs + honest r5.5 ring + 10–14 discharge ribbons + trauma
  0.25 + grade brightness lift +3%/80ms instead of bloom), Thermite
  Jam Jars (lob, shatter, burn zone flame/smoke/steam-at-edges, no
  dynamic light), Peer Review (converging charge, white-gold beam,
  hit-stop 45ms). Cooldown-ready coil spark tell.
- **Medic:** defib contact sparks (tight, no confetti), Patch Up calm
  green plus-motes, Barrier fresnel dome (one face set only, overdraw
  capped), Defib Overcharge interrupt — **silence ring shatters** +
  "INTERRUPTED" floater. Counterplay must be visible.
- **Breakwater/Scrapper:** shield swoosh ribbon, NOT TONIGHT ring +
  paper scraps, dust sweep; dash afterimage ghosts (proxy mesh, no
  skinned clone), punch impact rings, Read Him glint.
- **Silence telegraph (never cut, exempt from quality scaling):**
  0.9s violet ring r2.0 honest radius, fills/shrinks to show timing,
  dashed pattern + icon (not colour alone), caster rooted raised-arm,
  paper scraps orbiting, "SILENCE — MOVE!", pulse ≤2Hz last 300ms.
  Hit = violet dome flash, 🔇 HUD countdown, skills 2–3 grey+lock,
  **attack + skill 1 stay lit — HUD is the tutorial**, no red, no
  damage flash (visually "not damage"). Dodged = ring collapses +
  "SILENCE DODGED" + gold glint. Cleansed = scraps burst + green motes.
  Same decal language: slam red r3.4/0.85s, summons paper vortex.
  Telegraphs render above rain/fog, run on **real time** even in
  hit-stop. Low FX kills rain/splashes/smoke, keeps telegraphs/
  tracers/liberation wave.
- **Juice:** hit-stop 30–50ms heavy hits only, trauma shake (trauma²,
  max ~0.12m, reduce-shake setting), enemy white flash 60ms, hero red
  vignette via grade uniform, squash/stretch, anticipation→action→
  settle 80–150/1-frame/200ms. Spawn counts declared in data table;
  QA sums worst case (Tesla + Thermite + silence + rain + liberation).
  Warm-up: compile shaders + spawn one of each off-screen behind
  launch gate. No full-screen white flash >2/s; reduce-flash toggle.

---

## 8. UI / HUD / menus (street-sign system, liberated interface)

Direction: rain-soaked British street signs, bus-stop enamel, railway
boards, official forms defaced by neighbours. Not a fantasy frame.
Grey area = desaturated, stamped, form-like UI; freed = same UI warm,
hand-painted. **The interface itself gets liberated** (root theme class
driven by current area `lib`).

- **Type (£0 system stack, no downloads):** display Georgia/Times
  serif bold uppercase letterspaced (seafront signage/war memorial —
  cheapest British-cinematic signal); body system sans ≥600; tabular
  numbers. Min sizes at 360px height: body 12, HUD 11, tracker 12–13,
  dialogue 15–16, titles 28+. Cut words, never shrink type. British
  spelling. Satire in copy, never in readability.
- **Materials:** ink panels, 1px paper border, 6px radius, shared
  grain ≤4KB opacity ≤.06, rotated CSS stamps (VOID/FREED/FORM 27B),
  drawn SVG icons (emoji only where established: 🔇 silence, 🔔
  interact — resolved exception, §11). Enamel buttons, press visible
  in one frame. No gold bevels, no glassmorphism/backdrop-filter.
- **Menu:** live grey raining street behind title, slow Grand Parade
  drift, Beacon only warm light. `CRUSADE BRITAIN` serif + amber rule
  + zone subtitle + crooked red VOID stamp. Enamel items:
  Continue (save summary) / **New Volunteer** (not Hero) / Classes /
  Settings. Footer: credits, OSM attribution, version, £0 line.
  Portrait gate in Dot's voice: *"Turn your phone sideways, love."*
- **Class select:** 4 cards (~168px at 740px, test 2×2), portrait top
  55% Style 2 proportions / Style 1 light, serif name, role tag,
  one-line fantasy, stat pips (dots, not numbers), main weapon +
  ability named, **skills 2–3 shown greyed/lockable from minute one**
  (teaches silence rule). Selected = amber border, lift, warm;
  others desaturate 70%. Portraits: **static art default** (4× WebP
  ≤120KB, total menu art ≤600KB, licence-checked before paid release);
  live 3D plinth only if perf proves it (resolved, §11).
- **HUD layout contract 740×360** (915×412 second; thumb zones sacred,
  v18 positions kept): top-left location sign + GREY/FREED chip, HP/
  Charge/XP bars (150px, ghost-drain flash, numeric tabular), buff/
  silence chips; top-centre quest tracker (max 300px, amber edge,
  **replaces** v18 objective pill — never both); top-right compact
  FPS `30fps · 33ms` tap-expand, FX/fullscreen ≥40px; joystick BL,
  attack BR big, skills arc, potion left of skills; interact pill
  bottom-centre (`🔔 Ring Dot's Bell`); floaters paper/amber, crits
  stamp-red outline; toast/floater safe zone excludes centre-bottom
  third (never cover dodge ring). OSM credit in pause footer.
- **Quest tracker/markers:** name serif + objective + ◆ distance
  tabular, form-checkbox progress ticks, one tracked quest, `+2 more`
  → journal (forms folder, pauses combat). Marker amber ◆ bob +
  edge arrow; grey = optional, red = boss. Accept/done stamp toasts
  naming reward/helper. Proving chain Dot's Bell → Form 27B → The Queue.
- **Dialogue:** bottom ink panel, speaker serif amber (locals) /
  grey-form (officials — placeless voice made visual), 48px portrait
  chip, 15–16px max 2 lines, tap-complete/advance, choices enamel
  ≥44px, form-choice gags where tone fits, serious beats plain (no
  stamps/jokes). Dialogue pauses combat/telegraph timers.
- **Accessibility (non-negotiable):** paper-on-ink ≥7:1, amber text
  ≥4.5:1, never colour-only meaning, targets ≥44px, text scale
  100/115/130% tested at 740×360 (tracker grows, thumbs unchanged),
  reduced motion (no slam/bob/typewriter/shake; colour change stays),
  flashing ≤2Hz, safe-area insets, Low FX sheds decoration before
  information. DOM HUD, transform/opacity only, update-on-change text,
  distance via transform throttled. **UI never costs the 30fps floor.**

### Voice in the visuals (LOCAL_VOICE_LANDMARKS, binding)

A place is not liberated until it sounds like itself. Grey areas speak
in forms; freed areas speak in neighbours. Dialect in word choice/
rhythm/address, never phonetic soup; 1–2 local words/line; locals are
heroes, accent never the joke; officials placeless (`region: null`),
mayors perform, zombies whisper fragments, queue polite, Mandator
reassures never shouts, survivors dry-warm hometown flavour, hero plain
Sussex. Taunts tiered by faction + telegraph id; serious beats plain
(dialect/taunts OFF). Zone/NPC voice tables as specified there;
survivors keep home voice wherever they settle. Graphics consequence:
speaker-name colour, stamp vs hand-painted UI, liberation subline and
sound are one beat — design them together, per place.

---

## 9. Performance ledger — TOTAL (the swarm maths, reconciled)

Budgets are law: **30fps floor (33.3ms) at minute 10 thermal, 60
stretch; ≤60 draw calls; ≤150k visible tris; ≤8 bound textures;
transparency <30%; dynamic resolution 0.7–1.25×** (High tier scale to
1.5 only with post following scale). First run unknown Android/Mali =
Low/Auto; auto only lowers mid-session, never raises tier in combat;
scale hysteresis (drop >28ms sustained 2s, raise <14ms 5s). Frame time
is the metric, not headline fps. FPS/frame-time counter in proof builds.

### 9.1 Draw-call ledger (worst-case combat frame, Zone 1)

Swarm specs summed naively exceed the cap (env ~46 + VFX 6 + characters
up to 15 = 67). **Resolved ledger below is the contract** — env trims
by merging signage/decals into chunks, character alive cap binds:

| System | Calls | How |
|---|---|---|
| Houses/roofs/chimneys/windows/doors (merged/instanced per chunk) | 14 | atlas material, chunk culling |
| Ground/roads/beach/sea/groynes | 6 | merged chunks + sea shader |
| Props (lamps/bins/cars/hedges/walls/stalls/huts) | 10 | 1 instanced draw per type |
| Landmarks + signage | 4 | merged silhouettes, signs in chunk |
| Decals/pools (static) | 2 | merged; dynamic decals in VFX pool |
| Rain + halos + glow | 3 | §4/§7 systems |
| **Environment subtotal** | **39** | (env spec's 46 trimmed by merges) |
| Hero | 2 | body+kit 1 material, weapon/blob |
| Enemies/NPCs alive | ≤10 typical | 1 each; hard cap 14 = summon cap |
| VFX (particles×2, ribbons, decals, flame; rain counted above) | 5 | §7 pools |
| Shadow pass (frozen, amortised) | 0/frame | rendered once |
| Post (High grade/bloom) | 1–3 | High only, first cut |
| **TOTAL typical combat** | **≤56** | headroom inside ≤60 |
| **TOTAL hard worst (14 alive + High post)** | **≤60** | post sheds first, then rain |

If a zone can't hit the ledger: cut prop types → rain count → post →
shadow map → render scale → LOD/cull closer. **Never cut:** input, HUD,
telegraph readability, landmark silhouette, beach in seaside zones,
hero rim/blob, Beacon light.

### 9.2 Triangle ledger

Env 70–100k + hero ~9k + enemies 10×~4k=40k (crowd 2–3k) + VFX <4k +
landmarks in env = **~125–150k worst case**. 14-alive hard cap requires
crowd LOD (2–3k) for non-elite enemies or env at low end — QA proves
worst frame, not average. Far houses box+roof+chimney LOD; fog = cull.

### 9.3 Texture / memory ledger

Bound in 3D scene: ATLAS_A 3 + ATLAS_B 3 + character atlas 1 + VFX
atlas 1 = **8 exactly**. Env-map PMREM replaces VFX atlas bind slot on
Low (VFX atlas still bound; env dropped — count holds). UI portraits/
grain are DOM/CSS, not scene binds (≤600KB menu art). GPU textures
≤64MB; character GPU ≤8MB; animation set ≤2MB; file add textures
≤2–3MB. Normal maps only where they read (brick, roof, wet road).

### 9.4 Quality tiers

| | Low (reference phone) | Medium | High |
|---|---|---|---|
| Render scale | 0.7–1.0 | 0.85–1.25 | 1.0–1.5 |
| Atlases | 1024² | 2048/1024 mix | 2048² |
| Shadow | none (baked/blob) | frozen 512 | frozen 1024 |
| Point lights | Beacon only | Beacon only | + nearest lamp |
| Post | none | none | grade pass + bloom |
| Rain / splashes | 400 / off | 800 / 20s | 1,200 / 40s |
| Particles cap | 1,024 | 1,536 | 2,048 |
| Env map | off | on | on |
| Telegraphs | **full** | **full** | **full** |

Cut order under load: scale first for frame rescue; tier drop removes
bloom/post first (garnish). Soft world + crisp DOM HUD is a feature.
No per-frame allocation in env/VFX/UI updates; pool everything;
`mediump` on rain/glow/grade/VFX shaders only.

---

## 10. Implementation order (sequential, each step screenshot-gated)

1. **Grade + palette lock** — ACES, exposure, fog, hemisphere/sun,
   UI tokens. Judge every screenshot against Neil's refs (§12).
2. **Hero silhouette** — cap/coat/kit overlays, rim/blob, class
   silhouette gate at 740×360. (Mixamo download session with Neil.)
3. **Procedural atlas + street kit** — anti-clone lottery, signage,
   props with fair-fight clearings; CC0 swap behind same UVs + A/B.
4. **Wet street + lamps** — roughness, smears, pools, halo grammar.
5. **Liberation system** — `lib` float, instance/chunk lerps, wave
   timeline §6, UI theme + banner, grey/freed pair capture.
6. **VFX pools + telegraphs** — fairness first (silence/slam), then
   ribbons/tracers, Beacon flame, class juice.
7. **Rain/fog/wind** — one `uWind`, counts per tier, transparency audit.
8. **UI/HUD/menus** — layout contract, tracker, dialogue, class cards,
   accessibility pass. (Can parallel-track with 3–7; DOM ≠ scene.)
9. **Place identity per zone** — brief → layout → landmarks → beach/
   water → signage → voice/liberation dressing → screenshot test.
10. **Perf/thermal QA** — ledger audit, worst-case frame, minute-10
    heat check on Neil's phone, Low vs High A/B, honest label.

Parallel swarm ownership (no file conflicts): textures/atlas, characters,
lighting/grade, environment/place, VFX, UI — each owns its spec area;
this bible owns the interfaces (palette, budgets, `lib`, colour
language, ledger). Idle agents help busy ones (Neil's rule).

---

## 11. Conflicts resolved (swarm disagreements, bible rulings)

1. **Draw calls summed >60** (env 46 + VFX 6 + chars 15). → Ledger §9.1:
   env merged to 39, alive cap 10 typical/14 hard, post sheds first.
   ≤60 is a worst-frame contract, not an average.
2. **Triangles summed >150k** at max alive. → Crowd LOD 2–3k mandatory
   beyond 10 alive; QA proves worst frame §9.2.
3. **Atlas count/size:** env "one atlas ≤1024²" vs textures "two
   atlases 2048²×3 maps". → Two atlases, tiered sizes, 6 binds;
   character + VFX = 8 total §9.3. Env-map dropped on Low to hold count.
4. **Grey saturation:** VFX wave floor 0.12 vs lighting 35–50%. →
   ×0.45 material saturation; wave mask interpolates 0.45→1.0. Grey
   must read as place, not monochrome.
5. **Liberation duration:** VFX 2.5s wave vs env/lighting 4–6s vs UI
   banner hold 2.5s. → One timeline §6: 4–6s ripple, banner in at
   ~1.5s, holds 2.5s. All three were describing different beats.
6. **Rain counts:** lighting 400/900/1600 vs VFX 400/800/1200. →
   400/800/1,200 (transparency budget wins). Splashes Med+High.
7. **Post/grade:** verdict "one combined pass" vs lighting "High only".
   → High only; Low/Med grade is ACES + light-colour cheat. Bloom
   High-only first cut; Tesla brightness lift is the Low/Med substitute.
8. **Shadows:** verdict 512/1024 vs characters blob+optional vs lighting
   frozen/none. → Frozen-or-none §3; Low = baked AO + blobs.
9. **Point lights:** verdict Beacon+nearest vs lighting High-only second.
   → Beacon always; nearest-lamp High only (hero rim covers Low/Med).
10. **Breakwater accent:** characters hi-vis orange vs UI charcoal/amber.
    → Charcoal suit is the look (Neil's refs); orange only as thin
    shield-edge stripe for tank readability. Medic hi-vis muted, not
    full yellow — grade wins, vest block still reads.
11. **Amber/red rationing vs VFX semantic colours.** → Amber sacred +
    red rationed, with fixed VFX language (violet/red/gold/cyan/green)
    as sole exceptions §1.2. Boffin cyan is gadget energy only, never
    UI decoration; Medic green = heal/freed, HP never green.
12. **Class portraits static vs live 3D.** → Static WebP default
    (perf + licence-safe); live plinth only if proven on device.
13. **Icons drawn vs emoji.** → Drawn SVG default; 🔇/🔔 established
    exceptions only, with text redundancy (never emoji-only meaning).
14. **OSM credit placement:** env/place docs vs UI HUD rent. → Pause/
    settings/footer + menu footer; attribution always present, never
    permanent HUD. Licence log per zone regardless.
15. **Exposure/fog values** differed in drafts. → §1.1 table is canonical
    starting point; tune on Neil's phone, not headless, then update bible.

---

## 12. Screenshot gates vs Neil's references (crisp = passes these)

References: Style 1 painted gritty (flat cap, long coat, rain, amber
sky) = world/mood target; Style 2 stylised render (sharp suit,
exaggerated features) = character construction target. Style only,
original man. Every build claiming graphics progress passes:

1. **Palette gate:** screenshot beside Style 1 — teal-charcoal shadows,
   amber practicals/sky break, wet ground, silhouette-first figure.
   If it reads sepia, teal-filtered, or daylight-cheerful: redo grade.
2. **Silhouette gate:** hero + each class named by black-shape at
   740×360 (cap/coat, vest/bag, bat/bare arms, backpack/goggles).
3. **Place gate:** HUD-hidden shot nameable as that place (St Leonards
   beach/prom/pier; Edinburgh stone/closes/castle). Seaside shot reads
   "beach" before "road".
4. **Liberation pair:** grey/freed same camera; freed brighter/warmer
   in greyscale too; next street still grey in frame.
5. **Fairness gate:** silence/slam rings readable at lib 0/0.5/1 on
   local ground; attack+skill1 lit while silenced.
6. **UI gate:** hide 3D world — UI alone says gritty British seaside
   town, paperwork enemy, colour earned. Any-fantasy-game = redo.
7. **Voice gate:** cover names — tell where a line is from and who is
   power; serious beats plain; first freed line unmistakably local.
8. **Perf gate:** ledger inside §9, minute-10 thermal 30fps floor on
   Neil's phone, Low/High A/B, vs v16 painted + engine proof.
9. **Honesty gate:** no "AAA/hyperrealistic" label unless Neil's phone
   screenshots earn it. Label: "mocap-animated, cinematic grade,
   high-end mobile" until then.

**Bottom line:** one palette, one grade, one ledger, one liberation
timeline, four readable modern British classes under a flat cap and
long coat, real streets that look like themselves, beach where beach
is true, colour earned area by area, UI liberated with the street —
£0, licence-clean, crisp on Neil's phone, and every agent building to
the same bible instead of six private ones.
