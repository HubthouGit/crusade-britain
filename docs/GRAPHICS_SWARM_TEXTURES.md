# Crusade Britain — Graphics Swarm 1: CC0 PBR Texture Atlas Plan

For Neil (boss), Three.js phone build, Samsung A07 / Mali-G57 class. £0.
No game files edited. Companion: ASSET_PIPELINE.md, PERF_CHECKLIST.md,
GRAPHICS_VERDICT.md. Licence rule: CC0 only by default; log every download
(name, source URL, author, licence, date) before it enters a build.

## Decision in one breath

Two atlases, not twenty textures: **ATLAS_A (architecture)** and
**ATLAS_B (ground)**, each 2048² max on High / 1024² on Low, each shipped as
3 maps only — albedo (sRGB), normal (linear, OpenGL Y+), ORM packed
(R=AO, G=roughness, B=metalness, linear). That is 6 bound textures total,
inside the ≤8 budget, one material per atlas, merged/instanced geometry
stays at ≤60 draw calls. Wet look is a roughness trick, not extra textures.

## Named CC0 picks (verify on asset page at download)

### Poly Haven (CC0, no credit required)
- Brick: `red_brick_03`, `brick_wall_001`, `brick_wall_003`, `painted_brick`
- Stucco/render: `beige_wall_001`, `plaster_grey_04`, `painted_plaster_wall`,
  `plastered_wall_02`
- Roof: `clay_roof_tiles_02`, `grey_roof_tiles_02`, `roof_09`
- Asphalt: `asphalt_02`, `asphalt_03`, `asphalt_04`
- Paving/kerb: `concrete_pavement`, `granite_tile_03`, `herringbone_pavement`,
  `brick_pavement_02`
- Stone (Edinburgh/places later): `sandstone_blocks_05`, `concrete_wall_008`

### ambientCG (CC0 1.0, raw files may ship in game)
- Brick: `Bricks059`, `Bricks060`, `Bricks097`, `PaintedBricks004`
- Roof: `RoofingTiles013A`, `RoofingTiles006`
- Asphalt/road: `Asphalt010`, `Asphalt031`, `Road007`, `Road012A`
- Paving: `PavingStones055`, `PavingStones070`, `PavingStones150`
- Plaster/concrete: `Plaster001`, `Concrete034`, `PaintedPlaster011`

Pick ONE brick, ONE render, ONE roof, ONE asphalt, ONE paving for Zone 1.
Second variants only as tint/roughness variation in shader (per-house
instance colour), never as extra bound textures. Place-authenticity swaps
(Edinburgh sandstone, Welsh slate) replace atlas cells per zone, same budget.

## Atlas layout

ATLAS_A 2048² (4×4 cells of 512², 8px gutter, edge-extruded):
brick | painted brick | render cream | render grey
roof clay | roof slate-grey | stone ashlar | concrete
door painted | window frame/curtain | hedge/foliage | wood planks
metal/rust | shopfront | signage blank | spare/decals

ATLAS_B 2048² ground:
asphalt | asphalt cracked/wet variant | paving slabs | herringbone
kerb granite | concrete | shingle (beach) | grass verge
road-marking decals | drain/manhole decals | puddle mask | mud/dirt
cobble (Rye later) | sandstone flags | spare | spare

Rules: power-of-two, mipmaps on, anisotropy ≤4, gutter + mip-bleed guard
(duplicate edge pixels, clamp UV inset per cell), world-scale UVs
(brick tile ≈2–3m, paving ≈3m, asphalt ≈4–6m) so texel density matches
across houses — mismatched density is what makes procedural streets look fake.
Normal strength 0.6–0.9 brick/roof, 0.4 render. AO baked into ORM.R and
vertex colours at plinths/corners.

## Sizes / compression / delivery

- Source download: 2K JPG (Poly Haven diff/nor_gl/arm; ambientCG
  Color/NormalGL/Roughness/AO). Never ship 4K to phone.
- Ship: KTX2 Basis — ETC1S for albedo, UASTC for normal/ORM (ETC1S wrecks
  normals). Transcodes to ETC2/ASTC on Mali, stays compressed in VRAM
  (~0.5–1 byte/px vs 4 RGBA + mips). Tools £0: `toktx` (KTX-Software) or
  gltf-transform. Three.js `KTX2Loader.setTranscoderPath(...).detectSupport(renderer)`,
  self-host transcoder (no CDN dependency in single-file builds — inline or
  vendor; if inlining bloats file >~1MB, fall back below).
- Fallback if KTX2 inlining is impractical: WebP q80 albedo, WebP/JPG
  normal+ORM, 1024² atlases. Decodes to RGBA in VRAM, so halve size to
  compensate. Budget: ≤64MB GPU textures, ≤8 bound, file add ≤~2–3MB.
- Quality tiers: Low 1024² atlases + no normal on render/hedge cells;
  Medium 2048/1024 mix; High 2048² both. Same UVs, just smaller files.

## Wet street (Style 1 mood, cheap)

Asphalt/paving ORM.G roughness 0.25–0.45 in puddle-mask areas, 0.7 dry;
envMapIntensity up on ground material only; lamp streak decals (additive,
in ATLAS_B) under each lamp; no planar reflections, no render targets.
Liberation: grey state = desaturate albedo in grade + roughness up (dull);
freed = saturation back + warm windows. One uniform drives it.

## Procedural fallback (no downloads, £0, offline-safe)

Generate atlases on a 2D canvas at load (seeded RNG, deterministic):
- Brick: courses with offset, per-brick hue/value jitter, mortar lines,
  noise/grime overlay, darker plinth band; derive normal from height
  (mortar recessed) via Sobel; roughness high, AO in mortar.
- Render/stucco: fbm value noise, cracks (random walks), streak stains
  under sills; normal from noise height, low strength.
- Roof: tile rows with overlap shadow, per-tile jitter, moss speckle in
  grey state; normal from row profile.
- Asphalt: dark noise + aggregate speckle + cracks + patch rectangles;
  roughness map with puddle blobs (low rough) — this sells wet even
  without scans. Paving: slab grid, bevel highlight, joint AO, speckle.
- Hedge: clustered leaf blobs, dark green jitter, alpha-free (geometry
  silhouette does the work).
Canvas 1024² generation <100ms, cache as texture; use as placeholder until
CC0 atlas lands and as permanent fallback if a download/licence check fails.
Honest ceiling: procedural reads clean/stylised at iso distance; CC0 scans
win on close detail and irregularity. Ship procedural first, swap cells
for scans behind identical UVs — zero code change.

## Swarm task split (parallel, no conflicts)

1. Downloader/logger: fetch named 2K sets, licence screenshots, ASSET_LOG.
2. Atlas packer: cells, gutters, ORM packing, KTX2 + WebP exports, sizes.
3. Procedural generator: canvas atlas + normal derivation, seeded.
4. Material/grade: wet roughness, liberation uniform, per-house tint.
5. QA: texel-density check, mip-bleed at distance, A07 fps/heat, A/B shots.

Gate: screenshot same street procedural vs CC0; Neil's phone verdict decides.
No "AAA" label unless screenshots earn it.
