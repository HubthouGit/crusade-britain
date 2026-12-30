# Crusade Britain — Free Asset Pipeline

Prepared 2026-12-30 for Neil (boss, final word), Nox lead. £0 spend hard rule.
Graphics lead is building an engine proof for maximum realistic graphics in a
phone browser; this document supports that work. Nothing here authorises
publishing/hosting or spending. Storyline canon untouched.

**Not legal advice.** Licences below were checked against each source's own
pages (via web search, 2026-12-30). Terms change: re-read the licence on the
exact asset page at download time and keep a dated copy (see §7).

## 1. The short answer — top picks

| Need | Source | Licence | Paid release? |
|---|---|---|---|
| Photoreal PBR textures (brick, roof tile, asphalt, paving, render) + HDRIs + scanned props | **Poly Haven** | CC0 | ✅ Yes, no credit needed |
| Biggest PBR material library (brick/paving/concrete depth) | **ambientCG** | CC0 1.0 | ✅ Yes, raw files may ship in game |
| Extra CC0 PBR sets (brick, roof, manhole decals) | **cgbookcase**, **3DTextures.me** | CC0 | ✅ Yes |
| Human walk/attack/shamble animation (mocap) + auto-rig | **Mixamo** (Adobe) | Royalty-free, free Adobe ID | ✅ Yes in finished game; ❌ no raw-file redistribution, no AI training |
| Street layout / real St Leonards geography | **OpenStreetMap** data | ODbL | ✅ Yes with attribution "© OpenStreetMap contributors"; ❌ not Google tiles/imagery |
| Modelling, baking, pre-rendered sprites | **Blender** | GPL (software); artwork is creator's sole property | ✅ Yes |
| Engine | **Three.js / Godot** (MIT), **Babylon.js** (Apache-2.0) | MIT / Apache-2.0 | ✅ Yes, keep licence notices |
| Stylised fallback props/characters (not realism) | **Kenney**, **Quaternius** | CC0 (Quaternius: check per kit, some QAL) | ✅ Yes; QAL = no reselling assets themselves |
| Specific one-off models (postbox, bus stop…) | **Sketchfab** CC0/CC BY only, per model | Varies per model | ⚠️ Only CC0/CC BY, hand-checked, credit for CC BY |

**Rule of thumb for the team:** default to CC0. Anything else needs its
licence recorded in the asset log (§7) before it enters a build.

## 2. Textures & HDRIs (the realism backbone)

Realistic British street = correct geometry (Neil's house-shape references:
red-brick terraces/semis, pitched tiled roofs, chimneys, bay windows, gabled
porches, hedges, low brick walls, driveways, wheelie bins, lamps) **plus**
photoscanned PBR surfaces. Free CC0 libraries cover the surfaces well:

- **Poly Haven** — all HDRIs, textures and 3D models CC0: "You can use our
  assets for any purpose, including commercial work… You do not need to give
  credit… You can redistribute them… even in a product you sell."
  (polyhaven.com/license). Caveat: CC0 covers the assets, not the site's
  logos, thumbnails, example renders or text — don't ship those. Free API,
  no key. Best for: brick, roof tiles, asphalt, paving slabs, plaster/render,
  HDRI skies for lighting/reflections, scanned props.
- **ambientCG** — "All ambientCG assets are provided under the Creative
  Commons CC0 1.0 Universal License… You can include the raw files in your
  project, for example a video game." (docs.ambientcg.com/license). Preview
  renders are CC0 too. Deepest library for hardscape (brick, paving,
  concrete). Best for: bulk street surfaces, decals (drains, manholes),
  ground variation.
- **cgbookcase** — CC0 PBR textures (photogrammetry/procedural), incl. brick
  and manhole-cover decals. No separate licence page; statement is on the
  textures page — screenshot it at download.
- **3DTextures.me** — CC0 seamless PBR, strong stone/ground/roof categories;
  free tier resolution lower (1K), higher res is supporter-only — stay £0,
  use 1K and upscale/tile cleverly, or prefer Poly Haven/ambientCG for hero
  surfaces.

**Phone budgets (graphics lead to confirm in proof):** 1K maps for most
surfaces, 2K only for hero facades/ground near camera; share one brick set
across all terraces with tint/roughness variation per house; pack
roughness/metalness/AO into channels; KTX2/Basis compression if engine
supports it, else WebP/JPG. Wet look comes from roughness maps + env
reflections, not bigger textures.

## 3. Models & props

- **Poly Haven models** (CC0): scanned props, street furniture candidates,
  plants. Game-ready enough after decimation/LOD in Blender.
- **Kenney** (CC0, logo reserved — don't use it): stylised low-poly kits
  (city, furniture, vehicles). Not realistic, but perfect grey-box/placeholder
  and fallback if a prop is missing. Commercial use explicitly fine.
- **Quaternius**: most kits CC0; newest kits use QAL (Quaternius Asset
  License) — commercial use in a game fine, no credit, but **may not
  redistribute/resell the assets themselves**, even modified. Check the
  licence line on each kit page; prefer CC0 kits (Downtown City, Modular
  Streets, Zombie Apocalypse, Universal Animation Library) to keep the repo
  clean. Stylised, so reference/placeholder value mainly.
- **Sketchfab**: per-model licences only. Safe: **CC0** (nothing required)
  and **CC BY** (credit title + author + licence link + note changes, in
  credits screen). Avoid: CC BY-NC* (no commercial), CC BY-ND (optimising
  mesh = modification), CC BY-SA (share-alike on the asset), Editorial,
  Standard/Free Standard (stand-alone file redistribution banned — risky for
  a web game where assets are extractable), and anything tagged **NoAI**.
  Downloads need a free account. Use only for gap items (e.g. a proper UK
  postbox/bus stop) picked by hand, licence screenshotted.
- **Avoid for paid-release safety:** Fab/Unity Asset Store/Unreal freebies
  (marketplace EULAs, stand-alone redistribution bans, terms change),
  TurboSquid/CGTrader "free" (editorial traps), Google Maps/Street View
  imagery, Neil's Sims-style reference images as textures (shape reference
  only), and the existing generated art in `art/` until its licence is
  verified (prototype-only for now).

## 4. Characters & animation

- **Mixamo** (Adobe): free with Adobe ID, no subscription. Characters and
  animations "royalty free for personal, commercial, and non-profit
  projects including… Create video games"; no credit required. Limits:
  **do not redistribute raw character/animation files** (no asset packs,
  templates, stock sites, free raw distribution) — ship them inside the
  finished game only; **no AI/ML training** use; bipedal humanoids only;
  not for Enterprise/Federated IDs. Re-check Adobe's FAQ before any paid
  release and keep a dated copy. This is the route to real human walk/fight
  motion Neil asked for: walk, run, shamble, lunge, slash, cast, hit, death.
- One hero body + cape/weapon/colour overlays per class (per team brief) to
  avoid 8 hero variants; shambler/heckler share rigs with different clips.
- **Quaternius Universal Animation Library / characters** (CC0 kits) as
  backup animation source if Mixamo access is a problem.

## 5. Blender pre-render route (Diablo method) vs real-time 3D

Both are licence-clean and £0; graphics lead picks per proof results.

- **Blender** is GPL software, but "What you create with Blender is your sole
  property… Blender can be used commercially by… game artists to work on
  commercial games." (blender.org/about/license). Renders, .blend files and
  exported models are ours to sell. (Published bpy scripts would be GPL —
  keep build scripts internal or licence them GPL deliberately.)
- **Pre-rendered sprites:** model terraces/hero in Blender with CC0 PBR,
  Mixamo mocap, render 8-direction walk/attack/idle at fixed iso angle,
  normal/depth passes for dynamic lamp lighting in WebGL. Ceiling: very
  high detail per frame, cheap on phone GPU; cost: atlas size (~1.5–3MB per
  character), fixed camera.
- **Real-time 3D (Three.js/Babylon/Godot):** same CC0 assets as glTF,
  PBR + dynamic shadows/fog/post. Ceiling: true 3D camera freedom; cost:
  phone GPU/thermal limits, more optimisation work.
- Assets are shared between routes — modelling/texturing work is never wasted.

## 6. Street layout data

- **OpenStreetMap**: geodata under ODbL — free for any purpose including
  commercial, no fees; must attribute "© OpenStreetMap contributors" and
  make clear data is under ODbL (credits screen + link). Derived databases
  carry share-alike obligations — using layout facts to hand-build a street
  and crediting OSM is the clean route; if we ship a derived dataset, get
  advice first. OSM's own map tiles are **not** free for heavy/commercial
  tile serving — we don't need tiles, only layout.
- **Google Maps**: reference for Neil/team to look at only. Do not copy
  tiles, imagery, or trace data into the game.

## 7. Asset log — required discipline

Every non-CC0 asset, and ideally every asset, gets one line in a log kept
with the project (suggest `~/workspace/restore-britain/ASSET_LOG.md` when
downloads start):

`name | source URL | author | licence | date downloaded | credit required? | changes made`

Plus a dated screenshot/copy of the licence page for Mixamo, Sketchfab,
Quaternius QAL and cgbookcase items. Keep each pack's licence file beside
its models in the workspace (not shipped in game). Credits screen in game
carries: OSM attribution, CC BY credits, engine licence notices
(MIT/Apache-2.0), optional thanks to Poly Haven/ambientCG/Kenney.

## 8. Prototype-only vs paid-release-safe — summary

- **Paid-release-safe now:** Poly Haven, ambientCG, cgbookcase,
  3DTextures.me (CC0); Kenney CC0; Quaternius CC0 kits; Mixamo inside
  finished game (re-check terms at release); OSM layout with attribution;
  Blender output; Three.js/Godot/Babylon with notices.
- **Safe with conditions:** Quaternius QAL (no asset redistribution),
  Sketchfab CC BY (credit), Sketchfab CC0 (verify per model).
- **Prototype-only until verified/replaced:** existing generated art in
  `art/`, any Sketchfab Standard/Editorial/NC/ND model, marketplace
  freebies, Google/Sims reference imagery as textures, AI-generated assets
  without clear commercial terms.

## 9. Suggested shopping list for One Street (all £0)

1. Brick (red, weathered) + mortar variation — Poly Haven/ambientCG
2. Roof tiles (dark clay/concrete) — ambientCG/3DTextures.me
3. Asphalt (wet-able, cracked) + paving slabs + kerb concrete — ambientCG
4. Render/plaster (painted terrace fronts, white/cream) — Poly Haven
5. Hedge/foliage cards or scanned shrubs — Poly Haven
6. HDRI overcast/dusk sky for env lighting — Poly Haven
7. Decals: drain covers, manholes, road markings (hand-make markings) —
   cgbookcase/ambientCG
8. Props: wheelie bins, lamp posts, postbox, parked cars — Poly Haven/
   Kenney placeholder → Sketchfab CC0/CC BY gap-fill or Blender-modelled
9. Hero + shambler rigs and clips: walk/run/shamble/lunge/attack/cast —
   Mixamo
10. Street layout: real St Leonards terrace street off seafront — OSM data
