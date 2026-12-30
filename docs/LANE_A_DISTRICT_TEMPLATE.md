# Crusade Britain — Lane A: district template / Hastings full-pocket swap

For Neil (boss, final word) and the FRONT integrator. £0, canon locked,
**nothing hosted, no version minted, v59 untouched** (hash checked by the
test). Live remains v59 at hubthougit.github.io/crusade-britain.
Read first: `STATE.md`, `V29_DISTRICT.md`, `V25_HASTINGS_OLD_TOWN.md`,
`BEACH_MATERIALS.md`, `BEACH_ACCESS_QUESTS.md`, `SEAMLESS_DOORS.md`.

**Plain answer:** Hastings was a 3D proof pocket (~84×64 m) inside Zone 1
bounds, with named debt — core enemies still simulating at pocket
coordinates, HUD/minimap still saying St Leonards, proof spawn on the
Stade instead of the seafront gate, authored 160×110 m district unbuilt.
This lane builds the missing *template + swap layer* and the full pocket
as validated data, so the integrator's geometry build has a contract to
build against instead of another hand-rolled district.

## Files delivered (only these)

| File | What |
|---|---|
| `slice/lane-a-district-template-overlay.js` | Template factory, Hastings full-pocket data, Zone 1 stub, swap manager, validator, minimap/waypoint/collide helpers, top-card prototype panel. **0 draw calls.** Exposes `window.CBDistrictTemplate`. |
| `slice/test-lane-a-district-template.mjs` | Node checks + headless graft into untouched v59 at 740×360 / 915×412 / 360×740. |
| `slice/shot-lane-a-740-district-template.png` | 740×360 screenshot: swapped into Hastings, panel + Stade labels behind. |
| `LANE_A_DISTRICT_TEMPLATE.md` | This handoff. Shared files (STATE/CHANGELOG/SESSION_LOG/TODO) deliberately **not** edited — parallel lanes; FRONT folds this in at integration. |

## What's built

- **Template** — `CBDistrictTemplate.makeDistrict(spec)` normalises any
  district into one shape (bounds, entry, identity, voice, sub-areas,
  streets with polylines, landmarks, gates, doors, beach, spawns,
  waypoints, colliders, bucket plan, caps, perf) with house-rule defaults
  (silence casters 0, district cap 14 calls / 60k tris). `register(d)`
  refuses invalid districts. Kent/counties should author through this.
- **Hastings full pocket (data)** — authored **160×110 m** bounds, west
  seafront entry gate, H1–H8 streets (George 5 m, High 4.5 m, All Saints
  5.5 m, twittens 2.3 m, Stade open), 3 liberation sub-areas
  (`z2_george_high`, `z2_stade`, `z2_all_saints`) + **West/East Hill
  grey-locked**, 11 landmarks (net shops hero, cliff railway, church,
  Dot's doorway, bell muster, Pier distant-west only), P1–P7 spawns with
  coords/width/clearance/leash/respawn-until-freed, AABB colliders,
  waypoint graph (Dot routes via streets, never twittens — BFS-checked),
  north-up minimap descriptor generated from the polylines.
- **Beach truth** — Hastings `SHINGLE_FLINT` storm beach, sea south,
  groynes ~12 m, rock ledges low tide, **never sand** (validator fails a
  planted `SAND_FINE`). Three ways down (Stade open shingle step-free,
  East Parade steps, Rock-a-Nore slipway), lateral shingle route,
  walkable band, seamless access, tide = game state never a waiting gate.
  Zone 1 stub is `MIXED_TIDAL` (shingle; sand flats low tide only).
- **Swap manager** — `swapTo(id, viaGateId)` / `exitDistrict()`:
  seamless semantics (prompt/fade/bottomUi all false), 900 ms anti-bounce
  cooldown, re-entrancy guard, grey-locked gates refuse with a top notice
  (West Hill gate tested), and a **swap report naming every step**.
  Host hooks (`setHost({gateCoreSpawns, cullDistrict, teleportHero,
  setHudDistrict, syncLiberation})`) are called in order; unwired hooks
  are listed in `report.unwired` — the v29 "core spawns/HUD" debt can no
  longer hide. Hastings 3D delegates to `CB29District.enter/exit/
  syncFromPanel`; liberation reads `CB28.state()` (quest/save owner,
  never forked), hills forced grey.
- **Doors** — Dot's front door (wary → helper), fish-stall counter,
  church door (sealed → open), net-shop repair slot, all seamless-standard
  data. `registerDoors({confirmFullPocket:true})` registers interior
  doors with `CB30Doors`, state read live from liberation. It refuses
  without that flag: full-pocket coords don't match the proof pocket's
  world offset, so blind registration would spawn leaves in wrong places.
- **Bucket plan** — 8 merged buckets, **11 calls / 59k tris** planned
  (cap 14 / 60k district; medium tier 60 / 150k frame). Overlay itself 0.
- **Silence invariant** — 0 HP, no slow, main + skill1 + move + potion +
  dodge always, only skills 2–3 lock 2.0 s after the 0.9 s ring
  (r = 2.0 m), potion cleanses, no stack/refresh, 3 s grace. **Zero
  casters in Zone 2**; twittens shamblers-only; validator fails planted
  twitten caster, sandy Hastings, door prompt, single beach access.
  This file never writes HP/timers/locks.
- **DOM** — one top card, only via `?districtTemplate=1` or
  `openPanel()`; 44 px targets; no bottom UI. Prototype/diagnostic —
  FRONT may drop it at integration; gates/doors are prompt-free regardless.

## Graft instructions (FRONT integrator)

1. Copy the current build to the next version file per house rules
   (never overwrite; version number is FRONT's/Neil's call). Do not edit v59.
2. Inline `slice/lane-a-district-template-overlay.js` in a `<script>` tag
   immediately before `</body>`, **after** CB28 / CB29District /
   CB30Doors overlays (all optional, order-safe). Idempotent
   (`if (root.CBDistrictTemplate) return`).
3. Wire host hooks from core, in this order of value:
   `gateCoreSpawns` (stop Zone 1 enemies simulating in Hastings and vice
   versa), `setHudDistrict` (banner + minimap from
   `report`/`minimap()` — kills the "still says St Leonards" debt),
   `cullDistrict`, `teleportHero` (use `district.entry`; until full
   geometry exists, CB29District's Stade spawn is the landing),
   `syncLiberation`. Check `swapTo(...).unwired` in the build test —
   it must be empty before this ships as "district swap".
4. Trigger swaps from geography, not UI: hero crossing the Zone 1 east
   seafront gate plane → `swapTo('hastings-old-town','hastings_gate')`;
   crossing back → `exitDistrict()`. No prompt, no fade.
5. Full-pocket geometry build (the remaining work): build the 8 buckets
   from this data (streets/colliders/spawns/waypoints are authored),
   then call `registerDoors({confirmFullPocket:true})`, move entry to
   the west seafront gate, and retire the proof-pocket offset. Nothing
   else in this file needs to change.
6. Run `CBDistrictTemplate.validate()` + `.selfTest()` in the build
   test, plus `node slice/test-lane-a-district-template.mjs`.
7. Credits: "© OpenStreetMap contributors" is in the panel/minimap data;
   keep it in Settings/credits. Generic signs, no logos/plates.

## Tests (2026-12-30, headless — smoke only, not phone verdict)

`node slice/test-lane-a-district-template.mjs` — **24 PASS / 0 FAIL /
0 errors** (one earlier run timed out on `domcontentloaded` under
parallel-lane load; harness now uses `waitUntil:'commit'` +
wait-for-core, per the v28/v29 note, and passed clean). Covers: Node selfTest (20 checks incl. 4 planted failures),
validator, beach truth, bucket budget, Dot route, template defaults,
invalid-district refusal; headless graft into untouched v59 at three
viewports (validate + silence coexistence with CB31), swap Zone 1 →
Hastings with all host hooks firing, top panel renders with
`SHINGLE_FLINT`, doors register, swap back, **v59 hash unchanged**.

## Honest limits / integrator debt

- **Full-pocket geometry is not built.** Live 3D is still the v29 proof
  pocket; `geometryMode: "full-pocket-data+proof-pocket-3d-delegate"`
  says so in every swap report. Entry landing is still the Stade proof
  spawn until FRONT builds buckets + seafront gate.
- Host hooks are a contract, not core wiring: until FRONT wires
  `gateCoreSpawns`/`setHudDistrict`, core spawns and HUD debt remain —
  now visible in `report.unwired` instead of silent.
- Authored hecklers total 3 across packs vs simultaneous cap 2 —
  validator warns; packs must not all be live at once (leash/trigger
  gating is the geometry/AI build's job).
- Coordinates are authored pocket data (junction-true, compressed
  distances), not surveyed; OSM facts credited, no imagery traced.
- Panel is a prototype diagnostic and is large at 740×360; drop or
  compact it at integration. Headless ≠ Neil's A07: swap feel, panel
  clutter and Stade readability need his phone verdict. Nothing hosted.
