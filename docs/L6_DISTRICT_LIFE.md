# L6 — District life data (v52 data pack)

Lane B, 2026-12-30 (LARGE JOB reallocated to Nox team; Claude paused
until ~14:50 GMT). Latest local v47, live v29, £0, canon locked,
**nothing hosted, no build HTML or shared docs edited**. Deliverable:
`slice/v52-l6-district-life-overlay.js` (`window.CB52`), merge-ready data
only — zero draw calls until Nox grafts 3D.

**Honesty labels.** District ids, objectives, building kits and beach
materials are inherited verbatim from the N2 skeletons
(`claude-n1n6/N2/C5`) and cross-checked against them programmatically
(0 mismatches). Layouts remain *proposal, not surveyed, osmUsed:false*;
beach materials remain **unverified** (L1 owns sources — nothing here
upgrades them). Helper roles are **unnamed proposal stand-ins**; no canon
cast invented. Cornwall + Hampshire/Dorset voice has no
LOCAL_VOICE_LANDMARKS section, so those profiles are flagged
`*-proposal` with local/Neil review as the gate; all other lines follow
that doc (one/two local words, no phonetic soup, officials placeless,
serious beats plain) but no local speaker has reviewed them.

## What each district now carries
- **3 interiors** (the N2 building kits): job, grey vs freed dressing,
  seamless door with distinct leaf + trust state (wary ajar threshold
  talk / hostile / sealed → open when freed; no prompt, fade or bottom
  UI), **zero Silence casters indoors** — L6 adds no caster data at all.
- **2 helper stations** (role, station, service), **main + side quest**
  (no skills 2–3 required, no timers, hints + skip), **entry / progress
  / exit gates** (locks social, exit always reachable, no soft-lock).
- **Local-voice barks** (wary / freed / official), **2 landmarks**,
  liberation sound, and **beach access + tide board** where seaside
  (steps/ramp/slipway/slope per district); inland districts declare
  `beachAccess: null` with the reason.

## Clone-check data
Each district carries `cloneCheck.tokens` (authored-content token set,
schema/rule words excluded). `CB52.cloneReport()` computes pairwise
Jaccard over all 210 district pairs: **worst pair
cornwall.st_agnes ~ edinburgh.castle_rock = 0.158**, threshold 0.45,
zero clones — so L4's audit can fail the old parked skeletons and pass
these finals from data, not vibes. Interior door leaves: 63/63 distinct
leaf+state; quest titles 42/42 distinct.

## Districts
| district | objective | beach (unverified) | access |
|---|---|---|---|
| cornwall.camborne_and_redruth | pump out the engine house | none | — |
| cornwall.mevagissey | land the catch | SAND_ROCK | harbour steps |
| cornwall.st_agnes | hold the cliff beacon | SAND_ROCK | cliff steps |
| cumbria.grasmere | track the patrols with Ruth | none | — |
| cumbria.honister_pass | break the Canceller line | none | — |
| cumbria.keswick | trace the fog whisper | none | — |
| edinburgh.castle_rock | reach the oldest Beacon | none | — |
| edinburgh.old_town_closes | guide people out | none | — |
| edinburgh.portobello | hold the shore | SAND_FINE | promenade ramp |
| gwynedd.beddgelert | win back the valley by harvest | none | — |
| gwynedd.blaenau_ffestiniog | clear the incline | none | — |
| gwynedd.llanberis_pass | reach the old light | none | — |
| hampshire_dorset.chesil_and_portland | relight the headland | PEBBLE_COBBLE (corrected per BEACH_MATERIALS/L1) | shingle bank slope |
| hampshire_dorset.new_forest_heath | clear the patrols | none | — |
| hampshire_dorset.portsmouth_hard | reopen the sea route | PEBBLE_COBBLE | slipway |
| shires_midlands.foxton_locks | restart the lock flight | none | — |
| shires_midlands.market_harborough | win the granary argument | none | — |
| shires_midlands.stoke_kiln_yards | break the foundry | none | — |
| yorkshire.haworth | relight the moor waymarks | none | — |
| yorkshire.hebden_bridge | start the mill wheel | none | — |
| yorkshire.whitby | free the swing bridge | SAND_FINE | harbour steps |

## Counts + tests
21 districts, 7 counties, 63 interiors,
42 helper stations, 42 quests,
6/6 seaside districts with access,
0 indoor casters. `node --check` clean;
`CB52.validate()` **10 PASS / 0 FAIL**; N2 cross-check
(ids/objectives/kits/beach) 0 mismatches. Headless data proof only.

## Gates open
1. Nox graft into a new version (base untouched) + screenshots 740×360.
2. Neil A07 verdict; Neil naming for helper stand-ins if any become cast.
3. L1 beach-material sources + map verification (labels stay until then).
4. Local-voice review, Cornwall + Hampshire/Dorset first.
