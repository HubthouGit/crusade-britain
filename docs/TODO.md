# TODO.md — prioritised next work (pick one, check its gate)

Last updated: 2026-12-30. Order = head-developer recommendation; **Neil
re-sequences at will.** Sizes are rough sessions. Every item: £0, silence
regression, screenshots, SESSION_LOG/CHANGELOG/STATE updates (AGENTS.md).

## Blocked on Neil (ask, don't assume)

- [ ] Phone verdict v21–v26 (feel, FPS, motion, Stronghold) — gates hosting.
- [ ] Host v26 (or newer) live? Live is v20 until he says so.
- [ ] Resistance names: Beacon Rota / Lampkeepers / lit-window glyph.
- [ ] County picks: list size (12–16), Act II route, London gate
      (8 counties recommended), fast-travel rules, forecast style.
- [ ] Zone 1 Dot retirement vs Hastings canon rescue; Dot house vs station.
- [ ] Optional 5th class The Postie; co-op priority; pricing/store route.
- [ ] Reference videos Neil planned to send as graphics spec (not received).
- [ ] KayKit manual £0 download click-through (licence check on arrival).

## Allocatable chunks for other AIs (claim in WORK_ALLOCATION.md)

Neil's shares rebalanced equal (2026-12-30): **Nox+team 25% (FRONT core +
integration), Claude 25% MIDDLE, ChatGPT 25% END, Gemini 25% MIDDLE/cross.**
Grok removed for the moment. Remind Neil about any other AIs to add.
Full table: WORK_ALLOCATION.md.

- [ ] **Claude (25%, MIDDLE) first chunk:** Kent county pack (identity brief,
      districts, Stronghold, local voice) as spec + `slice/packs/kent/`
      data. No build edits. Then further MIDDLE chunks by claim.
- [ ] **Gemini (25%, MIDDLE/cross) first chunk:** one Stronghold instance
      spec+data (e.g. Hastings Town Hall/Mayor) against DUNGEON_INSTANCES.md
      contracts; then puzzles/interiors/local-voice/QA packs by claim.
- [ ] **ChatGPT (25%, END) first chunk:** London finale contracts worked
      backwards (evidence-board needs, route-order cast, arena fairness)
      — ENDGAME_LONDON.md. Then further END chunks by claim.
- [ ] END (ChatGPT's lane, or pool if Neil reassigns): NG+ starting-county
      design + release-wrapper research (£0).
- [ ] Grok: removed for the moment — re-add only if Neil says so (rebalance required).
- [ ] Others: placeholder — Neil to name/add later (rebalance required).
- [ ] Lane-neutral: audits/verdicts/asset research, one doc, no build edits.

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
