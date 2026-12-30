# Crusade Britain — MODELLING: Props & Vehicles

For Neil (boss, final word) and every modelling/build agent. £0 only,
licence-clean, canon untouched, **no game files edited by this document,
nothing hosted**. 2026-12-30.

**Scope:** cars and other vehicles, postbox, phone box, bus shelter,
benches, bollards, bins, market stalls, lamps, beach huts, barricades,
crates, signs and scaffolding — as one modular, instanced, destructible-
aware kit that fits a phone.

**Binding parents:** `GRAPHICS_BIBLE.md` wins on any conflict (palette,
liberation grey→colour, ≤60 draw calls, ≤150k visible tris, props =
**10 draw calls**, 30fps floor on Samsung A07-class / Mali-G57, Style 1
gritty cinematic world), `ASSET_PIPELINE.md` (£0 sources and licence
discipline), `CHARACTER_MODELS.md` (rounded, not blocky — this document
extends that rule from bodies to street furniture), `PLACE_AUTHENTICITY.md`
(every place recognisably itself; shared kit underneath, local accent on
top), `PERF_CHECKLIST.md` (instancing, LOD, worst-frame QA).

**The one-sentence rule:** every prop is a rounded/bevelled, silhouette-
first British street object built once from shared parts, merged or
instanced into a chunk, given a cheap collision proxy and a pre-made
damaged state — never a sharp-edged box, never a one-off mesh with its
own material, never a real brand.

---

## 0. Honest ceiling and non-goals

- This is **high-end mobile, cinematic stylised-real**, not photoreal and
  not a driving game. Vehicles are parked cover and place dressing first;
  nobody is opening doors, sitting in seats or reading number plates.
- Interiors are faked: dark glossy glass, a hint of seat/dash silhouette
  in texture or 2–3 dark shapes, never a modelled cabin. Same for the
  phone box (glazed shell, dark interior card, one shelf/phone shape) and
  beach huts (closed doors; opening is a state swap, not a furnished room).
- Destruction is **pre-made state swaps + pooled debris**, not runtime
  fracture physics. A phone cannot afford cloth/fracture sims in combat,
  and pre-made states look better anyway.
- No logos, badges, liveries or readable plates: no car brands, no Royal
  Mail / BT / council branding, no real shop names. Generic shapes,
  invented lettering, real street/place names only (facts, per bible §5.3).
  The red postbox and red phone box are *generic British street shapes*,
  modelled from general knowledge, not traced from a manufacturer's
  drawings or a scanned asset.

---

## 1. £0 sources: build it, or adapt CC0 — nothing else

| Route | Use for | Licence / discipline | Verdict |
|---|---|---|---|
| **Blender, modelled by us** (GPL software; output is ours) | Everything British-specific: postbox, phone box, bus shelter, beach hut, Victorian lamp, fingerpost, market stall, scaffolding, Mandate barricade | Ours entirely; commercial-safe | **Primary route.** These are simple lathe/extrude/array forms; modelling them is faster than cleaning a download and guarantees the rounded look |
| **Quaternius CC0 kits** (candidate kits named in `ASSET_PIPELINE.md`: Downtown City, Modular Streets, Zombie Apocalypse — verify contents and licence line on the pack page at download) | Vehicle base silhouettes, crates, barrels, barriers, bins, generic street clutter, grey-box stand-ins | Prefer **CC0** kits. Some newer kits are QAL: game use fine, no credit, but **never redistribute/resell the assets themselves, even modified** — keep QAL source files out of any public repo | **Base-mesh donor, never shipped raw.** Re-proportion, bevel, re-UV into our atlas, recolour/grime to the bible palette (§3.5 de-toying) |
| **Procedural Three.js primitives** (capsule/lathe/tube/bevelled extrusion, as in `CHARACTER_MODELS.md` §3) | Interim build before glTF pipeline lands; parametric repeats (bollards, crates, scaffold tubes, sign posts) | Ours | **Permanent fallback + blockout spec.** Same dimensions/pivots as the Blender version so the swap is invisible |
| Anything else (marketplace freebies, Sketchfab non-CC0, traced imagery, AI meshes of unclear terms) | — | — | **Banned by this document.** The task is Blender/Quaternius CC0; a gap item gets modelled, not downloaded from a grey area |

Licence log discipline (from `ASSET_PIPELINE.md` §7): every downloaded
kit gets one line — `name | source URL | author | licence | date |
credit required? | changes made` — plus a dated copy/screenshot of the
licence page, kept beside the models in the workspace, **not shipped in
the game**. If the licence line on the day is not CC0 or QAL-as-above,
the kit does not enter the build. No exceptions for "it looked perfect".

---

## 2. Global construction rules (every prop, no exceptions)

### 2.1 Scale, pivots, orientation

- **1 unit = 1 metre.** Hero ≈1.75m is the measuring stick; check every
  prop against a 1.75m capsule in Blender before export. A postbox that
  reaches the hero's chin is right; one that reaches his waist is a toy.
- **Origin at ground-contact centre** of the footprint (x/z centred,
  y=0 at the floor), so placement = drop on ground height, rotation =
  yaw about the object's own centre. Exceptions, named in the file:
  wall lamps/signs (origin at wall mount point), scaffold bays (origin
  at one corner post base, so bays tile), stall canopy (origin at frame
  centre, y=0 at ground, canopy modelled at height).
- **Front faces +Z** in the exported glTF (Blender: model facing −Y,
  apply the standard Y-up export; verify in-engine once, then never
  hand-flip individual props). Cars: front = +Z, driver's side is the
  **right** side (UK). Steering wheel hint, if modelled, on the right.
- Apply all transforms before export; no negative scale (mirrored UVs /
  flipped normals); rotation baked except for parts the game animates
  (stall canopy flap, hut door, bin lid, lamp head flicker is emissive
  only — see §7).

### 2.2 Rounded, not blocky (the Neil rule, applied to furniture)

Real manufactured objects have edge radii; at phone scale that radius is
what catches the rim light and separates "cinematic" from "Minecraft".
But bevels cost tris, so spend them by size and screen time:

| Object class | Edge treatment | Bevel width | Segments |
|---|---|---|---|
| Hero/unique (phone box, postbox, bus shelter, car body) | Bevel modifier, weighted normals | 0.015–0.04m | 2–3 |
| Standard (bench slats, hut, stall frame, bins, crates) | Bevel modifier or bevelled extrusion | 0.01–0.02m | 1–2 |
| Small/thin (sign plates, scaffold boards, bollard bands) | Single chamfer | 0.005–0.01m | 1 |
| Round forms (posts, bollards, postbox body, wheels, tubes) | Lathe/cylinder, smooth normals | — | radial segs below |

Radial segments by silhouette importance (smooth normals always;
`flatShading` is banned on props exactly as on characters):

| Form | LOD0 | LOD1 | LOD2 |
|---|---|---|---|
| Car wheel / tyre | 16 | 12 | 8 (or dark disc in texture) |
| Postbox body, bollard, bin body | 16 | 12 | 8 |
| Lamp post, sign post, scaffold tube | 10–12 | 8 | 6 |
| Bench/stall tube frame, handles | 8 | 6 | merged into silhouette |
| Curved canopy / shelter roof arc | 8–12 across arc | 6 | 4 |

Construction vocabulary (Blender or Three.js, same shapes): **lathe
profiles** (postbox, bollard, lamp head, litter bin), **bevelled
extrusions** (sign plates, bench slats, hut door, crate panels),
**tubes along curves** (lamp arms, stall frame, shelter frame, bike-
stand-style rails), **rounded boxes** (wheelie bin, car lower body mass,
barrier blocks), **tapered shells** (car cabin, hut roof, canopy).
Banned for visible parts: raw `BoxGeometry`/cube with 90° edges, cones
under 12 segments, zero-thickness planes for anything the player can
walk around (canopy cloth and scaffold netting are the only near-plane
exceptions, and they get a solidify/bevelled edge or a frame to hide it).

Weighted normals (Blender: Bevel + Weighted Normal modifiers, or
`shade_auto_smooth` by angle ≈30–40°) on every hard-surface prop: flat
faces stay flat, bevels shade as a highlight roll. This one step is most
of the difference between "rounded" and "melted".

### 2.3 One material, one atlas, vertex/instance colour

- All props share **ATLAS_A** (architecture atlas, bible §5.2: 2048²
  High / 1024² Low, albedo + normal + ORM). No prop gets its own
  texture, ever. Painted metal, timber, plastic, glass-dark, canvas,
  concrete and rust live as atlas cells; variation comes from
  **per-instance colour** (hue ±6%, value ±8%, the bible anti-clone
  lottery) and vertex-colour grime/AO baked in Blender.
- **Glass is faked opaque**: near-black blue-grey, low roughness, env
  streak in the ORM/emissive channel. Real transparency is rationed by
  the bible transparency budget (<30%, rain/halos first). Exceptions
  allowed one merged transparent bucket (§5): bus shelter side panels
  and phone-box glazing *only if* the frame budget proves it; default
  is smoked-opaque with a lighter sky-reflection gradient painted in
  the atlas cell. It reads better at blue hour anyway.
- **Emissive is a channel, not a material**: lamp heads, bus-stop flag
  edge, Mandate barrier strip, car light lenses (dead grey / faint
  amber when freed) ride the atlas emissive/ORM packing. No extra draw
  call for "the glowy bit" (bible §2 rule, applied to props).
- Wet look comes free from the world: low-roughness ORM on horizontal
  surfaces (car roofs/bonnets, bench slats, hut roofs, bin lids) so the
  storm-break light and lamp pools streak across them. Roughness jitter
  per instance stops a row of identical wet cars.
- Red is rationed (bible §1.2): postbox, phone box, danger/Mandate
  accents, one red car in a street at most. Amber is sacred: lamp glow
  and liberation only — no amber market canopies competing with Beacon.

### 2.4 Liberation states (grey → colour, per area)

Every prop type declares how `lib` (0 grey → 1 freed, bible §6) shows:

1. **Instance-colour lerp** (default): desaturated cool tint → true
   colour. Beach huts are the showcase (muted/boarded → bright painted
   lottery colours); cars, bins, benches, stall canopies follow.
2. **Visibility swap at lib threshold**: black bags, rubble, boarded
   panels, Mandate notices and scaffolding exist in grey, gone when
   freed; planters, bunting, deckchairs, hanging baskets appear only
   when freed. Swap during the liberation wave, never pop in view
   outside it.
3. **Emissive warm-up**: lamps dead/cold-flicker → sodium-warm steady
   (`#ffb45e`), bus flag and phone-box interior light likewise, in
   sequence along the street during the 4–6s wave.
4. **Damage-decal fade**: rust streaks, grime and cracked-glass decals
   (merged decal bucket) fade as lib rises — "repairs" without new
   geometry.

A prop with no liberation tell is unfinished. Even a bollard gets the
tint lerp and a cleaner reflective band when freed.

---

## 3. The modular kit: shared parts, not 40 bespoke models

Build ~18 shared parts once; every prop in §4 is an assembly of them.
This is what makes the kit modular, keeps UVs/atlas cells shared, and
lets a new town variant be a re-assembly, not a remodel.

### 3.1 Shared part library

| Part | Parametric axes | Used by |
|---|---|---|
| `post_round` | height, radius, base flare on/off, collar rings | lamps, signs, bus flag, bollard variant, lifebuoy-style posts |
| `post_square` | height, section, cap style | fingerpost, stall legs, hut corner, fence/barricade upright |
| `panel_bevelled` | w×h×t, frame inset on/off | sign plates, hut door/walls, shelter side, stall counter, barrier board, crate side |
| `slat` | length, section, end round | bench seat/back, crate, pallet, scaffold board, hut cladding hint, groynes are environment's |
| `tube_bent` | curve, radius | lamp arm, shelter roof frame, stall canopy frame, bench armrest, car roof rail |
| `canopy` | w×d, pitch/curve, scalloped edge on/off | stall awning, bus shelter roof, hut roof, phone-box roof cap |
| `wheel` | radius, width, hub style (steel/alloy/van) | all vehicles; one geometry, scaled per class |
| `glass_panel` | w×h, frame bars count | car windows (as inset shell), phone box sides, shelter panels, hut window |
| `door_shell` | w×h, handle side, window inset | car doors (texture-seamed, not opening), hut door, phone-box door |
| `block_concrete` | w×h×d, chamfer | barrier feet, planter, bench ends, bollard base, sign base |
| `tube_scaffold` + `coupler` | length; coupler = small rounded clamp | scaffolding, temporary fencing, stall frame variant |
| `mesh_panel` | w×h, grid density in texture (alpha-tested, not transparent) | Heras-style fencing, scaffold netting, stall side, cage |
| `bag_blob` | ellipsoid cluster, 3 seeds | black bags, rubble piles, sandbags (squashed variant) |
| `crate_shell` | size, open/closed, slatted/solid | crates, recycling box, fish boxes (Old Town), planter |
| `lamp_head` | Victorian lantern / modern curved head / wall bulkhead | lamps, shelter light, hut porch light |
| `sign_face` | plate + text cell in atlas (per-zone text baked into atlas cells, §4.13) | street plates, fingerpost arms, bus flag, notices |
| `debris_shard` | 4–6 small bent/triangular pieces | destructible debris pool (§7) |
| `blob_shadow` | radial-gradient quad, merged | contact grounding under every prop (bible: baked/blob shadows on Low) |

### 3.2 Grid and sockets

- Placement grid **0.25m** for furniture, **0.5m** for vehicles/stalls/
  huts/scaffold bays; yaw snaps to street direction ± jitter (§8).
- Socket points (empty objects in Blender, exported as named nodes or
  documented offsets): `socket_lamp_halo` (halo sprite + light pool),
  `socket_sign_face`, `socket_search` (loot/interact point),
  `socket_debris` (burst origin), `socket_door_hinge` (hut/stall flap
  if animated), `socket_banner` (bunting/string lights when freed).
  Sockets are data, not geometry — zero tris.
- Stacking rules baked into pivots: crate on crate (0.6m module),
  scaffold lift on lift (2.0m), barrier board on feet, stall counter +
  canopy frame + goods tray as three stackable layers.

### 3.3 Naming and file layout (proposed, for Neil/build lead to confirm)

```
props/
  kit_parts.blend            shared parts, one collection per part
  veh_hatch.blend  veh_estate.blend  veh_van.blend  veh_bus.blend
  prop_postbox.blend  prop_phonebox.blend  prop_busshelter.blend
  prop_bench.blend  prop_bollard.blend  prop_bin_wheelie.blend ...
  export/  *.glb  (LOD0/1/2 + COL proxy + DMG states in one file)
  ASSET_LOG.md  licences/    (Quaternius downloads + licence copies)
```

Naming in-engine: `prop_<type>_<variant>_lod<0|1|2>`,
`..._col` collision proxy, `..._dmg1|dmg2` damaged states. One glTF per
prop type containing all LODs/states/proxy as named nodes; the loader
picks nodes, so a state swap is a node visibility/buffer swap, not a
new download.

### 3.4 Blender build recipe (per prop, ~the same every time)

1. Blockout from primitives at true metres against the 1.75m capsule;
   silhouette check from the game's camera angle, not from front view.
2. Bevel modifier (width per §2.2, segments 1–3, angle-limited) +
   Weighted Normals; Mirror/Array for repeated slats, bars, scaffold.
3. UV unwrap into ATLAS_A cells at world-scale texel density (bible:
   mismatched texel density is what looks fake); 8px gutters.
4. Vertex-colour AO/grime bake (Cycles bake to vertex colours, £0) —
   contact darkening under canopies, inside shelter, wheel arches.
5. LOD1/LOD2 by Decimate (collapse, preserve silhouette edges) + manual
   deletion of sub-5cm detail; never decimate the silhouette curve of a
   car roof or postbox cap.
6. Collision proxy (§6) and damaged states (§7) as separate nodes.
7. Export glTF binary, Y-up, apply modifiers, no cameras/lights;
   record tri counts per LOD in the asset log line for the prop.

### 3.5 De-toying Quaternius donor meshes

Quaternius is stylised; shipped raw it will fight the gritty world.
Mandatory pass before any donor mesh enters a build: rescale to true
metres and UK proportions (cars narrower/lower than US-styled donors),
bevel or smooth-shade every hard edge, delete cartoon oversize details
(huge handles, chunky mirrors), re-UV into ATLAS_A, desaturate colours
into the bible palette, add vertex grime and wet-roughness tops, replace
wheels with our `wheel` part. If de-toying takes longer than modelling
from primitives, model it — log the decision either way.

---

## 4. Prop catalogue (dimensions, construction, budgets)

Tri counts are **LOD0 / LOD1 / LOD2 ceilings**, not targets to spend up
to. Counts include wheels/frames/goods stated; exclude blob shadow
(2 tris, merged) and collision proxy (never rendered). "Draw bucket"
refers to §5. Collision classes are defined in §6; destructible states
in §7. All dimensions metres, W×D×H unless stated.

### 4.1 Vehicles (parked cover; generic, unbranded, UK right-hand drive)

Shared construction: lower-body rounded mass + tapered cabin shell with
dark glass band + 4× `wheel` + light lenses (emissive channel, dead in
grey) + mirrors/handles as small bevelled shapes at LOD0 only. Panel
lines, door seams, grille and plate (blank/fogged, never readable text)
are **atlas texture**, not geometry. Wheel arches are dark inset shapes
in texture + slight body flare; no boolean arch cut-outs (tris + shading
pain for zero phone-screen gain). One geometry per class, colour by
instance; 3–4 classes total per bible.

| Vehicle | Size | Tris LOD0/1/2 | Variants (instance colour/state only) | Collision | Destructible |
|---|---|---|---|---|---|
| Hatchback | 4.0×1.8×1.45 | 2,400 / 1,100 / 350 | colour lottery (muted: silver, grey, dark blue, black, one red per street), roof rails on/off node, boarded window decal in grey | OBB solid, cover height 1.45 | §7: windows→cracked decal, tyre flat (squash node), alarm flash+chirp once; body never explodes |
| Estate / SUV | 4.7×1.85×1.65 | 2,600 / 1,200 / 400 | as hatch; taller glass band reads as family car | OBB solid, high cover | as hatch |
| Panel van | 5.0×2.0×2.5 | 2,200 / 1,000 / 350 | plain / generic trade livery shapes (no text) / Mandate grey with stencil mark | OBB solid, full cover, blocks sightlines | rear doors dent decal; searchable rear (loot) variant |
| Single-deck bus | 10.5×2.55×3.0 | 3,200 / 1,500 / 500 | seafront-route colours generic; destination blind = atlas text cell, invented route | OBB solid, landmark-scale cover; place sparingly (1 per zone max) | windows cracked; never moves in v1 |
| (Later, only if Neil asks) bicycle, mobility scooter, fishing boat on trailer | — | ≤800 each | place accent | capsule/AABB | tip-over state |

Vehicle placement: parked at kerb, yaw = street direction ±2°, wheels
straight or slight lock (front pair yaw node, two variants), gaps at
driveways/dropped kerbs. A street of perfectly aligned identical cars
is the clone failure — colour, class mix, spacing and one car
abandoned at an angle (grey areas only) break it. Cars are **cover**:
telegraphs must read against car roofs/bonnets (test at lib 0/0.5/1),
and no car may seal a fair-fight clearing (§8).

### 4.2 Postbox (red, rationed — one per junction area, a landmark in miniature)

- Pillar form by lathe profile: flared base, cylindrical body Ø0.55,
  domed cap, posting slot as dark inset box + flap line in texture,
  collection plate = blank atlas cell (no branding, no royal cypher —
  a generic crown-ish blob is still branding-adjacent; leave it plain).
- Size 0.55×0.55×1.5. Tris **450 / 220 / 90**.
- Variants: pillar (town), wall box (seafront/village, 0.4×0.25×0.6,
  mounted on wall/post), double box (station/square). Same lathe,
  scaled/re-assembled.
- Liberation: red saturates, slot flap sheen; in grey it is the one
  dull-red thing on the street — that restraint is the point.
- Collision: cylinder r0.32, solid, low cover. Destructible: **no**
  (indestructible cover; scorch/dent decal only). Searchable: no
  (it's a postbox, not a loot chest — Neil can overrule).

### 4.3 Phone box (generic glazed kiosk, red)

- Bevelled frame posts + `glass_panel` sides (smoked-opaque default,
  §2.3) + domed/stepped roof cap from `canopy` + door shell with
  handle; interior = dark card + phone/shelf silhouette shapes (≤80
  tris) visible only as shapes behind glass. "TELEPHONE"-style sign
  band = generic atlas text cell, invented lettering style, no brand.
- Size 0.95×0.95×2.55. Tris **950 / 480 / 180**.
- Variants: red town kiosk; grey/green rural kiosk (same geometry,
  instance colour); Mandate notice-plastered (decal) in grey areas;
  freed = interior warm light on (emissive + halo socket).
- Collision: AABB solid. Destructible: glass panels crack (decal) →
  one panel missing (node swap); frame indestructible. Interior is
  never enterable in v1 (door is scenery) unless Neil directs a
  hiding/quest beat — then it needs a real interior budget decision.

### 4.4 Bus shelter + stop flag

- Frame: `tube_bent` uprights + curved `canopy` roof (translucent-look
  smoked panel, opaque material) + 2–3 `glass_panel` sides with frame
  bars + perch bench slat + timetable case (atlas cell, invented
  timetable texture, unreadable at distance by design) + end panel for
  poster (generic invented poster art in atlas, defaced-by-neighbours
  variant in grey, community notice variant when freed).
- Shelter 3.6×1.5×2.45, tris **1,100 / 550 / 200**. Flag pole
  (`post_round` + `sign_face`, generic bus pictogram cell) 0.1×0.1×3.0,
  tris **160 / 90 / 40**, instanced wherever shelters aren't.
- Collision: posts = capsules, back/side panels = thin AABBs, roof
  non-colliding; player can stand inside (it's cover from one side,
  a trap from the other — good combat furniture). Destructible: glass
  panels crack→missing, roof panel dent; frame solid throughout.

### 4.5 Benches

- Slatted seat/back (`slat` ×5–7, bevelled) + cast-iron-look end frames
  (extruded profile, dark painted metal) or concrete `block_concrete`
  ends (seafront). Armrest variant (promenade) from `tube_bent`.
- Size 1.8×0.65×0.85. Tris **380 / 200 / 80**.
- Variants: park green, seafront (heavier ends, memorial plaque cell —
  blank/generic), broken (one slat missing/tilted node, grey areas),
  freed = repainted + planter/bunting socket live.
- Collision: AABB solid low (vaultable height 0.45 seat — movement
  system decides; proxy exposes seat-top height). Destructible: slats
  break one by one (node swaps), ends indestructible.

### 4.6 Bollards

- Lathe profile: tapered body, domed/rounded cap, reflective band
  (emissive-ish atlas cell, brighter when freed), base flare. Cast-iron
  town style and plain steel style from same profile, different collar
  rings. Removable variant: socket plate in ground texture.
- Size Ø0.16×0.9. Tris **180 / 100 / 40**. Instanced in runs — the
  archetypal §5 instancing case.
- Collision: cylinder r0.12 solid (small enough to path around; never
  place where it snags the joystick route, §8). Destructible: bent
  variant (pre-bent node, grey/vehicle-hit storytelling); not
  player-breakable.

### 4.7 Bins (wheelie, litter, recycling)

| Bin | Size | Tris | Notes |
|---|---|---|---|
| Wheelie bin | 0.58×0.72×1.1 | **420 / 220 / 90** | Rounded-box body tapering down, lid (separate node: closed/ajar/open), 2 wheels + handle from kit parts; lid colour lottery (green/grey/brown/blue) by instance; house-number cell blank |
| Litter bin | Ø0.45×0.9 | **300 / 160 / 70** | Lathe body, domed top with slot inset, band + generic pictogram cell; seafront variant heavier |
| Recycling box/crate | 0.55×0.4×0.35 | **200 / 110 / 50** | `crate_shell` open variant, bottles hint = 3 dark shapes or texture |

- Collision: wheelie/litter = **walk-through soft** per bible
  (bins/bags/litter walk-through) but with a push-aside nudge if the
  movement system supports it; never solid enough to trap. Searchable:
  wheelie bins yes (bible/street layout already assume searchable
  bins) — lid opens (node rotation), loot table is gameplay's.
- Destructible: tip-over state (rotated node + bag blobs spill),
  lid flies as debris; respawns upright on liberation/revisit.
- Black bags (`bag_blob`, 120/60/25 tris) cluster with bins in grey
  areas and vanish when freed — cheapest liberation storytelling in
  the kit. Walk-through, no collision.

### 4.8 Market stalls

- Layered assembly: counter (`panel_bevelled` + top slab) + 4
  `post_square` uprights + pitched `canopy` (canvas cell, striped
  variants by instance colour — stripes in texture, colour lottery
  desaturated in grey) + goods tray (instanced low shapes: crates,
  produce mounds as squashed ellipsoids with atlas colour cells,
  hanging goods row) + side curtain panel variant.
- Size 2.4×1.2×2.4 (canopy ridge). Tris **950 / 500 / 200** incl. goods.
- Variants: open trading (freed), shuttered/boarded (grey: canopy
  sagging node + board panels), Mandate checkpoint stall (grey livery,
  notice decals, barrier attached). Goods change by place: fish boxes
  (Old Town), produce (market), tat/souvenirs (seafront) — atlas cells
  + crate contents, same frame.
- Collision: AABB solid (counter height 0.95 = cover). Destructible:
  canopy tears/collapses (node swap), goods scatter (debris pool),
  counter breaks to splintered state; frame remains as cover skeleton.

### 4.9 Lamps (Victorian promenade + curved modern + wall)

- Victorian: lathe base flare, tapered fluted-look post (texture
  fluting, 12 radial), ladder bar, lantern head (`lamp_head`:
  bevelled glass box, cap, finial) — promenade/square/seafront.
  0.35 base × 4.5 high. Tris **550 / 280 / 110**.
- Modern curved: `tube_bent` sweeping arm, slim head shell, emissive
  underside — residential streets. Height 6.0, arm reach 1.8.
  Tris **420 / 220 / 90**.
- Wall bulkhead / bracket lamp: shops, alleys, hut porch. Tris
  **180 / 100 / 40**, origin at wall mount.
- Light is faked per bible: emissive head + halo sprite + ground pool
  decal via `socket_lamp_halo`, ≤3 draw calls total for all lamps'
  glow; **never a real light per lamp** (Beacon + optional nearest
  lamp on High only). One flickering broken lamp per grey street,
  steadies when freed (bible lamp grammar).
- Collision: post capsule r0.14 solid. Destructible: head breaks
  (emissive off + glass debris + bent arm variant); post indestructible.

### 4.10 Beach huts

- Timber hut: `panel_bevelled` walls with cladding in texture (vertical
  boards, normal cell), pitched `canopy` roof (felt cell), double door
  shell with diagonal brace texture, small window variant, step/plinth
  block, number plate cell (generic numerals). One geometry, colour
  lottery by instance — the liberation showcase (§2.4).
- Size 2.4×2.0×2.6 ridge. Tris **700 / 380 / 150**. Rows instanced
  along promenade back edge / beach top where geography is true
  (bible beach rule; never inland, never generic sand coasts).
- Variants: boarded door + peeling paint (grey, decal + desaturated
  instance colour), bright repainted (freed), one hut open with
  deckchair stack + kettle hint inside dark interior card (hero hut,
  quest/NPC use, +200 tris, unique merged not instanced).
- Collision: AABB solid. Destructible: door breaks open (searchable
  interior card), cladding scorch decal; structure indestructible.

### 4.11 Barricades and barriers

| Type | Size | Tris | Role |
|---|---|---|---|
| Mandate barrier (official) | 2.0×0.5×1.1 | **480 / 260 / 110** | Grey bevelled blocks + striped board + stencil-mark cell + amber strip emissive (danger ration); checkpoint/gate dressing, solid cover |
| Roadworks barrier | 2.0×0.4×1.0 | **380 / 200 / 90** | Plastic feet, red/white board (texture stripes), lamp on top variant (flicker); cones `bag_blob`-cone lathe 140/70/30 instanced with it |
| Sandbag wall | 2.0×0.7×1.0 | **520 / 280 / 120** | Squashed `bag_blob` rows, canvas cell; seafront/flood/checkpoint; soft silhouette, no sharp edges anywhere |
| Heras-style mesh fence panel | 3.5×0.1×2.0 | **260 / 150 / 70** | Tube frame + alpha-tested `mesh_panel` (cutout, not transparent — protects transparency budget) + block feet; site/works/closed-area boundary |
| Skip (bonus, works dressing) | 3.4×1.8×1.2 | **650 / 340 / 150** | Tapered bevelled shell, rim, rubble mound inside; solid, searchable, grey-area storytelling |

- Collision: all solid AABB/OBB cover (heights above). Destructible:
  Mandate/roadworks boards break (node swap to splintered halves +
  debris), sandbags slump (squashed node, cover height drops — gameplay
  must re-read proxy height), mesh panels topple flat (rotated node,
  becomes walk-over). These are the combat destructibles; budget their
  debris in §7.

### 4.12 Crates, pallets, barrels (the stackable clutter)

| Item | Size | Tris | Notes |
|---|---|---|---|
| Wooden crate | 0.6³ module | **200 / 110 / 50** | `crate_shell` slatted, bevelled edges; stacks 0.6 grid; stencil cell generic |
| Plastic fish/produce crate | 0.6×0.4×0.32 | **180 / 100 / 45** | Open top, grid texture, colour lottery; Old Town/market |
| Pallet | 1.2×1.0×0.15 | **240 / 130 / 60** | `slat` assembly; leaning variant against walls |
| Barrel/drum | Ø0.6×0.9 | **320 / 170 / 80** | Lathe with rolled ribs (profile, not texture); rust decal grey→clean freed |
| Cardboard box (flattened/wet) | 0.6×0.45×0.45 | **140 / 80 / 40** | Rounded box, sagging top node; grey-area litter, gone when freed |

- Collision: single crate walk-through soft / stack solid AABB (proxy
  chosen by stack height at placement). Destructible: **the** breakable
  — crate/barrel smash to debris + loot/searchable reveal; pallet
  splinters. Respawn rules are gameplay's; geometry states in §7.

### 4.13 Signs (cheap authenticity, budgeted in every zone)

- **Street-name plate**: bevelled plate on wall or `post_round` pair,
  real street name baked into atlas text cells per zone (bible §5.3).
  0.9×0.25 plate. Tris **120 / 70 / 30** (+posts).
- **Fingerpost**: `post_square` + 2–4 arm plates with real direction
  names ("Hastings Pier →" is the Zone 1 exemplar). Height 2.6.
  Tris **300 / 170 / 80**. Rural/coastal zones lean on these.
- **Bus flag**: §4.4. **Roadworks sign**: A-frame + triangle/plate cell,
  180/100/45. **Hanging shop sign**: bracket `tube_bent` + double-sided
  plate, generic pictogram cells (fish, loaf, scissors — no brand
  text), 220/120/60. **Mandate notice board / poster pillar**: board +
  layered notice decals (defaced variant), 350/190/85 — grey-area
  storytelling, notices swap to community board when freed.
- Text discipline: atlas text cells are per-zone; a new zone swaps
  cells, not geometry (bible place-swap rule). Lettering style follows
  bible UI: serif caps for seafront/memorial, enamel sans for street
  plates. No real business names, no copied council/transport logos.
- Collision: posts capsule solid; wall plates none. Destructible:
  plate bends/detaches (node swap, hangs by one fixing), post solid.

### 4.14 Scaffolding (decay/repair dressing; gone when freed)

- Bay module: 4 `tube_scaffold` uprights + ledgers/transoms +
  `coupler` clamps at joints (LOD0 only; LOD1 couplers become texture
  bands) + `slat` boards per lift + diagonal brace + ladder section +
  optional `mesh_panel` netting (alpha-tested) + toe boards. Origin at
  corner post base; bays tile at 2.0m, lifts at 2.0m.
- Bay 2.0×1.3×2.0 per lift. Tris per bay-lift **900 / 450 / 180**
  (tubes are the cost — 10 radial LOD0, 8 LOD1, 6 LOD2; couplers
  24 tris each, first thing cut at LOD1).
- Variants: full facade scaffold (2–3 bays × 2–3 lifts, merged per
  building, grey areas), single tower (works), freed = removed
  entirely or one bay remaining with bunting socket (repairs done).
  A scaffold the player can climb is a **gameplay decision for Neil** —
  default is scenery with solid proxy at ground lift; climbable needs
  ladder/platform collision + fall rules, not just geometry.
- Collision: ground-lift AABB solid (tubes individually would snag);
  boards above head height non-colliding. Destructible: boards break,
  netting tears (node swap); structure indestructible (it's steel
  tube; player smashing a scaffold down is neither believable nor
  cheap).

---

## 5. Instancing, merging and the 10-draw-call ledger

The bible gives props **10 draw calls** in the worst-case combat frame.
There are 14+ prop types above, so "one instanced draw per type" only
works if we are disciplined about *which* types are instanced, merged
or unique in any one chunk. The contract:

| Bucket | Calls | Contents |
|---|---|---|
| Chunk-merged static uniques | 2–3 | Postbox, phone box, bus shelter, stalls, signs, scaffolding, skip, hero hut, bus — everything placed once per chunk, merged into 1 geometry per visible chunk (ATLAS_A material, vertex colour) |
| Instanced repeat archetypes | ≤4 | Only the high-count repeats *present in this chunk*, chosen per chunk palette: e.g. residential = lamps + wheelie bins + bollards + benches; seafront = lamps + benches + beach huts + litter bins. One `InstancedMesh` per archetype, per-instance colour |
| Vehicles | 1–2 | Parked cars merged per chunk (they don't move; merging beats 3–4 archetype draws) **or** instanced per class if a chunk is car-dense; destructible/searchable hero car, if any, is the +1 |
| Glass/emissive merged | 1 | Shelter/phone glazing if transparent route is taken, lamp heads' emissive shells, barrier strips — merged across chunk. Opaque-glass default folds this into chunk-merged and returns the call to headroom |
| Destructible dynamic pool | 1 | All currently-damaged/swapped states + debris shards as one instanced pool (§7); intact destructibles live in their static bucket until first hit |
| **Total** | **≤10** | Headroom inside bible ≤60; if a chunk design needs a 5th instanced archetype, something else merges or the prop type is cut from that chunk (bible cut order: prop types before landmarks) |

Rules that make the maths hold:

- **Merge if count <8 in chunk, instance if ≥8** (bollards, bins,
  lamps, huts, cones, crates in a yard). Merging repeats costs vertices
  but zero draws; instancing costs a draw but shares geometry. Chunk
  size ~20–30m, 2–3 chunks visible through fog culling.
- **One material for everything in this document** (ATLAS_A). A second
  prop material is a draw-call bug, not a style choice. Alpha-tested
  mesh panels use the same material with alphaTest — verify the atlas
  packing supports it, or mesh panels move to the glass/emissive bucket.
- **Per-instance colour carries variation and liberation** (§2.4);
  merged uniques carry vertex colour + chunk `uLiberation`. CPU lerp
  only during the liberation transition, then static (bible §6).
- **LOD by chunk, not per prop**: near chunk LOD0, mid LOD1, far LOD2
  or culled by fog. Per-prop LOD switching inside an `InstancedMesh`
  would split draws; chunk-level LOD keeps bucket counts constant.
  LOD distances (tune on device): LOD0 <18m, LOD1 18–35m, LOD2 35m–fog
  cull (~55–70m grey, further freed). Low tier switches earlier
  (bible §9.4).
- **Shadows**: props cast into the frozen shadow map (Medium/High) or
  use merged blob shadows (Low). Small props (bollards, crates, bins)
  never cast dynamic shadows (PERF_CHECKLIST). Blob quads merge into
  the ground/decal bucket, not the prop ledger.
- No per-frame allocation for prop updates; instance colour buffers
  update only on liberation/damage events.

### 5.1 Triangle ledger (props share of env 70–100k)

Worst-case visible street (residential chunk + seafront edge, LOD0 near
chunk): ~14 parked cars merged ≈ 14×1,200 avg after LOD mix ≈ 17k is
too much — **cap visible vehicles at 8–10** (≈10–12k with LOD mix),
instanced repeats (20 lamps/bins/bollards/benches/huts at LOD mix)
≈ 4–6k, merged uniques ≈ 4–6k, destructible pool + debris ≤1.5k.
**Props total: aim 18–22k visible tris, hard cap 26k.** If a zone
design exceeds it, cut vehicle count first, then prop density, then
LOD distances in — never character or telegraph budget. QA proves the
worst frame (combat + liberation wave + rain), not the average street.

---

## 6. Collision proxies

Proxies are invisible, unrendered, authored with the prop (Blender
node `*_col`), and deliberately dumber than the mesh. One proxy per
prop instance; stacks/rows get one combined proxy at placement.

| Class | Proxy | Props | Behaviour |
|---|---|---|---|
| Solid cover | OBB (vehicles, stalls, huts, skip, bus) / AABB (phone box, shelter panels, scaffold ground lift, crate stack) | §4.1, 4.3, 4.4, 4.8, 4.10, 4.11, 4.14 | Blocks movement + sightlines per height; cover height exposed to combat (car 1.45, van/bus full, stall counter 0.95, barricade 1.0–1.1, sandbags 0.7→0.45 slumped) |
| Solid small | Cylinder/capsule r0.12–0.32 | postbox, bollard, lamp/sign post, bench (AABB, seat height exposed) | Blocks movement, path-around friendly; never in joystick desire lines (§8) |
| Soft / walk-through | Trigger volume only | wheelie/litter bins, bags, single crate, cardboard, cones (kickable nudge) | Bible rule: bins/bags/litter walk-through; optional push-aside, never a trap |
| Searchable trigger | Sphere/box at `socket_search`, separate from solid proxy | wheelie bins, van rear, hut door, stall, skip, crates | Interact prompt range; does not block movement |
| None | — | wall signs, lamp heads, canopy cloth, netting, goods | Visual only; anything above 2.0m defaults to none |

Proxy rules: heights are gameplay data (cover/vault), so a damaged
state that lowers a prop (slumped sandbags, collapsed stall canopy,
toppled fence) **must ship its lowered proxy** with the state swap.
Proxies never rotate except with their prop's yaw; OBB yaw = placement
yaw. Debug view (wireframe proxies + cover heights) is a required QA
toggle before any prop is called done.

---

## 7. Destructible states (pre-made, pooled, cheap)

State machine per destructible prop: `intact → damaged → destroyed`
(+ `repaired` on liberation/revisit where stated). Each state is a
pre-made node in the prop's glTF; swapping is a visibility/buffer swap
into the destructible pool bucket (§5), plus a debris burst from the
shared `debris_shard` instanced pool (≤120 shards alive, ≤600 tris,
gravity + fade, no physics bodies) and a sound cue (audio's ledger).

| Prop | Damaged | Destroyed | Notes |
|---|---|---|---|
| Crate / barrel / pallet | cracked decal, lid ajar | shards + loot reveal, proxy removed | The breakable; respawn on area reset |
| Stall | canopy tear, goods scatter | canopy collapsed, counter splintered, frame cover remains | Proxy height drops to counter |
| Barricade (Mandate/roadworks) | board cracked | board halves fallen, feet remain | Opens the checkpoint gap — gameplay-gated, not free |
| Sandbag wall | — | slumped node | Cover 0.7→0.45, proxy swaps |
| Mesh fence | panel bent | panel toppled flat, walk-over | Proxy removed |
| Bench | slat cracked | slats missing, ends remain | Seat proxy lowers |
| Bin (wheelie/litter) | lid open/flapping | tipped over + bag spill | Soft class throughout; searchable before/after |
| Car / van / bus | window crack decal, alarm flash | windows out, tyre flat, scorch decal | **Never explodes, never burns out** unless Neil directs a set-piece; body cover always remains |
| Bus shelter / phone box | glass crack decal | panel(s) missing | Frame indestructible |
| Lamp | flicker (grey already does this) | head dark + glass debris | Liberation repairs it; darkness is a cost, so breakable lamps are a Neil decision per zone |
| Beach hut | door splintered | door open, interior searchable | Structure indestructible |
| Sign | plate bent | plate hanging/detached | Street plates indestructible (navigation) |
| Postbox, bollard, scaffold structure | decal only | — | Indestructible cover/storytelling |

HP and damage sources are gameplay's numbers; geometry only promises
the states exist, swap in ≤1 frame, and never allocate. Damage decals
(cracks, scorch, dents) live in the merged decal bucket and fade with
liberation (§2.4) — a freed street's props heal visually even where
the state swap persists.

---

## 8. Placement rules (props sell place, never block the fight)

- **Fair-fight space first** (bible §5.1): silence/telegraph rings need
  ≥6m clear readable ground; arena centres clear; no prop clutter
  inside telegraph readability tests on any ground material at
  lib 0/0.5/1. Props dress edges, kerbs, walls and corners.
- **Desire lines stay clear**: doorways, dropped kerbs, bus boarding
  area, stall fronts, hut doors and the hero's spawn sightline get a
  1.2m clear corridor. Bollards/bins/lamp posts sit on kerb lines and
  wall lines, never mid-pavement.
- **Anti-clone lottery, seeded per street**: instance colour hue ±6% /
  value ±8%, roughness jitter, bin lid colours, car class/colour mix,
  stall canopy colours, hut colours in runs that never repeat
  neighbours, yaw jitter ±2° (cars/bollards ±1° — street furniture is
  aligned in real life; chaos reads as grey-area damage, so jitter
  scales down as lib rises), occasional missing/damaged variant in
  grey areas only. No two neighbours match; seafront hut rows stay
  grand and even in spacing — colour is their lottery.
- **Place accent swaps** (same kit, different assembly): Edinburgh =
  sandstone-cell planters, taller lamps, fewer huts (none); Wales =
  bilingual-style sign cells, slate-roofed shelters; mill town = canal-
  side bollards/crates, chimney-shadowed stalls; London = bus-red
  accent rationed to bus/flags, stock-brick planter cells. Identity
  brief per zone approved before build (bible §5.3); props never carry
  identity alone — materials, plan and landmarks lead.
- **Density caps per chunk** (starting numbers, tune on device):
  vehicles ≤10 visible, instanced repeats ≤60 instances, merged unique
  props ≤25, destructibles armed ≤12, debris ≤120 shards. Exceeding a
  cap is a design cut, not a budget renegotiation.

---

## 9. Build order (sequential, screenshot-gated, Neil approves each step)

1. **Kit parts + 5 proof props** — `post_round`, `panel_bevelled`,
   `slat`, `wheel`, `canopy`; postbox, bollard, wheelie bin, bench,
   hatchback. Gate: HUD-hidden screenshot at 740×360 beside the 1.75m
   hero; rounded read + silhouette named by shape alone; tri counts
   logged against §4 ceilings.
2. **Street set** — phone box, bus shelter + flag, lamps (both),
   signs (plate/fingerpost), estate + van. Gate: one dressed street
   corner, grey and freed, ≤10 prop draw calls measured, not estimated.
3. **Combat set** — barricades (all), crates/pallets/barrels, stall,
   destructible states + debris pool + proxies debug view. Gate:
   combat worst-frame capture inside bible ledger; telegraphs readable
   against every prop surface.
4. **Seafront set** — beach huts row, litter bins, seafront bench,
   skip, scaffolding. Gate: liberation wave screenshot — huts repaint,
   lamps warm in sequence, bags/scaffold gone, wave stops at the grey
   street boundary.
5. **Quaternius donor pass (only where it beats modelling)** — vehicle
   variant or clutter gap-fill, de-toyed per §3.5, licence logged.
   Gate: A/B screenshot vs modelled version; Neil's phone decides.
6. **LOD/cull/perf pass** — chunk LOD distances, Low-tier early switch,
   thermal soak 10 min on A07-class, worst-frame proof. Gate:
   PERF_CHECKLIST QA protocol signed off with numbers.

Nothing in this order authorises editing game files by itself; each
step lands when Neil approves it, per the boss rule.

---

## 10. QA checklist (before any prop is called done)

- [ ] Silhouette named by black shape alone at 740×360 (postbox ≠ bin,
      phone box ≠ shelter, hatch ≠ van).
- [ ] No visible 90° edge, no flat shading, no <8-radial round form at
      LOD0; bevel highlight rolls under storm-break light.
- [ ] True metres vs 1.75m hero; origin ground-centre; front +Z;
      transforms applied; no negative scale.
- [ ] Tri counts LOD0/1/2 inside §4 ceilings, logged; LOD pop checked
      at chunk boundaries in motion, not in stills.
- [ ] One ATLAS_A material; instance/vertex colour only; emissive via
      channel; glass opaque unless bucket approved.
- [ ] Grey (lib 0) / contested (0.5) / freed (1) screenshots; liberation
      tell present; red/amber rationing respected.
- [ ] Collision proxy + cover height in debug view; desire lines clear;
      ≥6m fair-fight clearing preserved; searchable trigger separate.
- [ ] Damaged/destroyed states swap without allocation or pop;
      debris pool cap respected; lowered proxies ship with states.
- [ ] Draw buckets measured in worst-case combat frame: props ≤10,
      total ≤60, visible tris ≤150k, props ≤26k (§5.1).
- [ ] Licence log line complete for any Quaternius donor; no branding,
      badges, readable plates or copied signage anywhere.
- [ ] On-device: walk the dressed street, spin camera, combat among
      props, note FPS/frame-time + heat after 10 min. Headless
      screenshots are a smoke test; Neil's phone is the verdict.

---

## 11. Open decisions for Neil (boss)

1. **Driveable vehicles?** This document assumes parked-only cover.
   Driving is a different budget (interiors, wheels steering, physics)
   and a different game feel — say the word and it gets its own spec.
2. **Breakable lamps / dark streets** as a tactic, or lamps always
   repair on liberation and stay lit? (§7)
3. **Phone box enterable** (hiding/quest beat) or scenery forever? (§4.3)
4. **Climbable scaffolding** (rooftop routes) or scenery? (§4.14)
5. **Bus in Zone 1** as a parked landmark, or save it for a later zone
   reveal? (§4.1)
6. **Postbox searchable** for a joke loot table, or sacred? (§4.2)

Until Neil rules, the defaults above stand and the kit builds to them.
