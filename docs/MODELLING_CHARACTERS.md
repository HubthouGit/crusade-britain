# Crusade Britain — MODELLING: CHARACTERS

For Neil (boss, final word) and the modelling/graphics-dressing agents.
£0 only, licence-clean, canon untouched, **no game files edited by this
document**. 2026-12-30.

**Authority order:** `GRAPHICS_BIBLE.md` wins, then `CHARACTER_MODELS.md`
(rounded/not-blocky construction), then this document (production pipeline:
how the models actually get made, measured, exported and handed to graphics
dressing). Where older drafts disagree — Street Medic full hi-vis
yellow/NHS blue, Scrapper in flat cap/long coat — the bible's ruling stands:
Medic = dark green/black with **muted** hi-vis stripe; Scrapper = jeans +
t-shirt, bare forearms, cricket bat. Breakwater = flat/black cap, suit,
long coat. Boffin = goggles on forehead, coil backpack.

**One-line plan:** one rounded MPFB body, re-proportioned Style 2, decimated
to budget, auto-rigged + mocapped via Mixamo, re-dressed in Blender with
four bevelled overlay kits, exported as glTF `SkinnedMesh` — 9k tris,
~30 bones, 1 material, 2 draw calls for the hero. Everything else
(NPCs, shamblers, officials, queue) is the same body, kit, palette and
posture swapped. No second rig, ever.

---

## 1. Pipeline decision (research summary)

| Stage | Tool (£0) | Why this one | Licence position |
|---|---|---|---|
| Base body | **MPFB** (MakeHuman for Blender extension) | Parametric human inside Blender, sliders for Style 2 proportions, game-engine rig option, offline, no account | Core assets/exports **CC0** (commercial closed-source OK, no credit); add-on code GPL — tool only, never shipped. Community asset packs may differ (CC0/CC-BY) — check each pack, log it |
| Rig + animation | **Mixamo** auto-rigger + mocap library | Fastest mocap; upload our own MPFB body so we own the mesh | Free with Neil's own Adobe ID, royalty-free incl. paid games, no credit; **no raw-file redistribution** (ship inside finished game only), no AI training. Re-check Adobe FAQ pre-release |
| Modelling/kit/UV/bake/export | **Blender** | Bevel/subdiv/retopo/weight paint/AO bake/glTF export in one place | Blender output is the creator's property; commercial-safe |
| Runtime | Three.js `SkinnedMesh` + `AnimationMixer` | Already the engine; 1 skinned mesh = 1 draw call | — |
| Fallback body/crowd | Quaternius CC0 packs | If MPFB body fails screenshot gate; crowd/queue filler | CC0 per pack page — verify + log per pack |

Sources checked 2026-12-30: MPFB on Blender Extensions
(https://extensions.blender.org/add-ons/mpfb/ — "addon is GPL and the asset
packs are CC0 or CC-BY, so what you make is yours, commercial work
included"); Adobe Mixamo licensing FAQ
(https://community.adobe.com/questions-696/mixamo-faq-licensing-royalties-ownership-eula-and-tos-589400
— video games/DLC yes, raw-file distribution no, credit not required).
Standalone MakeHuman app is **not** used: MPFB inside Blender avoids its
automated-export licence carve-outs and keeps one workspace. MB-Lab and
similar AGPL-base generators are banned for the same reason.

**Why not Mixamo's own bodies?** Allowed, but then the hero's face/body is a
stock character other games use, and raw-mesh ownership is murkier. Uploading
our CC0 MPFB body to the auto-rigger keeps the mesh ours and Mixamo as
animation-only. Mixamo body is the fallback if auto-rigging our body fails.

**Why not hand-model from scratch?** Weeks of anatomy work for a worse
result at 120–180px tall on a 740×360 phone screen. Spend modelling time on
cap, coat and kit — the silhouette — not on nostrils.

---

## 2. Locked budgets (bible §2/§9, allocated)

| Character | Tris (LOD0) | Bones (deform) | Draw calls | Texture |
|---|---|---|---|---|
| Hero, any class, incl. kit | 8–12k, **aim 9k** | ≤60, target ~30 (§5) | **2** (body+kit merged, weapon) | shared 1024² atlas |
| Named NPC / elite / boss | 4–6k | same skeleton | 1–2 | shared atlas |
| Shambler / official / heckler | 4–6k (2–3k in 14-alive waves) | same | 1 (weapon merged in) | shared atlas |
| Crowd / Compliant queue | 2–3k | same or none if static | 1 | shared atlas |
| Co-op partner | = hero | same | 2 | palette swap, no new atlas |

Scene contract these feed: ≤60 draw calls total, ≤150k visible tris,
10 alive animated typical / 14 hard, 30fps floor minute-10 thermal on
low-end phone-class (Mali-G57). Character texture binds = **1** of the bible's
8. No character normal map until the bible's bind ledger is amended
(`CHARACTER_MODELS.md` §3.8) — AO + curvature bake into diffuse instead.

### 2.1 Hero tri allocation (9k aim, per class)

| Part | Tris | Notes |
|---|---|---|
| Body masses (torso/arms/legs under clothes) | 2,600 | Mostly hidden; decimate hard under coat/vest |
| Head + ears/nose masses | 700 | Smooth-shaded; features painted |
| Hands (mitten + thumb ×2) | 300 | No finger geometry |
| Boots/shoes ×2 | 300 | Rounded toe, bevelled sole |
| Coat / vest / tee shell + skirt panels | 1,400 | Breakwater coat is the spend; Scrapper tee less |
| Cap / hair / goggles / head torch | 400 | Cap crown+brim; goggle torus frames |
| Class kit (shield / bag+paddles / bat is weapon / backpack+coils+belt) | 1,600 | Bevels included |
| Weapon (separate mesh, 2nd call) | 500 | Baton / paddles / bat / rivet gun |
| Joint-loop + bevel overhead, spare | 1,200 | Deformation loops are not optional |
| **Total** | **9,000** | Hard ceiling 12k only with Neil's screenshot justification |

Cut order if over: hidden body under clothes → kit micro-detail → head
segments (never below `CHARACTER_MODELS.md` §3.2 hero column) → coat skirt
segments. Never cut: cap brim curve, coat flare, joint loops, bevels on
silhouette kit.

---

## 3. Base body spec (the one body)

- **Units/origin/axes:** metres, origin at ground between feet, facing +Z
  in glTF (Blender: model facing −Y, exporter converts; verify on import —
  a hero walking backwards is a known glTF rite of passage, check once).
- **Height:** 1.75m hero. Style 2 proportions: head ≈ 1/6.5 of height
  (slightly large), hands +10%, shoulders broad, jaw defined but rounded.
  Not chibi, not realistic 1/7.5 — readable at iso distance.
- **Pose for modelling/rigging:** A-pose (arms ~45° down) if MPFB/Mixamo
  round-trip allows; T-pose acceptable. Record which; shoulder weights
  differ. Never model in idle pose.
- **MPFB settings to start from:** adult, athletic-lean (not bodybuilder),
  height/weight mid-high, head scale up slightly, hands up slightly.
  Exact slider values get recorded in the asset log when the body is made —
  reproducibility beats memory. Skin/eyes/hair from MPFB core only (CC0);
  no community packs in the prototype.
- **Decimation/retopo:** MPFB base is far too dense raw. Route: keep a
  high-poly copy for AO/curvature bake → decimate/retopo copy to ~6k tris
  body+head before kit (kit adds ~3k). Preserve: face masses, joint rings
  (§5), silhouette. Delete geometry fully hidden under each class's clothes
  only in that class's variant, never in the master body.
- **Topology rules:** quads where it bends, tris fine where it doesn't;
  ≥3 edge loops ringing shoulder/elbow/wrist/hip/knee/ankle/neck (crease
  loop + one each side); no n-gons in export; no loose/duplicate verts;
  manifold enough that Blender bone-heat weighting doesn't fail.
- **Rounded discipline** (from `CHARACTER_MODELS.md`, binding): smooth
  shading everywhere, creased/auto-smooth normals ~30–50° only for real
  creases (lapel, brim underside, shield rim), bevel radius 1.5–4% of
  smallest dimension with 2–3 segments on all manufactured kit, tapered
  limbs, elliptical torso, no visible box/cylinder primitives, subdivision
  offline only (level 1–2 authoring → apply/decimate/bake, never shipped raw).

### Variants without new bodies
Height ±4%, shoulder width ±6%, lathe-profile-equivalent body sliders
(broader Dot, stooped Mags, tall-thin Old Ken, belly mayor), skin tone /
hair mass / palette swaps. Same skeleton, same clips, same sockets.
Gender/age/build = slider + hair + kit + palette. Separate male/female/old
meshes are a scope trap and are not built.

---

## 4. Kit overlays (four classes, one body)

Kit is **merged into the body mesh** per class variant (one material, one
atlas, vertex-colour zones) — never 15 toggleable kit meshes. Four class
`.glb` files share one skeleton definition and one animation file (§7).
Weapons stay separate socketed meshes on the hero (swap/animate/VFX anchor);
enemy weapons merge in (1 call).

| Class | Kit geometry (all bevelled/rounded) | Silhouette cue | Palette (bible) |
|---|---|---|---|
| **Breakwater** | Flat cap (squashed ellipsoid crown + curved bevelled brim + button), long coat shell to mid-shin with hem roll + back vent, lapels/collar, waistcoat + watch-chain tube + fob, harbour shield (curved bevelled panel, rolled rim), baton (tapered lathe, ball pommel) | Widest shoulders, coat flare, shield block | Charcoal/navy suit, amber chain glint, hi-vis orange **only** as thin shield-edge stripe |
| **Street Medic** | Hi-vis vest shell proud of torso, reflective bands following curve, hip medic bag (rounded box + flap + capsule handle) + cross-body strap tube, head torch (short cylinder + lens ellipsoid + headband), defib paddles (bevelled, capsule grips) + sagging cable tube | Bright vest block, bag bump | Dark green/black, **muted** hi-vis stripe, green-freed accent |
| **Scrapper** | Tee shell + short sleeve lathes with cuff rings, bare forearm flesh, jeans leg lathes + ankle cuffs, trainers (rounded toe + sole), taped-fist mittens +10% with red tape bands, cricket bat (lathe handle→shoulder→blade, blade flattened) | Bare forearms, bat diagonal | Faded denim, off-white tee, red tape accent (red is rationed — this is its spend) |
| **Boffin** | Goggles on forehead (2 torus frames + lens ellipsoids + strap tube, jaunty angle), coil backpack (rounded-box shell + stacked torus windings + capsule canisters), tool belt band + bevelled pouches, Arc Rivet Gun (capsule body + lathe barrel + cell ellipsoid) | Backpack hump, goggle band | Brown leather, brass, teal glass; cyan = gadget energy only (emissive channel) |

Kit modelling rules:
- Model kit **on the posed body**, overlapping flesh/clothing by 20–40% of
  local radius; abutting parts seam in raking light.
- Straps/belts/cables = tubes following body curvature, 5–6 radial segments,
  cables sag (catenary) — a straight cable reads as a stick.
- Coat skirt = panels weighted to thigh/shin bones + procedural `uWind`
  sway in shader; **no cloth sim**. Medic/Scrapper/Boffin coats shorter or
  none — only Breakwater (and Dot/mayors) pay the coat cost.
- Emissive bits (Boffin coil, Medic torch lens, chain glint) via atlas
  emissive channel/vertex colour — never a second material or draw call.
- Every kit piece gets a vertex-colour zone ID (§8) so graphics dressing
  can recolour without re-UVing.

NPC/enemy overlays reuse the same method: Dot (bun/scarf, long coat, oar),
officials (binder/form-shield bevelled panels, grey palette), shambler
(hunched posture, longer forearms, torn coat hem, pallor painted), mayor
(belly profile, chain of office tube + medallion), Prime Mandator (the most
polished coat in the game — horror by finish, not angles). Full table in
`CHARACTER_MODELS.md` §6; modelling cost per NPC = 1 prop + palette + profile.

---

## 5. Rig spec

- **Skeleton:** Mixamo auto-rig of our MPFB body. Bone names never renamed
  (`mixamorigHips`, `mixamorigRightHand`, …) so every clip drops in.
- **Deform bone target ~30, hard cap 60:** Hips, Spine, Spine1, Spine2,
  Neck, Head (6); per arm Shoulder/Arm/ForeArm/Hand (8); per leg
  UpLeg/Leg/Foot/ToeBase (8); coat skirt panels ×4–6 (Breakwater/Dot/mayor
  only); backpack sway ×1 (Boffin); = **22 core + ≤7 kit**. Prune all finger
  bones (mitten hands), HeadTop_End and any non-deform helpers; strip their
  animation channels in Blender so clips stay clean.
- **Weights:** max 4 influences/vertex (glTF `JOINTS_0` limit), aim 2 on
  coat/kit; `Weights → Limit Total (4)` then `Normalize All` before export,
  auto-normalize on while painting. Joint vertices blend over ≥2 loops;
  rigid kit (cap, goggles, bag) weight 1.0 to its bone; coat panels blend
  thigh/shin; backpack mostly Spine2 + sway bone.
- **Sockets (empties/bone children, not deform bones):** `socket_R_hand`
  (weapon grip), `socket_L_hand` (shield/paddle), `socket_back` (bat rest /
  bag), `socket_head` (torch/goggle anchor if ever swapped). Grip origin at
  the hand's grasp point, weapon modelled along +Z grip-forward; record
  per-weapon offset/rotation in the asset log, tune once in test scene.
- **Deformation test poses before export:** arms overhead (cast), deep lunge
  (charge), kneel (Patch Up), two-hand push (defib), bat swing extremes.
  Fail = gap, knife-edge pinch, candy-wrapper wrist twist, kit clipping
  flesh. Fix weights/loops, not the clip.

---

## 6. LOD & runtime behaviour

| LOD | Tris | When | What changes |
|---|---|---|---|
| LOD0 | Hero 9k / NPC 4–6k | Hero always; NPCs in combat range | Full kit, bevels, tubes |
| LOD1 | ~50% (hero-class 4–5k, NPC 2–3k) | Named NPCs/enemies beyond ~25m; **mandatory crowd version beyond 10 alive** | Segment counts drop to `CHARACTER_MODELS.md` §3.2 crowd column, tubes/chains removed, kit simplified, same skeleton/atlas |
| LOD2 | 2–3k crowd / static | Queue, distant townsfolk | Lathe torso + capsule limbs + ellipsoid head, texture clothes, shuffle/bob only or static instanced |

- Same skeleton and atlas across LODs → swap is a geometry swap, no
  re-rig, no extra bind. Hysteresis on swap distance (no popping flicker);
  swap only outside combat telegraph range where possible.
- Animation: off-screen animators paused, distant at half rate (bible).
  Cross-fades 0.15–0.25s. Blob shadows only (characters never cast into the
  frozen shadow map). Fresnel rim in-shader, no extra mesh.
- Cloning: `SkeletonUtils.clone` for repeated enemies; shared geometry/
  material/atlas across instances; per-instance tint via material clone
  only where needed (tint jitter ±6% hue — sporadic, not uniform).
- Squash/stretch juice ≤±8% about ground contact or rounded forms jelly.

---

## 7. Animation set (Mixamo session prep)

Neil's free Adobe ID, one short session, exact list prepared in advance
(full list in `GRAPHICS_SWARM_CHARACTERS.md` §3): ~22 hero clips (idle,
walk, run, strafe, melee 1–2, punch combo, shoulder charge, aim/fire,
cast/deploy, heal/kneel, defib push, dodge, hit react, death, taunt,
queue shuffle) + ~10 enemy/NPC (zombie walk/attack, talking, pointing,
cast, clipboard idle, wave, bell-ring). Rules:

- Download **in-place, without skin** (FBX), 30fps; root translation
  stripped in Blender; game code owns movement.
- Trim to mechanics in Blender: melee 0.32–0.38s, silence cast 0.9s rooted
  telegraph pose (fairness, bible §7). Attack wind-up must match hit timing.
- One shared animation `.glb`/clip library for all characters (same rig);
  budget ≤2MB total. Class flavour = clip choice + speed scaling, not new
  mocap per class.
- Asset-log every clip: name, source, date, licence note. Raw FBX files
  stay in the project, never redistributed.

---

## 8. Handoff to graphics dressing (what modelling delivers)

The prototype is "ready for graphics dressing" when dressing can work
without touching geometry:

- **UVs:** one 1024² character atlas, non-overlapping islands for hero kit,
  8px gutters + edge extrusion, mipmaps, anisotropy ≤4. Suggested layout:
  body/skin 25%, coat/vest/tee cloth 25%, trousers/boots 15%, kit
  (shield/bag/backpack/belt) 20%, cap/hair/goggles/face paint 15%.
  NPCs share the atlas; palette variants by vertex colour/tint.
- **Vertex-colour zones** (multiplied with atlas): skin, primary cloth,
  secondary cloth, leather, metal/brass, accent (stripe/tape/coil), hair.
  Zone IDs documented in the `.blend` and asset log; dressing recolours by
  zone, liberation desaturation (×0.45 grey → 1.0 freed) applies in shader.
- **Bakes delivered:** AO + curvature into diffuse (under chin, armpits,
  coat folds, straps, eye sockets); emissive mask channel for coil/torch/
  chain; roughness variation painted (cloth ~0.75, skin ~0.55, leather
  ~0.4, wet coat shoulders ~0.35). No normal map (bind ledger, §2).
- **Material:** one `MeshStandardMaterial`-equivalent, vertex colours ×
  atlas, ACES grade + teal/amber palette from bible §1 — dressing judges
  colour in the grey street scene, not in Blender's default lighting.
- **Files (proposed layout, created at build time, not by this doc):**
  `characters/src/*.blend` (master body + per-class), `characters/export/
  hero_breakwater.glb` etc., `characters/export/anim_library.glb`,
  `characters/export/npc_*.glb`, asset log entries per file (source,
  licence, tris, bones, date, slider values).

### Blender export checklist (glTF binary `.glb`)
Apply all transforms (scale 1,1,1; metres); select armature + meshes only;
deformation bones only; apply mirror/subdiv manually before armature
parenting, keep Armature modifier live (don't "apply modifiers" blindly);
limit total weights 4 + normalize; `Include All Bone Influences` OFF;
animations as named actions/NLA tracks; no cameras/lights/widgets;
Draco/meshopt compression only if loader budget allows. Verify in a Three.js
test scene: height 1.75m, facing, sockets, clip names, tri/bone/call counts
printed — counts from the engine, not from Blender's viewport.

---

## 9. Prototype spec (first buildable target)

**Prototype P1 = Breakwater only, grey-box-to-dressed.** He is the signature
(cap/coat/shield) and the hardest kit; if he passes, the other three are
overlay swaps.

| Item | Spec |
|---|---|
| Body | MPFB, 1.75m, Style 2 sliders recorded, A/T-pose noted, decimated body+head ~6k |
| Kit | Cap, long coat + skirt panels, waistcoat/chain, shield, baton (§4) |
| Total | ≤9k tris aim (12k ceiling), ~28 deform bones, 2 draw calls, 1 atlas |
| Rig/clips | Mixamo auto-rig; idle/walk/run/melee/charge/taunt minimum to judge |
| Dressing-ready | UV atlas layout §8, vertex zones, AO bake, emissive mask, grey palette block-in from bible §1 |
| Scene | Grey St Leonards street test scene, 740×360 framing, rim + blob shadow, lib 0 and lib 1 |

**P1 acceptance gates** (all screenshot, Neil's phone where possible):
1. Silhouette named by black shape alone at 740×360 (cap/coat/shield).
2. Close-up at ~2× gameplay size: no facet banding, no un-bevelled edge
   catching a hard white line, cap brim curved not disc.
3. Bend gate: charge/lunge/overhead poses, no gap/pinch/clip-through.
4. Turntable front/side/back: elliptical torso, coat flare continuous.
5. Motion: walk/run/attack, coat sway without leg clipping, baton stays
   gripped, feet roll on toe.
6. Perf: counts printed in-engine; hero + 10 alive inside bible §9 ledger;
   minute-10 thermal 30fps floor.
7. Side-by-side vs Neil's flat-cap references (style only, original man):
   crisp, gritty, cinematic — or iterate before building classes 2–4.

Fail-fix order: normals → segment counts → joint cover/loops → taper/
profile → bevels → AO/texture → palette/rim. Never fix by adding a draw
call, texture bind, light or post pass.

---

## 10. Build order (sequential, each step gated)

1. **MPFB body** — generate, Style 2 sliders, record values, screenshot
   turntable vs refs. *Gate: proportions approved before decimation.*
2. **Decimate/retopo + joint loops** — ~6k body+head, smooth/creased
   normals. *Gate: tri count + close-up roundness.*
3. **Mixamo session (Neil)** — auto-rig body, download clip list (§7).
   *Gate: idle/walk/run on the body in Blender, no twist/pinch.*
4. **Breakwater kit** — cap/coat/shield/baton, weights, sockets, UV atlas,
   AO bake, vertex zones. Export `.glb`, Three.js test scene. *Gate: P1
   acceptance §9 on phone.*
5. **Graphics dressing pass** — palette/roughness/emissive in grey street,
   lib 0/1 pair. *Gate: bible palette + silhouette gates.*
6. **Classes 2–4** — Medic, Scrapper, Boffin kits on the same body/rig/
   atlas. *Gate: all four named by silhouette at 740×360.*
7. **NPC/enemy overlays** — Dot first (prologue close-up), then shambler,
   official/Canceller, queue crowd LOD. *Gate: 10–14 alive worst frame.*
8. **LOD1/LOD2 + perf/thermal QA** — ledger audit, minute-10 heat check,
   honest label ("mocap-animated, cinematic grade, high-end mobile").

Steps 1–2 need no account and no Neil session; step 3 is the only
Neil-dependent step and is prepped to one short sitting. Nothing here
blocks the procedural interim figures (`CHARACTER_MODELS.md` §7) shipping
first — same proportions, same sockets, so clips/camera don't move when
the MPFB body lands.

---

## 11. Risks & honest limits

- **Auto-rigger rejects/ugly-weights the body** (coat, cap, shield must NOT
  be on the uploaded body — upload naked/base-clothed body only, kit added
  after). Fallback: Mixamo stock body re-dressed, or MPFB game-engine rig
  + CC0 animation library (Quaternius) avoiding Adobe entirely.
- **MPFB face reads generic** at close-up. Mitigation: cap shadow, painted
  features, AO; face detail is wasted at iso distance (bible). No facial
  rig, no morph targets — dialogue uses portrait chips.
- **Decimation destroys joint loops** if done blindly. Retopo/decimate with
  loop preservation at joints; check bend gate before kit work.
- **Licence drift:** Mixamo/MPFB terms re-checked and asset-logged before
  any paid release; community packs checked individually; raw Mixamo files
  never leave the project.
- **Ceiling stated plainly:** high-end mobile, cinematic stylised-real.
  Rounded + mocap + grade is the win; photoreal faces are not on offer at
  £0 on a Mali-G57, and no agent claims otherwise.

**Bottom line:** one CC0 MPFB body, Mixamo mocap, Blender bevelled kits —
Breakwater's cap and coat first, 9k tris / ~30 bones / 2 calls, atlas and
vertex zones ready for dressing, four classes and every NPC as overlays on
the same rig. £0, licence-clean, rounded not blocky, inside the bible's
ledger.
