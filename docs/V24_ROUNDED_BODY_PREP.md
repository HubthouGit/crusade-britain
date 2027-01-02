# Crusade Britain v24 — ROUNDED BODY SESSION PREP (no Adobe ID needed yet)

For Neil (boss, final word) and the v24 implementer. £0, nothing hosted,
**no game files edited**. 2026-12-30. Serves: rounded-not-blocky characters
(`CHARACTER_MODELS.md`), production pipeline (`MODELLING_CHARACTERS.md`),
true-metre proportions (`WORLD_SCALE.md` — wins on size conflicts),
`GRAPHICS_BIBLE.md` budgets (wins overall), `REF_GAP_ANALYSIS.md` gap
(character fidelity ~20–25%, the biggest closable gap after camera/light).

**Bottom line:** everything that can be done before Neil's free Adobe ID
session is now done or specced to click-level. A real, original, rounded
Breakwater prototype exists on disk inside budget (8,936 tris), a T-pose
body file is ready to upload to Mixamo the moment Neil sits down, and the
MPFB/Blender route is planned step-by-step for when Blender is installed.
The only Neil-dependent step left is one ~20–30 minute Mixamo session (§9,
plain English). Nothing here needs his password shared with anyone — he
types it himself, on Adobe's site, or not at all (§10 fallback).

---

## 1. What was checked and what was actually produced

**VM tool check (2026-12-30):** `blender` — not installed. `makehuman` —
not installed. Python 3.12 + numpy + PIL — available. Node — available.
Disk ~149 GB free; RAM is tight (~0.7 GB free of 7.8 GB at check time), so
installing Blender + MPFB is possible but should be a deliberate step with
other work paused, not a background afterthought (§3).

**Produced instead, in `slice/v24-assets/` (all original geometry, ours,
no licence question, £0):**

| File | What | Measured |
|---|---|---|
| `generate_rounded_body.py` | Parametric generator: capsule/lathe/ellipsoid/tube construction kit, smooth normals, joint balls, tapered limbs, vertex-colour zones, Mixamo-named skeleton + sockets | Re-runnable; edit proportions in one place |
| `body_upload_Tpose.obj` | Body only (no cap/coat/shield — kit must not be on the auto-rig upload), T-pose, metres, Y-up, facing +Z | 6,352 tris, 1.805 m incl. hair (body 1.80 m), 410 KB |
| `breakwater_prototype.gltf` | Skinned Breakwater: flat cap, open long coat, waistcoat + watch chain, harbour shield + baton as 2nd mesh, 1 material, **18 procedural motion clips embedded** | **8,936 tris total** (aim 9k), 22 bones, ≤2 influences/vertex, 1.852 m with cap, 602 KB |
| `npc_prototype.gltf` | Same body/kit, lower segment counts, no shield/chain, same 18 clips — proves NPC tier | **4,900 tris** (budget 4–6k), 22 bones, 370 KB |
| `motion_clips.py` + `motion_preview.py` + `motion_contact_sheet.png` | 18 hand-keyed blockout clips (idle/walk/run/melee/charge/cast/silence/kneel/shamble/queue/taunt/death…), FK skinning sampler, 12-pose contact sheet with ground-contact numbers | See `V24_MOTION_ANIMATION_PREP.md`; poses eyeballed + fixed, min-y −0.017…+0.057 m |
| `validate_and_preview.py` | Budget gate checker (tris/bones/influences/weight sums/naming) + front/side preview render with 1.981 m door-head ruler | `ALL GATES PASS` on both prototypes |
| `breakwater_preview.png` | Front/side silhouette proof, eyeballed: cap profile, coat opening + flare, waistcoat/chain, shield all read; face blank, shield oval (see limits) | — |

**Honest limits of the prototype:** it is a proportion/weight/silhouette
blockout, not the final body. No UV atlas (vertex colours only), no face
detail, shield is a flattened ellipsoid (final = curved bevelled panel,
§4), skeleton bone orientations are identity (Mixamo's rig replaces it;
weights transfer/repaint in Blender), T-pose only, no animation. It exists
so v24 can (a) upload a correctly-proportioned body to Mixamo immediately,
(b) test glTF loading/embedding/sockets/budgets in Three.js today, and
(c) judge cap/coat silhouette against Neil's refs before MPFB time is spent.

**Conflicts found in the source docs, resolved here (flagged for Neil):**
1. Height: `CHARACTER_MODELS.md`/`MODELLING_CHARACTERS.md` say hero 1.75 m,
   head ~1/6.5. `WORLD_SCALE.md` (later, explicit) says measuring man
   1.76 m, Breakwater 1.80 m, 7.5 heads, head never bigger than 1/7.
   **This prep follows WORLD_SCALE** (1.80 m Breakwater, 7.5 heads).
   Style 2 readability now comes from kit/lighting/camera, not a big head.
2. Coat hem: modelling docs say mid-shin; WORLD_SCALE says long coat hem
   just above knee (~0.55 m on measuring man). **Prototype hem at 0.58 m**
   (just above knee on 1.80 m). Neil can overrule — it's one number in
   the generator.
3. Pose: modelling docs prefer A-pose; Mixamo auto-rigger works best from
   T-pose. **Upload file is T-pose**; modelling in Blender can relax to
   A-pose after rigging if shoulder deformation demands it.

## 2. Locked proportions (the numbers every route must hit)

From `WORLD_SCALE.md` §1–2. 1 unit = 1 metre, origin at ground between
feet, facing +Z in glTF (Blender: model facing −Y, exporter converts —
verify once on import).

| Class | Height | Build | Silhouette top |
|---|---|---|---|
| Breakwater (tank) | **1.80 m** | Broad, shoulders 0.52 m in coat | Cap +0.05 → 1.85 m; door head 1.981 m clears him |
| Scrapper (melee) | 1.76 m | The measuring man, athletic, shoulders 0.48 m | — |
| Boffin (gadget) | 1.71 m | Slim, slight stoop −0.03 m apparent | Goggles on forehead |
| Street Medic | 1.66 m | Upright, kit width at hips | Head torch |

Landmarks (1.80 m): head 0.24 m (7.5 heads), chin 1.56, shoulder line
~1.48, navel/belt 1.08, crotch 0.90 (half height — legs are half the
person), knee ~0.50, ankle ~0.07, arm span ≈ height (prototype span
1.857 m incl. mitten hands), hand ~0.19 m, foot ~0.27 m. Named NPC
heights per WORLD_SCALE §3 (Dot 1.60, Mags 1.58, Old Ken 1.72 stooped,
Prime Mandator 1.79 — not a giant). Crowd: bell curve centred
1.76/1.62 m, SD ~0.07, clamp 1.50–1.95. Collision radius 0.30–0.35 m,
must pass 0.76 m doorway. **Never uniform-scale a finished mesh to change
height** — heads grow wrong; regenerate/re-slider per height.

## 3. MPFB/MakeHuman CC0 body — acquisition & build plan

The final body route (unchanged from modelling docs): MPFB inside Blender,
core assets CC0, no account, no community packs in the prototype (licence
per pack otherwise). Standalone MakeHuman app and MB-Lab stay banned
(licence carve-outs). Two ways in, in order of preference:

**Route A — Blender in this VM (do when RAM is free, ~1 session):**
1. Download Blender LTS tarball from blender.org (£0, no account) into
   `~/workspace/tools/` (durable; not `/usr/local`). Unpack, run
   `./blender --version` headless to prove it launches. Expect a few
   hundred MB download — do it on a deliberate step, not mid-build.
2. Install MPFB from Blender Extensions (extensions.blender.org/add-ons/mpfb,
   £0, no account for download; add-on code GPL = tool only, never shipped;
   core asset packs CC0). In Blender: Edit → Preferences → Get Extensions →
   search "MPFB" → Install. Headless alternative: download the extension
   zip and install via `blender --command extension install-file`.
3. Generate body with the slider spec below, save `.blend` master +
   record every slider value in the asset log (reproducibility > memory).
4. Keep high-poly copy for AO/curvature bake. Decimate/retopo a copy to
   ~6k tris body+head before kit (kit adds ~3k). Preserve joint rings:
   ≥3 edge loops at shoulder/elbow/wrist/hip/knee/ankle/neck. Blind
   decimation that eats joint loops = bend-gate fail later.
5. Screenshot turntable vs prototype + Neil's flat-cap refs. **Gate:
   proportions approved before kit work.** If MPFB face/body reads worse
   than the procedural prototype at 740×360, stop and use Route B.

**Route B — no Blender yet (available today):** ship v24 characters from
the procedural generator (§1) upgraded per §4 kit specs, upload
`body_upload_Tpose.obj` to Mixamo for rig+clips (§9), retarget clips onto
the prototype skeleton names (§5). MPFB body swaps in later behind the
same proportions/skeleton/sockets — clips and camera don't move. This is
the recommended v24 path if Blender install would stall the build.

**MPFB slider starting spec (record actuals when made):** adult,
athletic-lean (not bodybuilder), height set to class height (§2) — do
not accept default ~1.75 m for Breakwater; head scale neutral (7.5 heads,
see conflict 1 — resist the old "head up slightly" note), hands neutral
to +5% max, jaw defined but rounded, shoulders broad for Breakwater.
Skin/eyes/hair from MPFB core only. A-pose if the rig round-trip allows,
else T-pose to match the upload file. Variants (Dot broader/shorter,
Mags stooped, mayor belly) = slider + hair + kit + palette on the one
body; separate male/female/old meshes are a scope trap, not built.

## 4. Class kit specs (Breakwater priority, all rounded/bevelled)

Construction law (`CHARACTER_MODELS.md` §3): no visible boxes, no
un-bevelled 90° edges, no flat-cut limbs. Capsules/ellipsoids/lathes/
tubes/bevelled extrusions, smooth shading, creased normals ~30–50° only
for real creases, bevel radius 1.5–4% of smallest dimension (0.005–0.02 m),
2–3 bevel segments, parts overlap parent by 20–40% of local radius,
joint ball/loop at every pivot. Kit merged into body mesh per class
(1 material, vertex-colour zones); weapon separate socketed mesh on hero.

### 4.1 Breakwater — cap & coat first (he is the signature)
- **Flat cap (the signature — a cylinder-with-disc cap fails the gate):**
  squashed ellipsoid crown (prototype rx 0.104, ry 0.056, rz 0.118 at
  y 1.792), brim = flattened ellipsoid angled down ~10°, projecting to
  z ~0.21, button sphere on top. Total cap adds 0.05 m → 1.85 m top.
  In Blender: sphere segment + bevelled-extrusion brim with slight
  downward curve, creased normal on brim underside, cap shadow over eyes
  is free face detail. Weight 1.0 to Head.
- **Long coat:** open-front lathe/flared shell, elliptical Z ×0.78,
  profile hem r 0.262 @0.58 → waist 0.176 → chest 0.210 → shoulder slope
  0.152 @1.56, front opening wedge ~76°, hem roll (profile curl or
  partial torus), centre-back vent = two overlapping half-shells.
  Lapels = bevelled extrusions/tilted flattened forms with creased
  normals; collar = tube arc behind neck. Skirt panels weighted to
  thigh/shin + `uWind` sway in shader, **no cloth sim**. Prototype coat
  is one shell weighted Hips/Spine1/Spine2 — final splits skirt panels
  per leg or it will stretch across strides (bend gate will catch it).
- **Waistcoat + watch chain:** waistcoat = torso lathe zone (vertex
  colour/atlas), shirt V at chest, chain = sagging tube (5–6 radial
  segs, catenary — a straight chain reads as a stick) + ellipsoid fob,
  amber glint via emissive channel, never a second material.
- **Harbour shield:** final = curved bevelled panel ~0.42 × 0.62 m,
  bent around Y (radius ~0.55 m), rolled rim (tube along outline),
  hi-vis orange **only** as thin edge stripe (bible ruling). Prototype
  oval ellipsoid (0.41 × 0.61 m) is size/silhouette placeholder only.
  Socketed to left forearm/hand; merged into weapon mesh for draw calls.
- **Baton:** tapered lathe 0.42 m, ball pommel, grip at `socket_R_hand`.
- Palette: charcoal/navy suit, amber chain; shoulders widest of the four
  classes (0.52 m in coat) — silhouette named by cap/coat/shield alone.

### 4.2 Street Medic (1.66 m)
Hi-vis vest shell 0.012 m proud of torso lathe, **muted** stripe +
reflective bands painted following the curve (never flat boxes); hip
medic bag = rounded box + flap + capsule handle, cross-body strap tube;
head torch = 12-seg short cylinder + lens ellipsoid + headband;
defib paddles = bevelled extrusions, capsule grips, sagging cable tube.
Dark green/black, green-freed accent. Cue: bright vest block, bag bump.

### 4.3 Scrapper (1.76 m)
Tee shell + short sleeve lathes with cuff rings (cuff ring stops a sleeve
looking like a cut pipe), bare forearm flesh capsules slightly thick,
jeans leg lathes + ankle cuffs, trainers = rounded shoe + toe ellipsoid
+ sole, taped-fist mittens +10% with red tape bands (red rationed — this
is its spend). Cricket bat = lathe handle→shoulder→blade, blade flattened
in Z, never a box plank; diagonal silhouette preserved.

### 4.4 Boffin (1.71 m)
Goggles on forehead at jaunty angle: 2 torus frames + lens ellipsoids +
strap tube; coil backpack = rounded-box shell + stacked torus windings
(6–8 turns, cyan emissive via atlas channel — cyan is gadget energy
only) + capsule canisters; tool belt band + bevelled pouches; Arc Rivet
Gun = capsule body + lathe barrel + cell ellipsoid. Brown leather/brass/
teal glass. Cue: backpack hump, goggle band.

NPC/enemy overlays reuse the same method (Dot bun/scarf/oar, officials'
bevelled binder/form-shield in placeless grey, shambler hunch + longer
forearms + pallor painted, mayor belly + chain of office, Prime Mandator
the most polished coat in the game). One prop + palette + profile each;
no new rigs. Full table: `CHARACTER_MODELS.md` §6.

## 5. Rig & bone naming (Mixamo-compatible, locked)

Skeleton = Mixamo auto-rig of our body (Route A/B both). **Bone names
never renamed.** In glTF/Three.js the colon is stripped
(`mixamorig:Hips` → `mixamorigHips`); the prototype already uses the
stripped form so code written against it survives the real rig.

Core 22 deform bones (prototype implements exactly these, bind positions
in the generator): `mixamorigHips, Spine, Spine1, Spine2, Neck, Head`;
per side `Shoulder, Arm, ForeArm, Hand`; per side `UpLeg, Leg, Foot,
ToeBase` (all prefixed `mixamorigLeft/Right`). Final rig may add ≤7 kit
bones (coat skirt ×4–6 Breakwater/Dot/mayor, backpack sway ×1 Boffin) →
target ~30, **hard cap 60**. Prune all finger bones (mitten hands),
`HeadTop_End`, non-deform helpers; strip their animation channels.

Weights: max 4 influences/vertex (glTF `JOINTS_0`), aim 2 (prototype
achieves 2), coat/kit aim 2, rigid kit (cap/goggles/bag) 1.0 to its bone,
joint vertices blend 50/50 over ≥2 loops. Blender: `Weights → Limit
Total (4)` then `Normalize All` before export.

Sockets (nodes, not deform bones — prototype includes all four):
`socket_R_hand` (weapon grip, weapon modelled grip-forward +Z),
`socket_L_hand` (shield/paddle), `socket_back` (bat rest/bag),
`socket_head` (torch/goggle anchor). Record per-weapon offset/rotation
in the asset log; tune once in test scene.

Deformation test poses before any export is called done: arms overhead
(cast), deep lunge (charge), kneel (Patch Up), two-hand push (defib),
bat swing extremes. Fail = gap, knife-edge pinch, candy-wrapper wrist
twist, kit clipping flesh. Fix weights/loops, not the clip.

## 6. Export pipeline → Three.js glTF, single-file embedding

**Blender export checklist (final assets):** apply transforms (scale
1,1,1, metres); select armature + meshes only; deformation bones only;
apply mirror/subdiv manually, keep Armature modifier live; limit weights
4 + normalize; `Include All Bone Influences` OFF; animations as named
actions; no cameras/lights; export glTF binary `.glb`. Verify in a
Three.js test scene: height, facing (+Z, not walking backwards), sockets,
clip names, tri/bone/call counts **printed from the engine**.

**Single-file embedding (current build shape):** the game is one HTML
file, so characters embed as base64. Two proven shapes:
```js
// Option 1 (prototype-proven): .gltf JSON with data-URI buffer, embedded
// as a JS string, parsed without network:
const gltf = await new GLTFLoader().parseAsync(JSON.parse(BREAKWATER_GLTF), '');
// Option 2 (final): .glb bytes base64 -> ArrayBuffer -> parseAsync(buf,'')
const buf = Uint8Array.from(atob(BREAKWATER_GLB_B64), c => c.charCodeAt(0)).buffer;
```
Size maths, measured: prototype Breakwater `.gltf` = 602 KB on disk
(base64 buffer inside; raw attribute+index data ≈391 KB, blockout
animation ≈55 KB raw — share one animation library in the final
build, do not duplicate clips per character file). Four full
class bodies embedded naively ≈2.1 MB before animation (≤2 MB) — too
much to be casual. In preference order: (1) **share one body geometry +
skeleton, embed kit-only meshes per class** (kit ≈3k of the 9k tris);
(2) meshopt compression (`EXT_meshopt_compression`) + quantized
attributes — check decoder size against saving before adopting, a
decoder that costs more than it saves is a fail; Draco similarly
(wasm decoder in a single file is heavy — meshopt first); (3) trim
attribute precision (normals/colours to normalized bytes) in the
generator/exporter. Proposed character payload gate: **≤3 MB total
embedded (bodies+kits+clips)**, lazy-parse on class select/first spawn,
never block first paint. Atlas: one 1024² character atlas (hero+kits),
NPCs share 512², 8px gutters, mipmaps, anisotropy ≤4; AO+curvature
baked into diffuse; **no character normal map** until the bible's
8-bind ledger is amended (ATLAS_A 3 + ATLAS_B 3 + character 1 + VFX 1).

Runtime: `SkinnedMesh` + `AnimationMixer`, cross-fades 0.15–0.25 s,
`SkeletonUtils.clone` for repeated enemies, shared geometry/material/
atlas, per-instance tint jitter ±6% hue, off-screen animators paused,
distant half-rate, blob shadows (characters never cast into the frozen
shadow map), fresnel rim in-shader. Liberation desaturation ×0.45 grey
→ 1.0 freed applies to characters; telegraph/VFX colours exempt.

## 7. Budgets (bible §2/§9, allocated — worst frame governs)

| Character | Tris | Bones | Draw calls | Texture | Prototype proof |
|---|---|---|---|---|---|
| Hero any class incl. kit+weapon | 8–12k, **aim 9k** | ≤60, target ~30 | 2 (body+kit, weapon) | shared 1024² atlas | Breakwater 8,936 ✓ |
| Named NPC / elite / boss | 4–6k | same skeleton | 1–2 | shared atlas | NPC 4,900 ✓ |
| Shambler/official/heckler | 4–6k (2–3k in 14-alive waves) | same | 1 | shared | segment-scale 0.72 route |
| Crowd / Compliant queue | 2–3k | same/none static | 1 | shared | crowd segment column |
| Co-op partner | = hero | same | 2 | palette swap | — |

Hero 9k allocation: body masses 2,600 / head 700 / hands 300 / boots
300 / coat-vest-tee shell 1,400 / cap-hair-goggles 400 / kit 1,600 /
weapon 500 / joint-loop+bevel spare 1,200. Cut order if over: hidden
body under clothes → kit micro-detail → head segments (never below hero
column) → coat skirt segments. Never cut: cap brim curve, coat flare,
joint loops, silhouette-kit bevels. Scene contract: ≤60 draw calls,
≤150k visible tris, 10 alive typical / 14 hard (crowd LOD mandatory
beyond 10), character binds = 1 of 8, animation ≤2 MB, character GPU
≤8 MB. LOD1 ~50% beyond ~25 m, LOD2 crowd/static; same skeleton+atlas
across LODs (geometry swap only), hysteresis on swap distance. Far LOD
never reverts to boxes.

## 8. Phone gates (no character ships on a claim)

Capture 740×360 primary, 915×412 second, Neil's phone where possible;
Headless QA pass is sufficient test evidence. All must pass:
1. **Silhouette:** each class named by black shape alone in grey street
   (cap/coat/shield, vest/bag, bat/bare arms, backpack/goggles).
   Rounded must not mean blobby.
2. **Close-up (~2× gameplay, three-quarter, raking light):** no facet
   banding on head/arms/coat, no un-bevelled edge catching a hard white
   line, no seam step at neck/shoulder/wrist, cap brim curved not disc.
   This is Neil's "rounded features" test.
3. **Bend:** §5 extreme poses from real clips — no gap/pinch/clip.
4. **Turntable/profile:** elliptical torso, head/jaw in profile, coat
   flare continuous. Side view is where blocky hides. (Prototype preview
   PNG is the pre-check; final gate is on-device.)
5. **Scale:** hero beside 1.981 m door (handle at hip, head above cap),
   hatchback roof at chin, postbox/K6 per WORLD_SCALE §12.
6. **Crowd/worst frame:** 10–14 alive inside ledger, 30 fps floor at
   minute-10 thermal on reference-phone-class (Mali-G57), queue still reads as
   rounded people with ≥5 visibly different heights.
7. **Grey/freed pair + motion:** same camera lib 0/1; walk/run/attack
   clips — coat sway without leg clipping, hands stay on weapons, feet
   roll on toe not slap as slabs.
8. **Honesty:** label stays "mocap-animated, cinematic grade, high-end
   mobile" until Neil's phone screenshots earn more. Fail-fix order:
   normals → segments → joint cover/loops → taper/profile → bevels →
   AO/texture → palette/rim. Never fix with a bind, call, light or pass.

## 9. What still needs Neil — the Mixamo session, plain English

**Why:** Mixamo gives us professional motion-capture animation (walk,
run, fight, shamble) free, but it needs a free Adobe account, and that
account has to be Neil's own — nobody should ever ask for or type his
password for him. Everything is prepped so this is one short sitting,
~20–30 minutes, on a computer if possible (phone browser works but is
fiddly for marker placement). No card, no payment, ever — if anything
asks for money, stop and tell Monty.

**Before:** Monty hands Neil `body_upload_Tpose.obj` (already made, §1)
and this clip list. Neil needs: an email address he controls, 20–30
minutes, the OBJ file on the device he's using.

**Steps:**
1. Go to **mixamo.com**, click **Sign Up** (or Log In if he already has
   an Adobe ID). Create the free account with his own email/password,
   typed by him, on Adobe's page only. Verify email if asked.
2. Click **Upload Character** (top right). Choose `body_upload_Tpose.obj`.
   Wait for it to load. **Check the preview:** figure standing upright,
   arms straight out sideways (T-pose), facing him, roughly human-sized.
   If it's lying down, giant, or microscopic, stop and tell Monty —
   don't try to fix scale by guessing.
3. Mixamo asks him to place markers: drag the dots onto **chin, both
   wrists, both elbows, both knees, groin** (it shows a diagram).
   Then Next — it auto-rigs (a minute or two). Preview should bend
   naturally; fingers/toes don't matter, we prune them.
4. Download the rigged character once: **Download → FBX Binary (.fbx),
   T-pose, With Skin**. That file is the master rig — send it to Monty
   (however he normally sends files) and keep a copy.
5. Then download the clips below. For each: search the name, click it,
   tick **In Place** where offered, **Download → FBX Binary, Without
   Skin, 30 FPS**. Save into one folder, don't rename inside Mixamo —
   Monty renames on import and logs every clip. If a name doesn't exist
   exactly, pick the closest-looking one and note what he picked;
   movement quality matters more than the exact title.
6. Send Monty the folder. Done — he never needs to do this again unless
   we want extra clips later.

**Clip shopping list** (search terms; verify exact titles in session,
record actuals in asset log). Hero ~22: Idle; Walking; Running; Strafe
(left/right or one + mirror); Melee / Hook Punch; Punching combo;
Shoulder charge / Tackle; Aiming / Firing rifle-or-pistol (Boffin);
Casting / Spell cast (deploy); Kneeling / Healing (Patch Up); Pushing
(defib two-hand); Dodging / Roll; Hit reaction; Death / Falling;
Taunt / Pointing; Queue shuffle = Slow walk. Enemy/NPC ~10: Zombie
walk; Zombie attack; Talking; Pointing; Spell cast (Canceller, rooted
raised-arm); Clipboard / Holding idle (official); Waving; Bell ring /
Pulling rope (Dot); Sitting idle (queue/seated); Cheering (liberation).
Rules Monty applies after: root translation stripped, melee trimmed to
0.32–0.38 s, silence cast 0.9 s rooted telegraph, cross-fades
0.15–0.25 s, total ≤2 MB, raw FBX never redistributed (ship inside the
finished game only — Mixamo licence), FAQ re-checked before any paid
release.

## 10. If Neil says no to Adobe (fallback, still £0)

MPFB game-engine rig (Route A) + Quaternius Universal Animation Library
(CC0, verify per pack page + log) retargeted in Blender, or procedural
animation on the §5 skeleton. Quality step down from mocap, zero
accounts. Decision is Neil's; nothing in v24 blocks on it because
proportions/skeleton/sockets are identical either way.

## 11. Licence log (start it now, one line per asset)

Template per file: `name | source | licence | date | tris | bones |
notes (slider values / clip title as downloaded)`. Entries so far:
prototype assets §1 = original geometry, project-owned, 2026-12-30.
MPFB core = CC0 (add-on GPL, tool only); Mixamo = royalty-free incl.
paid games, no raw redistribution, no AI training, no credit required;
Quaternius/KayKit = CC0 per pack, verify each. Re-check Mixamo FAQ +
pack pages before any paid release. References are style only —
original St Leonards hero, no likeness.

## 12. v24 sequence (each step gated, sequential per Neil's method)

1. **Now, no account:** implementer loads prototype glTF in test scene;
   prints tri/bone/call counts; socket + embedding proof (§6); plays the
   18 blockout clips (`V24_MOTION_ANIMATION_PREP.md`) at matched speeds;
   silhouette screenshot vs refs. Gate: §8.1/8.4 pre-check + motion gates.
2. **Breakwater kit finalisation** on prototype body (§4.1): curved
   shield panel, coat skirt split per leg, UV atlas + AO bake, vertex
   zones. Gate: close-up + bend (§8.2/8.3) with procedural poses.
3. **Blender+MPFB install** (Route A, deliberate step) → body generate →
   turntable gate vs prototype/refs → decimate ~6k. Or Route B skip.
4. **Neil Mixamo session** (§9) whenever he's ready — upload OBJ (or
   MPFB body if step 3 done first), rig + clip list, one sitting.
5. **Retarget/transfer** clips to final body, prune bones, trim timings,
   animation library ≤2 MB. Gate: motion (§8.7).
6. **Classes 2–4 kits** (§4.2–4.4) on same body/rig/atlas. Gate: all
   four named by silhouette at 740×360.
7. **NPC/enemy overlays** Dot first (prologue close-up), shambler,
   official/Canceller, queue crowd LOD. Gate: 10–14 alive worst frame.
8. **Phone perf/thermal QA**, grey/freed pair, honest label.

**Bottom line:** rounded body prepped, measured and on disk; Breakwater
cap/coat specced to the centimetre; Mixamo-compatible rig named and
weighted and moving (18 timed clips); glTF single-file route proven at
602 KB for the hero; budgets
and phone gates unchanged from the bible. The only thing money can't
buy and Monty can't do for him is Neil's own free Adobe login — twenty
minutes, once, with every click written down above.
