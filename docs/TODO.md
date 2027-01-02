# TODO.md — prioritised next work (pick one, check its gate)

Last updated: 2027-01-02. Latest local and live build v99 Park Scope Fix; Pages deployment succeeded. 5-agent build delivery COMPLETE (Save/Perf/A11y/Audio/Content). Order = head-developer recommendation; **Neil
re-sequences at will.** Sizes are rough sessions. Every item: £0, silence
regression, screenshots, SESSION_LOG/CHANGELOG/STATE updates (AGENTS.md).

**Labels:** **BUILT** = in a build file. **PROPOSED** = document, plan or
separate patch only. **AWAITING NEIL** = needs Neil's decision. **Check** =
the documents do not clearly show that the whole item is finished, so it
stays open. Older sections are kept where they still describe unfinished work.

## Current work — v67 and v68

- [x] **J16 v71 Beacon Phone HUD follow-up (BUILT):** Build is accessed via
      the in-phone Build app; Resistance trust/armband action is in a phone
      tile. Standalone Build and Resistance controls are hidden. Headless
      Chrome: 17 phone checks and 33 HUD/caption/Silence checks pass; v70 is
      unchanged. Screenshot: `docs/team/qa/shots/hud-phone-shortcuts-v71-740x360.png`.
- [ ] **J16 review gate:** Nox review of the corrected v72 candidate in PR #6
      remains pending (historical note; no phone-verdict gate applies).
- [x] **J7 DONE (v76 EnemyFreeze, not hosted):** prevent enemy timer reactivation during
      Talk, boss introductions and Silence telegraphs; add regression tests.
- [x] **v99 J7 park scope fix:** move `park()` to the scope shared with
      `sync()`; `test-j7-freeze.mjs` passes 14/14. v98 remains untouched;
      v99 is live.
- [x] **v100 Ph Shadow Fix + J8/J9 fix batch (HOSTED, Neil approved
      2027-01-02):** `ph`->`swPh` freeze fix, then every remaining named
      failure fixed in the same build before hosting (CB75 potato gate /
      CB28 deferral, CB28 in-budget governor, PP postfx potato bypass,
      culling ownership + per-frame culling; details in SESSION_LOG).
      Evidence: J7 14/14, J8-startup/potato-ledger/silence/optim-render
      PASS, J9 PASS, live-smoke 8/8 on hosted `index.html`. v99 untouched
      in `game/`. Next: land `fix/qa-ci-harness` + QA CI rerun on v100
      (Nox/integrator), then Wave 2 CP28.
- [x] **v101 Fault Reporter (BUILT locally, not hosted):** CB88 in-game
      bug reporting, Option A GitHub prefill (BUG_REPORT_SYSTEM.md).
      Headless flow PASS + J7 14/14 + J8-startup + live-smoke 8/8.
      **AWAITING NEIL:** phone playtest of dictation; hosting approval
      for v101 (automatic push when approved).
- [x] **Samsung phone-verdict clause removed (Neil, 2027-01-02):**
      headless QA pass is sufficient test evidence everywhere; hosting
      still needs Neil's explicit per-build approval. See RULES.md.
- [X] **Standing gate before every upload:** update README, STATE.md,
      state.json, CHANGELOG.md, TODO.md and the handoff for Nox, in plain
      language. **DONE 2026-12-31** for 5-agent build delivery — STATE.md,
      CHANGELOG.md and TODO.md updated with all 5 agents' contributions.
      `docs/HANDOFF_v67_FOR_NOX.md`.
- [ ] Nox: review v67 HUDTidy (**BUILT**), which CB Tester passed with risks.
- [x] **AWAITING NEIL — RESOLVED:** Neil approved v76 hosting. v76 is now
      HOSTED LIVE (commit 800f8e1) with all 5-agent work. :
      AFFIRMED. Phone test completed.
- [ ] Nox: review the 12 conflicts around PR #1 before adding it.
- [ ] **AWAITING NEIL:** go-ahead to build v68. Nox can then receive the patches.
- [ ] v68 (**PROPOSED**): CB Graphics World grey-to-colour fix.
- [ ] v68 (**PROPOSED**): CB Developer Quests shared caption and boss-intro
      queue, silent during Silence. Neil approved the design.
- [ ] v68 (**PROPOSED**): CB Audio S1–S3; not in v67.
- [ ] v68 (**PROPOSED**): CB Graphics HUD layout styles, including the
      remaining caption and minimap overlaps.
- [ ] v68 (**PROPOSED**): CB Developer Performance Potato-tier
      `morphAttributes` fix.
- [ ] Complete a Queue escort test using normal movement controls.
- [x] Explain the v66 Queue `walk_out` stall: caused by the test method,
      not a quest bug. No game change was needed.
- [ ] **PROPOSED, AWAITING NEIL:** progression proposal; Talk Screen fit
      audit recommendations; biome prefab specs; decisions raised by the
      county coverage map.
- [ ] **AWAITING NEIL:** West Hill/Castle is paused until Neil decides how
      it should relate to PR #1.
- [ ] Graphics follow Neil's locked direction: early-20th-century British,
      flat caps, long coats, rainy, dramatic, painterly (**PROPOSED**;
      reference images pending).

## Blocked on Neil (ask, don't assume)

- [ ] **Check:** stale note — the public site is now v99 (see STATE.md), not v59/v29.
- [ ] **AWAITING NEIL:** current version is v67 (stale note; latest is v99 — see STATE.md). v30 Seamless Doors (door swing/walk in-out feel,
      beach/tide/Shingle Line) + hosting decision — v30 built, not hosted.
      Every future enterable building registers in CB30Doors per
      SEAMLESS_DOORS.md; no bottom door prompts ever.
- [x] Host newer build live: Neil approved, v29 hosted 2026-12-30 (STATE.md). Future hosting still needs his approval each time.
- [ ] **AWAITING NEIL:** Resistance names: Beacon Rota / Lampkeepers / lit-window glyph.
- [ ] **AWAITING NEIL:** County picks: list size (12–16), Act II route, London gate
      (8 counties recommended), fast-travel rules, forecast style.
- [ ] **AWAITING NEIL:** Zone 1 Dot retirement vs Hastings canon rescue; Dot house vs station.
- [ ] **AWAITING NEIL:** Optional 5th class The Postie; co-op priority; pricing/store route.
- [ ] **Check:** Reference videos Neil planned to send as graphics spec (not received). Neil locked the graphics style with two reference images on 30 December 2026; those two images were not found on the team's computer.
- [ ] **AWAITING NEIL:** KayKit manual £0 download click-through (licence check on arrival).

## Earlier Claude chunks C1–C9 — do not repeat these deliveries

These are the original delivery tasks. The current work split is in the root
README. Most of these chunks were added as panels of data or design proofs,
not as complete playable 3D content. The finished game still needs that
content; see the sections further down.

Sources: [CLAUDE_C1_C9_REVIEW.md](CLAUDE_C1_C9_REVIEW.md) and
[CLAUDE_C3_C9_REVISION_REVIEW.md](CLAUDE_C3_C9_REVISION_REVIEW.md).

<details>
<summary>Earlier allocation instructions (history)</summary>

Neil allocated **anything left over to Claude**: 100% of the unstarted/
unclaimed/placeholder external pool (former ChatGPT END + Gemini
MIDDLE/cross + Others chunks), worked one claimed chunk at a time in
queue order, each returned via Neil to Nox, who merges it into a new
build version. Full queue + merge protocol: WORK_ALLOCATION.md
"Neil update 2026-12-30". Nox/team keep FRONT (current build, v30
seamless doors in progress, version minting, integration, hosting gate).
ChatGPT/Gemini/Grok/Others: inactive unless Neil rebalances.

</details>

- [x] **BUILT** in v31 as a data proof. **Claude C1 (END):** London finale contracts worked backwards —
      ENDGAME_LONDON.md + slice/packs/london/.
- [x] **BUILT** in v31 as a playable proof. Do not rebuild it. **Claude C2 (MIDDLE):** Hastings Town Hall/Mayor Stronghold
      spec+data against DUNGEON_INSTANCES.md.
- [ ] **Check:** **BUILT** in v33 as a data proof; map-data and walking-route checks remain open. **Claude C3 (MIDDLE):** Kent 3D-district hardening (Canterbury
      lane/main-street + on-foot distances, beach material, seamless doors).
- [ ] **Check:** **BUILT** in v34 as a data proof; map and identity follow-ups were recorded. PR #1 adds more (see current work above). **Claude C4 (MIDDLE):** Act I packs — West Hill/Castle, Bexhill,
      Pevensey/Rye 1066.
- [ ] **Check:** county identity layer **BUILT** in v35; district packs were parked. PR #1 only adds Shires/Midlands. **Claude C5 (MIDDLE):** next counties one per claim — Shires/
      Midlands, Gwynedd, Yorkshire, Cumbria, Edinburgh.
- [ ] **Check:** template **BUILT** in v36; geometry for placeholder Strongholds remains. **Claude C6 (MIDDLE/cross):** remaining Strongholds/puzzles/
      interiors/local-voice packs.
- [ ] **Check:** **BUILT** in v37 as a proposal proof. The new progression proposal is **AWAITING NEIL**. **Claude C7 (cross):** progression/onboarding/accessibility/
      save-portability specs + data.
- [ ] **Check:** **BUILT** in v38 as a design proof. **Claude C8 (END/cross):** NG+ / £0 release wrapper / co-op design.
- [ ] **Check:** audit **BUILT** in v39; the audit showed existing failures. **Claude C9 (lane-neutral):** leftover QA/audit/licence chunks,
      one doc per claim, no build edits.
- [x] Claude first chunk (Kent) delivered, Neil signed off, Nox grafted
      into v27; live in v29. C3 above is its hardening follow-up.

## Next build work (in order)

- [ ] **Check:** partly **BUILT** in v28 (37 draw calls in a headless test), but later records still list Potato over budget. **Potato LOD**: merged-mesh decimation to ≤40 calls / ≤60k tris;
      gate = test-v26 tier subset green. (Known fail, STATE.md.)
- [ ] **Check:** CC0 textures **BUILT** in v28–v29 and default from v29 (STATE.md). Completion of every part of this item, including A/B screenshots, is not confirmed. **Real CC0 textures Phase A**: fetch/process Poly Haven/ambientCG
      cells into existing atlas contract, provenance log, A/B screenshots
      grey+freed same camera; tie goes procedural. (V25_CC0_TEXTURES.md)
- [ ] **Check:** a rounded CPU-skinned hero was **BUILT** in v29; full pack, size and walk-speed requirements are not confirmed. **CPU-skinned rounded hero**: quantized pack ~125 KB, 1 draw call,
      fallback ladder; walk-speed match (library 0.88 vs hero 1.36 m/s).
      (V25_SKINNED_HERO.md)
- [ ] **Check:** first 3D Hastings Old Town area **BUILT** in v29; full district is not. **Hastings Old Town district**: net shops, Stade, twittens, Dot canon
      rescue, Dot's Bell re-homed; staged, headless QA per stage.
      (V25_HASTINGS_OLD_TOWN.md)
- [ ] **Check:** **BeaconOS shell + camera**: OS redraw, capture/Photos, Before/After
      + Witness photo quests, Evidence Board. (BEACON_OS.md)
- [ ] **Check:** **Landscape map proof**: phone turns sideways, district level first.
      (MAP_PHONE.md)
- [ ] **Check:** Beacon Wire **BUILT** in v47, with story hooks added in v56. Routing older interval draws through the v62 gate remains open. **Beacon Wire graft**: Wire tile + amber dot, fire() on story
      hooks, worldReaction() shuffle-bag pop-ups (parody leaders:
      conservative/capitalist backers vs left/communist opponents),
      cbNN-wire-v1 save. (BEACON_WIRE_SOCIAL.md §2A–§2B, §6)
- [ ] **Check:** endearments and cutscene tiers **BUILT** in v61; Dot and Queue Warden quest internals were not rewired. **Endearment + cutscene dialogue graft** (Neil 2026-12-30):
      regional trust-gated address terms, Talk Screen two-way scenes,
      hero spoken choices. Design + un-grafted prototype ready
      (`ENDEARMENT_DIALOGUE.md`, `slice/endearment-dialogue-overlay.js`,
      tests 50 PASS); graft Dot's Bell first. Cutscene tiers (Neil): low-level enemies bark-only/no cutscene, mini/big bosses pre-fight intro (Skip to fight, grace, fairness validator). Neil decisions doc §7.
- [ ] **Check:** pub rest and drink **BUILT** in v57 and v61; proof-pub instances registered in v62; full interior geometry remains open. **Old pubs graft** (Neil 2026-12-30): Rested +5 all stats on
      visit, sleep upstairs, drink/get drunk with landlord cut-off.
      Design + un-grafted prototype ready (`PUBS_REST_DRINK.md`,
      `slice/pub-rest-drink-overlay.js`, tests 114 PASS); graft per
      doc §10 with next interiors build (Mercatoria proof pub,
      seamless door, adapter modifiers). Neil decisions doc §11
      (stat definition, duration, PEGI 16 alcohol floor, room price).
- [ ] **Check:** some 3D interiors and furniture **BUILT** in v28–v29; the full sequence is not confirmed. **3D interiors swap**: corner shop → Broken House → Dot's home,
      trust doors. (INTERIORS.md)
- [ ] **Driving + Mandate Attention proof**: Zone 1, 10-min thermal
      soak, thumb-control gate. (OPEN_WORLD_ROUTE.md)
- [ ] **Check:** v62 **BUILT** switching between St Leonards and Hastings districts; the whole county wrapper is not confirmed. **County wrapper**: Britain map, swap manager, Zone 1 ↔ Hastings
      swap proof. (COUNTY_ZONES.md, COUNTY_STRATEGY.md)

## Then (Act I depth → finished game)

- [ ] West Hill/Castle (first designed silence arena), Hastings Districts/
      Mayor Stronghold, Bexhill, Pevensey; artefact evidence chain in full.
- [ ] Progression: skill branches, equipment/inventory, balance curve.
- [ ] Onboarding/tutorial, full settings/accessibility (remap, text scale,
      captions), save portability (IndexedDB + export/import code).
- [ ] Human physics phases 2–9 (HUMAN_PHYSICS.md); cross-device input
      layer (keyboard/mouse/gamepad), Ultra eye candy, WebGPU spike.
- [ ] Counties Acts II–IV, London boroughs + Prime Mandator finale.
- [ ] Co-op (join-by-code, Strongholds first) after single-player clean.
- [ ] Release wrapper decision (PWA primary; Tauri/Electron later; store
      fees only if Neil approves spending — currently £0 hard rule).

## Standing chores (every session)

- [ ] Re-check licences of anything touched; update LICENCES.md.
- [ ] TOOLS_RESEARCH.md: re-verify touched categories; full check monthly
      and before any paid release.
- [ ] Keep STATE.md/state.json/CHANGELOG.md/SESSION_LOG.md current.

## v62 follow-ups (2026-12-30)
- [ ] **AWAITING NEIL:** now applies to the current v67. on v62 DistrictManager (swap feel, HUD chip,
      panel clutter) + hosting decision — built, not hosted, live v59.
- [ ] Full-pocket Hastings geometry buckets (<=50k tris target) then
      authored west-gate landing + registerDoors confirmFullPocket.
- [ ] Spawn Hastings P1-P7 packs as actors (leash/trigger-gated,
      heckler cap 2); route CBWire interval draws through CB62 gate.
- [ ] 3D interior geometry for proof-pub/Vaults instances.
