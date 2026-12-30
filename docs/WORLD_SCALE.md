# WORLD SCALE — Crusade Britain true-metre scale bible

**Neil's directive:** stick to actual proper aspect ratios and proportions —
people first (average UK man ~5'9", average woman, etc.), then
proportionally correct *everything*: cars, police cars, lampposts, houses,
all world built objects.

**Status:** modelling law for v22/v23 and every zone after. £0, research only,
no game files edited by this document. Supersedes any conflicting figure in
older modelling docs (see §11 audit flags). Companion docs:
`CHARACTER_MODELS.md`, `MODELLING_SWARM.md`, `MODELLING_STREETS.md`,
`MODELLING_HOUSES.md`, `MODELLING_PROPS.md`, `GRAPHICS_BIBLE.md`.

---

## 0. The one rule

**1 unit = 1 metre. Everything modelled at true size. Only distances
between places compress — never the size of a person, door, car or house.**

- Street *lengths* may compress ~3:1 so a zone fits a phone session.
- Street *widths*, building heights, vehicle sizes, furniture: **1:1 real**.
- If something must be exaggerated for readability (hero silhouette, Beacon
  flame, telegraph ring), it is named in §10 as a deliberate exception with a
  cap. Everything not listed there is true size.
- Every model is checked against the **1.76 m measuring man** and the
  **1.98 m front door** before export. Those two are the game's rulers.

---

## 1. People — official UK figures

Neil was right: the average man is about 5'9".

| Source | Men | Women | Notes |
|---|---|---|---|
| Health Survey for England 2024 (NHS England, measured, adults 16+) | **175.8 cm (5'9.2")** | **162.1 cm (5'3.8")** | Latest measured national figures; England, not whole UK — Scotland/Wales/NI run own surveys, values very close |
| Health Survey for England 2022 (measured) | 176.2 cm (5'9.4") | 162.3 cm (5'3.9") | Face-to-face measurement resumed |
| Health Survey for England 2019 (measured) | 175.5 cm | 161.7 cm | Last clean pre-pandemic measurement |
| Young adults age 19, UK 2019 (NCD-RisC modelled) | 178.2 cm (5'10") | 163.9 cm (5'5") | Younger generation taller; all-adult average includes older, shorter cohorts |

**Game anchors (use these exact numbers):**

- **Measuring man: 1.76 m.** **Measuring woman: 1.62 m.** Gap ≈ 14 cm.
- Younger characters (20s–30s) trend +2 cm over the all-adult average;
  older characters trend −2 to −5 cm. Age is visible in height before any
  face detail is.
- Nobody in the cast is a clone: every named character gets an individual
  height in §3, spread across the real distribution (roughly 1.55–1.90 m
  for adults, with outliers earned by character, not by class power).

### 1.1 Body proportions (the aspect ratios Neil asked for)

Realistic adult canon: **7.5 heads tall** (8 heads is the idealised drawing
canon; 8.5+ is superhero — banned here, this is ordinary Britain).
Head height = crown to chin.

| Landmark / measure | Ratio | 1.76 m man | 1.62 m woman |
|---|---|---|---|
| Head height | height ÷ 7.5 | 0.235 m | 0.216 m |
| Eye line above ground | ≈ height − 0.12 m | 1.64 m | 1.50 m |
| Chin | 1 head down | 1.52 m | 1.40 m |
| Shoulder line (acromion) | ≈ 0.82 × height | 1.44 m | 1.33 m |
| Nipple/chest line | 2 heads down | 1.29 m | 1.19 m |
| Navel | 3 heads down | 1.05 m | 0.97 m |
| Crotch / pubic bone | **half height** | 0.88 m | 0.81 m |
| Knee | ≈ 0.28 × height | 0.49 m | 0.45 m |
| Ankle | ≈ 0.04 × height | 0.07 m | 0.06 m |
| Shoulder width (deltoid to deltoid) | men ≈ 2 heads; women ≈ 1.75 heads | ≈ 0.47 m | ≈ 0.38–0.42 m |
| Hip width (widest) | men ≈ 1.5 heads; women ≈ 1.65 heads | ≈ 0.35 m | ≈ 0.36 m |
| Arm span fingertip–fingertip | ≈ height (+0–4%) | ≈ 1.76–1.82 m | ≈ 1.62–1.66 m |
| Hand length | ≈ face length (chin–hairline) | ≈ 0.19 m | ≈ 0.17 m |
| Foot length | ≈ head height | ≈ 0.26–0.28 m (UK 9–10) | ≈ 0.24 m (UK 6) |
| Upper arm / forearm+hand | elbow ≈ navel height; wrist ≈ crotch height | — | — |

Rules that follow:

- **Halfway point is the crotch.** Legs are half the person. Short-legged
  figures read as children or cartoon — the exact blocky look Neil rejected.
- Head never bigger than 1/7 of height for an adult (that is a child
  proportion) and never smaller than 1/8 (superhero).
- Coat hems, belts and waistbands sit at real landmarks: belt at navel
  (3 heads), long coat hem just above knee (≈0.55 m on the measuring man),
  flat cap adds ≈0.05 m, boots/trainers add ≈0.03 m. Heights in §3 are
  barefoot body height; clothing adds on top, consistently.
- Build variation is width and posture, not height inflation: a tank is
  broader and heavier at a believable height, not 2.1 m tall.

### 1.2 Collision and camera figures derived from the body

| Figure | Value | Why |
|---|---|---|
| Hero collision radius | 0.30–0.35 m | Shoulder half-width + coat; doorway clear width 0.76 m must pass |
| Personal space / NPC separation | 0.8–1.0 m centre-to-centre | Real conversation distance |
| Interact reach | 1.2 m | Arm + step |
| Eye/camera anchor height | 1.60 m (between the two anchors) | Door handles, signs, counters judged from here |
| Step-up height (kerbs, thresholds) | ≤0.15 m no jump needed | Real kerb upstand 0.10–0.15 m |

---

## 2. Class heights — varied, ordinary, readable

Classes are ordinary locals (canon). Height differences are character, not
power levels; silhouette comes from kit and posture (Graphics Bible).

| Class | Height | Build / proportion notes |
|---|---|---|
| **The Breakwater** (tank) | **1.80 m** (5'11") | Broad: shoulders 0.52 m in coat, deep chest, flat cap +0.05 m → 1.85 m silhouette top. Still ducks under nothing — door head 1.98 m clears him by 13 cm, exactly as a real door clears a tall man. |
| **The Boffin** (gadget DPS) | **1.71 m** (5'7") | Slim, slight stoop at rest (−0.03 m apparent), goggles on forehead, coil pack adds depth not height. |
| **The Scrapper** (melee) | **1.76 m** (5'9") | The measuring man himself; athletic shoulders 0.48 m, jeans/tee, taped fists. |
| **The Street Medic** (healer) | **1.66 m** (5'5.5") | Between anchors, upright posture, hi-vis/defib kit width at hips. |

If character creation ever offers body variants, heights move ±0.06 m
around these, proportions from §1.1 recomputed — never uniform scale-up
of a finished mesh (heads would grow wrong).

## 3. Named helpers and cast — individual heights

From canon helper list (story files win where names differ). Spread is
deliberate: a queue of neighbours must not look stamped from one mould.

| Character | Height | Notes |
|---|---|---|
| Mags Rye | 1.58 m | Older, slight stoop; Beacon-keeper, small and immovable |
| Dot Dover | 1.60 m | Fisher, sturdy build, oilskin adds width |
| Sal Whitby | 1.68 m | Barricade-builder, forearms tell the story |
| Priya York | 1.63 m | Near measuring woman, upright medic posture |
| Old Ken Kenilworth | 1.72 m now (was 1.78 m) | Age stoop −0.06 m apparent; height loss is storytelling |
| Jess Carlisle | 1.70 m | Tall-ish, runner's build |
| Tomos Swansea | 1.78 m | Broad, valley-rugby shoulders 0.50 m |
| Finn Oban | 1.74 m | Lean, weatherproof layers |
| Ruth Kendal | 1.65 m | Fell-walker posture, pack |
| The Prime Mandator | 1.79 m | **Not** a giant. Menace is stillness and tailoring; a 2.2 m villain breaks Neil's proportion rule and the "filed, not fallen" theme |
| Mayors (bosses) | 1.68–1.84 m varied | Presence from staging, banners, elevation of office — not body size |
| Officials / hecklers / shamblers | drawn from 1.55–1.88 m pool | Shambler slump −0.05 to −0.10 m apparent; same rig, posture layer |
| Compliant queue figures | full pool, incl. seated/wheelchair height ≈1.25 m eye line | Ordinary Britain includes everybody |

Crowd generation rule: sample height from a bell curve centred 1.76 m /
1.62 m (SD ≈0.07 m), clamp 1.50–1.95 m, then apply §1.1 proportions.
Uniform random heights look wrong; bell curve looks like a street.

---

## 4. Houses and buildings

The door is the ruler the eye trusts most. Get doors right and the whole
street scales itself.

| Element | True size | Notes |
|---|---|---|
| Front/internal door leaf (England & Wales standard) | **1.981 m high × 0.762 m wide** internal; front door commonly 1.981 × 0.838 m | 6'6" × 2'6" / 2'9". Scotland metric doors 2.04 m — use for Edinburgh zone authenticity |
| Door frame + architrave | +0.10 m overall height | Head of frame ≈2.08 m |
| Door handle height | 0.85–1.05 m (use 0.95 m) | Approved Document M range; roughly hip height on measuring man |
| Letterbox height | 0.60–0.90 m typical (max guidance 1.70 m) | Low slots are the postie's enemy — satire available |
| Ceiling height, modern house | 2.40–2.60 m | New-build default 2.40 m |
| Ceiling height, Victorian terrace | ground 2.70–3.00 m, first floor 2.60–2.80 m | St Leonards stucco seafront grander: up to 3.4 m ground |
| Storey height (floor to floor) | modern ≈2.60 m; Victorian ≈3.00–3.30 m; seafront stucco 3.40–3.80 m ground | Storey = ceiling + floor structure ≈0.25 m |
| Sash window (Victorian terrace) | 1.00–1.20 m wide × 1.50 m high typical; range 1.0–1.8 × 1.3–2.0 m | Sill ≈0.90 m above floor; head near ceiling |
| Bay window unit | 2.40–3.60 m wide overall, sash height as above | Canted/square per Modelling Houses |
| Terrace house width (frontage) | 4.50–6.00 m typical; grand seafront 6–9 m | One house ≈ 3 car lengths of frontage is wrong — it is ≈1.2 |
| Ridge height, 2-storey terrace | 7.0–8.5 m | 3-storey 9.5–11 m; 4-storey seafront 13–16 m |
| Chimney stack above ridge | 0.90–1.50 m + pots 0.45–0.60 m | Pots are head-height objects; do not shrink |
| Front garden depth, St Leonards terraces | 1.50–4.00 m | Low brick wall 0.45–0.90 m, hedge 0.60–1.80 m |
| Garden wall / fence | wall 0.90–1.80 m; fence panels 1.80 m standard | 6 ft fence = 1.83 m, just above measuring man's head |
| Wheelie bin | 1.05–1.10 m high, 0.58 × 0.72 m footprint (240 L) | Chest height on measuring woman — a good scale prop |
| Shopfront fascia | head ≈3.20–3.60 m, stallriser 0.45–0.60 m | Shop door still 1.98–2.10 m |

**Scale check that must pass in every screenshot:** measuring man beside a
front door — door head one head-height-ish above his cap, handle at his
hip, letterbox at his knee-to-thigh. If the door looks like a cathedral
portal or a hobbit hole, the street is wrong no matter how good textures are.

---

## 5. Vehicles — UK sizes (narrower and lower than US donors)

Published width excludes mirrors; add ≈0.20 m total for mirrors in
collision/placement. Roof height is the scale tell: a hatchback roof is
**below the measuring man's chin-to-eye line**, an SUV roof is at/above
his head.

| Vehicle | Length × Width × Height (m) | Roof vs 1.76 m man |
|---|---|---|
| City car (Fiat 500 / Picanto class) | 3.60–3.78 × 1.60–1.74 × 1.48–1.53 | Shoulder height |
| Supermini (Fiesta / Polo class) | 4.04–4.11 × 1.74–1.78 × 1.43–1.50 | Chest/shoulder |
| Family hatchback (Golf / Focus class) | 4.28–4.38 × 1.79–1.83 × 1.44–1.48 | **1.45 m — chin height** |
| Estate (Octavia / Mondeo class) | 4.69–4.87 × 1.83–1.85 × 1.47–1.50 | Chin height, long |
| Small SUV (Puma / Juke class) | 4.21–4.30 × 1.77–1.80 × 1.53–1.59 | Eye height |
| Large SUV (XC90 class) | 4.95 × 1.93 × 1.78 | **At/above head height** |
| Typical UK car (all-type average) | ≈4.40 × 1.82 × 1.53 | — |
| Panel van (Transit Custom class) | ≈4.97 × 2.03 × 1.97 | Above head; high roof variants 2.50 m+ |
| Single-decker bus | 10.5–11.5 × 2.55 × ≈3.00 | Two storeys of person |
| Double-decker bus | 10.5–11.2 × 2.52–2.55 × **4.30–4.42** | Classic Routemaster 4.38 m; New Routemaster 11.23 × 2.52 × 4.39 m. Legal max height 4.57 m |
| Bicycle | 1.75 long, saddle 0.95–1.05, bars 1.00–1.10 | Saddle at hip height |
| Parking bay (marked) | 2.40 × 4.80 m | Car + door-opening margin |

Wheels: hatchback tyre overall diameter ≈0.63–0.66 m (knee-to-hip on the
measuring man), width 0.20–0.24 m. Tiny wheels are the fastest way to make
a car look like a toy; oversized wheels make it American.

### 5.1 Police cars specifically

Same metal as civilian cars — livery and light bar are the difference,
never scale.

| Police vehicle | Base size | Additions |
|---|---|---|
| Response estate | 4.80 × 1.85 × 1.50 m | Light bar +0.10–0.14 m → ≈1.62 m overall, still below measuring man's head |
| Roads-policing SUV (XC90/X5 class) | 4.95 × 1.93 × 1.78 m | Light bar → ≈1.90 m overall, towers over hatchbacks — use sparingly, it is a landmark |
| Police van (cell van) | 5.00–5.90 × 2.03 × 2.50–2.80 m | High roof; barred windows |
| Battenburg livery | Two rows of alternating blue/yellow blocks along flank, block ≈0.55–0.65 m long | Blocks read at distance; do not shrink into checkerboard noise |
| "POLICE" bonnet/rear text | Cap height ≈0.15–0.20 m | Legible in screenshot gate, not billboard |

Grey-area dressing: police cars present but lights dead / paperwork on
windscreen. Freed: lights tested once, then parked properly. (Satire
through scale and behaviour, not caricature size.)

---

## 6. Street furniture and lampposts

| Object | True size | Scale tell |
|---|---|---|
| Residential lamppost (column) | **5–6 m** typical; 4 m on paths/amenity | ≈3× measuring man. Lantern head ≈0.70 m long |
| Main road / seafront lamppost | 8–10 m (A259 Grand Parade class) | ≈5× man; spacing 25–40 m real, compress spacing not height |
| Heritage promenade lamp | 4.00–5.00 m, lantern ≈0.60 m | Warrior Square / Bottle Alley character |
| Park/path light | 3.00–4.00 m | Just under 2× man |
| Garden lamp post (private) | ≈2.00 m | Barely above head — do not use for streets |
| Pillar box (Type A/B) | **≈1.50–1.60 m high** typical modern reading; Type B recorded 5 ft (1.52 m), cap Ø0.54 m, shaft Ø0.39 m, base Ø0.42 m; larger Type A wider | Slot at ≈1.25–1.35 m, chest height. A postbox is **not** waist-high and not head-high — it is chin-height on the measuring woman |
| K6 phone box | **2.51 m high × ≈0.92 m square** | Door head well above any person; roof dome above door by ≈0.50 m |
| K2 phone box (London) | 2.82 m high × ≈1.03 m square | London zone only; taller than K6 by a head |
| Bus shelter | 4.30–4.70 m long × 1.35–1.50 m deep × 2.50–2.60 m high; clear headroom ≈2.20 m | Roof above K6 door line; perch rail 0.65–0.75 m |
| Bus stop flag/pole | Flag top ≈2.80–3.20 m | Above shelter roof line |
| Bench | 1.80–2.50 m long, seat height **0.45 m**, seat depth 0.50–0.60 m, back top 0.80–0.90 m | Seat at knee height; a 0.65 m seat is a bar stool |
| Litter bin (cast iron / Derby type) | 0.99–1.10 m high, ≈0.51 m square/Ø | Hip-to-waist; aperture ≈0.85 m |
| Bollard | 0.75–1.00 m high, Ø0.10–0.17 m | Thigh-to-hip |
| Belisha beacon (zebra) | Globe centre ≈2.40–2.60 m on striped pole | Globe Ø≈0.30 m, above head height |
| Traffic light (pedestrian) | Signal head centre ≈2.10–2.40 m; push-button box 1.00–1.10 m | Button at hip |
| Street name plate | Centre 1.80–2.20 m on corner buildings | Just above eye line |
| Road sign (small, residential) | Plate bottom ≥2.10 m over footway (head clearance) | Nobody ducks under a UK sign |
| Grit bin | ≈0.75 × 0.72 × 0.71 m | Knee-to-thigh |
| Broadband cabinet | ≈1.22 × 0.48 × 1.60 m | Chin height on measuring man — very British scale prop |
| Sheffield cycle stand | 0.75–0.80 m high hoop | Thigh height |
| Seafront railing | 1.05–1.20 m high | Waist-to-chest; leanable |
| Promenade shelter (Victorian) | ≈4.00–5.00 m long, ridge 2.80–3.20 m, seat 0.45 m | Roof above phone box |
| Lifebuoy post / cabinet | Post ≈1.80 m, ring Ø0.75 m | Ring centre ≈1.40 m |

---

## 7. Roads, pavements, markings

Widths are 1:1 (Neil: wider streets, actual pathways and roads). Lengths
compress; cross-sections do not. Zone 1 street widths already specced in
`MODELLING_STREETS.md` (Grand Parade 16.6 m + 8 m promenade, London Road
15.1 m, Norman Road 12.0 m, Kings Road 12.3 m overall) — this section is
the general law behind them.

| Element | True width/size |
|---|---|
| Traffic lane, urban | 3.00–3.65 m (3.25 m typical residential distributor) |
| Two-way residential carriageway | 4.80–5.50 m local; 5.50–6.20 m primary/bus route; 6.70–7.30 m distributor |
| Single-lane working / mews | 2.75–3.25 m is the squeeze-past-cyclist danger band — avoid as playable width; use ≥3.70 m or shared surface |
| Pavement (footway) | **2.00 m minimum unobstructed** residential; 2.50–3.00 m primary; 3.00–5.00 m high street/seafront. Furniture comes out of the width — clear width is what counts |
| Promenade | 6–10 m St Leonards front; Bottle Alley clear ≈3.60 m covered |
| Kerb upstand | 0.10–0.15 m (model 0.12 m); dropped kerb flush 0.00–0.02 m with tactile blister paving 0.40 m deep at crossings |
| Parking bay, parallel | 2.40 m wide × 4.80–6.00 m long marked |
| Centre line (hazard/ lane) | Line width 0.10–0.15 m; dashes 4.00 m mark / 2.00 m gap warning line, 2.00/7.00 m lane line — at game scale keep dash rhythm ≥2 m so it reads as road, not barcode |
| Edge-of-carriageway line | 0.10–0.15 m solid |
| Zebra crossing | Stripes ≈0.60 m wide along road direction, crossing width 2.40–5.00 m across; Belisha beacons both sides |
| Give-way triangle / markings | Triangle ≈3.70 m long on approach; transverse broken lines 0.30 m wide |
| Double yellow lines | Two 0.10 m lines, 0.10 m gap, at kerb edge |
| Speed hump | 3.70 m long (along road) × 0.075 m high typical cushion/table |
| Drain gully grate | ≈0.40 × 0.40 m at kerb line |
| Manhole cover | 0.60 × 0.60 m typical carriageway |
| Paving slabs | 0.60 × 0.60 m or 0.90 × 0.60 m grid — slab grid is a free scale ruler in every screenshot |
| Brick courses (texture scale) | Brick 0.215 × 0.065 m + 0.010 m mortar; 4 courses ≈0.30 m. Texture repeats must honour this or houses shrink |

Gameplay fairness tied to scale: silence casters only where ≥6 m clear
width exists (telegraph ring Ø4.0 m + escape), per Modelling Streets.
True widths make that rule natural instead of arbitrary.

---

## 8. Seafront: beach hut, pier, bandstand

| Object | True size | Notes |
|---|---|---|
| Beach hut, standard small (Hastings/St Leonards rows) | **≈2.35–2.40 m wide × 1.83 m deep**, eaves ≈2.10 m, ridge ≈2.40–2.60 m, door 1.90 × 0.75 m | Recorded local huts 7'10" × 6' (2.39 × 1.83 m) with canopy/decking. Door slightly under house-door height — hut doors are mean |
| Beach hut, large chalet type (West of Haven) | up to ≈4.70 × 2.90 m internal, French doors | Use 1–2 as hero huts, rows stay standard small |
| Hut decking/canopy | Deck 0.90–1.50 m deep, canopy at 2.10 m | Chairs 0.45 m seat in front complete the scale story |
| Hastings Pier (real) | **277–280 m long**, deck 13.6 m wide at neck, 57.5 m at pierhead, 39.6 m at shore | Game: compress length hard (silhouette/landmark), keep deck width, railing 1.10 m, lamp spacing rhythm true. Never shrink width to match compressed length or it becomes a jetty toy |
| Pier deck height above beach | ≈4–6 m on columns at shore end, more seaward | Columns Ø0.30–0.45 m cast iron |
| Bandstand (Warrior Square type) | Platform Ø6.00–9.00 m octagon, platform height 0.60–0.90 m, eaves ≈3.20 m, finial 4.50–5.50 m | Steps 0.15 m risers; railings 0.90 m on platform edge. The Queue arena: platform Ø is gameplay space, keep ≥6 m |
| Groyne | Posts 0.25 × 0.25 m, plank height stepping 0.60–1.50 m down beach | Human-height at prom end, knee-height at sea end |
| Sea wall / prom edge | Wall face 1.00–3.00 m above shingle depending on tide state modelled | Steps down: 0.17 m risers, 0.30 m treads |
| Shingle berm | Crest ≈0.50–1.00 m above prom toe in places | Soft scale, varies — fine |

---

## 9. Interiors and stations (when entered)

| Element | True size |
|---|---|
| Counter / stall counter | 0.90–1.05 m high (Dot's stall 0.95 m) |
| Workbench | 0.90 m high, 0.60–0.75 m deep |
| Table | 0.74 m high; chair seat 0.45 m |
| Bar counter | 1.05–1.15 m |
| Kettle on hob / worktop | Worktop 0.90 m; kettle 0.22 m — the two-cups motif at true size |
| Bed | 1.90 × 0.90 m single, mattress top 0.55 m |
| Stair riser/tread (domestic) | Riser ≤0.22 m (use 0.19 m), tread ≥0.22 m (use 0.25 m), headroom 2.00 m |

---

## 10. Deliberate exceptions (capped, named)

Only these may break true scale, and only this far:

1. **Hero readability:** hero may read +0–3% apparent via coat/cap/kit
   silhouette and lighting — body stays §2 height. Camera does the rest
   (central hero, CAMERA_HUD_PHONE.md), not body inflation.
2. **Beacon flame / liberation wave / telegraph rings:** VFX, sized for
   fairness and read, not physics.
3. **Street lengths and pier length:** compressed; cross-sections true.
4. **Signage text:** letter height may go +20% over real for phone
   legibility; plate size stays true.
5. **Distant landmarks** (pier head, castle, cliffs): silhouette scale for
   recognition, audited as backdrop, never walkable-space scale.

Anything else oversized is a bug, however good it looks in isolation.

---

## 11. Audit flags against existing docs/builds

- `MODELLING_STREETS.md` hero 1.80 m / door 2.04 m: **superseded** —
  measuring man 1.76 m, Breakwater 1.80 m, England door 1.981 m
  (2.04 m is the Scottish metric door; keep for Edinburgh).
- `MODELLING_PROPS.md` hero ≈1.75 m capsule: close enough as a check
  capsule; relabel 1.76 m at next edit.
- `MODELLING_HOUSES.md` storey/ridge figures: consistent with §4; door
  0.90 × 2.05 m there is frame-inclusive — leaf is §4.
- v21 screenshot findings (REF_GAP_ANALYSIS): hero small/dark is a camera
  and lighting fault, **not** a body-size fault. Fix camera per
  CAMERA_HUD_PHONE.md; do not grow the hero.

---

## 12. True-metre audit checklist — v22/v23 gate

Modelling owns shapes; graphics dresses them; **this checklist is the
contract between them.** Every item measured in-engine (debug ruler /
known-size capsule), not eyeballed.

### People
- [ ] Measuring man 1.76 m and woman 1.62 m capsules exist in test scene
- [ ] Each class at §2 height ±0.01 m; proportions §1.1 (head ≤1/7, crotch at half)
- [ ] Named helpers at §3 heights; crowd bell-curve, no clone heights in a queue
- [ ] Coat hem, belt, cap, handle-grip heights at landmarks
- [ ] Collision radius 0.30–0.35 m; passes 0.76 m doorway, 2.00 m pavement with NPC

### Houses
- [ ] Door leaf 1.981 × 0.762/0.838 m, handle 0.95 m, letterbox ≤0.90 m
- [ ] Storey heights per era (§4); ridge heights 7–8.5 m (2-storey)
- [ ] Sash windows 1.0–1.2 × 1.50 m, sill 0.90 m; bay widths 2.40–3.60 m
- [ ] Brick texture course = 0.075 m incl. mortar at world UV scale
- [ ] Wheelie bin 1.08 m, fence 1.83 m, front wall/hedge in range

### Vehicles
- [ ] Hatchback 4.35 × 1.80 × 1.45 m class sizes per §5 table ±5%
- [ ] Roof heights vs hero: hatchback chin, SUV head, van above head
- [ ] Police estate + light bar ≈1.62 m; Battenburg blocks ≈0.60 m
- [ ] Wheels Ø0.63–0.66 m hatchback; mirrors +0.20 m placement width
- [ ] Bus (if present) 4.30–4.42 m high double / ≈3.00 m single, width 2.55 m
- [ ] Parked cars inside 2.40 × 4.80 m bays, not overlapping pavement clear width

### Street furniture
- [ ] Lampposts: residential 5–6 m, seafront 8–10 m, heritage prom 4–5 m
- [ ] Postbox ≈1.52 m, slot chest height; K6 2.51 × 0.92 m
- [ ] Bus shelter 4.30–4.70 × 1.35–1.50 × 2.50–2.60 m, headroom 2.20 m
- [ ] Bench seat 0.45 m; litter bin ≈1.00 m; bollard 0.75–1.00 m
- [ ] Belisha globe ≈2.50 m; sign plate bottom ≥2.10 m; name plate 1.80–2.20 m
- [ ] Railings 1.05–1.20 m; broadband cabinet 1.60 m; grit bin 0.71 m

### Roads and pavements
- [ ] Cross-sections true: lane 3.00–3.65 m, pavement ≥2.00 m clear
- [ ] Zone 1 widths per Modelling Streets; kerb 0.12 m, dropped kerbs + tactile 0.40 m
- [ ] Markings: line width 0.10–0.15 m, zebra stripes 0.60 m, double yellows paired 0.10 m
- [ ] Paving slab grid 0.60 m reads as ruler; manhole 0.60 m, gully 0.40 m
- [ ] Silence-caster spots ≥6 m clear width verified on plan

### Seafront
- [ ] Beach huts 2.39 × 1.83 m standard, ridge ≤2.60 m, door 1.90 m
- [ ] Bandstand platform Ø≥6 m, height 0.60–0.90 m, finial 4.50–5.50 m
- [ ] Pier: deck width/railing/lamps true, length compression declared
- [ ] Groynes step 1.50 m → 0.60 m; sea steps 0.17/0.30 m

### Screenshot gates (740×360, hero in frame)
- [ ] Hero beside front door: handle at hip, door head above cap
- [ ] Hero beside hatchback: roof at chin; beside SUV: roof at head
- [ ] Hero beside postbox (chin of woman / chest of man) and K6 (roof a head+ above hero)
- [ ] Hero under lamppost: column ≈3× hero residential, ≈5× seafront
- [ ] Queue scene: at least 5 visibly different adult heights
- [ ] No object in frame fails its §4–§8 size by >5% (people >2%)

**Fail rule:** a scale fail is a modelling bug, fixed in the model —
never compensated by camera, FOV or texture tricks.

---

## 13. Sources

- NHS England, *Health Survey for England* 2024 / 2022 / 2019 — measured
  mean heights (175.8/162.1 cm; 176.2/162.3 cm; 175.5/161.7 cm).
  https://digital.nhs.uk/data-and-information/publications/statistical/health-survey-for-england/2024
  and https://digital.nhs.uk/data-and-information/publications/statistical/health-survey-for-england/2021/part-4-trends
- NCD Risk Factor Collaboration, height at age 19 (UK 178.2/163.9 cm, 2019).
- Body proportion canon: Richer 7.5-head average figure (Proko summary);
  head-unit landmarks, shoulder 2 heads men / ≈1.75 women.
  https://www.proko.com/course-lesson/human-proportions-average-figure
- UK door standards: 1981 × 762 mm internal, 1981 × 838 mm external
  (England & Wales), 2040 mm metric (Scotland); Approved Document M handle
  heights 850–1050 mm, clear openings 750–800 mm.
- Victorian ceiling/storey heights 2.7–3.0 m ground floor; modern 2.4–2.6 m;
  sash window sizes 1.0–1.8 × 1.3–2.0 m, sill ≈900 mm.
- UK vehicle dimensions: typical car ≈4399 × 1821 × 1534 mm; hatchback,
  supermini, SUV ranges from manufacturer figures; Volvo XC90
  4953 × 1931 × 1771 mm (mirrors 2140 mm).
  https://www.volvocars.com/uk/cars/xc90/specifications/
- Double-decker buses: Routemaster 4.38 m, New Routemaster
  11.23 × 2.52 × 4.39 m, modern 4.30–4.42 m, width 2.52–2.55 m; GB legal
  max bus height 4.57 m.
- Lighting columns: standard heights 3/4/5/6/8/10/12 m; 3–4 m paths and
  residential amenity, 5–6 m residential streets, 8–10 m main roads.
- K6 kiosk 8'3" (2.51 m), K2 9'3" (2.82 m), widths ≈0.92 m / ≈1.03 m.
- Pillar box Type B recorded 5 ft high, cap Ø21¼", shaft Ø15½", base Ø16½".
- Bus shelter example 4.69 × 1.45 m, 2.60 m high; litter bin 0.985 m +
  pyramid × 0.52 m sq (120 L); bench seat heights ≈0.43–0.46 m.
- Street design guides (Leicestershire, Worcestershire, Surrey, Cheshire):
  carriageway 4.8–7.3 m by street type, footway minimum 2.0 m
  unobstructed, parking bay 2.4 × 4.8 m, Manual for Streets footway guidance.
- Beach huts, St Leonards/Hastings listings: standard 7'10" × 6'
  (2.39 × 1.83 m); large West of Haven chalet ≈4.72 × 2.90 m.
- Hastings Pier: 910 ft (277.4 m) long, 45 ft (13.6 m) neck, 190 ft
  (57.5 m) pierhead, 130 ft (39.6 m) shore (Historic England record).

*Where a figure is a modelling range rather than a published standard
(bandstand, Battenburg block, marking dash rhythm at game scale), it is
labelled as such in the table and held to the screenshot gates in §12.*
