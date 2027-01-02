# Crusade Britain — Graphics Swarm VFX / Particles / Animation Juice

**Helper 5 deliverable. £0 only. No game files edited.**
Target: Neil's Samsung Galaxy reference phone class (Mali-G57 MC2), Three.js, landscape,
stable 30fps floor / 60 stretch. Budgets inherited from `PERF_CHECKLIST.md`:
≤60 draw calls total, ≤150k visible tris, 1 directional + ≤2 point lights,
transparent overdraw < ~30% of screen, dynamic resolution 0.7–1.25×.

The whole VFX system below is designed to cost **≤6 draw calls in combat,
≤3 ambient**, with zero per-frame allocation and zero extra render targets
on Low/Medium. Juice comes from timing, colour and silhouette — not from
particle count. That is how it reads "high-end" on a phone.

---

## 1. Architecture: one particle system, one atlas, pooled everything

### 1.1 Single GPU particle pool (the key decision)

Do **not** create a `THREE.Points` per effect. One shared pool:

- **One `THREE.Points`**, capacity **2,048 particles** (Low: 1,024 active cap),
  one draw call for *every* spark, ember, splash, heal mote and debris chip
  in the game.
- Attributes (preallocated `Float32Array`, `DynamicDrawUsage`, update only
  the dirty range): `position(3)`, `aVel(3)`, `aBirth(1)`, `aLife(1)`,
  `aSize(1)`, `aColor(4 RGBA)`, `aCell(1)` (atlas cell index), `aGrav(1)`,
  `aDrag(1)`.
- **Simulation on GPU**: vertex shader computes
  `pos = origin + vel*t + 0.5*grav*t²`, applies drag approximation,
  fades/scales by `t/life` with per-cell easing. CPU only writes spawn
  records into a ring buffer — no per-frame particle loop in JS, no GC.
- Dead particles: `aLife=0` → vertex shader collapses to a point behind
  camera / size 0. Ring-buffer overwrite oldest — effects degrade by
  losing their oldest sparks, never by hitching.
- Fragment: sample **one 256×256 VFX atlas** (see §1.3), `mediump`,
  additive blending for energy/fire, and a **second pool with normal
  blending** for smoke/dust/debris (2 draw calls total for all particles).
  Two pools max. Never a third.
- Soft particles: **skip** (needs depth texture = extra pass on Mali).
  Fake softness with radial-gradient sprites and small sizes; ground
  intersection pop is hidden by keeping sprites small and fast-fading
  near the ground plane.

### 1.2 Ribbons / arcs / beams: one instanced quad strip pool

Lightning (Tesla Kettle, defib, Arc Rivet tracer) is **not** particles:

- One `InstancedBufferGeometry` quad pool, capacity **256 segments**,
  1 draw call. Each segment: start, end, width, colour, birth, life,
  jitter seed. Vertex shader billboards the quad around the segment axis
  and adds time-based perpendicular jitter (hash of seed + floor(time*24))
  so arcs crackle at 24Hz without CPU updates.
- A lightning bolt = 6–10 segments of midpoint-displaced polyline,
  regenerated every 40–60ms while active (cheap: ≤10 writes).
- Tracer = 1 segment, 60ms life, additive, width tapering via UV.

### 1.3 VFX atlas (procedural, £0, generated at load)

Generate on a 256×256 canvas at boot (no download, no licence question),
4×4 cells of 64px: soft disc, hard spark streak, ember, smoke puff,
ring segment, droplet, splash crown, cross/plus (heal), shard,
flame teardrop, star glint, fog blob, paper scrap, heart-ish blob
(use sparingly), shockwave ring, blank. White shapes, tinted per-particle
by `aColor`. One texture bind shared by both pools + ribbons.

### 1.4 Ground decals: one instanced quad pool

Telegraph rings, scorch marks, light pools, liberation ring, puddle
splash rings: one instanced quad pool (capacity 128), 1 draw call,
polygon-offset instead of depth-write, shader draws ring/disc/arc by
`aMode` + progress uniform per instance. This replaces all per-effect
ring meshes.

**VFX draw-call ledger:** additive particles 1 + alpha particles 1 +
ribbons 1 + decals 1 + rain 1 + beacon flame 1 = **6 worst case**,
leaving ~54 for world/characters/UI within the ≤60 budget.

### 1.5 Juice rules (animation, not particles)

- **Hit-stop**: 30–50ms time-scale 0.05 on heavy hits (Peer Review,
  Three-Piece finisher, defib kill). Never on main-weapon spam.
- **Screen shake**: trauma-based (shake = trauma², decay 1.6/s), max
  offset ~0.12m, rotational component tiny. Tesla/Thermite add 0.25,
  liberation adds 0.15 slow swell, taking damage 0.2. Respect a
  "reduce shake" setting.
- **Flash**: enemy emissive white 60ms on hit (uniform per enemy, no
  material clone), hero red vignette pulse via grade pass uniform.
- **Squash/stretch**: shambler lunge scale 1.08→0.94; Boffin recoil
  pitch on rivet fire; Medic paddle raise anticipation 80ms.
- **Anticipation → action → settle** on every skill: 80–150ms wind-up
  pose/glow, 1-frame release flash, 200ms settle. Readability first.
- All juice timers driven by the fixed-timestep clock so hit-stop
  doesn't desync telegraphs (telegraphs run on real time, always —
  fairness, see §6).

---

## 2. Beacon Flame (the signature effect — spend here)

The Beacon is the game's logo in-world; it gets the richest treatment,
still cheap:

- **Flame body**: 1 billboarded quad pair (cross planes, not camera-locked
  sprite — reads in iso) with custom shader: fbm noise scroll (2 octaves,
  hash-based, no texture), vertical taper, colour ramp
  white-core → amber → deep orange → transparent, edge erosion by noise.
  ~40 fragment ops, small screen area. This beats 200 flame particles.
- **Embers**: 24–40 pool particles/s rising with curl-ish sine sway,
  additive, life 1.2–2s, size 0.03–0.08m. Grey area: embers are grey
  ash drifting *down* (same system, negative gravity, desaturated) —
  liberation flips them to rising gold. One uniform, huge storytelling.
- **Glow**: 1 additive sprite (atlas soft disc), scale pulsing ±4% at
  0.7Hz + noise flicker; ground light-pool decal beneath. **No dynamic
  point light** except the one budgeted beacon light in hero's current
  area (intensity flicker synced to shader noise value — pass the same
  hash so light and flame breathe together).
- **Heat shimmer**: skip refraction (render target). Fake with slight
  UV wobble on the glow sprite only.
- **Liberation state**: flame height/colour driven by area liberation
  value 0..1 — grey zone = low blue-grey pilot flame, freed = tall gold.
  Interpolate in shader uniforms; the wave (§7) animates the value.

Budget: 1 draw (flame) + shared pools. Screen coverage <2%.

---

## 3. Boffin gadgets

### 3.1 Arc Rivet Gun (main weapon, silence-immune, 0.5s cadence)

Must feel amazing at 2 shots/sec without costing anything:

- Muzzle: 1 glint sprite 40ms + 4 spark particles + recoil pitch +
  backpack coil flash (emissive uniform spike, decays 120ms).
- Tracer: 1 ribbon segment, cyan-white core, 60ms, slight sag-free
  straight line (it's fast, not a lob).
- Impact: 8–12 sparks (gravity, bounce-less, life 0.25s), 1 ring decal
  micro-flash, enemy flash + 20ms hit-stop only on kill/crit.
- Crit: gold tint + 6 extra sparks + tiny trauma 0.08 + floating
  damage number scale-pop (UI, not VFX pool).
- Whiff/out-of-range: **no VFX at all** (v17 rule: nothing consumed,
  nothing fired — visual honesty matches mechanics).

### 3.2 Tesla Kettle (skill 1, AoE r5.5, silence-immune)

- Throw/deploy arc: kettle mesh (existing prop geometry) with ribbon
  trail 3 segments fading; landing thunk = dust ring decal + 10 dust
  particles (alpha pool).
- Charge-up 250ms: coil whine visual — arcs (ribbons) from kettle to
  ground, 4 bolts regenerating at 20Hz, growing width; ground decal
  ring fills to r5.5 showing true radius (honest telegraph for player
  *and* readable to co-op partners later).
- Discharge: 10–14 lightning ribbons kettle→each enemy in radius
  (cap 8 targets visually, nearest first), 120ms, white-cyan;
  shockwave decal ring expanding to r5.5 in 180ms; 30 spark particles;
  trauma 0.25; brief grade-pass brightness lift (+3%, 80ms) instead of
  bloom. Enemies: stagger pose + arc ribbons crawling on body 300ms
  (2 segments each, cap total segments in pool).
- Cooldown ready: backpack coil spark burst 6 particles + HUD pulse —
  the "gadget ready" tell Neil asked the look to carry.

### 3.3 Thermite Jam Jars (skill 2, lobbed AoE r7 + burn)

- Lob: jar mesh spinning, ribbon trail amber, whistle is audio's job.
- Shatter: 20 glass/ember particles, orange flash sprite 80ms,
  scorch decal (dark disc, fades over burn duration), trauma 0.2.
- Burn zone 3s: ground fire = 40–60 flame particles/s from disc area
  (additive pool, life 0.5s, rising, orange→red) + smoke 8/s alpha pool
  + light-pool decal flickering. **No dynamic light** — decal + emissive
  ground tint sells it; wet ground specular streak decal inside radius
  (the "lights wet ground" from class design).
- Burning enemies: 6 ember particles/s each, cap 4 enemies visual.
- Rain interaction: burn zone emits steam particles (alpha, pale) at
  edges — one line in spawn code, sells the wet street.

### 3.4 Peer Review / Rail Rivet (skill 3)

- Charge 150ms: converging spark particles into muzzle (negative
  velocity spawn), coil glow ramp, thin aim ribbon faint.
- Fire: thick ribbon beam 90ms white-gold, pierce line through first
  target, impact burst 16 sparks, hit-stop 45ms, trauma 0.3,
  slow-mo not needed — the beam *is* the punctuation.

---

## 4. Street Medic defib (+ heal/barrier)

- **Paddles (main)**: contact spark burst 6, small arc ribbon between
  paddles on swing, enemy stagger flash. Funny once, then business —
  keep it tight, no confetti.
- **Patch Up (skill 1)**: rising plus-sign motes (atlas cross cell),
  14 particles, green-white, gentle spiral (velocity + tangential),
  soft ring decal under target, HP bar tick sync. Heal reads calm
  against combat noise — slower, rounder, no additive white core.
- **Beacon Barrier (skill 2)**: translucent dome = 1 sphere mesh,
  fresnel shader (edge glow, centre near-invisible to limit overdraw),
  hex-ish noise breakup at rim, spawn ripple ring decal. Overdraw
  control: render only back faces *or* front, never both; cap dome
  screen coverage by radius; fade when camera inside.
- **Defib Overcharge (skill 3, ranged interrupt)**: charge arcs between
  raised paddles 200ms, then lightning ribbon (6 segments) to target,
  impact burst, and — key readability — if it interrupts a silence
  cast, the telegraph ring **shatters**: ring decal switches to broken
  arc segments + "INTERRUPTED" floater. Counterplay must be visible.

---

## 5. Other classes (brief, same systems)

- **Breakwater**: shield strike = arc swoosh ribbon (curved segment
  chain), "NOT TONIGHT" taunt = expanding ring decal + dust push-out
  particles + banner-like paper scraps pulled inward; Seawall Sweep =
  ground dust wave (alpha particles low, fast, short life).
- **Scrapper**: Slip In dash = afterimage ghosts (2–3 fading copies of
  hero silhouette material, 120ms, no skinned clone — use capsule/coat
  proxy mesh with fresnel fade; cheap and stylish) + speed lines
  ribbons; Three-Piece = impact rings per punch, finisher hit-stop;
  Read Him mark = glint sprite over target + subtle outline pulse
  (emissive uniform, not a post pass).

---

## 6. Silence telegraph (fairness-critical — never cut)

Neil's rule: silence = 0 HP, main weapon + skill 1 never locked,
skills 2–3 lock 2s, dodgeable. VFX must teach that:

- **Wind-up 0.9s**: ground ring decal radius 2.0 (true radius, honest),
  violet, ring *fills* clockwise / shrinks inner disc to show timing;
  caster rooted, raised-arm pose, violet arcs (ribbons) gathering to
  caster's hand, paper-form scraps orbiting caster (alpha pool) —
  bureaucracy as weather. Audio: stamp/shuffle cue (audio team).
- **"SILENCE — MOVE!"** floater + ring pulses faster in last 300ms.
  Colourblind-safe: violet ring also has dashed pattern + icon, not
  colour alone.
- **Resolve hit**: violet dome flash (fresnel sphere, 150ms), 🔇 HUD
  countdown, skills 2–3 grey with lock icons; attack + skill 1 buttons
  stay lit — the HUD *is* the tutorial. Muted-paper particles fall
  around hero 2s. No red, no damage flash — visually "not damage".
- **Dodged**: ring collapses inward harmlessly, "SILENCE DODGED"
  floater, small gold glint on hero — reward the dodge visibly.
- **Cleansed (potion)**: paper scraps burst outward + green motes.
- **Interrupted (defib)**: ring shatters (§4).
- Telegraphs render **above** rain/fog in draw order, depth-test on
  but polygon-offset, and are exempt from quality scaling — Low tier
  cuts rain before it ever touches a telegraph. Telegraph timing runs
  on real time even during hit-stop.

Same decal system serves slam telegraph (red filled circle r3.4,
0.85s, honest radius) and summon portals (paper vortex) — one system,
consistent visual language: **violet = silence, red = damage,
gold = liberation, cyan = Boffin, green = Medic.**

---

## 7. Liberation colour wave (the money shot)

Grey/decaying → colour returns, area by area only. This is a shader
uniform, not a particle explosion:

- **Grade pass**: single combined pass (ACES + split-tone + vignette +
  grain) gains `uLiberation` 0..1 per area and `uWaveOrigin` +
  `uWaveRadius`. Fragment: world-position-based mask (pass world pos
  via a cheap fullscreen reconstruction or, simpler, apply saturation
  in the *world materials'* shader chunk by distance to wave origin —
  preferred: no extra pass, works per-object).
  - Practical Three.js route: `onBeforeCompile` injection into the
    shared street material: `saturation = mix(0.12, 1.0, smoothstep(
    waveR, waveR-6.0, dist(worldPos, origin)))` plus slight warm lift.
    One uniform update per frame during the 2.5s wave. Zero extra draws.
- **Wave front**: expanding ring decal (gold, soft edge) + ember/mote
  particles spawned along the ring circumference (≤120 total, additive)
  + lamp glow sprites switching on as front passes (instance colour
  lerp) + window emissive variants flipping warm + banners unfurling
  (scale/rotation tween) + ash particles becoming rising gold embers
  (§2) + fog colour warming via uniform lerp + rain easing for 3s
  (spawn rate dip — the sky itself breathes).
- **Sound-shaped visuals**: liberation "sound" per place (skylarks,
  chapel singing — LOCAL_VOICE_LANDMARKS) gets a visual echo: birds =
  12 dark sprite particles scattering upward from rooftops (alpha pool,
  flapping via cell flip in shader by time+seed). Cheap, unforgettable.
- Persisted state: freed area loads at liberation=1, no wave replay;
  neighbouring area stays grey — wave radius clamps at area boundary,
  front visibly *stops* at the grey street. That hard edge is the
  progression promise made visible.
- Reverse (if an area can fall again later): same system, value runs
  down, colour drains toward the Mandate office. Free to implement now,
  decide later.

---

## 8. Rain, splashes, weather

- **Rain**: 1 draw call. Instanced thin quads (capacity Low 400 /
  Med 800 / High 1,200) in a 24m box around camera, vertex shader
  wraps positions by time (fall speed ~9m/s, wind slant uniform),
  billboard around fall axis, additive faint blue-white, length scaled
  by speed. No CPU update. Grey areas: rain heavier, colder tint;
  freed: lighter, warmer — uniform lerp with liberation.
- **Splashes**: High/Medium only. Ring decals pool: spawn 20–40/s at
  random ground points near camera (CPU spawn into decal pool, shader
  expands+fades 0.4s). Low: off (first cuts list already says so).
- **Puddle ripples**: same decal pool, slower/larger, only inside
  puddle decal areas — spawn points sampled from puddle list.
- **Fog**: exp² in materials, colour/density uniforms per area state;
  fog = cull distance. Fog blob particles only near sea/Bottle Alley
  (≤30 alpha sprites drifting) — atmosphere where it pays.
- **Wet ground**: specular streak decals under lamps/beacon (existing
  plan) + VFX light pools share the decal pool; rain adds animated
  normal-ish shimmer via time-scrolled noise in ground shader chunk
  (1 octave) — no render target reflections, ever, on this GPU.
- **Wind gusts**: global uniform `uWind` (direction+strength, slow
  noise) drives rain slant, ember drift, banner sway, coat sway —
  one value, whole scene agrees. Juice coherence for free.

---

## 9. Budgets & quality tiers

| Item | Low (reference phone) | Medium | High |
|---|---|---|---|
| Particle cap (both pools) | 1,024 | 1,536 | 2,048 |
| Rain instances | 400 | 800 | 1,200 |
| Splashes | off | 20/s | 40/s |
| Ribbon segments cap | 160 | 256 | 256 |
| Barrier dome | fresnel | fresnel | fresnel + rim noise |
| Liberation motes | 60 | 120 | 120 |
| Bloom | off | off | half-res, first cut |
| Telegraphs | **full** | **full** | **full** |

Worst-case combat frame estimate: VFX draws 6, VFX tris <4k,
transparent coverage: rain ~8% + glow/decals ~6% + particles ~5%
= ~19% < 30% budget. Fragment cost dominated by grade pass (already
budgeted) and beacon flame (small area).

**Spawn discipline**: every effect declares particle count in a data
table; QA can sum worst case (Tesla + Thermite + silence + rain +
liberation same frame) and prove it fits the pool. Ring buffer means
overflow = oldest sparks vanish, never a crash or hitch.

**Warm-up**: compile all VFX shaders + upload atlas behind launch gate
(first-use hitch is the classic phone stutter); spawn one of each
effect off-screen at load.

**Settings**: Low FX toggle kills rain/splashes/smoke, keeps
telegraphs, tracers, liberation wave. Reduce-shake and reduce-flash
toggles (accessibility + photosensitivity: no full-screen white
flashes >2/s, discharge lift capped +3%).

---

## 10. Implementation order (for the build team)

1. Atlas generator + dual particle pools + spawn API (`vfx.spawn({...})`
   data-driven table per effect).
2. Decal pool + telegraphs (silence/slam) — fairness first.
3. Ribbon pool + Arc Rivet tracer + Tesla/defib arcs.
4. Beacon flame shader + embers/ash + glow.
5. Liberation wave uniform + ring + lamp/window flips.
6. Rain + splashes + wind uniform.
7. Class juice pass (hit-stop, trauma shake, flashes, afterimages).
8. Tier wiring + warm-up + QA worst-case frame test on device.

All techniques are stock Three.js/WebGL2, procedural assets, £0,
no licences to clear. Nothing here needs a paid tool, a texture
download, or a second render pass on Low/Medium.
