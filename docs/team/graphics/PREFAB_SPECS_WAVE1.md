# Crusade Britain — Wave 1 Prefab Specs: Pier, Town, Shires, North

**Lane:** CB Graphics Biomes (reports to CB Graphics) · **For:** CB Graphics (lead), cc Neil · **Date:** 30 Dec 2026
**Lane board:** /workspace/cb-producer/LANES_WAVE1.md — Biomes row: prefab specs for future counties (not Hastings streets, which are World's).
**Style direction:** /workspace/cb-graphics/STYLE_DIRECTION.md (Neil-confirmed 30 Dec 2026).
**Base (read only):** /workspace/cb-repo/game/Crusade_Britain_v67_HUDTidy.html, SHA-256 84b3f09d…d119.
**Status:** Spec only. No diffs, no build changes, no version minted. £0. No new assets: every prefab is original procedural geometry in the existing CB19.buildParts part format.

---

## Style target

**Early-20th-century British, roughly 1900s–1930s.** Painterly but grounded illustration of a working-class Britain: atmospheric, rainy, dramatic low sun or dusk, muted industrial blues and greys, wet cobbles and wet grass, warm sunset and lamp accents. Generic period look only; no likenesses and nothing copied from a film, TV show, game or brand. Period forms are the default; a few sparse, unbranded modern details are allowed under section 6a.

**Colour key for this document.** Every palette pair below is written **grey → liberated**. All paired albedo values are dry-or-damp base colours; the wet rules then darken them.

### Palette principles

- **Base:** soot, wet slate, sooty brick, oxide greens and desaturated mid-tones, over an industrial blue-grey. Brick reads brown-grey even when dull; slag and soot sit at the darkest end.
- **Grey (unliberated):** cold blue-grey, not monochrome. Materials remain distinguishable through different blue-grey values, tints and painted texture.
- **Liberated:** warmer, lighter and somewhat more saturated, but still muted and period-correct. Think limewash, tar paint, oxide paint and faded canvas. No bright or saturated modern paint. Most freed albedo colours have HSV saturation under about 45%.
- **Warm accents** — amber, peach and rose — appear **only** in the sky, gas or electric lamps, lit windows and liberation tells. Never use them as wall, hut, awning, boat or ground paint.
- **Sunset and lamps:** freed pier and promenade catch low sunset light; freed terraces get gas-lamp glow on doors, pavement and wet setts. Brightness and warmth carry the change as well as hue.
- **Amber:** the lead's rule that amber stays sacred is kept: strong amber belongs to liberation, the Beacon and freed lamps/windows. Ordinary unfreed lamps are dark or cold.

| Swatch | Grey | Liberated |
|---|---|---|
| Soot | #252a38 | #393638 |
| Wet slate | #323a4c | #454e56 |
| Brick | #444c60 | #805b4b |
| Oxide green | #303949 | #3e504a |
| Industrial blue | #374053 | #46566a |
| Desaturated stone mid-tone | #5a6780 | #8e8674 |
| Damp grass | #3d4758 | #556347 |
| Warm accent: amber (lamps, windows, liberation) | not used as base paint | #e8b77c |
| Warm accent: peach (sky, sunset light) | not used as base paint | #d9a58a |
| Warm accent: rose (sky) | not used as base paint | #c9928c |

**Colour floor.** The minimum colour retained in the grey state is the named variable **LIB_COLOUR_FLOOR**. Its value is **not set here**; it remains for CB Graphics VFX and Neil (backlog #6). Prefab palettes are authored as explicit pairs and must work with whatever value is chosen. Nothing in this spec changes the core grey→colour restoration (v67 lines 4502–4512).

### Wet-surface rules

- **Darkened values:** wet surfaces are about 15–25% darker than their dry base, most on porous brick, stone, earth and grass, less on painted iron. Upper ledges, coping stones and roof slopes catch the brightest thin highlights.
- **Puddles and sheen:** cobbles, setts and stone pavements have low roughness in the wet mask, with broken specular streaks under lamps and toward the sunset horizon. Puddles collect in low joints, gutters, cart ruts and at the foot of steps. Use irregular edges; do not cover whole streets.
- **Reflections:** fake them with the existing merged puddle and reflection-streak cards and a roughness mask. No planar reflections, SSR or extra render passes.
- **Rain streaks on walls:** vertical broken streaks run down from sills, gutters, chimney stacks and parapets. Soot is heaviest under eaves and around chimneys; damp green-brown staining marks the lowest 0.3–0.6 m of walls.
- **Wet grass:** damp grass and moor are darker than dry grass, with a few soft cool highlights; they still warm when freed.
- **Readability:** keep wet highlights broken and dimmer than combat telegraphs. Check every ground material at lib 0, 0.5 and 1.

### Atmospheric depth

- **Haze and mist:** reuse the existing fog. Near objects keep their painted contrast; middle distance loses contrast and saturation; far silhouettes of piers, church spires, mills and fells fade toward the fog colour. Suggest mist banks low over the sea, canals and moor hollows.
- **Three planes:** foreground dark and wet, midground readable, background pale and soft. Don't let fog hide the hero or telegraphs.
- **Smoke and steam:** chimney sockets on terraces, mill chimneys, bottle kilns, narrowboat stoves and tram or drifter steam where fitting. Grey state: little or cold, thin smoke, or heavy stagnant soot for mills. Freed state: gentle rising smoke lit warm from above. Steam plumes are short and soft.
- **Ownership:** rain, mist, smoke sprites, lamp halos and the liberation wave belong to **CB Graphics VFX**. Biomes only declare sockets and local palettes for them.

### Painterly procedural rendering

- **Soft edges:** no hard black outlines. Soften texture edges, bevel only large silhouette edges, and let shadow boundaries blend. Keep the silhouette itself readable at phone size.
- **Broken colour:** build each surface from 3–4 neighbouring tones within the same material, shifting slightly cool in shade and warm in freed light. Avoid flat single-colour fills across large walls.
- **Limited value range:** keep most albedo between about 18% and 72% brightness (sRGB luminance). Only the deepest recesses go darker; only lamps, lit windows and sky breaks go brighter. Lift shadows slightly so detail survives.
- **Brushy noise textures:** seeded canvas textures from 2–3 octaves of value noise plus directional dabs. Follow the material: vertical dabs on wet walls, horizontal dabs on brick courses and planks, irregular clumps on foliage. Bake soot, rain streaks and contact darkening into the same texture or vertex colours.
- **Phone cost:** painterly work goes into texture, vertex colour and palette. No new post-processing. Stay within the existing atlas and the current budget of about 55 draw calls; the target phone is the reference phone.

---

## 0. Scope and boundaries

- **In scope:** reusable prefabs at the prop, building-kit, ground/edge-material and palette level, for reuse in future counties.
- **Out of scope (other lanes):**
  - Hastings streets, junctions, kerbs and the grey→colour shader bug: **CB Graphics World**.
  - County and town layouts, where prefabs are placed: **CB Level Design Regions**. This spec gives footprints only, never a layout.
  - Liberation feel, rain, mist, emissive windows, lamps, beacon flame, wave front and colour floor: **CB Graphics VFX**.
  - Core grey→colour restoration (v67 lines 4502–4512), Silence, arena markings, canon: do-not-touch.
- Canon stays locked. This is an art-style direction only: existing story, characters, dialogue and devices are unchanged. Any conflict between the period look and existing canon content goes to Neil; it is not resolved silently here. No new place names, characters or story.

## 0a. Kit ownership (agreed with CB Graphics Props, 2026-12-30)

**CB Graphics Props owns** these items, and their kit names and piece mapping will be in `/workspace/cb-graphics/props/KIT_LIST.md`:
- The terrace and house kit, including the pitched-roof terrace first build (section 9.3, TOWN-01 and the variants built on it).
- Street furniture: gas lamps, promenade and pier railings (section 9.2, PIER-04/05/06, TOWN-07), bins, unbranded signage, CCTV cameras, benches and post boxes.
- Vehicles: modern vans, trams, carts and early motors, all generic with no badges.

The Biomes specs for these items in sections 2–5 and 9.2–9.3 are **input for Props only**. Biomes doesn't build them, and once KIT_LIST.md lands these sections will reference Props kit names.

**CB Graphics Biomes owns** the beach huts (section 9.1, PIER-07), the pier deck, kiosks and ironwork, groynes, net-shops, the mill and chimney, the canal lock and narrowboat, the market hall, dry-stone walls, hedgerows, moorland, ground and edge materials, and the composition and spacing rules for each biome.

## 1. Shared conventions (all biomes)

**Units and format.** 1 unit = 1 m (v67 Hastings DIMS, v67 line 16371). Parts are [type, x, y, z, sx, sy, sz, ry, colour, rx, rz] as used by CB19.buildParts; position is the part centre, front faces +z locally, origin is ground centre. Triangle costs quoted in v67: box 12, cone 20, cylinder 40, sphere 140. Avoid spheres.

**Palette model.** Follow the Hastings district pattern (v67 lines 16418–16426): each material key is a pair [grey, freed], and colour is interpolated by that prefab's own sub-area lib (0..1). Prefabs never read a global liberation value. Backdrops that must stay grey (hills, distant pier) keep a fixed grey backdrop palette, as Hastings does.

**Liberation tells** (MODELLING_PROPS §2.4). Every prefab declares at least one: colour lerp, visibility swap at a lib threshold, emissive warm-up, or damage fade. Swaps happen inside the liberation wave, never as a pop in view.

**Warm light colours (shared).**

| Use | Grey | Liberated |
|---|---|---|
| Gas lantern and its glow | #3b4753 dark glass | #e8b77c soft gas amber |
| Lit windows | #35414d curtained | #e3b57e |
| Early electric pier globes | #3d4954 | #dfb48a |
| Sunset light (pier and prom) | #7d8fa3 cold sky rim | #d9a58a peach, fading to #c9928c rose |
| Beacon | existing | existing; unchanged by this spec |

**Reserved colours.** Red is rationed (pillar box, danger, Mandate marks). Semantic VFX colours (violet Silence, red damage, gold liberation) are never used as prop colours and are never desaturated.

**Fairness.** Silence arenas need ≥6 m clear readable ground (Hastings authors ≥8 m). Houses, hedges, walls, carts, motors and stalls are solid; ash bins, litter and small pots are walk-through.

**Anti-clone lottery** (bible §5.1). Per instance: small hue shift within the material, value ±6–8%, seeded per street. Roof colour in runs of 1–3. Bay, porch, chimney-pot count and boundary type chosen by weighted seeded lottery. No two neighbours match, except seafront stucco rows, which stay even. For sparse modern details, use only the unbranded options in section 6a.

### Merge groups and draw-call budget

Every prefab is baked into shared merged meshes. **No prefab creates its own mesh, material or draw call.** The (+0) note on each row means zero additional draw calls beyond the shared group. Use one shared vertex-colour material with the existing atlas where possible, and reuse the existing v21 opaque, glow and halo meshes in Zone 1.

| Group | Contents | Draw calls |
|---|---|---|
| M-ARCH | Building bodies, roofs, chimneys, doors, window frames | 1 merged opaque mesh per district/chunk, or split by existing atlas material |
| M-PROP | Ironwork, railings, lamps, huts, carts, walls, hedges | 1 merged mesh per district/chunk |
| M-GROUND | Cobbles, setts, paving, fields, moor, beach, seawalls | 1 merged mesh, sharing existing ground materials |
| M-GREY | Grey-only boards, tarps, rubble | 1 shared mesh; hide when its area frees |
| M-FREE | Freed-only bunting, washing, planters, repaired parts | 1 shared mesh; show when its area frees |
| M-GLOW | Lamp glass and lit windows | 1 shared emissive mesh; no real lights |
| M-HALO | Lamp halos, pools, wet reflection streaks | Existing VFX halo mesh (VFX lane) |
| M-WATER | Sea, canal, puddles | Existing water and puddle meshes |
| M-BACK | Distant silhouettes, fixed grey backdrop | 1 shared backdrop mesh |
| M-SMOKE | Smoke and steam | Existing or shared VFX system; not a biome draw call |

- These groups are **logical buckets, not ten extra calls**. In an existing scene, append parts to the matching existing merged mesh. In a new district, combine **M-ARCH + M-PROP + M-GROUND** into one opaque mesh wherever they share the same material; combine **M-GREY** and **M-FREE** dressing into that mesh too if visibility is encoded in the material. Target: no more than the current ~55 draw calls overall.
- **Per-area colour in merged meshes:** store a palette index or grey/freed vertex data so one merged mesh can recolour each sub-area without a rebuild. Do not create a separate mesh per house or per street. If a district must split meshes by sub-area (as the Hastings proof does), keep its total within the existing Hastings limit of 14 calls.
- Thin ironwork: use flat boxes or paint balusters into an alpha-tested atlas cell shared by the group; avoid geometry for every scroll. Cut small props' shadow casting first.
- Collision stays a separate simple proxy per prefab; merging visuals does not merge colliders.

**Licences and originality.** All designs here are original generic period forms. No external assets are needed. Optional texture cells reuse what v67 already ships (all Poly Haven, CC0 1.0, credited in Software Build): red_brick_03, beige_wall_001, clay_roof_tiles_02, concrete_pavement, dry_river_pebbles (shingle), wood_planks_grey. asphalt_02 is not needed for the period street default. Hedge stays project-owned procedural. No CC BY asset is used; if one is added later it needs credit in Software Build and LICENCES.md. Any new CC0 download must be checked and logged before use. No Google imagery, logos, brands or copied signage.

---

## 2. Pier / seaside biome

**Grounding in v67 (current build colours, not the target).** Zone 1 beach (v67 lines 5479–5493): groynes every 16.5 m built from posts `#4e3f2c` and a rail `#5e4c34`, 26 foam strips `#dfe9e4`, 12 driftwood cylinders `#8a7a62`, and flat cream panels `#f0ead8` with dark tops `#2b2f36` on the seawall face (z≈56), which the comment calls "hut detail". They are flat decals, not huts. Seawall `#9aa0a6`, shingle strip `#8a7c66`. The Hastings Pier silhouette sits east (x≈80–104): legs `#2a3138`, deck `#333c44`, building `#3d464e`, roof `#2b333a`, 9 lamp spheres `#ffc978`. In Hastings Zone 2 the pier is a distant west backdrop at fixed `palette(0.12)` (v67 lines 16923–16938), with 6 dead lamp boxes. There are no pier railings, no 3D beach huts and no prom railings anywhere.

| ID | Prefab | Footprint (m) | Layers / shapes | Grey → liberated | Variants | Liberation tell | Merge / draw calls |
|---|---|---|---|---|---|---|---|
| PIER-01 | Edwardian pier deck module | 8.0 long × 6.0 wide, deck top 3.5 above sea | Timber deck slab 0.5 thick with slight camber; plank lines in texture; riveted iron lattice girder along both sides with arched brackets | deck `#3f4759` → `#6b5a48`; girders `#313a4a` → `#3f514b` | straight; end module; widened turning bay; broken gap (grey only, boards across) | Deck warms to brown; gap repaired at lib ≥0.6 | M-PROP; grey boards M-GREY; repair boards M-FREE (+0) |
| PIER-02 | Pile pair + iron bracing | 0.35 dia piles, pair 5.6 apart, 3.4 tall, every 4.4 along deck | 2 cast-iron screw piles or tarred timber piles, 2 diagonal braces, iron collar plates | piles `#303746` → `#4b4740`; lower 0.8 m algae `#2d3442` → `#3d4a36` | iron braced; tarred timber; barnacled | Algae stays; rust streaks fade | M-PROP (+0) |
| PIER-03 | Pier pavilion (pier head) | 9.0 × 7.0, eaves 6.5, ridge +2.2, cupola +1.5 more | Timber and iron pavilion, hipped slate roof with iron cresting, small-paned windows, cupola or clock turret, scalloped iron valance | walls `#7383a1` → `#b5ab93`; trim `#384254` → `#465e55`; slate `#323a4c` → `#454e56` | pavilion; refreshment rooms; closed/boarded | Windows lit at lib >0.25; boards removed ≥0.5 | M-ARCH; windows M-GLOW; boards M-GREY (+0) |
| PIER-04 | Pier railing run | 2.0 per bay × 0.08 deep, 1.1 high | Edwardian cast iron: handrail, bottom rail, 2 frieze rails, 7 balusters, one finial post per bay (shared at joints) | iron `#303949` → `#3e504a`; handrail `#404b5e` → `#59665c` | frieze; plain lattice; lamp bracket every 3rd bay | Repaint, rust fades; sunset rim on wet handrail | M-PROP; see 9.2 (+0) |
| PIER-05 | Pier lamp / electric festoon | lamp 0.35 base × 3.6; festoon span 4.0 | Cast-iron post with fluted base and scroll collar, 4-pane lantern, domed cap and finial; festoon of small electric bulbs | post `#2c3443` → `#394943`; head and bulbs: shared warm light colours | single gas lantern; twin electric globe (1920s–1930s); festoon | Dead → warm; the pier's main colour-return moment | M-PROP; lights M-GLOW; halo M-HALO (+0) |
| PIER-06 | Promenade railing run | 2.0 per bay, 1.05 high | As PIER-04 on stone coping, heavier posts with ball finials every 2.0 | iron `#2f3746` → `#3c4d47`; finial `#394355` → `#4f5c54`; lifebuoy `#6a7a96` → `#a99f86` | straight; corner; missing bay (grey); cork lifebuoy bay | Missing bays replaced ≥0.6 | M-PROP; replacement bays M-FREE; see 9.2 (+0) |
| PIER-07 | Beach hut | 2.4 wide × 2.0 deep × 2.6 ridge (MODELLING_PROPS §4.10) | Timber plinth, vertical-board body, gabled tar-felt roof, double plank door with brace, small side window, step | body lottery: `#6f7f9c` → `#afa58e` buff; `#536079` → `#6f8388` dusty blue; `#566279` → `#8d8060` drab ochre; `#505a71` → `#8e6f5f` faded russet; `#505d74` → `#70806c` sage; `#475369` → `#5f6f7a` slate blue; roof `#2f3646` → `#454746`; trim `#677692` → `#a39a84` | boarded door; peeling paint; open "hero" hut with canvas deckchairs | **Showcase:** cold boarded grey → repainted, still muted period colours | M-PROP; boards M-GREY; freed dressing M-FREE; see 9.1 (+0) |
| PIER-08 | Groyne | 0.35 wide × 14 long, posts 0.95 tall every 2.1 | Creosoted posts, top rail, plank infill, iron bolts | timber `#383f4f` → `#5f503d`; algae `#2c3341` → `#3d4835` | straight; angled | Slight warm-up only; stays weathered | M-PROP (+0) |
| PIER-09 | Seawall + coping | 4.0 per module, 1.1 high, 0.8 thick | Coursed stone or early mass concrete, curved face, rounded coping, salt and rain streaks | wall `#5b6982` → `#8d897b`; coping `#687794` → `#a39c8a` | plain; inset stone panel; steps opening | Grime fades partly; sunset catches coping | M-GROUND (+0) |
| PIER-10 | Beach steps / slipway | 3.0 wide, drop 1.2–2.0 | Stone steps with rounded nosings, cheek walls, cast-iron handrail | stone `#606e89` → `#969080`; rail `#2f3746` → `#3c4d47` | steps; boat slipway with timber runners | Weeds cleared; lower stones keep tide marks | M-GROUND; rail M-PROP (+0) |
| PIER-11 | Promenade shelter | 4.0 × 1.6 × 2.6 | Edwardian shelter: cast-iron columns and brackets, small-paned glazing, slatted bench, curved roof with iron cresting | frame `#323b4c` → `#3d554c`; roof `#404b5f` → `#56685f`; bench `#3f4759` → `#6d5a45` | glazed; open-ended; with generic enamel tram timetable | Repaint, bench repaired | M-ARCH; glass is an opaque painted card, no transparency (+0) |
| PIER-12 | Hauled wooden fishing boat | 7.5 × 2.6 (Hastings DIMS) | Reuse Hastings boat() geometry only (v67 line 16564): clinker hull lines in texture, timber mast, rope net | hull lottery `#384356` → `#405e6b`; `#3e4457` → `#765045`; `#384253` → `#465f4b`; trim `#6f7f9d` → `#b0a68e` | 3 hull colours; tarped (grey); steam fishing drifter as distant harbour silhouette | Tarp removed, hull repainted | M-PROP; tarp M-GREY (+0) |
| PIER-13 | Edwardian pier kiosk | 2.6 × 2.2 × 3.2 | Square or octagonal timber kiosk, panelled base, serving hatch with raised flap, shallow roof, iron finial, unbranded painted board | body `#374152` → `#465c52`; counter `#434b5e` → `#745f49`; roof `#353e50` → `#4b5356`; board `#697893` → `#a89c80` | tea hatch; pier admission kiosk; newspapers; shuttered (grey) | Hatch opens, interior lamp lit | M-ARCH; light M-GLOW; shutter M-GREY (+0) |
| PIER-14 | Capstan, lobster pots and hand cart | capstan Ø0.9 × 0.9; pot 0.7 × 0.45 × 0.45; cart 1.8 × 0.9 | Cast-iron hand capstan, lath pots stacked 2–3 high, two-wheeled timber hand cart, coiled hemp rope | capstan `#2d3444` → `#3d4748`; pots `#40495b` → `#6d5d47`; rope `#566178` → `#8d7e62` | capstan; pot stack; hand cart; wheeled bathing machine (1900s–1910s) | Pots readied for work; scrap cleared | M-PROP (+0) |

**Ground / edge materials (seaside).**

| Material | Grey | Liberated | Notes (all merged into M-GROUND unless noted) |
|---|---|---|---|
| Shingle (south coast, Dungeness) | `#434d61` | `#6b6456` | Pebble speckle in brushy noise; never generic sand |
| Wet shingle at waterline | `#3e4759` | `#5f5d52` | Dark sheen band 1.5–2 m |
| Sand (only where true: Whitby harbour, Portobello, Cornwall north coast) | `#677590` | `#a89878` | Do not use on shingle coasts |
| Promenade stone flags | `#5e6c86` | `#948d7e` | Flagstones and granite edging; puddles; cracks and weeds clear when freed |
| Sea | `#333d4f` | `#3b5660` | M-WATER; freed sea carries broken peach and rose sunset streaks |
| Foam | `#7789aa` | `#b4b5aa` | M-WATER |

**Grey-only dressing:** broken wooden deckchair, scraps, boards on hut doors, torn canvas. **Freed-only:** striped canvas deckchairs, muted cloth bunting between lamps, painted hut doors, open kiosk hatches.

**Identity guard.** Kent must not reuse the Sussex net-shop / pier / groyne set (v67 KENT_IDENTITY.mustNotReuse). Pier prefabs are for places where a pier is true; harbour counties get boats and quays instead. Black tarred net shops remain specific to Hastings.

**Allowed modern details here:** a plain unbranded promenade direction sign, or one unbranded CCTV camera on the pier pavilion wall, at most rarely. See section 6a.

**Sky and accents.** Grey: low cold sea cloud, zenith #2c3a49, horizon #59697a, fog #46566a. Liberated: low sunset through a break over the sea, zenith #46566a, horizon #d9a58a peach with #c9928c rose, fog #77757a. Sunset light rakes along the deck, railings and hut fronts and breaks into streaks on wet promenade flags. Accents: pier lanterns and electric festoons.

**Rain and weather variants.**

| Variant | What changes |
|---|---|
| Sea drizzle (default) | Fine grey rain; deck planks darkened; salt-and-rain streaks down pavilion walls; distant pier end fades into sea haze |
| Storm squall | Wind-slanted rain, spray at piles and groynes, stronger foam lines, hut and kiosk hatches shut; freed festoons still glow |
| After-rain break | Puddles on promenade flags and deck, largest sunset reflection when freed; steam or smoke from a distant fishing boat |
| Sea mist | Pier dissolves after 3–4 modules; lantern halos widen; only the nearest hut silhouettes stay clear |

---

## 3. Town biome (streets, terraces, squares)

**Grounding in v67 (current build colours, not the target).** Zone 1 houses come from `hh()` (v67 line 4512) laid out by `yi()`/`Qd()`: widths 6–8.5 m, depth 9–11 m, brick 2-storey 8–10.5 m tall on Norman Road, stucco 4-storey 13–16.5 m on Grand Parade. Each house is a textured box with a slab roof (`rs("slate")`), one chimney with two pots, a ground-floor bay or shopfront, a door with a gabled porch, and flat window quads. Props (v67 lines 5457–5477): postbox `#c33b2e`, phone box `#9e3226`, bus shelter, benches `#5e4630`, bollards, bins `#2e4a34`/`#37424a`, rounded hedges `#33452e`/`#3d5436`. Awnings in `th` lerp `#5a5e63` → `#8e2432` (trim `#6a6e73` → `#ffd35c`); debris piles in `Yd` (`#777d84`) hide at amount ≥0.65. Front boundaries are mostly hedges; there are no front railings and little silhouette variety (flat roofs read as slabs).

| ID | Prefab | Footprint (m) | Layers / shapes | Grey → liberated | Variants | Liberation tell | Merge / draw calls |
|---|---|---|---|---|---|---|---|
| TOWN-01 | Brick terrace house, 2-storey | 5.0–6.5 wide × 8.5 deep; eaves 5.8, ridge 7.6, chimney top ~8.6 | Soot-stained brick, pitched wet slate, party-wall chimney with 2–4 pots, timber sash windows, panelled door with fanlight, stone step, optional canted bay, cast-iron downpipe | brick `#444c60` → `#805b4b`; slate `#323a4c` → `#454e56`; tile `#42495c` → `#7a5846`; pots `#475064` → `#85604b`; door `#343e4f` → `#40594d` | bay / no bay; slate / tile; boarded window; corner pub with generic enamel signs | Windows lit, door repainted, boards off, chimney smoke | M-ARCH; windows M-GLOW; boards M-GREY; see 9.3 (+0) |
| TOWN-02 | Stucco seafront terrace, 3–4 storey | 6.0–8.5 wide × 11 deep; 12.5–16.5 tall | Soot-streaked stucco, parapet or slate mansard, tall stacks with pots, canted bays, iron balcony and basement-area railings, cornice | stucco `#6d7c99` → `#aca28c`; buff variant `#677692` → `#a49a82`; slate `#323a4c` → `#454e56`; iron `#2b3241` → `#384641` | 3 or 4 storey; balcony; mansard; boarding house | Stucco warms to smoked cream; windows lit | M-ARCH; windows M-GLOW (+0) |
| TOWN-03 | Shopfront module (ground floor) | fits house width × 0.4 deep | Panelled or tiled stallriser, small-paned glazing, hand-painted fascia, canvas awning on iron arms, timber pilasters | fascia `#303848` → `#3b5048`; awning `#3b4153` → `#6f4c47`; stripe `#6a7995` → `#a89e86` | glazed; timber shutters (grey); boarded; grocer, pawnbroker or tobacconist fascia (generic) | Shutters up, awning out, window glow at lib >0.25 | M-ARCH; shutters M-GREY; awning M-FREE; glow M-GLOW (+0) |
| TOWN-04 | Edwardian semi-detached pair | 11–13 wide × 9 deep; 2 storey | Two mirrored bodies, shared centre chimney with pots, brick below, roughcast gables, clay-tile roof | brick `#444c60` → `#805b4b`; roughcast `#687792` → `#a59b82`; roof `#40475a` → `#765646` | Edwardian bay pairs; 1920s–1930s garden suburb (1920s+ scenes only) | Windows lit, garden tidied | M-ARCH; windows M-GLOW (+0) |
| TOWN-05 | Gabled porch | 1.9 × 1.25 × 2.85 | Two timber posts or brick cheeks, cut bargeboard, small pitched slate roof | timber `#3c4455` → `#685640`; roof as house | open; enclosed frosted glass | Repainted; wall lantern lit | M-ARCH; lantern M-GLOW (+0) |
| TOWN-06 | Front boundary set | run 3–6 per house, 0.9–1.2 high | (a) privet hedge, (b) low brick wall + gate pillars, (c) spear-top iron railings on low wall with iron gate, (d) flagstone path | hedge `#343c4c` → `#46563d`; brick `#444c60` → `#805b4b`; iron `#282f3d` → `#34413e`; flags `#535f77` → `#827c6f` | 4 types by weighted lottery | Hedge trimmed; bent railings straightened | M-PROP (+0) |
| TOWN-07 | Gas lamp | 0.35 base × 4.0–4.5 | Cast-iron fluted base, tapered post with rings, ladder bar, 4-pane lantern, domed cap and finial | post `#272d3b` → `#333f3c`; lantern: shared gas light | street gas lamp; wall bracket; early electric globe (1920s–1930s main streets only) | Cold flicker → steady warm gas glow on terraces and setts; one broken lamp per grey street | M-PROP; lantern M-GLOW; halo M-HALO; see 9.2 (+0) |
| TOWN-08 | Pillar box | Ø0.68 × 1.5 | Cast-iron cylinder, domed cap, slot plate; no copied cipher or badge | `#3e4456` → `#7f4b43` | pillar; brick wall letter box | Rationed deep red returns | M-PROP (+0) |
| TOWN-09 | News-stand / early telephone point | news-stand 0.9 × 0.6 × 1.3; optional kiosk 0.95 × 0.95 × 2.5 | Timber A-frame news board with newspaper stack; optional small-paned timber or cast-iron call kiosk | timber `#3c4455` → `#665644`; paper `#6b7b97` → `#a8a08c`; kiosk `#313949` → `#404f4b` | news-stand (default, all years); generic telephone kiosk for 1920s–1930s scenes only | Kiosk interior light on when freed | M-PROP; optional light M-GLOW (+0) |
| TOWN-10 | Bench | 1.8–2.1 × 0.55 × 0.85 | Slatted timber seat and back, scrolled cast-iron ends | wood `#3d4557` → `#6b5743`; iron `#282f3d` → `#34413e` | park oxide green; seafront; broken slat (grey) | Repainted, slat fixed | M-PROP (+0) |
| TOWN-11 | Cast-iron bollard run | Ø0.25 × 0.9, spacing 1.5–2.0 | Cannon-style or fluted cast iron, domed cap; no reflective band | `#272d3b` → `#353e3d` | cannon; fluted; granite post; bent (grey) | Repainted; wet top catches lamplight | M-PROP (+0) |
| TOWN-12 | Ash bins, coal sacks and milk churns | bin Ø0.5 × 0.7; churn Ø0.4 × 0.75 | Galvanised dustbin with lid, coal sack, milk churn, rubble pile | bin `#3b4558` → `#555c5c`; churn `#4f5b72` → `#77786f`; sack `#303747` → `#4d4740` | dustbin; coal sack; churn; rubble and soot (grey only) | Rubble gone at lib ≥0.65 | M-PROP; rubble M-GREY (+0) |
| TOWN-13 | Market stall / barrow | 3.0 × 2.0 × 2.4 | Timber trestle or two-wheeled costermonger barrow, canvas canopy, wicker baskets, crates, hanging paraffin lamp | canopy `#485166` → `#806453` or `#3a4357` → `#4a5c66`; crates `#4b5569` → `#806c50` | striped canopy; plain canvas; collapsed (grey); wheeled barrow | Canopy colour, goods out, paraffin lamp lit | M-PROP; lamp M-GLOW (+0) |
| TOWN-14 | Enamel street-name plate | 1.2 × 0.35 | Cast-iron or enamel plate on a brick corner, or painted ceramic tile | plate `#6f7f9d` → `#b0a68f`; lettering `#272d3c` → `#343d43` | wall-mounted; corner post; chipped (grey) | Cleaned; chips reduced | M-PROP; lettering from shared atlas (+0) |
| TOWN-15 | Bandstand (square) | Ø7–8, 5.5 tall | Stone octagonal plinth, cast-iron columns with filigree brackets, conical roof with finial and cresting, iron rail | iron `#323b4b` → `#3d554a`; roof `#3e485b` → `#52645b`; plinth `#57647c` → `#898273` | filigree; plain | Repainted, lamps on, cloth bunting `#475064` → `#7d6255` | M-ARCH; lamps M-GLOW; bunting M-FREE (+0) |
| TOWN-16 | Electric tram + rail module | tram 8.0 × 2.1 × 3.2; rail module 4.0 long, standard gauge 1.435 (local gauge may vary) | Double-deck timber tram, trolley pole; two grooved rails flush with setts; separate traction pole 0.3 × 6.0 | body `#3a4152` → `#6d4d40`; upper `#6b7b97` → `#aaa086`; rails `#454f64` → `#65686a` | covered top; open top (Edwardian); horse tram (1900s); rail only | Tram windows lit; wet rails glint | M-PROP (static tram); rails M-GROUND; windows M-GLOW. Moving tram needs separate approval for +1 call (+0) |
| TOWN-17 | Horse cart, early motor and drinking trough | cart + horse 4.5 × 1.8; motor 3.8 × 1.6 × 2.0; trough 2.0 × 0.8 × 0.9 | Spoked-wheel dray with barrels; upright early motor car; stone trough with cast-iron pump | cart `#3d4456` → `#6b5640`; motor `#2b3241` → `#3c4442` or `#2d3241` → `#4b3f3b`; trough `#58657e` → `#8a8474` | dray; coal cart; hansom cab; early motor van (no badges); trough | Headlamps lit, vehicles repainted | M-PROP; headlamps M-GLOW (+0) |

**Ground materials (town).**

| Material | Grey | Liberated | Notes (all merged into M-GROUND unless noted) |
|---|---|---|---|
| Granite setts and cobbles (default street) | `#4a556a` | `#756e62` | Wet sheen and lamp streaks; replaces asphalt as the default |
| Tarmac / early asphalt (1920s–1930s main streets only) | `#333b4b` | `#4d4d4b` | Use sparingly; not in 1900s scenes |
| Stone paving / York flags | `#58657d` | `#8b8373` | Puddles along gutters |
| Granite kerb | `#677692` | `#a19a8a` | Worn, rounded edges |
| Damp lawn | `#3d4758` | `#556347` | Dark and wet in rain |

**Variation rules.** Width jitter ±10%, ridge jitter ±0.3 m. Roof colour in runs of 1–3 houses. Door colours: oxide green `#343e4f` → `#40594d`, tar black `#262c39` → `#343b3b`, brown `#373e4e` → `#654b3b`, faded blue `#363f52` → `#465563`. Damage and soot fall with lib. Norman Road shop row keeps its variety of small independent shops; Mercatoria keeps stalls and barrows. Trams and vehicles are generic and unbranded.

**Allowed modern details here:** sparse wheelie bins in yards or alleys, plain street signs, and occasional CCTV cameras; all unbranded. See section 6a.

**Sky and accents.** Grey: zenith #2b3745, horizon #4e5d6d, fog #3d4b5b with sooty haze between rooftops. Liberated: zenith #3e4d5e, a narrow warm break above the chimney pots #c99f86, fog #67666a. Main accent is **gas-lamp glow**: freed lanterns throw warm pools on brick, doors and wet setts, with lit sash windows above. Keep upper walls cool so the lamps stand out.

**Rain and weather variants.**

| Variant | What changes |
|---|---|
| Drizzle (default) | Wet cobbles and flags, thin soot streaks under sills, smoke from house chimneys lying low |
| Heavy rain | Overflowing cast-iron gutters and downpipes, running gutters along kerbs, awnings dripping, tram rails reflecting lamps |
| After-rain dusk | Broken puddle reflections, drying patches on upper brick, warm light on freed chimney stacks |
| Coal fog | Dense brownish-blue haze in grey areas; freed areas thin to lighter mist with warm gas-lamp halos |

---

## 4. Shires biome (Shires & Midlands: market towns, canals, farmland edges)

**Grounding in v67 (current build colours, not the target).** No 3D shires geometry exists. The data packs (v67 line 23697) give: **Foxton Locks** — "staircase of lock chambers climbing the hill", "red-brick lock cottages by the towpath"; **Market Harborough** — "timber hall on posts over the market", "brick high street with church spire behind"; **Stoke Kiln Yards** — "bottle kilns over sooted brick yards", "setts and works roads". County identity (CB35): "red brick, canals, market towns". `PLACE_AUTHENTICITY.md` §6: market squares, canal with locks and narrowboats, brick-and-tile high streets, church spires, canal-side warehouses, farming edges. Packs are parked; identity briefs await Neil.

| ID | Prefab | Footprint (m) | Layers / shapes | Grey → liberated | Variants | Liberation tell | Merge / draw calls |
|---|---|---|---|---|---|---|---|
| SHIRE-01 | Brick-and-tile cottage / high-street house, 2-storey | 5.5–7.0 × 8.0; eaves 5.6, ridge 7.8 | Body, clay tile roof (~40°), end chimneys with pots, timber sash or casement, stone or brick lintels | brick `#454c60` → `#845a48`; tile `#41485b` → `#7c5644`; lintel `#667590` → `#a39880` | tile / slate; rendered front; shopfront; coaching inn | Windows lit, chimney smoke, paintwork returns | M-ARCH; windows M-GLOW (+0) |
| SHIRE-02 | Timber-framed house | 6.0–8.0 × 7.5; 2 storeys | Limewashed infill, timber grid, steep clay tile roof, brick chimney | timber `#2b303e` → `#4d3c2e`; infill `#70819e` → `#b2a88f` | square panels; close studding; jettied | Infill brightens and warms | M-ARCH; windows M-GLOW (+0) |
| SHIRE-03 | Market hall on posts | 14 × 9, posts 3.2 tall, ridge 8.5 | Open ground floor on posts, upper hall, hipped tile roof with clock cupola, external stair, gas lanterns | posts `#353c4c` → `#5e4b39`; upper `#2e3342` → `#504033`; roof `#41485a` → `#7a5644` | timber; stone posts | Stalls underneath, lanterns lit | M-ARCH; lanterns M-GLOW (+0) |
| SHIRE-04 | Market cross | 3.0 × 3.0 base, 5.0 tall | Three stepped stone base, shaft, plain or canopied head | stone `#63718b` → `#9c937e` | stepped; canopied | Freed-only flower tubs and printed market bills | M-ARCH; dressing M-FREE (+0) |
| SHIRE-05 | Church tower / spire | 6 × 6 tower, spire to 28–32 | Stone tower, pinnacles, octagonal or broach spire | stone `#5e6b85` → `#948c78`; roof `#394254` → `#50575c` | tower; spire | Clock face lit at dusk when freed | M-BACK if distant, else M-ARCH; clock M-GLOW (+0) |
| SHIRE-06 | Canal lock chamber | 22 long × 2.2 wide; walls 0.6 thick | Brick or stone chamber, oak mitre gates, balance beams with painted ends, paddle racks, ladder recesses | walls `#475064` → `#7d634f`; gates `#2c3342` → `#3b4740`; beams `#6f7f9d` → `#b0a68e` | single; staircase flight module (Foxton); wide double lock | Gates repainted, water full | M-ARCH; water M-WATER (+0) |
| SHIRE-07 | Lock cottage | 7.0 × 6.0; 2 storey | SHIRE-01 body, small porch, chimney with pots, coal store, windlass on hook | as SHIRE-01; coal store `#2f3645` → `#4b4540` | plain; with boat-repair lean-to | Lamps lit, windlass by door | M-ARCH; windows M-GLOW (+0) |
| SHIRE-08 | Working narrowboat | 18–21 long × 2.1 beam; hull 1.6 + cabin 0.9 | Rounded bow, cloth-covered hold, rear cabin with stove chimney, wooden tiller, cratch, coiled rope | hull lottery `#323b4b` → `#3f5543`; `#373d4d` → `#6f443d`; `#303849` → `#3e4b5a`; hold cloth `#566279` → `#8d7f64`; trim `#677691` → `#a89978` | horse-drawn; early motor boat (1920s–1930s); sheeted (grey) | Sheets off, muted original roses-and-castles trim, stove smoke | M-PROP (+0) |
| SHIRE-09 | Towpath strip + edge | 1.8–2.2 wide | Cinder or earth path, brick or stone edge, mooring pins, rope posts | path `#4a5468` → `#7a6c55`; edge `#4a546a` → `#746e60` | cinder; brick edge; muddy | Swept, reeds green | M-GROUND (+0) |
| SHIRE-10 | Canal bridge (humpback) | span 6–8, width 3.5, rise 1.8 | Arch ring, parapets, curved setted deck, rope-worn corners | brick `#42495c` → `#7f5645`; stone variant `#5a677f` → `#8d8674` | brick; stone; timber lift bridge | Rail repaired, deck weeds cleared | M-ARCH (+0) |
| SHIRE-11 | Hedgerow segment | 4.0 long × 1.2 wide × 1.6–2.2 high | Hawthorn and hazel mass of 2–3 overlapping shells, occasional elm or oak | `#363f4f` → `#4b5a3c`; autumn `#444d60` → `#736542` | trimmed; overgrown (grey); laid hedge | Trimmed and greener when freed | M-PROP (+0) |
| SHIRE-12 | Field gate + posts | 3.0 wide × 1.2 high | 5-bar timber gate, two oak posts, iron hinges | `#434c5e` → `#756045` | closed; open; broken (grey) | Repaired | M-PROP (+0) |
| SHIRE-13 | Bottle kiln (Stoke) | Ø6 base, 12–16 tall | Tapered brick bottle from stacked cylinders/cones, iron bands, arched mouth, optional hovel base | brick `#404659` → `#7c5242`; soot band `#252a38` → `#393638` | tall; squat; with steam engine house | Mouth glow when firing; smoke from top | M-ARCH; mouth M-GLOW; smoke M-SMOKE (+0) |
| SHIRE-14 | Fingerpost / milestone | 3.0 post, arms 1.2; milestone 0.5 × 0.3 × 0.9 | Cast-iron or timber post with 2–3 arms; stone milestone | `#70809d` → `#b0a78f`; lettering `#272d3c` → `#343d43` | 2 arms; 3 arms; milestone | Repainted | M-PROP (+0) |
| SHIRE-15 | Canal warehouse, wharf crane and farm cart | warehouse 12 × 8 × 9; crane 1.2 × 1.2 × 4; cart 3.5 × 1.8 | Brick warehouse with loading doors and hoist beam; hand-cranked iron jib crane; horse cart with hay or sacks | warehouse `#42495c` → `#7d5746`; crane `#2e3645` → `#3e4a47`; hay `#545f75` → `#8c7c55` | warehouse; hand crane; hay cart; coal cart | Doors open, goods stacked, windows lit | warehouse M-ARCH; crane and cart M-PROP; windows M-GLOW (+0) |

**Ground materials (shires).** Towpath as SHIRE-09.

| Material | Grey | Liberated | Notes (all merged into M-GROUND unless noted) |
|---|---|---|---|
| Setts and cobbled market square | `#4a556a` | `#756e62` | Wet sheen |
| Cobbled farm or inn yard | `#444e62` | `#6e6555` | Ruts and puddles |
| Pasture | `#3f495b` | `#586843` | Damp grass |
| Ploughed earth | `#384050` | `#62503e` | Cart ruts hold water |
| Canal water | `#313a4a` | `#3e524c` | M-WATER; rain rings; freed water reflects pale peach sky breaks |

**Liberation dressing.** Grey: empty market, sheeted boats, chained paddles, overgrown hedges, cold kilns. Freed: stalls under the hall, boats repainted, lock gates sound, hedges trimmed, kiln glow. Chosen-Mandate towns stay "orderly, fed, grey" (PLACE_AUTHENTICITY §6): tidy grey, not ruined grey.

**Sky and accents.** Grey: zenith #303d4a, horizon #5c6a76, fog #4b5965 lying along canals and fields. Liberated: zenith #4a5966, horizon #cba690 with a soft #b99791 rose edge, fog #7d7b73. Accents: lock-cottage and market-hall lanterns, kiln glow, narrowboat stove smoke. The countryside stays quieter than town; warm accents are small and scattered.

**Rain and weather variants.**

| Variant | What changes |
|---|---|
| Soft rain (default) | Dark wet pasture, rain rings on the canal, dripping hedgerows |
| Downpour | Ruts and towpath fill with muddy puddles, lock gates weep, market stall canvas sags |
| Clearing | Patches of warm light on freed brick and tile, steam rising from damp fields and bottle-kiln yards |
| Canal mist | Low mist over water and towpaths, bridge arches half hidden, church spire visible above |

---

## 5. North biome (Yorkshire mill towns and moors, Cumbria fells)

**Grounding in v67 (current build colours, not the target).** No 3D north geometry. Data packs (v67 lines 23556 and 23732): **Haworth** — "steep setted main street climbing to the church", "heather moor horizon behind the parsonage"; **Hebden Bridge** — "gritstone mill under stacked terraces", "canal wharf under the valley road", over-under terraces; **Whitby** — "abbey silhouette on the cliff over red pantiles", swing bridge, `SAND_FINE`; **Grasmere** — whitewashed cottages, fell barn; **Honister** — slate mine adits, hairpin road; **Keswick** — moot hall, lake shore with fells. County identities: Yorkshire "mill towns, moors, harbour"; Cumbria "fells, lakes, passes". `PLACE_AUTHENTICITY.md`: "Sal/Jess/Ruth home turf must not look like Sussex with chimneys added."

| ID | Prefab | Footprint (m) | Layers / shapes | Grey → liberated | Variants | Liberation tell | Merge / draw calls |
|---|---|---|---|---|---|---|---|
| NORTH-01 | Gritstone terrace, 2-storey | 4.5–5.5 × 7.5; eaves 5.4, ridge 7.0 | Stone body, heavy stone-slate roof, stone lintels and sills, small timber sashes, chimney with 2 pots, door onto street | gritstone `#58647c` → `#8d826c`; stone slate `#404a5e` → `#5d6262` | plain; attic taking-in door; painted lintel | Lintel paint, lit windows, chimney smoke | M-ARCH; windows M-GLOW (+0) |
| NORTH-02 | Over-under terrace (hillside) | 5.0 × 8.0; 3 levels on slope | Lower house entered from low side, upper from high side, external stone stair with iron rail | as NORTH-01; rail `#282f3d` → `#35413e` | stair left; stair right | Terrace gas lamps relit (existing pack quest) | M-ARCH; lamps M-GLOW (+0) |
| NORTH-03 | Back-to-back / mill terrace module | 4.5 × 6.5 | Plain soot-dark brick, shared rear wall, yard door, chimney with pots, yard washing line | brick `#393f50` → `#70493d`; washing `#6a7996` → `#a59e8c` | cellar door; shared outside privy block | Washing out when freed; windows lit | M-ARCH; washing M-FREE; windows M-GLOW (+0) |
| NORTH-04 | Mill with chimney | mill 30 × 14, 4–5 storeys (14–18 tall); chimney Ø3 base, 30–40 tall | Long mill block, regular small-paned windows, loading door and timber hoist, steam engine house, tapering square or round chimney with iron bands and corbelled cap | mill stone `#535f76` → `#857c68`; chimney `#3b4253` → `#744c3f`; windows: shared window light | stone mill; brick mill; sawtooth weaving shed; wheel pit + water wheel (Hebden); clock tower | **Mill windows lit** (bible §5.3); chimney smoke and engine-house steam return | M-ARCH; distant chimney M-BACK; windows M-GLOW; smoke M-SMOKE (+0) |
| NORTH-05 | Chapel | 12 × 8, eaves 6, ridge 8.5 | Stone body, tall round-headed windows, pediment gable, small porch, railings | stone `#5c6a83` → `#928a76` | pediment; plain | Windows warm | M-ARCH; windows M-GLOW (+0) |
| NORTH-06 | Dry-stone wall segment | 3.0 long × 0.6–0.8 wide × 1.2–1.5 high | Battered irregular courses, through-stones, coping stones on edge | limestone `#697894` → `#a29d8d`; gritstone `#56637a` → `#8a806d` | limestone; gritstone; tumbled gap (grey) | Gaps repaired ≥0.6 | M-PROP (+0) |
| NORTH-07 | Stone stile / squeeze stile | 1.0 × 0.8 × 1.2 | Step-through stones or timber ladder stile | stone `#56637a` → `#8a806d`; timber `#3b4354` → `#655540` | step; squeeze; ladder | Repaired | M-PROP (+0) |
| NORTH-08 | Moorland ground patch | tile 8 × 8 | Heather clumps, rough grass tufts, peat hags, boulders | heather `#3e465b` → `#675566`; moor grass `#444e61` → `#6d6847`; peat `#2b313f` → `#4a3e33`; rock `#525e76` → `#7f7b70` | heather-dominant; grass-dominant; cut peat; burnt patch (grey) | Heather colour returns, still muted | M-GROUND (+0) |
| NORTH-09 | Moor waymark post / oil lamp | 0.2 × 0.2 × 1.6 | Stone or tarred timber post, painted band, or paraffin lantern on hook | post `#525e74` → `#857a62`; lamp: shared gas light | post; oil lamp | Waymark lamps lit (Haworth quest) | M-PROP; lamp M-GLOW; halo M-HALO (+0) |
| NORTH-10 | Fell barn | 10 × 6, eaves 3.2, ridge 5.0 | Stone barn, large cart door, slit vents, stone-slate roof | stone `#5e6c86` → `#938d7c`; door `#373e4e` → `#5f4e3c` | lean-to; ruined; slate-mine store (Honister) | Doors open, lantern lit | M-ARCH; lantern M-GLOW (+0) |
| NORTH-11 | Whitewashed cottage (Cumbria) | 7 × 6; 2 storey | Rubble body with limewash, green-grey slate roof, small timber windows, chimney | wash `#7384a3` → `#b3ad9c`; slate `#3a4356` → `#505b5c` | porch; attached byre | Limewash brightens and warms | M-ARCH; windows M-GLOW (+0) |
| NORTH-12 | Fell slope / ridge backdrop | chunk 40–80 wide | Rounded ridges, scree, slate waste tips where true, climbing stone walls | fell grass `#455164` → `#65704e`; scree `#535f76` → `#807c71` | rounded fell; crag; slate tip | Usually stays muted backdrop | M-BACK (+0) |
| NORTH-13 | Packhorse bridge | span 8–12, width 2.0 | Single stone arch, low parapets or none | stone `#59667f` → `#8d8572` | single; double arch; stone or iron railway viaduct as distant backdrop | Parapet repaired | M-ARCH; distant viaduct M-BACK (+0) |
| NORTH-14 | Pantile roof module (Whitby) | fits house | Double-curve clay pantiles, ridge tiles, chimney stacks | `#454c60` → `#8a5846` | plain; patched with darker tiles | Weathered clay colour returns | M-ARCH (+0) |
| NORTH-15 | Canal wharf and mill coal yard | wharf 8 × 3; coal heap 3 × 2 × 1.2 | Stone wharf coping, mooring rings, hand crane, narrow-gauge coal tubs, coal heap, horse cart with wool bales; mill-town tram rail uses TOWN-16 | wharf `#535f76` → `#827c6d`; tubs `#2f3545` → `#4a4540`; coal `#212633` → `#2f3235`; bales `#546077` → `#8a7c64` | wharf; coal yard; mill yard with dray | Bales stacked, yard lamp lit, steam from yard engine | wharf M-GROUND; props M-PROP; lamp M-GLOW (+0) |

**Ground materials (north).** Moor and fell as NORTH-08 and NORTH-12.

| Material | Grey | Liberated | Notes (all merged into M-GROUND unless noted) |
|---|---|---|---|
| Setts (steep streets) | `#485368` | `#706c60` | Water runs down channels; heavy sheen |
| Gritstone flags | `#535f76` | `#837c6c` | Soot and moss in joints |
| Canal wharf stone | `#535f76` | `#827c6d` | Oil-dark streaks near crane |

**Variation rules.** Stone shifts per district: warm-grey gritstone in Yorkshire, paler limestone in Cumbria, blue-grey slate roofs. Terrace rows step up slopes in 0.3–0.6 m increments. Chimney stacks every 1–2 houses. Moor horizon stays visible beyond town edges where the district brief says so.

**Sky and accents.** Grey: zenith #283442, horizon #4b5968, fog #3b4857; mill smoke merges into cloud. Liberated: zenith #3c4a5a, horizon #c0967f, fog #64656a. Accents: rows of lit mill windows and gas lamps climbing the hillside terraces; moor waymark oil lamps as isolated points. Moor and fell heather stays muted.

**Rain and weather variants.**

| Variant | What changes |
|---|---|
| Driving rain (default) | Horizontal slanted rain, water running down steep setts, dark wet gritstone and dry-stone walls |
| Industrial drizzle | Soot-dark rain streaks below mill windows, engine-house steam, smoke flattened by wind |
| Clearing | Mill windows and chimney tops catch warm low light; pantiles and slate glisten |
| Fell mist | Moor and upper fells hidden in bands; waymark lamps guide the eye; walls fade in steps. Light winter sleet only where a county brief allows it |

---

## 6. Cross-biome reuse matrix

| Shared kit (build once) | Pier | Town | Shires | North |
|---|---|---|---|---|
| House body + pitched roof + chimney pots | seafront stucco TOWN-02 | TOWN-01..05 | SHIRE-01/02 | NORTH-01..03 |
| Gas lamp / oil lantern | PIER-05, prom | TOWN-07 | TOWN-07 | TOWN-07, NORTH-09 |
| Cast-iron bench, bollard, ash bin | prom | TOWN-10..12 | market | mill yard |
| Boundary | PIER-04/06 railings | TOWN-06 | SHIRE-11/12 | NORTH-06/07 |
| Boat | PIER-12 | — | SHIRE-08 | harbour boats, NORTH-15 |
| Tram, horse cart, early motor | prom tram (TOWN-16) | TOWN-16/17 | SHIRE-15 | NORTH-15 |
| Hedge | — | TOWN-06 | SHIRE-11 | — |

Rule: kit is grammar, place is accent. A county picks its wall, roof and ground materials and its landmark prefabs from this list; it does not reskin another county's landmark set.

### Items replaced from the earlier spec

- Modern curved 6.0 m street lamp → gas lamp (TOWN-07).
- Plastic wheelie bins, black bin bags and reflective-band bollards as the default → ash bins, coal sacks and cast-iron bollards (TOWN-11/12). Wheelie bins remain available as a sparse option in section 6a.
- Default asphalt and concrete pavements → setts, cobbles and stone flags. Early tarmac is a minor 1920s–1930s option.
- Bright beach-hut and boat paints → faded period paints.
- Satellite dishes, TV aerials and alarm boxes → not part of this kit.

## 6a. Allowed modern details

Neil allows a few modern street details within the early-20th-century painterly environment. Keep them **sparse** (roughly one or two modern items in a typical view, mainly town, fewer at the pier, rare in shires and north), **unbranded**, and painted in the same muted palette with rain wear. These are permitted details. No logos, authority marks, brand colours, readable adverts or hi-vis decoration.

| Option | Footprint (m) | Grey → liberated | Where | Merge / draw calls |
|---|---|---|---|---|
| Wheelie bin | 0.6 × 0.7 × 1.05 | `#333b4b` → `#46504c` | Town yard or alley, in ones or twos | M-PROP (+0) |
| Plain signage | 0.6 × 0.45 on a 2.2 post, or wall plate | plate `#5b6982` → `#8d897c`; lettering `#2b3342` → `#3c4447` | Town and promenade direction or street signs; generic wording only | M-PROP (+0) |
| CCTV camera | 0.15 × 0.4 × 0.15, wall-mounted at 3–4 m | `#4f5b72` → `#77796f` | Occasional town corner or pier pavilion; no indicator glow that could be read as a telegraph | M-PROP (+0) |
| Plain metal pedestrian rail | 2.0 × 1.0 | `#2e3646` → `#3f4a47` | Rare town pavement edge | M-PROP (+0) |

---

## 7. Prioritised next steps (small, spec-level)

1. **Beach huts (PIER-07)** — first build, approved by CB Graphics; detail in 9.1.
2. **Pier and promenade railings with lamps (PIER-04, PIER-05, PIER-06, TOWN-07)** — first build, approved by CB Graphics; detail in 9.2.
3. **Pitched-roof terrace kit (TOWN-01 and variants)** — first build, approved by CB Graphics; detail in 9.3.
4. **Boundary kit:** front railings and low walls, shires hedgerows, north dry-stone walls.
5. **North landmark set:** mill and chimney, heather moor.
6. **Shires landmark set:** market hall, canal lock, narrowboat.
7. **Ground material set per biome**, with telegraph-readability checks at lib 0 / 0.5 / 1.
8. **Prefab palette table as data** ([grey, freed] pairs) so counties share one liberation path.

Only CB Developer mints versions. This document contains no patch.

## 8. Open questions for CB Graphics / Neil

- **LIB_COLOUR_FLOOR:** value remains unset in this spec (CB Graphics VFX and Neil).
- County identity briefs (shires, north) are parked awaiting Neil's sign-off; these prefabs are proposals for those briefs.
- Whether future counties use the Hastings per-sub-area palette lerp or the core shader. The prefabs work with either.
- Reference images /workspace/artifacts/style_ref_1.jpg and style_ref_2.jpg were listed on the lane board as not yet on the box; this spec was written from the written directions without them.

---

## 9. First-build details (approved first builds)

CB Graphics approved three first builds, in this order: **(1) beach huts, (2) pier and promenade railings with lamps, (3) pitched-roof terrace kit.** This is still a specification only.

**How to read the part lists.** All dimensions are metres in local space; positions are part centres; +y is up; the front is +z. Rotation columns map to the rx and rz fields of the existing part format; ry is 0 unless the whole prefab is turned. The roof slope signs follow the Hastings roofZ / roofX helpers. A **prism** is a triangular gable made in the same buffer (8 triangles); its y position is the base of the triangle. CB19.buildParts currently accepts box, cyl, cone and sph only, so either add the gable triangles during the bake or use two thin boxes; do not create a separate mesh for it. If the builder uses the existing core rs() roof helper, note that it writes to the core material lists, not to CB19.buildParts.

**Shared merge procedure.**
1. Generate each prefab into the named bucket.
2. Apply its placement transform and append it once to that bucket.
3. Build each bucket with CB19.buildParts using the existing shared vertex-colour material.
4. Only small parts that change state go into M-GREY or M-FREE. All three first builds share these same buckets.

### 9.1 Beach hut — PIER-07

Footprint 2.4 × 2.0, ridge about 2.6. Ridge runs front to back, so the gable faces the sea. Solid collision box 2.4 × 2.6 × 2.0. Place huts in a row with 0.2–0.6 m gaps where the site allows; never repeat the same body colour on adjacent huts.

| Colour key | Grey | Liberated | Use |
|---|---|---|---|
| hut_body | #536079 | #6f8388 | default hut body; replace with any PIER-07 lottery colour |
| hut_trim | #677692 | #a39a84 | cream-buff trim |
| hut_roof | #2f3646 | #454746 | tar felt |
| hut_plinth | #373f4f | #5b5044 | tarred timber plinth |
| hut_glass | #2d3444 | #3c4650 | dark glazing |
| hut_board | #3e4658 | #665a48 | grey-only boards |
| deckchair | #465267 | #626f68 | canvas deckchair |
| lamp_light | #35414d | #e8b77c | warm light: porch lantern and light through hut doorway |

| Hut lottery colour | Grey | Liberated |
|---|---|---|
| Buff | #6f7f9c | #afa58e |
| Dusty blue | #536079 | #6f8388 |
| Drab ochre | #566279 | #8d8060 |
| Faded russet | #505a71 | #8e6f5f |
| Sage | #505d74 | #70806c |
| Slate blue | #475369 | #5f6f7a |

Sunset light on the freed seafront: **#d9a58a** peach, with **#c9928c** rose; keep these in the lighting and sky, not in the hut paint.

| # | Part | Type | Centre x, y, z | Size x, y, z | Rotation rx, rz (rad) | Colour | Merge group |
|---|---|---|---|---|---|---|---|
| 1 | Plinth | box | 0, 0.075, 0 | 2.4, 0.15, 2 | 0, 0 | hut_plinth | M-PROP |
| 2 | Body | box | 0, 1.125, 0 | 2.2, 1.95, 1.8 | 0, 0 | hut_body | M-PROP |
| 3 | Left door leaf | box | -0.36, 1.1, 0.915 | 0.7, 1.85, 0.05 | 0, 0 | hut_body | M-PROP |
| 4 | Right door leaf | box | 0.36, 1.1, 0.915 | 0.7, 1.85, 0.05 | 0, 0 | hut_body | M-PROP |
| 5 | Door frame, left | box | -0.76, 1.12, 0.93 | 0.08, 1.94, 0.06 | 0, 0 | hut_trim | M-PROP |
| 6 | Door frame, right | box | 0.76, 1.12, 0.93 | 0.08, 1.94, 0.06 | 0, 0 | hut_trim | M-PROP |
| 7 | Door frame, head | box | 0, 2.07, 0.93 | 1.6, 0.08, 0.06 | 0, 0 | hut_trim | M-PROP |
| 8 | Left door brace | box | -0.36, 1.1, 0.95 | 0.08, 1.7, 0.03 | 0, 0.36 | hut_trim | M-PROP |
| 9 | Right door brace | box | 0.36, 1.1, 0.95 | 0.08, 1.7, 0.03 | 0, -0.36 | hut_trim | M-PROP |
| 10 | Roof, left slope | box | -0.6, 2.325, 0 | 1.402, 0.07, 2.15 | 0, 0.359 | hut_roof | M-PROP |
| 11 | Roof, right slope | box | 0.6, 2.325, 0 | 1.402, 0.07, 2.15 | 0, -0.359 | hut_roof | M-PROP |
| 12 | Ridge cap | box | 0, 2.57, 0 | 0.14, 0.06, 2.18 | 0, 0 | hut_roof | M-PROP |
| 13 | Front gable infill (triangular prism) | prism | 0, 2.1, 0.88 | 2.2, 0.45, 0.04 | 0, 0 | hut_body | M-PROP |
| 14 | Back gable infill (triangular prism) | prism | 0, 2.1, -0.88 | 2.2, 0.45, 0.04 | 0, 0 | hut_body | M-PROP |
| 15 | Side window | box | 1.14, 1.4, 0 | 0.03, 0.55, 0.45 | 0, 0 | hut_glass | M-PROP |
| 16 | Side window frame | box | 1.11, 1.4, 0 | 0.03, 0.67, 0.57 | 0, 0 | hut_trim | M-PROP |
| 17 | Front step | box | 0, 0.05, 1.12 | 1.3, 0.1, 0.3 | 0, 0 | hut_plinth | M-PROP |
| 18 | Porch lantern bracket | box | 0, 2.22, 0.96 | 0.06, 0.06, 0.12 | 0, 0 | hut_plinth | M-PROP |
| 19 | Porch lantern glass | box | 0, 2.18, 1.03 | 0.14, 0.18, 0.12 | 0, 0 | lamp_light | M-GLOW |
| 20 | Shutter board, upper | box | 0, 1.62, 0.99 | 1.65, 0.16, 0.04 | 0, 0.06 | hut_board | M-GREY |
| 21 | Shutter board, lower | box | 0, 0.72, 0.99 | 1.65, 0.16, 0.04 | 0, -0.08 | hut_board | M-GREY |
| 22 | Deckchair, folded against front wall | box | 0.95, 0.5, 0.98 | 0.25, 0.7, 0.06 | 0, 0 | deckchair | M-FREE |

Estimated triangles: **256** (M-PROP 208; M-GLOW 12; M-GREY 24; M-FREE 12), using the v67 costs of 12 per box, 20 per cone and 40 per cylinder.

**Variants and states.**
- **Boarded (grey):** default grey dressing. Remove both M-GREY boards at lib ≥0.5.
- **Peeling:** same geometry; add scrape and flake marks in the body texture. No extra parts.
- **Open hero hut:** omit the two door leaves and braces, put a dark interior card on the body texture, and show the folded deckchair (M-FREE). Freed huts show the deckchair at lib ≥0.5.
- **Grey-to-freed:** body, trim and roof interpolate together. The porch lantern stays dark glass in grey and turns **#e8b77c** when freed.
- **Collision:** one solid box; step and deckchair have no separate collision.
- **Low FX / distant:** drop door braces, window frame and lantern bracket; keep body, doors and roof.

### 9.2 Pier and promenade railings with lamps — PIER-04, PIER-05, PIER-06, TOWN-07

Railing bay length 2.0, running along x; origin at ground or deck level at the centre of the bay. Each bay has only its left post; close a run with one extra post at the far end. Adjacent bays therefore share posts. Collision: one thin solid box per bay, 2.0 × height × 0.15, so the hero cannot pass between balusters.

| Colour key | Grey | Liberated | Use |
|---|---|---|---|
| iron | #303949 | #3e504a | pier iron |
| rail | #404b5e | #59665c | handrail |
| prom_iron | #2f3746 | #3c4d47 | promenade iron |
| lamp_iron | #272d3b | #333f3c | lamp iron |
| buoy | #6a7a96 | #a99f86 | cork lifebuoy |
| lamp_light | #35414d | #e8b77c | warm light: pier, promenade and terrace gas lanterns |

Warm light: gas lanterns **#e8b77c**; pier electric festoons and globes **#dfb48a**; sunset on wet pier and promenade handrails **#d9a58a**.

**PIER-04 — pier railing, 2.0 × 1.10.**

| # | Part | Type | Centre x, y, z | Size x, y, z | Rotation rx, rz (rad) | Colour | Merge group |
|---|---|---|---|---|---|---|---|
| 1 | End post (left; next bay supplies the right) | box | -1, 0.55, 0 | 0.1, 1.1, 0.1 | 0, 0 | iron | M-PROP |
| 2 | Post finial | box | -1, 1.16, 0 | 0.13, 0.12, 0.13 | 0, 0 | iron | M-PROP |
| 3 | Handrail | box | 0, 1.06, 0 | 2, 0.07, 0.09 | 0, 0 | rail | M-PROP |
| 4 | Bottom rail | box | 0, 0.16, 0 | 2, 0.05, 0.05 | 0, 0 | iron | M-PROP |
| 5 | Upper frieze rail | box | 0, 0.85, 0 | 2, 0.04, 0.04 | 0, 0 | iron | M-PROP |
| 6 | Baluster 1 | box | -0.75, 0.61, 0 | 0.035, 0.9, 0.035 | 0, 0 | iron | M-PROP |
| 7 | Baluster 2 | box | -0.5, 0.61, 0 | 0.035, 0.9, 0.035 | 0, 0 | iron | M-PROP |
| 8 | Baluster 3 | box | -0.25, 0.61, 0 | 0.035, 0.9, 0.035 | 0, 0 | iron | M-PROP |
| 9 | Baluster 4 | box | 0, 0.61, 0 | 0.035, 0.9, 0.035 | 0, 0 | iron | M-PROP |
| 10 | Baluster 5 | box | 0.25, 0.61, 0 | 0.035, 0.9, 0.035 | 0, 0 | iron | M-PROP |
| 11 | Baluster 6 | box | 0.5, 0.61, 0 | 0.035, 0.9, 0.035 | 0, 0 | iron | M-PROP |
| 12 | Baluster 7 | box | 0.75, 0.61, 0 | 0.035, 0.9, 0.035 | 0, 0 | iron | M-PROP |
| 13 | Frieze diamond, left | box | -0.5, 0.955, 0 | 0.15, 0.15, 0.03 | 0, 0.785 | iron | M-PROP |
| 14 | Frieze diamond, right | box | 0.5, 0.955, 0 | 0.15, 0.15, 0.03 | 0, 0.785 | iron | M-PROP |

Estimated triangles: **168** (M-PROP 168), using the v67 costs of 12 per box, 20 per cone and 40 per cylinder.

**PIER-06 — promenade railing, 2.0 × 1.05.** Stands on the seawall coping (PIER-09); set its origin to the top of the coping.

| # | Part | Type | Centre x, y, z | Size x, y, z | Rotation rx, rz (rad) | Colour | Merge group |
|---|---|---|---|---|---|---|---|
| 1 | End post (left; next bay supplies the right) | box | -1, 0.525, 0 | 0.14, 1.05, 0.14 | 0, 0 | prom_iron | M-PROP |
| 2 | Post finial | box | -1, 1.11, 0 | 0.18, 0.12, 0.18 | 0, 0 | prom_iron | M-PROP |
| 3 | Handrail | box | 0, 1.01, 0 | 2, 0.07, 0.09 | 0, 0 | prom_iron | M-PROP |
| 4 | Bottom rail | box | 0, 0.16, 0 | 2, 0.05, 0.05 | 0, 0 | prom_iron | M-PROP |
| 5 | Upper frieze rail | box | 0, 0.8, 0 | 2, 0.04, 0.04 | 0, 0 | prom_iron | M-PROP |
| 6 | Baluster 1 | box | -0.75, 0.585, 0 | 0.035, 0.85, 0.035 | 0, 0 | prom_iron | M-PROP |
| 7 | Baluster 2 | box | -0.5, 0.585, 0 | 0.035, 0.85, 0.035 | 0, 0 | prom_iron | M-PROP |
| 8 | Baluster 3 | box | -0.25, 0.585, 0 | 0.035, 0.85, 0.035 | 0, 0 | prom_iron | M-PROP |
| 9 | Baluster 4 | box | 0, 0.585, 0 | 0.035, 0.85, 0.035 | 0, 0 | prom_iron | M-PROP |
| 10 | Baluster 5 | box | 0.25, 0.585, 0 | 0.035, 0.85, 0.035 | 0, 0 | prom_iron | M-PROP |
| 11 | Baluster 6 | box | 0.5, 0.585, 0 | 0.035, 0.85, 0.035 | 0, 0 | prom_iron | M-PROP |
| 12 | Baluster 7 | box | 0.75, 0.585, 0 | 0.035, 0.85, 0.035 | 0, 0 | prom_iron | M-PROP |
| 13 | Frieze panel, centre | box | 0, 0.905, 0 | 0.6, 0.15, 0.03 | 0, 0 | prom_iron | M-PROP |

Estimated triangles: **156** (M-PROP 156), using the v67 costs of 12 per box, 20 per cone and 40 per cylinder.

**Railing variants.**
- **Plain lattice:** drop the frieze ornaments; use for cheaper runs.
- **Corner:** turn the next bay 90° and scale nothing; shorten a corner bay only by scaling x, or butt two bays at one shared post.
- **Missing bay (grey only):** the complete bay geometry goes into M-FREE, so it appears at lib ≥0.6. Its collision must be handled by the level: keep the collision in place or close the gap with a temporary barrier, and do not leave an invisible wall after freeing.
- **Lifebuoy bay:** add a cork lifebuoy to PIER-06 as four small boxes forming a rough square ring, 0.6 across, centred at (0, 0.62, 0.08), colour buoy, merged into M-PROP.
- **Balusters on a budget:** a long run may replace the 7 balusters and frieze with one alpha-tested card in the shared atlas. Only do this if the shared material already supports alpha testing; otherwise keep boxes.

**PIER-05 — pier lamp, 3.6 high.** Stand on the deck just inside the railing, every 3 bays (6.0 m).

| # | Part | Type | Centre x, y, z | Size x, y, z | Rotation rx, rz (rad) | Colour | Merge group |
|---|---|---|---|---|---|---|---|
| 1 | Base plinth | box | 0, 0.12, 0 | 0.35, 0.24, 0.35 | 0, 0 | lamp_iron | M-PROP |
| 2 | Lower shaft | cyl | 0, 0.6, 0 | 0.18, 0.72, 0.18 | 0, 0 | lamp_iron | M-PROP |
| 3 | Main shaft | box | 0, 1.97, 0 | 0.1, 2.02, 0.1 | 0, 0 | lamp_iron | M-PROP |
| 4 | Ladder bar / collar | box | 0, 2.63, 0 | 0.65, 0.05, 0.06 | 0, 0 | lamp_iron | M-PROP |
| 5 | Lantern base | box | 0, 2.98, 0 | 0.34, 0.06, 0.34 | 0, 0 | lamp_iron | M-PROP |
| 6 | Lantern glass | box | 0, 3.18, 0 | 0.28, 0.34, 0.28 | 0, 0 | lamp_light | M-GLOW |
| 7 | Lantern corner -1,-1 | box | -0.15, 3.18, -0.15 | 0.035, 0.36, 0.035 | 0, 0 | lamp_iron | M-PROP |
| 8 | Lantern corner -1,+1 | box | -0.15, 3.18, 0.15 | 0.035, 0.36, 0.035 | 0, 0 | lamp_iron | M-PROP |
| 9 | Lantern corner +1,-1 | box | 0.15, 3.18, -0.15 | 0.035, 0.36, 0.035 | 0, 0 | lamp_iron | M-PROP |
| 10 | Lantern corner +1,+1 | box | 0.15, 3.18, 0.15 | 0.035, 0.36, 0.035 | 0, 0 | lamp_iron | M-PROP |
| 11 | Lantern cap | cone | 0, 3.44, 0 | 0.46, 0.18, 0.46 | 0, 0 | lamp_iron | M-PROP |
| 12 | Finial | box | 0, 3.565, 0 | 0.05, 0.07, 0.05 | 0, 0 | lamp_iron | M-PROP |

Estimated triangles: **180** (M-PROP 168; M-GLOW 12), using the v67 costs of 12 per box, 20 per cone and 40 per cylinder.

**TOWN-07 — promenade and terrace gas lamp, 4.2 high.** Same parts, taller shaft.

| # | Part | Type | Centre x, y, z | Size x, y, z | Rotation rx, rz (rad) | Colour | Merge group |
|---|---|---|---|---|---|---|---|
| 1 | Base plinth | box | 0, 0.12, 0 | 0.35, 0.24, 0.35 | 0, 0 | lamp_iron | M-PROP |
| 2 | Lower shaft | cyl | 0, 0.6, 0 | 0.18, 0.72, 0.18 | 0, 0 | lamp_iron | M-PROP |
| 3 | Main shaft | box | 0, 2.27, 0 | 0.1, 2.62, 0.1 | 0, 0 | lamp_iron | M-PROP |
| 4 | Ladder bar / collar | box | 0, 3.23, 0 | 0.65, 0.05, 0.06 | 0, 0 | lamp_iron | M-PROP |
| 5 | Lantern base | box | 0, 3.58, 0 | 0.34, 0.06, 0.34 | 0, 0 | lamp_iron | M-PROP |
| 6 | Lantern glass | box | 0, 3.78, 0 | 0.28, 0.34, 0.28 | 0, 0 | lamp_light | M-GLOW |
| 7 | Lantern corner -1,-1 | box | -0.15, 3.78, -0.15 | 0.035, 0.36, 0.035 | 0, 0 | lamp_iron | M-PROP |
| 8 | Lantern corner -1,+1 | box | -0.15, 3.78, 0.15 | 0.035, 0.36, 0.035 | 0, 0 | lamp_iron | M-PROP |
| 9 | Lantern corner +1,-1 | box | 0.15, 3.78, -0.15 | 0.035, 0.36, 0.035 | 0, 0 | lamp_iron | M-PROP |
| 10 | Lantern corner +1,+1 | box | 0.15, 3.78, 0.15 | 0.035, 0.36, 0.035 | 0, 0 | lamp_iron | M-PROP |
| 11 | Lantern cap | cone | 0, 4.04, 0 | 0.46, 0.18, 0.46 | 0, 0 | lamp_iron | M-PROP |
| 12 | Finial | box | 0, 4.165, 0 | 0.05, 0.07, 0.05 | 0, 0 | lamp_iron | M-PROP |

Estimated triangles: **180** (M-PROP 168; M-GLOW 12), using the v67 costs of 12 per box, 20 per cone and 40 per cylinder.

**Lamp notes.**
- The square main shaft can be softened with a four-sided reading and smooth normals at bake time; a cylinder would add 28 triangles. Lamp collision is a radius 0.15 capsule.
- **Festoon (PIER-05):** span 4.0 m between lamps or pavilion and entrance; 8 bulb boxes of 0.08 m along a sag of 0.35 m, merged into M-GLOW (+0). Wire is a thin line in M-PROP or omitted at distance.
- **Twin electric globe:** replace the lantern with two small globe shapes on a crossbar only for 1920s–1930s-leaning scenes; optional.
- Halo and wet ground pool go into the existing VFX halo mesh (M-HALO). No real light per lamp.
- Lamp post, lantern and railing from different prefabs merge together into **M-PROP**; all lantern glass merges into **M-GLOW**.

### 9.3 Pitched-roof terrace kit — TOWN-01 (base for TOWN-02, TOWN-04, SHIRE-01, NORTH-01/03)

Default house 5.5 wide × 8.5 deep; eaves 5.8, ridge 7.6, chimney pots to about 8.73. Ridge runs along x, parallel to the street. Origin at ground centre. Neighbouring houses touch at x = ± width/2; roofs have no side overhang so the row reads as one continuous roof.

| Colour key | Grey | Liberated | Use |
|---|---|---|---|
| brick | #444c60 | #805b4b | brick |
| slate | #323a4c | #454e56 | slate |
| pots | #475064 | #85604b | chimney pots |
| stone | #5a6780 | #8e8674 | lintels, sills, steps |
| door | #343e4f | #40594d | door |
| frame | #63718c | #9d937e | window frames |
| pipe | #272d3b | #373d3c | downpipe and gutter |
| hut_board | #3e4658 | #665a48 | grey-only boards |
| lamp_light | #35414d | #e3b57e | warm light: lit sash windows, fanlight and gas lamp on the terrace |

The street gas lamp outside the terrace throws **#e8b77c** onto the brick and wet setts.

| # | Part | Type | Centre x, y, z | Size x, y, z | Rotation rx, rz (rad) | Colour | Merge group |
|---|---|---|---|---|---|---|---|
| 1 | Main body | box | 0, 2.9, 0 | 5.5, 5.8, 8.5 | 0, 0 | brick | M-ARCH |
| 2 | Roof, back slope | box | 0, 6.7, -2.125 | 5.5, 0.12, 4.815 | -0.401, 0 | slate | M-ARCH |
| 3 | Roof, front slope | box | 0, 6.7, 2.125 | 5.5, 0.12, 4.815 | 0.401, 0 | slate | M-ARCH |
| 4 | Ridge tiles | box | 0, 7.65, 0 | 5.5, 0.12, 0.22 | 0, 0 | slate | M-ARCH |
| 5 | Left gable (triangular prism) | prism | -2.72, 5.8, 0 | 0.06, 1.8, 8.5 | 0, 0 | brick | M-ARCH |
| 6 | Right gable (triangular prism) | prism | 2.72, 5.8, 0 | 0.06, 1.8, 8.5 | 0, 0 | brick | M-ARCH |
| 7 | Chimney stack | box | -2.45, 7.55, 0 | 0.6, 1.5, 0.9 | 0, 0 | brick | M-ARCH |
| 8 | Chimney cap | box | -2.45, 8.33, 0 | 0.72, 0.08, 1.02 | 0, 0 | stone | M-ARCH |
| 9 | Chimney pot 1 | cyl | -2.45, 8.55, -0.25 | 0.16, 0.36, 0.16 | 0, 0 | pots | M-ARCH |
| 10 | Chimney pot 2 | cyl | -2.45, 8.55, 0 | 0.16, 0.36, 0.16 | 0, 0 | pots | M-ARCH |
| 11 | Chimney pot 3 | cyl | -2.45, 8.55, 0.25 | 0.16, 0.36, 0.16 | 0, 0 | pots | M-ARCH |
| 12 | Front gutter | box | 0, 5.72, 4.35 | 5.5, 0.1, 0.1 | 0, 0 | pipe | M-ARCH |
| 13 | Downpipe | box | 2.63, 2.85, 4.32 | 0.08, 5.7, 0.08 | 0, 0 | pipe | M-ARCH |
| 14 | Damp-course plinth | box | 0, 0.25, 4.27 | 5.5, 0.5, 0.04 | 0, 0 | pipe | M-ARCH |
| 15 | Door | box | -1.55, 1.05, 4.29 | 0.95, 2, 0.06 | 0, 0 | door | M-ARCH |
| 16 | Door surround, left | box | -2.08, 1.15, 4.3 | 0.1, 2.3, 0.08 | 0, 0 | frame | M-ARCH |
| 17 | Door surround, right | box | -1.02, 1.15, 4.3 | 0.1, 2.3, 0.08 | 0, 0 | frame | M-ARCH |
| 18 | Door surround, head | box | -1.55, 2.35, 4.3 | 1.16, 0.12, 0.08 | 0, 0 | frame | M-ARCH |
| 19 | Fanlight | box | -1.55, 2.17, 4.3 | 0.95, 0.22, 0.05 | 0, 0 | lamp_light | M-GLOW |
| 20 | Doorstep | box | -1.55, 0.075, 4.43 | 1.15, 0.15, 0.36 | 0, 0 | stone | M-ARCH |
| 21 | Ground window frame | box | 1.05, 1.55, 4.28 | 1.61, 1.81, 0.06 | 0, 0 | frame | M-ARCH |
| 22 | Ground window glass | box | 1.05, 1.55, 4.315 | 1.45, 1.65, 0.03 | 0, 0 | lamp_light | M-GLOW |
| 23 | Ground window glazing bar, horizontal | box | 1.05, 1.55, 4.335 | 1.45, 0.045, 0.025 | 0, 0 | frame | M-ARCH |
| 24 | Ground window glazing bar, vertical | box | 1.05, 1.55, 4.335 | 0.045, 1.65, 0.025 | 0, 0 | frame | M-ARCH |
| 25 | Ground window sill | box | 1.05, 0.605, 4.36 | 1.73, 0.08, 0.18 | 0, 0 | stone | M-ARCH |
| 26 | Upper left window frame | box | -1.45, 4.25, 4.28 | 1.21, 1.71, 0.06 | 0, 0 | frame | M-ARCH |
| 27 | Upper left window glass | box | -1.45, 4.25, 4.315 | 1.05, 1.55, 0.03 | 0, 0 | lamp_light | M-GLOW |
| 28 | Upper left window glazing bar, horizontal | box | -1.45, 4.25, 4.335 | 1.05, 0.045, 0.025 | 0, 0 | frame | M-ARCH |
| 29 | Upper left window glazing bar, vertical | box | -1.45, 4.25, 4.335 | 0.045, 1.55, 0.025 | 0, 0 | frame | M-ARCH |
| 30 | Upper left window sill | box | -1.45, 3.355, 4.36 | 1.33, 0.08, 0.18 | 0, 0 | stone | M-ARCH |
| 31 | Upper right window frame | box | 1.05, 4.25, 4.28 | 1.21, 1.71, 0.06 | 0, 0 | frame | M-ARCH |
| 32 | Upper right window glass | box | 1.05, 4.25, 4.315 | 1.05, 1.55, 0.03 | 0, 0 | lamp_light | M-GLOW |
| 33 | Upper right window glazing bar, horizontal | box | 1.05, 4.25, 4.335 | 1.05, 0.045, 0.025 | 0, 0 | frame | M-ARCH |
| 34 | Upper right window glazing bar, vertical | box | 1.05, 4.25, 4.335 | 0.045, 1.55, 0.025 | 0, 0 | frame | M-ARCH |
| 35 | Upper right window sill | box | 1.05, 3.355, 4.36 | 1.33, 0.08, 0.18 | 0, 0 | stone | M-ARCH |
| 36 | Upper rear window frame | box | 0, 4.25, -4.28 | 1.16, 1.56, 0.06 | 0, 0 | frame | M-ARCH |
| 37 | Upper rear window glass | box | 0, 4.25, -4.315 | 1, 1.4, 0.03 | 0, 0 | lamp_light | M-GLOW |
| 38 | Upper rear window glazing bar, horizontal | box | 0, 4.25, -4.335 | 1, 0.045, 0.025 | 0, 0 | frame | M-ARCH |
| 39 | Upper rear window glazing bar, vertical | box | 0, 4.25, -4.335 | 0.045, 1.4, 0.025 | 0, 0 | frame | M-ARCH |
| 40 | Upper rear window sill | box | 0, 3.43, -4.36 | 1.28, 0.08, 0.18 | 0, 0 | stone | M-ARCH |
| 41 | Boards across ground window, 1 | box | 1.05, 1.85, 4.38 | 1.65, 0.15, 0.04 | 0, 0.04 | hut_board | M-GREY |
| 42 | Boards across ground window, 2 | box | 1.05, 1.25, 4.38 | 1.65, 0.15, 0.04 | 0, -0.05 | hut_board | M-GREY |
| 43 | Window box | box | 1.05, 0.52, 4.41 | 1.3, 0.2, 0.22 | 0, 0 | door | M-FREE |
| 44 | Window box plants | box | 1.05, 0.67, 4.41 | 1.2, 0.14, 0.16 | 0, 0 | deckchair | M-FREE |

Estimated triangles: **604** (M-ARCH 496; M-GLOW 60; M-GREY 24; M-FREE 24), using the v67 costs of 12 per box, 20 per cone and 40 per cylinder.

**Optional bay (replaces the ground window parts when used).**

| # | Part | Type | Centre x, y, z | Size x, y, z | Rotation rx, rz (rad) | Colour | Merge group |
|---|---|---|---|---|---|---|---|
| 1 | Bay base | box | 1.05, 0.4, 4.55 | 2.1, 0.8, 0.6 | 0, 0 | brick | M-ARCH |
| 2 | Bay front glass | box | 1.05, 1.6, 4.83 | 1.3, 1.6, 0.05 | 0, 0 | lamp_light | M-GLOW |
| 3 | Bay left side | box | 0.05, 1.6, 4.53 | 0.1, 1.6, 0.6 | 0, 0 | frame | M-ARCH |
| 4 | Bay right side | box | 2.05, 1.6, 4.53 | 0.1, 1.6, 0.6 | 0, 0 | frame | M-ARCH |
| 5 | Bay centre mullion | box | 1.05, 1.6, 4.87 | 0.06, 1.6, 0.05 | 0, 0 | frame | M-ARCH |
| 6 | Bay roof | box | 1.05, 2.48, 4.57 | 2.25, 0.16, 0.7 | 0, 0 | slate | M-ARCH |

Estimated triangles: **72** (M-ARCH 60; M-GLOW 12), using the v67 costs of 12 per box, 20 per cone and 40 per cylinder.

**Kit variations.**

| Variant | Change from the base | Colours |
|---|---|---|
| Narrow / wide terrace | Scale body, roof and gutters in x to 5.0–6.5 m; move doors and windows with the facade but keep their own sizes | as base |
| Clay-tile roof | Same roof geometry, tile texture | tile `#42495c` → `#7a5846` |
| Boarded house | Include M-GREY boards; ground window dark | boards `#3e4658` → `#665a48` |
| Shires cottage SHIRE-01 | Roof rise to about 2.2 m for a steeper 40° feel; two end chimneys | brick `#454c60` → `#845a48`; tile `#41485b` → `#7c5644` |
| Northern gritstone NORTH-01 | Width 4.5–5.5, depth 7.5; thicker roof slabs 0.20; no bay by default | gritstone `#58647c` → `#8d826c`; stone slate `#404a5e` → `#5d6262` |
| Northern brick mill terrace NORTH-03 | Width 4.5, depth 6.5; plain facade, no bay | brick `#393f50` → `#70493d` |
| Shopfront TOWN-03 | Replace door and ground window with fascia, glazing and awning | see TOWN-03 |

- **Chimneys:** one stack sits on the left party wall and is shared visually with the neighbour; add a second stack only on the last house of a row. Smoke socket at the top of the middle chimney pot.
- **Hidden faces:** omit party-wall faces between adjoining houses and rear detail below neighbouring roofs where hidden, to save triangles.
- **Windows:** about half of the windows are lit when freed (seeded); unlit windows stay in M-ARCH as dark glass. A lit window switches from dark glass to **#e3b57e** in M-GLOW. Do not light every window.
- **Collision:** one solid box for the body; add the bay as part of the same footprint or a second box.
- **Low FX / distant:** remove glazing bars, downpipe and window box; reduce chimney pots to one box per stack.
- **Lib swaps:** boards disappear at lib ≥0.5; window box appears at lib ≥0.6.

**First-build acceptance check.** Capture grey and freed views from the same camera for each of the three builds; confirm grey is cold blue-grey, freed is warmer but muted, warm accents appear only where allowed, telegraphs remain readable, and the renderer draw-call count does not rise per prefab.

---

## 10. Changelog

- **30 Dec 2026 — style alignment:** added the **Style target** section for the early-20th-century rainy, painterly direction, including palette, wet surfaces, atmospheric depth and painterly procedural rendering.
- Rewrote all prefab and ground palettes: grey is now cold blue-grey; liberated is warmer and a little richer but still muted. Added LIB_COLOUR_FLOOR as an unset named variable.
- Converted prefabs to period forms: gas lamps, Edwardian pier ironwork and kiosks, brick terraces with chimney pots, trams, horse carts, early motors, mill chimneys and canal works. Added six prefabs: PIER-13/14, TOWN-16/17, SHIRE-15 and NORTH-15.
- Added merge-group and draw-call notes to every prefab, plus rain and weather variants and sky and accent notes for each biome.
- Added build-ready part lists, merge groups and colours for the three approved first builds (section 9).
- **30 Dec 2026 — allowed modern details:** after Neil's update relayed by CB Graphics, added section 6a for sparse, unbranded wheelie bins, signage, CCTV cameras and similar details in the same palette. These are no longer treated as anachronisms. The wardrobe revision concerns characters and does not change these environment prefabs.
- 2026-12-30: Added section 0a, kit ownership. Props owns houses and terraces, street furniture, lamps, railings and vehicles. Biomes owns beach huts, landmarks, materials and composition.
