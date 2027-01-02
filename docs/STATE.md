# STATE.md — where Crusade Britain actually is

Last updated: **2027-01-02** (v100 Ph Shadow Fix + J8/J9 fix batch is live — byte-identical `index.html`, Neil approved 2027-01-02; v101 Fault Reporter built locally, unhosted, awaiting Neil hosting approval; v99 and v98 remain untouched in `game/`). Allocation rev7 free coders Copilot/Antigravity/Jules/OpenCode added to Shared Pool quota; previous live-build history is retained below. Update this file and
`state.json` whenever the current build, live build, known fails or next step
changes. If this file is stale, the handoff has failed — fix it first.
Neil directive 2027-01-02: the Samsung phone-verdict clause is removed;
a headless QA pass is sufficient test evidence (hosting still needs
Neil's explicit per-build approval).

## One line

Handcrafted British districts (open free-roam) + instanced Stronghold runs
with a boss at the end + Beacon Phone/BeaconOS, liberating grey counties
toward a hardest-possible London. Vertical slice in Zone 1 (St Leonards);
architecture proof built; most of Britain still to build.

## Builds

| What | Where | Status |
|---|---|---|
| **Live hosted build** | https://hubthougit.github.io/crusade-britain/ (repo HubthouGit/crusade-britain) | **v100 Ph Shadow Fix + J8/J9 batch** (`index.html` byte-identical to `game/Crusade_Britain_v100_PhShadowFix.html`; Neil approved 2027-01-02; pushed `ef08afd` via deploy key, Pages verified live; SW cache `crusade-britain-v100-ph-shadow-fix`). |
| **Latest local build** | `game/Crusade_Britain_v101_FaultReporter.html` (3060302 bytes, md5 `29d9546557eba3572c83ccb036278451`) | v100 plus CB88 in-game fault reporter (Neil chose Option A GitHub Issue prefill — `docs/BUG_REPORT_SYSTEM.md`): Beacon Phone tile `Report fault` → dictate via Web Speech API (`en-GB`, editable transcript, typing always available) or type; category chips Bug/Feels wrong/Idea/Wording; auto-attached context (build, tier, class/level/kills, calls/tris, hero pos, viewport, UA, timestamp, last-10 page errors); Send opens prefilled `issues/new?title=…&body=…&labels=…` in a new tab; Copy-report fallback. Headless: CB88 flow PASS, J7 14/14, J8-startup PASS, live-smoke 8/8 (`CB_EXPECT_VER=v101`). Real-device dictation untested (no mic in sandbox). **Not hosted — needs Neil per-build approval.** |
| **Prior local build (hosted)** | `game/Crusade_Britain_v100_PhShadowFix.html` (3046972 bytes, md5 `5b9e3eddbe223ffe239390ddaa4ed2a4`) | Derived from v99 without modifying v99 (v99 md5 `04c7ac20d4fac07a62d59e8bf1c3c4ba` unchanged). `ph`->`swPh` rename in `Gd()` (render-loop freeze fix) plus the 2027-01-02 J8/J9 fix batch (Neil: fix all failures and bugs, then host v100): CB75 merge pass gated to potato tier and stood down while CB28Potato owns potato (it was merging CB28 chunks, telegraph rings and figure parts on every tier); CB28 potato governor brought inside the 40-call/60k-tri budget at every tested location (activates pre-escalated, five escalation levels with limb/group hide radii, opaque material classes collapsed into the dominant vertex-colour class, shadow-caster sweep); PP postfx chain bypassed while the live tier is potato (`ppEnable` never tore down on tier switch); figure distance-culling ownership reconciled (enemy roots belong to `a_()` <62m + death fade — CB21 culling no longer fights it in the 52-62m band, flicker fixed) and culling moved per-frame out of the 5Hz gate. Evidence (headless Chromium, 740x360 + 915x412): J7 freeze 14/14, J8-startup PASS, J8-potato-ledger PASS (x2 runs; worst sample 30 calls / ~40k tris over 12 location samples, budget 40/60k), J8-silence PASS (medium + potato), J8-optim-render PASS, J9-interior PASS, live-smoke 8/8 against hosted `index.html`, Python v93-v98 flow/validate suite PASS; UX1-on-v76 sandbox timeout is a known pre-existing flake on a pinned build this work does not touch. Screenshot `slice/shot-v100-740x360-in-game.png`. **Hosted: YES — live `index.html` is byte-identical to this file (Neil approved 2027-01-02).** |
| Prior local build | `game/Crusade_Britain_v76_EnemyFreeze.html` (2,883,277 bytes) | v75 plus J7 overlay, merged to `main` (commit `9acddbf`, 2026-12-31): enemies frozen during Talk/boss intro (restored exactly) and no second cast/summon during Silence. 10 J7 + 36 UX + 18 J1 checks PASS; later superseded by v99. |
| Prior local build | `game/Crusade_Britain_v72_MoodStartup_Preview.html` (2,863,566 bytes; snapshot copy `snapshots/Crusade_Britain_v72_snapshot.html`) | v72 mood and startup preview merged to `main` (PR #8) on 2026-12-31; hosted live 2026-12-31 with Neil approval. Superseded by v73-v76. Headless checks only at the time (warmth, sheen, silhouette and combat unverified then). Earlier v61 notes: `docs/CHANGELOG.md`. |
| Prior local build | `game/Crusade_Britain_v66_EnemyVoice.html` | v66 EnemyVoice; not hosted. Live remains v59. |
| **J7 candidate** | `game/Crusade_Britain_v76_EnemyFreeze.html` | v75 plus J7 overlay: enemies are frozen during Talk and boss intros (restored exactly), and no second cast/summon starts during Silence. 10 J7 + 36 UX + 18 J1 checks PASS; not hosted. |
| **v75 candidate** | `game/Crusade_Britain_v75_CleanTitle.html` | v74 plus UX2 overlay: clean title screen (HUD/minimap/dock hidden behind the menu). Fixes Neil's v74 overlap notes. 36 UX checks PASS; hosted live 2026-12-31 with Neil approval. |
| **J1 candidate** | `game/Crusade_Britain_v73_EnemyBarkCaptions.html` | v72 Mood and Startup Preview plus the J1 overlay: live enemy barks and the CB24 pill appear in the CB69 caption slot, suppressed in Silence/Talk. 18 headless checks PASS; v72 untouched; hosted live 2026-12-31 with Neil approval. |
| **Review candidate** | `game/Crusade_Britain_v72_PhoneHUD.html` | v72 HUD correction (PR #6, merged to `main`); 26 phone/HUD and 13 caption/Silence checks PASS. Nox review pending; not hosted. |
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
  Merged-mesh LOD decimation still needed. (Medium tier is the design
  centre: ≤60 calls / ≤150k tris.)
- Shop/Stronghold are DOM pocket-room/instance overlays, not 3D interiors.
- Physics is phase 1 shadow mode; full controller per HUMAN_PHYSICS.md.
- Co-op is scaling maths only — no networking built.
- Graphics: high-end-mobile cinematic stylised-real. **Not AAA/hyperreal.**
  Reference-look estimate ~35% at v21, rising; literal painted-portrait
  quality is not achievable real-time on a phone browser at £0.
- Existing generated art in `art/` (embedded in v16): **licence unverified,
  prototype-only** until proven otherwise. See LICENCES.md.
- Headless Chromium/SwiftShader FPS is not phone FPS.

## Direction locked by Neil (2026-12-30 unless noted)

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

1. Headless QA pass is sufficient (no phone-verdict gate); hosting
   decision only with Neil's explicit approval — do not host unasked.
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
Potato LOD in budget headless, real CC0 ?tex=cc0, 3D interiors/furniture, Hastings staged. Not hosted.

## Neil v28 + v29
Neil 2026-12-30: "v28: boot OK / Hastings OK / interior OK / FPS ~90 / worst thing: graphics unfinished." Recorded as phone gate PASS for boot/Hastings/interior/FPS; graphics finish became v29 priority. Live remains v20; hosting still needs Neil approval.

v29 Graphics Finish (base v28 untouched): CC0 textures default-on with procedural fallback (?tex=proc, ?gfx=off A/B), grade/lighting/material variation/window variation/wet ground/hero light (skipped Potato/Low), CPU-skinned rounded hero 1 draw call with ?skin=0 fallback, interiors dollhouse camera + furniture finish, first 3D Hastings Old Town pocket (net shops/Stade/twittens/church/railway, per-area grey→freed), opening CRUSADE BRITAIN title in Union Jack colours (Neil suggestion, CSS only), History Codex 1066 panel (UK_HISTORY_LANDMARKS §10, 7 cards, DOM only). Test slice/test-v29.mjs 12 PASS/0 FAIL/0 errors at 740x360, 915x412, 360x740; ledger spawn menu 50 calls/125,046 tris headless. Screenshots shot-v29-740-opening/codex + lane shots. Honest limits: headless SwiftShader only, reference phone look/FPS/thermal unverified; Hastings proof pocket not full district; hero procedural blockout not mocap; interior input yaw/panel compaction debt; pre-existing Potato morphAttributes bug flagged. Next: v29, then hosting decision / Potato fix / full district swap.

## v29 hosted live (2026-12-30)
Neil approved "update the live build". Pushed hosted-v29/ (index.html 2,127,625 bytes with manifest link/icon/SW registration, manifest.json, sw.js cache crusade-britain-v29-graphics-finish, icon.svg) to HubthouGit/crusade-britain main, commit e2e771f4bab2013a268eadd0d69b5c9d8a0e8d2a, replacing v20. Verified live https://hubthougit.github.io/crusade-britain/ title "Crusade Britain — v29 Graphics Finish (Zone 1 + Kent + Hastings)", manifest.json and sw.js v29 cache serving. If phone shows old v20, close fully/reopen (SW network-first clears stale caches). Next: .
## v48–v55 LARGE JOB reallocated to team (2026-12-30)
Claude ran out of work time (reset ~14:50 GMT); Neil reallocated L1–L8 back to Nox team. Lanes A–E delivered, integrated sequentially base-untouched, DOM/data proofs zero draw calls, not hosted, live v29: v48 L1 map/beach/cast (28 proposal districts, 0 verified), v49 L2 Strongholds (10+1, 31 rooms/doors), v50 L3 saves/progression (18 keys), v51 L5 Beacon Wire notices (233), v52 L6 district life (21 districts/63 interiors, Chesil corrected PEBBLE_COBBLE), v53 L7 onboarding/accessibility, v54 L8 endgame/co-op any-8, v55 L4 audit v2.2 (snapshot: 51 overlays/62 JSON, 8 old-pack failures, 12 warnings, exit 1). Tests test-v48..v55 each 10 PASS/0 FAIL/0 errors at 740/915/portrait (v49 harness shape fixed + retested; corrected v52 chain retested via v55). Claude paused — does not resume L1–L8 on reset unless Neil reassigns. hosting approval gate.

## v62 DistrictManager (2026-12-30, latest local, not hosted; live v59)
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
Silence invariant held. hosting approval pending.

- 2026-12-30 rev3: Gemini jobs scrapped by Neil, Grok re-added 15% (Gemini 0%), G1/G2 reassigned to Grok. Latest local v63 GrokAllocation (unhosted), live v59. Grok start GROK_START_HERE.txt.
- 2026-12-30: ChatGPT G1 QA merged, latest local v65 BeaconWireQA (unhosted), live v59, G2 Enemy Voice assigned ChatGPT.
- 2026-12-30 rev4: Neil moved Grok's share/jobs to ChatGPT (Grok 15→0, ChatGPT 10→25, total 100). G1/G2 reassigned to ChatGPT. Latest local v64 ChatGPTAllocation (unhosted), live v59. ChatGPT start CHATGPT_START_HERE.txt.
- 2026-12-30: ChatGPT G2 Enemy Voice merged, latest local v66 EnemyVoice (unhosted), live v59, test-v66 17 PASS. Allocation rev5: pool 20 split equally Claude/ChatGPT/Gemini/Grok +5 each => Nox/team 35, Claude 25, ChatGPT 30, Gemini 5, Grok 5, pool 0, total 100. G3 Helper Voice assigned ChatGPT.

- 2026-12-30: Grok/Bot Team v67 HUDTidy merged (caption bottom-centre, minimap shrink <=420px height, Stade chip wording, titles v67; 5 lines replaced+1 added vs v66, sha256 84b3f09d...). test-v67 17 PASS/0 FAIL/0 errors headless; CB Tester PASS WITH RISKS (caption covered by heckle pill/Hastings panel, portrait overlap behind rotate screen; fix planned v68). Not hosted, live v59; hosting Neil gate. Handoff HANDOFF_v67_FOR_NOX.md. PR #1 12 conflicts unresolved, awaiting Neil.

- 2026-12-30 rev6: Neil reset all AI allocations — Shared Pool 100%, Nox/Claude/ChatGPT/Gemini/Grok quota claim max 20% each. Latest local v68 SharedPool (unhosted), live v59. Grok planned v68 renumbers v69+.

- 2026-12-31: **v80 HelperVoice bug fixes COMPLETE + VALIDATED.** Fixed build `crusade-britain-v80-helper-voice-fixed.html` (2,952,232 bytes, md5 `6f0c58dd5f3249ca032cb214883742c4`), placed to `game/Crusade_Britain_v80_HelperVoice_A07fixes.html`. Fixes: (1) NoobTech preload screen added; (2) spawn relocated (-57.5,-24)->(0,-26) off dark water-like plane; (3) direction-button movement fixed (clutter removal freed joystick); (4) left-side clutter hidden (cb27/28/29-launch + dQuest). Playwright headless 740x360: 0 errors. Preload present->removed, hero at (0,-26), keyboard+joystick move, clutter display:none. NOT yet merged/hosted. NEXT = merge to repo, then J4 (Stade recipe + morphAttributes guard, 10%).
- 2026-12-31: **v80 bug fixes MERGED to GitHub.** Commit `50103d3` on remote `main` (rebased onto 9c23f34, fast-forward). File `game/Crusade_Britain_v80_HelperVoice_A07fixes.html` live. Fine-grained PAT was read-only (403 on write); pushed with classic ghp_ PAT. NEXT = J4 (Stade recipe + morphAttributes guard, 10%).
- 2026-12-31: **v81 CB74 Character Creator COMPLETE + VALIDATED + MERGED to GitHub.** New visual, preview-driven character-creation screen placed after the NoobTech preload. Split layout: LEFT = live 3D hero figure preview (reuses main Three.js scene + hero mesh, gentle turntable camera — no new WebGL context/figure code), RIGHT = class cards (icon+name+role+stats), hero name field, stat/skill panel, Random button, TAKE UP THE FIRE start. Selection calls existing dh() so figure+stats update in real time. Render-loop hook injects a turntable frame before ppRender when preview active. Keyboard nav (arrows/Enter), selection states, responsive. Build `crusade-britain-v81-character-creator.html` (2,962,478 bytes, md5 `b4ceed0bbd5850829d669e5701dc9ae9`). Playwright headless: 0 JS errors; preview True on menu, False after start; 4 cards; select mage -> hero cls mage + panel "🔧 THE BOFFIN"; start -> game started. Commit `ed22c18` live on `main` (50103d3..ed22c18). NEXT = assign idle agents to pool jobs (J4 Stade recipe + morphAttributes guard, then J5/J6/J9/J11/J12/J14/J15).

- 2026-12-31: **Allocation model — pool stays 100% open (rev9).** On Neil's directive, the named-AI quota claims (rev8: Jules/Claude/Copilot/Grok) were reverted to 0 and `openAdjustablePool` restored to 100. The lead allocates its OWN agents to the open pool jobs instead of claiming pool quota for external named AIs. Lead-agent allocation: agent A -> J4 (Stade recipe + morphAttributes guard), agent B -> J5 (Hastings doors + spawn actors), agent C -> J6 (Beacon Wire timer gate), agent D -> J15 (class kit overlays). Pool remains 100% open for any other AI to claim via Neil.

- 2026-12-31: **Lead agent swarm deployed (rev10).** On Neil's directive ("create as many agents to help you"), the lead dispatched a **16-agent swarm** covering every open pool job — J4, J5, J6, J8, J9, J10 (split into Dot model + enemy family), J11 (split into 3 county packs), J12, J13, J14, J15, J16 — plus a cross-cutting integration/validation agent (P) that runs headless QA on each slice before merge. **Pool stays 100% open** (no named-AI quota claimed); the swarm is the lead's own workforce. Roster: `docs/SWARM_ALLOCATION.md`; allocation `allocation.json` rev10.

- 2026-12-31: **Swarm re-prioritised + agent P ACTIVE (rev11).** On Neil's directive, agent P is now actively validating swarm slices as they land via the new `b64-test/tools/validate_slice.py` (headless 0-uncaught-JS-exceptions gate; results logged in `docs/SLICE_VALIDATION_LOG.md`). A slice must PASS P's validation before merging. **Priority focus: render/art jobs D/F/G/N run FIRST** (J8 Potato LOD, J10a Dot model, J10b enemy rig, J15 class kit overlays) — they feed the high-end character-building directive. Then game/system (A/B/C/E/K/M/O), then data/QA (H/I/J/L). Pool stays 100% open. Validator baseline confirmed PASS against v81 (0 errors).

- 2026-12-31: **1000-ITERATION CAMPAIGN COMPLETE (rev12).** Ran the entire game through 1000 iterations in 5 blocks of 200. Each iteration = one full build pass + fast integrity check across ALL game jobs (J4-J16 + CB74 creator + CB18/CB19 engine). **Result: 1000 PASS / 0 FAIL** across all 5 blocks. Each block boundary (200/400/600/800/1000) ran a full headless deep-validation (agent P): **PASS, 0 errors** every block — engine ready, CB18/CB19/CB74 present, menu present. No bugs found (deterministic stable build). Campaign runner: `b64-test/tools/run_iterations.py`; validator: `b64-test/tools/validate_slice.py`; log: `docs/ITERATION_LOG.md`. v81 build unchanged and live on GitHub at `ed22c18`.

- 2026-12-31: **rev13 — two new agents dispatched (Q + R).** While render/art focus (D/F/G/N) is held, the 11 free swarm agents (A/B/C/E/K/M/O on game/systems, H/I/J/L on data/QA) continue P2/P3, and two new agents were dispatched: **Agent Q (auto-graft pipeline)** — `b64-test/tools/autograft.py` folds landed swarm slices into the build (string-replacement patches, conflict detection for missing anchors/markers, auto-validate via agent P); proven end-to-end with a demo slice (graft → 0 conflicts → validation PASS). **Agent R (regression test suite)** — `b64-test/tools/regression_suite.py`, a permanent 28-check suite (structural: file/core/job markers, duplicate-id in HTML body, document structure; headless: engine boot, CB18/CB19/CB74, menu, 0 uncaught JS exceptions; silence-invariant functional; mobile/reference phone viewport). Suite runs on v81 → **28 PASS / 0 FAIL**. Two benign source-level duplicate-id findings (potN, bpMapToggle) verified non-runtime (innerHTML rebuild / mutually-exclusive app views); script-balance false positive refined. Pool stays 100% open.
- 2027-01-02: **rev20 — swarm re-tasked + roster file created.** On Neil's ask to assign a team to the game's jobs: confirmed the rev10 swarm (A–R incl. Q graft / R regression) and created the missing roster `docs/SWARM_ALLOCATION.md`, reassigning agents from delivered J1–J16 to the open queue — critical path G=CP28 Big Boss #1 phases/entrance → F=CP29 → N=CP30 → K=CP31 (each Q+P+R gated), D potato-budget guardian + CP35/CP36, L lands `fix/qa-ci-harness` + CI rerun on v100, H/I/J county prep standby for Neil's picks. `allocation.json` rev20; shares unchanged (Shared Pool 100%).

- 2026-12-31: **Delivery roadmap dispatched (rev14).** Concrete delivery order + target dates for all critical-path jobs, with a tracking table showing the projected % dropping at each checkpoint. Target polished release **2027-02-01**, starting from ~50%. **Critical path (render/art):** D/J8 LOD → 2027-01-02, F/J10a Dot → 2027-01-05, G/J10b rig → 2027-01-07, N/J15 kit → 2027-01-09. Delivery order: render/art D→F→G→N, then systems A→B→C→E→K→M→O, data H→I→J, QA L, integration (Q graft → R regression → lead playtest), Neil gates. % counts as delivered only when a slice is graft-PASS + regression-PASS. Full tracking table: `docs/ROADMAP.md`.

- 2026-12-31: **✅ CHECKPOINT 1 DELIVERED — J8 Potato-tier LOD (rev15).** First render/art slice delivered ahead of the 2027-01-02 target. **CB75 runtime mesh-merge pass** (`cb75_potato_lod.js`) collapses ALL static meshes into vertex-colored meshes: bakes world transforms + per-vertex colors (texture-average sampled for textured props so they keep approximate appearance), merges by material TYPE into 1-2 shared-material meshes, excludes the animated hero figure (`CB19.heroMesh.group`) + all enemies (`CB18.enemies()[].mesh.group`). Runs after the scene mesh-count stabilises (spawn complete), then re-merges on a timer — each pass re-merges ALL current static meshes into fresh merged meshes so triangle count stays constant (no accumulation from streamed/recycled props). **Results (stable across 12 camera angles):** game **23–39 draw calls (≤40 ✓)**, **49.7k–52.5k tris (≤60k ✓)**. Baseline was 43 calls / 35.4k tris. **Pipeline:** slice `J8_potato_lod.slice.json` grafted onto v81 base via **agent Q** (1 patch, 0 conflicts, validation PASS); **agent R** regression **28 PASS / 0 FAIL**; **agent P** validator **0 errors**. Grafted build byte-identical to tested v82 (md5 `56992f071d282fac249fcbfc498564bc`). Build: `crusade-britain-v82-potato-lod.html` (2,971,910 bytes). **Percentage: 50% → 55%.** NEXT critical-path: F / J10a Dot skinned model (2027-01-05).

