# TODO.md — prioritised next work (pick one, check its gate)

Last updated: 2026-12-30. Order = head-developer recommendation; **Neil
re-sequences at will.** Sizes are rough sessions. Every item: £0, silence
regression, screenshots, SESSION_LOG/CHANGELOG/STATE updates (AGENTS.md).

## Blocked on Neil (ask, don't assume)

- [ ] Phone verdict on live v29 (A07 look/FPS/thermal; shop/door feel) — gates next hosting.
- [ ] Phone verdict on v30 Seamless Doors (door swing/walk in-out feel,
      beach/tide/Shingle Line) + hosting decision — v30 built, not hosted.
      Every future enterable building registers in CB30Doors per
      SEAMLESS_DOORS.md; no bottom door prompts ever.
- [x] Host newer build live: Neil approved, v29 hosted 2026-12-30 (STATE.md). Future hosting still needs his approval each time.
- [ ] Resistance names: Beacon Rota / Lampkeepers / lit-window glyph.
- [ ] County picks: list size (12–16), Act II route, London gate
      (8 counties recommended), fast-travel rules, forecast style.
- [ ] Zone 1 Dot retirement vs Hastings canon rescue; Dot house vs station.
- [ ] Optional 5th class The Postie; co-op priority; pricing/store route.
- [ ] Reference videos Neil planned to send as graphics spec (not received).
- [ ] KayKit manual £0 download click-through (licence check on arrival).

## Allocatable chunks — leftover pool allocated to Claude (Neil, 2026-12-30)

Neil allocated **anything left over to Claude**: 100% of the unstarted/
unclaimed/placeholder external pool (former ChatGPT END + Gemini
MIDDLE/cross + Others chunks), worked one claimed chunk at a time in
queue order, each returned via Neil to Nox, who merges it into a new
build version. Full queue + merge protocol: WORK_ALLOCATION.md
"Neil update 2026-12-30". Nox/team keep FRONT (current build, v30
seamless doors in progress, version minting, integration, hosting gate).
ChatGPT/Gemini/Grok/Others: inactive unless Neil rebalances.

- [ ] **Claude C1 (END):** London finale contracts worked backwards —
      ENDGAME_LONDON.md + slice/packs/london/. Claim first.
- [ ] **Claude C2 (MIDDLE):** Hastings Town Hall/Mayor Stronghold
      spec+data against DUNGEON_INSTANCES.md.
- [ ] **Claude C3 (MIDDLE):** Kent 3D-district hardening (Canterbury
      lane/main-street + on-foot distances, beach material, seamless doors).
- [ ] **Claude C4 (MIDDLE):** Act I packs — West Hill/Castle, Bexhill,
      Pevensey/Rye 1066.
- [ ] **Claude C5 (MIDDLE):** next counties one per claim — Shires/
      Midlands, Gwynedd, Yorkshire, Cumbria, Edinburgh.
- [ ] **Claude C6 (MIDDLE/cross):** remaining Strongholds/puzzles/
      interiors/local-voice packs.
- [ ] **Claude C7 (cross):** progression/onboarding/accessibility/
      save-portability specs + data.
- [ ] **Claude C8 (END/cross):** NG+ / £0 release wrapper / co-op design.
- [ ] **Claude C9 (lane-neutral):** leftover QA/audit/licence chunks,
      one doc per claim, no build edits.
- [x] Claude first chunk (Kent) delivered, Neil signed off, Nox grafted
      into v27; live in v29. C3 above is its hardening follow-up.

## Next build work (in order)

- [ ] **Potato LOD**: merged-mesh decimation to ≤40 calls / ≤60k tris;
      gate = test-v26 tier subset green. (Known fail, STATE.md.)
- [ ] **Real CC0 textures Phase A**: fetch/process Poly Haven/ambientCG
      cells into existing atlas contract, provenance log, A/B screenshots
      grey+freed same camera; tie goes procedural. (V25_CC0_TEXTURES.md)
- [ ] **CPU-skinned rounded hero**: quantized pack ~125 KB, 1 draw call,
      fallback ladder; walk-speed match (library 0.88 vs hero 1.36 m/s).
      (V25_SKINNED_HERO.md)
- [ ] **Hastings Old Town district**: net shops, Stade, twittens, Dot canon
      rescue, Dot's Bell re-homed; staged, phone gate per stage.
      (V25_HASTINGS_OLD_TOWN.md)
- [ ] **BeaconOS shell + camera**: OS redraw, capture/Photos, Before/After
      + Witness photo quests, Evidence Board. (BEACON_OS.md)
- [ ] **Landscape map proof**: phone turns sideways, district level first.
      (MAP_PHONE.md)
- [ ] **Beacon Wire graft**: Wire tile + amber dot, fire() on story
      hooks, worldReaction() shuffle-bag pop-ups (parody leaders:
      conservative/capitalist backers vs left/communist opponents),
      cbNN-wire-v1 save. (BEACON_WIRE_SOCIAL.md §2A–§2B, §6)
- [ ] **Endearment + cutscene dialogue graft** (Neil 2026-12-30):
      regional trust-gated address terms, Talk Screen two-way scenes,
      hero spoken choices. Design + un-grafted prototype ready
      (`ENDEARMENT_DIALOGUE.md`, `slice/endearment-dialogue-overlay.js`,
      tests 50 PASS); graft Dot's Bell first. Cutscene tiers (Neil): low-level enemies bark-only/no cutscene, mini/big bosses pre-fight intro (Skip to fight, grace, fairness validator). Neil decisions doc §7.
- [ ] **Old pubs graft** (Neil 2026-12-30): Rested +5 all stats on
      visit, sleep upstairs, drink/get drunk with landlord cut-off.
      Design + un-grafted prototype ready (`PUBS_REST_DRINK.md`,
      `slice/pub-rest-drink-overlay.js`, tests 114 PASS); graft per
      doc §10 with next interiors build (Mercatoria proof pub,
      seamless door, adapter modifiers). Neil decisions doc §11
      (stat definition, duration, PEGI 16 alcohol floor, room price).
- [ ] **3D interiors swap**: corner shop → Broken House → Dot's home,
      trust doors. (INTERIORS.md)
- [ ] **Driving + Mandate Attention proof**: Zone 1, 10-min A07 thermal
      gate, thumb-control gate. (OPEN_WORLD_ROUTE.md)
- [ ] **County wrapper**: Britain map, swap manager, Zone 1 ↔ Hastings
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
- [ ] Neil A07 verdict on v62 DistrictManager (swap feel, HUD chip,
      panel clutter) + hosting decision — built, not hosted, live v59.
- [ ] Full-pocket Hastings geometry buckets (<=50k tris target) then
      authored west-gate landing + registerDoors confirmFullPocket.
- [ ] Spawn Hastings P1-P7 packs as actors (leash/trigger-gated,
      heckler cap 2); route CBWire interval draws through CB62 gate.
- [ ] 3D interior geometry for proof-pub/Vaults instances.
