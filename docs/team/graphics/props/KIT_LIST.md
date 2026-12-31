# KIT_LIST — CB Graphics Props kit names for Biomes

Lane: CB Graphics Props. Date: 30 Dec 2026. Status: names and mapping only, for agreement with Biomes. **No kit code was written** (Neil's stop order via CB Graphics). The "v67 today" column points to the audit, `PROPS_AUDIT_v67.md`.

## Note for later: agreed split with CB Graphics Biomes

- **Input:** `/workspace/cb-biomes/PREFAB_SPECS_WAVE1.md` §9 part lists (§9.2 railings and lamps, §9.3 pitched-roof terrace kit) and its grey/freed hex palettes. Respect its `LIB_COLOUR_FLOOR` variable, which is unset and belongs to VFX/Neil.
- **Ours (Props):**
  - The terrace and house kit, including the pitched-roof terrace first build that CB Graphics approved.
  - Street furniture: gas lamps, promenade and pier railings, bins, unbranded signage, CCTV, benches, post boxes.
  - Vehicles: the existing modern vans, plus trams, carts and early motors. All generic, no badges.
- **Theirs (Biomes), not specced here:** beach huts, the pier deck, kiosks and pier ironwork (other than the railings), groynes, net shops, the mill and chimney, the canal lock and narrowboat, the market hall, dry-stone walls, hedgerows, moor, ground and edge materials, and per-biome composition.
- **Other lanes:** World owns kerbs, junctions, `street()` and materials/atlas. Lighting owns lights. VFX owns lamp halos and smoke. Lamp kit pieces are mesh only, with no light sources.
- Kit names below are meant to be **stable**. Biomes should reference them by name. Renames need agreement between Props and Biomes.

## Conventions for the kits (when built)

- `CB19.buildParts` part format `[type, x, y, z, sx, sy, sz, ry, colour, rx, rz]`. Metres. Origin at ground centre. Front faces +z.
- Every piece carries a `[grey, freed]` colour pair, taken from the Biomes palette. Grey/freed comes from the liberation system: kit geometry must use a material that carries the core liberation shader, not `heroMesh.mat` (audit §4).
- Merged into existing buckets. Target about 55 draw calls.
- Procedural only, £0, no brands, logos or authority marks.

## Houses

| Kit name | Piece | Biomes prefabs that use it | v67 today |
|---|---|---|---|
| `CBK_HOUSE_TERRACE_BRICK` | Pitched-roof brick terrace, 2-storey (approved first build) | TOWN-01; base for TOWN-02, TOWN-04, SHIRE-01, NORTH-01, NORTH-03 | core `hh()` rows, line 4512 |
| `CBK_HOUSE_TERRACE_STUCCO` | Seafront stucco terrace, 3–4 storey | TOWN-02 | core `hh()` stucco rows |
| `CBK_HOUSE_SHOPFRONT` | Ground-floor shopfront module | TOWN-03 | `hh()` shop option |
| `CBK_HOUSE_SEMI_PAIR` | Edwardian semi-detached pair | TOWN-04 | none |
| `CBK_HOUSE_PORCH_GABLED` | Gabled porch add-on | TOWN-05 | `hh()` porch |
| `CBK_HOUSE_SHIRES_COTTAGE` | Shires brick-and-tile cottage variant | SHIRE-01 | none |
| `CBK_HOUSE_TIMBER_FRAME` | Timber-framed house variant | SHIRE-02 | none (Hastings cottage has a half-timber option) |
| `CBK_HOUSE_NORTH_GRITSTONE` | Northern gritstone terrace variant | NORTH-01, NORTH-02 | none |
| `CBK_HOUSE_NORTH_MILLTERRACE` | Back-to-back / mill terrace variant | NORTH-03 | none |
| `CBK_HOUSE_WHITEWASH_COTTAGE` | Whitewashed cottage variant | NORTH-11 | none |
| `CBK_HOUSE_LOCK_COTTAGE` | Lock cottage body (canal lock itself is Biomes') | SHIRE-07 | none |
| `CBK_ROOF_PANTILE` | Pantile roof module swap | NORTH-14 | none |
| `CBK_HOUSE_BROKEN` | Norman Road Broken House (canon quest object; keep position and repair states) | — | core `hh()` boarded at (-61, -20) |

## Street furniture

| Kit name | Piece | Biomes prefabs that use it | v67 today |
|---|---|---|---|
| `CBK_LAMP_GAS` | Gas lamp, street/terrace, 4.0–4.5 m | TOWN-07; PIER-05 lamp post | core `ls()` bracket lamp |
| `CBK_LAMP_PIER` | Pier lamp / twin globe variant (festoon itself to agree with Biomes) | PIER-05 | Hastings backdrop lamps |
| `CBK_LAMP_WALL` | Wall bracket lamp | TOWN-07 variant | none |
| `CBK_RAIL_PROM` | Promenade railing bay, 2.0 m | PIER-06 | core prom rail (line 4512) |
| `CBK_RAIL_PIER` | Pier railing bay, 2.0 m | PIER-04 | none in Zone 1 |
| `CBK_RAIL_FRONT` | Front-garden iron railings on low wall | TOWN-06 (c) | none |
| `CBK_RAIL_PEDESTRIAN` | Plain modern pedestrian rail (sparse modern detail) | §6a | Warrior Square `Qs()` railings |
| `CBK_BOUNDARY_WALL` | Low brick wall with gate piers | TOWN-06 (b) | Norman Road low walls |
| `CBK_BENCH` | Cast-iron and timber bench | TOWN-10 | v21 benches |
| `CBK_BOLLARD_CAST` | Cast-iron bollard | TOWN-11 | v21 bollards |
| `CBK_BIN_ASH` | Galvanised ash bin, coal sack, milk churn | TOWN-12 | core `cs()`, v21 bins |
| `CBK_BIN_WHEELIE` | Wheelie bin (sparse modern detail) | §6a | none |
| `CBK_POSTBOX` | Pillar box, no cipher | TOWN-08 | core + v21 postboxes |
| `CBK_NEWSSTAND` | News-stand / early telephone point | TOWN-09 | core phone box |
| `CBK_SIGN_STREETNAME` | Enamel street-name plate | TOWN-14 | core `Un()` signs, v21 `namePlate()` |
| `CBK_SIGN_PLAIN` | Plain modern signage, generic wording | §6a | core direction signs |
| `CBK_SIGN_FINGERPOST` | Fingerpost / milestone | SHIRE-14 | none |
| `CBK_CCTV` | Wall CCTV camera, unbranded, no indicator glow | §6a | none |
| `CBK_BUS_SHELTER` | Bus shelter and stop flag (existing modern detail) | — | core + v21 |
| `CBK_STALL` | Market stall / barrow | TOWN-13 | core `zd()` |

## Vehicles (all generic, no badges, plates blank)

| Kit name | Piece | Biomes prefabs that use it | v67 today |
|---|---|---|---|
| `CBK_VEH_CAR_MODERN` | Existing modern car / crossover / EV / hatch | — | core `vl()`, v23 `car()` |
| `CBK_VEH_VAN_MODERN` | Modern panel van | — | none |
| `CBK_VEH_POLICE_MODERN` | Modern police estate (Battenburg livery: decision for CB Graphics) | — | v23 |
| `CBK_VEH_SCOOTER` | Delivery scooter, e-bike | — | v23, Hastings |
| `CBK_VEH_TRAM` | Electric tram (rails are ground material, Biomes/World) | TOWN-16 | none |
| `CBK_VEH_CART_HORSE` | Horse cart: dray, coal cart, hansom | TOWN-17, SHIRE-15 | none |
| `CBK_VEH_EARLY_MOTOR` | Early motor car / early motor van | TOWN-17 | none |

## Open points for Biomes / CB Graphics

1. PIER-05 festoon: the pier lamp post is listed as ours, but the festoon and other pier ironwork are Biomes'. Confirm the boundary.
2. TOWN-06 front boundary: hedges are Biomes', while railings and low walls are listed here as furniture. Confirm.
3. Market stalls (TOWN-13) and bus shelter: confirm these sit with Props.
4. Police Battenburg livery on the modern police estate.
