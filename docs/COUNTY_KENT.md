# COUNTY_KENT.md: Kent county pack

Claude, 2026-12-30. Lane MIDDLE. **Status: APPROVED by Neil, 2026-12-30. £0.**
Designed/data only: nothing built, grafted or tested in game. No build HTML changed.
Data: `slice/packs/kent/{county,dungeness,dover,canterbury}.json` (all `status:"approved"`).

## Neil's sign-off (2026-12-30, all approved)
1. **Identity brief** below: approved as-is.
2. **Canterbury mayor**: the Mayor of Canterbury chose the Mandate. The Filing
   Office **foreshadows** that mayor; the fight is **not** staged in the Kent pack.
3. **Timing**: **full Kent county after Act I** (distant view only before).
4. **Bet Deal + port manifest**: approved (helper + evidence facet, below).

## Verdict
Three districts and one Stronghold: **Dungeness -> Dover -> Canterbury (hub and capstone)**.
Level band 8-16. Tier set by order freed; Mandate presence: heavy (London's shadow).
Route/unlocks: Sussex (Act I complete) -> Dungeness -> Dover (Dungeness freed)
-> Canterbury (Dover freed); return gates always open once entered.

## Identity brief (approved)
| Item | Kent |
|---|---|
| Materials, roofline | Flint with brick quoins, white weatherboard, clay tile, oast cones |
| Landscape, coast | Orchards, hop gardens, flat shingle headland, chalk cliffs |
| Landmarks | Dungeness lighthouses and power station; Dover Castle and cliffs; Westgate and cathedral tower |
| Street furniture, signs | Fingerposts, port gantries, fishing winches; no logos or plates |
| Vegetation, weather | Wind-bent scrub on the coast, hop poles inland, sea haar, clear hard light |
| Palette (freed) | Chalk white, brick red, hop green; amber kept for Beacons |
| Voice | Unhurried, land and weather words, understatement. Accent never the joke |
| Food, shop dressing | Apple crates, fish huts, market stalls, tea urn |
| Enemy flavour | Port checkpoint officials, clipboard Cancellers; officials stay placeless |
| Colour returns to | Huts and boats, then harbour lights, then city windows and market |
| Must not reuse | Sussex black net shops, pier, groynes-and-stucco terrace set |

## Districts
| District | Teaches | Objective | Silence casters |
|---|---|---|---|
| Dungeness | Long sightlines, shingle | Relight the hut lamps | Open shingle apron only |
| Dover | Height, checkpoints | Open the harbour road | Harbour apron only |
| Canterbury | Narrow lanes against open precinct | Break the filing office | Market square only; none in lanes or indoors |

## Silence fairness (measured from authored geometry)
Rule: silencers outdoors only, none indoors or in lanes; `clearWidth = 2 x
clearRadius` to the nearest authored obstacle/open-area edge; all >= 6 m.
Each spawn's `measuredFrom` in JSON records the measurement.
- **Canterbury**: silencer moved off the Mercery Lane mouth (was 120,67) into the
  modelled **market square** polygon (118,84)-(140,84)-(156,100)-(156,112)-(118,112),
  south of High Street, at **(137,98)**. Nearest obstacle: market-stalls footprint
  edge (x129-145, z106-110), 8.0 m; square edges >= 12.0 m. **Clear radius 8 m,
  clearWidth 16 m.**
- **Dover**: **harbour apron now modelled** as a 60 x 26 m polygon
  (x160-220, z70-96, south of the seafront road, harbour side). Silencer at its
  centre **(190,83)**: nearest apron edges 13.0 m north/south, 30 m east/west.
  **Clear radius 13 m, clearWidth 26 m** (was 16 m claimed on a 9 m street with
  no apron in the data).
- **Dungeness**: open shingle apron modelled (x38-72, z18-62); silencer (50,40),
  nearest edge 12.0 m. **Clear radius 12 m, clearWidth 24 m.**

## Gates (direction + unlock fixed)
| Gate | Direction | Unlock |
|---|---|---|
| Sussex -> Dungeness (30,70) | south-west coast entry | Act I complete (full county after Act I); return always open |
| Dungeness -> Dover (-60,-180) | north, county route east | Dungeness freed |
| Dover -> Dungeness (0,110) | west along seafront | return always open (entry needed Dungeness freed) |
| Dover -> Canterbury (-20,20) | **north-west inland** (new `canterbury_road` stub) | Dover freed. Was wrongly at the castle-hill NE end (190,-40); castle road is viewpoint only |
| Canterbury -> Dover (170,95) | south-east, SE end of High Street | return always open (entry needed Dover freed). Westgate/west is not the county gate |

## NPCs, trust, interiors, Beacon nodes (added to JSON)
- **Dungeness**: Bet Deal (approved helper, harbour pilot, coast boat route;
  rota stand-in: lock keeper) + hut neighbour; hut-row trust (0-3, rises only);
  fishing-hut and lifeboat-station interiors (0 silencers); Beacon node at old
  lighthouse/hut lamps.
- **Dover**: lock keeper (Bet Deal rota stand-in) + placeless checkpoint
  official; harbour trust (0-3); harbour-office/checkpoint interior, manifest
  store (0 silencers); Beacon node at harbour apron east end.
- **Canterbury**: market trader + queue marshal (role-only, names TBC) +
  Deputy Registrar; market/queue trust (0-3); Filing Office interior (below);
  Beacon node in market square.
Trust only rises; no decay, no fail state. Role-only NPC names are TBC by Neil,
not canon.

## Stronghold: Canterbury Filing Office
Entry hall, queue floor, records room, registrar's desk. No silence casters indoors. No skill 2 or 3 required.
Each clear changes the district: queue ropes come down, windows light.
It **foreshadows** the chosen-Mandate Mayor of Canterbury and does not stage that fight.

## Approved helper + evidence
- Helper: **Bet Deal**, harbour pilot, unlocks a coast boat route. Rota stand-in until rescued: a lock keeper.
- Evidence facet: a **port manifest** showing crated Flames routed inland. Order-flexible.

## Quests
1. **Lamps on the Shingle** (Dungeness): meet Bet Deal, clear the hut row, relight three lamps.
2. **Harbour Papers** (Dover): climb the castle road, recover the manifest, open the checkpoint.
3. **Take a Number** (Canterbury): join the queue, walk the Compliant out (never targeted), enter the office.

## Filing Office detail
Puzzle: put three stamped forms in date order. Free hints and skip, no timer.
Boss: Deputy Registrar (provisional). Telegraphed stamp slam and paper drift, no Silence, no enrage. Wipe returns to checkpoint.

## Voice lines (drafts)
- Bet Deal: "Tide doesn't queue, love. Nor do I."
- Hut neighbour: "Lamp's out, kettle isn't. Start there."
- Checkpoint official: "Your crossing is noted. It is not approved."
- Market trader, freed: "Apples are back. Red ones, and all."

## Map check / bearings verified, 2026-12-30
- **Canterbury**: Westgate at the **west** end; High Street runs **NW-SE**;
  Mercery Lane runs **north-east** to the Buttermarket/cathedral gate, cathedral
  tower north-east on the north side.
- **Dover**: castle and cliffs **east**, Western Heights **west**, town between,
  harbour/sea **south**.
- **Dungeness**: power station **west**, old lighthouse centre, new lighthouse
  **south-east** of the old, lifeboat station **north-east**.

## Attribution
Map data **© OpenStreetMap contributors** (ODbL). Credit in game credits if
OSM-derived layout ships. Bearings verified as above; no OSM geometry copied —
distances, widths and clear space are authored/compressed, not surveyed.

## Limits
Budget figures (60 draw calls / 150k tris) are caps, not measurements.
The filing office, checkpoint and harbour office are fictional.
JSON schema is pack data for the county-swap manager, not yet grafted/tested
in a build; phone verdict still required when integrated.
