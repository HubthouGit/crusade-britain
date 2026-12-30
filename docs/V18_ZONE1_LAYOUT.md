# Crusade Britain — V18 Zone 1 Layout (build-ready coordinates)

For the Three.js implementer. Derived from `STREET_LAYOUT.md` (2026-12-30).
Proposal/layout only: no game files changed, nothing published, £0,
storyline untouched. Street names are facts; no map imagery copied.

## 0. Coordinate convention (use exactly this)

- Units: **metres**. Ground plane `y = 0`, `y` up.
- **`x` increases east** (toward Hastings Pier), **`z` increases south**
  (toward the sea). North/inland is therefore `-z`.
- Origin `(0,0)` is on the Warrior Square west street, level with the
  bandstand. All positions below are `(x, z)` unless stated.
- Facing is given as a vector `(fx, fz)`, e.g. east = `(1, 0)`,
  south = `(0, 1)`. Convert to your model's yaw convention; do not
  assume a yaw sign from this doc.
- Zone 1 playable bounds: `x ∈ [-73, 73]`, `z ∈ [-41, 58]`
  (146 m × 99 m compressed). Clamp/block at bounds; fog + backdrop
  terraces hide the ends. Sea plane starts at `z ≥ 62`.
- Everything is axis-aligned rectangles (AABBs) on purpose: no rotated
  streets in Zone 1. Kings Road diagonal + station interior are later
  zones; London Road north is a blocked future gate here.

## 1. Street / ground segments

Centre + size (`w` = x-extent, `d` = z-extent). Pavements are included
in the segment width; carriageway is the inset noted.

| ID | Street / area | Centre (x,z) | Size w×d | x range | z range | Notes |
|---|---|---|---|---|---|---|
| S1 | Norman Road | (-6, -26) | 132×8 | -72…60 | -30…-22 | Carriageway z -29…-23; pavements 1 m each side. Start street, gentle slope visual only (keep y=0). |
| S2 | Mercatoria / Market St | (-47, 7) | 6×58 | -50…-44 | -22…36 | Narrow shortcut Norman→Grand Parade; blocked by stalls at first (see §6). |
| S3 | Warrior Sq west street | (10, 8) | 8×60 | 6…14 | -22…38 | Norman→Grand Parade lane west of the gardens; west railing gap opens onto it. |
| S4 | Warrior Square gardens | (30, 4) | 32×40 | 14…46 | -16…24 | Lawn arena, longer N–S than wide. Paths: N–S x 26…34, E–W z 0…8. |
| S5 | London Road | (58, 3) | 12×90 | 52…64 | -42…48 | N–S spine; north end z=-42 is blocked future gate (station/London). |
| S6 | Grand Parade (A259) | (0, 42) | 150×12 | -75…75 | 36…48 | Carriageway z 39…47; north pavement z 36…39, south pavement z 47…48. Hero vista, sea south. |
| S7 | Promenade | (0, 53) | 150×10 | -75…75 | 48…58 | Pedestrian lane; Bottle Alley arch props along z=57, x 20…70 every 5 m. East end = Pier route gate. |
| S8 | Beach / sea (visual) | (0, 66) | 150×16 | -75…75 | 58…74 | Shingle z 58…62, sea plane z ≥62. Not walkable (sea wall, §6). Groynes at x = -60,-30,0,30,60, z 58…66. |

Junctions (all ≥6 m wide, fair for telegraphs):

| Junction | Centre (x,z) | Open area |
|---|---|---|
| Norman × Mercatoria | (-47, -26) | x -50…-44, z -30…-22 |
| Norman × Warrior Sq west st | (10, -26) | x 6…14, z -30…-22 |
| Norman × London Road | (58, -26) | x 52…64, z -30…-22 |
| Grand Parade × Mercatoria | (-47, 42) | x -50…-44, z 36…48 |
| Grand Parade × Warrior Sq south entrance | (30, 42) | path x 26…34, z 24…48 |
| **Grand Parade × London Road (wide junction)** | **(58, 42)** | **x 52…64, z 36…48 — silence-official arena, 6 m clear dodge ring** |

Tutorial loop: Norman Rd east → west street (S3) south → Grand Parade →
promenade; or Norman east → London Rd south → Grand Parade. Mercatoria
(S2) is the unlockable shortcut back west.

## 2. Building rows (backdrop + frontage; doors reserved, not enterable in V18)

Instance the terrace kit along each row's front line; vary 3–4 facades.
`Front` = facade plane + facing vector. Heights are ridge heights.

| ID | Row | x range | z range | Front | Height | Variant |
|---|---|---|---|---|---|---|
| B1 | Norman Rd north (shops/houses) | -72…50 | -42…-30 | z=-30, faces (0,1) | 9–11 m | Red-brick + shopfronts at ground |
| B2 | Norman Rd south, west of Mercatoria | -72…-52 | -20…-10 | z=-20, faces (0,-1) | 8–10 m | Red-brick terrace; **Broken House inside this row, §3** |
| B3 | Norman Rd south, east of Mercatoria | -42…6 | -20…-10 | z=-20, faces (0,-1) | 8–10 m | Red-brick terrace + shopfronts |
| B4 | Mid-block west (gardens/backs) | -72…-52 | -10…24 | — (solid backdrop) | 8–10 m | House backs, hedges, fences on S2/S6 edges |
| B5 | Mid-block east (gardens/backs) | -42…6 | -10…24 | — (solid backdrop) | 8–10 m | As B4 |
| B6 | Grand Parade north terraces, west | -75…-52 | 24…36 | z=36, faces (0,1) | 14–17 m | Tall stucco Regency, lit windows |
| B7 | Grand Parade north terraces, centre | -42…6 | 24…36 | z=36, faces (0,1) | 14–17 m | Tall stucco Regency |
| B8 | Warrior Sq north terrace | 14…46 | -22…-16 | z=-16, faces (0,1) | 13–15 m | Stucco, overlooks gardens (shallow row, facade only) |
| B9 | Warrior Sq east terrace | 46…52 | -16…24 | x=46, faces (-1,0) | 13–15 m | Stucco (shallow row, facade only) |
| B10 | Warrior Sq south-east terrace | 34…52 | 24…36 | z=36, faces (0,1) | 13–15 m | Stucco; south-entrance path x 26…34 stays open west of it |
| B11 | East of London Road | 64…75 | -42…36 | x=64, faces (-1,0) | 11–15 m | Mixed shops/terraces; future station forecourt at its north end |
| B12 | Grand Parade north terrace, far east | 64…75 | 24…36 | z=36, faces (0,1) | 14–17 m | Stucco (part of B11 footprint corner; build once) |

Gaps deliberately left open (do not fill): Mercatoria x -50…-44 all the
way z -22…36; west street x 6…14, z -22…38; Warrior Sq south path
x 26…34, z 24…36; London Road x 52…64; heckler corner plot
x -44…-42, z -22…-18, and the front-garden/pavement strip
z -22…-20 along B2/B3 (hero spawn + heckler LOS corridor, §3–§4).

## 3. Hero start, Broken House, Beacon

| Item | Position (x,z) | Facing | Notes |
|---|---|---|---|
| Broken House footprint | x -66…-56, z -20…-12 (centre -61,-16) | Front z=-20, faces (0,-1) | Run-down red-brick terrace in row B2: bay window, gabled porch, chimney, hedge along z=-22 with gate gap x -62…-60, wheelie bins, one boarded window, door at (-61,-20). Front garden strip z -22…-20 is walkable. |
| **Hero spawn** | **(-61, -20.5)** | **(1, 0) east** | On south pavement in front of the house, looking east down Norman Rd: shops, parked cars, first shambler visible at 23 m. Sea glimpse south is via Mercatoria gap behind-left; do not rotate spawn. |
| **Beacon Flame (brazier)** | **(-58.5, -20.8)** | — | In the front garden/porch edge beside the door; interact radius 2.5 m. Warm point light + glow visible from spawn. This is Zone 1's only Beacon; bandstand (§5) is a heal point, not a second Beacon. |
| Respawn point | (-61, -20.5) | (1, 0) | Same as spawn for V18. |

## 4. Enemy spawns

Rules (from STREET_LAYOUT.md): never inside houses/hedges, never behind
hero within 6 m, telegraph casters only in ≥6 m-wide spaces, cap ~8
alive in Zone 1. Aggro radius = trigger distance unless LOS-gated.

| ID | Type | Position (x,z) | Facing | Trigger / notes |
|---|---|---|---|---|
| E1 | Shambler | (-38, -26) | (-1, 0) | Mid-Norman Rd, visible from spawn; aggro radius 12 m (safe teach: move + main attack). |
| E2 | Shambler | (-14, -27.5) | (-1, 0) | Staggered second; inactive until hero x > -25, then aggro radius 12 m. Not both aggro at spawn. |
| E3 | **Heckler** | **(-43, -20.5)** | **(-1, 0)** | Mercatoria SE corner pavement, LOS west down Norman Rd south pavement. Keep corridor z ≈ -20.5, x -61…-43 clear of tall props/cars so the LOS is real. LOS-gated, range 20 m. |
| E4 | Shambler | (-47, 6) | (0, -1) | Mercatoria ambush, in stall gap; inactive until shortcut opens (§6), aggro when hero z > -4 in S2. |
| E5 | Shambler | (-47, 16) | (0, -1) | Mercatoria ambush 2; same trigger as E4. No silence caster in this narrow lane. |
| E6–E9 | Shambler ×4 | (20,-6), (40,-6), (20,14), (40,14) | toward bandstand (30,4) | Warrior Sq set-piece around bandstand; activate when hero enters gardens (crosses railing gap). Lawn = clean telegraph visibility. |
| E10 | Shambler (escort) | (54, 32) | (0, 1) | London Rd, 10 m north of official. |
| E11 | Shambler (escort) | (62, 32) | (0, 1) | London Rd, 10 m north of official. |
| E12 | **Silence official** | **(58, 42)** | **(-1, 0)** | **Centre of Grand Parade × London Rd wide junction.** 6 m clear dodge ring (x 52…64, z 36…48 kept prop-free). Only silence caster in Zone 1. Aggro radius 16 m or LOS from Grand Parade. |
| E13–E14 | Heckler ×2 (optional, promenade east) | (52, 56), (64, 56) | (-1, 0) | On/above Bottle Alley arch line, LOS-gated along promenade; only enable if alive-cap allows. No spawns on beach. |

Alive-cap check: worst case Norman (E1–E3) + square (E6–E9) must not
all be live together — E1–E3 should be dead/left behind before the
square trigger; if implementing streaming, despawn E1–E5 once hero
x > 20 and they are >35 m away.

## 5. Loot / interactables

| ID | Item | Position (x,z) | Notes |
|---|---|---|---|
| L1 | Searchable bins (Broken House) | (-64.5, -20.8) | Beside hedge; first loot teach. |
| L2 | Searchable bins (Norman north) | (-24, -29.5) | North pavement, by B1 frontage. |
| L3 | Market stall loot | (-48.5, 9) | Mercatoria west stall row; loot point on lane edge, stall itself solid (§6). |
| L4 | Market stall loot | (-45.5, 19) | Mercatoria east stall row. |
| L5 | Bandstand heal point | (30, 8.5) | South steps of bandstand (plinth x 27…33, z 1…7, centre 30,4; steps walkable from south). |
| L6 | Bus stop save point | (0, 37.5) | Grand Parade north pavement, west of Warrior Sq entrance. Shelter + sign prop. |
| L7 | Postbox (prop/loot) | (50.5, 37.5) | NW corner of London Rd junction, on pavement, outside official's dodge ring. |
| L8 | Red phone box (prop) | (65.5, 37.5) | NE corner of London Rd junction, outside dodge ring. |
| L9 | Queen Victoria statue (landmark) | (30, -10) | North lawn, plinth solid 2×2 m (§6); orientation anchor, no loot. |

## 6. Collision bounds (AABBs: minX, maxX, minZ, maxZ)

Solid unless marked removable/trigger. Building rows B1–B12 are solid
over their full §2 footprints — that single rule closes most of the map.

| ID | Solid | AABB (minX, maxX, minZ, maxZ) | Notes |
|---|---|---|---|
| C1 | Buildings B1 | (-72, 50, -42, -30) | |
| C2 | Buildings B2 (incl. Broken House) | (-72, -52, -20, -10) | Door visual only in V18. Broken House hedge solid (-66,-62,-22.2,-21.8) and (-60,-56,-22.2,-21.8); gate gap x -62…-60. Garden strip z -22…-20 otherwise walkable. |
| C3 | Buildings B3 | (-42, 6, -20, -10) | Heckler corner x -44…-42 and strip z -22…-20 stay open. |
| C4 | Mid-block B4 | (-72, -52, -10, 24) | |
| C5 | Mid-block B5 | (-42, 6, -10, 24) | |
| C6 | Seafront terraces B6+B7 | (-75, -52, 24, 36) and (-42, 6, 24, 36) | Mercatoria mouth x -50…-44 open between them. |
| C7 | Warrior Sq north terrace B8 | (14, 46, -22, -16) | |
| C8 | Warrior Sq east terrace B9 | (46, 52, -16, 24) | |
| C9 | Warrior Sq SE terrace B10 | (34, 52, 24, 36) | South path x 26…34 open. |
| C10 | East of London Rd B11/B12 | (64, 75, -42, 36) | |
| C11 | Warrior Sq railings, south | (14, 26, 23.8, 24.2) and (34, 46, 23.8, 24.2) | Gap x 26…34 = south entrance. |
| C12 | Warrior Sq railings, west | (13.8, 14.2, -16, 0) and (13.8, 14.2, 6, 24) | Gap z 0…6 = west entrance onto S3. |
| C13 | Warrior Sq railings, north/east | (14, 46, -16.2, -15.8) and (45.8, 46.2, -16, 24) | No gaps (terraces behind). Arena never fully traps: 2 gaps total. |
| C14 | Bandstand plinth | (27, 33, 1, 7) | Steps on south face walkable to heal point L5; keep plinth itself solid, no climbing needed. |
| C15 | Statue plinth | (29, 31, -11, -9) | |
| C16 | Mercatoria stall blockage | (-50, -44, -1, 1) | **Removable**: blocks shortcut until first clear (E1–E3 dead or hero reaches Grand Parade), then remove + arm E4/E5. |
| C17 | Market stalls (permanent) | (-50, -48.8, 4, 22) and (-45.2, -44, 4, 22) | Stall rows hug both walls, leaving lane x -48.8…-45.2 (3.6 m) once C16 opens. Loot L3/L4 sit on lane edges. |
| C18 | Sea wall | (-75, 75, 58, 62) | Promenade south edge; beach/sea visual only. |
| C19 | East Pier gate (locked, V18) | (72, 75, 48, 58) | Promenade east exit; sign §7. Future Dot/Pier zone. |
| C20 | West bound | (-75, -73, -42, 58) | Fog + terrace ends; Norman Rd west end also closed here. |
| C21 | North bound / London Rd gate | (-75, 75, -44, -42) | London Rd north (x 52…64) blocked at z=-42: barrier + "Station / London" sign, future zone. |
| C22 | Parked cars, Norman Rd | each 4.4×1.8 at (-50,-28), (-34,-24), (-20,-28), (-2,-24), (20,-28), (36,-24) | Alternating sides, solid cover; always leave ≥3 m clear lane. None in heckler LOS corridor z≈-20.5. Cars at (20,-28)/(36,-24) sit in front of B8 — fine, Norman Rd parking. |
| C23 | Parked cars, Grand Parade | each 4.4×1.8 at x = -60,-45,-30,-15, 15, 45, z=40 | North parking bays; keep x 52…64 (official ring) and x 26…34 (south entrance crossing) car-free. |
| C24 | Lamps / trees (small solids, r≈0.3) | Grand Parade lamps z=37.5, x every 15 m from -60…60; Norman lamps z=-29.5/-21.5 alternating every 18 m from x=-54; square trees (18,-12),(42,-12),(18,20),(42,20) | Optional collision; never inside dodge ring or on paths x 26…34 / z 0…8 in the square. |

Trigger volumes (non-solid): square set-piece = gardens AABB
(14, 46, -16, 24) entry; shortcut-open check = E1–E3 dead OR hero
z > 36; east-gate locked message = (68, 72, 48, 58).

## 7. Signs (street-name plates; generic shop signs only, no real logos)

Plate on nearest building/railing at position, facing the street named.

| Text | Position (x,z) | Faces | Notes |
|---|---|---|---|
| NORMAN ROAD | (-68, -30) | (0, 1) | On B1, near spawn sightline. |
| NORMAN ROAD | (48, -30) | (0, 1) | East end before London Rd. |
| MERCATORIA | (-42, -20) | (0, -1) | On B3 west corner, by heckler plot. |
| WARRIOR SQUARE | (26, 24) | (0, 1) | South entrance railing. |
| WARRIOR SQUARE | (14, 0) | (-1, 0) | West entrance railing. |
| GRAND PARADE | (6, 36) | (0, 1) | On B7 east end, by west-street junction. |
| LONDON ROAD | (52, 36) | (1, 0) | NW corner of wide junction (above postbox L7). |
| HASTINGS PIER → | (71, 53) | (-1, 0) | East gate C19; locked in V18, Dot route later. Pier silhouette visible beyond, far east. |
| STATION / LONDON → | (58, -41) | (0, 1) | North gate C21; future zone. |
| BUS STOP | (0, 37.5) | (0, 1) | With save point L6. |

## 8. Copy-paste starter data (Three.js, x/z metres)

```js
export const ZONE1 = {
  bounds: { minX: -73, maxX: 73, minZ: -41, maxZ: 58 },
  heroSpawn: { x: -61, z: -20.5, facing: [1, 0] },
  beacon:    { x: -58.5, z: -20.8, radius: 2.5 },
  streets: [ // [id, cx, cz, w, d]
    ['norman', -6, -26, 132, 8], ['mercatoria', -47, 7, 6, 58],
    ['warriorWest', 10, 8, 8, 60], ['warriorSquare', 30, 4, 32, 40],
    ['london', 58, 3, 12, 90], ['grandParade', 0, 42, 150, 12],
    ['promenade', 0, 53, 150, 10],
  ],
  spawns: [ // [id, type, x, z]
    ['E1','shambler',-38,-26], ['E2','shambler',-14,-27.5],
    ['E3','heckler',-43,-20.5],
    ['E4','shambler',-47,6], ['E5','shambler',-47,16],
    ['E6','shambler',20,-6], ['E7','shambler',40,-6],
    ['E8','shambler',20,14], ['E9','shambler',40,14],
    ['E10','shambler',54,32], ['E11','shambler',62,32],
    ['E12','silenceOfficial',58,42],
  ],
  loot: [ // [id, kind, x, z]
    ['L1','bins',-64.5,-20.8], ['L2','bins',-24,-29.5],
    ['L3','stall',-48.5,9], ['L4','stall',-45.5,19],
    ['L5','heal',30,8.5], ['L6','save',0,37.5],
  ],
  // collision AABBs [minX, maxX, minZ, maxZ]: use §6 table verbatim.
};
```

## 9. Sanity checks done / open for Neil

- Hero→E1 = 23 m (visible, outside 12 m aggro); hero→heckler E3 = 18 m
  with clear LOS corridor; official E12 has a prop-free 12×12 m junction.
- Every spawn/loot point sits on a §1 street/garden segment, outside all
  §6 solids (E3 on the reserved corner plot, L3/L4 on stall lane edges).
- Loop is closed three ways (west street, London Rd, Mercatoria once
  opened); square has exactly 2 railing gaps, so no hard trap.
- Open (unchanged from STREET_LAYOUT.md): Broken House on Norman Rd vs
  literal seafront house; square arena as proof finale; station enterable
  or future gate only (this layout assumes future gate).
