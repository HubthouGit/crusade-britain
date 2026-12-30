# Crusade Britain — MODELLING STREETS: width, pavements, kerbs & crossings

For Neil (boss, final word), the graphics lead and every build team that
touches a street. 2026-12-30. £0, licence-clean, canon untouched,
**no game files edited by this document** — this is the construction spec
to adopt, adapt or reject with Neil's approval.

**Neil's directive this spec serves (v21 screenshot):** streets wider,
with actual pathways/pavements and roads — not one flat strip with
houses either side. A street must read, at a glance on his phone, as:
building → pavement → kerb → road (with markings/bays) → kerb →
pavement → building.

Companions: `STREET_LAYOUT.md` (Zone 1 geography/junction order),
`MODELLING_ENVIRONMENT.md` (sculpted ground, spline ribbons, profiles),
`PLACE_AUTHENTICITY.md` (every place recognisably itself),
`GRAPHICS_BIBLE.md` / `GRAPHICS_SWARM_ENVIRONMENT.md` (telegraph
readability, ≥6 m clear ground for silence rings), `PERF_CHECKLIST.md`
(phone budgets: ≤60 draw calls, ≤150k visible tris, aim 80–120k).

---

## 1. The thesis: compress length, never width

The narrow feel comes from compressing everything. Fix it with one rule:

> **Street lengths compress ~3:1 (per `PLACE_AUTHENTICITY.md`).
> Street widths stay 1:1 real, with pavements exaggerated +10–20%
> for phone readability.**

A real British residential street is 11–13 m building-to-building; a
seafront A-road with parking and a cycle lane is 16–18 m before the
promenade. Those widths are also exactly what fair combat needs (§7),
so realism and gameplay pull the same way for once. The cost is zone
footprint: wider streets mean fewer/shorter building rows per zone or a
bigger zone, **not** narrower streets. If footprint must shrink, shorten
street lengths and cut a side street — never shave the pavement.

Scale locks (from `MODELLING_ENVIRONMENT.md`, restated for streets):

| Convention | Value |
|---|---|
| Units | 1 unit = 1 metre, Y up, sea = south (+Z) in Zone 1 |
| Hero height / shoulder / collision radius | 1.8 m / ~0.55 m / 0.35 m |
| Car (parked, cover prop) | 4.4 m long × 1.8 m wide × 1.45 m high |
| Front door | 0.9 m wide × 2.04 m high (scale check in every shot) |
| Silence telegraph | r2.0 m honest ring, 0.9 s wind-up (bible §7) |
| Minimum clear readable ground for a caster | ≥6.0 m wide, prefer ≥7.2 m (§7) |

Every dimension below is in metres. "Clear width" means unobstructed
walkable width after bins, lamps, signs and parked-car mirrors — the
number that matters for movement and combat, not the painted number.

---

## 2. Street cross-sections (the spec)

Five street types cover Zone 1 and most future towns. Build these as
spline-swept profiles (§9); a new town changes materials, furniture and
names, not the arithmetic.

### Type A — Seafront main road (Grand Parade / Marina / Eversfield Place, A259)

Building line (north) → promenade (south). Total **16.6 m**, then the
promenade section (§5) on top of that.

```
[stucco terrace]
 3.2  north pavement   (2.6 clear + 0.6 furniture strip at kerb)
 0.15 kerb + 0.30 channel/gutter (inside the 2.2 bay, see §3)
 2.2  parking bay      (parallel bays, gaps at crossings/driveways)
 3.4  traffic lane westbound
 3.4  traffic lane eastbound     carriageway running width 6.8
 1.8  cycle lane       (south side, sea side — where riders want to be)
 2.6  south pavement   (2.2 clear; lamps/shelters in furniture strip)
[promenade §5 → Bottle Alley → beach → sea]
```

- Why: this is the hero vista and Dot's route east. 6.8 m of running
  carriageway + intermittent parking gaps = the widest fair-fight lane
  in the zone; a silence caster is fair anywhere on it.
- Bus stop cage on the north side near Warrior Square: 10.0 m long
  (compressed from 12–15 m real) × 2.5 m, yellow cage marking, shelter
  on the pavement furniture strip, never in the 2.6 clear width.
- No central reservation, no dual carriageway — Grand Parade is a
  single two-lane coast road with parking; that *is* the authenticity.

### Type B — Main shopping street (London Road)

Total **15.1 m** building-to-building.

```
[shops]
 3.0  pavement  (2.4 clear — shopfront browsing + hero/NPC passing)
 2.0  parking/loading bays (one side at a time, alternating blocks)
 3.3  traffic lane
 3.3  traffic lane              carriageway running width 6.6
 1.5  cycle lane (advisory, dashed white line)
 3.0  pavement  (2.4 clear)
[shops]
```

- Where bays are absent on a block, that 2.0 m returns to clear
  carriageway (8.6 m clear) — use those blocks for caster fights.
- Shopfront spill (A-boards, crates, café chairs) lives in the outer
  0.6 m of pavement only. Clear width never drops below 1.8 m (§6).

### Type C — Residential / indie-shops street (Norman Road, Kings Road)

Total **12.0 m** (Norman Rd) to **12.3 m** (Kings Rd) building-to-building.
This is the street type that felt most cramped; 12 m with real
pavements both sides is the fix, and it is still honestly "narrow
terraced street" next to Type A's 16.6 m.

```
Norman Road (12.0):
[terrace/shops]
 2.2  pavement (1.8 clear min; hedges/walls at back edge)
 1.9  parking bay (intermittent — see gaps rule below)
 3.8  running lane (single shared lane between parked rows)
 1.9  parking bay (intermittent)
 2.2  pavement (1.8 clear min)
[terrace/shops]

Kings Road (12.3): pavements 2.4 both sides, parking one side only
(2.0), carriageway 5.5 two-way. Steps at the London Road end are a
real feature — keep them, 3.0 m wide, with a ramp beside (§5).
```

- **Parking gaps rule (combat + looks):** bays are never a solid wall
  of cars. Pattern per 20 m block: 3 cars (3 × 5.0 m bays), then a
  5.0 m gap (driveway, dropped kerb, or just empty bay). Gaps are
  dodge pockets, LOS breaks and crossing desire lines. On the
  designated fight stretch of Norman Road, drop parking on one side
  entirely → 5.7 m clear carriageway, caster-legal at the junction end.
- Front gardens/hedges sit **behind** the pavement back edge, never
  eating into it. Driveway = dropped kerb (§3) crossing the pavement,
  car on the drive, not on the pavement.

### Type D — Market lane (Mercatoria / Market Street) — the deliberate exception

Total **7.2–8.4 m**. One narrow lane is good design *if* it is a choice,
not the default: shortcut, ambush, stalls as cover.

```
 1.8  pavement one side only (or shared-surface sett strip)
 3.6  carriageway / shared lane
 1.8–3.0  stall pitch zone (stalls 2.0 deep, 1.4 min clear behind)
```

- **No silence caster in Type D, ever** (existing rule in
  `STREET_LAYOUT.md`): 3.6 m clear cannot host an r2.0 ring plus an
  escape. Shamblers/hecklers only, pinch points ≥3.0 m clear.
- Surface change sells it: setts/cobbles or brick paviors, not asphalt.

### Type E — Garden square perimeter (Warrior Square)

```
[stucco terraces] 2.5 outer pavement | 5.5 one-way carriageway |
2.5 garden-side pavement | railings | gardens (§5)
```

Total perimeter corridor **10.5 m** plus the gardens themselves.
One-way, slow, parked cars on the terrace side only, so the garden
side stays a clean promenading pavement facing the railings.

### Summary table

| Type | Where | Pavements | Carriageway clear | Parking | Cycle | Total |
|---|---|---|---|---|---|---|
| A Seafront | Grand Parade/Marina | 3.2 + 2.6 | 6.8 | 2.2 one side | 1.8 | **16.6** |
| B Main street | London Road | 3.0 + 3.0 | 6.6 | 2.0 alternating | 1.5 | **15.1** |
| C Residential | Norman/Kings Rd | 2.2–2.4 both | 3.8–5.5 | 1.9–2.0 intermittent | — | **12.0–12.3** |
| D Market lane | Mercatoria | 1.8 one side | 3.6 | — | — | **7.2–8.4** |
| E Square edge | Warrior Square | 2.5 + 2.5 | 5.5 one-way | terrace side | — | **10.5 + gardens** |

Future towns reuse A–E with local materials: Edinburgh Old Town is
Type D closes off a Type B ridge street in sandstone setts; a mill
town is Type C in dark brick with a canal towpath (§5 path widths);
London is Type A/B scaled up a storey, not widened further.

---

## 3. Kerbs, channels and dropped kerbs (the detail that sells it)

The kerb is the single cheapest "real street" signal: a 12 cm step
with a light-catching bevel, a dark channel line, and pavement slabs
above asphalt. Model it as part of the swept profile, never as a
texture stripe on flat ground.

| Element | Dimension | Notes |
|---|---|---|
| Kerb upstand (pavement above road) | **0.12 m** (real 0.10–0.15) | Hero steps up/down it; no collision, just height |
| Kerb stone width | 0.15 m | Granite-grey, lighter than asphalt |
| Kerb top bevel/worn radius | 0.02 m | Catches light; un-bevelled = CG-sharp (env doc §1) |
| Channel/gutter | 0.30 m wide, 0.03 m below carriageway | Dark wet strip + drain grates every ~15 m |
| Pavement crossfall | 1:40 (2.5%) toward kerb | 2.2 m pavement drops ~0.055 m back-to-kerb |
| Road camber | Crown 0.08–0.12 m at centre, ~2% fall each way | Telegraph rings must still read on camber (§7) |
| Pavement slabs | 0.9 × 0.6 m grid, joints 0.01 m dark lines | In texture/atlas, **never** per-slab meshes (§9) |
| Back-of-pavement edge | 0.10 m margin strip against wall/hedge | Stops slabs colliding visually with facades |

**Dropped kerbs** — where the kerb ramps flush; players read these as
"cross here / driveway here" without a tutorial:

| Kind | Width | Detail |
|---|---|---|
| Pedestrian crossing | 1.8 m (min 1.2) | Flush to 0.005 m lip; splayed wing stones 0.6 m each side; tactile blister paving 0.4 m deep × full width, set 0.4 m back from kerb face |
| Driveway | 2.8–3.6 m | Same flush profile, no tactile; pavement slabs continue across (vehicle crossover) |
| Tactile colour | Red at controlled (zebra/pelican), buff at uncontrolled | Real UK convention; also a gameplay colour cue — keep it |

Every junction arm, every zebra, and at least one mid-block dropped
pair per 40 m of Type A/B street (desire line to the shops opposite).
Dropped kerbs come in **pairs, aligned** across the road — a dropped
kerb facing a full-height kerb opposite looks broken because it is.

---

## 4. Road markings, crossings and bays

Markings are worn white/yellow paint in the ground atlas or merged
decal quads (§9) — faded and cracked in the grey state, repainted
bright on liberation, but **never** so faded the street stops reading
as a street. Minimum paint width 0.10 m (≈3 px on Neil's phone at
normal camera, §8); anything thinner is noise, not detail.

| Marking | Dimension | Where |
|---|---|---|
| Centre line | White dashes 0.10 wide, 2.0 dash / 4.0 gap (hazard: 4.0/2.0 near junctions) | Types A, B; absent on C/D (too narrow, real) |
| Edge-of-carriageway line | 0.10 white, continuous | Type A only, outside cycle lane |
| Cycle lane | 0.10 white (solid Type A, dashed advisory Type B) + bicycle symbol every ~20 m | §2 |
| Double yellow lines | Two 0.10 yellow, 0.10 gap, 0.25 from kerb face | Junction corners, crossings approaches, Type D |
| Parking bays | White 0.10 outline, bay 5.0 long × 2.0–2.2 wide | Types A/B/C; end ticks + corner ticks, not full boxes every bay (cheaper, still reads) |
| Disabled bay | 3.6 wide incl. 1.2 hatched side zone, wheelchair symbol | 1 per main street — authenticity + story dressing |
| Bus stop cage | Yellow 0.10 outline, 10.0 × 2.5, "BUS STOP" text | Type A/B, §2 |
| Give-way | Double dashed white 0.30 + triangle | Side-street mouths onto A/B |
| Stop line | 0.30 white across lane | Signalised junction (London Rd × Grand Parade) |
| Direction arrows / "LOOK RIGHT" | Painted at crossings | Cheap authenticity; generic text only |

### Zebra crossings (the set-piece crossing)

- Crossing width (along road) **3.0 m** Type B/C, **3.6 m** Type A.
- Longitudinal white stripes **0.6 m wide, 0.6 m gaps**, spanning the
  carriageway (not across parking bays — bays break for the crossing).
- Zig-zag approach markings both sides, ~10 m each approach
  (compressed from real ~18 m), double yellow through the zig-zags.
- **Belisha beacons**: striped pole 2.9 m, amber globe Ø0.3 m flashing
  (emissive pulse, no dynamic light). Grey state: one beacon dead/
  flickering; freed: both steady-flashing. Instant British read.
- Dropped kerbs + red tactile both sides (§3), aligned with stripes.
- Placement: Warrior Square south entrance across Grand Parade
  (the money shot: square → zebra → promenade → sea), London Road at
  Kings Road, Norman Road mid-block by the shops. One zebra per
  ~60–80 m of main street is plenty at game compression.
- Optional raised table at the Warrior Square zebra: carriageway
  ramps up 0.075 m to near-pavement level across the crossing —
  reads as a civic threshold and flattens the fight ground (§7).

### Junctions

- Corner kerb radius: **4.5 m** residential (C/D), **6.0 m** main (B),
  **7.5 m** seafront (A). Tight corners = old British town; huge
  radii = retail park. Fillet the pavement corner with the profile
  sweep, tactile + dropped kerb on each arm.
- Junction box (the open asphalt where streets cross) is a designed
  fight space: keep it prop-free, markings only. London Rd × Kings Rd
  junction clear area ≈ 11 × 9 m — the first fair caster arena
  (already the spawn plan in `STREET_LAYOUT.md`).
- Street-name plates on corner buildings at eye height (1.8–2.2 m):
  Norman Road, Kings Road, London Road, Warrior Square, Grand Parade.
  Real names, generic plate design, no logos.

---

## 5. Paths: Warrior Square, promenade, Bottle Alley

Pedestrian-only sections follow the same rule: a real width, a real
edge, a reason to be that wide.

### Warrior Square Gardens

Compressed garden ≈ **36 m wide (E–W) × 52 m long (N–S)** — visibly a
square, longer than wide, terraces E/W/N, open to Grand Parade south.

| Element | Dimension |
|---|---|
| Perimeter path (inside railings) | 2.5 m, bound gravel/asphalt, edged with 0.10 m stone kerb strip flush |
| Axial main path (S entrance → bandstand → N gate) | 3.0 m |
| Diagonal secondary paths | 2.0 m |
| Bandstand apron | Ø 11 m paved circle, bandstand Ø 6 m, steps 0.15 rise × 0.35 tread, walkable |
| Lawn panels | Between paths; **central lawn clear diameter ≥14 m** prop-free = set-piece arena |
| Railings | 1.1 m high on 0.3 m dwarf wall; gates 3.0 m (S, axial), 2.0 m (side gaps — arena never fully trapped, per street layout) |
| Statue plinth (Queen Victoria type, generic) | 2.2 × 2.2 m base, on axial path edge, not blocking it |
| Benches | On path edges facing lawn, 1.8 m long, never narrowing path clear width below 1.8 m |
| Trees | In lawn panels ≥2.0 m from path edge; canopy lifted to 2.4 m so iso camera sees under/through |

### Promenade (upper)

Total **8.0 m** from south pavement edge to sea railing:

```
 1.0  furniture strip (shelters 3.6 × 1.5, lamps, bins, beach-hut backs where present)
 3.5  walking promenade (large slabs 1.2 × 0.9, the social lane)
 2.5  shared cycle/walking lane (surface tint change + symbols, no kerb — flush band)
 1.0  railing strip (Victorian railings 1.1 m, lamps every 12 m, steps/ramps down)
```

- Shelters face the sea, backs to the road, spaced ~30 m, never
  blocking the axial view from Warrior Square zebra to the pier.
- Beach steps down at Warrior Square and London Road axes: 3.0 m
  wide; ramp alternative 3.0 m wide at 1:12–1:15 with handrail.
  Steps/ramps are walkable routes, not decoration — Dot's route and
  shambler beach spawns use them (`STREET_LAYOUT.md`).

### Bottle Alley (lower covered promenade)

The unmistakable St Leonards section: covered walkway under the
promenade edge, arches to the beach, running east toward Hastings.

| Element | Dimension |
|---|---|
| Clear width under arches | **3.6 m** (hero + 2 shamblers abreast; heckler lane, no caster — roof + width) |
| Arch rhythm | Bay every 4.5 m; pier 0.6 m wide between openings |
| Arch opening | 3.9 m wide × 2.7 m high to springing, shallow segmental arch |
| Headroom | ≥2.6 m clear everywhere (hero 1.8 + weapon swing) |
| Floor | Slabs, slight fall 1:60 toward beach side drainage channel 0.2 m |
| Beach-side edge | Low wall/railing gaps at steps every ~30 m; groynes beyond |

Camera note: Bottle Alley is a covered lane under an iso-leaning
camera — the prom slab above it must fade/cut away when the hero is
underneath (standard roof-cutaway), or the lane is unplayable. Spec
the cutaway with the section, not after it.

---

## 6. Furniture, props and clear-width discipline

Props sell the place; props in the walkway sell frustration. Rules:

- **Furniture strip:** lamps, signs, bins, postbox, phone box live in
  the outer 0.6 m of pavement (0.45 m from kerb face to column
  centre). Lamp spacing: 18–25 m Types A/B (modern curved), 12 m
  promenade/square (Victorian), staggered both sides on B, single
  side on C.
- **Clear-width floor:** pavement clear ≥1.8 m everywhere on a main
  route (two bodies pass: hero 0.55 + NPC 0.55 + margins); absolute
  pinch ≥1.5 m for ≤2 m length (lamp + hedge) off-route only.
  Any prop placement that breaks this moves or goes.
- **Prop gaps in fight space:** ≥1.4 m between cover props (cars,
  stalls, shelters) so the hero can always slip through; no dead-end
  pocket deeper than 2.0 m without a second exit in an arena.
- Wheelie bins: 0.58 × 0.72 m footprint, against back edge/hedge,
  in ones and twos, sporadic — never a uniform row (Neil's taste).
- Parked cars: mirrors fold into the bay width; car body 1.8 m in a
  2.0–2.2 m bay leaves the pavement untouched. Cars are solid cover;
  their collision is one AABB each, aligned to bay angle.

---

## 7. Combat fairness: width is a mechanics stat

Street width decides which enemies are fair where. These numbers bind
level design, not just modelling:

| Requirement | Dimension | Derivation |
|---|---|---|
| Silence caster space | **≥6.0 m clear width, prefer ≥7.2 m** | Ring r2.0 (Ø4.0) + hero radius 0.35 + dodge margin: hero at ring centre must exit 2.35 m and land somewhere legal, in any direction, inside 0.9 s |
| Melee pack lane | ≥4.5 m clear | Hero + 2 shamblers abreast (3 × ~0.9 m fighting width) + separation steering room |
| Heckler corridor | LOS breaks every 12–18 m | Parking gaps, shelters, stall ends; a 40 m unbroken sightline is a shooting gallery, not a street |
| Telegraph ground | Flat-ish, low-noise, mid-tone | Camber ≤2% and slab joints are fine; no ring may fall across a kerb step, stall shadow line or zebra stripes *by spawn design* — if it can, move the spawn, not the ring |
| Arena centres | Prop-free Ø ≥10 m (junctions), ≥14 m (square lawn) | Existing rule: no clutter in arena centres |
| Spawn exclusion | Never <6 m behind hero, never in Type D for casters, never on beach | Per `STREET_LAYOUT.md` |

Where each type lands: **A/B carriageways and all junctions** =
caster-legal. **C** = caster only at junction mouths and the
parking-free fight stretch (5.7 m clear + pavement escape = legal);
mid-block between parked rows (3.8 m) is shambler/heckler ground.
**D and Bottle Alley** = never caster. **Warrior Square lawn and
promenade** = caster-legal, best telegraph visibility in the zone.

Dodge-ring readability on real surfaces: violet silence ring and red
slam ring must read on asphalt, slabs, zebra stripes, setts, lawn and
prom slabs, at liberation 0 / 0.5 / 1, wet and dry. Test matrix in §10.
If a surface fails, darken/lighten the surface — telegraphs are exempt
from grade and quality scaling, always.

---

## 8. Hero scale and camera readability

- At the normal iso-leaning camera the ground span across a 740 px
  landscape phone screen should be **~22–26 m** (≈30 px per metre).
  Consequences: 0.10 m paint ≈ 3 px (minimum legible), kerb upstand
  0.12 m reads by its light/shadow line not its height, a 2.2 m
  pavement ≈ 66 px of clear walking band, hero 1.8 m ≈ 55 px tall
  projected (foreshortened) — small but silhouetted. If a build's
  camera shows >30 m across, markings and kerbs vanish and streets
  feel flat again no matter how wide they are modelled; pull the
  camera in before widening anything further.
- Width hierarchy must survive the camera: Type A (16.6) visibly
  grander than C (12.0) visibly grander than D (7.2). Screenshot all
  three at the same camera; if they read the same, the widths — or
  the camera — are wrong.
- Buildings frame, not crush: terrace height 9–12 m (3–4 storeys +
  roof) against 12 m street = classic British enclosure; seafront
  stucco 12–15 m against 16.6 m + promenade = grand but open to sea.
  Camera-side buildings fade/cut when they occlude the hero's street.
- Every screenshot scale-check: hero next to a 2.04 m door, a 1.45 m
  car roof, a 1.1 m railing, a 2.9 m Belisha pole. If any reads wrong,
  the street will too.

---

## 9. Construction and phone budgets

Build method (per `MODELLING_ENVIRONMENT.md` §3): **spline-swept
profiles** for every street — centreline + cross-section profile
(pavement / kerb / channel / carriageway / kerb / pavement as one
profile with camber and crossfalls baked in), junction fillet patches
where profiles meet, markings as merged decal quads or atlas paint
with polygon offset. Collision from the same data: street corridor
AABBs + prop AABBs + kerb height as a ground-height step, never mesh
collision.

| Budget | Street allowance | How |
|---|---|---|
| Draw calls | **≤6 for all streets in view** | 1 merged road/pavement/kerb mesh per chunk (20–30 m), 1 markings mesh, 1 tactile/yellow mesh, instanced lamps/bins/cars (1 call each type) |
| Triangles | **≤8–12k visible for streets/paths** | Profile sweep: ~14 profile points × segment every 2 m ≈ 28 tris per 2 m per street; kerb bevel is 2 of those points — affordable, keep it |
| Textures | 1 ground atlas ≤1024² shared with terrain | Asphalt, slabs, setts, kerb granite, tactile, paint colours as atlas cells; world-scale UVs (1 unit = 2–4 m) |
| Instances | Lamps, bins, bollards, drain grates, parked cars, railings (2 m panels), Bottle Alley arches | `InstancedMesh`, per-instance colour for liberation/grey variants |
| LOD | Markings fade beyond ~60 m; far chunk = flat profile, no bevel points | Fog = cull distance (~140 m far plane) |
| Forbidden | Per-slab meshes, per-kerbstone meshes, unique materials per street, dynamic lights for Belisha/lamps | Emissive + decal light pools only |

Grey → colour liberation on streets: grey = faded/cracked paint,
one dead Belisha, boarded shelters, litter scatter, puddle-dark
asphalt; freed = repainted markings (same geometry, atlas cell swap /
vertex-colour lerp), beacons flashing, shelters repaired, bunting
across Norman Road. Liberation changes **finish, never width** — a
street must not change its combat geometry when freed.

---

## 10. QA gates (before claiming "streets fixed")

- [ ] Cross-section audit: measure Types A–E in-engine against §2
      table; pavements both sides on A/B/C/E, kerbs modelled (not
      painted), totals within ±0.2 m.
- [ ] Walk test: hero walks every pavement end-to-end without
      clipping furniture; clear width ≥1.8 m verified at tightest
      pinch; dropped kerbs align in pairs at every crossing.
- [ ] Camera test at 740×360 and 915×412: ground span 22–26 m;
      0.10 m markings legible; Type A vs C vs D width hierarchy
      obvious in same-camera screenshots, HUD hidden.
- [ ] Fairness test: silence ring spawned at every caster-legal spot
      (§7) is dodgeable in ≥3 directions; no caster spawn exists in
      Type D / Bottle Alley / mid-block Type C; rings readable on
      asphalt, slabs, zebra, setts, lawn, prom at liberation 0/0.5/1.
- [ ] Place test (Neil's test): HUD-hidden shot of Grand Parade zebra
      → promenade → Bottle Alley → sea reads "St Leonards" to someone
      who knows it; Norman Road reads indie-shops terraced street,
      not seafront, not suburb.
- [ ] Perf test: streets ≤6 draw calls / ≤12k tris in worst view
      (junction + square + prom); total scene inside ≤60 calls /
      ≤150k tris on A07-class settings; FPS counter in shot.
- [ ] Grey/freed pair from same camera on one street: width identical,
      finish transformed, telegraphs readable in both.
- [ ] Neil's phone verdict is the gate that counts; headless shots
      are a smoke test only.

---

## 11. Build order and open decisions

**P0 (the v21 fix):** widen to §2 totals; pavements both sides with
modelled kerbs/channels; parking bays with gaps rule; centre/edge/
yellow markings; one zebra (Warrior Square → promenade) with Belisha
beacons and dropped kerbs. This alone changes the screenshot.

**P1:** remaining crossings, tactile paving, bus stop cage, cycle
lanes/symbols, junction fillets + name plates, Warrior Square paths/
apron, promenade bands, Bottle Alley section + roof cutaway.

**P2:** drain grates, disabled bay, raised zebra table, driveway
crossovers, liberation repaint variants, litter/weed scatter breaking
every straight edge longer than ~10 m.

**Open decisions for Neil:**

1. Wider streets grow the zone footprint ~30–40% across. Accept a
   bigger Zone 1 (longer walks between fights), or shorten street
   lengths further to compensate? (Widths stay either way.)
2. Parking both sides on Norman Road (authentic, 3.8 m running lane)
   vs one side on the fight stretch (fairer, 5.7 m clear)? Spec
   recommends the latter; boss decides.
3. Cycle lane on Grand Parade sea-side (spec) vs omitted for a wider
   promenade? Real seafront has cycling on the prom; either reads
   true, but not both at full width inside budget.
4. Raised table at the Warrior Square zebra — civic threshold and
   flat arena, or keep the kerb step for the classic crossing feel?

---

**Bottom line:** a Crusade Britain street is a measured cross-section,
not a gap between houses — 16.6 m seafront, 15.1 m main street,
12.0 m terraced street, pavements both sides, 0.12 m kerbs, dropped
kerbs and zebras where people actually cross, parking in bays with
gaps, and clear widths that make the silence ring fair. Compress the
length, keep the width, and St Leonards reads as St Leonards from the
ground up. £0, licence-clean (OSM facts only, credited), Neil's
screenshot is the gate.
