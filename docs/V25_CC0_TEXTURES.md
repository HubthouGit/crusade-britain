# Crusade Britain v25 — CC0 PBR TEXTURE A/B PREP

For Neil (boss, final word), Nox (head developer) and the v25 implementer.
£0, licence-clean, canon untouched, **no game files edited by this document**.
2026-12-30. Inputs: `TOOLS_RESEARCH.md`, `GRAPHICS_BIBLE.md`,
`GRAPHICS_SWARM_TEXTURES.md`, `V21_ASSET_LOG.md`, current graft
`slice/Crusade_Britain_v24_Graft.html`.

## Head-developer verdict

**Do the A/B, but do it as a controlled cell swap first — not a texture
shopping spree.**

1. **Phase A (proof, next build):** keep v24's exact atlas contract —
   one 1024×512 atlas, 4×2 cells of 256², cells
   `brick | stucco | roof | asphalt / paving | shingle | wood | hedge` —
   and replace only the pixels inside those cells with processed CC0
   Poly Haven / ambientCG scans. Same geometry, same UVs, same materials,
   same liberation/tint system. Screenshot A (procedural) vs B (CC0),
   same camera, grey and freed. Neil's phone decides.
2. **Phase B (only if B wins):** grow to the Bible's two atlases
   (ATLAS_A architecture + ATLAS_B ground, 1024² Low / 2048² High,
   albedo + normal + ORM each = 6 bound textures, ≤8 total with
   character + VFX atlases). Phase A cells become the first cells of
   Phase B; no work is thrown away.
3. **Procedural atlas stays forever** as the offline/licence-failure
   fallback and the Low-tier safety net (Bible §5.2). CC0 is an upgrade
   layer, never a dependency.
4. **WebP first, KTX2 later.** KTX2/Basis is the better GPU format
   (ETC1S albedo, UASTC normal/ORM), but it needs the Basis transcoder
   inlined/self-hosted, which fights the single-file rule
   (`TOOLS_RESEARCH.md`: KTX2 = NEEDS NEIL decision on abandoning
   single-file). Phase A ships WebP data-URIs at 1024×512; revisit KTX2
   only if Phase B 2048² atlases make GPU memory the binding constraint.

Why this order: v24 already proved the swap point exists
(`CB21.atlas`, "CC0 cell swaps into same rect, same UVs"), the current
procedural albedos are deliberately near-neutral so vertex colours drive
hue and liberation, and the honest gap analysis puts material fidelity
at ~20–25% of Neil's references. Scans attack exactly that gap —
irregularity, soot, aggregate, worn edges — for zero draw calls and
zero gameplay risk. What scans must **not** do is break the palette,
the grey→colour system, true-metre scale, or the ≤2–3MB file-add budget.

---

## 1. Licence position (verified 2026-12-30)

Both sources are CC0 1.0 — public domain dedication, commercial use,
modification and redistribution allowed, **no attribution required**.
That matters here because our single HTML sits in a **public GitHub
repo**: embedded assets are extractable, so only CC0 / CC-BY (credited)
assets may ship (`TOOLS_RESEARCH.md` register rules). CC0 clears that
bar with room to spare; we credit anyway for provenance.

- **Poly Haven** — whole library CC0. Licence page:
  https://polyhaven.com/license (cited in search results 2026-12-30).
  Asset pages follow `https://polyhaven.com/a/<id>`; downloads are
  direct files, no account needed for textures.
- **ambientCG** — "All ambientCG assets are provided under the Creative
  Commons CC0 1.0 Universal License… copy, modify, distribute and
  perform the assets, even for commercial purposes, all without asking
  permission." Licence doc: https://docs.ambientcg.com/license/
  (verified via search 2026-12-30). Optional credit format given there:
  "Created using <asset name> from ambientCG.com, licensed under the
  Creative Commons CC0 1.0 Universal License."

**Provenance rule (non-negotiable, from TOOLS_RESEARCH):** every
download saves source URL, author, licence name/version, date and
licence text beside the asset, and adds a credit line to `CREDITS.md`
in the same commit. No provenance = delete the asset. Download from the
source site only — never from mirrors, packs or "free texture" blogs,
however CC0 they claim to be.

**Rejected for this pass:** ShareTextures / Poliigon / Textures.com /
Fab / Quixel / FreePBR (custom licences, raw redistribution banned —
public-repo conflict), AI-generated textures (provenance), and any
scan containing logos, readable signage or number plates (CC0 covers
the photograph, not the trademark in it).

---

## 2. Phase A cell picks (one primary, one alternate per cell)

Download **1K JPG** sets only (never 2K/4K to phone; we downscale to
256² cells anyway — 1K source gives clean filtering headroom).
Poly Haven maps wanted: `diff`, `nor_gl` (OpenGL normal — never
`nor_dx`), `arm` (AO/roughness/metalness packed). ambientCG maps
wanted: `Color`, `NormalGL` (never `NormalDX`), `Roughness`,
`AmbientOcclusion`. Ignore displacement/height for shipping (no
displacement in budget); height may inform normal-strength checks.

| Cell (v24 order) | Primary pick | Alternate | Tile scale target | Why / watch-outs |
|---|---|---|---|---|
| `brick` | Poly Haven `red_brick_03` (Rob Tuytel, 1×1m tile) | ambientCG `Bricks059` (1.05×1.05m) | 2–3m per repeat in world UVs | Weathered industrial red brick, soot + brown variation = St Leonards terraces. Watch: too saturated/dark vs neutral-albedo rule — neutralise (§3). |
| `stucco` | Poly Haven `beige_wall_001` (3m tile) | Poly Haven `painted_plaster_wall` / ambientCG `Plaster001` | 3m | Grand Parade cream render. Watch: beige warmth double-tinting with vertex colour — desaturate toward luminance. |
| `roof` | Poly Haven `clay_roof_tiles_02` | ambientCG `RoofingTiles013A` | 2–3m | Clay tile rows for pitched roofs. Watch: tile course scale vs true-metre houses; slate variant is a Phase B cell, not a second bind. |
| `asphalt` | Poly Haven `asphalt_02` (Rob Tuytel, 3m tile) | ambientCG `Asphalt010` | 4–6m | Wet-street hero surface. Roughness map is the prize: puddle variation 0.25–0.45 vs dry 0.7 (Bible §4). Watch: aggregate scale — too coarse reads as gravel. |
| `paving` | ambientCG `PavingStones055` (3×3m) | Poly Haven `concrete_pavement` | ~3m | Pavement slabs. Watch: slab joints must not fight kerb geometry or telegraph readability. |
| `shingle` | Poly Haven `dry_river_pebbles` (Amal Kumar, 2m) | ambientCG `Gravel041` | 2m | Rounded pebbles ≈ Sussex shingle. Watch: river pebbles can read too large/smooth — scale down repeat, darken wet band in shader/vertex colour as now. **Shingle where shingle is true, never generic sand** (Bible §5.4). |
| `wood` | Poly Haven `wood_planks_grey` (Rob Tuytel, seaside-tagged) | Poly Haven `wood_planks_dirt` | 1.5–2m | Groynes, beach huts, stalls, barricades. Grey weathered = coastal. Watch: plank direction consistency across props. |
| `hedge` | **Keep procedural** (Phase A) | ambientCG grass/leaf ground only if A/B demands | — | No good CC0 hedge scan found that beats clustered leaf blobs at iso distance; a flat leaf photo on a box reads worse. Honest keep. Revisit in Phase B with alpha-card foliage if budget allows. |

Phase B extra cells (Bible §5.2 layout, same budget discipline):
painted brick, render grey, slate roof, stone ashlar
(`sandstone_blocks_05` — Edinburgh), concrete, door painted,
window frame/curtain, shopfront, metal/rust, kerb granite
(`granite_tile_03`), herringbone, cobble (Rye), grass verge,
road-marking/drain decals, puddle mask. Each new cell replaces a
procedural cell or fills a spare — never a new bound texture.

**One brick, one render, one roof, one asphalt, one paving per zone.**
Variation comes from per-instance tint hue ±6% / value ±8%, roughness
jitter and the anti-clone lottery (Bible §5.1), never from extra binds.
Place swaps (Edinburgh sandstone, Welsh slate) replace cells per zone
behind identical UVs.

---

## 3. Processing pipeline (scan → cell, repeatable)

Offline, £0 tools only (ImageMagick / sharp / Krita / GIMP per
TOOLS_RESEARCH). Script it; hand-tweaking eight cells once is fine,
hand-tweaking them every zone is not.

1. **Log first.** Asset ID, author, source URL, licence, download
   date, source resolution, file hashes → asset log + `CREDITS.md`
   draft, *before* the pixels touch the atlas.
2. **Downscale** each map to 256² (Phase A) with high-quality filter.
   Keep a 512² master per cell so Phase B 2048² atlases don't need a
   re-download.
3. **Neutralise albedo.** Current procedural albedos are near-neutral
   luminance so vertex colours (per-house tints, liberation
   grey→colour ×0.45 saturation) drive hue. Scans arrive fully
   coloured; shipping them raw double-tints everything and breaks
   liberation. Process: convert to luminance-anchored albedo —
   desaturate ~55–70% toward the cell's mean luminance, lift shadows
   so mean value ≈ procedural cell mean, keep local variation
   (soot, aggregate, mortar contrast) at full strength. Judge by
   swapping one cell at a time: house colours must not shift hue,
   only gain detail.
4. **Normal:** OpenGL convention only (`nor_gl` / `NormalGL`).
   Strength scale 0.6–0.9 brick/roof, ~0.4 stucco, 0.5–0.7 ground
   (blend toward flat 128,128,255). Verify direction with a raking-
   light test render — inverted normals are the classic silent bug.
5. **Roughness/AO:** Poly Haven `arm` = R:AO, G:roughness, B:metal.
   ambientCG ships separate greyscale maps — pack identically.
   Phase A materials use `roughnessMap` (and `aoMap` where already
   bound in v24); bake AO lightly into albedo only if a cell lacks an
   AO bind — never double-darken. Metalness stays 0 for all eight
   cells (brick is not metal, however shiny the scan looks).
   Wet look: remap asphalt/paving roughness so puddle areas land
   0.25–0.45 and dry areas ~0.7; liberation drying (0.4→0.55) stays a
   uniform lerp (Bible §4).
6. **Seam check.** Scans tile; our cells are extracted and
   repeat-wrapped (`cropCell` in v24), so cell edges must tile
   seamlessly after processing. Neutralisation and downscale must not
   introduce edge mismatch — test each cell tiled 3×3 before packing.
7. **Pack** into the 1024×512 atlas at the exact v24 rects
   (`cellRect`: 4 across, 2 down, 256² each). Phase B adds 8px
   gutters + edge extrusion when cells share one bound atlas texture
   with mipmaps; Phase A's extract-and-repeat route needs no gutter
   but pays in bound-texture count (see §4 — measure, don't guess).
8. **Encode:** WebP q80 albedo, WebP q85–90 normal/roughness
   (normals punish lossy compression), base64 data-URI in the single
   file. Budget: **file add ≤600KB Phase A** (see proof §5), hard cap
   Bible ≤2–3MB for all textures Phase B.

Colour-space discipline (Bible §1.3): albedo `SRGBColorSpace`,
normal/roughness/ORM `NoColorSpace` (linear). One ACES tone-map,
ever. If B looks washed or milky, suspect double colour conversion
before blaming the scans.

---

## 4. Budget proof (computed, not vibes)

GPU memory, RGBA + mipmaps (×4/3), vs Basis-compressed equivalents:

| Configuration | Maps | RGBA+mips (WebP decode) | ETC1S ~0.5B/px | UASTC ~1B/px |
|---|---|---|---|---|
| **Phase A: 1× 1024×512** | 3 | **8.0 MiB** | 1.0 MiB | 2.0 MiB |
| Bible Low: 2× 1024² | 6 | 32.0 MiB | 4.0 MiB | 8.0 MiB |
| Bible High: 2× 2048² | 6 | 128.0 MiB | 16.0 MiB | 32.0 MiB |

Readings:

- Phase A WebP at 8 MiB decoded is **identical GPU cost to today's
  procedural atlas** (same dimensions) — the A/B is purely a file-size
  and look question, zero perf risk. That is the strongest argument
  for doing it first.
- Bible High at 2048² WebP (128 MiB decoded) **breaks the ≤64MB GPU
  texture budget** — Phase B High either ships KTX2 (16–32 MiB,
  inside budget) or stays at 1024² WebP (32 MiB). This is the concrete
  trigger for the KTX2/single-file decision, and it is Neil's call
  when we get there, not before.
- Base64 inflation is ×4/3: 300KB binary → 400KB in-file;
  600KB → 800KB; 900KB → 1.2MB. Phase A target ≤450KB binary
  (≈600KB in-file) keeps v25 comfortably single-file; v24 is 858KB
  today, so even the cap leaves us ~1.5MB total.

Bound-texture honesty: v24 extracts cells to repeat-wrapped textures,
so bound count is higher than the Bible's 8-texture ledger ideal.
Phase A must **measure** `renderer.info` / program texture units
before and after; if extraction binds blow the ledger, Phase B's
shared-atlas UV route (gutters, clamped cell UVs, world-scale repeats
via UV scaling) becomes mandatory, not optional. Do not claim ledger
compliance from the atlas dimensions alone.

---

## 5. A/B protocol (how B earns its place)

Same build, one flag: `?tex=proc` (default) vs `?tex=cc0`.
No other variable moves — same seed, camera, liberation state,
quality tier, time of day.

**Shots (740×360, plus 915×412 spot-check):**
Norman Road grey, Norman Road freed, Grand Parade + promenade,
Warrior Square, beach/shingle + groynes, close hero-vs-wall framing.
Each shot captured A and B back-to-back, HUD on for one pair,
HUD-hidden for the place gate.

**Gates (all must pass; Bible §12 applies):**
1. Palette: teal-charcoal shadows, amber practicals, no hue shift in
   house tints, grey still ×0.45 saturation (not monochrome, not
   secretly colourful).
2. Place: HUD-hidden shot still nameable as St Leonards; beach reads
   "beach" before "road"; shingle is shingle.
3. Fairness: silence/slam telegraphs readable on asphalt and paving
   at liberation 0 / 0.5 / 1 — busy scan detail must not swallow rings.
4. Scale: brick courses, roof tiles, paving slabs, pebbles true-metre
   against hero (1.80m Breakwater) and door head (1.981m).
5. Perf: draw calls unchanged, frame time within noise of A on
   headless, **minute-10 thermal + FPS on Neil's A07** is the real
   gate (v20 phone verdict was 90–100fps — B must not spend that).
6. File: add ≤600KB in-file Phase A; licence log complete.
7. Honesty: label stays "cinematic stylised-real, high-end mobile"
   unless Neil's phone screenshots earn more.

**Decision rule:** B ships only if it wins on detail/irregularity
*without* losing palette, place, fairness or fps. A tie goes to
procedural (smaller file, no provenance burden). Per-cell verdicts
allowed — e.g. CC0 asphalt + brick with procedural stucco/hedge is a
legitimate outcome, and likely the right one.

---

## 6. Implementation checklist for the v25 implementer

- [ ] Download 1K sets for the seven scan cells (§2 primaries);
      log provenance + licence text; draft `CREDITS.md` lines.
- [ ] Process per §3 (neutralise, normal strength, roughness remap,
      seam test 3×3, pack at v24 rects, WebP encode).
- [ ] Embed as data-URIs behind `?tex=cc0`; procedural remains default
      until Neil's verdict. Fallback: any decode failure → procedural
      atlas, no black street, no error banner.
- [ ] Measure: file add, bound textures, draw calls, tris, headless
      frame time A vs B; capture §5 shot pairs.
- [ ] Update `V21_ASSET_LOG.md` successor log with every CC0 asset,
      author, URL, licence, date, processing notes.
- [ ] Report to Nox with A/B pairs; **do not host** — Neil approves
      hosting and the winning texture set separately.

Out of scope for this pass: character atlas, VFX atlas, HDRI/env-map
swap, KTX2 transcoder, Phase B cell expansion, Edinburgh/Wales cell
swaps. Each is a later, separately gated step.

---

## 7. Credits draft (ship in Settings/CREDITS.md if B wins)

> Environment textures: Poly Haven (polyhaven.com) and ambientCG
> (ambientcg.com), CC0 1.0 — no attribution required, credited with
> thanks. Brick: Red Brick 03 by Rob Tuytel. Render: Beige Wall 001.
> Roof: Clay Roof Tiles 02. Asphalt: Asphalt 02 by Rob Tuytel.
> Paving: Paving Stones 055 from ambientCG.com. Shingle: Dry River
> Pebbles by Amal Kumar. Wood: Wood Planks Grey by Rob Tuytel.
> Processed (downscaled, neutralised, repacked) by the Crusade
> Britain team.

Final credit lines must match the assets actually shipped, per the
provenance log — this draft is a starting point, not a substitute.

**Bottom line:** seven CC0 cells, one flag, same atlas contract,
8 MiB GPU either way, ≤600KB file add, palette and liberation
untouched, procedural fallback permanent. B has to *earn* the street
on Neil's phone — that is the whole point of the A/B.
