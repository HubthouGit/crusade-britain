# STATE.md — where Crusade Britain actually is

Last updated: **2026-12-30** (v67 HUDTidy **BUILT** locally; v59 ShortlistComplete still **LIVE**). Start with [HANDOFF_v67_FOR_NOX.md](HANDOFF_v67_FOR_NOX.md) for a plain-language summary.

**Labels:** **BUILT** = in a build file. **PROPOSED** = document, plan or separate patch only. **AWAITING NEIL** = needs Neil's decision. Older sections below are history; use this current summary where they disagree.

## Current summary — v67 HUDTidy

- **v67 HUDTidy — BUILT**, 30 December 2026, by CB Developer, based on v66. `game/Crusade_Britain_v67_HUDTidy.html`, SHA-256 `84b3f09dcf9e91b53389eb6bbfa037467d15a14541b35660e6e6aa8fdf81d119`. Enemy captions moved to bottom centre, the minimap shrinks to 104×82 on screens 420 pixels tall or less, the Hastings chip reads "Shingle & flint Stade", and the page title and version labels say v67. Frozen and not uploaded.
- **Previous version — BUILT:** v66 EnemyVoice added 42 enemy barks, 4 boss introductions and 3 hero responses. It is unchanged (SHA-256 `45de714e2273549a27a386bde0d2932ff380a02912b0b3df569cf2117428d600`). Enemy voice is still not connected to normal enemy behaviour.
- **Live:** v59 ShortlistComplete. The root `index.html` and `sw.js` still serve v59. **AWAITING NEIL:** upload, hosting and phone verdict for v67.
- **Tests:** CB Tester, **PASS WITH RISKS**. 85/85 scripts have valid syntax, the game starts with 0 errors, Silence matches v66, and the corrected escort test completes 13/13 quest steps and 3/3 quests. The v66 `walk_out` stall was caused by the test method, not the quest. Captions now clear the quest tracker and location information.
- **Open risks:** the caption covers the older message strip (`#cb24bark`, including the heckle warning), and the Hastings panel (`#cb29panel`) covers the caption. In portrait, the caption overlaps controls behind the screen asking the player to rotate the phone. The minimap still covers Fullscreen and Low FX. Barks and boss introductions can still appear during Silence if the calling code omits the instruction to hide them.
- **Not verified:** Samsung A07 or other real phones, real-device performance, live enemy AI. CB Tester did not test 640×360.
- **v68 — PROPOSED; starting it is AWAITING NEIL.** Grey-to-colour fix (CB Graphics World); shared caption and boss-introduction queue that stays silent during Silence (design approved by Neil, CB Developer Quests); CB Audio S1–S3, which are not in v67 (consistent Silence sound, automatic caption suppression, caption timing); HUD layout styles (CB Graphics HUD); Potato-tier `morphAttributes` fix (CB Developer Performance).
- **Other PROPOSED work, AWAITING NEIL:** progression proposal, Talk Screen fit audit, reusable scenery specs for future counties, and the county coverage map. The coverage map lists 12 conflicts between the build, PR #1 and the documents. Review these before adding PR #1.
- **Upload rule:** before finalising or uploading any version, update the README and related documents for Nox in plain language.

Update this file and
`state.json` whenever the current build, live build, known fails or next step
changes. If this file is stale, the handoff has failed — fix it first.

## One line

Handcrafted British districts (open free-roam) + instanced Stronghold runs
with a boss at the end + Beacon Phone/BeaconOS, liberating grey counties
toward a hardest-possible London. Vertical slice in Zone 1 (St Leonards);
architecture proof built; most of Britain still to build.

## Builds

The newest build is v67, in the first row. The other rows include earlier records for reference.

| What | Where | Status |
|---|---|---|
| **Latest local build (v67)** | `game/Crusade_Britain_v67_HUDTidy.html` (2,827,113 bytes) | **BUILT** 2026-12-30 from v66. Not uploaded. **AWAITING NEIL** for upload and hosting. |
| **Live hosted build** | https://hubthougit.github.io/crusade-britain/ (repo HubthouGit/crusade-britain) | **v59 ShortlistComplete** (hosted 2026-12-30 with Neil approval, commit `789c26be553ec23f50b17c45b8063c24fc99e606`, hosted index 2,627,808 bytes in `hosted-v59/`, SW cache `crusade-britain-v59-shortlist-complete`, network-first). Replaced v29. Static title fixed in hosted copy (local v59 static title still says v32; runtime title v59). Verified live title/manifest/sw.js/icon 200. Neil A07 phone verdict pending. |
| **Earlier local build (v61)** | `slice/Crusade_Britain_v61_DialoguePub.html` (single file, 2,688,509 bytes) | Built 2026-12-30, **not hosted** — live remains v59. Base v60 untouched (md5 `01c403ddbf75fbc32934e6a25a392cf6`). Grafts endearment dialogue + boss cutscene tiers (`CBDialogue`, save `cb61-dialogue-v1`: regional sincere/trust-gated, enemy weaponised, hero spoken lines, low enemy bark-only, mini/big boss pre-fight intro Skip-to-fight) and pub rest/drink (`CBPubs`, save `cb61-pub-v1`: Rested +5 core 30 active min, sleep sober/tab, 6-unit landlord cap, no driving) via `slice/v61-*-overlay.js` + glue `CB61`; proof pub The Proof Arms registered as seamless CB30Doors instance door (walk-in top-card, no bottom prompt/fade; DOM pocket, no 3D interior yet). Dot/Queue-Warden quest internals not rewired (canon line-length decision pending); scenes via `?dialogue=dot-bell-talk` / `?boss=queue-warden-intro` / `?pub=1`. test-v61 18 PASS/0 FAIL/0 errors (740×360/915×412/360×740), prototype regressions 88+14+114 PASS, screenshots `slice/shot-v61-740-{dot-dialogue,boss-intro,pub}.png`. Silence invariant held. Neil A07 verdict + hosting approval pending. |
| **Earlier local build (v66, final save 2026-12-30)** | `slice/Crusade_Britain_v66_EnemyVoice.html` (2,826,908 bytes); repo `game/Crusade_Britain_v66_EnemyVoice.html` | v62 DistrictManager → v63/v64 allocation notes → v65 BeaconWireQA → **v66 EnemyVoice** (ChatGPT G2: 42 barks/7 factions, 4 boss intros, CB66 shuffle-bag/caps/suppression). test-v66 17 PASS/0 FAIL. Allocation rev5: Nox/team 35, Claude 25, ChatGPT 30, Gemini 5, Grok 5, pool 0. **Not hosted; live remains v59.** Neil A07 verdict + hosting approval pending. |
| Adopted base lineage | Neil's uploaded NoobsTech v15 → v16 → … → v26 | See BUILD_LINEAGE.md. Older Slice/3D/Dungeon lines are retired; storyline carried over. |

## What v27 adds

Kent county signed off by Neil and grafted: Dungeness/Dover/Canterbury, Bet Deal, port manifest, Canterbury Filing Office Stronghold, Deputy Registrar, silence caster moved to market square (16m clear), Dover apron modelled, OSM bearings checked © OpenStreetMap contributors. DOM county/Stronghold overlay, not 3D districts yet. Test slice/test-v27.mjs 12 PASS/0 FAIL/0 errors.

## What v26 proves (built, headless-verified)

- Open district + **Bandstand Vaults Stronghold**: Rota finder tile in Beacon
  Phone, door entry, trash → Signal Relay puzzle → Form 27B Sorting puzzle →
  Queue Warden mini-boss → boss (name "Vault Registrar" provisional) →
  Bandstand Lantern artefact evidence card → fade back, street changes.
- **Resistance trust** per area (Hostile→Wary→Neutral→Helper→Lampkeeper)
  beside liberation; chalk lit-window marks; armband pocketed in grey areas,
  worn when freed.
- **Corner-shop interior** (Norman Road): trust-gated door, ~0.4 s fade pocket
  room, talk choices, trade lite, persisted.
- **Systems**: CC0 texture Phase A behind `?tex=cc0` (procedural proof swap +
  provenance gate — **no real CC0 scans downloaded yet**); human physics
  phase 1 (shadow/non-invasive controller); cross-device tiers
  Potato→Ultra with detection + `?tier=` override + dynamic resolution.
- Silence fairness held throughout (RULES.md).

## Known fails / honest limits (do not paper over)

- **Potato tier over budget**: 55 draw calls / ~124k tris vs 40 / 60k target.
  Merged-mesh LOD decimation still needed. (Medium/A07 tier is the design
  centre: ≤60 calls / ≤150k tris.)
- Shop/Stronghold are DOM pocket-room/instance overlays, not 3D interiors.
- Physics is phase 1 shadow mode; full controller per HUMAN_PHYSICS.md.
- Co-op is scaling maths only — no networking built.
- Graphics: high-end-mobile cinematic stylised-real. **Not AAA/hyperreal.**
  Reference-look estimate ~35% at v21, rising; literal painted-portrait
  quality is not achievable real-time on a phone browser at £0.
- Existing generated art in `art/` (embedded in v16): **licence unverified,
  prototype-only** until proven otherwise. See LICENCES.md.
- Headless Chromium/SwiftShader FPS is not phone FPS. Neil's A07 verdict is
  the gate for v21–v26 feel/performance (v20 phone verdict: 90–100 FPS, good).

## Direction locked by Neil (2026-12-30 unless noted)

- **Graphics style (Neil, 30 December 2026):** early-20th-century British,
  flat caps and long coats; rainy, dramatic and painterly. Reference images
  pending. **PROPOSED** as future art; not built into v67. The existing
  modern-world direction below is kept unchanged; ask Neil if the two
  appear to conflict.

- £0 maximum quality; Three.js; landscape-only; true-metre scale
  (1 unit = 1 m, only distances between places compress).
- Grey/decaying world; colour returns **per freed area only**.
- Place authenticity: every place recognisably itself (Edinburgh ≠ red-brick
  terrace with a sign change); seaside places have a real beach; local
  landmarks + local voice. Reusable kits underneath, identity on top.
- Modern world: modern vehicles (generic, no badges), rounded characters,
  average UK heights, wider streets with pavements + roads.
- Classes: Breakwater (tank), Boffin (gadget DPS), Scrapper (melee),
  Street Medic (healer). Optional 5th (The Postie) undecided.
- Hybrid Signal Beacon: ancient Flame, modern housing. Beacon Phone with
  BeaconOS, camera/photo quests, landscape map (designed; build in TODO).
- Resistance = the **Beacon Rota** / Lampkeepers; trust earned street by
  street; chalk lit-window symbol. (Identity doc is proposal-grade; Neil
  approved the direction, names still his to confirm.)
- County zones (WoW-style): player-chosen liberation order after a locked
  St Leonards start; difficulty rises per county freed + London proximity;
  London hardest, endgame boss Prime Mandator. (Design docs done; Neil said
  "go with it" for districts+Strongholds; county details await his picks.)
- Company name for now: **Noob Tech Limited**.

## Next step (head-developer order; Neil can re-sequence any time)

Current next steps:
1. Nox reviews v67 (**BUILT**).
2. Nox and Neil decide on uploading v67. **AWAITING NEIL.**
3. Nox reviews the PR #1 conflicts.
4. Nox receives v68 patches (**PROPOSED**). Building v68 is **AWAITING NEIL.**

Earlier next steps (history):

1. Neil phone verdict on v26 (+ hosting decision — do not host unasked).
2. Potato merged-mesh LOD; real CC0 texture fetch/process (Phase A proof).
3. CPU vertex-skinned rounded hero (V25_SKINNED_HERO.md).
4. Hastings Old Town district build (V25_HASTINGS_OLD_TOWN.md), staged.
5. BeaconOS shell + camera/photo quests; landscape map proof.
Then Act I depth → counties → co-op. Full list: TODO.md.

## Progress estimate + cross-AI allocation

- Finished polished game **~22–28%**; reference graphics look **~42–48%**
  (2026-12-30 estimates, basis in WORK_ALLOCATION.md; ~50–90 sessions left).
- Other AIs may be allocated chunks by lane — FRONT (Nox/team, owns version
  numbers), MIDDLE (county/Stronghold packs), END (London/finale backwards)
  — under the claim protocol in `WORK_ALLOCATION.md`. Nox integrates;
  Neil approves hosting/canon/spending always.
- **Leftover work allocated to Claude (Neil, 2026-12-30, supersedes the
  equal-25% split for unstarted external work):** Claude gets 100% of the
  leftover allocatable pool (former ChatGPT END, Gemini MIDDLE/cross and
  Others placeholder chunks), queue C1–C9 in WORK_ALLOCATION.md, one
  claimed chunk at a time, returned via Neil to Nox who merges each into
  a new version. Nox/team keep FRONT + integration + version minting +
  hosting gate. ChatGPT/Gemini/Grok/Others inactive unless Neil rebalances.
  GitHub handoff bundle refreshed locally 2026-12-30; **not pushed** —
  publishing the updated README/docs needs Neil's approval.
- **Time estimate equal split (TIME_ESTIMATE.md):** almost finished 44–78
  total sessions, 11–20 each AI; parallel calendar factor 35–45% after
  integration/relay/gates = 15–35 calendar sessions. Steady 1/day 5d/wk:
  **~3–7 weeks almost finished**, marathon ~1–3, casual ~5–12. Serial relay
  erases saving; ~2x uncertain.

## Delegation status

2026-12-30 Neil temporarily delegated team yes/no decisions to Nox as head
developer ("until I say stop"), preserving: £0, canon locked, nothing hosted
or published without Neil. **Verify with Neil before relying on this** if you
are reading this later than 2026-12-30.

## v28
Potato LOD in budget headless, real CC0 ?tex=cc0, 3D interiors/furniture, Hastings staged. Not hosted, phone verdict pending.

## Neil v28 phone verdict + v29
Neil 2026-12-30: "v28: boot OK / Hastings OK / interior OK / FPS ~90 / worst thing: graphics unfinished." Recorded as phone gate PASS for boot/Hastings/interior/FPS; graphics finish became v29 priority. Live remains v20; hosting still needs Neil approval.

v29 Graphics Finish (base v28 untouched): CC0 textures default-on with procedural fallback (?tex=proc, ?gfx=off A/B), grade/lighting/material variation/window variation/wet ground/hero light (skipped Potato/Low), CPU-skinned rounded hero 1 draw call with ?skin=0 fallback, interiors dollhouse camera + furniture finish, first 3D Hastings Old Town pocket (net shops/Stade/twittens/church/railway, per-area grey→freed), opening CRUSADE BRITAIN title in Union Jack colours (Neil suggestion, CSS only), History Codex 1066 panel (UK_HISTORY_LANDMARKS §10, 7 cards, DOM only). Test slice/test-v29.mjs 12 PASS/0 FAIL/0 errors at 740x360, 915x412, 360x740; ledger spawn menu 50 calls/125,046 tris headless. Screenshots shot-v29-740-opening/codex + lane shots. Honest limits: headless SwiftShader only, A07 look/FPS/thermal unverified; Hastings proof pocket not full district; hero procedural blockout not mocap; interior input yaw/panel compaction debt; pre-existing Potato morphAttributes bug flagged. Next: Neil phone verdict v29, then hosting decision / Potato fix / full district swap.

## v29 hosted live (2026-12-30)
Neil approved "update the live build". Pushed hosted-v29/ (index.html 2,127,625 bytes with manifest link/icon/SW registration, manifest.json, sw.js cache crusade-britain-v29-graphics-finish, icon.svg) to HubthouGit/crusade-britain main, commit e2e771f4bab2013a268eadd0d69b5c9d8a0e8d2a, replacing v20. Verified live https://hubthougit.github.io/crusade-britain/ title "Crusade Britain — v29 Graphics Finish (Zone 1 + Kent + Hastings)", manifest.json and sw.js v29 cache serving. If phone shows old v20, close fully/reopen (SW network-first clears stale caches). Next: Neil A07 verdict.
## v48–v55 LARGE JOB reallocated to team (2026-12-30)
Claude ran out of work time (reset ~14:50 GMT); Neil reallocated L1–L8 back to Nox team. Lanes A–E delivered, integrated sequentially base-untouched, DOM/data proofs zero draw calls, not hosted, live v29: v48 L1 map/beach/cast (28 proposal districts, 0 verified), v49 L2 Strongholds (10+1, 31 rooms/doors), v50 L3 saves/progression (18 keys), v51 L5 Beacon Wire notices (233), v52 L6 district life (21 districts/63 interiors, Chesil corrected PEBBLE_COBBLE), v53 L7 onboarding/accessibility, v54 L8 endgame/co-op any-8, v55 L4 audit v2.2 (snapshot: 51 overlays/62 JSON, 8 old-pack failures, 12 warnings, exit 1). Tests test-v48..v55 each 10 PASS/0 FAIL/0 errors at 740/915/portrait (v49 harness shape fixed + retested; corrected v52 chain retested via v55). Claude paused — does not resume L1–L8 on reset unless Neil reassigns. Neil A07 verdict + hosting approval gate.

## v62 DistrictManager (2026-12-30, earlier local build, not hosted; live v59)
`slice/Crusade_Britain_v62_DistrictManager.html` (2,795,740 bytes), base v61
untouched (md5 `782f78adf7aba63fd61f588abc85291d`). Grafts Lane A district
template (`CBDistrictTemplate`) + interior instance manager (`CBInteriors`)
via `slice/v62-*-overlay.js` + glue `CB62`, DOM/data only, 0 new draw calls.
All five host hooks wired (gateCoreSpawns/cullDistrict/teleportHero/
setHudDistrict/syncLiberation); swap report `unwired=[]` both ways, HUD
#loc switches St Leonards<->Hastings Old Town, core enemies gated/restored,
liberation read from CB28 (hills grey). Honest geometryMode stays
`full-pocket-data+proof-pocket-3d-delegate`: full-pocket geometry, authored
west-gate landing, Hastings full-pocket doors and P1-P7 spawn actors remain
unbuilt/unwired. Interiors: proof-pub + Bandstand Vaults instances
registered (save keys cb62-interior-*), seamless via CB30Doors watcher /
CB62 API, Stronghold panel-Leave only, no 3D interior geometry yet.
Gemini boss-intro contract embedded + filed
`slice/packs/dialogue/boss_intro_contracts.json`, validated vs live boss
scenes; Beacon Wire shuffle-bag checklist in CB62.validateWire/wireDraw
(v47 interval draw not routed through gate — unwired, reported).
Save `cb62-district-v1`, reload `?restore=1` restores district.
test-v62 29 PASS/0 FAIL/0 errors (740x360/915x412/360x740); prototype
regressions lane-a 24 + interiors 50 PASS. Screenshots
`slice/shot-v62-{740-district,740-interior,915-district,360-portrait}.png`.
Silence invariant held. Neil A07 verdict + hosting approval pending.

- 2026-12-30 rev3: Gemini jobs scrapped by Neil, Grok re-added 15% (Gemini 0%), G1/G2 reassigned to Grok. Latest local v63 GrokAllocation (unhosted), live v59. Grok start GROK_START_HERE.txt.
- 2026-12-30: ChatGPT G1 QA merged, latest local v65 BeaconWireQA (unhosted), live v59, G2 Enemy Voice assigned ChatGPT.
- 2026-12-30 rev4: Neil moved Grok's share/jobs to ChatGPT (Grok 15→0, ChatGPT 10→25, total 100). G1/G2 reassigned to ChatGPT. Latest local v64 ChatGPTAllocation (unhosted), live v59. ChatGPT start CHATGPT_START_HERE.txt.
- 2026-12-30: ChatGPT G2 Enemy Voice merged, latest local v66 EnemyVoice (unhosted), live v59, test-v66 17 PASS. Allocation rev5: pool 20 split equally Claude/ChatGPT/Gemini/Grok +5 each => Nox/team 35, Claude 25, ChatGPT 30, Gemini 5, Grok 5, pool 0, total 100. G3 Helper Voice assigned ChatGPT.
- 2026-12-30: CB Developer built v67 HUDTidy, **BUILT** locally on v66. CB Tester: PASS WITH RISKS. Upload **AWAITING NEIL**; live remains v59.

- 2026-12-30 rev6 Shared Pool reset (100%, quota 20%/AI); latest local v68 SharedPool unhosted, live v59. Grok planned v68 renumbers v69+.
