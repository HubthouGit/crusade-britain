# Crusade Britain — v61 district template: playable 3D district swap

For Neil (boss, final word) and the FRONT integrator. £0, canon locked,
**docs only — no build edited, nothing hosted, no version minted.**
Parallel v61 work is untouched; this is the contract it (or the next
version) builds against. Companions: `V61_DISTRICT_SCHEMA.json` (the data
schema), `LANE_A_DISTRICT_TEMPLATE.md` + `slice/lane-a-district-template-overlay.js`
(swap manager + Hastings full-pocket data, un-grafted),
`INTERIOR_INSTANCE_GRAFT.md` + `slice/interior-instance-manager-overlay.js`
(interior instances, un-grafted), `V29_DISTRICT.md`, `SEAMLESS_DOORS.md`,
`BEACH_MATERIALS.md`, `BEACH_ACCESS_QUESTS.md`, `V28_POTATO.md`,
`CROSS_DEVICE_SCALING.md`, `RULES.md`.

**Plain answer:** Hastings Old Town today is a *proof pocket*, not a
playable district swap. The template, swap state machine, full-pocket
data and interior-instance manager all exist as tested overlays — none
of them is in v59. v61's job is not to invent another district system;
it is to graft those two overlays, wire the five host hooks, and build
the full-pocket geometry buckets from the authored data. This doc is
the audit, the contract, and the acceptance gate for that graft.

---

## 1. Audit: Hastings Old Town pocket, v29 → v59

| Fact | Evidence |
|---|---|
| Live build is **v59 ShortlistComplete** (hosted 2026-12-30, Neil-approved, commit `789c26b…`); latest local v60 AllocationNote, unhosted | `STATE.md` |
| 3D Hastings geometry is still the **v29 proof pocket**: ~84×64 m local, world offset (0,+8) inside Zone 1 bounds, entry = Stade proof spawn (local 12,9), 7 merged buckets + Dot rig = **11 calls / ~21–22k tris**, 50 AABB colliders, walk bounds x[−27,40] z[−27,29] | `V29_DISTRICT.md` |
| v29 entered-frame cost (headless, exterior culled): **34 calls / 32.6k tris** @740×360, 35/33.6k @915×412, 11/25.6k portrait — inside Medium ≤60/≤150k, but that is the *proof* pocket, not the authored district | `V29_DISTRICT.md` |
| Authored district is **160×110 m**, H1–H8 streets, 3 liberation sub-areas + grey-locked West/East Hill, 11 landmarks, P1–P7 spawns, waypoint graph, minimap descriptor — as **data only** in the Lane A overlay (50,414 bytes, 24 PASS headless graft into untouched v59) | `LANE_A_DISTRICT_TEMPLATE.md` |
| **Neither overlay is in v59**: `CBDistrictTemplate` and `CBInteriors` occur 0 times in `slice/Crusade_Britain_v59_ShortlistComplete.html`; `CB29District`/`CB30Doors`/`CB28` are present. The swap layer and interior manager are un-grafted proofs | grep audit 2026-12-30 (this lane) |
| Bucket plan for full pocket: 8 buckets, **11 calls / 59k tris** vs district cap 14/60k — legal but only 1k tris of headroom; see §7 trim | Lane A overlay `buckets[]` |
| Beach truth already declared in data: Hastings `SHINGLE_FLINT`, Zone 1 stub `MIXED_TIDAL`; validator fails planted `SAND_FINE` Hastings | Lane A + `BEACH_MATERIALS.md` |
| Silence: Zone 2 has **zero casters** (first arena = Binder, West Hill Q2, 8 m clear); Stade Screecher arena measures 11.1 m clear radius; twittens shamblers-only | `V29_DISTRICT.md`, Lane A validator |

### Named debt the v61 graft must close (all pre-existing, none hidden)

1. **Core enemies still simulate at pocket coordinates** and a few
   invisible Zone 1 colliders can block spots inside the proof.
2. **HUD/minimap still say St Leonards** while in Hastings.
3. **Entry is the Stade proof spawn**, not the west seafront gate.
4. **Full-pocket geometry unbuilt**; `geometryMode:
   "full-pocket-data+proof-pocket-3d-delegate"` says so in every swap report.
5. **Camera crops tall towers** (only lower ~4 m of net shops from across
   the Stade) — district camera pitch/FOV pass is core work.
6. **Flat colour + emissive buckets**, blank street-name plates with DOM
   labels; CC0 atlas/text plates are a later pass, not a swap blocker.
7. **Authored hecklers (3) exceed simultaneous cap (2)** — validator
   warns; packs must be leash/trigger-gated, never all live at once.
8. **Potato**: merged-mesh decimation exists (`V28_POTATO.md`, 37 calls /
   25.7k tris spawn headless) but full-pocket Potato cost is unmeasured
   until geometry exists. Headless ≠ Neil's A07 throughout.

## 2. The template in one paragraph

One district = one JSON object validated by `V61_DISTRICT_SCHEMA.json`:
bounds, entry, identity, liberation sub-areas, streets (polylines,
true-metre widths), landmarks, gates, seamless doors, interior
instances, beach material/access, spawn packs, waypoint graph,
colliders, geometry-kit uses, merged buckets, caps, perf, liberation
owner, attribution. District-local metres, 1 unit = 1 m, +x east,
+z south, yaw clockwise from north. Only inter-place distances
compress; object sizes never do. New places (Kent, counties) author
through this shape — reusable kits underneath, local identity on top,
never a copy-pasted street with a sign change (`PLACE_AUTHENTICITY.md`).
`CBDistrictTemplate.makeDistrict(spec)` already normalises to this
shape with house-rule defaults; the schema is that shape written down
so packs from any AI can be validated before graft.

## 3. Playable swap contract (the v61 build)

Lifecycle per district: `unloaded → preloading → active → suspended`
(one previous district kept warm; interiors warm-cache last 2, §6).

1. **Preload by geography**: hero within gate `preloadM` (default 25 m)
   of an open gate → build/warm far district buckets off the critical
   path. The crossing itself allocates nothing.
2. **Swap on crossing**: hero crosses the gate plane →
   `swapTo(id, viaGateId)` / `exitDistrict()`. Seamless semantics:
   no prompt, no fade, no bottom UI, 900 ms anti-bounce cooldown,
   re-entrancy guard. Grey-locked gates refuse with a top notice
   (West Hill gate is the test case).
3. **Host hooks, all five, in order** — `gateCoreSpawns` (stop the other
   district's enemies simulating here; closes debt 1), `cullDistrict`
   (exterior of inactive district culled, not just hidden behind fog),
   `teleportHero` (land just inside the authored gate at
   `district.entry`; retires the Stade proof spawn, debt 3),
   `setHudDistrict` (banner + north-up minimap from the district data;
   closes debt 2), `syncLiberation` (read the single quest/save owner,
   e.g. `CB28.state()`; never fork state).
4. **Swap report is the gate**: every swap returns a report naming each
   step; `report.unwired` must be **empty** before this ships as
   "district swap", and `geometryMode` may only become `"playable-3d"`
   when full-pocket geometry is built, entry is at the authored gate,
   and unwired is empty. Until then the honest string stays.
5. **Save/reload**: save carries `districtId` + local position (+
   `interiorId` if indoors); reload restores in that district/interior.
   Save keys versioned (`cbNN-…-v1`), validated on load.
6. **Rollback**: `?district=proof` (or equivalent flag) falls back to the
   v29 proof pocket delegate for one version, so a bad graft is a flag
   flip, not a revert. Remove the flag once Neil's A07 verdict passes.

Graft order (per Lane A): copy current build to the next version file
(never overwrite; version number is FRONT's/Neil's), inline Lane A
overlay then interior-instance overlay before `</body>`, after
CB28/CB29District/CB30Doors (all idempotent, order-safe), wire hooks,
trigger from geography not UI, then build buckets (§5) and only then
`registerDoors({confirmFullPocket:true})` — full-pocket door coords do
not match the proof pocket offset, so blind registration would spawn
leaves in wrong places.

## 4. Liberation (per-area grey → colour)

- Sub-area states `grey 0 / contested 0.45 / freed 1`, read live from
  the single owner (`CB28.state()` for Hastings); geometry never owns
  or forks quest/save state. Objective events call the same
  `CB28.hooks.*` the panel buttons call.
- Colour returns **per freed sub-area only**; the next area stays grey.
  Hastings: `z2_george_high`, `z2_stade`, `z2_all_saints` liberate
  independently; West/East Hill, cliff railway and Pier backdrop are
  `greyLocked` — forced grey regardless of owner state.
- Implementation upgrade for v61: recolour via per-bucket
  `uLiberation` uniform / instance colour (`liberationUniform: true`
  in schema), **not** the v29 bucket rebuild on state change, so
  freeing an area never hitches. Buckets split by sub-area × material
  class precisely to make this possible. Freed dressing is data
  (`subAreas[].colour` / `onFreed`): lit windows, boats launched,
  lamps/signal return, wet shingle specular first on the coast.
- Resistance trust (Hostile→…→Lampkeeper) sits beside liberation and
  owns door locks (§6); armband pocketed in grey areas, worn when freed.

## 5. Geometry kits

Kits are parameterised merged/instanced builders; a district declares
`kits[]` uses (kit id, target bucket, instance count, params, sub-area).
Seeded variation (height, roof pitch, window rhythm, palette jitter) —
sporadic/non-uniform, never repeating wallpaper. Primitive costs
measured on v28: box 12, cone 20, cyl 40, sphere 140 tris; spheres rationed.

| Kit | Builds | Key params / truth |
|---|---|---|
| `ground-street` | roads, pavements, kerbs ≤0.15 m, setts | street polylines + widths; wider streets, real pavements |
| `beach-sea` | berm, wet band, sea, groynes | §8 material; ≤3 calls total |
| `terrace-row` / `cottage-row` | George/High weatherboard + flint cottages | storeys, bay rhythm, tarred vs painted |
| `net-shop-row` | Hastings hero landmark: 10 tarred towers 7.8–10.4 m, plank seams, hoist beams, boarded→lit windows | identity kit — **never reused in Kent** |
| `half-timbered-row` | All Saints row | jettied upper floors |
| `church-tower` | 18 m + spire, clock, lancets | landmark silhouette |
| `cliff-railway` | incline, car, stations | grey-locked backdrop |
| `backdrop-hill` / `pier-distant` | West/East Hill + castle ruin; Pier distant west, dead lamps | always grey; Dot is never rescued at the Pier |
| `boat-hauled` | 6 Stade hulls 7.5×2.6 m, painted only when freed | liberation dressing |
| `stall-row` / `prop-clutter` | fish stalls, crates, nets, bins, lamps | modern generic layer, no logos/plates |
| `twitten` | 2.3 m lanes: steps, washing, bins | shamblers-only, helpers never route here |
| `vehicle-generic` | blank-nose EV hatchback 4.4×1.8 m, delivery scooter | modern world, no badges |
| `beacon-mast` | hybrid Signal Beacon: ancient Flame, modern mast, amber ring when Stade frees | canon dressing |
| `figure-queue` | Dot's Bell muster queue facing water, merged figures, no health bars | never a joke |
| `door-leaf` | 1.981×0.762 m leaf, handle 0.95 m, 1 merged call/leaf | §6 |
| `interior-room` / `interior-furniture` | pocket rooms, dollhouse camera | §6 budgets |

Chunking rule (from `V28_POTATO.md` root cause): **no map-spanning
merged meshes** — their bounding spheres defeat frustum culling and
every triangle submits every frame. Buckets are spatial chunks
(`chunkM` default 32, range 16–48) × material class, tight bounds,
three LOD geometries per chunk (Potato bands §7).

## 6. Seamless doors + interior instances

Doors are data + two callbacks registered with `CB30Doors`
(`SEAMLESS_DOORS.md` standard, encoded as schema consts): approach
3.2 m swing, 0.55 s eased, open 1.85 rad, wary ajar 0.38 rad,
threshold lane half-width 0.95 m, 900 ms cooldown, 1.6 m re-arm,
**bottom prompts never, fade none** for room/shop doors. Trust owns
the lock: open/helper walks straight in; wary = threshold talk on a
**top card** → sway → keeper opens; hostile/sealed/closed refuse on
the top card, never combat, never a lockpick minigame. Enemies stop
at the door; zero silence casters indoors; sanctuary where declared.

Interiors are **separated underneath, seamless on the surface**
(`INTERIOR_INSTANCE_GRAFT.md`): instance = own rooms/NPCs/services/save;
exterior culled inside, interior culled outside; warm cache last 2;
reload indoors restores indoors; validator BFS proves exit reachable
from every room (no soft-lock). Transitions: room/shop instant swap
behind the swing; building/sacred may fade 250–400 ms behind the swing
only with a recorded `transitionReason` (Neil can flip per door, no
rebuild); Stronghold fade + title card, exit = panel Leave (entry still
walk-onto, prompt-free). Budgets: interior ≤45 calls / ≤60k tris,
Stronghold within frame ≤60/≤150k. Pub services (Rested/sleep/drink)
delegate to `CBPubs` when grafted; boss cutscenes mini/big only, low
enemies never (validator + runtime both enforce). Hastings doors in
data: Dot's front door (wary→helper), fish-stall counter, church door
(sealed→open), net-shop repair slot.

## 7. Budgets: Medium ≤60/150k, Potato ≤40/60k

Frame caps are house rules (`RULES.md`, `CROSS_DEVICE_SCALING.md`):
Medium (A07 design centre) **≤60 draw calls / ≤150k visible tris**;
Potato **≤40 / ≤60k**, render scale 0.6–0.75, baked/blob shadows only,
512² atlas. Tier scales fidelity only — never enemy stats, quests,
silence timing, XP/loot, helper behaviour, beach material ID, walkable
band, doors or services.

| Slice of frame (district active, Medium) | Calls | Tris |
|---|---|---|
| District buckets (Hastings plan, §1) | 11 | 59k → **trim to ≤50k** (see below) |
| Hero + party rigs | ≤6 | ≤15k |
| Active enemies (cap 8) + telegraphs | ≤12 | ≤20k |
| NPCs / Dot rig (already in buckets) / crowd | ≤6 | ≤12k |
| FX, glow, rain, points | ≤6 | ≤8k |
| Shadow pass (Medium 512², 1 light; counts!) | ≤8 | ≤20k |
| Headroom / misc | ≤11 | ≤16k |
| **Frame total** | **≤60** | **≤150k** |

Interior/Stronghold frames replace the district slice (exterior
culled), they do not add to it: interior ≤45/60k, Stronghold ≤60/150k.

**Trim note:** the Lane A bucket plan (ground/beach/sea 8k, stade 14k,
george_high 12k, all_saints 8k, glow 2k, backdrop_grey 6k,
props_modern 5k, dot_rig 4k = 59k) sits 1k under the 60k district cap.
v61 geometry build should land ≤50k (backdrop and props are the soft
targets: silhouette decimation, sphere rationing) so liberation glow,
text plates and CC0 atlas have somewhere to go. District cap stays
14 calls / 60k tris in schema; 50k is the build target, not a new cap.

**Potato path** (must be designed in, not bolted on): chunk LOD bands
L0 <22 m / L1 <42 m / L2 <64 m / hidden beyond (2 m hysteresis),
decimation clusters 0.16/0.45/0.9 m, chunk `castShadow` off, far-figure
LOD, rain/Points/glow-far off, budget governor tightening bands if
>39 calls / >58k tris for 2 ticks. Each bucket declares `lod.potatoTris`;
sum + hero/enemies must fit 60k. Same district, same doors, same beach
material — only relief/texture/prop density drop. First Potato
activation cost (~0.4 s headless build) must happen at preload, never
mid-crossing.

## 8. Beach material (playable, truthful)

Declare in data, never per-town code branches; validator fails a
coastal district with no `beach` block or a material contradicting
`BEACH_MATERIALS.md` without a cited `source`.

- **Hastings/Stade: `SHINGLE_FLINT`** storm beach, sea south, timber
  groynes ~12 m spacing, rock ledges at low tide, working shingle
  landing (boats hauled on stones, no sunbathing dressing). **Never sand.**
- **St Leonards Zone 1: `MIXED_TIDAL`** — flint shingle berm + groynes
  at high tide, sand flats only in low-tide state.
- Sand family (`SAND_FINE`/`SAND_DUNE`/`SAND_ROCK`) is for Camber,
  Thanet, Greatstone, Whitby, Swansea etc. — their sand is their
  identity; do not shingle them, do not sand Sussex.
- Access standard: **≥2 ways down, ≥1 step-free**, lateral route along
  the beach, walkable band across tide states, seamless like doors
  (no prompt/fade/bottom UI). Hastings: Stade open shingle (step-free),
  East Parade steps, Rock-a-Nore slipway. Tide is game state, never a
  waiting gate.
- Profile before texture: shingle = steep berm (~1:5) + groyne rhythm;
  sand = gentle wide flat + dune ridge where declared. True-metre
  texture scale (shingle tile 1 m, stones 2–6 cm read at 3 m), CC0
  only with provenance logged, procedural fallback stays. Wet band is
  a system (darker + roughness drop + specular) moving with tide.
  Silence telegraph ring must stay readable on dry shingle, wet
  shingle and sand. Beach ≤3 draw calls merged/instanced, inside the
  district bucket plan. Movement/audio match material (dry shingle
  crunch/slow, wet grips) with a traction floor so the 0.9 s ring
  stays fair.

## 9. Validator rules (schema + cross-field)

JSON Schema enforces shape, enums, consts (door standard, silence
invariant, frame caps) and maxima (district ≤14/60k, interior ≤45/60k,
beach ≤3). The runtime validator (`CBDistrictTemplate.validate()` +
interior validator) must additionally fail on:

1. Entry/gate/door/spawn/waypoint/collider outside bounds; `entry.viaGate`
   and `kits[].bucket`, `doors[].interiorId` dangling references.
2. Bucket sums over district cap; `potatoTris` sum + hero/enemies over 60k.
3. Coastal beach: <2 access routes, no step-free route, no lateral
   route, missing `source`, material contradicting `BEACH_MATERIALS.md`
   (planted sandy Hastings must fail — already tested).
4. Silence caster in twitten/lane/indoors, or arena clearance <6 m, or
   casters present while `caps.silenceCasters = 0` (planted twitten
   caster must fail — already tested). Invariant: 0 HP, no slow,
   main+skill1+move+potion+dodge always, only skills 2–3 lock 2.0 s
   after 0.9 s telegraph (r 2.0 m), potion cleanses, no stack/refresh,
   3 s grace. District code never writes HP/timers/locks.
5. Door/gate with prompt, fade (room/shop) or bottom UI; interior
   transition fade without `transitionReason`; Stronghold ≠1 big boss;
   low enemy carrying a cutscene; sanctuary with combat spawns.
6. Interior room graph with unreachable exit (BFS); helper waypoint
   route through a `helperOk:false` edge (Dot via twittens must fail).
7. Authored hecklers > cap without leash/trigger gating (warn → fail
   once gating data exists); active enemies >8 in any live combination.
8. `geometryMode: "playable-3d"` while swap report `unwired` non-empty.

## 10. Acceptance gate for the v61 graft

- [ ] Schema-valid Hastings + Zone 1 stub; validator + selfTests green,
      including planted-failure cases (sandy Hastings, twitten caster,
      door prompt, single beach access).
- [ ] Walk Zone 1 → Hastings through the seafront gate and back,
      joystick only @740×360: no tap, no prompt, no fade, no bottom UI;
      HUD/minimap say Hastings; no Zone 1 enemies/colliders inside.
- [ ] Swap report `unwired = []`; entry at authored gate; proof-spawn
      delegate retired or flag-gated.
- [ ] Doors: Dot wary→helper, church sealed→open, counter, repair slot;
      walk in/out, turn straight back out, reload indoors restores.
- [ ] Liberation independence: Stade freed / George contested /
      All Saints grey in one screenshot; hills grey; no rebuild hitch.
- [ ] Beach: 3 ways down, step-free route, lateral walk, shingle reads
      as shingle HUD-hidden; tide change never gates progress.
- [ ] Budgets measured (not claimed): Medium frame ≤60/≤150k and
      Potato ≤40/≤60k in Hastings, in an interior, and mid-swap;
      screenshots 740×360 + 915×412 + portrait gate.
- [ ] Silence regression green; quest-chain regression green; base
      build hash unchanged; credits keep "© OpenStreetMap contributors".
- [ ] **Neil A07 phone verdict** on swap feel, net-shop silhouette,
      twitten width, Stade arena readability, panel/label clutter.
      Headless is smoke only. Nothing hosted without Neil.

## 11. Honest limits

This lane produced **docs + schema only**; no build was edited and no
geometry was built or measured. Full-pocket geometry, host-hook wiring,
district camera pass, CC0 atlas/text plates and Potato full-pocket
measurement remain FRONT integrator work. Coordinates are authored
pocket data (junction-true, compressed distances), not surveyed; OSM
facts credited, no imagery traced. Graphics remain merged-primitive
stylised-real, not AAA/hyperreal. Open Neil decisions carried from
source docs: interior fade policy per kind, first pub identity,
Camber sand-contrast set-piece. Defaults above follow the docs'
recommendations; Neil's word overrides any of it.
