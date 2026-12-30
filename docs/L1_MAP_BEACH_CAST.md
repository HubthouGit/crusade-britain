# L1 — Map / beach / cast truth (Lane A, for v48)

Nox team, 2026-12-30. Neil reallocated Claude LARGE JOB L1–L8 to Nox team
(Claude paused ~14:50 GMT). Base: latest local **v47 BeaconWire**, live
**v29**, £0, canon locked, **no hosting**. Overlay:
`slice/v48-l1-map-beach-cast-overlay.js` (`window.CB48`, registers in
`CBPacks` if present, DOM/data proof panel data, validator, zero draw
calls). Node test: `slice/test-v48-l1.mjs` — **17 PASS / 0 FAIL**
(coordinator makes final browser `test-v48.mjs`). Build HTML, STATE,
WORK_ALLOCATION, CHANGELOG, SESSION_LOG untouched by this lane.

## Honesty headline

**No OSM verification was performed in this lane and none is claimed.**
All 28 district layouts remain **proposal** with a filed reason each;
identity briefs are Neil-approved (2026-12-30), geometry is not. The
only checked map facts carried are the 4 Canterbury street lengths
already filed in `claude-n1n6/N1/C3/docs/CHECKS.md`. Everything else is
labelled proposal / sourced-doc / provisional below — never silently
upgraded.

## Counts (exact, validator-enforced)

- Districts: **28** (Kent 3 + Act I 4 + N2 counties 21); layout proposal
  **28**, verified **0**.
- Coastal beach declarations: **11** — **8** sourced to
  `BEACH_MATERIALS.md`, **3** proposal-unverified; **17** inland `none`.
- Buildings: **88** = **77** enterable doors + **11** non-enterable.
- Template doors de-templated at data level: **63** (21 skeleton
  districts × 3; all 77 doors now unique id/interiorId/label/state).
- Cast entries reconciled: **10**. Open gates: **6** (panel).

## Map truth + corrections (data layer only; filed packs untouched)

1. **Canterbury `osmUsed:false` → `true`** in CB48: lengths are
   OSM-derived via secondary source (Linear High Street Maps, read
   2026-12-30, source pages not all opened), credit
   **© OpenStreetMap contributors**. St Peter's 252 m, High Street
   201 m, Parade 59 m, Mercery Lane 56 m — checked lengths only, not
   verified geometry/bearings/widths. 16 m square stays proposal.
2. **Stale 320 m/192 m superseded by 453 m → 272 m** (0.6:1 compression).
   `COUNTY_KENT_C3.md` 320/192/no-OSM text is stale; CB48 carries only
   453/272 as usable, stale figures named only as superseded. Filed doc
   not edited by this lane — coordinator may align/delete.
3. **Streetlist.co.uk Rye: HOLD.** Terms unchecked; filed Rye lengths
   quarantined in source CHECKS.md and deliberately **not carried**
   into CB48 as usable facts. Replace with OSM-derived or drop
   (CLAUDE_LARGE_JOB decision 4 default).
4. Every other district: `layoutStatus:"proposal"` + filed
   `proposalReason` (authored/schematic, not surveyed / no geometry
   retrievable). Place-authenticity screenshot gate still applies at
   3D build — data labels do not pass it.

## Beach truth (enums only, BEACH_MATERIALS.md §2)

Corrections: **Dover** filed `PEBBLE_COBBLE` → `SHINGLE_FLINT` (§4
pebble/shingle; `PEBBLE_COBBLE` is Chesil-east/Budleigh grade, §2).
**Chesil/Portland** filed `SHINGLE_FLINT` → `PEBBLE_COBBLE` (§2/§5
graded fist→pea). Sourced-doc (8): Dover, Dungeness, Bexhill, Pevensey,
West Hill/Hastings, Portobello (`SAND_FINE`), Chesil, Whitby
(`SAND_FINE`). **Proposal-unverified (3):** Mevagissey + St Agnes
`SAND_ROCK` (Cornwall explicitly unverified in review), Portsmouth Hard
`PEBBLE_COBBLE` (no source in BEACH_MATERIALS). No source invented.

## Cast reconciliation

- **Bexhill helper = approved unnamed rota stand-in, not Old Ken.**
  Filed `helper`/`objective` said Old Ken; Old Ken Kenilworth is Shires
  canon. Corrected in CB48 cast + Library objective.
- **Pevensey "marsh looker" / Rye "bell ringer" stand-ins: proposal,
  NOT in Neil-approved list** — flagged, needs Neil yes/no.
- **Bet Deal:** cast approved; filed quest-only. Harbour-pilot station /
  manifest role in CB48 labelled **proposal**, not canon.
- **Deputy Registrar (provisional):** label kept until Neil names.
- Approved stand-ins kept: Cornwall pump keeper, Hampshire/Dorset
  harbour hand, Tomos→Gwynedd, Finn→Edinburgh (geography caveats filed).
- Missing/named-only, explicitly: Bexhill Library depot (building+door
  exist in seafront data; county named a separate district — data-linked
  here, interior proposal, objective corrected to restore shelves);
  Castle grounds/Binder spawn (18 m clear arena filed, **pos:null** —
  no fabricated coordinates, anchor authored at build); Kent NPCs
  (`npcs:[]` ×3 — named-only Bet/Deputy, no invented rota names).

## Doors (SEAMLESS_DOORS.md)

Schema split unified to **`cb48-door-v1`**: Kent filed
`{type,walkIn,widthM,side,prompt,fade}`, others leaf schema. All 77
enterable: unique `id`/`interiorId`/`label`, leaf 0.762×1.981 m,
approach 3.2 m, swing 1.85 rad, threshold half-width 0.95 m,
`prompt:false`, `fade:false`, `stateGrey:"wary"` → `stateFreed:"open"`
(trust states per SEAMLESS_DOORS §4; per-building trust tuning is L6).
Identical leaf dimensions are the **standard**, not cloning; the 63
template doors are de-templated by identity/interior/label/state.
Facing/geometry remain **authored-proposal, unverified** — no facing
invented to look varied. Duplicate kit instance (Dungeness fishing
hut ×2) gets suffixed unique ids.

11 explicitly non-enterable (landmark/silhouette/stalls, no interior,
no prompt):
- canterbury / westgate
- canterbury / cathedral_gate
- canterbury / cathedral_tower
- canterbury / market_stalls
- dover / castle_silhouette
- dover / cliff_face
- dover / western_heights_silhouette
- dover / port_gantry
- dungeness / old_lighthouse
- dungeness / new_lighthouse
- dungeness / power_station_silhouette

## Silence sequencing (invariant absolute, referenced not forked)

`SILENCE_REF` mirrors RULES.md for data consumers; engine/RULES remain
single source (0 HP, no slow, main+skill1+movement+potion always work,
skills 2–3 lock 2.0 s, 0.9 s ring r2.0, grace 3 s, rooted caster,
LOS/range, zero indoors, ≥6 m clear). Sequence encoded:
**0** pre-Binder Act I zero casters (Rye ruling explicit) →
**1** Castle Binder first/only Act I teacher (filed teaching beats;
18 m county vs 22 m keep clear — reconcile at build, both ≥ floor) →
**2** Kent field casters **gated on Binder defeated** (taxonomy
proposal: canceller = Canterbury field caster 8 m; silencer = filed
Kent spawn type, 14–16 m aprons; both under the one invariant) →
**3** later named Silence: Honister "Canceller line" has **no caster
data** (rename or add outdoor data at build); Canceller Foundry filed
`maxCasters:1` (indoor/telegraph proof is L2).

## District table

| District | Beach | Beach status | Layout | Proposal reason (filed) |
|---|---|---|---|---|
| canterbury | none | inland/no-beach-declared | proposal | widths/bearings/junction geometry + 16m square not retrievable (filed proposalReason); only 4 street lengths checked via OSM-derived secondary source |
| dover | SHINGLE_FLINT | sourced-doc | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| dungeness | SHINGLE_FLINT | sourced-doc | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| bexhill.seafront | SHINGLE_FLINT | sourced-doc | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| pevensey_rye.pevensey | SHINGLE_FLINT | sourced-doc | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| pevensey_rye.rye | none | inland/no-beach-declared | proposal | two street lengths checked; widths, bearings and junction positions authored |
| west_hill_castle.west_hill | SHINGLE_FLINT | sourced-doc | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| cornwall.camborne_and_redruth | none | inland/no-beach-declared | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| cornwall.mevagissey | SAND_ROCK | proposal-unverified | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| cornwall.st_agnes | SAND_ROCK | proposal-unverified | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| cumbria.grasmere | none | inland/no-beach-declared | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| cumbria.honister_pass | none | inland/no-beach-declared | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| cumbria.keswick | none | inland/no-beach-declared | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| edinburgh.castle_rock | none | inland/no-beach-declared | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| edinburgh.old_town_closes | none | inland/no-beach-declared | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| edinburgh.portobello | SAND_FINE | sourced-doc | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| gwynedd.beddgelert | none | inland/no-beach-declared | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| gwynedd.blaenau_ffestiniog | none | inland/no-beach-declared | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| gwynedd.llanberis_pass | none | inland/no-beach-declared | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| hampshire_dorset.chesil_and_portland | PEBBLE_COBBLE | sourced-doc | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| hampshire_dorset.new_forest_heath | none | inland/no-beach-declared | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| hampshire_dorset.portsmouth_hard | PEBBLE_COBBLE | proposal-unverified | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| shires_midlands.foxton_locks | none | inland/no-beach-declared | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| shires_midlands.market_harborough | none | inland/no-beach-declared | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| shires_midlands.stoke_kiln_yards | none | inland/no-beach-declared | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| yorkshire.haworth | none | inland/no-beach-declared | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| yorkshire.hebden_bridge | none | inland/no-beach-declared | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |
| yorkshire.whitby | SAND_FINE | sourced-doc | proposal | no street geometry retrievable from this environment: widths, bearings and node distances are authored |

## Gates open (6)

1. OSM verification of 28 layouts — needs real OSM retrieval +
   attribution per district; not done here.
2. Streetlist terms (HOLD); Cornwall/Portsmouth beach sources.
3. Neil: Pevensey/Rye stand-ins, Bet Deal station role, Deputy
   Registrar name.
4. Bexhill Library interior, Castle grounds geometry/Binder pos, Kent
   NPC data — proposal/missing, authored at build (L2/L6).
5. Door facing/geometry authored-proposal; interiors L6, geometry L2.
6. Neil Samsung A07 verdict + hosting approval; live remains v29.
