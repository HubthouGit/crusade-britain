# Crusade Britain — MODELLING ENVIRONMENT: terrain, beach & streets, rounded not blocky

For Neil (boss, final word), the graphics lead, and every build team that
touches ground, coast, water or street. 2026-12-30. £0, licence-clean,
canon untouched, **no game files edited by this document** — this is the
construction method for the environment, to adopt, adapt, or reject with
Neil's approval.

Companions: `GRAPHICS_SWARM_ENVIRONMENT.md` (what the environment contains:
kit, identity layer, liberation dressing), `PLACE_AUTHENTICITY.md` (the
rule: every place recognisably itself), `CHARACTER_MODELS.md` (the same
rounded-not-blocky discipline for people), `PERF_CHECKLIST.md` (hard phone
budgets), `ASSET_PIPELINE.md` (£0 sources), `WORLD_ARCHITECTURE.md`
(zones, chunking, liberation state), `STREET_LAYOUT.md` (Zone 1 geography).

**Neil's directives this spec serves:**

- **Rounded / natural, not blocky** — for terrain this means ground is a
  continuous sculpted surface with soft breaks of slope, never boxes,
  steps or flat slabs stacked to fake a hill, a beach or a cliff.
- **Place authenticity** — St Leonards has a real shingle beach, groynes,
  promenade, sea and pier; Edinburgh sits on its rock; Welsh terraces
  climb a valley. Terrain *is* identity, not backdrop.
- **£0, free software only** (Blender, Three.js/Godot, CC0 material),
  **phone budgets** (Samsung A07-class: ≤60 draw calls, ≤150k visible
  tris, aim 80–120k), grey → colour liberation per area.
- Honest labelling: no "AAA" claims until Neil's phone screenshots earn it.

---

## 1. The thesis: one sculpted ground, carved built layer on top

Blocky environments come from one habit: a flat plane, with boxes placed
on it, and height faked by stacking more boxes. The cure is a construction
order, and it costs nothing:

1. **Terrain first, as one continuous surface.** Coast, hill, valley,
   gardens and street gradients are a single smooth heightfield (plus
   sculpted feature meshes where a heightfield cannot go — cliffs, rock
   crags, seawalls). Every slope break is eased over 1–4 m, never a
   knife-edge crease unless geology or masonry truly made one.
2. **Built layer carved into / draped over the terrain.** Roads,
   pavements, promenade, paths and towpaths are *ribbons that follow the
   ground* (with their own camber, kerb profile and junction fillets),
   not flat rectangles floating above or buried in it. Buildings sit on
   flattened pads cut into the slope, with retaining walls, steps and
   garden banks absorbing the level change — exactly as real British
   streets on hills do.
3. **Water in carved beds.** Sea meets a modelled shingle profile;
   rivers and canals run in channels cut by spline, with banks, towpath
   and bridges modelled as profiles swept along curves. No blue plane
   intersecting a green plane at a hard line.
4. **Scatter breaks every remaining straight line.** Stones, weed tufts,
   rubble, hedge blobs, groyne jitter, cracked-slab decals — sporadic,
   seeded, never uniform (Neil's standing taste). A perfectly straight
   edge longer than ~10 m with nothing breaking it is a defect.

**Where hard edges are legitimate:** masonry, kerbs, lock gates, pier
deck, bandstand plinth. Even there the edge gets a **bevel or worn
radius** (1–3 cm at kerb scale, 3–8 cm on stonework) so light catches it
as "crisp but real" instead of CG-sharp. Nature gets curves; manufacture
gets small radii; nothing gets an un-bevelled 90° corner. Same rule as
`CHARACTER_MODELS.md`, applied to ground.

**The screenshot test for terrain:** HUD hidden, can someone who knows
St Leonards name the beach from the shingle profile, groyne rhythm and
promenade section alone? Can they name Edinburgh from the rock profile
before they see the castle? If the ground could be anywhere, it is not
done — however pretty the houses on it are.

---

## 2. Scale, coordinates and compression (lock these first)

Terrain arguments are usually unit arguments. Lock the frame:

| Convention | Value | Why |
|---|---|---|
| Units | 1 unit = 1 metre, Y up, −Z north (sea = +Z, south, Zone 1) | Compass-true layout; heights readable in code |
| Horizontal compression | ~3:1 vs real geography (junction order + bearings true) | Walkable zones; per `PLACE_AUTHENTICITY.md` |
| Vertical exaggeration | 1.3–1.6× on hills/cliffs/valleys; 1.0× on streets/beach section | Compressed distance must still *feel* steep; overdo it and terraces float |
| Hero character height | ~1.8 m reference for every profile below | Kerbs, groynes, bandstand rails judged against the body |
| Zone footprint | ~180–280 m across playable, terrain skirt to fog edge | One heightfield per zone is affordable (§10) |
| Playable slope limit | ≤ ~28° walkable; steeper = steps, ramp, or soft-block by planting/rock | Fair movement, no sliding up cliffs |
| Camera | Iso-leaning; terrain silhouettes read from above-side | Profiles matter more than micro-detail |

**Profile-first design:** every terrain feature in this doc is specified
as a *cross-section profile* (a list of width/height points) swept or
blended into the heightfield. If a modeller cannot draw the section on
paper — prom → seawall → shingle crest → waterline → sea — they are not
ready to build it. Sections are the spec; noise is only seasoning.

---

## 3. Modelling methods compared (£0)

| Method | Rounded quality | Effort | Licence | Phone fit | Verdict |
|---|---|---|---|---|---|
| **Procedural heightfield in code** (Three.js displaced grid, analytic `heightAt(x,z)`) | High if profiles + eased blends; poor if raw noise | Medium: write once, parameterise per zone | Ours | Excellent; tiny download, exact collision from same function | **Primary method now** — single-file friendly, deterministic, seeded |
| **Blender sculpt → decimate/retopo → glTF** | Highest: hand-shaped crags, cliffs, garden banks | High per feature; skill + sessions | Ours entirely (Blender output = creator's property) | Excellent after decimation to budget | **Hero features**: Edinburgh rock, cliff faces, bandstand, pier pavilion, lock complex |
| **Real heightmap import** (public DEM / contour-derived) | Real shapes, but noisy, wrong scale, urban areas lumpy | Medium: clean, resample, re-scale, carve streets back in | Check per source, log it; OSM facts ODbL with attribution; **never Google imagery/tiles** | Fine after resampling to ≤256² | Reference/mood for hill *silhouettes* only; hand-author the playable ground |
| **Spline-swept profiles** (road/kerb/river/canal/seawall ribbons) | High: camber, fillets, eased banks built into profile | Medium: one sweep function, many profiles | Ours | Excellent; merged per chunk | **Primary method for everything built-linear** |
| **Displaced primitives** (icosphere rocks, hedge blobs, spoil tips) | High for boulders/vegetation masses | Low | Ours / CC0 | Excellent instanced | Scatter and vegetation masses |
| **Voxel / marching-cubes terrain** | Blobby, melts masonry and kerbs | High | Ours | Poor: tri-hungry, collision heavy | **Rejected** for streets/coast; no terraforming engine (per `WORLD_ARCHITECTURE.md`) |
| **Stacked boxes / stepped terraces as "hills"** | The blocky look Neil rejected | Low | — | Cheap and ugly | **Banned** except true retaining-wall terraces with eased banks between |
| **Pre-rendered painted backdrop** | Pretty, static, no walkable beach | High per zone | Ours | Tiny GPU, fixed camera only | Rejected while camera moves; fog + silhouette mesh instead |

**Recommended hybrid (the pipeline):** procedural heightfield + spline
ribbons in code for the playable ground of every zone → Blender-sculpted
hero feature meshes (rock, cliff, bandstand, pier, locks) dropped into
carved sockets → instanced displaced-primitive scatter on top. One
codebase, per-zone parameter files, no per-zone engine. Godot later
consumes the same profiles/heightfields/glTF; nothing here is
Three.js-locked except the example recipes.

---

## 4. The terrain data model (one source of truth)

Every zone's ground is defined once, as data, and three consumers read
it: the mesh builder, the collision/`heightAt` query, and the scatter
placer. If the mesh and the feet disagree, the player floats or sinks —
the fastest way to look broken on a phone screenshot.

```
ZoneTerrain {
  base:        heightfield function h(x,z)  // profiles + blends + noise
  splat:       material masks (shingle/grass/asphalt/rock/mud...) by
               height, slope, moisture + painted overrides
  splines:     roads, paths, rivers, canals, coast, kerbs
               (each: centreline points, profile, carve/fill strength)
  pads:        flattened rectangles/polygons for buildings, squares,
               bandstand, locks (target height + ease distance)
  features:    socketed hero meshes (rock, cliff, pier) with blend ring
  scatter:     seeded rules per mask (stones, weeds, reeds, rubble)
  water:       sea level / river level per reach, flow direction
}
```

### 4.1 Height composition, in order

```
h(x,z) = base landform            // valley, hill, coastal slope: big
                                   // smooth shapes from profiles/noise
       + feature carves/fills     // beach profile, river channel, canal
                                   // cutting, garden banks (spline distance
                                   // fields, eased with smoothstep)
       → pad flattening           // lerp toward pad height inside pad,
                                   // eased over 2–5 m at the edge
       → road/path grading        // lerp toward ribbon height near
                                   // centrelines, so streets are smooth
                                   // even where terrain is not
       + micro detail             // ±2–6 cm noise, OFF on roads/pads/
                                   // arena floors (telegraph readability)
```

Rules that keep it natural:

- **Every blend is eased** (`smoothstep` over a stated distance). A
  linear ramp meeting flat ground makes a visible crease line; an eased
  blend reads as a bank. Crease lines are the terrain equivalent of
  blocky corners.
- **Distance-field carving for linear features:** height near a river /
  road / coast spline = profile(height across the spline) blended by
  distance to centreline. One mechanism builds beach, canal, valley
  road and garden path; only the profile changes.
- **Noise is seasoning, never the landform.** fBm amplitude ≤ ~8% of
  feature height on playable ground; larger only on backdrop hills
  beyond the fog-side skirt. Raw noise terrain reads as "procedural
  demo", not Sussex.
- **Deterministic seeds per zone.** Same seed = same beach on every
  phone, every save. Scatter and noise derive from zone seed + chunk id.

### 4.2 Mesh resolution and LOD

| Ring | Grid spacing | Where | Notes |
|---|---|---|---|
| LOD0 | 1.0–1.5 m | Playable ground near camera, beach, gardens | Captures bank easing, shingle berm |
| LOD1 | 2.5–3 m | Mid-ground, far side of square/valley | Same height function, coarser sampling |
| LOD2 | 6–10 m | Backdrop hills, far shore, valley walls above roofs | Silhouette only, fog does the rest |
| Skirt | — | Chunk borders + zone edge | Vertical drop strip hides LOD cracks; fog = cull distance |

- A 32 m chunk at LOD0 (1.33 m spacing) ≈ 25×25 verts ≈ 1.1k tris.
  Nine LOD0/1 chunks visible + LOD2 backdrop ⇒ **terrain total
  10–18k tris visible** — inside the environment share (§11).
- **Smooth normals from the height function** (analytic or central
  difference), not faceted per-triangle normals. Faceted terrain is
  blocky terrain. Exception: cliff/rock feature meshes may mix smooth
  masses with flat-shaded strata bands (§8) — deliberate, local.
- Vertex colours carry splat masks + baked AO in hollows (under
  seawall, groyne roots, hedge bases, lock chamber). AO is free
  depth; spend it where the sun never reaches.
- **World-scale UVs** (1 UV unit = 2–4 m) so shingle/grass/asphalt
  detail texture density is constant across LODs; no triplanar
  (fragment cost on Mali), accept mild stretch on steep banks and hide
  it with rock/scree mask there — steep = rock is also geologically
  true.

### 4.3 Splat / material masks

Masks computed from height, slope, curvature and painted overrides,
stored as vertex colours (RGBA = 4 materials per chunk; choose per
zone: e.g. Zone 1 = shingle / grass / asphalt-paving / wet-dark).
One ground shader, one detail atlas ≤1024², ≤8 bound textures total
scene-wide. Wet band, algae line and tide stain are *height-based
darkening in the shader*, so they follow the modelled profile exactly
instead of being painted hopefully onto a texture.

---

## 5. Procedural construction recipes (Three.js now, portable later)

The rounded toolkit for ground — mirror of `CHARACTER_MODELS.md` §3.
Raw `BoxGeometry` and un-bevelled extrusions are banned for visible
environment parts; the recipes below replace them.

| Recipe | Construction | Use for |
|---|---|---|
| **Displaced grid** | `PlaneGeometry` rotated flat, verts set from `h(x,z)`, smooth normals, vertex-colour splat | All terrain chunks |
| **Swept ribbon** | Centreline spline (Catmull-Rom) × cross-section profile points; frames from tangent, eased joins | Roads, pavements, promenade, paths, towpath, seawall, kerbs, river/canal beds, beach steps |
| **Bevelled extrusion** | `ExtrudeGeometry(shape, {bevelEnabled:true, bevelSegments:2–3})` | Bandstand plinth, lock gates, signs, beach-hut bodies, bench ends, pier deck edge |
| **Lathe profile** | `LatheGeometry(points, 12–24 seg)` | Lamp columns/bases, bandstand roof + finial, bollards, lifebuoy posts, oast cone, Martello tower |
| **Tube along curve** | `TubeGeometry(curve, segs, radius, 6–8 radial)` tapered by scaling rings | Tree branches, bandstand brackets, railings' top rail, bridge arch ribs, groyne braces |
| **Displaced icosphere** | `IcosahedronGeometry(r, 1–2)`, verts pushed by seeded noise, flattened base, smooth normals | Boulders, hedge blobs, spoil tips, rubble piles, tree canopies, shingle mounds |
| **Tapered cylinder** | `CylinderGeometry(rTop<rBottom, h, 8–12)`, slight bend by ring offset | Pier piles, groyne posts, tree trunks, lamp posts, chimney pots |
| **Profile loft** | Stack of scaled outline rings, smooth-shaded | Edinburgh rock, cliff buttresses, valley-head crags, castle mound |

**Noise discipline:** value/simplex noise, 3–4 octaves fBm for rolling
ground; **ridged** noise (1−|n|) only for crag/cliff crests; domain
warp (offset sample point by low-freq noise) to break up regularity on
backdrop hills. Never terrace-quantise height on playable ground —
quantised contours are stepped boxes wearing a noise costume. Fake
erosion cheaply: darken + streak texture down slope (aspect-aligned
decals / shader streak by slope direction), scree mask + scatter at
cliff feet, gully lines carved as shallow spline channels on big
slopes. Full hydraulic erosion simulation is offline-Blender territory
(§6) and only for backdrop massifs, if ever.

**Scatter placement:** Poisson-ish rejection sampling per chunk from
mask + slope + height rules; align to ground normal with random yaw
and ±10° tilt jitter; sink bases 5–15% into ground (floating scatter
is the #1 amateur tell); scale jitter ±30%; density falls off with
distance ring. Instanced per type per chunk (§10).

---

## 6. Blender workflow (hero features, £0)

For Edinburgh rock, cliff faces, bandstand, pier pavilion, locks,
net shops, oast houses — anything whose silhouette *is* the place.

1. **Block out from the profile.** Start from the cross-section drawing
   (§2) and reference mood (Neil's images/videos = spec for shape, never
   traced textures, never copied branding). Metres, Y-up export, origin
   at the feature's socket point on the terrain.
2. **Sculpt the masses** (multires or voxel remesh) with big brushes;
   keep the silhouette readable in flat black from the game camera
   angle — check with a matcap/silhouette view before detailing.
3. **Decimate / retopo to budget** (§11: hero landmark ≤3–5k tris,
   supporting ≤1.5k, bandstand ≤2.5k). Detail goes into baked maps,
   not shipped geometry. Subdivision is an authoring tool; never ship
   raw subdivided meshes.
4. **Bevel manufactured edges** (bevel modifier, 2–3 segments,
   angle-limited ~30°), weighted normals, smooth shading with
   auto-smooth on masonry. Rock/cliff: smooth masses + selective
   flat strata bands.
5. **Bake** AO + curvature (+ normal only where it reads at phone
   distance) into the shared 1024² atlas UV space or vertex colours.
   Vertex-colour AO is preferred: zero texture binds.
6. **Blend ring:** model a 2–4 m apron skirt around the feature base
   (scree, grass bank, shingle) with alpha-free vertex-colour fade to
   terrain material, so the mesh *grows out of* the ground instead of
   sitting on it. Socket the terrain pad/carve to match (§4.1).
7. **Export glTF binary (.glb)**, transforms applied, one material
   (atlas), Draco/meshopt compression if the loader budget allows,
   named `env_<zone>_<feature>_lod0/1`. Log source/licence in the asset
   log (own work = ours; CC0 inputs credited per `ASSET_PIPELINE.md`).
8. **LOD1** = decimated ~40% + silhouette check; LOD2 for landmarks =
   black-shape mesh + emissive windows/lights only.

Heightmap route in Blender (backdrop hills only): import public DEM as
displacement on a subdivided plane → smooth, rescale vertically
(§2 exaggeration), sculpt out urban lumpiness, decimate hard, bake
splat masks from slope/height. Verify the source licence and log it
before use; if in doubt, hand-sculpt from contour character instead —
a Sussex Down is a smooth whaleback, it does not need satellite data.

---

## 7. St Leonards seafront — the template build (Zone 1)

North → south cross-section, compressed but order- and profile-true.
Sea south (+Z), pier east. This section is the standard every seaside
zone is judged against (`PLACE_AUTHENTICITY.md` §7 gaps included).

| Band | Width (compressed) | Profile & construction |
|---|---|---|
| Grand Parade (A259) | 9–11 m | Swept ribbon, 2% camber crown, parking bays painted, stucco terraces on flattened pads north side |
| Promenade | 7–10 m | Wide slab ribbon, near-flat with 1% fall to seawall; slab joints + cracks in texture/normal, not geometry; Victorian lamps (lathe) every ~18 m jittered; shelters (bevelled frame + curved roof shell) |
| Bottle Alley strip | 3–4 m lower terrace | Arched arcade rhythm: instanced arch bays (bevelled extrusion outline) under prom edge, shadowed recess, coloured glass-block glints in freed state |
| Seawall | 1.2–2 m drop | Swept profile with **curved/stepped face** (concave curve, not a vertical box face), rounded coping stone (half-round profile), algae stain band by height in shader, railings on top (instanced balusters + tube top rail) with gaps at steps |
| Shingle beach | 14–22 m | The hero surface — profile below |
| Waterline + sea | to fog | §7.3 |
| Pier (east) | silhouette | §7.4 |

### 7.1 Shingle profile (model the berm, not a ramp)

Real shingle beaches are a **ridge**, not a slope: storm berm crest
near the seawall, steep seaward face, flatter runnel, then the swash
slope into the sea. Profile points (height above sea level, across):

```
seawall toe  +2.6m ── crest +3.1m (rounded, r≈2m) ── face falls
  1:6 to +1.2m ── runnel dip +1.0m (shallow trough, damp dark) ──
  swash slope 1:10 to 0m ── continues under water to −2m at sea plane
```

- Built as coast-spline distance-field carve (§4.1) so the profile
  follows the bay curve; crest height wanders ±0.3 m along its length
  (low-freq noise) — a dead-straight crest reads as a road embankment.
- Surface: shingle speckle texture (CC0/procedural, grey-brown pebble
  noise, two scales blended by world UV) + normal detail near camera;
  **wet band** darkens + specular sheen below +0.8 m in shader;
  scattered larger stones (displaced icospheres, 0.15–0.5 m, instanced,
  denser at crest and groyne roots), seaweed/driftwood decals along
  the strandline, litter/broken deckchair in grey state only.
- Walkable to the waterline (soft boundary: deepening water + current
  push, no invisible wall). Telegraph rings must read on shingle —
  mid-value, low-contrast speckle; test at liberation 0 / 0.5 / 1.

### 7.2 Groynes — the south-coast rhythm

- Timber groynes every ~25–35 m (compressed), running from crest into
  the sea, tops following a **sloped profile** stepping down seaward.
- Construction per groyne: two rows of tapered posts (instanced,
  0.18 m dia, height jitter ±8 cm, slight lean jitter ±2°) + horizontal
  planks (bevelled boxes — timber *is* boxy, edges radiused, ends
  weather-rounded) between them, plank gaps and one or two missing/
  broken planks in grey state. Dark wet timber, algae-green stain to
  waterline height in shader, foam edge decal where swash meets them.
- One instanced draw for all posts, one for all planks, per chunk.
  The repeating diagonal rhythm marching into the sea is unmistakably
  St Leonards/Hastings — protect the spacing regularity, jitter only
  the weathering. Groynes are climbable-height cover, not walls:
  collision as low barrier with step-over gaps at the crest end.

### 7.3 Sea

- One plane (or 2–3 segment strips for a gentle swell silhouette at
  the shore), custom shader: blue-hour teal, moving foam lines at the
  waterline (distance-to-shore based, two scrolling bands), specular
  streak path from the sky break (faked, no planar reflections),
  fog to horizon. Vertex swell amplitude ≤0.15 m near shore so foam
  and groyne waterlines stay registered.
- Grey state: colder, flatter, dirtier foam. Freed: warmer glint,
  pier lights reflect as emissive streak decals. Transparency budget:
  sea is opaque; foam is shader, not alpha planes (§11).

### 7.4 Pier silhouette (east)

Merged low-poly (≤4k tris): instanced tapered pile pairs marching out
to sea with cross-bracing tubes, bevelled deck slab with slight camber,
pavilion mass (lathe/extruded profile, roof curve true to a seaside
pier), lamp posts along deck. Grey: dead lights, one broken deck
section gap. Freed: warm string lights (emissive points + sprite
glow, no extra dynamic lights) — the Act I colour-return beacon.
Sits on true bearing east; visible from Warrior Square and Grand
Parade as the orientation landmark.

### 7.5 Beach huts, steps, dressing

- Hut row at prom back edge / beach top where geography allows:
  bevelled-extrusion body, pitched roof with rounded ridge cap,
  per-hut instance colour — **muted/boarded grey → repainted bright on
  liberation** (cheapest joyful colour moment on the seafront).
- Beach steps/ramps at Warrior Square and London Road axes: swept
  profile with rounded nosings, side cheek walls curved into the
  seawall, handrail tube. Ramps ≤1:12 where the fiction allows
  (accessibility is also place truth).
- Fishing boats on shingle (Hastings Old Town end): hull as lofted
  profile (never a box boat), keel sunk into a shingle hollow carved
  by pad, nets/crates scatter, net shops = tall black tarred huts
  (bevelled, vertical plank texture) behind.

---

## 8. Streets & pavements — ribbons, camber, fillets

Streets are where blocky usually wins, because flat rectangles are
easy. The ribbon method (§5) makes the right thing the easy thing:

- **Road ribbon:** centreline spline × profile — crown camber 2%,
  gutters dished at edges, height graded smooth along length even on
  hills (terraces step, road flows). Junctions: overlapping ribbons
  blended by pad-flattening + **corner fillets radius 3–6 m** on
  pavement corners; no knife-point kerb corners.
- **Kerb:** swept profile (rounded top arris, 12.5 cm upstand),
  **dropped kerbs** at crossings/driveways as profile morphs along the
  sweep — a small detail players read instantly as "real street".
- **Pavement:** ribbon at kerb-top height, slab joints in
  texture/normal (0.9 m grid, jittered tone per slab), cracked/lifted
  slab decals in grey state, tactile paving tint at crossings,
  drainage gullies (dark inset + grate lines in texture) at gutter
  low points, manhole covers as slightly domed discs (lathe) flush
  in the road.
- **Markings:** centre dashes, parking bays, crossing stripes as
  decals conforming to ribbon height (+1 cm offset, polygon offset),
  faded/cracked in grey state, repainted on liberation. Merged into
  chunk, no per-marking draw calls.
- **Puddles:** shallow dished decals in gutter/pavement low spots with
  specular streak fake (lamp reflection smear), not planar reflections;
  count by liberation/weather, <30% transparent screen budget.
- **Hill streets:** road graded, houses on stepped pads, front gardens
  as eased banks or retaining walls (stone/brick, rounded coping),
  steps to front doors (rounded nosings), hedges absorbing level
  change. The *section* sells the hill; never float a terrace row.
- **Closes/alleys** (Edinburgh, Rye, northern back alleys): narrow
  ribbon, sett/cobble texture, stepped profile where steep (treads
  with rounded nosings, landings), walls close enough to touch —
  compression is the identity.

Arena fairness: junction boxes, square lawns and market spaces keep
≥6 m clear readable ground for silence/slam telegraphs; prop scatter
excluded from arena centres by mask, in every zone, no exceptions.

---

## 9. Warrior Square gardens & bandstand (Zone 1 heart)

A formal seafront garden square: stucco terraces around, gardens
sloping gently to the promenade, bandstand as the local landmark.
Model it as terrain + feature, not as a flat lawn texture:

- **Lawns:** heightfield with gentle mounding (±0.4 m, eased), mowing
  stripes in texture (direction per lawn panel), worn patches at
  desire-line corners (mask-painted), arena-flat panel kept level for
  fair fights with telegraph-readable mid-green.
- **Paths:** curved swept ribbons (gravel/paving), cambered slightly,
  edged with low rounded stone kerb profile; path junctions filleted.
  Desire lines as faint dirt decals cutting corners — sporadic truth.
- **Flowerbeds:** raised soil mounds (eased profile, dark mulch mask),
  planting as instanced displaced-blob shrubs + flower speckle decals;
  grey state: bare soil, dead stems, litter; freed: colour speckle
  density + bloom tint driven by liberation value. No alpha-card
  flower fields (fill-rate); blobs + speckle read better on a phone.
- **Hedges:** merged displaced rounded boxes / blob chains, clipped
  top profile with noise-softened silhouette, darker AO at base;
  heights 0.6 m (bed edging) and 1.4 m (boundary), gaps at gates with
  gate pillars (bevelled, ball finial lathe).
- **Trees:** tapered, slightly bent trunk tubes + 3–5 branch tubes +
  canopy of 3–6 displaced icosphere blobs (two-tone vertex colour,
  wind sway by vertex shader on High only). Plane/lime shapes for
  square/street, wind-pruned lean toward land on the seafront —
  coastal truth. ≤800 tris per tree near, canopy-blob LOD far,
  instanced per species.
- **Bandstand (hero feature, Blender or careful procedural, ≤2.5k
  tris):** octagonal plinth (bevelled extrusion, two worn steps with
  rounded nosings) → slender tapered columns (lathe, 8×) with curved
  spandrel brackets (tube arcs) → **bell/conical roof as lathe
  profile** with eased eaves curve, finial sphere + spike, valance
  fringe as scalloped extruded ring → railings (instanced balusters +
  tube handrail) with entrance gap → floor boards texture, hanging
  lamp (emissive). Grey: peeling paint (instance tint + decal),
  missing valance section, dead lamp. Freed: repainted cream/teal,
  warm lamp, bunting catenary tubes to corner posts. The bandstand is
  a stage: keep its floor arena-clear, sightlines from all paths.
- **Benches/lamps/bins:** bench slats bevelled with curved back
  profile (swept), cast-iron ends as extruded outline; lamps lathe
  profile shared with promenade; bins tapered cylinders with domed
  lids. All instanced, all state-tinted.

---

## 10. Hills, cliffs & rock — geology has profiles too

British hills are not one shape. Model the *landform type*, then dress:

| Landform | Profile | Construction | Where |
|---|---|---|---|
| Chalk Down | Smooth whaleback, steep scarp one side, gentle dip slope other; dry valleys (coombes) as eased V notches | Heightfield, large smooth shapes, grass mask, flint scatter at scarp foot | Sussex Downs backdrop, Seven Sisters hinterland |
| Chalk cliff | Near-vertical white face, grass cap with rounded lip overhanging slightly, wave-cut platform + fallen blocks at foot | Blender/feature loft for face (strata bands vertex-coloured), heightfield cap + platform, boulder scatter | Seven Sisters, Beachy Head silhouette |
| Sandstone crag / castle rock | Steep plug with buttresses, clefts, scree apron; summit flattened by building | Blender sculpt (§6), profile loft fallback; scree cone = eased heightfield fill + rock scatter | Edinburgh Castle rock, Stirling-type crags |
| Moor edge | Long convex shoulder, gritstone edge outcrop band, heather/grass mask, peat-dark gullies | Heightfield + outcrop feature strip (displaced boxes merged, strata) | Pennine/northern horizons |
| Valley side (Welsh) | §12 | Heightfield benches + terraces | Valleys, Swansea hills |
| Shingle spit / marsh | Near-flat, huge sky; shingle ridges as low eased berms, marsh channels carved splines, mud mask | Heightfield micro-relief only (±0.5 m), water channels shader-dark | Dungeness, Pevensey |
| Harbour cliff town | Cliff + steep lanes + harbour arm curve | Feature cliff + stepped lane ribbons + swept harbour wall | Whitby, Hastings East/West Hill |

Cliff/rock rules:

- **Strata, not noise soup:** horizontal banding in vertex colour /
  texture aligned to world height, slight ledges modelled as profile
  steps with eased (not 90°) breaks; vertical joint cracks as dark
  streak decals. A cliff that is uniform noise reads as a potato.
- **Talus/scree apron** at every cliff foot: eased cone fill +
  instanced angular-rounded boulders (displaced icospheres, flatter
  shading) decreasing in size away from face. No cliff meets flat
  ground at a clean line — geology sheds.
- **Grass cap lip:** terrain rolls over the cliff edge with a rounded
  lip (r ≈ 1–2 m) before the face; white face starts below the lip.
  The bright line of chalk under green is the Seven Sisters read.
- **Gullies:** shallow spline-carved channels down big slopes with
  darker wet mask + stone scatter; they guide the eye and the rain
  streaks, and stop slopes reading as ramps.
- Backdrop hills beyond playable ground: LOD2 heightfield + fog +
  silhouette correctness over detail. Spend tris where feet go.

## 11. Rivers, canals & harbours — water in carved beds

One mechanism (§4.1 spline carve), four profiles:

| Water | Channel profile | Banks & dressing | Water surface |
|---|---|---|---|
| River (valley/Shires) | U/V channel 6–14 m wide, riffle shallows + deeper pools by profile wander | Eased grass banks, occasional stone revetment, alder/willow blobs, footbridge arch | Ribbon strip in channel, flow-scrolled normal/foam streaks, level below bank top |
| Canal | Trapezoid cutting, flat water pound between locks, towpath one side at bank height | Stone/brick chamber walls at locks (bevelled, rounded coping), mitred lock gates (bevelled planks + balance beams), bollards, narrowboats (lofted hull, cabin bevelled, painted instance colours), warehouse wharf pads | Still, dark, reflective-streak fake; lock pound level steps are the identity |
| Urban river / Thames | Wide (30 m+ compressed), embankment walls with curved coping, steps down to foreshore mud at low state | Bridges as arch lofts + parapet profile, lamp rhythm, moored boats | Wide plane strip, tidal mud mask by height, bridge arch shadows baked |
| Harbour | Curved swept harbour wall (rounded coping, bollards, ladders), inner basin | Fishing boats on mud/shingle at low state, crates/nets, fish-market pad | Basin plane, boat hulls sit in carved hollows |

- **Bridges:** arch as extruded profile with eased intrados curve
  (never a flat slab on two boxes), parapet swept profile, road ribbon
  grades over the crown; towpath passes under canal bridges with the
  classic rope-worn arch. Viaduct (northern/valley): repeated arch
  lofts instanced, piers tapered — silhouette landmark tier.
- **Weirs/sluices:** stepped eased profile + foam streak shader;
  sound cue does half the work.
- Water levels are data per reach (§4); banks, algae lines and mud
  masks derive from level in shader, so a lock pound or tide state
  change never needs repainting. Opaque water + shader foam only;
  no transparent water planes stacking over terrain (fill-rate).

## 12. Edinburgh rock & Welsh valleys — the two hard tests

### 12.1 Edinburgh: ridge, rock, gardens drop

The section *is* Edinburgh: Castle rock plug → ridge street (Royal
Mile character) with closes dropping steeply both sides → Princes
Street gardens in the drained loch hollow → New Town ridge beyond.
Model the section compressed, compass-true:

- **Castle rock:** Blender-sculpted crag (§6, ≤5k tris hero): steep
  buttressed plug, clefts, scree/grass apron blending to gardens,
  summit pad for castle walls (merged silhouette + floodlit freed
  state). Honey-grey sandstone strata; haar fog swallows the top in
  grey state — silhouette first, detail second.
- **Ridge street:** graded road ribbon along the spine, tenements
  4–6 storeys on stepped pads (crow-stepped gables, tall chimney
  stacks — kit variants, `GRAPHICS_SWARM_ENVIRONMENT.md` §4),
  setts (stone sett texture, crowned profile) not tarmac.
- **Closes/wynds:** narrow stepped ribbons cutting down both flanks,
  walls touching-close, landings, archway entries (bevelled extrusion
  arch), lamps relit on liberation. Steepness is the gameplay:
  vertical shortcuts, ambush geometry, view reveals.
- **Gardens drop:** eased banked hollow below the ridge — lawns,
  paths, trees, railings — with the rock looming over; retaining
  walls curved in plan, rounded coping. Arthur's Seat as LOD2
  backdrop silhouette (lion-couchant profile, grass/rock mask).
- Palette: honey-grey sandstone, slate, haar white under the global
  teal/amber grade. Red brick here = failed screenshot test.

### 12.2 Welsh valleys: terraces climbing the walls

- **Valley section:** V/U cross-profile, river + road + railway
  squeezed along the floor, stone terraces in contour rows climbing
  both sides, chapel mid-slope, valley head closing the sky at the
  end. Vertical exaggeration at the top of the §2 range — the walls
  must *loom*; a gentle green bowl is not a valley town.
- **Terrace benches:** each row on a flattened bench cut into the
  slope (pad + retaining wall + eased bank above), slate roofs,
  stepped party-wall heights following contour. Streets are contour
  ribbons with switchback links; back lanes stepped.
- **Dressing:** spoil tips as smooth grassed cones (displaced
  icosphere squashed, path spiral decal), slate scree scatter,
  chapel (steep slate roof, arched windows emissive-warm when freed —
  singing is audio's job), bilingual-character signage (generic,
  respectful), rain that means it: denser streaks, darker wet stone.
- **Swansea variant:** bay curve (coast spline arc), docks pads +
  cranes silhouettes, slate hills behind — beach + industry together,
  never a generic seaside reskin of St Leonards.
- Liberation tell: valley greens and slate-blue return, chapel
  windows warm, terraces' doors repainted row by row uphill.

### 12.3 Other terrain signatures (one line each, same method)

- **Rye:** cobbled hilltop — steep lanes up to church tower pad,
  harbour flat below; the climb is the zone.
- **Pevensey:** marsh flat + shingle bay + castle walls; emptiness
  and sky are the modelling (resist clutter).
- **Dungeness:** shingle desert micro-berms, tarred huts, beached
  boats in hollows, lighthouse + power-station silhouettes.
- **Whitby:** harbour split by river, 199-step character stair ribbon
  to abbey cliff silhouette, sandy/shingle mix beach.
- **Oban:** harbour curve amphitheatre, McCaig's Tower-type colosseum
  ring on the hill (instanced arches on a lofted ring), island
  horizon LOD2.
- **Northern mill town:** canal + mill mass + chimney, cobbled back
  alleys, moor shoulder on horizon; **Kendal** limestone grey,
  **Carlisle** red sandstone + castle — same kit, different stone
  and section.
- **London:** Thames spine + bridges, flat districts each with own
  section (stucco square, market street), Great Beacon landmark;
  colour returns district by district.

---

## 13. Vegetation, rocks & scatter masses

- **Trees:** §9 construction; species by silhouette (plane/lime
  street, pine/wind-pruned coast, willow river, bare winter hedge-row
  trees in grey state). Canopy blobs two-tone vertex colour; no
  alpha-card canopies on Low (overdraw); sway shader High only.
- **Hedges/bushes:** blob chains / displaced rounded boxes, clipped
  or wild profile per place; front-garden hedges absorb pad edges.
- **Grass:** texture + mask colour variation + tuft scatter (small
  crossed cones/blobs instanced, near ring only) at path edges,
  wall feet, beach crest (marram clumps on shingle — coastal truth).
  No full-field grass blades on a Mali budget.
- **Reeds/rushes:** tapered tube clusters at river/canal/marsh edges,
  instanced, wind bend in vertex shader if budget allows.
- **Rocks/boulders:** 3–5 displaced-icosphere variants instanced
  everywhere (cliff foot, shingle, valley, moor), per-instance scale/
  rotation/tint; angular for scree, rounded for beach/river stones —
  water rounds, frost splits: geology in the scatter choice.
- **Rubble/debris (grey state):** low displaced-blob piles + broken
  bevelled planks/bricks instanced; cleared by liberation threshold
  (§15). Rubble is rounded piles, never a scatter of raw cubes.

---

## 14. Chunking, culling, LOD & streaming

Inside a zone (not open-world streaming, per `WORLD_ARCHITECTURE.md`):

- **Chunks 24–32 m** along streets/coast (terrain chunks aligned to
  the same grid). Static geometry merged per chunk per material;
  repeats instanced per chunk; scatter instanced per chunk with
  density rings. Only chunks within fog/cull distance (~90–120 m
  compressed, tuned per zone) render or update.
- **Frustum culling** per chunk (bounding sphere); **manual occlusion**
  hints where geography guarantees it (behind castle rock, inside
  closes, valley bends) — cheap portal flags, no occlusion queries
  on Mali. Landmarks exempt from culling (they are the orientation)
  but swap to silhouette LOD.
- **LOD by distance with hysteresis:** terrain grid rings (§4.2),
  houses full → shell → box+roof+chimney silhouette, trees canopy
  blobs → single blob → billboard-free disappearance into fog,
  scatter density halved then off. Switch sooner on Low; never pop
  inside telegraph range — LOD changes beyond ~35 m or in fog.
- **Seams:** chunk skirts (§4.2) + shared edge heights sampled from
  the same `h(x,z)` (identical function ⇒ identical edge vertices);
  splat masks from world-space rules so materials don't seam.
- **Streaming:** zone loads whole (compressed footprint is small);
  chunk meshes built at zone entry behind the launch gate, shaders
  pre-compiled, textures preloaded — no mid-street hitches. Dispose
  geometries/textures on zone teardown; re-entry must not grow memory.
- **No per-frame allocation** in terrain/scatter update; liberation
  lerps are uniform/attribute writes; water/foam/sway are shader time
  uniforms. Pool matrices/vectors (per `PERF_CHECKLIST.md`).

### 14.1 Collision & navigation from the same data

- `heightAt(x,z)` analytic from §4.1 composition — feet, scatter
  placement, projectile ground hits and camera floor all query the
  one function. Feature meshes (rock, cliff, bandstand) add simple
  capsule/box colliders; steps/ramps are height-profile features,
  not collider staircases.
- Slope > ~28° or water depth > knee = soft-block with readable
  cause (planting, rock, current), never invisible walls where
  geography can do the job. Nav grid derived from slope + pads +
  spline network at zone build; closes/steps marked as vertical links.

---

## 15. Budgets — environment inside the phone ledger

Hard caps (visible, per frame, shadow pass included): **≤60 draw
calls, ≤150k tris (aim 80–120k), ≤8 bound textures ≤1024², 1
directional + ≤2 point lights, transparent overdraw <30% screen,
dynamic resolution 0.7–1.25×.** Environment share below; characters/
combat/HUD get the rest. If a zone cannot hit the ledger, cut prop
types and scatter density before cutting identity terrain.

| Environment system | Draw calls | Tris (visible) | Notes |
|---|---|---|---|
| Terrain chunks (all LOD rings) | 4–8 | 10–18k | One ground shader/material |
| Roads/pavements/prom/paths ribbons | 3–5 | 6–10k | Merged per chunk, atlas |
| Beach + groynes + huts | 3–4 | 4–7k | Posts/planks/huts instanced |
| Sea/river/canal water + foam | 1–2 | <1k | Shader does the work |
| Houses/roofs/windows/doors (kit) | 8–12 | 25–40k | Instanced/merged per chunk |
| Props (lamps/bins/cars/hedges/stalls) | 8–10 | 8–14k | One instanced draw per type/chunk |
| Vegetation (trees/hedges/tufts) | 3–5 | 5–9k | Blob canopies, density rings |
| Scatter (stones/rubble/reeds) | 3–4 | 2–4k | Instanced variants |
| Landmarks + signage | 3–5 | 4–8k | Silhouette meshes, emissive detail |
| Decals/light pools/puddles | 2–3 | <1k | Merged, conforming |
| **Environment total** | **~38–50** | **~65–100k** | Leaves headroom inside ≤60 / ≤150k |

Per-feature tri budgets: hero landmark ≤3–5k, supporting ≤1.5k,
bandstand ≤2.5k, pier ≤4k, lock complex ≤2.5k, tree near ≤800,
groyne (all, instanced) ≤3k, beach hut ≤300, boat ≤600. Texture:
one kit atlas ≤1024² + one ground atlas ≤1024², mipmaps on,
anisotropy ≤4, KTX2/Basis if pipeline allows else WebP; normal maps
only where they read (shingle near, wet road, setts, brick).
Shadows: baked AO in vertex colours + blob shadows; one 512/1024
shadow map max or baked building shadows; no shadow-casting points.

**First cuts if fps is short (environment order):** render scale →
dynamic shadows to baked/blob → scatter density/LOD earlier → rain/
foam/glow size → texture size → cull distance in. **Never cut:**
beach presence in seaside zones, landmark silhouette, telegraph
ground readability, rounded profiles (they are cheap; cutting them
saves nothing and costs the look Neil asked for).

---

## 16. Grey → colour: terrain state dressing

Per-area liberation `lib` 0..1 drives terrain dressing by lerp/
threshold, no rebuilds (system in `GRAPHICS_SWARM_ENVIRONMENT.md` §6;
terrain specifics here):

| Terrain element | Grey (lib 0) | Freed (lib 1) |
|---|---|---|
| Beach | Litter, broken deckchair, dead pier lights, dull shingle | Huts repainted, deckchairs, pier/prom lights, warmer glint |
| Prom/streets | Cracked slabs, faded markings, puddle-dirty, weeds in joints (tuft scatter on) | Markings repainted, cracks faded, weeds gone, planters/bunting |
| Gardens | Bare beds, dead stems, worn lawn, peeling bandstand | Flower speckle, green lawn, bandstand repainted + lamp + bunting |
| River/canal | Silted, debris, grey boats, lock gates rotten | Narrowboats repainted, towpath swept, gates sound, reeds green |
| Hills/valley | Drained greens, spoil grey, chapel dark | Greens return uphill row by row, chapel windows warm |
| Rock/cliff | Haar/fog-swallowed, floodlights dead | Castle floodlit, closes relit, paths lamp-lit |

Transition: animate `lib` 0→1 over ~4–6 s with a light sweep from the
landmark outward; the next area beyond the gate stays grey in the
same frame. Capture the before/after pair from one camera per zone —
that pair is the game selling itself, and the QA gate (§17).

---

## 17. QA gates — anti-blocky & place tests (binding)

No terrain ships on a claim. It ships on screenshots + numbers:

- [ ] **Profile check:** cross-section drawing exists and the build
      matches it (prom/seawall/berm/waterline; valley; rock/gardens).
- [ ] **No banned geometry:** zero raw boxes/stepped stacks faking
      landform; manufactured edges bevelled; terrain smooth normals.
- [ ] **Crease audit:** walk the zone; no visible blend crease lines,
      floating scatter, sunk/floating feet (`heightAt` = mesh).
- [ ] **Screenshot test:** HUD-hidden shot nameable as that place
      (beach reads "beach" before "road"; Edinburgh reads rock+ridge;
      valley reads walls+terraces). Grey/freed pair, same camera.
- [ ] **Telegraph readability:** silence/slam rings read on every
      local ground (shingle, setts, lawn, towpath) at lib 0/0.5/1.
- [ ] **Budget ledger printed:** draw calls / tris / textures inside
      §15; chunk culling + LOD verified; fog = cull distance.
- [ ] **Phone verdict:** Neil's device, walk + spin camera + combat;
      FPS/frame-time counter on; headless screenshots are smoke only.
- [ ] **Licence log:** CC0/OSM/own-work sources recorded, OSM
      attribution present, no Google imagery, no logos, £0 audit clean.

---

## 18. Build order (immediate, small, in sequence)

1. **Zone 1 section pass:** seawall curved profile + shingle berm
   profile + wet band + groyne instancing + beach steps + hut row
   liberation repaint (closes `PLACE_AUTHENTICITY.md` §7 gaps).
2. **Ribbon streets:** Grand Parade/Norman Road camber, kerbs with
   dropped crossings, junction fillets, conforming markings/puddles.
3. **Warrior Square:** mounded lawns, curved paths, beds/hedges,
   bandstand feature build, arena-clear panel.
4. **Terrain core as data:** `h(x,z)` + splines + pads + scatter rules
   in one zone file, reused by every later zone; chunk/LOD ledger in
   QA notes.
5. **Prototype the two hard tests early** (grey-box profiles only):
   Edinburgh rock+closes section, Welsh valley section — prove the
   method scales before building ten zones on it. Neil approves
   profiles before detail spend.

None of this needs new spend, a new engine, or canon changes. It is
profile discipline, eased blends and instancing inside budgets Neil's
phone can hold.

---

**Bottom line:** ground is a sculpted surface with a drawn
cross-section, streets are ribbons draped over it, water sits in
carved beds, and scatter breaks every straight line the kit leaves
behind. Do that, and St Leonards gets its shingle berm and groynes,
Edinburgh its rock, the valleys their looming walls — rounded,
natural, recognisable, £0. Kit underneath, place on top, Neil's
screenshot test is the gate.
