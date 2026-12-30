# Crusade Britain — CHARACTER MODELS: rounded, not blocky

For Neil (boss, final word), the v21 implementer, and every character/build
agent. £0 only, licence-clean, canon untouched, **no game files edited by
this document, nothing hosted**. 2026-12-30.

**Neil's directive served:** character models and NPCs must have **rounded
features, not blocky ones**. This document is the method for obeying that
inside the budgets already locked by `GRAPHICS_BIBLE.md` (which wins on any
conflict) and `GRAPHICS_SWARM_CHARACTERS.md`: one body + overlay kits, one
Mixamo rig, hero 8–12k tris (aim 9k), NPC 4–6k, crowd 2–3k, ≤60 bones,
1 material + one 1024² character atlas, 10 alive animated typical / 14 hard,
stable 30fps floor on Samsung A07-class (Mali-G57), Style 2 readable
proportions under Style 1 gritty cinematic light.

**The one-sentence rule:** no visible body part is a box, no visible edge
is an un-bevelled 90° corner, and no limb ends in a flat cut — every form
is a capsule, ellipsoid, lathe profile, tube, or bevelled extrusion, smooth-
shaded, with a sphere of flesh/clothing hiding every joint.

---

## 1. Why characters read "blocky" (diagnosis before cure)

Blockiness is almost never a triangle-count problem. It is these five sins,
in the order the v21 implementer should hunt them:

1. **BoxGeometry body parts** — cuboid torso, cuboid upper arms, cube
   hands, slab feet. A box reads "Minecraft" at any size, in any light.
2. **Flat shading / split normals** — `flatShading: true`, or non-indexed
   geometry whose duplicated vertices each carry a face normal. Even a
   sphere looks faceted-crystal if its normals are per-face.
3. **Too few radial segments** — a 6- or 8-sided cylinder limb is a prism,
   not an arm. The silhouette gives it away before the shading does.
4. **Hard seams at joints** — rigid parts meeting at a pivot with a visible
   gap, step, or crease when the elbow/knee/shoulder bends.
5. **Un-bevelled kit** — shield, bag, backpack, cap brim, coat panels as
   sharp-edged slabs. Real manufactured objects have 2–10mm edge radii;
   at phone scale that radius is exactly what catches the rim light.

The cure is correspondingly cheap: smooth normals (free), rounded
primitives (same triangle count as the boxes they replace, roughly),
joint spheres (tens of triangles each), bevels on kit (a few hundred
triangles per character), and tapered profiles instead of uniform tubes.
**Rounded is a construction discipline, not a budget increase.** If a fix
for blockiness breaks the §9 ledger of the bible, it is the wrong fix.

---

## 2. £0 methods compared (where rounded bodies come from)

| Method | Rounded quality | Effort | Licence | Phone fit | Verdict |
|---|---|---|---|---|---|
| **Procedural primitives done properly** (capsule/lathe/tube/ellipsoid in Three.js, §3) | Medium-high if tapered/bevelled/smooth; terrible if raw boxes | Medium: code once, parametric variants | Ours | Excellent, tiny, single-file friendly | **v21 interim + permanent kit/props route**; immediate de-blockifying, zero licence risk |
| **MPFB / MakeHuman** (Blender add-on) | High — proper human anatomy, soft forms, face/body sliders | Medium: generate, decimate/retopo, re-dress | Core assets/exports **CC0**, commercial OK, no credit; add-on code GPL (tool only, don't ship it); check community asset packs individually | Base mesh too dense raw; decimate/retopo to 6–9k tris | **Best owned body source** — ours to keep, no account, no redistribution limits |
| **Mixamo bodies + auto-rig + mocap** | High — finished characters, rounded | Low: download, re-dress | Royalty-free commercial incl. paid games, no credit; **no raw-file redistribution**, no AI training; needs Neil's free Adobe ID | Good after kit swap; ~65 bones prune to ≤60 | **Best animation source**; body optional if MPFB used (upload MPFB/procedural-proportioned body to auto-rig) |
| **Blender sculpt → retopo → normal/AO bake** | Highest — bespoke coat folds, faces, shambler damage | High: sculpting skill + sessions per character | Ours entirely (Blender output = creator's property) | Excellent: detail in texture, mesh stays light | Hero coat/head and shambler only; not every NPC |
| **Quaternius / KayKit CC0 packs** | Medium — soft rounded low-poly, stylised, some flat facets | Lowest: download, recolour | Mostly **CC0** per pack page (newest kits: game use fine, no reselling assets — check each pack) | Excellent, 1–10k tris, rigged | Crowd/queue/background NPCs and fallback; too toy-like for hero close-up |
| **Subdivision surface modelling** (Blender) | High — Catmull-Clark rounds everything | Medium: model low, subdivide 1 level, apply/decimate | Ours | Watch tri count: 1 level ≈ ×4 faces; bake or decimate after | Modelling technique inside the Blender pipeline, never shipped raw (§3.8) |
| **Pre-rendered sprites** (Blender/Mixamo render) | Highest per pixel (offline lighting) | High per character/direction | Ours/CC0 inputs | Tiny GPU, big file, fixed camera only | Rejected for now: Three.js 3D chosen; revisit only if camera locks isometric forever |

**Recommended pipeline:** procedural rounded figures now (v21, §3/§6) →
one rounded base body (MPFB CC0 preferred, Mixamo body fallback) →
Blender re-dress with bevelled, smooth-shaded overlay kits per class →
AO bake (normal bake only if the texture-bind ledger is amended, §3.8) →
glTF `SkinnedMesh` in Three.js, Mixamo mocap (§7). Mocap sells "rounded
and alive" more than extra polygons ever will.

Licence log discipline: record source, licence and date per asset;
re-check the Mixamo FAQ and each Quaternius/KayKit pack page before any
paid release.

---

## 3. The rounded construction kit (Three.js, £0, procedural-first)

Everything below is stock Three.js geometry — no downloads, no licence
question, works in the single-file build today, and doubles as the
proportion/blockout spec for the later MPFB/Mixamo/Blender body (§7).
Build parts, transform them into place, merge into **one geometry per
character** (same material, vertex colours for palette zones), so each
character stays **1 draw call** (+1 for a socketed weapon, per the bible
ledger).

### 3.1 Primitive vocabulary — use these, ban the rest

| Form | Three.js source | Use for |
|---|---|---|
| **Capsule** | `CapsuleGeometry(radius, length, capSeg, radialSeg)` | Arms, legs, neck, thumb, baton, cable handles, oar shaft |
| **Ellipsoid** | `SphereGeometry(1, w, h)` scaled non-uniformly | Head, joint balls (shoulder/elbow/knee/hip), chest, pelvis, hands, feet/toes, hair mass, belly, shoulder pads |
| **Lathe profile** | `LatheGeometry(points, segments)` scaled elliptical in Z | Torso (pelvis→waist→chest→shoulders), tapered limbs, skirt/coat flare, bat, bottle |
| **Tube** | `TubeGeometry(curve, tubularSeg, radius, radialSeg)` | Defib cable, watch chain, goggle strap, coat trim, queue rope |
| **Bevelled extrusion** | `ExtrudeGeometry(shape, {bevelEnabled:true, bevelSegments:2–3, bevelThickness, bevelSize})` | Shield, cap brim, lapels, bag, backpack, binder, form-shield, paddles |
| **Rounded box** | `RoundedBoxGeometry` (examples) or bevelled extrusion | Backpack, medic bag, pouches, boots — only where the real object is boxy, and always radiused |
| **Torus (partial)** | `TorusGeometry(r, tube, radialSeg, tubularSeg, arc)` | Goggle frames, coil windings, collar, coat hem roll, belt |
| **Open flared shell** | `CylinderGeometry(rTop, rBottom, h, seg, 1, true)` with vertex flare | Coat skirt, shawl, hi-vis vest shell |

**Banned for visible character parts:** `BoxGeometry` (except fully hidden
colliders/placeholders), `ConeGeometry` with <12 radial segments, flat
`PlaneGeometry` clothing panels without thickness/bevel, and any cylinder
under 10 radial segments on the hero. A box may survive only if it is
genuinely a box in-fiction (a crate being carried, a binder) **and** it is
bevelled — see §3.4.

### 3.2 Segment counts by tier (silhouette smoothness per triangle)

Radial segments are where roundness lives. Height segments matter far less
once normals are smooth. Spend accordingly:

| Part | Hero | Named NPC / elite | Crowd / queue |
|---|---|---|---|
| Head sphere (w×h) | 18×14 | 14×11 | 12×9 |
| Torso lathe radial | 16 | 12 | 10 |
| Limb capsule radial / cap | 12 / 4 | 10 / 3 | 8 / 3 |
| Joint ellipsoid (w×h) | 12×9 | 10×8 | 8×6 |
| Kit extrusion bevel segments | 3 | 2 | 2 (or texture only) |
| Tube radial / tubular | 6 / as needed | 5 | — (skip tubes) |
| Torus radial × tubular | 8×16 | 6×12 | — |

Rule of thumb: at 740×360 the hero is roughly 120–180px tall; a 12-sided
limb's facet is ~2px and smooth normals erase it. Below 10 sides the
**silhouette** polygonalises and no shading trick saves it. Crowd figures
at 8 sides are acceptable only because they are smaller on screen and
mostly static — never use crowd counts on anything that walks up to the
camera or speaks.

Approximate costs to plan with: sphere w×h ≈ 2·w·(h−1) tris (hero head
≈470); capsule ≈ 2·radial·(capSeg·2+1)-ish (hero limb ≈200); lathe ≈
2·radial·(profilePoints−1) (hero torso, 9-point profile ≈260). A full
procedural hero built this way lands at **4–7k tris** — comfortably inside
the 9k aim, leaving headroom for kit. Roundness is not what eats the
budget; unmerged draw calls and texture binds are.

### 3.3 Smooth shading — the free 50% of the look

1. **`flatShading` is banned on characters.** Default smooth normals only.
2. **Merge with indexed geometry.** When merging parts
   (`BufferGeometryUtils.mergeGeometries`), parts must be indexed and share
   attributes, or normals split at every duplicated vertex and the model
   facets. If a part arrives non-indexed (extrusions do), run
   `mergeVertices(geometry, tolerance)` first, then
   `computeVertexNormals()`.
3. **Creased normals where a real crease exists.** Coat lapel fold, cap
   brim underside, shield rim: use `toCreasedNormals(geometry, creaseAngle)`
   (≈ 50–70° / 0.9–1.2 rad) so gentle curves shade smooth while genuine
   folds stay crisp. This one call is the difference between "soft toy"
   and "tailored". (Blender equivalent: smooth shading + auto-smooth /
   split-normals angle ~30–50°.)
4. **Weighted normals (optional, offline).** In Blender, a Weighted Normal
   modifier before export stops large flat areas (shield face, coat back)
   from shading wobbly. Procedurally, creased normals get 90% of it.
5. **Never scale a mesh non-uniformly at runtime to fake proportions** —
   it skews normals. Bake ellipsoid scale into the geometry
   (`geometry.scale()`) then renormalise; Three.js does this correctly for
   baked geometry transforms, not for live node scale under rotation.
6. **Rim/fresnel in-shader** (already in the bible) is a roundness cue:
   a smooth fresnel gradient only reads on smooth normals. If the rim
   looks banded or polygonal, the normals/segments are wrong — fix those,
   don't tune the rim.

### 3.4 Bevels — every manufactured edge gets a radius

- Bevel radius **1.5–4% of the object's smallest dimension** (roughly
  0.005–0.02m at character scale), so it catches one highlight line at
  phone res. Light catching the chamfer is "crisp but rounded".
- `bevelSegments: 2` minimum (3 on hero kit). One segment is a chamfer —
  it reads as a second hard edge, barely better than none.
- `bevelSize` ≈ `bevelThickness`; shrink the base shape by the bevel size
  so overall dimensions stay true.
- Applies to: shield, cap brim, bag, backpack, pouches, binder/form-shield,
  defib paddles, boot soles, weapon furniture. Goggle frames use torus
  instead. Cloth and flesh never get bevels — they get capsules/lathes.
- Cost discipline: bevels add perimeter×segments×2 tris. A shield outline
  of 24 points, 3 bevel segments ≈ 300 tris. Affordable on hero/elite,
  texture-only on crowd.

### 3.5 Taper and profile — cylinders are the enemy

Uniform tubes read as pipes. Every limb and torso must taper, with a
slight bend at rest pose where anatomy has one:

- **Torso = lathe, never cylinder or box.** Profile points (radius,
  height), hero proportions, metres, origin at ground: pelvis 0.155@0.95 →
  waist 0.135@1.08 → ribs 0.150@1.22 → chest 0.165@1.34 → shoulder
  slope 0.120@1.46 → neck base 0.065@1.52. Scale Z ×0.72 for an
  elliptical cross-section (people are wider than deep). Female/older/
  heavier variants = same lathe, edited profile + Z scale — this is how
  Dot, Mags and Old Ken differ from the hero without new rigs.
- **Limbs = tapered capsules.** `CapsuleGeometry` is uniform; fake taper
  by (a) overlapping two capsules of different radius (upper arm 0.055 →
  forearm 0.045), or (b) a lathe with hemispheric end points in the
  profile (preferred: one part, true taper, rounded ends). Thigh
  0.085→knee 0.060, calf bulge 0.065→ankle 0.040, upper arm
  0.060→elbow 0.045, forearm 0.050→wrist 0.035 (hero; scale per class).
- **Joint balls hide every pivot.** Ellipsoid at shoulder (r≈upper-arm
  radius×1.15), elbow, wrist, hip, knee, ankle, neck base. When the limb
  bends, the ball fills the crease; no gap, no step, no candy-wrapper
  pinch. This is the single highest-value anti-blocky trick for rigid-part
  procedural figures, and it is also correct anatomy — deltoids, knees
  and elbows *are* balls.
- **Overlap, don't abut.** Parts sink 20–40% of their radius into their
  parent (forearm into elbow ball, neck into chest, head onto neck ball).
  Abutting parts show a seam line in raking light; overlapped parts read
  as one sculpted form.

### 3.6 Head and face — rounded, readable, no facial rig

Per the bible: no facial rig, no morph targets; face detail is wasted at
iso distance. Rounded does not mean detailed — it means the **masses** are
right:

- Skull = ellipsoid (rx 0.105, ry 0.125, rz 0.115 hero), slightly large
  per Style 2. Jaw = second smaller ellipsoid low-front, or vertex-taper
  the sphere's lower third toward the chin. **Never a box jaw, never a
  sphere sitting on a cylinder neck without a neck ball + trapezius
  slope** (two angled capsules from neck to shoulders).
- Nose = tiny vertical capsule/ellipsoid (reads in profile/rim, costs
  ~60 tris); brow/cheek planes suggested by baked AO/normal detail where
  available. Ears = flattened ellipsoids. Both optional on crowd.
- Hair = sphere segment (phi/theta-limited) scaled 1.03–1.08, offset up/
  back, with a creased-normal hairline; bun/ponytail = ellipsoid/capsule;
  flat cap replaces hair mass for Breakwater. Bald = skin + texture.
- Eyes/brows/mouth = texture (atlas) or vertex-colour patches; at most
  two small dark ellipsoids for eyes on hero if the camera ever closes
  in. Painted features on a rounded head read "stylised person"; modelled
  box features read "robot". At iso distance silhouette + cap shadow does
  most of the work anyway.
- Skin tone, stubble, Mandate pallor = atlas/vertex colour. Shambler
  pallor + dark eye sockets painted on the same rounded head is scarier
  than any angular skull — menace comes from posture and palette (§5).

### 3.7 Hands, feet, clothing masses

- **Hand = mitten ellipsoid** (flattened, rx 0.040 ry 0.055 rz 0.022) +
  thumb capsule angled across. Finger separation = painted grooves in
  atlas / baked AO lines. Individual fingers are banned below hero, and
  even hero fingers only if a close-up ever demands it (bible: prune
  finger bones; mitten + texture at phone distance).
- **Boot/shoe = bevelled extrusion or rounded box + toe ellipsoid**,
  sole slightly darker/wider. A slab foot is the fastest way to look
  blocky in a walk cycle; the toe sphere sells the step.
- **Coat/jacket = lathe or flared open shell** over the torso profile,
  elliptical Z, hem flare +8–15% radius, hem roll = partial torus or a
  profile point that curls under. Lapels/collar = bevelled extrusions
  with creased normals. Coat skirt panels skinned/weighted to thighs
  (bible) or, procedurally, two half-shells parented to each thigh with
  overlap at centre back.
- **Trousers/jeans = leg lathes with cloth radius** (+0.01–0.02 over
  flesh) and a cuff torus/short wider lathe ring at the ankle; slight
  wrinkle shading at the knee via baked AO. Bare Scrapper forearms =
  flesh capsules; sleeve = short wider lathe ending mid-upper-arm with a
  rolled cuff ring — the cuff ring is what stops a sleeve looking like a
  cut pipe.
- **Vest/hi-vis = torso shell** 0.012 proud of the chest lathe, open at
  the front via theta range, reflective bands = vertex-colour/atlas
  stripes following the curve (never flat boxes stuck on).

### 3.8 Subdivision and normal detail — offline yes, runtime no

- **Runtime subdivision is banned** on characters: it multiplies skinning
  cost, breaks the tri ledger, and smooth normals already deliver the
  perceived smoothness. (Three.js `LoopSubdivision` exists; do not ship
  it on Mali-G57 for this.)
- **Offline subdivision is the authoring method** for the Blender body:
  model low-poly with good edge flow, Catmull-Clark level 1–2 with
  creases on lapels/brim/shield rim, then either apply at level 1 and
  decimate to budget (1 level ≈ ×4 faces — never ship it raw), or bake
  to the low-poly. The procedural primitives above are the same idea:
  analytic smooth surfaces sampled at exactly the segment count the
  budget allows.
- **Normal-map detail** (cloth weave, seams, face planes, stubble,
  shambler wounds, coat creases): sculpt/bake high→low in Blender,
  tangent-space OpenGL format, into the character atlas, so light rolls
  over a light mesh as if it were round. **Ledger warning:** the bible
  binds exactly 8 textures (ATLAS_A 3 + ATLAS_B 3 + character 1 + VFX 1).
  A character normal map is a 9th bind and needs a bible amendment or a
  swap (e.g. drop env-map slot on Low, already the rule there). Until
  Neil/the bible rules otherwise: **v21 ships without a character normal
  map** — bake AO and curvature shading into the diffuse atlas + vertex
  colours instead (free, same bind), and let geometry normals do the
  roundness. If a normal map is later approved, 1024² hero / 512² NPC,
  UASTC KTX2 (ETC1S wrecks normals, per bible), and it must pass an A/B
  screenshot gate proving it reads at 740×360 before it earns the bind.
- **Procedural canvas normal/AO** (Sobel from a height canvas, as the
  environment atlas already does) is allowed for experiments but counts
  against the same bind ledger in the shipped scene. No exceptions
  smuggled in as "just a small texture".

### 3.9 Materials and shading cues that sell roundness

- One `MeshStandardMaterial` (or the build's PBR-ish equivalent) per
  character, vertex colours × atlas, roughness ~0.75 cloth / 0.55 skin /
  0.4 leather / 0.35 wet coat shoulders. Roughness variation across a
  curved surface is a roundness cue; uniform roughness flattens form into
  toy/plastic.
- **Baked AO in vertex colour/atlas**: under chin, armpits, coat fold,
  between legs, under bag/backpack straps, eye sockets. AO is what stops
  overlapped primitives looking like a snowman of separate balls.
- Wet-weather sheen: slightly lower roughness + env/rim on upward-facing
  masses (cap top, shoulders, coat back) ties characters into the Style 1
  rain. Keep it subtle; characters must not look varnished.
- Blob shadow + fresnel rim per bible — both are roundness/readability
  cues, already budgeted. Never add a second material/draw call for
  emissive kit bits; emissive via atlas channel/vertex colour (bible).

---

## 4. Phone budgets — rounded inside the ledger

Budgets are the bible's; this section just proves roundness fits and
allocates it. Worst frame governs: 10 alive typical, 14 hard (crowd LOD
mandatory beyond 10), ≤60 draw calls total, ≤150k visible tris.

| Character | Tri budget | Rounded allocation (guide) | Draw calls | Bones |
|---|---|---|---|---|
| Hero (any class, incl. kit+weapon) | 8–12k, aim 9k | Body masses 3.5k, head/hair/cap 0.8k, coat/vest shell 1.2k, kit+weapon 1.5k, bevels/joint balls 0.7k, spare 1.3k | 2 (body, weapon) | ≤60 |
| Named NPC / elite / boss | 4–6k | As hero minus kit density; segment counts §3.2 middle column | 1–2 | ≤60 shared rig |
| Shambler / official / heckler | 4–6k (2–3k in 14-alive waves) | Shared body, overlay swaps; crowd counts when summoned en masse | 1 | shared |
| Crowd / Compliant queue | 2–3k | Lathe torso, capsule limbs, ellipsoid head, texture clothes, no tubes/bevels beyond 2-seg | 1 (instanced where static) | shared / none if static |
| Co-op partner | = hero | Same mesh, palette swap | 2 | shared |

- **Merging is mandatory.** A procedural hero of 40 primitives left as 40
  meshes is 40 draw calls and blows the ledger alone. Merge per character
  (per rigid bone-group if procedurally articulated; one skinned geometry
  if Mixamo). Kit variants: pre-merge 4 class variants sharing skeleton +
  material, toggle visibility — never toggle 15 kit meshes.
- **Skinning:** max 4 influences/vertex, aim 2 on coat/kit. Joint-ball
  vertices weight 50/50 across the joint so balls deform instead of
  tearing. Procedural rigid-part figures: parent part-groups to bone
  pivots, joint balls parented to the *parent* bone and sized to cover
  the bend — check extreme poses (§8 gate).
- **Animation cost is unchanged by roundness.** Same rig, same clips,
  same cross-fades (0.15–0.25s). Off-screen animators paused, distant
  half-rate (bible). Squash/stretch juice (VFX spec) must scale about the
  ground/contact point and stay ≤±8% or rounded forms turn to jelly.
- **Texture:** one 1024² character atlas (hero + kits), NPCs share 512²,
  character GPU ≤8MB (bible/swarm). Palette variants by vertex colour /
  material tint, never new atlases per NPC.
- **LOD:** single LOD is fine (swarm): far = same mesh, no shadow cast,
  half-rate animation. If a far LOD is ever needed, cut segment counts
  (§3.2 crowd column) and kit, **never** revert to boxes — a distant box
  among rounded figures is more noticeable than a distant low-segment
  capsule.

---

## 5. Per-class construction (Neil's looks, rounded)

One body, four overlay kits (bible §2). Silhouette cue must survive at
740×360; roundness must survive the close-up gate (§8).

### Breakwater (tank) — suit, flat/black cap, long coat
- Widest shoulders: chest lathe + deltoid ellipsoids scaled up 15%;
  coat shell flares to mid-shin, hem roll, centre-back vent suggested by
  two overlapping half-shells. Lapels + collar bevelled extrusions,
  waistcoat + watch chain = atlas + tube chain (hero only) with a small
  ellipsoid fob. Flat cap = flattened ellipsoid crown (sphere segment,
  ry squashed) + bevelled-extrusion brim angled down + button sphere.
  **The cap is the signature — a cylinder-with-disc cap fails the gate.**
- Harbour shield = bevelled extrusion, curved by bending vertices around
  Y (radius ~0.55m), rolled rim = tube along outline or second extrusion
  ring; hi-vis orange only as the thin shield-edge stripe (bible §11).
  Baton = tapered lathe with ball pommel.

### Street Medic (healer) — modern paramedic kit
- Hi-vis vest shell over torso lathe, muted stripe (bible-resolved
  palette), reflective bands painted following the curve. Medic bag =
  rounded box + capsule handle + flap extrusion, hip-slung with strap
  tube across torso. Head torch = small cylinder (12-seg) + ellipsoid
  lens on a torus-segment headband. Defib paddles = bevelled extrusions
  with capsule grips; cable = tube, 5–6 radial segs, sagging catenary
  curve — a straight cable reads as a stick and breaks the spell.

### Scrapper (melee) — jeans, t-shirt, taped fists
- Bare forearms (flesh capsules, slightly thicker), tee = torso shell
  with short sleeve lathes + cuff rings, jeans = leg lathes + cuff
  rings, trainers = rounded shoe + toe ellipsoid + sole. Taped fists =
  mitten ellipsoids scaled up 10% with red tape bands painted/spiral
  tube (hero). Cricket bat = lathe profile (handle→shoulder→blade)
  flattened in Z on the blade section — lathe-then-scale, never a box
  plank. Bat diagonal silhouette preserved (bible).

### Boffin (gadget DPS) — goggles, tool belt, coil backpack
- Goggles on forehead: two torus frames + ellipsoid lenses + strap tube
  around the head, pushed up at a jaunty angle. Backpack = rounded box
  shell + two coil stacks (stacked torus windings, 6–8 turns total,
  cyan emissive via atlas channel) + capsule canisters. Tool belt =
  torus-segment band + bevelled pouches. Arc Rivet Gun = capsule body +
  lathe barrel + ellipsoid cell; cyan is gadget energy only (bible).

---

## 6. NPCs and enemies — same rounded body, character by mass/posture

Menace, comedy and pathos come from **proportion, posture, palette and
props** — never from reverting to angular geometry. The Mandate's people
are rounded humans who have been *filed*, not robots; that is the satire
and the horror.

| Character | Rounded construction notes |
|---|---|
| **Dot Dover** | Shorter, broader lathe profile (lower waist, wider pelvis), hair bun ellipsoid + headscarf shell variant, long coat shell, boat oar = capsule shaft + bevelled flat blade. Warm palette; the anti-blocky exemplar NPC. |
| **Mags Rye** | Older profile: slight stoop (torso lathe tilted, head forward), shawl = flared shell over shoulders, hair mass grey. Prologue close-up risk — hero segment counts. |
| **Old Ken Kenilworth** | Tall-thin profile, flat cap variant, walking stick tube, cardigan shell. |
| **Sal Whitby / Priya York / Jess Carlisle / Tomos Swansea / Finn Oban / Ruth Kendal** | Same body, profile + hair + kit swaps: builder's belt pouches (Sal), satchel + bottles (Priya), railway cap + wrench (Jess), etc. One new prop + palette each; no new rigs. Skin/hair variants = atlas/vertex colour + hair-mass swaps. |
| **Compliant queue (crowd)** | Crowd segment counts (Quaternius-grade 2–3k variants acceptable here), heads bowed (head ellipsoid pitched, neck ball), identical grey palette with tiny tint jitter, shuffle clip. Uniformity is the point; roundness keeps them human and pitiable. |
| **Shambler (Woke Zombie)** | Hero body hunched: spine curve via torso tilt + head low/tilted, arms longer (forearm +15%) and hanging, asymmetric shoulder heights, pallor + dark sockets painted, sculpted damage in AO/normal bake, torn coat shell with ragged hem (profile jitter). Lunge squash per VFX spec. |
| **Screecher** | Shambler variant: head thrown back, jaw ellipsoid dropped, chest lathe inflated; reads by posture before the scream. |
| **Canceller (silence caster)** | Official body, raised-arm rooted cast pose (fairness telegraph, bible §7); violet is VFX, body stays grey-form. |
| **Heckler / Binder / Auditor / Enforcer (officials)** | Upright, chin-up posture; binder/clipboard = bevelled extrusion (the one in-fiction box, still radiused), form-shield = large bevelled panel with slight curve, enforcer bulk = wider chest lathe + shoulder ellipsoids. Placeless grey palette. |
| **Mayors (bosses)** | Breakwater-like coat, broader belly lathe, chain of office = tube + medallion ellipsoid, performative gestures. Bigger silhouette, same roundness. |
| **War-Captain / invaders** | Broader, armoured masses: cuirass = torso shell with creased-normal plate lines painted/baked, pauldrons = sphere segments, helmet = sphere segment + brim. Armour is rounded or it reads as crates. |
| **Prime Mandator (final villain)** | Calm, ordinary, immaculate: the *most* smoothly finished figure in the game — perfect coat shell, no ragged anything, reassuring posture. Horror by polish and palette, never by spikes/angles. Hero segment counts minimum; he gets the close-up. |

Gender/age/build variety across all of the above = lathe profile edits +
hair/prop/palette swaps on the one rig (bible). Do not build separate
male/female/old bodies; do not let variety become a scope trap.

---

## 7. Procedural v21 implementation sketch (for the implementer)

The implementer owns v21; this is the recommended shape, not code to paste
blind. £0, single-file friendly, no external assets. This is also the
interim de-blockify pass: rebuild current procedural figures with
capsule/lathe tapered limbs, bevelled kit, smooth shading — same code
path, immediate improvement, zero licence risk.

1. **Helpers:** `ellipsoid(rx,ry,rz,w,h)`, `taperedLimb(r1,r2,len,radial)`
   (lathe with hemispheric caps), `latheTorso(profile, radial, zScale)`,
   `bevelledPanel(shape, depth, radius)`, `tubeAlong(points, r)`. Each
   returns indexed geometry with smooth normals, transformed into
   character space, vertex-coloured by palette zone.
2. **Assemble per bone-group** (pelvis, torso, head, upperArmL/R,
   forearmL/R, thighL/R, shinL/R, coatSkirt…), joint balls included in
   the parent group, parts overlapped per §3.5.
3. **Merge** each group (`mergeGeometries` after `mergeVertices` where
   needed), one material, vertex colours on. Result: ~11 meshes for a
   procedurally articulated figure is still too many if 14 are alive
   (154 calls) — so either (a) skin it: assign skinIndex/skinWeight per
   part (rigid weights = 1.0 to its bone, joint balls 50/50) and merge
   to **one SkinnedMesh per character**, driving the same bone hierarchy
   procedurally or with clips; or (b) cap procedurally-articulated
   figures to hero + few NPCs and use merged single-mesh + vertex-shader
   bob/sway for crowds. Option (a) is the Mixamo-ready path (§8) and is
   strongly preferred.
4. **Proportions locked to §8** from day one so procedural figures and
   the future MPFB/Mixamo body share clips, sockets and camera framing.
5. **Palette via vertex colour** sampled from the bible §1 script;
   liberation desaturation applies to characters exactly as to the world
   (material saturation ×0.45 grey → 1.0 freed), telegraph/VFX colours
   exempt (bible). Officials stay grey-form longest; freed NPCs warm up.
6. **Deterministic jitter** (seeded per NPC): height ±4%, shoulder width
   ±6%, tint hue ±6% — sporadic, not uniform (Neil's taste), but never
   jitter segment counts or bevels away.

---

## 8. Mixamo-ready specification (and the MPFB body route)

The procedural body is the blockout; the shipped body is MPFB (CC0) or
Mixamo, re-dressed in Blender (swarm §2, bible §2). Rounded rules carry
over:

- **Body:** MPFB-generated human (CC0, no account, sliders for Style 2
  proportions: slightly large head/hands, sharp jaw), decimated/
  retopologised to ~6k tris, smooth-shaded. Fallback: Mixamo body if
  MPFB quality disappoints in the screenshot gate. Either way the §3
  proportions below are the target, so clips/sockets/camera don't move.
- **Rig/animation:** upload the body to the Mixamo auto-rigger (Neil's
  own free Adobe ID, one session, prepared clip list ~22 hero + ~10
  NPC/enemy, ≤2MB) — or MPFB game-engine rig + Quaternius Universal
  Animation Library (CC0) if avoiding Adobe entirely. Mixamo skeleton
  bone names never renamed, ≤60 bones after pruning fingers/toes,
  in-place clips, root translation stripped, 30fps, cross-fades
  0.15–0.25s, weapon sockets on hand bones, coat panels weighted to
  thigh/shin + `uWind` sway (no cloth sim).
- **Proportions (shared with procedural):** total height ~1.75m hero
  (Style 2: head ~1/6.5 of height, hands slightly large), origin at
  ground between feet, facing +Z, metres, A-pose for modelling if the
  source allows (T-pose acceptable; note shoulder deformation either way).
- **Deformation loops:** edge loops ringing shoulder, elbow, wrist, hip,
  knee, ankle, neck — minimum 3 loops per joint (one at the crease, one
  each side) so bends fold instead of collapsing; weights painted smooth
  over ≥2 loops, max 4 influences, coat/kit aim 2. This is the skinned
  equivalent of the joint ball. Test extreme poses (arms overhead cast,
  deep lunge, kneel patch-up, shoulder charge) before export —
  candy-wrapper twist at the wrist/forearm is a fail.
- **Blender authoring:** subdivision level 1–2 with creases (§3.8),
  bevel modifier (2–3 segments, angle-limited 30°) on kit, Weighted
  Normal modifier, bake AO (+ normal only if the bind ledger is amended)
  to the 1024² atlas, export glTF binary (`.glb`), Draco/meshopt if
  loader budget allows, Three.js `SkinnedMesh` + `AnimationMixer`, blob
  shadows, fresnel rim. Original overlay geometry only; references are
  style only, no likeness (bible).
- **Licence:** MPFB core exports CC0; Mixamo royalty-free incl. paid
  release, ship inside the finished game only, no raw redistribution, no
  AI training, re-check Adobe FAQ pre-release, asset-log every
  clip/character. Quaternius CC0 fallback if Mixamo is blocked.
- **Acceptance:** the MPFB/Mixamo body must pass the same §9 gate as the
  procedural one, plus a side-by-side silhouette comparison vs Neil's
  flat-cap refs — if the "upgrade" reads blockier than the procedural
  blockout, it isn't one.

---

## 9. Anti-blocky checklist & screenshot gate (binding)

No character ships on a claim of "rounded". It ships on screenshots.
Capture at **740×360** (primary) and **915×412**, on Neil's phone where
possible; headless shots are smoke tests only (bible honesty gate).

### 9.1 Construction checklist (per character, before screenshots)

- [ ] Smooth shading everywhere; `flatShading` off; merged geometry
      indexed; creased/auto-smooth normals only for intentional creases.
- [ ] Zero visible `BoxGeometry`/raw cylinder parts; in-fiction boxes bevelled.
- [ ] Segment counts ≥ §3.2 for the character's tier.
- [ ] Every limb tapered (thigh→knee→calf, arm→wrist); every joint has a
      ball/loop cover; parts overlap, never abut.
- [ ] Head: rounded skull, jaw taper, ears/nose low-geo or baked detail;
      cap/hat sits with curved brim, not a disc.
- [ ] Shoulders slope; hands mitten-rounded + thumb, finger grooves in
      texture (no finger bones at phone distance).
- [ ] Torso elliptical with waist taper; coat/vest edges bevelled, skirt
      panels curved + sway weights.
- [ ] Legs taper thigh→ankle; boots rounded toe; jeans/trousers slight
      wrinkle shading at knee.
- [ ] Kit bevel radius 1.5–4% (0.005–0.02m), bevelSegments ≥2 (hero 3).
- [ ] One material, one 1024² atlas (normal + AO baked where ledger
      allows, §3.8), roughness variation — no flat plastic.
- [ ] Budgets: hero 8–12k tris (aim 9k), NPC 4–6k, crowd 2–3k, ≤60
      bones, ≤4 influences/vertex (2 preferred), 1 draw call per
      character (+weapon), alive cap 10 typical/14 hard.
- [ ] LOD: far = same mesh, no shadow cast, half-rate animation; crowd
      beyond 10 alive = 2–3k version.
- [ ] Palette from bible §1; liberation desaturation tested at lib 0/0.5/1.

### 9.2 Screenshot gate (all must pass)

1. **Silhouette gate:** hero + each class named by black shape alone at
   740×360 grey street (cap/coat, vest/bag, bat/bare arms,
   backpack/goggles) — bible §12.2, unchanged. Rounded must not mean
   blobby: if classes blur together, fix proportion/kit, don't re-add
   angles.
2. **Close-up gate:** hero + Dot + one official at ~2× gameplay size,
   three-quarter view, raking light. Pass = no visible facet banding on
   head/arms/coat, no sharp un-bevelled kit edge catching a hard white
   line, no seam step at neck/shoulder/wrist. This is Neil's "rounded
   features" test — judge it at the size he will actually see faces in
   dialogue-adjacent framing, not only at iso distance.
3. **Bend gate:** elbow, knee, shoulder, hip at extreme poses from real
   clips (cast overhead, lunge, kneel, charge). Pass = no gap, no pinch
   to a knife-edge, no part intersection poking through clothing.
4. **Turntable/profile gate:** front/side/back stills. Pass = torso
   elliptical not cylindrical, head/jaw masses read in profile, coat
   flare continuous, cap brim curved. Side view is where blocky hides.
5. **Crowd gate:** 10–14 alive worst frame (queue + shamblers + hero).
   Pass = ledger inside bible §9, 30fps floor at minute 10 thermal,
   crowd figures still read as rounded people, not chess pawns.
6. **Grey/freed pair:** same camera, lib 0 and 1. Pass = roundness and
   class read survive grey desaturation; rim/blob still separate hero
   from enemies; telegraphs readable (bible §12.5).
7. **Motion gate:** walk/run/attack/shamble clips at gameplay speed.
   Pass = no popping seams, coat sway without clipping legs, hands stay
   attached to weapons, feet roll (toe) rather than slap as slabs.
8. **Honesty gate:** label remains "mocap-animated, cinematic grade,
   high-end mobile" until Neil's phone screenshots earn more (bible
   §12.9). "Rounded" is claimable when gates 1–7 pass; "AAA/
   hyperrealistic" is not part of this directive.

**Fail handling:** a gate failure is fixed in this order — normals →
segment counts → joint cover/overlap → taper/profile → bevels → texture/
AO → palette/rim. Never fix blockiness by adding a texture bind, a draw
call, a light, or a post pass; the ledger is not the problem.

---

## 10. Priority order for v21 (implementer's sequence)

1. Interim de-blockify pass on procedural hero/enemies: smooth/creased
   normals + indexed merges everywhere characters render.
2. Replace box torso/limbs/hands/feet with lathe/capsule/ellipsoid masses
   (§3.5–3.7), joint balls in, overlaps set.
3. Head masses + hair/cap (§3.6); class kit bevels and shells (§5).
4. Merge to one skinned (or single) mesh per character; verify ledger.
5. NPC/enemy overlays by profile/posture/palette/prop (§6); crowd LOD.
6. Screenshot gates §9.2 at 740×360 + close-up; fix in fail-handling order.
7. MPFB body generate + decimate + screenshot gate vs Neil's flat-cap
   refs; Blender class kits ×4 + weapons, AO bake, atlas.
8. Mixamo session with Neil when he's ready (Adobe ID, auto-rig + clip
   list) or CC0 animation route; procedural body remains the fallback and
   the proportion reference either way.
9. Phone perf/heat check, silhouette gate, honest label.

**Bottom line:** capsules, ellipsoids, lathes, tubes and bevelled
extrusions; smooth and creased normals; tapered everything; a ball in
every joint; subdivision and normal detail offline only and inside the
bind ledger; one body, four kits, every NPC and enemy a rounded human —
inside the same 9k-hero / 60-call / 30fps-floor budgets the bible already
locked. Rounded is how the characters are *built*, not a quality tier
Neil has to pay for in frame rate. £0 throughout.
