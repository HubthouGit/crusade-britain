# Crusade Britain — v21 Asset / Licence Log

Prepared 2026-12-30 for Neil (boss, final word). £0 spend hard rule.
Companions: `ASSET_PIPELINE.md`, `GRAPHICS_SWARM_TEXTURES.md`,
`GRAPHICS_SWARM_CHARACTERS.md`, `V18_ASSET_LOG.md` (same folder).
**Nothing here authorises publishing/hosting, spending, or downloading
large assets** — those need Neil's explicit go-ahead. No game files were
edited to produce this log, and no assets were downloaded for it.

**Not legal advice.** Licence positions below are as recorded in the
companion docs (checked against each source's own pages 2026-12-30).
Terms change: re-read the licence on the exact asset page at download
time and at release time, and keep a dated copy (see §3).

**Status in one line:** v21's art route is the **procedural atlas**
(own work, licence-clean, §2). CC0 photoscanned textures (§3) and
Mixamo mocap (§4) are **swap-in ready but not yet downloaded** — nothing
in §§3–4 is in a build until it is downloaded, logged, and approved.

---

## 1. Confirm before any release (carried from v18 log)

Do not ship with placeholders. The build owner must confirm:

- [ ] Exact Three.js version in v21 (`[r___ / 0.___.0]`) and how it is
      loaded (vendored or CDN). Pin the version actually built/tested
      on, never "latest". MIT notice must travel with the build
      (full text + credits block: `V18_ASSET_LOG.md` §§3, 8).
- [ ] Whether any OpenStreetMap-derived street layout is actually in
      v21. If yes: attribution "© OpenStreetMap contributors" + ODbL
      link, visible on credits and map/loading screen
      (`V18_ASSET_LOG.md` §7). If the street is hand-invented, do not
      claim OSM. Never Google tiles/imagery/tracing.
- [ ] No unlogged external assets: fonts, audio/music, icons,
      generated art from `art/`, reference imagery used as textures.
- [ ] Neil's approval to publish/host and any charging model
      (separate decision, not given here).

## 2. Procedural atlas — licence status: OWN WORK, licence-clean

The v21 texture route per `GRAPHICS_SWARM_TEXTURES.md`: two atlases
generated on a 2D canvas at load — **ATLAS_A (architecture)** and
**ATLAS_B (ground)**, 2048² max on High / 1024² on Low, three maps
each (albedo sRGB, normal linear OpenGL Y+, ORM packed
R=AO/G=roughness/B=metalness). Cells cover brick, painted brick,
render, roof, stone, concrete, doors, windows, hedge, wood, metal,
shopfront, asphalt, paving, kerb, shingle, grass, decals, puddle mask.

| Asset | Source | Author | Licence | Credit required? | Notes |
|---|---|---|---|---|---|
| Procedural atlas textures (ATLAS_A/B: albedo, normal, ORM) | Generated in-code at runtime (Canvas 2D, seeded RNG) — no download | Crusade Britain team | **Own work — no third-party licence** | No | Paid-release-safe as own work, provided the conditions below hold |
| Procedural geometry, materials, lighting, shaders, game code | Written for this project | Crusade Britain team | Own work | No | Storyline canon untouched |
| Three.js engine `[pin version, §1]` | https://threejs.org/license/ | three.js authors | MIT | **Yes — keep copyright + permission notice** | Notice in shipped code + credits (`V18_ASSET_LOG.md` §3) |
| Street layout facts (only if OSM-derived — confirm §1) | OpenStreetMap | OpenStreetMap contributors | ODbL | **Yes — attribution + ODbL link** | Layout facts hand-built; no OSM tiles, no Google data |

Conditions that keep the procedural atlas own-work (all must hold):

- **Generated, not copied.** Every cell drawn from code (brick courses
  with per-brick jitter, fbm render noise, roof tile rows, asphalt
  speckle/cracks, paving slab grid, hedge leaf blobs; normals derived
  from height via Sobel). Neil's house-shape references, Sims-style
  images, Street View and reference videos are shape/mood/style
  reference only — never traced, sampled, or used as textures.
- **Seeded and deterministic** so builds look identical every load.
- No downloaded font, icon, decal image, or `art/` generated image is
  baked into a cell. Hand-drawn decals (road markings, drain covers)
  are own work; scanned decals come only via the §3 CC0 route, logged.
- Honest ceiling (from the textures doc): procedural reads
  clean/stylised at iso distance; CC0 scans win on close detail.
  The atlas is both the shipping fallback and the permanent fallback
  if any CC0 download/licence check fails — swap cells for scans
  behind identical UVs, zero code change.

## 3. CC0 swap-in list + log discipline

Not downloaded yet. When Neil approves the swap, these are the named
picks from `GRAPHICS_SWARM_TEXTURES.md` — **verify CC0 on the exact
asset page at download**; if anything is no longer CC0, stop and flag
to Neil rather than downloading anyway.

### 3.1 Named picks (pick ONE of each for Zone 1)

**Poly Haven** (CC0, no credit required; CC0 covers assets, not the
site's logos/thumbnails/example renders/text — don't ship those):

- Brick: `red_brick_03`, `brick_wall_001`, `brick_wall_003`, `painted_brick`
- Stucco/render: `beige_wall_001`, `plaster_grey_04`,
  `painted_plaster_wall`, `plastered_wall_02`
- Roof: `clay_roof_tiles_02`, `grey_roof_tiles_02`, `roof_09`
- Asphalt: `asphalt_02`, `asphalt_03`, `asphalt_04`
- Paving/kerb: `concrete_pavement`, `granite_tile_03`,
  `herringbone_pavement`, `brick_pavement_02`
- Stone (Edinburgh/later places): `sandstone_blocks_05`, `concrete_wall_008`

**ambientCG** (CC0 1.0, raw files may ship in game, previews CC0 too):

- Brick: `Bricks059`, `Bricks060`, `Bricks097`, `PaintedBricks004`
- Roof: `RoofingTiles013A`, `RoofingTiles006`
- Asphalt/road: `Asphalt010`, `Asphalt031`, `Road007`, `Road012A`
- Paving: `PavingStones055`, `PavingStones070`, `PavingStones150`
- Plaster/concrete: `Plaster001`, `Concrete034`, `PaintedPlaster011`

Backups, also CC0 (`ASSET_PIPELINE.md` §2): **cgbookcase** (no
separate licence page — screenshot the statement on the textures page
at download), **3DTextures.me** (stay on free 1K tier to keep £0;
higher res is supporter-only).

Second variants are tint/roughness variation in shader (per-house
instance colour), never extra bound textures. Place-authenticity swaps
(Edinburgh sandstone, Welsh slate, Rye cobble) replace atlas cells per
zone inside the same budget (≤8 bound textures, ≤64MB GPU, file add
≤~2–3MB; 2K source JPG max, never ship 4K to phone; KTX2 Basis —
ETC1S albedo, UASTC normal/ORM — or WebP fallback at 1024²).

### 3.2 Log discipline (required, no exceptions)

Every asset gets one row **before** it enters a build — ideally every
asset, mandatorily every non-CC0 one. Format per `ASSET_PIPELINE.md` §7:

`name | source URL | author | licence | date downloaded | credit required? | changes made`

- Record exact asset name/URL, author if shown, licence, download
  date, credit position, and changes (resized, channel-packed into
  ORM, tinted, cell position in ATLAS_A/B).
- **Dated screenshot/copy of the licence page** for every non-CC0 or
  statement-only source: Mixamo, Sketchfab, Quaternius QAL,
  cgbookcase. Keep each pack's licence file beside its models in the
  workspace (not shipped in game).
- Default to CC0. Anything else needs its licence recorded here first
  and Neil's approval.
- Courtesy credit even though CC0 doesn't require it (goodwill +
  provenance), **only for sources actually used in that build**:
  "Some textures/models: Poly Haven (polyhaven.com) and ambientCG
  (ambientcg.com), licensed CC0."
- Gate: screenshot the same street procedural vs CC0; Neil's phone
  verdict decides. No "AAA" label unless screenshots earn it.

## 4. Mixamo — clip list ready, Neil's Adobe ID step pending

Not in v21 yet. This is the agreed £0 route to real human walk/fight
motion (`GRAPHICS_SWARM_CHARACTERS.md`): one hero body + class overlay
kits (Breakwater suit/flat cap/long coat, Street Medic modern healer,
Scrapper jeans/t-shirt, Boffin goggles/gadget gear), one rig, one
animation set; NPCs/enemies reuse the rig with different clips/overlays.

### 4.1 The step that needs Neil

**Neil creates/uses his own free Adobe ID himself** — Mixamo is free
with an Adobe ID, no Creative Cloud subscription. Nobody creates an
account for him, and he never shares his password/credentials with the
team. With the clip list below prepared, the download is one short
session (~30 min per the characters doc build order). Until Neil does
this step, no Mixamo asset enters any build.

### 4.2 Terms (re-check Adobe's FAQ at download and before paid release)

Royalty-free for personal, commercial and non-profit projects
including video games; no credit required. Hard limits:

- **Never redistribute raw character/animation files** — no asset
  packs, templates, stock sites, or loose raw FBX/DAE in a public repo
  or download folder. Ship baked/embedded inside the finished game
  only (glTF/.glb, clips merged onto shared skeletons) — a browser
  game's assets are extractable, so this matters.
- **No AI/ML training** use. Bipedal humanoids only. Not for
  Enterprise/Federated IDs.
- Log every character/clip in §3.2 format + dated copy of Adobe's
  Mixamo FAQ/terms. Courtesy credit when shipped: "Character
  animation: Mixamo (Adobe), used under its royalty-free terms."
- Blender re-dressing/overlay work is creator's property,
  commercial-safe (Blender is GPL software; artwork is the creator's).
  Overlay geometry (cap, goggles, vest, bag, backpack, shield, bat,
  paddles, rivet gun) is original, modelled by the team — Neil's
  reference pictures are style only, no likeness.
- Backup if Mixamo is blocked: Quaternius Universal Animation Library
  (CC0 kits) + procedural gestures — quality drops, schedule holds.

### 4.3 Download settings

Body: one Mixamo character, clean Style-2 proportions, FBX **with
skin**; keep Mixamo skeleton bone names exactly (never rename — every
clip then retargets with zero manual work). Clips: FBX **without
skin**, 30fps, in-place where applicable; strip root translation in
Blender (game code moves the character), trim to gameplay timings
(melee 0.32–0.38s, silence cast 0.9s telegraph), export .glb.
Whole animation set target ≤2MB compressed.

### 4.4 Mixamo-ready clip list (exact search terms)

Hero — all classes share; weapon variants via upper-body layering:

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
  silence telegraph (arms raised, rooted), "Writing" clipboard idle.
- Dot/helpers: idle, walk, wave, bell-ring, shopkeeper lean.
- Mayor/boss: "Standing Arguing", taunt, phase-2 enrage.

Total ~22 hero clips + ~10 enemy/NPC. Budgets (characters doc §4):
hero 8–12k tris incl. overlay+weapon, shambler/NPC 4–6k, ≤60 bones,
1 material hero on one 1024² atlas, character GPU memory ≤8MB.
Honesty gate: classes must read by silhouette alone at 740×360;
label "mocap-animated, cinematic grade, high-end mobile", not AAA,
until Neil's phone verdict earns more.

## 5. Prototype-only — must not ship in a paid/public release

Until verified, replaced, or explicitly approved by Neil with licence
recorded in §3.2 format:

- **Existing generated art in `art/`** — licence unverified
  (`ASSET_PIPELINE.md` §§3, 8). Prototype-only.
- **AI-generated assets** without clear commercial terms.
- **Reference imagery as textures**: Google Maps/Street View tiles or
  imagery (look-only reference), Neil's Sims-style/house-shape
  reference images, reference videos/screenshots. Shape/style spec
  only, never traced or sampled.
- **Sketchfab** anything except hand-checked CC0 (verify per model)
  or CC BY (credit title + author + licence link + changes). Avoid
  CC BY-NC* (no commercial), CC BY-ND (optimising = modification),
  CC BY-SA, Editorial, Standard/Free Standard (stand-alone file
  redistribution banned — risky for an extractable web game), NoAI.
- **Marketplace freebies**: Fab/Unity Asset Store/Unreal, TurboSquid/
  CGTrader "free" (editorial traps, EULAs, terms change).
- **Quaternius QAL kits** are safe-with-conditions, not prototype-only:
  commercial game use fine, no credit, but never redistribute/resell
  the assets themselves, even modified; check the licence line per
  kit and prefer CC0 kits to keep the repo clean. Kenney (CC0, logo
  reserved) and Quaternius CC0 kits are licence-safe but stylised —
  grey-box/placeholder/fallback value only, not the realism route.
- **Raw Mixamo files** in any public place (see §4.2) — the motion
  ships inside the finished game or not at all.
- Poly Haven site logos, thumbnails, example renders and text
  (CC0 covers the assets only); Kenney logo (reserved).

Paid-release-safe summary (`ASSET_PIPELINE.md` §8): procedural atlas
and all own work; Poly Haven / ambientCG / cgbookcase / 3DTextures.me
CC0; Kenney CC0; Quaternius CC0 kits; Mixamo inside the finished game
(re-check terms at release); OSM layout with attribution; Blender
output; Three.js/Godot (MIT) / Babylon.js (Apache-2.0) with notices.

## 6. Pre-release licence checklist (v21)

- [ ] §1 placeholders filled: Three.js version + load method, OSM
      yes/no, no unlogged fonts/audio/art.
- [ ] MIT notice in shipped code and credits; full MIT text reachable
      from the credits screen itself.
- [ ] OSM attribution present and visible if OSM layout used.
- [ ] Every non-procedural asset has a §3.2 log row + dated licence
      copy; courtesy credits only for sources actually shipped.
- [ ] No prototype-only material (§5) in the release build; no raw
      Mixamo files anywhere public.
- [ ] £0 confirmed: nothing bought, no paid tiers/subscriptions
      (3DTextures.me free 1K only; Mixamo free Adobe ID only).
- [ ] Neil has approved publishing/hosting and any charging model.

## 7. Sources

- `ASSET_PIPELINE.md` — source/licence survey, shopping list, §7 log
  format, §8 prototype-only summary (checked 2026-12-30).
- `GRAPHICS_SWARM_TEXTURES.md` — atlas plan, named CC0 picks,
  procedural fallback spec, budgets.
- `GRAPHICS_SWARM_CHARACTERS.md` — one-body+overlays decision, Mixamo
  pipeline, clip list, budgets, honesty gate.
- `V18_ASSET_LOG.md` — Three.js MIT notice text, OSM attribution
  wording/placement, credits block, v18 confirm-before-release list.
