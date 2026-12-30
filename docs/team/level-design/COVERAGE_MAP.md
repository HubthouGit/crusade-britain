# Crusade Britain — Regions Coverage Map

CB Level Design Regions → CB Level Design / CB Producer / Neil. 2026-12-30, 15:10 GMT (Europe/London).
**Docs only. £0. Canon locked. No build, repo or PR file edited.**

Base read:
- Builds in `/workspace/cb-repo/game`. Latest is **v67 HUDTidy** (`Crusade_Britain_v67_HUDTidy.html`, SHA-256 `84b3f09d…d119`). v67 differs from v66 only in title, HUD and chip text, so every world/district data line below is the same in v66. Line numbers are v67 lines. Live build is v59.
- GitHub **PR #1** "Add C4/C5 county pack runtime and data" (branch `musical-carnival`, open, not merged, updated 2026-12-30 14:07 UTC = 14:07 GMT). Read from the public diff `https://patch-diff.githubusercontent.com/raw/HubthouGit/crusade-britain/pull/1.diff` (`gh` is not logged in). 11 files.
- `/workspace/cb-repo/docs`.
- Lane board `/workspace/cb-producer/LANES_WAVE1.md`: this lane's slice is "Coverage map … docs only". Biome prefabs belong to CB Graphics Biomes; Hastings streets belong to CB Graphics World; West Hill is paused under CB Level Design. This map proposes no layouts and no prefabs.

## Scope change note

The first brief asked for a regional layout pack. Before the scope change I had drafted one St Leonards comparison map (SVG) and saved two OpenStreetMap pulls for St Leonards. Those are parked, not deleted, in `/workspace/cb-level/regions/_draft_parked/` (`st-leonards/st_leonards_map.svg`, `geo/`). No REGION_*.md, layout JSON or REGIONS_INDEX.md was written. Nothing in the West Hill files (`/workspace/cb-level/WEST_HILL_CASTLE_SILENCE_ARENA.md`, `west_hill_castle_arena.json`) was touched.

## How status is judged

| Status | Meaning |
|---|---|
| **in build** | v67 holds a layout or zone/district definition for the place: 3D geometry, or district data with positions, doors, gates or spawn packs. |
| **in PR only** | Only PR #1 defines it. |
| **docs only** | Only `docs/` defines a layout or zone for it. |
| **mentioned but no layout** | Named in canon, quests, docs or build text, with no layout or zone definition anywhere. |

Depth labels used inside "in build":
- **3D core**: playable geometry owned by the core game.
- **3D proof pocket**: partial 3D.
- **district data**: full-pocket data (bounds, streets, gates, doors, spawns).
- **district record**: L1/N2 data record with authored door positions, layout marked proposal.
- **DOM/data panel**: quest/state data with no geometry.
- **Stronghold data**: interior instance rooms only.

Every district layout outside Zone 1 is labelled proposal in its own data. None is OSM-surveyed.

## 1. Coverage table

### East Sussex (Prologue + Act I)

| Place | Status | Depth | Sources |
|---|---|---|---|
| **St Leonards-on-Sea (Zone 1)** | in build | **3D core**, the only core-owned playable district | Core geometry and colliders v67 line 4512; 5 liberation areas `vn` (norman, mercatoria, square, junction, parade) line 4498; quests `CB19Q` Dot's Bell → Form 27B → The Queue lines 4523–4562; beach `CB30Beach` `MIXED_TIDAL` lines 20299–20322; template stub `zone1-st-leonards` `geometryMode:"core-owned"` lines 27899–27926. Docs: `STREET_LAYOUT.md`, `V18_ZONE1_LAYOUT.md` (build-ready coordinates), `PLACE_AUTHENTICITY.md` §6–7. PR #1 lists it as `st_leonards`, locked origin, `silenceCasters: 0`. |
| **Hastings Old Town & the Stade (Zone 2)** | in build | **district data** (160×110 m full pocket) + **3D proof pocket** (~84×64 m) | `CB28` staged data lines 15567–15645 (streets H1–H8, spawn packs P1–P7, `silenceCasters: 0`); `CB29District` proof pocket lines 16272–16381; district template `hastings-old-town` `geometryMode:"full-pocket-data+proof-pocket-3d-delegate"` lines 27676–27776; `CB62` DistrictManager line 28964. Docs: `V25_HASTINGS_OLD_TOWN.md` §2, `V28_HASTINGS.md`, `V29_DISTRICT.md`, `V61_DISTRICT_TEMPLATE.md` §1, `TODO.md` "Hastings Old Town district". PR #1 lists it as canon rescue district. |
| **West Hill & Castle (Zone 3)** | in build | district record (proposal) + Stronghold data | L1 record `west_hill_castle.west_hill` line 22193 (2 doors: lift_station, cafe_hut); C4 panel line 21008; Stronghold `west-hill-keep` line 22524; Hastings gates `west_hill_gate` grey-locked line 27770. Docs: `V24_ACT1_ZONES.md` Zone 3. Also a CB Level Design pack in `/workspace/cb-level/` (paused; not reviewed or changed here). PR #1 defines it as first silence arena. |
| **Hastings Districts & the Mayor (Zone 4)** | docs only | zone plan, no coordinates | `V24_ACT1_ZONES.md` Zone 4 (lines 134–167): three sub-areas (checkpoint street, forms depot, camp/prisoners), statue square, town hall. `COUNTY_ZONES.md` §2 names it. Stronghold "Hastings Town Hall" is data only (finder line 9929, locked; `STRONGHOLD_HASTINGS_TOWN_HALL.md`). Not in the L1 28. Not in PR #1. |
| **East Hill (Hastings)** | mentioned but no layout | grey-locked landmark/gate inside Hastings data | Hastings data `east_hill_gate` line 27773, `east_hill_railway` landmark line 27761. |
| **Hastings Pier** | in build (Stronghold data only) | silhouette in Zone 1; Stronghold interior rooms, no district layout | Zone 1 pier silhouette v21 lines 5489–5493; east Pier gate collider line 4512; Stronghold `pier-head` line 22508 (`DUNGEON_INSTANCES.md` #3). Hastings data calls it "home silhouette only" line 27763. |
| **Bottle Alley** | in build (Stronghold data only) | promenade arches in Zone 1; Stronghold interior rooms, no district layout | v21 arch props line 5501; bell at (62,55) line 4531; Stronghold `bottle-alley` line 22363. |
| **Bexhill-on-Sea (Zone 5)** | in build | district record (proposal) | L1 `bexhill.seafront` line 22193 (2 doors: seaside_pavilion, library_depot; `SHINGLE_FLINT` sourced-doc); C4 panel line 21008. Docs: `V24_ACT1_ZONES.md` Zone 5. PR #1 `bexhill` (De La Warr). |
| **Pevensey (Zone 6)** | in build | district record (proposal) + Stronghold data | L1 `pevensey_rye.pevensey` line 22193 (gatehouse, command_tent); Stronghold `pevensey-landing` line 22488. Docs: `V24_ACT1_ZONES.md` Zone 6. PR #1 `pevensey`. |
| **Rye (Zone 7)** | in build | district record (proposal) | L1 `pevensey_rye.rye` line 22193 (tower_gate, inn; two street lengths checked, streetlist figures on hold per `L1_MAP_BEACH_CAST.md`). Docs: `V24_ACT1_ZONES.md` Zone 7. PR #1 `rye`. |
| **Battle Abbey** | in build (Stronghold data only) | interior instance rooms, no district layout | Stronghold `battle-depot` line 22347. Docs: `V24_ACT1_ZONES.md` stretch micro-zone (lines 295–300), `DUNGEON_INSTANCES.md` #5. |
| Seven Sisters / Eastbourne | mentioned but no layout | — | `ACT1_QUESTS.md` Q6 reward ("coast road open west toward Eastbourne/Seven Sisters"); `PLACE_AUTHENTICITY.md` §6. |
| Silverhill, White Rock | mentioned but no layout | — | `STREET_LAYOUT.md` "Future zones". |

### Kent

| Place | Status | Depth | Sources |
|---|---|---|---|
| **Kent county (Dungeness → Dover → Canterbury)** | in build | **DOM/data panel**, no 3D | `CB27` `DISTRICTS` lines 10049–10078, save `cb27-kent-v1` line 10126; L1 records line 22193 with door/landmark positions (proposal). Docs: `COUNTY_KENT.md` (approved; arena polygons and gates with coordinates), `KENT_REVIEW.md`. Not in PR #1. |
| Dungeness | in build | DOM/data + district record | as above; `V24_ACT1_ZONES.md` Zone 8 treats it as an optional Act I expedition. |
| Dover harbour | in build | DOM/data + district record | as above. |
| Canterbury | in build | DOM/data + district record; Filing Office Stronghold | as above; `COUNTY_KENT.md` §Silence (market square polygon, silencer at (137,98)). |
| Camber, Thanet, Deal | mentioned but no layout | beach-material references / helper name only | `BEACH_MATERIALS.md`; Bet Deal is a Kent helper (`COUNTY_KENT.md`). |

### Approved later counties (C5 / N2 / L6 data in build)

All 21 are **district records** in L1 (line 22193, every one `layoutStatus:"proposal"`) plus **district-life data** in L6 (line 23519 `RAW`, status "layout inherited from N2 skeleton, not surveyed"). The C5 panel (line 21077) says the earlier 21 packs were parked as cloned templates and "do not build from them"; N2 (line 21457) says they were de-cloned but remain proposal. Identity briefs approved: `NEIL_APPROVALS_N1-N6.md` item 3.

| County | Districts in build | Status |
|---|---|---|
| Cornwall (approved county) | Camborne and Redruth; Mevagissey; St Agnes | in build (records, proposal). `COUNTY_CORNWALL.md`: "Layouts, street data and helper assignment are not done." |
| Hampshire and Dorset (approved, one slot) | Portsmouth Hard; New Forest Heath; Chesil and Portland | in build (records, proposal). `COUNTY_HAMPSHIRE_DORSET.md`: layouts not done. |
| Shires / Midlands | Foxton Locks; Market Harborough; Stoke Kiln Yards | in build (records, proposal). Strongholds `chosen-granary` (Market Harborough) and `canceller-foundry` (Stoke) in L2 data. |
| Gwynedd | Beddgelert; Blaenau Ffestiniog; Llanberis Pass | in build (records, proposal) |
| Yorkshire | Haworth; Hebden Bridge; Whitby | in build (records, proposal) |
| Cumbria | Grasmere; Honister Pass; Keswick | in build (records, proposal) |
| Edinburgh / Midlothian | Castle Rock; Old Town Closes; Portobello | in build (records, proposal). Stronghold `oldest-beacon-vault` (Castle Rock) in L2 data. |

**PR #1 only (Shires / Midlands):**

| Place | Status | Sources |
|---|---|---|
| Warwick | in PR only | PR `docs/COUNTY_SHIRE_MIDLANDS.md` district table; `slice/packs/shire-midlands/county-shire-midlands.json` `warwick` (identity tags, Stronghold "Warwickshire Filing Office", arena "open_market_square"). No coordinates. Warwickshire is named as a county in `COUNTY_ZONES.md` §3/§7. |
| Coventry | in PR only | same PR files, `coventry`. Not named anywhere in `docs/`. |
| Birmingham | in PR only | same PR files, `birmingham`. `docs/` mentions Birmingham only in `ENDEARMENT_DIALOGUE.md`. |

### London (Act IV)

| Place | Status | Depth | Sources |
|---|---|---|---|
| London gate | in build | gate/contract data, no map | C1/C2 overlay lines 20613–20846; N5 "any 8 of 9" line 24119. |
| London borough districts | docs only (named, not laid out) | — | `COUNTY_ZONES.md` §7: "Greater London as a county zone of borough districts". No borough is named or laid out. |
| Ministry of Quiet (Whitehall) | in build (Stronghold data only) | interior rooms | line 22453; `L2_STRONGHOLD_GEOMETRY_VOICE.md`. |
| Beneath the Great Beacon | docs only | arena contract | `ENDGAME_LONDON.md` §4 (open circle, 30 m clear diameter). |

### Helper home places with no district

| Place | Status | Sources |
|---|---|---|
| Kenilworth (Old Ken) | mentioned but no layout | canon helper; `LOCAL_VOICE_LANDMARKS.md` ~line 203 |
| Swansea (Tomos) | mentioned but no layout | canon helper; v67 talk data line 26761 "SWANSEA BAY" |
| Oban (Finn) | mentioned but no layout | canon helper; `PLACE_AUTHENTICITY.md` §6 |
| Carlisle (Jess) | mentioned but no layout | canon helper |
| Kendal (Ruth) | mentioned but no layout | canon helper; v67 line 26768 |
| York (Priya) | mentioned but no layout | canon helper; Yorkshire districts are Haworth, Hebden Bridge, Whitby |
| Poole, St Ives | mentioned but no layout | Beacon Wire helper placements flagged unverified (`QA_BEACON_WIRE_COUNTY_NOTICES.md` line 32) |
| Belfast / Northern Ireland | mentioned but no layout | `COUNTY_ZONES.md` §7: codex/post-game question for Neil |

## 2. Counts

| Status | Count | Places |
|---|---|---|
| in build | **34** | St Leonards; Hastings Old Town; West Hill & Castle; Bexhill; Pevensey; Rye; Dungeness; Dover; Canterbury; the 21 C5 districts; Battle Abbey, Hastings Pier, Bottle Alley and Ministry of Quiet (Stronghold data only) |
| in PR only | **3** | Warwick, Coventry, Birmingham |
| docs only | **3** | Hastings Districts & the Mayor; London borough districts (named as a structure only); Beneath the Great Beacon (arena contract) |
| mentioned but no layout | **15** | East Hill; Seven Sisters/Eastbourne; Silverhill; White Rock; Camber; Thanet; Deal; Kenilworth; Swansea; Oban; Carlisle; Kendal; York; Poole/St Ives (one flagged pair); Belfast |

Of the 34 "in build", only **St Leonards** is full playable 3D owned by the core. **Hastings Old Town** has a partial 3D proof pocket. Everything else is data.

Counties: 10 county zones are named across docs (East Sussex, Kent, Hampshire/Dorset, Cornwall, Shires/Midlands, Gwynedd, Yorkshire, Cumbria, Edinburgh/Midlothian, Greater London). 9 of them have district records or district data in the build. Greater London has gate and Stronghold data only. The county list size (12–16) is still a Neil decision (`TODO.md`).

## 3. Gaps, by priority

1. **Hastings Districts & the Mayor (Zone 4)** — docs only. It carries Q3/Q4, Sal and Priya, and the Town Hall Stronghold, and it is the only Act I zone with no district data in the build.
2. **St Leonards street-order check** — built and playable, but the plan came from "general knowledge" (`STREET_LAYOUT.md`). A fresh OSM pull (parked in `_draft_parked/geo/`) shows the real west-to-east order on Norman Road is Mercatoria → London Road crossing → Warrior Square west street. The built plan puts London Road east of Warrior Square (`V18_ZONE1_LAYOUT.md` S5 at x 52…64, square at x 14…46). Real Bottle Alley starts east of Warrior Square. Owner of any street fix: CB Graphics World (lane board). This is a finding, not a proposal.
3. **Hastings Old Town full-pocket 3D** — data exists, but the live 3D is the proof pocket (`TODO.md` v62 follow-ups).
4. **Bexhill, Pevensey, Rye** — district records only, all proposal, "OSM not checked on any C4 district" (C4 panel line 21008). Rye lengths are on licence hold.
5. **Kent 3D** — Kent is a DOM/data panel; C3 hardening is still open in `TODO.md`.
6. **Battle Abbey** — Stronghold rooms only; the stretch micro-zone has no district layout.
7. **Shires / Midlands district set** — the build has Foxton Locks, Market Harborough and Stoke; PR #1 has Warwick, Coventry and Birmingham. No decision on which set is the county.
8. **London boroughs** — named as a structure only; no borough list or layout.
9. **Cornwall and Hampshire/Dorset layouts** — records exist but are proposal; beach materials for Mevagissey, St Agnes and Portsmouth Hard are proposal-unverified.
10. **Gwynedd, Yorkshire, Cumbria, Edinburgh** — records exist but are proposal and not surveyed; landmark detail is thin (`orientation.md` gap 8).
11. **Helper home places** (Kenilworth, Swansea, Oban, Carlisle, Kendal, York) — named in canon, no district anywhere. Only needed if Neil wants them visitable.
12. **Seven Sisters / Eastbourne, Camber, Thanet** — connective or beach references only.

## 4. Conflicts between build, PR #1 and docs

1. **Shires / Midlands districts.** Build: Foxton Locks, Market Harborough, Stoke Kiln Yards (L1 line 22193). PR #1 C5: Warwick, Coventry, Birmingham. `COUNTY_ZONES.md` §7 splits Act II into Warwickshire and West Midlands. Needs Neil.
2. **Hastings Old Town silence casters.** PR #1 JSON gives `hastings_old_town` `silenceCasters: 1`. Build says Zone 2 has zero casters (`CB28` `SILENCE_TEXT` lines 15557–15559; template caps `silenceCasters: 0`). `V28_HASTINGS.md` line 16 records the head-dev ruling.
3. **St Leonards silence caster.** PR #1 says St Leonards has "No active Silence caster". The core spawns a silence official at (58, 42) (line 4512, `on("official",58,42,…)`), and Form 27B uses that official. The Zone 1 template stub also says `silenceCasters: 0` (line 27926). `L7_ONBOARDING_ACCESSIBILITY.md` calls its tutorial the first Silence exposure; the Binder stays the first silence boss.
4. **Bexhill beach.** PR #1 gives Bexhill `MIXED_TIDAL`. Build L1 gives `SHINGLE_FLINT`, sourced to `BEACH_MATERIALS.md` §3.
5. **West Hill arena size.** PR #1 doc says both "12 m clear ring" and "18 m playable diameter, 8 m from the caster". Build/L1 filed 18 m clear; V29 says clear radius 8 m. Already flagged in the paused West Hill pack; not reopened here.
6. **Rye and the ending.** PR #1 calls Rye "a canon home for Dot's final two-cups ending". `CANON.md` says the hero goes home, two cups with Dot, and locks the start to St Leonards. Flag for Neil; not canon.
7. **Dot's home.** PR #1 says Dot's canon home is "pending Neil". `CANON.md` says the canon rescue is Hastings Old Town and only the early promenade spot is open.
8. **Act I cast.** `V24_ACT1_ZONES.md` and `ACT1_QUESTS.md` put Old Ken in Bexhill and Jess at Dungeness. Build C4 correction and L1 make the Bexhill helper an unnamed rota stand-in; Kent's approved helper is Bet Deal.
9. **Approval labels.** Build C4 panel says "Neil identity sign-off pending"; N1 says the approvals were applied. `CANON.md` still says Cornwall and Hampshire/Dorset briefs need sign-off, while `NEIL_APPROVALS_N1-N6.md` approves the seven county briefs. The C5 panel still says briefs await sign-off.
10. **PR #1 status.** PR TODO ticks C5 as done for "Shires/Midlands, Gwynedd, Yorkshire, Cumbria, Edinburgh", but the PR only adds the Shires/Midlands pack.
11. **Stronghold naming.** L2/`DUNGEON_INSTANCES.md` call it "West Hill Castle Keep"; the real castle has no surviving keep (noted in the paused West Hill pack).
12. **Bottle Alley placement.** L2 places the Bottle Alley Undercroft at "Hastings seafront", while the build puts Bottle Alley arches on the Zone 1 St Leonards promenade, and OSM places Bottle Alley east of Warrior Square in St Leonards.

## 5. Silence invariant

Nothing in this map changes silence rules. The conflicts above are recorded, not resolved. No caster placement is proposed.

## 6. Limits

- PR #1 was read from the public diff, not checked out.
- Build claims cite v67 line numbers from text search; nothing was run in a browser.
- OSM findings for St Leonards come from an Overpass pull on 2026-12-30 (© OpenStreetMap contributors, ODbL), parked in `_draft_parked/geo/`. Not surveyed.
