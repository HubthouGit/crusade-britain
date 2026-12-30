# Crusade Britain — Modelling: Weapons, Gadgets & Artefacts

**Swarm helper spec · Neil is boss · £0 Blender only · no game edits in this doc**
**Canon inputs:** `CLASS_DESIGN.md`, `CHARACTER_MODELS.md`, `GRAPHICS_BIBLE.md`,
`GRAPHICS_SWARM_VFX.md`, quest chain Dot's Bell → Form 27B → The Queue.
**Tone:** gritty dark, satirical teeth, cinematic, sharp jokes, some
seriousness. Ordinary British kit weaponised by ordinary people — never
military sci-fi, never clown props, never knight armour.

> Bottom line: every weapon is a recognisable British object first
> (harbour shield, kettle, jam jar, cricket bat, defib paddles, boat bell,
> stamped form) and a game weapon second. Silhouette + one emissive accent
> must read at 740×360 landscape on a phone; detail that only reads in a
> close-up belongs on the hero-prop version, not in the gameplay mesh.

---

## 1. Two versions of everything: hero prop vs in-hand LOD

Do not ship one mesh that tries to do both jobs. That is how phones die
and close-ups look plain at the same time.

| Version | Where seen | Tris (typical) | Draws | Rules |
|---|---|---:|---:|---|
| **HERO PROP** (`*_hero`) | Class select, inventory/artefact inspect, dialogue close-up, quest hand-over, marketing render, icon source | 2,500–6,000 each; Beacon brazier up to 8,000 | 1–3, only one hero prop on screen | Full bevels (3 seg), real bolts/rivets/straps/cable, readable labels, baked AO + normal detail, moving parts separated |
| **IN-HAND LOD0** (`*_lod0`) | Normal gameplay, hero + co-op partner, camera at play distance | **350–1,100 per equipped set** (see §5) | 1 per weapon; shield/paddles merged into body where possible (§4.3) | Bevels 2 seg, detail in atlas texture, no separate bolts, emissive via atlas/vertex colour |
| **IN-HAND LOD1 / FAR** (`*_lod1`) | NPC-held, distant co-op, >18 m, 14-alive waves, Low tier | 120–400 | 1, or merged into body | Segment counts cut, never revert to boxes; silhouette and accent colour preserved; no shadow cast |
| **THROWN / DEPLOYED** (`*_world`) | Tesla Kettle on ground, jam jar in flight/on ground, dropped artefact | 200–700 | 1 each, pooled/instanced if repeated | Must read from above at play camera; emissive state readable (armed / spent / lit / unlit) |
| **WORLD ARTEFACT** (`*_world`) | Braziers, Dot's Bell in situ, Form 27B on postbox/desk, Beacon brazier | 400–2,500 (Great Beacon more, §8.1) | 1 each; repeated braziers instanced | Grey (unlit) and freed (lit) states from same mesh + emissive/material state, never two meshes |

**Swap rule:** hero prop and LOD0 are never both visible. Inspect/class
select hides the gameplay character or frames the prop alone. If a cutscene
needs the weapon in hand at close range, swap LOD0→hero for that shot only
and swap back before gameplay resumes; budget assumes one hero prop total.

**LOD switch (gameplay):** LOD0 < 18 m from camera, LOD1 beyond, 2 m
hysteresis so it never pops back and forth. On Low tier force LOD1 beyond
10 m. Small thrown items (jam jar) have one mesh only — LOD switching a
0.09 m jar costs more than it saves.

---

## 2. Phone budgets — the ledger weapons must fit

Inherited, not negotiable here: **≤60 draw calls, ≤150k visible tris,
1 directional + ≤2 point lights (Beacon flame is the point light),
hero 8–12k tris aim 9k incl. kit+weapon, ≤60 bones, one 1024² character
atlas, character GPU ≤8 MB.** Worst frame governs (10 alive typical,
14 hard), not the average.

| Equipped set (visible in gameplay) | Aim | Hard cap | Notes |
|---|---:|---:|---|
| Breakwater: shield + baton | 1,050 | 1,400 | Shield is the biggest single weapon mesh in the game; it earns it |
| Boffin: Arc Rivet Gun (+ Peer Review rails deployed) | 800 (950 deployed) | 1,100 | Backpack coils are kit, counted in character budget, not here |
| Boffin thrown: Tesla Kettle deployed | 550 | 700 | Plus VFX arcs (VFX budget, not mesh) |
| Boffin thrown: Thermite Jam Jar ×1 in flight | 220 | 300 | Belt jars ×3 are kit (~90 tris each, LOD0) |
| Scrapper: cricket bat | 450 | 600 | Cheapest weapon; spend the saving on tape/wrap silhouette |
| Street Medic: defib paddles ×2 + cable | 750 | 950 | Cable is the swing item; see §7.4 |
| **Any hero, body + kit + weapon** | **≤9,000** | **12,000** | Kit+weapon aim 1.5k per `CHARACTER_MODELS.md`; borrowing from its 1.3k spare is allowed, exceeding 12k is not |

Worst-case check: 4 co-op heroes at cap ≈ 4×1.1k weapon tris ≈ 4.4k of
150k — weapons are never the tri problem. **Draw calls are.** Every
separate bolt, cable segment and jar lid left unmerged is a draw call.
Merge ruthlessly (§4.3); a 40-primitive procedural weapon left as 40
meshes blows the ledger alone.

**Shadows:** only LOD0 shield, bat and rivet gun cast (they are large
enough to matter); kettle/jars/paddles/baton rely on the character blob
shadow. No weapon receives its own shadow map, ever. Hero props cast in
inspect scenes only.

**Materials/textures:** one shared character/kit atlas (1024²) for all
in-hand weapons; hero props may share a second 1024² prop atlas. No
per-weapon material, no per-weapon texture. Emissive (cyan Boffin, green
Medic, amber Beacon, hi-vis shield stripe) via atlas emissive channel /
vertex colour, never a second material or draw. **No real transparency
in gameplay** — jam-jar glass, kettle gauge and goggle-style lenses are
opaque tinted glossy in LOD0 (sorting artefacts + overdraw on phone);
true alpha glass is hero-prop only, one object on screen.

---

## 3. Rounded / bevelled rules (apply to every item below)

From `CHARACTER_MODELS.md` §3 — weapons are kit, and un-bevelled kit is
one of the five blockiness sins.

1. **No raw box, no raw cylinder, no flat cut end, no 90° un-bevelled
   corner** on anything the player holds or inspects. Even in-fiction
   boxes (Form 27B clipboard, medic pack) are radiused.
2. **Bevel radius 1.5–4% of the object's smallest dimension**
   (≈0.005–0.02 m on hand kit). Bevel segments: **3 hero prop, 2 LOD0,
   2 LOD1** (1 segment is a chamfer and reads as a mistake).
3. **Forms vocabulary only:** capsule, ellipsoid, lathe profile (Blender
   Screw/Spin), tube along a curve, bevelled extrusion, rounded box,
   torus segment. If a part can't be described in those words, redesign it.
4. **Smooth shading + creased/auto-smooth normals** (≈30–40° crease) so
   shield face, bat blade and paddle face stay tailored while rims roll.
   Weighted Normal modifier before export on large flat areas.
5. **Taper everything.** Uniform tubes read as pipes/sticks: baton, bat
   handle, kettle spout, cable grips, brazier legs all taper or swell.
6. **Exaggerate 10–20%** over real dimensions for silhouette (shield
   wider, bat blade deeper, kettle squatter, paddles larger). Real scale
   vanishes at play camera. Dimensions in §6–§8 already include this.
7. **Wear is texture, not geometry** in LOD0: scuffs, stencil, tape,
   labels, rust, chalk marks painted/baked. Geometry is for silhouette,
   grip, and anything that moves or emits.
8. **Colour discipline (bible):** amber = Beacon/quest/liberation only;
   cyan = Boffin gadget energy only; green = Medic heal/freed; red =
   damage/tape accent sparingly; hi-vis orange = thin shield-edge stripe
   only, muted hi-vis on Medic. A weapon must not invent a new accent.

---

## 4. Attachment points, sockets, naming, export

### 4.1 Authoring convention (Blender, £0)

- Units **metres**, real scale, apply all transforms before export.
- **Origin at the grip** for hand weapons (centre of palm contact), at
  base-centre for deployed/world items (kettle, brazier, bell stand),
  at paper centre for Form 27B.
- Blender axes: long axis (barrel/blade/shaft) along **+Y forward**,
  **+Z up**, +X right. glTF export converts to Y-up; verify once with a
  test cube + arrow, then never hand-fix rotations per weapon.
- Mirror modifier for shield/paddles/bat blade symmetry; Array for coil
  windings, brazier bars, jar belt; Screw for lathe profiles (baton,
  bat, kettle body, bell, jar); Solidify for shield/paddle/paper shell
  thickness; Bevel modifier angle-limited 30°; Decimate only as a
  starting point for LOD1, then hand-clean silhouette.
- Bake AO (and normal detail from hero prop onto LOD0 where silhouettes
  match) in Blender; paint atlas in Blender/Krita (both £0). No bought
  assets, no brand logos, no real product labels — generic jam label,
  unbranded bat, invented harbour stencil. Our work, our property.
- Export **glTF (.glb)**, one file per item containing hero/LOD0/LOD1/
  world meshes + socket empties, so the engine picks by name.

### 4.2 Hand / body attachment sockets (on character rig)

Bone names from the shared rig are never renamed (bible). Sockets are
empties parented to bones; weapons parent to sockets, never directly
to bones, so grip offsets live in one place.

| Socket | Parent bone (typical Mixamo naming) | Holds | Notes |
|---|---|---|---|
| `socket_hand_r` | RightHand | Baton, rivet gun, cricket bat, right defib paddle, thrown jar/kettle (pre-throw) | Palm centre; fingers wrap grip — check no finger-through-grip at close-up gate |
| `socket_hand_l` | LeftHand | Left defib paddle, rivet-gun foregrip (two-hand aim pose), jar/kettle carry | Two-hand items: right hand drives, left hand IK/pose follows foregrip socket on weapon |
| `socket_forearm_l` | LeftForeArm | Breakwater shield (strapped, not gripped) | Shield must not flop with wrist; forearm parent + strap geometry sells it |
| `socket_back` | Spine2/Chest | Bat slung, shield on back (travel pose), Boffin coil backpack (kit) | Diagonal bat silhouette preserved when slung |
| `socket_hip_r` / `socket_hip_l` | Hips | Baton holstered, jam jars ×3 on belt, kettle clipped, medic bag (kit) | Belt items are kit meshes, toggled as one merged group |
| `socket_chest` | Spine2 | Form 27B artefact worn/carried flat, Beacon fragment lantern | Paper must not clip coat in run cycle — offset + slight tilt, test extremes |

**Grip test (mandatory):** every hand weapon checked in idle, run,
attack anticipation, attack contact and hurt poses. Fingers intersect
grip by ≤2 mm (reads as grip pressure), never float >5 mm off it, never
pass through it. Shield strap and paddle grips checked the same way.

### 4.3 Draw-call strategy per class

- **Breakwater:** shield skinned 100% to `socket_forearm_l` bone and
  **merged into body geometry**; baton separate = hero total 2 draws
  (body+shield, baton). If shield-on-back pose is needed, same merged
  mesh, bone pose does the work — no second shield mesh.
- **Boffin:** rivet gun 1 draw; kettle/jar pooled world meshes 1 draw
  each while active (max 1 kettle + 2 jars alive by design — cap it).
- **Scrapper:** bat 1 draw; taped fists are body geometry.
- **Medic:** both paddles skinned to hands and **merged into body**;
  cable is 1 dynamic tube draw (it must sag/move) = hero total 2 draws.
  Cable curve updated per frame from paddle sockets; 5–6 radial segs,
  ~12 length segs, ≈150 tris. A straight cable reads as a stick.
- **Artefacts/world:** braziers instanced (1 draw per type per zone);
  bell, Form 27B, Great Beacon 1 draw each. Flame is VFX (§8.1).

### 4.4 VFX / gameplay sockets (empties in the .glb, named exactly)

VFX spec owns what spawns; modelling owns where it spawns from. Every
socket below must exist even if the first build's VFX is a placeholder.

| Item | Sockets |
|---|---|
| Shield | `vfx_shield_face` (centre, NOT TONIGHT ring / impact), `vfx_shield_edge` (rim midpoint, swoosh ribbon origin), `hit_shield` (bash contact point) |
| Baton | `vfx_baton_tip`, `hit_baton` (upper third) |
| Arc Rivet Gun | `vfx_muzzle` (barrel tip, tracer/sparks), `vfx_coil` (cell/coil centre, charge flash), `vfx_eject` (side port, spent rivet casing if used), `grip_fore` (left-hand target) |
| Peer Review (deployed rails) | `vfx_rail_l`, `vfx_rail_r` (rail tips, converging charge), `vfx_muzzle` moves to rail midpoint state |
| Tesla Kettle | `vfx_kettle_terminal` (top electrode, arc origin), `vfx_kettle_spout` (steam/whistle puff), `vfx_kettle_base` (ground ring centre) |
| Thermite Jam Jar | `vfx_jar_fuse` (lid centre, spark trail), `vfx_jar_burst` (jar centre, burst/burn pool origin) |
| Cricket bat | `vfx_bat_tip`, `vfx_bat_base` (swoosh ribbon spans tip↔base), `hit_bat` (sweet spot, lower blade) |
| Defib paddles | `vfx_paddle_r`, `vfx_paddle_l` (face centres, contact sparks + arc between), `vfx_cable_mid` (sag midpoint, charge arcs) |
| Beacon Flame / brazier | `vfx_flame` (coal-bed centre +0.05 m, flame shader + point light anchor), `vfx_embers` (same point, emitter), `interact_beacon` |
| Dot's Bell | `vfx_bell_mouth` (ring ripple origin), `audio_bell` (same point), `interact_bell`, clapper pivot `anim_clapper` |
| Form 27B | `vfx_stamp` (stamp impact point on paper), `interact_form` |

**Visual honesty (VFX spec):** whiff = no VFX. Sockets must be placed so
a miss genuinely emits nothing at the target — muzzle/coil flashes only
on the gun, impact sockets only fire on confirmed hit.

---

## 5. Tris budget table (all items)

Aim = build to this. Cap = Neil-approved exception only. Hero-prop tris
never count against gameplay (never co-visible, §1).

| Item | Hero prop | In-hand LOD0 | LOD1 / world | Segment guidance (LOD0) |
|---|---:|---:|---:|---|
| Harbour shield | 3,200 | 750 | 320 | Outline 24–28 pts, bevel 2, curve bend 8–10 segs |
| Baton | 900 | 300 | 140 | Lathe 14 radial, profile 10–12 pts |
| Arc Rivet Gun | 4,500 | 800 | 340 | Barrel lathe 14, body capsule 14×10, coils torus 12×6 |
| Peer Review rail assembly (added) | +1,200 | +150 | +70 | Two rails + 3 coil rings; folds into gun silhouette |
| Tesla Kettle (deployed) | 3,000 | 550 world / 420 in-hand carry | 240 | Body lathe 16, spout tube 10×8, handle tube 10×6 |
| Thermite Jam Jar (each) | 1,400 | 220 thrown / 90 belt | — (single mesh) | Jar lathe 14, lid 14, fill disc |
| Cricket bat | 2,200 | 450 | 200 | Lathe 16 radial, blade flattened; grip wrap texture |
| Defib paddles ×2 + cable | 3,400 | 600 paddles + 150 cable | 300 + 90 | Paddle outline 18 pts bevel 2; cable 12×6 |
| Beacon brazier (street) | 4,000 | 900 world | 380 instanced far | Bowl lathe 18, legs ×3 tubes, bars array |
| Great Beacon (town) | 8,000 | 2,500 world | 1,000 | One per town; the spend is deliberate |
| Dot's Bell (+ bracket/rope) | 3,600 | 850 world / 500 carried | 360 | Bell lathe 24 hero / 18 LOD0, profile is the whole job |
| Form 27B (+ clipboard/stamp) | 1,800 | 260 carried / 420 world set | 140 | Paper shell solidify, curl 8 segs; text is texture |
| Bandstand Lantern (Queue artefact, if modelled) | 2,400 | 500 world / 320 carried | 220 | Cage bars array, glass opaque amber emissive |

---

## 6. Breakwater — harbour shield + baton

**Fantasy:** ex-door supervisor, suit/flat cap/long coat, holds the line
like the sea wall. Shield like a harbour sign / riot shield with Beacon
flame stencilled. No armour, no knight, no heraldry.

### 6.1 Harbour shield
- **Dimensions:** 0.62 m wide × 0.95 m tall × 0.035 m shell, curved
  around Y (radius ≈0.55 m), top edge slightly arched, bottom corners
  radiused larger (0.06 m) than top (0.03 m) — planted-on-ground wear.
- **Construction (Blender):** outline curve → bevelled extrusion
  (Solidify + Bevel 2 seg LOD0 / 3 hero) → bend around Y (Simple Deform
  or lattice) → rolled rim: tube along outline (hero) / second extrusion
  ring (LOD0). Inner face: forearm pad (rounded box, squashed), two
  strap tubes, grip bar capsule. Rivet heads: hero only (12 ellipsoids);
  LOD0 rivets are atlas bumps/AO.
- **Detail split:** hero gets stencil edge bleed, chipped paint geometry
  lip, strap buckles, harbour-sign bolt holes; LOD0 gets stencil +
  scratches + scuffs in texture, hi-vis orange **thin edge stripe only**
  (bible §11 — the one orange exception, for tank readability in grey).
- **Face design:** charcoal/navy painted metal, off-white Beacon flame
  stencil centre, faded harbour lettering fragment (invented, e.g.
  "HASTINGS HARBOUR — KEEP CLEAR" worn to ghosts). Grey-zone state:
  same mesh, desaturated by area grade — do not make a grey variant.
- **Poses:** forearm-strapped guard (default), shield-edge strike
  (attack, range 2.4), planted cover (NOT TONIGHT), back-slung travel.
  All from the one merged mesh + bone poses (§4.3).
- **Sockets:** §4.4. Bash contact at lower-third edge, not centre —
  animation and hit socket must agree or hits feel wrong.

### 6.2 Baton
- **Dimensions:** 0.55 m overall; tapered lathe (grip Ø0.035 → tip
  Ø0.028, swell at striking third), ball pommel Ø0.045, wrist loop tube
  (hero; LOD0 texture/omit — a flapping loop needs physics we don't buy).
- **Construction:** Screw lathe profile 10–12 pts, 14 radial LOD0;
  grip wrap = texture spiral + 2 torus rings at grip ends; tip rounded
  hemisphere, never flat. Dark wood or black composite — Neil to pick
  (§10); wood reads warmer/more British, composite reads door-supervisor.
- **Sockets:** tip + hit point upper third. Holstered state on
  `socket_hip_r` reuses same mesh.

---

## 7. Boffin, Scrapper, Street Medic

### 7.1 Boffin — Arc Rivet Gun (main weapon, silence-immune)
**Fantasy:** shed-built precision gadget. One rivet, one shambler,
satisfying thunk. Brass, brown leather, teal glass; cyan = energy only.

- **Dimensions:** 0.58 m long, chunky receiver (0.09 m tall), short
  barrel — a rivet tool that grew ambitions, not a rifle. No stock
  (one-hand carry, two-hand aim), no magazine box (rivet drum = squat
  cylinder lathe under receiver, Ø0.11, reads at distance).
- **Construction:** receiver = capsule/rounded box bevelled; barrel =
  lathe with muzzle ring torus + 3 cooling fins (torus segments, hero;
  1 fin LOD0); coil cell = ellipsoid teal glass in brass cage (4 tube
  struts hero, 2 LOD0) on top-rear — the cyan emissive heart, visible
  over the shoulder silhouette; grip = tapered capsule raked 15°,
  leather wrap texture; trigger + guard tube; side pressure gauge =
  flattened cylinder + atlas dial (hero needle separate, animatable);
  cable from receiver to backpack coil = tube, sagging, merged to gun
  with slack loop (or omitted LOD1 — never straight).
- **Readability:** cyan cell + brass drum + short barrel = Boffin at
  740×360 in grey. If it reads as a generic gun in silhouette test, fail.
- **Anim hooks:** recoil pitch on fire, cell flash via emissive pulse
  (material state, no mesh swap), drum index rotation 30° per shot
  (separate drum mesh on hero; LOD0 drum merged, rotation skipped —
  0.5 s cadence, nobody sees it at play distance; spend elsewhere).
- **Sockets:** muzzle, coil, eject, foregrip (§4.4).

### 7.2 Boffin — Peer Review (Rail Rivet, skill 3)
Not a second gun. **Same rivet gun, rails deployed** — cheaper, clearer,
and the joke lands: peer review takes a moment to set up.

- **Form:** two parallel brass rails (0.34 m) slide/fold forward from
  receiver sides, 3 coil rings (torus) between them, rivet visible
  cradled at breech (small lathe + cyan tip). Deployed length ≈0.85 m.
- **Construction:** rails = bevelled extrusions with rounded tips;
  rings torus 12×6; hinge knuckles ellipsoids. LOD0 deployed assembly
  +150 tris over base gun (§5); folded state = rails flush along
  receiver (same meshes, posed — no extra folded mesh).
- **Anim hooks:** 0.25 s deploy (rails swing/slide + rings light in
  sequence breech→muzzle), converging charge VFX at rail tips,
  white-gold beam from muzzle midpoint, fold away on cooldown end.
  Whiff/out-of-range consumes nothing (class rule) — deploy anim must
  be cancellable without firing VFX.
- **Hero prop:** full hinge, rivet feed detail, etched "PEER REVIEW"
  plate (texture), gauge in the red.

### 7.3 Boffin — Tesla Kettle (skill 1, AoE, silence-immune)
**Fantasy:** a kettle. That is also a Tesla coil. Played straight.

- **Dimensions:** squat British kettle 0.24 m tall, Ø0.20 body —
  exaggerated squat so it reads as *kettle* from above at play camera.
- **Construction:** body lathe profile (base flare, belly, shoulder,
  lid dome) Screw 16 radial LOD0; spout = tapered tube angled 40° with
  rolled lip torus; handle = tube arc over top with capsule grip;
  lid knob ellipsoid; **top terminal** = brass sphere Ø0.05 on short
  ceramic stem (lathe, white/brown bands texture) rising from lid —
  arc origin, must clear handle silhouette; base ring + 3 stub feet;
  side gauge/window strip = emissive cyan charge bar (atlas, fills by
  material state: idle dim → armed bright → spent dark + steam).
- **States (same mesh):** carried (hand/hip clip), thrown (spin —
  handle/terminal must not clip ground on land; land pose = base down,
  small bounce squash ≤8%), deployed armed (terminal arcs, kettle
  shudders), spent (dark, steam wisp from spout, despawn fade).
- **Sockets:** terminal, spout, base ring (§4.4). AoE r5.5 telegraph is
  VFX/ground decal, not geometry — kettle itself stays kettle-sized.
- **Hero prop:** whistle cap on spout, riveted seams, enamel chips,
  maker's plate texture ("TESLA & SONS — EST. SHED"), waterline stain.

### 7.4 Boffin — Thermite Jam Jars (skill 2, lobbed AoE + burn)
- **Dimensions:** jam jar 0.11 m tall, Ø0.075 — slightly oversize,
  chunky enough to track in flight against grey sky/roofs.
- **Construction:** jar lathe (heel, straight wall, shoulder, thread
  neck) 14 radial; fill = inner lathe/disc, opaque emissive-flecked
  orange-red (thermite, not jam — but label says jam); lid = lathe
  with knurl texture, red/white gingham pattern (generic, no brand);
  label = atlas band "MIXED FRUIT — DO NOT SHAKE" (invented, satire
  with teeth, readable hero / suggested LOD0); fuse/sparkler stub tube
  through lid centre (VFX spark origin).
- **States:** belt ×3 (90 tris each, merged kit group, count visibly
  depletes on throw — toggle jars, not a counter texture), in-hand,
  in-flight (spin, spark trail), burst (mesh hides, VFX + burn pool),
  ground dud/spent (cracked texture state if design wants it — same
  mesh, material swap).
- **Glass rule:** opaque tinted in gameplay (§2); hero prop may use
  alpha glass + visible thermite granules (instanced ellipsoids inside,
  hero only).

### 7.5 Scrapper — weighted cricket bat (main weapon)
**Fantasy:** jeans, t-shirt, taped fists, bat diagonal silhouette.
British, readable, no branding.

- **Dimensions:** 0.85 m overall (real ≈0.965 m shortened for swing
  arcs in tight streets), blade 0.55 m, max width 0.115 m, spine depth
  0.055 m tapering to toe; handle 0.30 m Ø0.032.
- **Construction:** lathe profile handle→shoulder→blade, then blade
  section flattened in Z (lathe-then-scale, never a box plank —
  `CHARACTER_MODELS.md`); spine ridge suggested by profile + normal/
  texture, toe rounded, edges bevelled (bat edges are radiused in
  reality — perfect for our rules); grip = spiral tape texture + red
  tape band at shoulder (Scrapper accent); weighted look = darker
  toe cap band + 2 brass studs (hero ellipsoids, LOD0 texture);
  face scuffs, ball marks, taped repair crack (texture). Splice
  V-shape at shoulder in texture.
- **Poses:** two-hand guard diagonal, one-hand carry, back-slung
  diagonal (silhouette preserved), swing arcs with tip/base swoosh.
- **Sockets:** tip, base, sweet-spot hit (§4.4). Crit feel comes from
  hit-stop + sound; mesh just must not clip ground on low swings —
  check swing extremes against 0.85 m length.

### 7.6 Street Medic — defib paddles (main weapon + Overcharge)
**Fantasy:** modern paramedic kit, hi-vis muted, head torch, medic bag.
Paddles funny once, then it's just her/his tool. Played straight.

- **Dimensions:** each paddle 0.24 m long: face plate 0.11×0.09 m,
  grip 0.13 m. Oversized faces so the pair reads as *paddles*, not
  irons/spatulas, at play distance.
- **Construction:** face = bevelled extrusion, slight dome (bend/
  solidify + smooth), metal face plate inset (texture border + AO,
  hero separate plate), insulating back shell rounded; grip = tapered
  capsule raked, trigger button ellipsoid on top (hero separate,
  pressable), charge indicator dot emissive green (atlas); cable from
  each grip base = tube catenary to medic bag/pack unit on hip/back —
  **one dynamic cable mesh, two runs** (§4.3), sag always, never
  straight, never through legs in run cycle (route behind hip).
- **States:** holstered on bag (pair clipped, faces in), drawn guard
  (paddles up, arcs idle between faces when charged), contact strike
  (zap + stagger), Overcharge ranged (charge arcs paddle↔paddle,
  then beam — interrupt telegraph), heal pose (paddles lowered, green
  calm VFX — mesh unchanged, emissive state only).
- **Safety read:** faces must look like they *contact*, grips like they
  insulate. If silhouette reads as two frying pans, deepen grip rake
  and shrink face before adding detail.
- **Sockets:** face centres ×2, cable midpoint (§4.4).

---

## 8. Beacon Flame, braziers, bell, Form 27B artefacts

### 8.1 Beacon Flame + braziers
**The flame is VFX, not a mesh** (cross-plane shader flame, embers,
halo, the one warm point light — VFX/lighting specs own it). Modelling
owns what it burns in, and the socket it burns from.

- **Street brazier (repeatable, instanced):** iron bowl lathe Ø0.55 m
  on 3 splayed tube legs (0.75 m tall total), rim torus rolled, 6–8
  vertical bars (Array) forming a cage suggestion — bars must not
  cage the flame visually; coal bed = displaced disc/ellipsoid cluster
  (merged, emissive cracks via texture: dark unlit → amber lit, same
  mesh, material state); ash spill disc under base (texture decal,
  not geometry). Unlit in grey zone = cold, wet, slightly rusted
  (texture); lit = coals glow, flame socket active, colour returns
  around it (per-area liberation — mesh never changes).
- **Great Beacon (one per town, hero world prop):** 2.5k tris LOD0
  world, 8k hero: stone/metal plinth (bevelled extrusions, harbour-
  iron bands), larger bowl Ø1.1 m, four curved supports, flame socket
  higher, banner/chain details hero-only. This is the screenshot;
  spend here, save on street braziers.
- **Carried fragment / lantern:** Beacon fragment carried to braziers
  (Queue chain) and Bandstand Lantern artefact share cage+amber-core
  language (§5) so players learn "amber core = carryable light".
- **Sockets:** `vfx_flame` at coal bed +0.05 m, interact radius
  marker empty. Point light anchors to `vfx_flame` — modelling must
  not move it without lighting sign-off.

### 8.2 Dot's Bell (quest artefact — serious beat, no joke geometry)
Late husband's boat bell; recover → return → Dot recruited; rings again
later. Protect the beat: plain, loved, weathered. No novelty shape.

- **Dimensions:** bell Ø0.32 m mouth, 0.30 m tall, on harbour bracket/
  post in situ (world 850 tris incl. bracket + rope); carried version
  500 (bell + rope loop, cradled two-hand or hip-slung — never waved).
- **Construction:** lathe profile is everything — crown, shoulder,
  waist, sound bow flare, rolled lip; profile 14–16 pts, 18 radial
  LOD0 / 24 hero; interior visible from below (Solidify shell, darker
  interior texture, clapper = stem tube + ellipsoid ball on
  `anim_clapper` pivot, swings on ring, rests still otherwise);
  crown loop torus; bracket = bevelled extrusion arm + post capsule;
  rope = tube with sag + knot ellipsoid, frayed end texture.
- **Surface:** aged brass, verdigris in recesses (texture/AO), polished
  wear band where hands/rope touched, engraved boat name fragment
  (invented, hero texture only — Neil approves wording, §10).
- **Sockets:** mouth (ring ripple + audio), interact, clapper pivot.

### 8.3 Form 27B (Stamped VOID) + officials' paperwork kit
Canon spelling **Form 27B** (no hyphen). Artefact earned by stamping at
the postbox; officials' binder/clipboard/form-shield share the language:
the Mandate's weapons are paperwork, and they are still radiused.

- **Form 27B artefact:** A4-ish sheet 0.21×0.30 m, paper shell
  (Solidify 0.0015 m) with gentle curl (8-seg bend, corners lifting),
  slight dog-ear (one corner folded, hero); print = atlas texture:
  header "FORM 27B — APPLICATION TO RESIST / UNREGISTERED COMBUSTION",
  ruled lines, tick boxes, small print jokes at hero res only, and the
  big rotated **VOID** stamp (red, uneven ink, texture — CSS stamp
  language from UI spec, matched in world). Carried flat on chest/
  in hand (260 tris); world set with clipboard + stamp (420).
- **Stamp tool:** handle lathe (wood knob + stem) + bevelled block
  base, ink pad = rounded box + dark red top texture. Stamp anim:
  raise → slam → `vfx_stamp` thud + paper squash ≤8% + ink appears
  (texture state swap). The most satisfying 300 tris in the game.
- **Officials' kit (enemy props, same rules):** binder/clipboard =
  bevelled extrusion + paper shell + clip torus segment; form-shield =
  large bevelled panel, slight curve, printed form texture blown up
  to absurdity (satire by scale, geometry stays plain). LOD1 counts
  (§5 far column); officials are 4–6k characters, props ≤400 each.
- **Postbox (stamp location, world prop):** British pillar box lathe
  profile, cap dome, slot bevelled inset, black cap band; red is
  desaturated by grey grade until freed. One per relevant junction,
  600 tris world — flagged here because Form 27B quest needs it;
  environment swarm owns final placement.

---

## 9. Build order + QA gates

**P0 (gameplay-readable set, build first):** shield, baton, rivet gun,
cricket bat, paddles+cable, street brazier, bell, Form 27B sheet.
**P1:** Tesla Kettle, jam jars, Peer Review rails, stamp+clipboard,
postbox, carried lantern/fragment.
**P2 (hero props):** inspect versions of all above, Great Beacon hero,
icon renders from hero props (one lighting rig, grey + freed variants).

**QA gate per item (all must pass, screenshot evidence at 740×360):**
- [ ] Silhouette test: black-on-grey, play camera — item named correctly
      by someone who didn't model it (kettle ≠ teapot ≠ bomb).
- [ ] Grey zone + freed zone + night: accent colour reads, nothing glows
      that shouldn't (amber/cyan/green discipline §3.8).
- [ ] Close-up gate: no raw box/cylinder, bevels catch a highlight,
      grip contact correct in 5 poses (§4.2), no finger-through-grip.
- [ ] Tris/draws counted from exported .glb, within §5 aim or cap
      exception noted; merged per §4.3; sockets present, named exactly.
- [ ] VFX socket alignment test: muzzle/terminal/paddle/flame effects
      spawn on the mesh, not near it; whiff emits nothing at target.
- [ ] Phone check: LOD0 in worst frame (10–14 alive) inside ≤60 draws /
      ≤150k tris; Low tier LOD1 swap pops not visible at 18 m.
- [ ] Licence: 100% own Blender work, no logos/brands/real labels,
      fonts/text invented or £0-licensed and logged.

---

## 10. Decisions for Neil (boss calls, defaults if silent)

1. **Baton material:** dark wood (warm, British) vs black composite
   (door-supervisor). Default: wood.
2. **Shield face:** harbour-sign stencil (default) vs plain riot-shield
   with flame only. Default: harbour sign, worn lettering.
3. **Peer Review:** rails deploy on rivet gun (default, §7.2) vs
   separate long gun swapped in. Default saves tris, draws and anim.
4. **Tesla Kettle:** thrown-and-deploys (default) vs placed-only.
   Modelling supports both; throw needs land-pose check.
5. **Defib:** paddles (canon, default) — modern sticky pads would be
   realistic but unreadable; paddles stay.
6. **Bell engraving + Form 27B small print:** wording is Neil's;
   placeholders in texture until approved. Serious beat stays serious.
7. **Hero-prop scope:** P2 inspect set for all weapons (default) vs
   artefacts only, if schedule bites. Gameplay LOD0 never cut for hero.
