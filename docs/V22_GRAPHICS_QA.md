# Crusade Britain v22 Wide Streets — Graphics QA

For Neil (boss, final word), the v22 implementer, and whoever signs the
build off. £0, licence-clean, canon untouched. **This document edits no
game files and hosts nothing** — the implementer owns v22; QA owns the
gates below. 2026-12-30.

Sources, in authority order: `REF_GAP_ANALYSIS.md` (v21 vs Neil's two
pictures: ~35% closeness overall, character/material fidelity ~20–25%),
`GRAPHICS_BIBLE.md` (wins on conflict), `V21_GRAPHICS_QA.md` (protocol
and regression inherited), `AUDIO_DESIGN.md`, `STREET_LAYOUT.md`, and
shipped v19–v21 behaviour in `PROJECT.md`. References are **style
only** — original St Leonards hero, no likeness/IP copying.

> Naming note: this v22 is the Wide Streets successor to v18 ThreeJS →
> v19 Quests → v20 SandboxLite → v21 GraphicsExtreme. It is not the old
> 2026-12-29 `slice/Crusade_Britain_Slice_v22.html` lineage. QA notes,
> screenshots and save keys must say which v22 they mean.

**Why v22 exists (gap analysis, in order):** (1) camera/framing — hero
~5% of frame height, small dark silhouette, face/hands/chain invisible;
(2) light the hero + kill the ground chequer + textured windows;
(3) road/pavement that reads as wet British street, not chequered
plaza. Wide Streets makes all three harder, not easier: more ground
on screen means chequer/repeat/stretch are more visible, and a closer
camera on a wider street must not crop the fight. QA tests exactly
that trade.

**The one-line verdict QA is allowed to give:** pass / fail per gate,
with before/after screenshot + measurement evidence. "Looks better /
wider" is not a gate. Headless Chromium is a smoke test only; **Neil's
phone is the test bench** and his screenshot verdict counts.

---

## 1. Screenshot protocol — before/after pairs, locked

Wider streets + closer camera change every framing, so unpaired shots
prove nothing. Every v22 claim needs its v21 twin.

- [ ] **Before = v21, after = v22**, same area, same hero position/
      heading, same class, same `lib` value, same time-of-day
      override, same rain state, same quality tier, same viewport.
      Record all of it per pair; a pair with a moved hero or a
      different hour is discarded, not explained away.
- [ ] Viewports: **740×360 landscape (primary)**, 915×412 (second),
      portrait (gate screen only). Note DPR/render scale/tier on
      every shot — a High shot never passes a Low gate.
- [ ] HUD-on for gameplay/readability gates, HUD-hidden for
      palette/place/chequer gates. Say which in the filename.
- [ ] Naming: `shot-v22-<viewport>-<gate>-<area>-<state>.png` and
      `shot-v21-…` twins with identical suffixes, e.g.
      `shot-v22-740-hero-parade-grey.png`,
      `shot-v22-740-ground-junction-freed.png`,
      `shot-v22-740-markings-londonrd-grey.png`.
- [ ] Minimum pair set (740×360 unless stated): menu/title;
      class select (all four); spawn/grey street; same street freed;
      wide seafront road (Grand Parade) looking along it; promenade/
      beach; London Road junction + crossing; Warrior Square;
      silence telegraph mid-cast; liberation wave mid-ripple +
      banner; noon street; night street; worst-case combat (§5);
      915×412 street; portrait gate.
- [ ] Zero page errors in the run that produced the shots. A pretty
      screenshot from a run with console errors is a fail.
- [ ] FPS/frame-time counter visible in perf shots, hidden or noted
      in style shots so it does not contaminate palette judgement.
      Debug FPS text must not cover ~40% of frame with HUD (v21 UI
      clutter finding) — declutter is part of this gate, not polish.

### Measurement sheet (fill in; estimates are not measurements)

| Measure | v21 before | v22 after | Gate |
|---|---|---|---|
| Hero height, px at 740×360 (head-to-feet, spawn) | | | ≥2× v21 (§2.1) |
| Hero height, % of frame height | ~5% (gap analysis) | | ~10–14% |
| Visible ground ahead of hero, metres | | | ≥ silence/slam need (§2.1) |
| Visible ground left/right of hero, metres | | | No fairness crop |
| Ground repeat period visible? (Y/N, distance) | chequer yes | | No (§2.3) |
| Draw calls / tris, worst frame | 58–64 / ~103–107k | | ≤60 / ≤150k (§5) |
| Bound textures | | | ≤8 |

---

## 2. The four v22 gates

Each gate: **pass looks like / fail looks like**. One fail = redo that
system, not "ship and tune later", unless Neil explicitly waives it.

### 2.1 Hero larger / closer camera (gap #1, Bible §2/§12.2)

Biggest perceived jump per effort — and the easiest to fake with a
zoom that breaks the game. QA measures both size and what was lost.

- [ ] Hero ≥2× v21 screen height at spawn, same spot (§1 sheet),
      roughly 10–14% of frame height at 740×360 in normal play —
      cap, coat flare, shoulders and weapon read without squinting.
      Menu/class-select hero portrait stage closer still (portrait
      moments can approach the refs; gameplay cannot, and QA does
      not ask it to).
- [ ] Camera **lower and closer**, not merely zoomed/cropped:
      pitch drops toward heroic, hero sits low-centre with street
      and sky/sea depth behind, terraces still silhouette-first.
      A flat top-down crop of the v21 frame is a fail even at 2×.
- [ ] **Fairness floor (outranks size):** full silence ring (r2.0)
      and slam ring (r3.4) visible with margin in every direction
      the hero can be attacked from; incoming enemies readable
      before they are in range; quest marker/edge arrow still true.
      If bigger hero = unseen telegraph edge, camera fails.
- [ ] Wide-street check: on Grand Parade / London Road the far
      pavement, opposite terraces and crossing are still in frame
      or honestly fogged — widening the street then cropping it
      back out with the camera is a fail. Place gate (§3) still
      passes: beach/prom/pier nameable HUD-hidden.
- [ ] No new clipping: camera does not enter terraces/hedges/cars
      on narrow Norman Road/Mercatoria, at junctions, or backing
      into walls; hero never hidden behind props/signage/banners;
      HUD thumb zones (joystick BL, attack/skills BR) do not cover
      the hero or the dodge ring at the new framing.
- [ ] All four classes pass the black-shape test at the new size
      (Breakwater cap/coat/shield, Medic vest/bag, Scrapper
      bat/bare arms, Boffin backpack/goggles) — bigger must mean
      more distinct, not four bigger recolours.
- [ ] Movement still reads: coat sway, walk/attack frames, dash
      afterimage not clipped by frame edge; camera follow smooth,
      no lag-swing or snap on direction change, resize/orientation.
- **Fail:** hero still a small dark blob; zoom-crop losing fight
  space; camera in a wall; hero under the HUD; class cards big but
  in-world hero unchanged (or vice versa).

### 2.2 Light the hero (gap #2, Bible §1/§3)

v21 verdict: amber/teal present but scene too dark/brown, hero
unlit, contrast crushed. Fix is light on the subject, not a global
brightness slam.

- [ ] Hero has a readable key/rim in every state: grey and freed,
      noon/dusk/night, rain on — fresnel rim + Beacon-warm point
      light + blob shadow darker than enemies' (Bible §2/§3), all
      present on **Low** (no shadow map) as well as High.
- [ ] Face/hands/kit separation at play distance: cap vs coat vs
      waistcoat vs skin/hands vs watch-chain glint (Breakwater);
      vest block (Medic, muted not full yellow); bare forearms
      (Scrapper); goggle band/coil (Boffin). Not blown white, not
      silhouette-only — mid-tones survive ACES.
- [ ] Exposure/grade inside bible values (ACES, exposure ~1.15
      grey / 1.28 freed, teal-charcoal shadows, amber practicals,
      fog colour = horizon colour). Colour not lost to darkness
      (the v26 lesson), not sepia, not teal-filtered, not
      daylight-cheerful beside Style 1.
- [ ] Windows textured (curtains/variants/silhouettes), not flat
      bright emissive rectangles; lamp grammar intact (emissive
      head + halo + ground pool/smear), amber still sacred
      (Beacon/quest/liberation/XP only), red still rationed.
- [ ] Light rig fixed at load (1 directional + 1 Beacon point;
      +1 nearest-lamp High only); no light added/removed mid-game
      (shader recompile hitch = fail); hero light does not leak
      into a visible spotlight circle on the new wide ground.
- [ ] Enemies/NPCs lit enough to read intent (silence caster
      raised-arm pose unmistakable) without stealing hero focus.
- **Fail:** hero readable only in freed/noon; rim present in shots
  but absent on Low; whole frame lifted so grey stops reading
  occupied; windows still flat rectangles; amber everywhere so the
  Beacon stops being the one warm thing in a grey town.

### 2.3 Kill the ground chequer (gap #2, Bible §4/§5.2)

v21 ground read chequerboard, beach/promenade read chequered plaza.
Wide streets put more ground in frame — this gate is stricter in
v22, not looser.

- [ ] **No alternating light/dark tile pattern** on road, pavement,
      promenade, square or beach at any camera distance, grazing
      angle, mip level, `lib` value or time of day. Test spawn,
      junction, square centre, prom looking along it, and the
      furthest visible ground — chequer that only appears at
      distance is still chequer.
- [ ] Continuous surfaces instead: wet asphalt (speckle, patches,
      puddle roughness 0.25–0.45 vs dry 0.7), paving slabs with
      joints but not checker contrast, shingle band on the beach
      (pebble speckle, dark wet waterline — never generic sand,
      never plaza tiles).
- [ ] Variation sporadic, not uniform (Neil's taste): stains,
      repairs, cracks, puddles, debris seeded irregularly; no
      visible repeat period, no mirrored tiling, no identical
      puddle marching down the wide road. Squint/thumbnail test:
      ground reads as one street, not a pattern.
- [ ] World-scale UVs held after widening: texel density matches
      v21-or-better on the wider carriageway — no stretched smear
      across added width, no suddenly giant/h tiny aggregate.
      Procedural atlas cells / CC0-swap UV contract unchanged
      unless re-logged with licence (§6).
- [ ] Wet read survives: lamp smear decals (elongated), puddle
      specular/sky cards, rain streaks visible against sky/ground
      (alpha 0.18–0.3, below telegraphs), splashes Med/High.
      Streets dry slightly as colour returns (one uniform lerp).
- [ ] Telegraphs, quest markers, barricade grid ghost and loot
      still readable on the new ground at `lib` 0 / 0.5 / 1
      (fairness gate §3) — killing chequer by making ground busy
      noise that swallows rings is a fail.
- **Fail:** chequer softened but still legible (v21 already
  "softened" it — v22 kills it); repeat period countable;
  promenade/beach reads plaza; ground so dark/flat the street
  plan (road vs pavement vs prom) disappears.

### 2.4 Road / pavement materials & markings readability (Bible §5)

A wide British street must parse at a glance, in rain, at night,
while fighting. Markings are gameplay information, not decoration.

- [ ] **Street plan legible HUD-hidden:** carriageway vs pavement
      vs kerb vs promenade vs square paths vs beach separable by
      material/level/edge alone, grey and freed, noon and night.
      Kerb edge continuous and unbroken by widening seams;
      dropped kerbs/crossing points where the layout claims them.
- [ ] Materials distinct and true: dark wet asphalt road, paler
      concrete paving slabs, kerb stone, cobbles/setts only where
      true, shingle only on beach. No pavement-textured road, no
      asphalt-textured pavement, no grass-textured anything.
- [ ] **Markings present, worn, and readable:** centre dashes,
      edge lines, zebra/pelican crossing stripes at junctions,
      parking bays, give-way/ junction hatching where layout
      claims them, faded road paint (Bible §5.1) — worn and
      rain-darkened, never neon, never fresh-gamey white/yellow,
      never amber (amber is sacred) and red only where rationed.
- [ ] Markings at correct scale after widening: dash length/gap,
      crossing stripe width, bay size plausible for the new
      carriageway; not stretched with the road, not doubled,
      not floating/clipping at kerbs and junctions; alignment
      continuous across chunk/area boundaries.
- [ ] Readability under stress: markings + kerb readable in
      greyscale screenshot (luminance, not hue alone), under lamp
      smears/puddles, rain on, night grade, liberation mid-wave.
      Crossing reads as crossing before hero reaches it.
- [ ] Markings never fight fairness: silence/slam rings render
      **above** paint/smears/puddles, honest radius, dashed +
      icon + text (not colour alone); white/yellow paint cannot
      be mistaken for a telegraph, quest marker or barricade
      ghost. Placement-blocked feedback (§4.2) still visible
      on marked road.
- [ ] Props sit on the new street correctly: lamps, bins, cars,
      bus shelter, bollards, hedges aligned to pavement/kerb,
      not in the carriageway, not floating/sunk, parking bays
      and cars agree; fair-fight clearings kept (silence rings
      ≥6m clear readable ground, arena centres clear).
- **Fail:** road/pavement swap or blend; markings missing,
  stretched, neon or mirror-repeated; crossing invisible at
  night; paint swallowing telegraphs; widened street with props
  stranded in the middle of it.

---

## 3. Inherited style gates (must not regress while widening)

From Bible §12 / V21 QA §2 — re-run, do not assume:

- [ ] **Palette:** teal-charcoal shadows, amber break over sea
      (S/SW), wet ground, split-tone not filter; grey saturation
      floor ×0.45 (place, not monochrome).
- [ ] **Place:** HUD-hidden shot nameable as St Leonards — Grand
      Parade terraces, promenade + Bottle Alley, shingle beach +
      groynes + huts + steps, sea true direction, pier/Warrior
      Square silhouettes. Seaside reads "beach" before "road",
      however wide the road now is. Anti-clone terraces, no
      copy-pasted row; OSM attribution in pause/menu footer.
- [ ] **Liberation pair:** grey/freed same camera; freed brighter/
      warmer in greyscale too; next street still grey in frame;
      wave clamps at boundary.
- [ ] **Fairness:** silence (violet r2.0, 0.9s) + slam (red r3.4,
      0.85s) readable at `lib` 0/0.5/1 on road, pavement, prom,
      square, day/night, rain; silenced = skills 2–3 grey+lock,
      attack + skill 1 lit, 🔇 countdown, no damage flash.
      Low FX keeps telegraphs full, sheds decoration first.
- [ ] **UI:** street-sign system, liberated theme, 740×360 layout
      contract (tracker top-centre only, thumb zones clear,
      floaters never cover dodge ring), type ≥11–12px HUD/body,
      dialogue 15–16px, targets ≥44px, text scale 100/115/130%.
      Class cards: skills 2–3 greyed/lockable from minute one.
- [ ] **Voice-in-visuals:** locals amber serif, officials grey-form;
      liberation subline unmistakably local; serious beats plain.

---

## 4. Regression checklist — wide streets must not break the game

Every item passed in v19–v21; a street/camera/ground change that
breaks one is a v22 fail even if the screenshot is gorgeous. Run
headless 740×360 + 915×412 + portrait, zero page errors, then the
phone pass. **Wide-street specifics are marked ◆.**

### 4.1 Quests (v19 chain)

- [ ] Full chain completable: **Dot's Bell** (Dot Dover promenade
      → bell Bottle Alley → return, parade liberated) →
      **Form 27B** (official London Road junction defects → stamp
      at postbox → Stamped Form 27B, junction liberated) →
      **The Queue** (3 braziers Warrior Square → walk Compliant
      out at bandstand → Bandstand Lantern, square liberated).
- [ ] ◆ Widened distances honest: tracker ◆ distance, world marker
      and edge arrow match new geometry; no objective stranded
      across an unwalkable widened carriageway, inside a moved
      prop, or beyond camera/fog; walk times still sane (wider ≠
      emptier trek between beats).
- [ ] Dialogue queue appends never overwrites; tap-complete/advance;
      dialogue pauses combat/telegraph timers; interact + E both
      work; no quest step requires skills 2–3; rewards/helper/
      artefacts land; save persists (freed stays freed, no wave
      replay); markers visible noon/dusk/night under new lighting.

### 4.2 Sandbox-lite (v20)

- [ ] Destructibles smash/loot/respawn, broken state reads on new
      ground; ◆ none stranded in carriageway centre or inside
      widened geometry.
- [ ] Barricades: grid-snapped, cap 12, cost 6 / refund 3 scrap,
      collision hero **and** enemies, enemies break through;
      ◆ grid aligns to new street (no half-in-kerb ghosts),
      placement blocked on quest step / Dot station / silence
      dodge ring / doorways, blocked feedback visible on markings.
- [ ] Broken House repair 0–3 (10/18/28 scrap) visibly progresses;
      helper stations (Dot stall, workbench) heal/hone/trade;
      build panel + scrap HUD legible grey/freed, day/night.
- [ ] Sandbox save round-trips; corrupt/hostile save boots to
      menu, 0 errors; new camera/tier/`lib`/time state validated,
      never trusted raw. ◆ Old v21 save loads in v22 geometry —
      hero/NPCs not spawned inside widened-road props or walls.

### 4.3 Classes (all four, every build)

- [ ] Each selectable, spawns, moves, attacks, skill 1/2/3, potion,
      dodge/dash; in-world kit matches card at new hero size.
- [ ] VFX honest: whiff = no hit VFX; Tesla ring true r5.5; defib
      interrupt shatters silence ring + "INTERRUPTED"; cooldown
      tells visible. ◆ Skill ranges vs wider street: ranged/arc
      skills neither trivially cross the whole carriageway nor
      whiff at old distances — range/LOS re-checked in new layout.
- [ ] No class unreadable grey/freed/noon/night; rim/blob on Low.

### 4.4 Silence & fairness mechanics (v17 rules, sacred)

- [ ] Silence: **0 HP damage, no slow**, main weapon + skill 1 +
      potion + movement always work, only skills 2–3 locked 2.0s,
      0.9s telegraph r2.0 walk-out dodge, no stack/refresh, 3s
      grace, potion cleanses, caster rooted, cooldown 8s. HP
      before/after verified; blocked skills consume no MP/cooldown.
- [ ] Slam honest r3.4/0.85s rooted; summon cap 14 + free-spawn
      check, summoned cannot chain-cast; ranged range+LOS, no
      MP/CD on whiff. ◆ Spawn/free-space checks use new street
      widths — no spawns in walls/props/sea, no unreachable
      casters sniping across the wide road.
- [ ] Telegraphs real-time through hit-stop, frozen by dialogue;
      ◆ new props/markings/kerbs do not block or visually swallow
      the dodge ring; enemy pathing/collision sane on wider
      streets (no ghosting through kerbs/cars, no stuck packs).
- [ ] Death/respawn, pause stacking, shop/pause clean. ◆ Respawn
      point valid in new geometry, camera sane on respawn.

### 4.5 Audio (v21 graft, `AUDIO_DESIGN.md`)

- [ ] `CBAudio` inits on first tap only (autoplay rule), guarded —
      audio failure never blocks play; suspends on tab-hide,
      resumes clean; volumes/mute persist.
- [ ] State follows game: liberation/combat/day-night/rain/area
      (`setState`) — grey filed (detuned pads, fog drone) → freed
      lived-in (whistle, harmony resolves), combat pulse scales,
      night sparse, sea loudest on promenade. ◆ Area detection
      still correct on widened streets (prom vs street vs square
      vs house boundaries moved with geometry).
- [ ] Silence fairness set distinct and unmasked: telegraph
      shimmer same frame as ring, music ducks, hit ≠ hurt sound,
      dodged/cleansed/interrupted/expired/locked-skill all
      distinguishable at 50% phone volume, screen covered.
      Telegraph is visual + audio, never audio-only.
- [ ] Class/world SFX fire (attack, potion, crate, build, stamp
      VOID vs FREED, quest, liberation sting + duck); voice cap
      respected in worst-case combat; no sudden loud peaks
      (compressor), fundamentals in phone-speaker range.

### 4.6 Day / night (real local time)

- [ ] Default follows device clock, no location permission, copy
      plain; override auto/day/dusk/night persisted, all grades
      reachable for QA at any real hour.
- [ ] Matrix {noon, dusk, midnight} × {grey, freed}, same camera:
      noon overcast British (never tropical), night deep blue-
      black with lamps/Beacon ruling and readability floor held.
      ◆ Hero light + markings + kerb pass at midnight on the wide
      road (longest unlit ground in game).
- [ ] Liberation × time orthogonal (freed-at-night reads freed,
      grey-at-noon reads occupied); telegraphs/markers/rim exempt
      from night dimming; no gameplay punishment by hour;
      always-day/always-night/cycle settings persist; Low FX
      raises night floor slightly.

### 4.7 Liberation system (signature, Bible §6)

- [ ] Per-area `lib` 0..1 persisted; contested creep 0.3–0.7;
      full clear 0→1 over 4–6s ease-out rippling from Beacon/
      hero, lamps/windows stagger, banner ~1.5s holds 2.5s,
      input never locked. ◆ Wave/ripple distances still read
      across wider streets; front visibly stops at grey street.
- [ ] Global channels (fog/sun/exposure) lerp across boundaries
      without popping; re-entering freed area does not replay.
- [ ] Everything `lib` drives moves together: saturation, fog,
      sun, lamps/windows, rain ease, ground drying, banners,
      vegetation, repairs, Beacon flame, embers/ash, UI theme,
      liberation sound. One channel stuck = fail.
- [ ] Reduced motion: colour change stays, slam/bob/shake go.

### 4.8 General / shell / wide-street geometry

- [ ] ◆ Collision map = visual map: hero/enemies cannot walk
      through terraces, hedges, walls, cars, stalls; can walk
      road, pavement, crossings, prom, beach steps to shingle
      edge (soft boundary); no invisible walls on new carriageway,
      no holes at widened junctions/kerbs.
- [ ] ◆ Camera bounds/fog/cull updated for wider layout: far
      terraces/sea/pier not culled early, chunks beyond fog not
      drawn, figure LOD distances still sensible at closer camera.
- [ ] Menu → class → play → pause → shop/station → save → reload
      → continue clean; quality/A-B toggle both ways, no state
      loss; portrait gate (Dot's voice), fullscreen re-entry,
      visibilitychange, resize/orientation mid-combat: no
      soft-lock, buried controls or duplicated HUD.
- [ ] Licence/attribution intact (Three.js MIT, OSM, CC0/Mixamo
      log per new asset); £0; nothing hosted without Neil.

---

## 5. Budget ledger — closer camera + wider street costs fill

Budgets are law, worst-frame not average (Bible §9). Note v21 spawn
already measured 62–64 draw calls (marginally over) at ~103–107k
tris — v22 must come **inside** the ledger, not widen past it.
Closer hero + more ground = more screen fill (Mali is fill-rate
limited); transparency and ground shader cost are the watch items.

| Budget | Cap | How QA checks |
|---|---|---|
| Draw calls | **≤60** (≤56 typical) | Worst frame below, not menu/quiet street |
| Visible triangles | ≤150k | Same frame; shadow pass counts if re-rendered |
| Bound textures | ≤8 | ATLAS_A 3 + ATLAS_B 3 + character 1 + VFX 1 |
| GPU texture memory | ≤64MB | Low 1024² / High 2048² atlases |
| Dynamic lights | 1 dir + 1 Beacon (+1 lamp High) | Fixed at load |
| Transparency coverage | <30% screen | Rain+halos+pools+particles, worst frame |
| Frame time | **30fps floor minute-10 thermal** | Neil's phone; headless proves nothing |
| Render scale | Dynamic 0.7–1.25×, hysteresis | Oscillation = fail |
| Alive animated | 10 typical, 14 hard | Crowd LOD beyond 10 |
| Rain | Low 400 / Med 800 / High 1,200, 1 call | Draw-range on one buffer |

- [ ] **Worst-case frame recipe:** wide street/square, rain on,
      `lib` mid-transition, hero at new close framing + 10 alive
      (repeat 14), silence telegraph active, Tesla/Thermite-class
      VFX, liberation wave/banner if reachable, HUD up. Record
      calls/tris/textures/frame-time avg+95th/scale/tier. Repeat
      Low + High A/B same spot, and vs v21 same spot.
- [ ] Ledger actuals in QA notes (tier/area/alive count).
      "About 50-ish" is not a ledger. No per-frame allocation;
      no material/light/map changes mid-session; warm-up behind
      launch gate.
- [ ] Cut order if over: prop types → rain → post → shadow map →
      render scale → LOD/cull. **Never cut:** input, HUD,
      telegraphs, landmark silhouette, beach, hero rim/blob,
      Beacon light — and in v22, never "fix" perf by shrinking
      the hero back or re-chequering the ground.
- [ ] On device (Neil): full street walk, camera spin, fight,
      silence, free an area, minute-10 thermal ≥30fps, fullscreen
      truly fullscreen, install/launch clean, repeat visits no
      memory growth. Until then: "headless smoke only, phone
      unverified."

---

## 6. Honest-ceiling wording (binding on every report to Neil)

Gap analysis ceiling: with camera + hero light + ground + body/
mocap/PBR/rain/UI steps, **~65–70% mood closeness, ~50–55%
fidelity** at gameplay distance — high-end mobile cinematic
stylised-real. v22 is steps 1–2 of that list, not the whole list.

### Say this (copy-ready)

- "v22 Wide Streets: hero ~2× bigger on a lower, closer camera,
  hero lit with rim + Beacon warmth, ground chequer killed for
  continuous wet asphalt/paving, road markings readable in rain
  and at night — **high-end mobile, stylised-real**, 30fps floor
  target on your phone."
- "Before/after pairs at 740×360, same spots as v21, zero errors,
  ledger ___ calls / ___k tris worst frame. **Phone FPS and the
  look verdict are yours.**"
- "Still not: painted-portrait fidelity, photoreal faces, true
  reflections, cloth sim. Next gap-closers: rounded MPFB body,
  Mixamo mocap (your free Adobe ID session), CC0 PBR swap — £0."
- On a gate fail, name it in one line: "Chequer still legible on
  the prom at distance — redoing ground before you test."

### Never say this

- "AAA / hyperrealistic / photoreal / like your pictures" unless
  Neil's phone screenshots earn it and Neil says it first. v21 was
  ~35% of the reference look; v22 claims only the gates it passes.
- "Smooth / 60fps" from headless, cold phone, quiet street or
  average. Frame time, worst frame, minute-10, on device — or
  "unverified". "Fixed" for anything only checked headless.
- Any wording implying the reference person is in the game:
  "dressed like your reference — flat cap, suit, long coat, rain
  — original St Leonards hero, no likeness."
- "Free" without the licence line where assets changed.

### Sign-off block (paste into the v22 report, fill honestly)

```
v22 Wide Streets QA — 740x360 primary, 915x412 + portrait checked
Before/after pairs vs v21: hero ___px -> ___px (gate >=2x) · pairs ☐
Gates: hero/camera ☐  hero light ☐  chequer killed ☐  road/markings ☐
       palette ☐  place/beach ☐  liberation pair ☐  fairness ☐  UI ☐
Ledger (worst frame): ___ draw calls (<=60) · ___k tris (<=150k) ·
       ___ bound textures (<=8) · tier ___ · alive ___
Regression: quests ☐  sandbox ☐  classes ☐  silence ☐  audio ☐
       day/night matrix ☐  liberation ☐  save/corrupt-save ☐
Errors: ___ page errors headless · phone: unverified / Neil verdict ___
Label: cinematic grade, high-end mobile, stylised-real — not AAA.
Hosted/published: no (awaiting Neil) · Spend: £0
```

---

## 7. Definition of done for v22 graphics QA

All of: §1 before/after pair set + measurement sheet captured
clean; §2 four gates pass or Neil waives in words; §3 inherited
gates re-run; §4 regression green headless with zero page errors;
§5 ledger actuals inside caps in the staged worst frame on Low and
High; §6 wording used, sign-off block filled, phone checks listed
as pending Neil where pending. Anything less is "wide-streets
progress, not signed off" — say exactly that.
