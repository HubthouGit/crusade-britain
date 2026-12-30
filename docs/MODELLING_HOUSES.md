# Crusade Britain — Modelling: Houses & Architecture

For Neil (boss, final word) and every modelling/build agent. 2026-12-30.
£0 Blender only, licence-clean, canon untouched, **no game files edited by
this document**.

Companions (binding, in this order if they disagree):
`GRAPHICS_BIBLE.md` (palette, grade, ledger, liberation timeline) →
`PLACE_AUTHENTICITY.md` (every place recognisably itself) →
`PERF_CHECKLIST.md` (phone budgets) → `ASSET_PIPELINE.md` (CC0 sources) →
`GRAPHICS_SWARM_ENVIRONMENT.md` / `STREET_LAYOUT.md` /
`WORLD_ARCHITECTURE.md` (kit, Zone 1 geography, data-driven zones).

**Neil's directives served:** British houses from his references —
terraces/semis, pitched roofs, chimneys, bays, gabled porches, hedges,
low walls, drives, bins, lamps, dishes; **rounded/bevelled, not blocky**;
every place looks like that place (Edinburgh ≠ St Leonards, seaside =
actual beach); world starts run-down, broken, decaying, grey — freeing
an area returns colour to *that area only*; push every part to the max
**inside** phone budgets; sequential work, screenshot-gated.

Honest ceiling (Bible §0): high-end mobile, cinematic stylised-real,
stable 30 fps floor on Samsung A07-class (Mali-G57). Not AAA, not
photoreal. No build is labelled otherwise unless Neil's phone earns it.

---

## 0. The house system in one breath

**One modular British kit, bevelled everywhere it catches light,
instanced/merged per 20–30 m chunk, dressed per place by an identity
layer (material, roofline, scale, window rhythm), state-driven per area
(grey/decay → freed).** Kit is the grammar, place is the accent
(Place Authenticity §2). If the accent doesn't change, it isn't done —
however good the kit is.

Three rules that override modelling taste:

1. **Silhouette first, detail second.** At iso distance on a 740×360
   phone screen, a house reads as: roof pitch + chimney rhythm + bay
   bump + porch gable + window grid + front-garden edge. Spend tris
   there. Brick courses, sash bars, door furniture are texture/atlas.
2. **No naked sharp CG edges on anything the camera sees.** Every
   silhouette edge gets a bevel or a trim piece (see §2). Blocky =
   unfinished, per Neil.
3. **Budgets are law, not aspiration** (Bible §9): ≤60 draw calls,
   ≤150k visible tris, ≤8 bound textures, transparency <30%,
   30 fps at minute-10 thermal. Houses' share: **14 draw calls,
   ~45–65k tris** in a typical combat frame (see §9 ledger).

---

## 1. Scale, proportions, camera truth

Model in **metres, real proportions, compressed streets** — never
compressed houses. Compression (~3:1, Place Authenticity §4) shortens
street lengths and gaps between landmarks; a door is still a door,
because the hero (Style 2 proportions, slightly large head/hands)
stands next to it.

| Element | Real size (model to this) | Notes |
|---|---|---|
| Storey height | 2.6–3.0 m (Victorian 3.0–3.4 m) | Seafront stucco grander: 3.4–3.8 m ground floor |
| Terrace width | 4.5–6.0 m | Jitter ±10% per house (anti-clone, §7) |
| Semi pair width | 7–9 m total | Mirror pair, party wall centre |
| Tenement width (Edinburgh) | 12–20 m block, 4–6 storeys | One block = 1 kit unit, not 4 houses |
| House depth | 7–10 m (terrace), 9–12 m (semi/seafront) | Backs rarely seen: keep cheap (§8) |
| Front door | 0.9 × 2.05 m, frame +0.1 m | Porch clear height ≥2.3 m |
| Sash window | 0.9–1.2 × 1.5–1.8 m | Taller on stucco/Edinburgh: up to 2.2 m |
| Casement window | 1.2–1.8 × 1.2 m | Post-war/semi character |
| Bay window | 2.4–3.2 m wide, projects 0.45–0.7 m | Canted (45° sides) is the British default |
| Chimney stack | 0.9 × 0.6 m plan, +1.2–1.8 m above ridge | Pots +0.45 m; tenement stacks taller/wider |
| Front garden | 2–5 m deep (terrace), 4–7 m (semi) | Hedge/wall at pavement edge, gate gap 0.9 m |
| Pavement | 1.8–2.5 m; prom 6–10 m compressed | Telegraph ground stays readable (Bible §5.1) |
| Ridge height, 2-storey | 7–8.5 m | 3-storey 9.5–11 m; seafront 4-storey 13–16 m |

**Iso exaggeration, small and deliberate:** roofs +5–8% pitch over real
(so tile/slate reads from above), chimney pots +15% height, bay
projection at the deep end of real, window frames +20% thickness.
Nothing cartoon — just enough that silhouette survives fog + 0.7×
render scale on Low. If it reads in a black-shape thumbnail at
740×360, it's right; if it needs zooming, it's wasted tris.

**Origin/pivot convention (every kit part, no exceptions):**
origin at ground level, centre of party-wall width, front face plane
at local `Y=0` (Blender) / `Z=0` facing street after glTF export.
Roof/bay/porch/chimney parts share the house origin so assembly is
pure translation. Gate/hedge/wall parts origin at pavement edge.
This is what makes zone data (`buildings[]` in World Architecture §2.1)
a table instead of hand-placement.

---

## 2. Rounded / bevelled, not blocky — the house rule

Sharp 90° CG edges are the single fastest "cheap game" tell, and they
alias badly at phone render scales. Real British houses are not sharp:
rendered stucco rolls over corners, brick arrises are worn, stone
sills are chamfered, lead bay roofs curve, hedges are blobs. Model
that softness **where light lands**, fake it elsewhere.

### 2.1 Bevel spec

| Edge class | Bevel width | Segments | Where |
|---|---|---|---|
| Hero silhouette (bay corners, porch gable, chimney cap, gate piers, parapet coping) | 0.03–0.05 m | 2 | Anything against sky/street in iso view |
| Standard facade (wall corners, window/door reveals, sill/lintel ends, wall coping) | 0.02–0.03 m | 1–2 | All street-facing geometry |
| Trim/detail (frame moulding, fascia, gutter, downpipe bends) | 0.01–0.02 m | 1 | Or trim geometry instead (below) |
| Hidden (backs, party walls, undersides, interiors of merged chunks) | 0 | — | Flat is free; spend nothing unseen |

- Blender: **Bevel modifier, angle limit 30°, clamp overlap on**,
  segments per table; or Ctrl+B on selected silhouette edges for hero
  parts. Apply before export (modifier stack does not ship).
- **Weighted normals** (Modifier → Weighted Normal, or Shade Auto
  Smooth 30–40° in newer Blender) on every bevelled part. Bevel +
  flat shading = faceted stripe; bevel + weighted normals = soft
  highlight roll. This pairing is non-negotiable.
- Tri cost honesty: a 2-segment bevel on a box shell roughly triples
  its tris (12 → ~44). That is affordable **because** shells are
  simple; it is not affordable on window grids. Rule: **bevel the
  shell and the silhouette; texture the detail.** Window/door units
  get one bevelled outer frame, inner bars are flat geometry or atlas.
- Curves that are actually curved — chimney pots, gutter/downpipe,
  bay lead roof roll, arch tops, hedge crowns — model as low-segment
  lathes/extrusions (8–12 sides), smooth-shaded. An 8-sided pot with
  weighted normals reads round at iso distance; a 24-sided pot is
  3× the tris for nothing.

### 2.2 Trim instead of bevel (cheaper, more British)

Real facades break edges with **applied trim**, and trim is mostly
long thin boxes — cheap tris, huge authenticity:

- **String courses / banding** between floors (stucco, Edinburgh
  sandstone, London stock brick with stucco dressings).
- **Cornice + parapet coping** at eaves (seafront, London, Edinburgh).
- **Sills** (project 0.05 m, slight slope), **lintels** (flat stone/
  brick arch / stucco hood), **quoins** at corners (stone towns).
- **Plinth** at ground (darker, damp course line) — also hides the
  wall/ground seam and grounds the house in wet street.
- **Fascia + gutter** (half-round profile, 6-sided) + **downpipe**
  (8-sided, bends at eaves and shoe at ground) — sporadic per house.
- **Ridge tiles** (half-round strip) and **hip tiles** — one extruded
  profile along ridge/hips; kills the knife-edge roofline.

Trim pieces are kit parts (§6), instanced/merged with the shell,
same atlas material. A stucco terrace with cornice + string courses +
sills reads "Regency seafront" before any texture loads.

### 2.3 What stays crisp

Bevelled ≠ blobby. Keep: roof planes flat (texture does tile relief),
glass flat, door panels flat with atlas moulding, setts/cobbles in
texture. Over-rounding everything reads as claymation — Neil asked
for rounded, not soft-toy. The test: highlight rolls over corners,
planes stay planes.

---

## 3. Archetypes — the British house families

Build these as **shell variants** in the kit. Every zone assembles
from them; identity comes from §4 materials + roofline + rhythm.

### 3.1 Victorian/Edwardian terrace (the workhorse)

2–3 storeys, 4.5–6 m wide, canted bay ground (often both floors),
gabled or flat-canopy porch over recessed door, pitched roof ridge
parallel to street (or butterfly/valley on grander rows), chimney
stacks on party walls, small front garden with low brick wall +
gate piers or hedge. Brick (red/dark/stock by region) or rendered
front with brick sides. Sash windows, stone sills/lintels.
This is Norman Road / London Road side streets, mill-town rows,
Welsh hillside rows (stone + slate variant), London stock-brick rows.

### 3.2 Semi-detached pair

Mirror pair under one hipped/gabled roof, 7–9 m total, bay one or
both floors, porch per door (often paired gables), driveway to side
(dropped kerb, paved/gravel, car sometimes), larger front garden,
hedge + lawn. Render/pebbledash/brick mixes. Suburban streets,
Shires/Midlands, connective zones. Model **one half + Mirror modifier**
in Blender, bake to a pair mesh for instancing; anti-clone breaks
mirror symmetry at dressing level (door colour, hedge, dish, drive
car) — real semis diverge, cloned-mirror semis scream CG.

### 3.3 Seafront stucco terrace (St Leonards template)

3–5 storeys, grand even rhythm (this row does **not** jitter —
evenness is its identity, Bible §5.1), full-height canted/square
bays or flat front with tall sash windows, stucco render cream/white,
string courses + cornice + parapet or mansard roof behind parapet,
balconies/railings sporadic, basement lightwell + railings at
pavement, steps up to panelled door with fanlight. Faces the water,
sea in true compass direction (south at St Leonards). Grand Parade /
Marina / Warrior Square. Variants: Whitby/Oban harbour fronts
(shorter, stone), Swansea bay curve.

### 3.4 Edinburgh sandstone tenement

4–6 storeys, 12–20 m block, honey-grey sandstone ashlar (coursed
blocks, not brick), tall narrow sash windows in strict grid
(2–3 per flat), **crow-stepped gables** on end/ridge features,
steep slate roof, massive chimney stacks (multiple pots, 4–8),
dormers sporadic, common stair door (taller, panelled, fanlight,
steps), railings + basement area, closes/wynds cutting through
between blocks (narrow arched pend entries — model the arch, the
close is a gameplay lane). Scale is the identity: it must tower
over a 2-storey terrace street. New Town variant: smoother ashlar,
classical cornice, sash-and-case windows, area railings; Old Town:
rubble stone, crow-steps, irregular heights, closes.

### 3.5 Welsh slate terrace / valley row

2 storeys (sometimes 2 + basement on slope), stone or render front,
**steep slate roof (40–45°)**, slate-blue/grey, small dormers
sporadic, chimney stacks party-wall, rows stepping up hillside —
each house floor level steps with slope, roofs step in rhythm
(the skyline *is* the identity). Chapel as supporting landmark
(tall arched windows, slate roof, stone/render). Swansea/valleys,
Tomos's farming valley. Rain-dark palette under grade; liberation
colour = valley greens + slate blue returning.

### 3.6 London stock-brick / stucco square

3–5 storeys, yellow-grey **stock brick** with stucco dressings
(ground floor stucco, window surrounds, cornice), parapet hiding
slate M-roof/valley behind, tall sash, area railings + steps,
square/garden frontage variant; civic variant Portland stone
(smoother, grander cornice, pediment sporadic). Everything taller,
scale is identity. Thames/bridges are landmark tier, houses are
district identity (stucco square ≠ stock-brick terrace ≠ market
street — Bible §5.3, Place Authenticity Act IV).

### 3.7 Supporting families (build when zone needs them)

- **Northern mill-town terrace:** dark red brick, stone lintels/sills,
  shallow slate roof, cobbled back alley, mill + chimney landmark.
- **Shires/Midlands:** brick-and-tile, timber-framed high-street
  variant (dark beams in atlas + slight jetty overhang geometry),
  market square, coaching-inn arch.
- **Kent/Sussex:** flint wall panels (atlas) + brick quoins, oast
  house (conical roof + cowl — landmark/prop tier), Martello tower.
- **Hastings Old Town net shops:** tall black tarred huts, steep
  roofs, no windows to speak of — silhouette props, cheap tris.
- **Shopfront conversion:** any terrace ground floor swaps to
  shopfront unit (stallriser, large glazing, fascia sign band,
  recessed door) — Norman Road indie shops, market streets.
  Generic unbranded signage only, ever.

---

## 4. Identity layer — materials & roofline per place

Same kit geometry, different atlas cells + roof parts + scale.
Atlas discipline (Bible §5.2): **ATLAS_A architecture + ATLAS_B
ground**, 2048² High / 1024² Low, albedo + normal + ORM each,
world-scale UVs (brick tile 2–3 m), 8 px gutters, KTX2 (ETC1S
albedo, UASTC normal/ORM) or WebP fallback. Place swaps replace
atlas cells — same budget, same UVs. Procedural canvas atlas is
the permanent fallback with identical UVs.

| Place | Walls | Roof | Windows | Trim signature |
|---|---|---|---|---|
| St Leonards seafront | Stucco cream/white render | Slate/mansard behind parapet | Tall sash, fanlights | Cornice, string courses, balconies |
| St Leonards side streets | Red brick, some render | Clay/concrete tile, 35–40° | Sash + bay, some casement | Gabled porch, stone sills |
| Edinburgh | Honey-grey sandstone ashlar | Slate steep, crow-stepped gables | Tall sash-and-case grid | String courses, quoins, area railings |
| Wales valley | Stone / render, painted rows sporadic | **Slate 40–45°**, dormers | Small sash/casement | Slate sills, chapel arches |
| N. mill town | Dark red brick | Slate shallow 30–35° | Sash, stone lintels | Stone lintel/sill rhythm, mill massing |
| London | Stock brick + stucco dressings / Portland stone | Slate behind parapet | Tall sash | Stucco ground floor, cornice, railings |
| Shires/Midlands | Brick-and-tile, timber-frame sporadic | Tile 40–45° | Casement/sash mix | Jetty, market-square frontage |
| Kent/Sussex | Flint + brick, render | Tile/slate, oast cones | Casement | Flint panels, brick quoins |

**Palette method:** sample 5 colours per place (wall, roof, ground,
accent, sky/sea) under the global teal/amber grade (Bible §1).
Grey state = saturation ×0.45 cool-biased, never monochrome.
Per-instance tint hue ±6% / value ±8% on top (§7) — place palette
first, lottery second, or Edinburgh drifts pink.

**Roof pitch is identity:** Welsh slate steep, mill-town shallow,
seafront hidden behind parapet, semi hipped. Changing pitch +
material on the same shell is the cheapest place-change there is;
changing only wall colour is a reskin and fails Neil's test.

---

## 5. Part-by-part modelling spec

All parts: bevel per §2, weighted normals, atlas UVs world-scale,
vertex-colour AO baked at contact lines (eaves underside, bay
junction, porch ceiling, plinth base, window reveals) — baked AO
replaces SSAO/shadow detail on Low (Bible §1.3, §3).

### 5.1 Shells

Box-derived, bevelled corners, plinth strip, eaves/cornice strip.
Front face carries window/door **recesses**: model reveal depth
0.08–0.15 m as inset frame geometry (not boolean holes through
wall — a recessed dark frame + glass plane reads as depth at iso
distance and avoids boolean topology mess). Party walls flat,
backs simplified (window grid in texture + 1–2 recesses max) —
backs are seen over roofs/fences, never hero.

### 5.2 Roofs

- **Pitched (tile/slate):** prism with ridge cap strip, eaves
  fascia + gutter, verge trim at gable ends. Tile/slate relief in
  normal map; **slipped/missing tiles in grey state = decal/atlas
  variant**, not geometry.
- **Hipped (semis, detached):** hip ridges get hip-tile strips.
- **Mansard (seafront):** steep lower slope + shallow upper,
  dormers punched as kit units sitting on slope.
- **Parapet + hidden roof (stucco/London/Edinburgh):** parapet
  wall + coping bevel, slate slope visible only from above/behind;
  keep slope geometry (iso camera sees roofs) but no dormers unless
  identity says so.
- **Crow-stepped gable (Edinburgh):** stepped profile extruded —
  5–9 steps, each step bevelled cap. Build once as profile curve,
  reuse at 3 widths. This silhouette alone says Scotland.
- **Dormers:** box + mini pitched/flat lead roof + window unit;
  cheeks in slate/render atlas cell. Sporadic lottery, never every
  house (except tenement rows where rhythm is identity).
- **Valleys/butterfly:** only where street-visible; otherwise
  simplify to ridge-parallel — unseen complexity is wasted budget.

### 5.3 Chimneys & pots

Stack = bevelled box, corbelled cap strip (slight flare), pots =
8-sided lathe profile (taper, rim roll), 2–6 per stack, heights
jittered ±10%, sporadic missing/cracked pot in grey state (swap
to short broken stub variant). Flashing strip at roof junction
(dark atlas cell) hides seam. Tenement stacks: wider, more pots,
sometimes paired stacks. Chimney rhythm down a terrace is a
skyline signature — never delete chimneys for budget; simplify
pots to LOD2 cylinders instead (§8).

### 5.4 Bays

Canted (45° sides, default), square, or full-height (seafront).
Bay shell bevelled, window units on each face, **mini roof**:
pitched tile or flat lead with rolled edge (torus-segment profile
or bevelled slab) — lead bay roof is a British tell, keep it.
Bay base plinth continues house plinth. Ground-only bay + flat
upper front vs two-storey bay = two kit variants, lottery by street.

### 5.5 Porches

**Gabled porch is Neil's reference signature** — build it properly:
two posts or brick piers, pitched mini-roof matching house roof
material, bargeboard trim, open or enclosed (glazed sides variant).
Flat canopy and recessed-door variants for variety. Porch ceiling
vertex-AO dark. Door visible inside porch shadow = depth cue.

### 5.6 Windows

Unit = outer frame (bevelled), reveal, sill, glass plane recessed
0.05 m behind frame, glazing bars: sash (horizontal meeting rail +
verticals) as thin flat geometry at LOD0, atlas texture at LOD1+.
States are **atlas cells + emissive**, not new geometry (§10):
sash / casement / shopfront / boarded / broken / lit-curtained /
dark-curtained. Lit windows use emissive atlas variant (warm
`#ffc978` freed, rare cold `#6b7a86` grey — Bible §1.1) flipping
house-by-house on liberation. Curtain silhouettes in atlas cell.
Shopfront: stallriser panel, large panes, fascia band for generic
sign text, recessed door, hanging sign sporadic.

### 5.7 Doors

Panelled (atlas moulding + bevelled frame), glazed-top, boarded
(grey), fanlight above (seafront/Edinburgh/London — emissive
variant when lit). Door colour is a **liberation reward**: peeling
muted grey-state → painted lottery colours freed (instance colour,
§10). Furniture (knob, letterbox, knocker) atlas only. Steps +
railings where raised ground floor (stucco/tenement/London).

### 5.8 Front gardens, walls, hedges, drives

- **Hedge:** rounded blob geometry — subdivided box/icosphere
  scaled, vertices noise-displaced ±0.05 m, smooth shaded, hedge
  atlas cell + tint lottery. Two heights (0.6 m / 1.1 m). Grey:
  bare/winter tint; freed: green + flower decal opacity up.
  Never a sharp green box — hedge is where "rounded" shows most.
- **Low brick wall:** bevelled coping strip on top, **gate piers**
  (bevelled cap, ball/finial sporadic — 8-sided lathe), gate gap.
  Flint/stone variants by place (atlas swap, same geometry).
- **Railings:** instanced thin bars (4-sided) + top rail, or alpha
  card at LOD1+ — decide per chunk by count; bars are cheap
  (12 tris each) and alpha cards cost fill-rate on Mali. Prefer bars.
- **Driveway:** paved/gravel ground cell, dropped kerb in ground
  chunk, car sporadic (prop kit, cover-solid).
- **Lawn/path:** ground atlas cells, path slabs to door, planters/
  hanging baskets **freed only** (liberation dressing, §10).
- Collision: house fronts, hedges, walls, railings, cars solid;
  bins/bags/litter walk-through (Bible §5.1). Collision proxy =
  simple boxes per house/frontage, never the render mesh.

### 5.9 Attachments (sporadic, seeded lottery)

Satellite dish (12-sided shallow cone + arm, wall/roof mount),
TV aerial (thin cross bars), alarm box (small bevelled box,
emissive dot freed), gutter/downpipe runs, hanging basket
(freed), house number/name plate (atlas), Mandate banner /
local banner swap point (cloth plane, `uWind` sway shared with
rain/coats — Bible §2/§4). **Never every house** — sporadic is
Neil's taste and real streets. Dish/aerial density higher in
terraces, near-zero on grand seafront (identity).

---

## 6. Modular kit — parts list & assembly

### 6.1 Kit inventory (build once, instance everywhere)

| Group | Parts (minimum variants) |
|---|---|
| Shells | Terrace 2st / 3st, semi half, seafront stucco 3st / 4st, tenement block, Welsh row 2st, London stock 3st / 4st, shopfront ground-floor swap |
| Roofs | Pitched tile / slate (3 pitches), hipped, mansard, parapet+slate, crow-stepped gable (3 widths), dormer, bay mini-roof (pitched / lead) |
| Chimneys | Stack single / paired / tenement, pot, broken pot stub |
| Bays & porches | Bay canted / square / full-height / none; porch gabled / flat / recessed / none |
| Openings | Window sash / casement / tall sash / shopfront; door panelled / glazed / boarded; fanlight |
| Trim | Cornice, string course, sill, lintel, quoin set, plinth, fascia+gutter, downpipe, ridge/hip strip, coping |
| Frontage | Hedge low / tall, wall + piers, railings, gate, drive, path, steps |
| Attachments | Dish, aerial, alarm box, banner point, hanging basket, number plate |

Every part shares ATLAS_A + one material (Bible §5.2). A part that
needs its own material needs Neil-level justification — it costs a
draw call everywhere it appears.

### 6.2 Assembly = zone data, not hand-scatter

Houses are rows in zone data (World Architecture §2.1):
`{shell, roof, bay, porch, x, z, rot, widthJitter, tint, windowSeed,
frontage, attachments[], libArea}`. Street builder walks a frontage
line, places houses party-wall to party-wall, steps floor levels on
slopes, leaves junction/close gaps per layout. Hand-place only
landmarks, hero houses (Broken House), and corner/end-of-terrace
specials (gable end visible = window + trim treatment, never blank
party wall facing street).

**End-of-terrace / corner rule:** exposed gable gets full material,
2–3 windows, chimney, trim return. Blank side walls are the
clone tell at every junction.

### 6.3 Blender construction workflow (£0)

1. **Collections per kit group**, linked duplicates (Alt+D) for
   repeats while authoring; one `.blend` master kit file, parts
   named `KIT_shell_terrace2`, `KIT_bay_canted`, … (see §11).
2. **Blockout at real scale** (§1) → bevel pass (§2) → trim pass →
   UV box-projection world-scale into ATLAS_A cells → vertex-colour
   AO bake (or hand-paint contact lines) → weighted normals check.
3. Modifiers allowed in authoring: Mirror (semi), Array (railings,
   tenement window grid, crow-steps), Bevel, Weighted Normal,
   Decimate (LOD generation, §8). **Apply all before export.**
   Booleans: avoid for openings (use recess frames, §5.1); if used
   (close arch), clean topology + bevel the cut edge manually.
4. No sculpting needed for houses; hedge/damage noise via
   Displace modifier with procedural texture, low strength.
5. Export glTF binary (`.glb`), +Y up, apply transforms, tangents
   on, vertex colours on, one material per atlas. Draco compression
   only if decoder cost proves worth it on A07 — test, don't assume.
   Current single-file builds may inline kit as generated geometry;
   kit spec is identical either way (parts, pivots, budgets).

---

## 7. Anti-clone variation (sporadic, not uniform)

Neil's standing taste: sporadic/non-uniform, never repeating
patterns — with the seafront exception (grand even rhythm is
identity there; vary only window/door/lighting state).

**Seeded lottery per street** (deterministic seed from street name,
so a street looks the same every load and in screenshots):

| Lever | Range / weighting |
|---|---|
| Width jitter | ±10% (party walls stay shared — jitter accumulates along row, end house absorbs remainder) |
| Ridge/eaves jitter | ±0.15 m, steps at party walls on slopes |
| Wall tint | Hue ±6%, value ±8% instance colour; render houses wider value range (painted rows) |
| Roughness jitter | ±0.1 via instance attribute / ORM variant |
| Roof colour | Runs of 1–3 houses, then shift (re-roofed neighbours) |
| Bay / porch | Weighted: bay 70% terrace, porch gabled 50% / flat 25% / recessed 25% (street-tuned) |
| Window state | Per-window lottery: dark / curtained / lit / boarded / broken, weights by `lib` (§10) |
| Door colour | Freed lottery palette (muted British: pillar red rationed, sage, navy, cream, black); grey = peeling muted version |
| Frontage | Hedge / wall / railings / drive weighted per street character |
| Attachments | Dish 30%, aerial 20%, alarm 25%, basket freed-only 20% |
| Damage decals | Cracks, damp streaks, slipped tiles, graffiti density ∝ (1−lib), seeded per house |

**No two neighbours match** is a QA check, not a hope: screenshot a
row, compare adjacent houses on tint+bay+porch+door+frontage; any
identical adjacent pair = seed/weighting bug. Equally, no rainbow
streets: variation inside place palette (§4), roof runs of 1–3.

---

## 8. LOD & culling

Fog = cull distance (camera far ≈140 m, Bible §4). LOD by distance
from camera, switch sooner on Low tier. Landmarks never LOD to
invisible — silhouette persists (Bible §5.5).

| LOD | Distance | House content | Tri target / house |
|---|---|---|---|
| LOD0 | 0–35 m | Full kit: bevelled shell, bay, porch, window units + bars, trim, chimney + pots, frontage, attachments | 900–1,600 (terrace/semi); 1,800–2,800 (seafront/tenement block) |
| LOD1 | 35–75 m | Shell + roof + bay/porch mass, window/door as recessed atlas units (no bars), chimney + pot cylinders, hedge/wall mass, no attachments | 350–600 |
| LOD2 | 75 m–fog | Box + roof prism + chimney silhouette, window grid in atlas, frontage strip | 80–180 |

- Generate LOD1/2 in Blender (Decimate + manual part-drop lists —
  decimate alone eats bevels unevenly; part-drop first, decimate
  second). Same origin, same atlas, same instance colour.
- **Chunking:** 20–30 m street chunks, frustum-culled as units;
  LOD chosen per chunk (not per house) to avoid sorting cost.
  Chunk boundary at junctions/closes so a culled chunk never
  slices a terrace row visibly mid-house.
- Backs/roofs of far rows = LOD2 even when front is LOD0 if camera
  angle allows — judge by chunk, keep simple.

---

## 9. Budgets — tris, draw calls, instancing vs merging

### 9.1 House ledger inside Bible §9

| Item | Draw calls | Tris (typical combat frame) |
|---|---|---|
| Houses/roofs/chimneys/windows/doors (instanced/merged per chunk) | **14** | 45–65k |
| Ground/roads/beach/sea/groynes | 6 | (env total 70–100k) |
| Props (lamps/bins/cars/hedges/walls/stalls/huts) | 10 | — |
| Landmarks + signage | 4 | hero ≤3–5k, supporting ≤1.5k each |
| **Environment subtotal** | **39** | **70–100k** |
| Characters + VFX + post | ≤21 | hero ~9k, enemies 10×~4k |
| **Total** | **≤60** | **≤150k** |

Worked street check: 40 houses visible, mixed LOD
(12×LOD0 @1,200 + 18×LOD1 @450 + 10×LOD2 @130) ≈ 24k tris +
frontage/trim/attachments ≈ 8k → **~32k**, leaving headroom for
seafront row + landmarks. If a zone sketch exceeds ledger, cut in
Bible order: prop types → rain → post → shadow → scale → LOD/cull
closer. **Never cut** landmark silhouette, beach, telegraph
readability, or chimney/bay/porch identity parts.

### 9.2 Instancing vs chunk merging — hybrid, decided

| Technique | Use for | Why |
|---|---|---|
| **InstancedMesh per part type** (per zone, chunk-culled by splitting instances per chunk where needed) | Chimneys/pots, bays, porches, window/door units, hedges, piers, dishes, railings bars, lamps, bins | Per-instance colour = anti-clone tint + liberation ripple house-by-house (§10); one draw per type |
| **Merged BufferGeometry per chunk** (one atlas material, vertex colours) | Shells, roofs, trim runs, walls, ground, signage plates | Static, no per-house state beyond vertex tint/`aLib` attribute; fewest draws, frozen shadow casters |
| **Individual mesh** | Hero landmark, Broken House, interactable doors/shops | State/animation hooks; count them, cap at ~4/zone |

Rules:
- Instance colour carries tint **and** liberation desaturation
  lerp (CPU update during 4–6 s transition only, Bible §6;
  zero per-frame cost at rest).
- Merged chunks carry per-vertex `aLib` area id + chunk
  `uLiberation` uniform for ground/wall grade; houses in merged
  shells get vertex-colour tint baked at build, liberation via
  uniform — ripple granularity is chunk-level for shells,
  house-level for instanced dressing (windows/doors/lamps flip
  house-by-house, which is what the eye tracks).
- Frozen shadow map (Med 512 / High 1024, none Low): casters =
  house instances + merged chunks, rendered once (Bible §3).
  Bevelled silhouettes pay off here too — soft shadow edge.
- No per-frame allocation in assembly/update; pool matrices.
  Zone exit disposes geometries; re-entry does not grow memory.

### 9.3 Texture budget (houses)

ATLAS_A only. Cells needed: brick (per place), render/stucco,
sandstone ashlar, stock brick, slate, tile, lead, window states
(×6), door states (×4), hedge, flint, timber-frame, signage,
damage decals. One brick/render/roof per zone; variation by tint,
never extra bound textures (Bible §5.2). Normal maps only where
they read: brick/stone coursing, roof rows. CC0 sources per
Asset Pipeline (Poly Haven / ambientCG), licence logged per zone;
procedural fallback identical UVs.

---

## 10. Grey / decay vs freed — house states

Per-area `lib` 0..1 (Bible §6): grey → contested → freed, ripple
by distance from Beacon/hero over 4–6 s, wave clamps at area
boundary — freed street in colour, next street grey, same frame.
Houses express `lib` through **state swaps on the same geometry**,
never a second copy of the street.

| House element | Grey (lib 0) | Freed (lib 1) | Mechanism |
|---|---|---|---|
| Wall/roof colour | Saturation ×0.45, cool, damp-dark plinth | Full place palette, warmer | Instance colour / chunk uniform lerp |
| Windows | Boarded/broken/dark, rare cold curtain | Lit warm curtained, some open/dark mix | Atlas cell + emissive variant, house-by-house flip staggered by Beacon distance |
| Doors | Peeling muted, some boarded | Painted lottery colours, fanlight lit | Instance colour + atlas cell |
| Roof | Slipped tiles, moss, missing pot stub | Whole, clean ridge | Damage decal alpha → 0; pot variant swap at threshold |
| Frontage | Overgrown/bare hedge, bags/rubble, broken gate | Trimmed green hedge, planters, baskets, gate whole | Tint lerp + prop visibility by lib threshold |
| Attachments | Dead alarm, rust dish, Mandate banner | Alarm dot lit, local banner/bunting | Emissive + banner swap, `uWind` sway |
| Repairs | Scaffolding/skip/cones on 1–2 houses per street | Scaffolding down | Prop visibility (decay dressing set) |
| Shopfronts | Shuttered/boarded, faded fascia | Open, warm interior glow, sign repainted | Atlas cell + emissive |
| Seafront extras | Dead pier/prom lights, boarded huts | Pier string lights, huts repainted bright | Emissive + hut instance colour (Bible §5.4) |
| Edinburgh extras | Castle dark in haar, closes unlit | Castle floodlit, close lamps warm | Landmark emissive state |

- **Decay is dressing, not destruction:** cracked render decals,
  damp streaks under sills/gutters, weed tufts at plinth (alpha
  cards, rationed), slipped-tile decals, boarded panes. No
  collapsed houses in normal streets — people still live here,
  that's the point. Hero damage (Broken House) is hand-authored.
- **Contested creep:** objectives complete → chunk warms 0.3–0.7
  before full clear (Bible §6). Window flips start, lamps steady.
- **Fairness:** telegraph rings/HUD exempt from desaturation at
  every `lib`; test rings on local ground at lib 0 / 0.5 / 1.
- Capture **grey/freed screenshot pair, same camera, every zone**
  (QA gate). Freed must read brighter/warmer in greyscale too.

---

## 11. Naming, files, licence discipline

```
KIT_shell_terrace2 / terrace3 / semiPair / seafront3 / seafront4 /
    tenement / welshRow2 / londonStock3 / londonStock4
KIT_roof_tile35 / slate45 / hipped / mansard / parapetSlate /
    crowStep_S|M|L / dormer / bayRoofLead / bayRoofPitched
KIT_chimney_single / paired / tenement / pot / potBroken
KIT_bay_canted / square / fullHeight   KIT_porch_gabled / flat / recessed
KIT_win_sash / casement / tallSash / shopfront   KIT_door_panel / glazed / boarded
KIT_trim_cornice / string / sill / lintel / quoin / plinth / gutter / downpipe
KIT_front_hedgeLow / hedgeTall / wall / pier / railings / gate / steps
KIT_att_dish / aerial / alarm / basket / bannerPoint
LOD suffix: _L0 / _L1 / _L2 on every exported part.
```

- Master kit `.blend` + exported `.glb` per kit version, kept in
  workspace with asset log (source, licence, date — Asset Pipeline
  §7). CC0 textures only (Poly Haven/ambientCG/cgbookcase),
  OSM layout facts with attribution, **no Google imagery/tracing,
  no real logos, reference images = shape/mood only**.
- Blender output is ours to sell (GPL covers software, not artwork).
  Keep build scripts internal or licence deliberately.

---

## 12. Build order & QA gates (sequential, Neil-approved)

1. **Kit v1 (Zone 1):** terrace2/3, seafront3/4, semi pair, roofs
   tile/slate/mansard/parapet, chimney+pot, canted bay, gabled
   porch, sash/shopfront windows, panelled/boarded doors, hedge/
   wall/piers, dish/aerial. Bevel + trim + vertex AO + atlas UVs.
2. **Assemble Norman Road + Grand Parade** from zone data; anti-clone
   lottery seeded; instancing/merge per §9.2; ledger printed.
3. **Liberation states** (§10) + grey/freed pair screenshots.
4. **Identity variants per new zone** — brief approved first
   (Place Authenticity §4): Edinburgh tenement + crow-steps,
   Welsh slate row + chapel, London stock + stucco square, mill
   terrace, etc. New shell only if silhouette truly differs;
   otherwise atlas/roof/rhythm swap.
5. **LOD + chunk culling + Low-tier pass** on A07-class budgets;
   minute-10 thermal check on Neil's phone.

**Screenshot gates (all must pass before "done"):**
- [ ] Black-shape thumbnail: roof/chimney/bay/porch rhythm reads;
      place nameable HUD-hidden (Neil's test) — Edinburgh ≠
      St Leonards ≠ Welsh valley at a glance.
- [ ] No naked sharp edges on street-facing geometry; highlight
      rolls over bay/porch/pier/coping corners; not clay-blobby.
- [ ] No identical adjacent houses (seafront rhythm excepted);
      no rainbow street; roof colour in runs of 1–3.
- [ ] Grey/freed pair same camera; freed brighter/warmer in
      greyscale; next street still grey in frame.
- [ ] Telegraph rings readable on local ground at lib 0/0.5/1;
      arena/junction centres clear (≥6 m silence space).
- [ ] Ledger inside Bible §9 (≤60 calls, ≤150k tris, ≤8 textures);
      worst frame proven, not average; FPS/frame-time shown.
- [ ] Licence log current; OSM credit present; no logos/imagery.
- [ ] Neil's phone verdict — headless screenshots are smoke test
      only; his device is the test bench.

**Open decisions for Neil (flagged, not assumed):** Broken House
literal seafront vs Norman Road (Street Layout); how far interiors
go (door positions reserved now, interiors later); paid-release
licence re-check timing for any non-CC0 gap-fill props.

---

**Bottom line:** bevelled British kit, assembled from data,
instanced/merged inside a 14-call / ~45–65k-tri house ledger,
dressed so Edinburgh is sandstone tenements and crow-steps,
Wales is steep slate rows climbing the valley, London is stock
brick and stucco squares, and St Leonards is stucco over a shingle
beach — grey and decaying until freed, colour returning house by
house, £0 in Blender, and Neil's screenshot test as the gate.
