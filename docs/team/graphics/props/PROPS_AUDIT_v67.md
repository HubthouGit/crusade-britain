# Props & houses audit — v67 (CB Graphics Props)

Lane: CB Graphics Props, reporting to CB Graphics (lead). Date: 30 Dec 2026.
Status: audit and notes only. Stopped on Neil's order (via CB Graphics) after the plan, this audit and KIT_LIST.md. No kit code, patches, scratch builds or new screenshots were made.

## 0. What was audited

| File | SHA-256 | Role |
|---|---|---|
| `/workspace/cb-repo/game/Crusade_Britain_v67_HUDTidy.html` | `84b3f09d…d119` | Latest minted build in the repo (v67). Read only, unchanged. |
| `/workspace/cb-repo/game/Crusade_Britain_v66_EnemyVoice.html` | `45de714e…d600` | Previous build. Unchanged. |
| `/workspace/cb-graphics/world/v67-rebase/cb_world_patch_on_v67.html` | `78e275db…3778` | World's v67 + liberation-fix + junction trim. The base named for this lane. |

v67 is the latest build: `cb-repo/game` holds v63–v67, and the other v67-sized HTML files on the box are lane copies or proposals. The rebase differs from v67 only in the v22 `street()` block and in v29 `patchMaterial` (it chains the core liberation shader). Everything else is the same code, shifted by +43 lines after line ~5823. **Line numbers below are v67 lines; the rebase line is given where it differs.** The core game is minified onto line 4512, so core items are cited by function name on line 4512, with the pretty-printed line from `work/pretty/s120.js` for navigation.

Scope note: kerbs, junctions and `street()` belong to World. They appear here only as notes (§6). Biomes owns future-county prefabs and composition.

## 1. Houses

**Zone 1 (St Leonards), core, line 4512.**
- `hh(n, t, e, i, s, r, a, o)` (pretty 21838) builds one house. It is **not a plain box**:
  - Body box in `brick` or `stucco`, with a per-house tint.
  - Eaves strip and a dark plinth strip.
  - **Pitched roof**: `rs()` (pretty 21683) builds a triangular prism, ridge along local x, default rise 1.9 m (`roofH`).
  - One chimney stack with a cap and **two pots**.
  - Ground floor: a projecting bay with a small roof, or a shopfront (dark glass, fascia, sign quad from the `sign` atlas).
  - Door with a glazed panel; on houses, a gabled porch on two posts.
  - Upper windows from `Bd()` (pretty 21829): frame, glass (lit `glassLit` with 42% chance, else `glassDark`), a cross of glazing bars, and a sill. The boarded Broken House (`boarded: true`) gets boards on one window.
  - 40% chance of a small sphere on the wall (0.42 m, colour 0xcac6b2; what it represents is not labelled in the code).
  - A thin vertical cylinder at one end, which reads as a downpipe.
- `yi()` (pretty 21904) lays rows along x, house widths 6–8.5 m. `Qd()` (pretty 21932) lays rows along z.
- Rows placed (pretty 21942–21959):
  - Norman Road brick rows, 2 floors, 8–10.5 m.
  - The Broken House at (-61, -20).
  - Grand Parade stucco, 4 floors, 13–16.5 m.
  - Warrior Square stucco and brick rows, 3–4 floors.
- **Plain blocks:** two Mercatoria back blocks are plain brick boxes with prism roofs and no facade detail: `wt("brick", -62, 4.5, 7, 20, 9, 34 …)` and `wt("brick", -18, 4.5, 7, 48, 9, 34 …)` (pretty 21947–21950). The edge blocks `wt("brick", -76, 6, -26, 6, 12, 60 …)` and `wt("stucco", 76, 7, 42, 6, 14, 40 …)` are also plain.
- All of these parts are baked into the core per-material merged meshes (`$e` → `Kx`, pretty 22164), so they cost no extra draw calls and receive the core liberation shader `Zx`.
- Collision: house rows are covered by `jt()` rectangles (pretty 21961–21974).

**Extra facade windows, v22 overlay.** Lines 5885–5892 in v67 (5928–5935 in the rebase) add flat window quads with curtain halves on the Norman Road facade (z −29.85) and the Grand Parade facade (z 36.15). They are merged into the v22 `parts` mesh, which uses `heroMesh.mat` (see §4 on liberation).

**Hastings Old Town (Zone 2), v29 district overlay, script at line 16306.**
- `cottage()` (v67 ~16497, rebase 16540) builds weatherboard or flint cottages with pitched slab roofs, a chimney, a door with a step, and windows. `netShop()` builds net shops (Biomes' item).
- Colours come from per-sub-area `[grey, freed]` palettes (`palette()`, ~16418–16426). This is the model Biomes follows.

**Broken House repair (v20 overlay, script at 4703).** Gameplay and DOM for the Broken House on Norman Road. The mesh is the core `hh()` call above.

**Comparison with the docs and style:**
- MODELLING_HOUSES §3.1/§5 asks for party-wall chimney rhythm, ridge tiles, door steps, sash proportions, canted bays, soot-stained brick and slate.
- v67 already has pitched roofs, chimneys with pots, bays, porches and barred windows. The gaps are:
  - No ridge tile strip, door step or sash meeting-rail detail.
  - Chimneys sit mid-roof (`e * 0.28` along the frontage), not on party walls.
  - Bays are square boxes, not canted.
  - The Mercatoria back blocks and edge blocks are blank.
  - Soot and slate look depend on World's atlas. World's style scratch (`cb-graphics/world/style/`) retunes brick to soot-stained and roofs to blue-grey slate, but it is not in the rebase base.
- STYLE_DIRECTION wants slate blue-grey roofs and soot-stained brick. In the v67 screenshots the roofs read warm brown and the brick warm red. That is partly the liberation bug, which the rebase fixes, and partly the palette.
- Biomes' approved terrace first build (PREFAB_SPECS_WAVE1 §9.3, TOWN-01) already gives a part list: ridge tiles, party-wall stack with 3 pots, gutter and downpipe, plinth, door surround, fanlight, doorstep, sash bars, grey-only boards, freed-only window box. Our kit should follow it rather than invent a second terrace (see KIT_LIST.md).

## 2. Street furniture and props

**Core, line 4512 (liberation-shaded, merged):**
- **Lamps** `ls()` (pretty 21977): a 4.6 m pole, a horizontal bracket arm, a `glassLit` sphere head, and a dark ground quad. It is a modern bracket lamp, not a gas lantern. Placed on Grand Parade (z 37.5, every 15 m), both sides of Norman Road, Warrior Square, London Road and Mercatoria (pretty 21985–21991). Head positions go into `cl`, which feeds one points mesh of lamp glows (pretty 22210–22220). Lamp glow and halos belong to Lighting/VFX.
- **Bins** `cs()` (pretty 21993): a box body plus a lid, 7 placed.
- **Hedges and low walls** on Norman Road (pretty 22003–22011). Hedgerows are Biomes' item for future counties; the current Norman Road hedges are noted only.
- **Postbox** at (50.5, 37.5): cylinder, dome, slot (pretty 22043–22045).
- **Phone box / kiosk** at (65.5, 37.5) (pretty 22046–22050).
- **Bus shelter** at (0, 37.5) with a "BUS STOP" sign (pretty 22051–22056).
- **Street-name and direction signs** `Un()` from the sign atlas: NORMAN ROAD, MERCATORIA, WARRIOR SQUARE, GRAND PARADE, LONDON ROAD, HASTINGS PIER, STATION / LONDON, BUS STOP, plus shop names (pretty 21502–21514, placements ~22057–22065).
- **Market stalls** `zd()` in Mercatoria (pretty 22070–22078), plus the barricade group (pretty 22080–22093).
- **Railings** `Qs()` around Warrior Square (pretty 22096–22112).
- Bandstand, statue, trees, prom rail and pier silhouette follow (pretty 22113–22160).

**v21 overlay, script at line 5140.** "environment dressing" at line 5456, props from line 5458:
- Postbox at (-24, -26).
- Phone box at (8, 44).
- Bus shelter at (-8, 46.5).
- 6 benches.
- Bollards along z 41.5 every 12 m, with pale tops.
- 6 bins (cylinder + lid).
- Rounded hedges.
- Street-name plates `namePlate()` and the Bottle Alley arch (line ~5496).
- All merged into one `envMesh` (line 5503) with the beach parts. The lamp halos, pools and streaks are a separate additive mesh ("lamp grammar", line 5433; VFX).

**Modern details:** there is **no CCTV** anywhere in v67 (no "cctv" string). Bins are plain boxes or cylinders, not wheelie bins. Signage is generic text on the sign atlas, with no brands seen.

**Comparison:**
- STYLE_DIRECTION and Biomes §6/§6a make gas lamps, cast-iron bollards and ash bins the period default. Modern bracket lamps, reflective-band bollards and plastic bins become sparse modern details.
- v67's lamps are bracket lamps, and its bollards have pale tops.
- Every prop needs a grey and a freed look. Core props get the liberation shader. Overlay props do not (see §4).

## 3. Vehicles

- **Core cars** `vl()` (line 4512, pretty 22013): a box body, a glass cabin, a roof, 4 cylinder wheels and a light strip, with a 7-colour palette `jd`. 6 are parked on Norman Road, 6 on Grand Parade, and 2 on London Road (pretty 22025–22042). Each adds a collision rectangle.
- **v23 extras, script at line 6275** (header: "Everything modern: generic 2020s vehicles"):
  - `car()` builds a crossover, an EV with a green plate flash, a police Battenburg estate, and an SUV/hatch.
  - Also a delivery scooter with a top box (Mercatoria) and 2 e-bikes at the prom rail.
  - `CB23Vehicles` is at v67 line 6289 (rebase 6332).
  - No badges. One merged mesh.
  - These sit **in addition to** the core cars, so Zone 1 has two vehicle generations.
- **Hastings:** a parked EV hatchback and a delivery scooter (v67 line 16815, rebase 16858).
- **No vans** are built anywhere. There is no panel van, tram, cart or early motor.
- **Comparison:**
  - MODERN_VEHICLES.md specifies the 2020s fleet, including a panel van.
  - The locked style is period. The settled direction is period-feel streets with a few unbranded modern details.
  - The police Battenburg markings are an authority-style livery. Flag for CB Graphics: keep, mute or drop. No decision taken here.
  - Vehicles have no liberation tell of their own beyond the shader, and the v23 mesh uses `heroMesh.mat` (§4).

## 4. Liberation (grey and freed) for props

- The core shader `Zx` is applied to the core materials `mi` except `sea` (line 4512, pretty 21600). Core houses, lamps, bins, cars, signs and railings therefore go grey per area.
- The rebase restores this in the default build by chaining `prevCompile` in v29 `patchMaterial` (rebase 19595). v67 itself does not contain that fix.
- **Overlay props are built with `heroMesh.mat`**: v21 `envMesh` (line 5503), v22 street and window meshes, and v23 vehicles. `heroMesh.mat` is a clone of `uh` (pretty 22224), a vertex-colour MeshStandardMaterial with no map.
- `Zx` is never applied to `uh`. v29 `tuneMaterials` only patches mapped materials and window materials.
- So, as far as the code shows, the v21 props (postbox, benches, bollards, bins, plates), the v22 facade windows and the v23 vehicles **do not get the per-area grey→colour shader**. They only change through the global grade. This was checked in code only, not in a screenshot.
- Existing per-object liberation hooks in the core (line 4512): awnings `th` lerp grey→colour, and debris `Yd` is hidden at amount ≥ 0.65 (pretty 23374–23378). No street prop uses these hooks.
- `LIB_COLOUR_FLOOR` (Biomes) is unset and belongs to VFX/Neil. Nothing here sets it.

## 5. Gaps and problems, ranked

| Rank | Finding | Where | Owner / overlap |
|---|---|---|---|
| P1 | Overlay-built props, v22 facade windows and v23 vehicles use `heroMesh.mat`, which has no liberation shader, so they likely stay coloured in grey areas (code reading only). | v21 line 5503, v22, v23 line 6289 | Props for its own kits; World owns the material; flag to World |
| P1 | Houses lack the terrace kit details: ridge tiles, door steps, party-wall chimneys, canted bays. The Mercatoria back blocks and edge blocks are blank boxes. | core `hh()` line 4512; pretty 21947–21950 | Props |
| P1 | Street lamps are modern bracket lamps (`ls()`), not gas lamps. Biomes' TOWN-07 gas lamp part list exists. | line 4512, pretty 21977 | Props (mesh only; lights Lighting, halos VFX) |
| P2 | Two vehicle sets coexist: core boxy cars `vl()` plus v23 modern fleet. No vans, trams, carts or early motors. Police Battenburg livery needs a decision. | line 4512; v23 script 6275 | Props; livery decision for CB Graphics |
| P2 | No CCTV. Bins and bollards are modern-plain. Period defaults (ash bins, cast-iron bollards) are missing. | v21 5458+ | Props |
| P2 | Roofs read warm brown and brick warm red against the slate/soot target. Depends on World's atlas retune and the liberation fix. | core materials; World style scratch | World (materials) |
| P3 | Houses vary by tint and random bay/shop, but there is no seeded "no two neighbours match" check, and roof colour does not run in 1–3s. | `yi()`/`hh()` | Props |
| P3 | Draw calls: World measured 55 on its patch. Any kit swap must stay merged into existing buckets. | world/NOTES.md | All |

## 6. Notes for World (kerbs, pavements, markings) — no patches from this lane

- v22 `street()` (v67 ~5824) builds roads, pavements, kerbs, edge lines, centre dashes, drains and manholes. World's rebase trims these at junctions and adds a 6 mm offset on vertical roads.
- Zebra crossings with dropped kerbs: v67 5857–5863 (rebase 5900–5906).
- **Silence-arena markings at v67 5864–5865 (rebase 5907–5908) are do-not-touch.**
- The v22 street and marking meshes use `heroMesh.mat`, so the §4 liberation point may apply to road markings too. For World to check.
- Promenade tactile strips (v67 ~5866+) are World's.

## 7. Overlaps with other lanes

- **World:** liberation fix (in the rebase), atlas soot/slate/setts, streets, junctions, markings, and the material used by overlay props.
- **Lighting:** lamp and window lights, grade.
- **VFX:** lamp halos, smoke from chimneys, liberation wave, colour floor.
- **Biomes:** future-county prefabs. Its §9.2 (railings, lamps) and §9.3 (terrace) part lists and palettes are the agreed input for our kits. See KIT_LIST.md for the split.
- **Biomes audit wording:** BIOME/PREFAB text calls the Zone 1 roof a "slab roof (`rs("slate")`)". The code shows `rs()` is a triangular prism, i.e. a pitched roof, and the screenshots agree. Minor, for Biomes.

## 8. Screenshots

None were taken by this lane (stop order). Existing shots from other lanes, on v67 copies:
- `/workspace/cb-biomes/shots/default-town-norman-grey.png` and `-liberated.png`
- `/workspace/cb-graphics/world/shots/after_800x360_junction.png`

They show pitched roofs, chimneys, the bracket lamps, the zebra crossing and modern vehicles.

## 9. Working files

`/workspace/cb-graphics/props/work/` holds read-only copies (`v67_readonly_copy.html`, `base_world_rebase_copy.html`), extracted scripts and prettier output used for reading. None of it is a deliverable.
