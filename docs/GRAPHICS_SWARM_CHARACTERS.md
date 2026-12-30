# Crusade Britain — Graphics Swarm 2: Characters & Animation

£0 route. No game files edited. Neil's class looks (2026-12-30):
Breakwater = suit/flat cap/long coat (his reference pictures, style only,
original character, no likeness); Street Medic = modern healer;
Scrapper = jeans/t-shirt modern hooligan; Boffin = goggles/gadget gear.
Style direction: Style 1 gritty cinematic world, Style 2 readable
proportions. Phone target Samsung A07 / Mali-G57, stable 30fps floor.

## 1. Core decision: one body + overlays (not 4–8 models)

One hero body, one rig, one animation set. Classes differ by
**overlay kit** swapped at class select:

| Class | Overlay kit (geometry) | Palette | Silhouette cue at phone size |
|---|---|---|---|
| Breakwater (tank) | Flat cap, long coat (skinned skirt), waistcoat+watch chain (texture), harbour shield + baton | Charcoal suit, hi-vis orange accent | Widest shoulders, coat flare, shield block |
| Street Medic | Hi-vis vest, medic bag (hip), head torch, defib paddles + cable | NHS blue / hi-vis yellow | Bright vest block, bag bump |
| Scrapper | T-shirt (texture/short sleeves), jeans (texture), taped fists, cricket bat | Faded denim, off-white tee | Bare forearms, bat diagonal |
| Boffin | Goggles (forehead), tool belt + pouches, coil backpack, rivet gun | Electric cyan accents, brown leather | Backpack hump, goggle band |

Why: 4 bodies × 2 genders = 8 models to rig/animate/maintain is the
scope trap the team brief flagged. One body + overlays = one mocap set
serves all classes; gender/skin/hair variants later are texture/head
swaps on the same rig. NPC helpers/enemies reuse the same rig with
different overlays/clips (Dot, officials, shamblers).

Coat note: Breakwater long coat = skinned lower-coat panels weighted
to thigh/shin bones + slight procedural sway. No cloth simulation on
Mali — fake it with bone weights. Scrapper/Medic/Boffin wear shorter
jackets/vests so only one coat mesh exists.

## 2. £0 pipeline (Mixamo + Blender)

1. **Body:** Mixamo character with clean proportions (Style 2
   readability), downloaded FBX with skin. Or Quaternius CC0 character
   as fallback. Re-dress in Blender: delete/replace fantasy clothing,
   model suit/coat/jeans/vest from primitives + shrinkwrap, UV to one
   1024² character atlas.
2. **Auto-rig check:** keep Mixamo skeleton bone names so every clip
   retargets with zero manual work. Never rename bones.
3. **Clips:** download Mixamo animations "without skin", FBX,
   30fps, in-place where applicable. Import to Blender, strip root
   translation (game code moves character), bake, export glTF binary
   (.glb) with Draco/meshopt compression if Three.js loader budget
   allows, else plain glb.
4. **Overlays:** model cap/goggles/vest/bag/backpack/shield/bat/
   paddles/rivet gun in Blender (all original geometry, ours),
   parent/skin to existing bones, export as separate glb nodes toggled
   visible per class. Weapons attach to hand bone sockets.
5. **Textures:** hand-painted/procedural in Blender/Krita (free) +
   CC0 fabric/leather/denim from Poly Haven/ambientCG. One atlas per
   character set; class colour = material tint, not new textures.
6. **In game (Three.js):** `SkinnedMesh` + `AnimationMixer`, clips
   cross-faded (0.15–0.25s), overlay visibility per class, weapon
   socket `Object3D` on hand bone. Blob shadow + optional 512²
   shadow cast on Medium/High only.

Licence: Mixamo royalty-free for commercial games incl. paid release,
no credit; **never redistribute raw character/animation files** — ship
only inside finished game; no AI training; re-check Adobe FAQ before
paid release, keep dated copy + asset log entry per clip/character.
Blender output is creator's property, commercial-safe. Quaternius CC0
kits as backup. No photoreal CC0 rigged humans exist free — characters
are the realism ceiling; stylised-readable + mocap motion + cinematic
grade is the honest high-end mobile target, not AAA faces.

Account note: Mixamo needs a free Adobe ID — Neil creates it himself
(never share credentials); team can prepare exact clip list so
download is one short session.

## 3. Mocap clip shopping list (exact needs)

Hero (all classes share; weapon variants via upper-body layering):

| Clip | Mixamo search | Use |
|---|---|---|
| Idle | "Idle" / "Breathing Idle" | Standing, class-select |
| Walk | "Walking" | Analogue slow move |
| Run | "Running" / "Jogging" | Full joystick |
| Strafe L/R | "Strafe" | Combat positioning (optional) |
| Melee swing 1–2 | "Standing Melee Attack" / "Sword And Shield Slash" | Breakwater baton, Scrapper bat (speed-scaled) |
| Punch combo | "Punching" / "Boxing" | Scrapper Three-Piece |
| Shoulder charge | "Shoulder Tackle" / "Charging" | Breakwater Shoulder Check |
| Aim + fire | "Firing Rifle" / "Pistol Idle"→shoot | Boffin rivet gun (upper body) |
| Throw | "Throwing" | Tesla Kettle / Thermite jars |
| Cast/deploy | "Standing 1H Magic Attack" (relabel gadget) | Boffin/Medic skill gestures |
| Heal | "Healing" / "Kneeling" patch-up | Medic Patch Up |
| Defib zap | two-hand push "Pushing" | Medic paddles/Overcharge |
| Dash | "Dodging" / "Roll" (prefer dodge step) | Scrapper Slip In |
| Hit react | "Hit Reaction" / "Stomach Hit" | Damage flinch |
| Death | "Dying" / "Falling Back Death" | Hero/enemy death |
| Get up | "Getting Up" | Respawn/revive |
| Taunt | "Taunting" / "Yelling" | Breakwater NOT TONIGHT |
| Bell ring / interact | "Pulling Rope" / "Picking Up" | Dot's Bell, loot, doors |
| Queue shuffle | slow "Walking" 0.5×, head-down idle | Compliant queue NPCs |

Enemies/NPCs (same rig, different clips/overlays):
- Shambler: "Zombie Walk", "Zombie Attack", "Zombie Neck Bite"
  (lunge), hit/death.
- Heckler/official: "Standing Talking", "Pointing", cast clip for
  silence telegraph (arms raised, rooted — matches v17 fairness),
  "Writing" clipboard idle.
- Dot/helpers: idle, walk, wave, bell-ring, shopkeeper lean.
- Mayor/boss: "Standing Arguing", taunt, phase-2 enrage.

Total ~22 hero clips + ~10 enemy/NPC. At 30fps keyframed, each clip
50–200KB in glb; whole animation set target ≤2MB compressed.
Trim clips to gameplay length in Blender (attack wind-up must match
mechanics timings: melee 0.32–0.38s, silence cast 0.9s telegraph).

## 4. Phone poly / draw budgets (from PERF_CHECKLIST)

- Hero: **8–12k tris** total incl. overlay + weapon (aim 9k).
  Body ~6k, coat panels ~1k, kit ~1–2k, weapon ≤500.
- Shambler/NPC: **4–6k tris**; crowd/queue NPCs 2–3k, shared rig.
- Bones: ≤60 (Mixamo ~65 — prune finger/toe bones if needed;
  fingers as mitten + texture at phone distance).
- Skinning: max 4 influences/vertex, ideally 2 for coat/kit.
- Materials: **1 material hero** (one 1024² atlas: diffuse; normal
  only if it reads, else baked AO in diffuse), kit shares atlas.
  Emissive bits (Boffin coil, Medic torch) via emissive map channel
  or vertex colour — no extra material/draw call.
- Draw calls: hero 1–2, each enemy 1. Cap alive animated characters
  ~10–14 (matches summon cap); off-screen animators paused, distant
  enemies update at half rate.
- LOD: single LOD fine; if needed, far = same mesh, no shadow,
  half-rate animation. No morph targets/facial rig — face is texture
  + head bone; dialogue close-ups are not phone scope.
- Textures: character atlas 1024² WebP/KTX2; NPCs share 512².
  Total character GPU memory ≤8MB.

## 5. Build order (sessions)

1. Mixamo account + download body + clip list (Neil, ~30 min).
2. Blender: re-dress body (suit base), atlas, export glb; Three.js
   test scene walk/run/attack on phone (1 session).
3. Overlay kits ×4 + weapons + class-select swap (1 session).
4. Enemy/NPC clips + shambler/official/Dot overlays (1 session).
5. Polish: coat sway weights, hit-stop/flash, grade check vs
   Style 1 refs, perf pass on A07 (1 session).

Fallback if Mixamo blocked: Quaternius Universal Animation Library
(CC0) + procedural upper-body gestures; quality drops, schedule holds.

## 6. Honesty gate

Screenshot test at 740×360: can Neil name each class by silhouette
alone, hero readable in grey street, coat/cap/vest/bat/goggles clear?
If not, fix silhouette/palette before adding detail. Do not label
AAA/hyperrealistic — label "mocap-animated, cinematic grade,
high-end mobile" until Neil's phone verdict earns more.
