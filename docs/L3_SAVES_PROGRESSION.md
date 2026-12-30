# L3 — Saves + progression (Lane C, v50 data proof)

Status: **designed + validator/fixtures built as data; NOT grafted, NOT
hosted, no real save read/migrated/written.** Neil reallocated Claude
LARGE JOB L1–L8 to the Nox team 2026-12-30 (Claude paused ~14:50 GMT).
Latest local v47, live v29. £0, canon locked. Overlay:
`slice/v50-l3-saves-progression-overlay.js` (`window.CB50`).
Sources: AGENTS.md, RULES.md, CLAUDE_LARGE_JOB.md L3,
CLAUDE_N1_N6_REVIEW.md point 7, N4 `save_migration.json` /
`progression.json` / `PROGRESSION_ONBOARDING.md`, NEIL_APPROVALS_N1-N6.md,
and grep of save keys + save code in `slice/*-overlay.js`, `audio-module.js`,
and the v47 build.

## What changed vs N4

N4's 18-key list is **verified complete against the v47 build** for the
pre-v47 era, and 19 "preserved/any" fields are now mostly resolved from
code: inner shapes below are read from the overlays that write them.
Exactly **one** field remains honestly **unspecified** (cb18-liberation
value type — the minified base only tests truthiness). One **new key
post-N4** was found and is flagged, not silently folded in:
`cb47-wire-v1` (Beacon Wire feed/queued/read/pinned/kettle) — Neil/
integrator decision to make it key 19 of the unified record.

## 18-key inner-shape table

Full machine-readable table (name/type/default/evidence per field) is
`CB50.KEYS`. Summary (`code` = read in writing overlay/build):

| Key | Encoding | → section | Inner shape (evidenced) |
|---|---|---|---|
| cb18-liberation-v1 | JSON map | world.liberation | `<areaId>: truthy` — ids norman/mercatoria/square/junction/parade; **value type unspecified** |
| cb18-settings-v1 | JSON | settings.graphics | `{lowFx:bool=false, idx:int 0..4=1}` |
| cb19-daynight | raw string | settings.dayNight | `auto\|day\|dawn\|dusk\|night`, default auto |
| cb19-quests-v1 | JSON | quests.act1 | `{v:1, qi:0..3, si:0..11, done:string[], helpers:{id:{recruited,station}}, artefacts:string[], started:bool}` |
| cb20-sandbox-v1 | JSON | sandbox | `{v:1, scrap:24, destroyed:{id:epochMs}, barricades:[{x,z,rot,hp}]≤12, repair:0..3, upgrades:{edge?}, stationUses:int}` |
| cb22-minimap | raw | settings.minimap | `on\|off` (≠off reads on) |
| cb24-helper-v1 | JSON | helpers.v24 | `{dotMode:station\|follow, queueOutcome:null\|settled}` |
| cb26-stronghold-v1 | JSON | strongholds.bandstand | `{v:1, completions, evidence:string[], street:{}|{x,z,gold,xp,potions}, checkpoint:null\|{instance,stage}, rota:{partySize 1..4,difficulty story\|rota\|fogbound,helper}, lastClearAt:ISO\|null}` |
| cb26-tier | raw, **device-only** | — | `potato\|low\|medium\|high\|ultra`, absent=auto |
| cb26-world-v1 | JSON | world.v26 | `{v:1, areas:{id:{trust 0..100,liberation grey\|contested\|freed}}, npcs:{id:{stage,met,reasonKnown,turnDone}}, marks:{id:{discovered}}, applied:{sourceId:true}, taught:{markType:true}, repairTrust:{id:0..12}, currentArea, supplies 0..99, wallet:{gold,potions}, armband:{earned,mode,auto,earnedFrom}, shop:{inside,mode,visited,trades,doorState}}` |
| cb27-kent-v1 | JSON | counties.kent | `{v:1, districts:{dungeness/dover/canterbury:{freed,step 0..3,lamps 0..3,trust}}, evidence⊆3 ids, betMet, manifestFound, stronghold:{entered,puzzleSolved,bossDefeated,checkpoint}}` |
| cb28-hastings-v1 | JSON | counties.eastSussex | `{v:1, subAreas:{3 ids:{state,trust}}, q1:{step,dotRecruited,dotChoice,boatFlag}, bell:{step,route,artefact,headTurned}, flags:{4 bools}, evidence⊆[boat-bell]}` |
| cb28-interiors-v1 | JSON | interiors.v28 | `{v:1, visited 0..9999, interacts:{id≤24ch:int}≤16 keys}` |
| cb29-interiors-v1 | JSON | interiors.v29 | `{v:1, hints:bool=true, visits 0..9999}` |
| cb30-beach-v1 | JSON | quests.beach | `{tide:low\|rising\|high\|falling, marks:{mark-*:true}, questDone, visited}` |
| cb31-claude-v1 | JSON | campaign.london + townHall | `{counties:{id:bool}, facets:{id:bool}, anchor, rail, sorted:{petition:true}, puzzleDone, queueOut, stampsDone, artefact}` |
| cbSkin | raw, **device-only** | — | `'0'` disables skinned hero; else enabled |
| cb-audio-vols | JSON | settings.audio | `{master .9, music .55, sfx .9, ambience .6}` each 0..1 |

Known validator gaps in existing code (recorded, not fixed here — build
is integrator's): v19 doesn't check `started`/artefact item types; v20
`scrap` isFinite-only, `stationUses` unchecked; v26-world doesn't
sanitise `wallet.potions`/`shop.doorState`; v30 trusts `marks` object;
v31 trusts counties/facets/sorted maps. `CB50.validateKey` caps all of
these at container level (depth ≤6, array ≤512, map ≤256 keys, string
≤512, raw ≤256KB, `__proto__`/`constructor` rejected).

## Validator rules (`CB50.validateKey`, pure)

Statuses: `absent` (defaults) · `ok` · `corrupt` (JSON parse fail →
keep raw backup, tell player) · `invalid` (enum/container/forbidden
key) · `future-version` (`v>1` → **never overwrite**, roll back).
Unknown fields: stripped + reported, never fatal (forward compat).
Unknown enum: field default + warning at migrate time. Imported saves
are never trusted (AGENTS.md).

## Migration spec (spec + fixtures only)

Machine-readable in `CB50.MIGRATION`; 11 fixtures in `CB50.FIXTURES`
(absent/ok/corrupt/future/unknown-field/proto-pollution/raw-enum/
device/oversize/cb47) with expected statuses as the contract.

- **Unified record:** IndexedDB `crusade-britain`/`saves`, keyPath
  `slot`; `{slot, schema:1, savedAt, appVersion, sections, checksum}`
  (FNV-1a integrity, not security). Slots: 3 + autosave **proposed**
  (N4, unapproved) — slot dimension is a Neil decision.
- **Steps:** snapshot raw → validate (corrupt raw backed up verbatim
  `cb-backup-<key>-<date>`, player told) → build in memory (future-
  version aborts all) → write + read-back compare → **dual-write**
  (both formats written, legacy authoritative) until 2 successful
  unified loads in separate sessions → unified authoritative, legacy
  read-only → delete legacy only after rollback window (proposed
  30 days/10 sessions, later of) + export exists.
- **Rollback:** any early failure deletes partial record, legacy
  untouched; dual-write failure → legacy wins, unified marked suspect;
  newer-build record → older build read-only, never downgrade-writes;
  manual "Restore previous format" while legacy present.
- **Backup retention:** last 3 corrupt-raw backups/key, never delete
  the only copy; full pre-migration snapshot until deletion gate;
  player JSON export proposed.
- **IndexedDB fallback:** unavailable/blocked → stay on legacy keys,
  one plain notice, retry next session; write fail → rollback;
  localStorage also gone → in-memory + export prompt, never claim
  saved; quota → prune backups then Wire history, never progress.
- **Device-only split:** `cb26-tier`, `cbSkin` never in record/export/
  co-op. Settings travel with slot (proposal; audio/daynight arguably
  device — Neil decision).

## Progression (approved core, proposal rest)

**Approved by Neil 2026-12-30:** level cap **40**, branch pick every
**5** levels (8 picks: 5–40), **charm** slot. Sign-off-ready proposal:
slots weapon/armour/charm; two branches per skill, free respec at rota
station; XP curve `round(100·level^1.35)` as untuned starting point —
main quest + Stronghold per county tier must alone cover its levels
(no grind gates, RULES). Branch/charm never gate content and never
require skills 2–3 (silence invariant).

## Gates / Neil decisions

1. Fold `cb47-wire-v1` into unified record as key 19? (recommended yes)
2. Save slots: 3 + autosave? Export/import JSON?
3. Settings travel vs device (audio, day/night, minimap, graphics)?
4. Rollback window length; legacy deletion ever, or keep forever?
5. Free respec; XP curve + balance values (with L7 sign-off table).
6. Integrator: graft CB50, dry-run fixtures vs fake store, then a
   **copy** of a real save — never a player's only save; phone verdict.
