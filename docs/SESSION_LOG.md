# SESSION_LOG.md — append-only, every AI, every session

Newest at top. Template: PROMPT_TEMPLATE.md §4. Never edit another AI's
entry; disagree in your own entry with evidence. Failed sessions get entries
too — especially failed sessions.

## 2027-01-02 — GitHub Copilot — v99 J7 park scope fix
- Task/ask: Neil reported that v98 throws `park is not defined` in-game and
  approved a v99 fix and publishing after noting the live site still displayed
  v76.
- Built: copied v98 unchanged to
  `game/Crusade_Britain_v99_ParkScopeFix.html`; moved `park()` from inside
  `freeze()` to the IIFE scope where `sync()` can call it. Updated the
  visible menu/title to v99, made `index.html` serve the v99 file, and bumped
  the network-first service-worker cache.
- Tests: `npm run test:j7` — **14 PASS / 0 FAIL**, including late-spawn
  parking/restoration, boss-intro freeze, Silence lock, and no page errors;
  runtime title/menu identity is v99. Pages deployment run 53227187616
  succeeded at commit `1e8cc44`.
  Screenshot: `slice/shot-v99-740x360-in-game.png`.
- Test fixes: wrapped a returned object literal in parentheses; capture the
  late-spawn position synchronously on thaw to avoid a movement-tick race;
  default J7 target now points to v99.
- Limits: headless Chromium only. v98 untouched.
  Direct public URL verification was unavailable because this session could
  not resolve the GitHub Pages hostname; the Pages workflow itself succeeded.
  Push-triggered QA CI run 53227189436 remains `action_required` with no jobs
  started; local targeted J7 suite passed.
- Docs: CHANGELOG, STATE, state.json, TODO, and WORK_ALLOCATION updated.
- Next: on the published v99.

## 2026-12-30 — GitHub Copilot / Claude lane — C4/C5 county pack code
- Task/ask: Neil — proceed writing game code for the README work, while
  preserving his final authority on canon and publishing.
- Built: designed-only C4 East Sussex Act I pack and C5 Shires/Midlands
  pack. Added `COUNTY_EAST_SUSSEX_ACT1.md`,
  `COUNTY_SHIRE_MIDLANDS.md`, matching JSON data, standalone
  `slice/packs/county-pack-runtime.js`, and Node validators.
- Tests: JSON pack validator 2 PASS / 0 FAIL; runtime test 11 PASS / 0
  FAIL. No browser or reference phone verification was performed.
- Honest limits: no build HTML or version was changed, no 3D geometry was
  grafted, OSM-derived coordinates remain unverified, and phone feel/performance
  is pending .
- Licences: no third-party asset or source downloaded; no licence row added.
- Docs updated: WORK_ALLOCATION, TODO, CHANGELOG, and this SESSION_LOG.
- Next: Nox/team reviews/grafts the data and runtime only into a new base
  untouched build after Neil/Nox acceptance. Hosting remains Neil-gated.
## 2026-12-30 — GitHub Copilot — J16 HUD correction from Neil's screenshot
- Task: Neil showed Packs, History+, 1066 and other right-side launchers
  covering attacks, and Old Town, Old Town 3D and armband controls over
  the left direction control; all belong in the Beacon Phone.
- Built: `game/Crusade_Britain_v72_PhoneHUD.html` derives from unchanged
  v71. Existing phone shortcuts retain those actions. Hid the missed Kent
  launcher and Build dock button; Kent already has a phone tile. Added a
  Dot phone tile with the existing recruitment/proximity availability gate
  and hid its contextual floating button. Repaired the malformed inherited
  HTML boundary in v72 itself: earlier v71 tests had repaired only fixtures,
  so their green results do not prove the unmodified v71 works.
- Evidence: exact v72 source, without fixture rewrite:
  `node tests/test-v72-phone-hud.mjs` **26 PASS / 0 FAIL**, including actual
  touch dispatch for the content shortcuts, and 740×360, 915×412 and
  portrait checks; `node tests/test-v72-caption-overlap.mjs` **13 PASS /
  0 FAIL**, including Silence suppression. Screenshots:
  `docs/team/qa/shots/hud-lite-v72-740x360.png` and
  `docs/team/qa/shots/hud-phone-shortcuts-v72-740x360.png`.
- Limits / handoff: Nox to review v72 instead of v71 in PR #6; neither build
  hosted. on this exact build pending. Neil requested J7 next.

## 2026-12-30 — GitHub Copilot — J16 v71 phone HUD follow-up
- Task/approval: Neil asked to move Build and all tappable controls above the
  left direction control into the Beacon Phone; Neil clarified this meant all
  tappable controls in that position. Identified the lower-left clickable
  control as the Resistance trust/armband pill. v70 remains untouched.
- Built: Added a Resistance tile that invokes the existing armband toggle;
  Build remains the existing Beacon Phone app and opens its existing panel.
  Hid the floating Resistance pill and standalone Build button, leaving
  movement and combat controls unchanged.
- Evidence: `node tests/test-hud-phone-shortcuts.mjs` — **17 PASS / 0 FAIL**;
  `node tests/test-j2-caption-overlap.mjs` — **33 PASS / 0 FAIL** across
  v69–v71. Refreshed `docs/team/qa/shots/hud-phone-shortcuts-v71-740x360.png`.
- Limits / handoff: Headless browser only; reference phone result not verified
  against v71. Submitted as PR #6 for Nox review. Not hosted; live remains v59.
- Lane/claim: FRONT / HUD — J16 follow-up. Integration requested: Nox review
  and integration; no hosting.

## 2026-12-30 — GitHub Copilot — Neil HUD follow-up
- Task/approval: Neil directed that the right-side blue launch buttons and
  two lower-left Old Town buttons be moved into the game phone. Chain of
  command remains Neil (final decision) → Nox (integrator/version owner) →
  Copilot (co-producer). This is a graft-ready overlay; no version was minted,
  no build HTML changed, and nothing was hosted.
- Built: `docs/team/developer/HUD_PHONE_SHORTCUTS.js` adds six shortcut tiles
  at the start of the Beacon Phone home grid: Packs, Town Hall, History+,
  1066 Trail, Old Town, and Old Town 3D. The six original floating launchers
  are hidden and removed from keyboard focus. Tiles call the existing module
  APIs and close the phone before opening the destination. Existing game-phone
  scroll handles the longer app grid.
- Evidence: `node tests/test-hud-phone-shortcuts.mjs` — **12 PASS / 0 FAIL**
  in headless Chrome/SwiftShader at 740×360. Verified all six tiles render
  before the standard apps, floating launchers stay hidden, all six existing
  destinations open, and tiles survive phone re-render. Screenshot:
  `docs/team/qa/shots/hud-phone-shortcuts-740x360.png`.
- Limits / handoff: Test fixture repairs the pre-existing stray body-text
  fragment; that source issue remains outside this task. Visual/performance
  verdict on Neil's reference phone remains pending. Nox to review/graft the
  overlay into a new build, then Neil makes the final .
- Lane/claim: FRONT / HUD — Neil follow-up (2026-12-30). Integration
  requested: Nox graft into a new version and review; no hosting requested.
  Files touched outside claim: none.

## 2026-12-30 — GitHub Copilot — J2 v69/v70 caption QA
- Task/claim: Neil selected J2 and approved progression; claimed one 10%
  Shared Pool quota chunk. Test v69 StadeHUDQueue and v70 FreeCoders at
  740×360; resolve heckle pill / Hastings panel caption overlap and portrait
  risks. Only J2 test, CSS handoff, screenshots and this handoff documentation
  changed; build HTML was not edited or overwritten.
- Built: `tests/test-j2-caption-overlap.mjs` (Chrome CDP + SwiftShader,
  applies the proposed CSS in an isolated test fixture),
  `docs/team/developer/J2_CAPTION_OVERLAP_FIX.css`, and screenshots
  `docs/team/qa/shots/j2-v69-740x360.png` /
  `docs/team/qa/shots/j2-v70-740x360.png`.
- Evidence: `node tests/test-j2-caption-overlap.mjs` — **20 PASS / 0 FAIL**
  across both versions. Each build boots with CB69, retains its silence API
  (v70 also retains CB70), and passes landscape caption visibility, zero
  intersection with a displayed CB24 heckle warning and populated Hastings
  panel, portrait caption hidden while the rotate gate is visible, and
  automatic caption suppression/clear during Silence. The pre-fix fixture
  overlaps both elements in both versions. Patch moves CB69 caption to the
  top HUD lane at `top:76px`, bounded to the viewport, and keeps it hidden in
  portrait; no text/timing or Silence logic changed.
- Limit / follow-up: The checked-in v69/v70 HTML has a pre-existing stray
  `</body>, either inlined...` fragment that displays following source text.
  For isolated QA only, the test fixture wraps that fragment in a comment;
  no build correction is included. CSS is a graft-ready proposal, not yet in a
  game build. Need Nox to graft into a newly versioned build and rerun; Neil's
  reference phone visual/performance verdict remains outstanding. Nothing hosted.
- Lane/claim: FRONT / QA — J2 (2026-12-30). Integration requested: graft CSS
  into a new version, review-only handoff. Files touched outside claim: none.

## 2026-12-30 — Nox team — old pubs: Rested +5, sleep, drink
- Task/ask: Neil — old pubs give a buff (+5 all stats) and you feel
  rested when you visit; you can sleep there and drink alcohol/get drunk.
  Research/design + feasible overlay + next-build note; fairness
  (silence, no HP loss) and responsible mechanics required.
- Built: `PUBS_REST_DRINK.md` + standalone un-grafted prototype
  `slice/pub-rest-drink-overlay.js` (`CBPubs`, DOM/data, 0 draw calls)
  + `slice/test-pub-rest-drink.mjs`. £0, canon locked, no game build
  edited, nothing hosted. Parallel L1–L8 owns version sequence, so
  overlay carries no vNN until graft (rename + cbNN-pub-v1 then).
- Design: visit/seat/landlord grants Rested +5 Might/Vitality/Focus/
  Agility/Presence, 30 active minutes, refresh-only never stacks,
  derived +2.5% damage/speed, +5 temp HP/MP pools (expiry never
  damages), +1pp crit, +5 presence/−2.5% prices. Sleep upstairs =
  full HP/MP, sober, Rested refresh, save; 15 gold, free freed/Helper,
  tab if broke (never soft-locked); real day/night clock untouched.
  Drink: generic unbranded menu, UK units shown, stages warm/merry/
  drunk/very-drunk, hard 6-unit landlord cut-off offering water/food/
  bed, meal extends Rested +10 once and blunts next drink 25%, water
  free and does not sober, any alcohol = no driving (helper/walk
  always available), Strongholds not blocked. No addiction/hangover/
  blackout/achievements; soft-drinks-only setting with identical
  outcomes; drunk effects off by default (Gentle optional).
- Fairness: alcohol/rest never change HP, movement, aim, input,
  skills or Silence (0 HP, no slow, main+skill1+potion always work,
  skills 2–3 lock 2.0s, 0.9s ring, zero casters indoors) — asserted
  sober/merry/drunk/very-drunk. Services 24h via side door in grey
  areas; trust/liberation change welcome/price/gossip, never access.
- Research checked 2026-12-30: PEGI Drugs descriptor (alcohol) =
  PEGI 16/18 floor flagged as Neil decision; NHS 14 units/week
  low-risk context; Licensing Act 2003 under-18 sale offence (game
  rule 18+ everywhere). Sources in doc §7.
- Tests: `node slice/test-pub-rest-drink.mjs` 114 PASS / 0 FAIL
  (validator, buff/non-stack/expiry, meal, stages/cap refusal,
  blunting, soft-only, sleep/tab, driving, decay, save round-trip +
  corrupt fallback, silence invariants, top-card panel). Node only —
  no browser/phone evidence; graft regression + owed.
- Next: graft per doc §10 with next interiors build (one Mercatoria
  proof pub, CB30Doors seamless door, adapter-applied modifiers, buff
  chip); Neil decisions §11 (stat definition, duration, PEGI floor,
  first pub, room price). TODO updated.

## 2026-12-30 — Nox (Muse) — leftover work allocated to Claude
- Task/ask: Neil — allocate anything left over to Claude, update
  everything, put it in the README, he will let Claude know, Claude
  finishes it and passes the file back, Nox merges.
- Built: docs only, £0, no game files edited, nothing hosted/pushed.
  WORK_ALLOCATION.md gained the superseding allocation + Claude queue
  C1 London finale, C2 Hastings Town Hall Stronghold, C3 Kent hardening,
  C4 Act I packs, C5 counties, C6 Strongholds/puzzles/interiors/voice,
  C7 progression/onboarding/accessibility/save, C8 NG+/release/co-op,
  C9 QA/audit/licence + merge protocol (claim one → return via Neil →
  Nox reviews/grafts new version or parks/rejects → hosting Neil-gated).
  TODO/STATE/state.json/PROMPT_TEMPLATE/CHANGELOG/README updated;
  github-handoff bundle refreshed locally with current docs + manifest.
- Not leftover: Nox FRONT current build (v29 live, v30 seamless doors
  in progress), integration, in-flight graphics/modelling, Neil-blocked
  decisions. ChatGPT/Gemini/Grok/Others inactive unless Neil rebalances.
- Next: Neil tells Claude (C1 first, claim before starting); publishing
  refreshed bundle to GitHub needs Neil approval — not pushed.

## 2026-12-30 — Nox (Muse) — Claude in, Grok out for the moment
- Task/ask: Neil — add Claude as a separate AI on the job, remove Grok for
  the moment, reallocate the space equally between all.
- Built: docs only. Equal 25% each: Nox+team FRONT/integration, Claude
  MIDDLE (Kent first, chunk previously Grok's), ChatGPT END, Gemini
  MIDDLE/cross. Updated WORK_ALLOCATION/STATE/TODO/TIME_ESTIMATE/
  PROMPT_TEMPLATE/AGENTS + github-handoff bundle (sync prepared, not pushed).
  Time maths unchanged (same headcount/shares). No game files edited, £0.
- Next: unchanged — v26, Potato LOD, real CC0; push of
  updated handoff docs awaits Neil approval.

## 2026-12-30 — Nox (Muse) — time estimate with Grok/ChatGPT parallel
- Task/ask: Neil — rough calculation of time to almost finished if the
  other two AIs work their allocated percentages.
- Built: docs only. TIME_ESTIMATE.md; STATE.md estimate summary. No game
  files edited, nothing hosted, £0.
- Verdict: almost finished (~90%) = 44–78 sessions total work; parallel
  Grok 20% + ChatGPT 20% cuts calendar to 29–56 sessions (66–72% factor:
  Nox 60% FRONT + integration/rework), ~one-third saved. Steady pace
  (1/day, 5/wk): ~6–11 wks parallel vs ~9–16 wks Nox-only; marathon
  2–4 wks; casual 10–19 wks. Serial relay via Neil erases saving.
- Honest limits: 50–90 session basis is an estimate, ~2× uncertainty;
  re-estimate after Hastings Old Town + first external chunks integrate.
- Next: unchanged — v26, Potato LOD, real CC0.

## 2026-12-30 — Nox (Muse) — AI handoff pack
- Task/ask: Neil — keep code/storyline info updated so other AIs (ChatGPT,
  Gemini…) can read where we're at, carry on, and leave bits back; AIs
  talking to each other through the game writing.
- Built: docs only. AGENTS.md, AI_HANDOFF.md, STATE.md, state.json,
  CANON.md, ARCHITECTURE.md, BUILD_LINEAGE.md, RULES.md, LICENCES.md,
  TODO.md, CHANGELOG.md, SESSION_LOG.md, PROMPT_TEMPLATE.md; pointer banner
  added to PROJECT.md. No game files edited, nothing hosted, £0.
- Audit finding: PROJECT.md diary is current to v26 but had no entry point
  for a stranger AI (no AGENTS/STATE/CHANGELOG/TODO/licence ledger), early
  sections describe superseded Godot route, header still says Monty.
  Pack fixes discoverability without rewriting the diary.
- Tests: n/a (docs). Verified file list/sizes and v26 credits by grep.
- Honest limits: summaries compress topic docs — read originals before
  reusing wording/layout. Delegation status in STATE.md needs Neil
  re-confirmation after 2026-12-30.
- Next: v26; Potato LOD; real CC0 Phase A. Needs Neil:
  hosting decision, resistance names, county picks (TODO.md).

## 2026-12-30 — Nox team — v26 Framework proof (backfilled from PROJECT.md)
- Built: slice/Crusade_Britain_v26_Framework.html (base v25 untouched, not
  hosted): Stronghold instance, puzzles, trust/chalk, shop interior,
  physics phase 1, tiers, CC0 proof swap.
- Tests: 95 PASS / 8 FAIL pre-fixes; 32 PASS / 2 FAIL subset after; errors
  none; headless only. Known fail: Potato tier over budget.
- Next:, Potato LOD, real CC0 scans.

## 2026-12-30 — Equal cross-AI rebalance (Nox)
Neil added Gemini and asked balance equal. Shares now Nox/team, Grok, ChatGPT,
Gemini 25% each; Nox quarter includes integration/head-dev (~15 FRONT core +
~10 integration). Updated WORK_ALLOCATION.md, STATE.md, TODO.md,
TIME_ESTIMATE.md. Plain estimate: steady pace almost finished ~3–7 weeks if
parallel same-day relay; marathon ~1–3; casual ~5–12. No game files edited,
nothing hosted.

## 2026-12-30 — Claude Kent pack review (Nox, head developer)
- Neil relayed Claude's kent_county_pack_v2.zip + COUNTY_KENT.md. Inspected:
  6 files, no code/secrets/assets, JSON parses, silencer data check PASS
  (authored clearWidths). Matches Claude 25% MIDDLE claim exactly.
- Verdict PARKED (KENT_REVIEW.md): accepted as proposal, filed at
  COUNTY_KENT.md + slice/packs/kent/, not grafted into any build. Identity
  genuinely Kent; canon conflicts correctly flagged for Neil.
- Blockers: Neil identity/mayor/timing/Bet Deal decisions; Canterbury
  silencer at lane mouth contradicts market-square-only doc; budgets caps
  not measurements; schema inferred; geography bearings-only, OSM check owed.
- £0, licences untouched, nothing hosted.

## 2026-12-30 v27 Kent integration (Nox)
Neil signed everything off. Claude Kent pack integrated as DOM overlay v27 base v26 untouched, not hosted. Test 12/0/0. Next:, 3D district swap, potato LOD.

- 2026-12-30 v28 integrated by Nox team fan-out 4 lanes; regression 9/0; screenshots shot-v28-*; no hosting.

## 2026-12-30 — UK history & landmarks research (Nox team)
- Neil directive: put UK history in game — 1066/Battle of Hastings,
  castles, cathedrals, city walls, dockyards.
- Delivered UK_HISTORY_LANDMARKS.md: "Mandate files Britain, history is
  how Britain remembers itself"; 1066 Trail (Pevensey 28 Sept 1066 →
  Hastings Castle → Battle Abbey/Senlac 14 Oct 1066 → Rye), castles,
  cathedrals-as-sanctuary, city walls (York/Chester/Conwy/Berwick),
  dockyards (Portsmouth 1495, Chatham 1567, Devonport 1690, Pembroke),
  Beacon Phone Codex/Camera/Evidence/Map integration, data schema,
  sources + accuracy protocol, build order.
- v29 note in doc §10: feasible slice = history Codex data + 1066 Trail
  panel in existing Hastings/Kent surfaces, DOM/data only, zero draw
  calls; do not delay v29 graphics for it — v30 if v29 full.
- Design only, canon locked, £0, no game files edited, nothing hosted.
- Neil decisions flagged in doc §11 (trail stops, conquest-castle tone,
  Chatham vs Portsmouth first, Act III register beat).

## 2026-12-30 — Class weapons & modern armour research (Nox team)
- Neil directive: work out each class's weapons and modern-day armour;
  must match identity (paramedic kits, tank in suit/cap, bouncer).
- Delivered CLASS_WEAPONS_ARMOUR.md: no plate armour — modern work kit
  as armour (Breakwater stab vest under suit + bodycam/radio; Boffin
  workshop PPE/apron/coil pack; Scrapper wraps/trainers/knee brace;
  Street Medic hi-vis softshell/trauma kit/defib pack). Weapons per
  approved CLASS_DESIGN (shield+baton, rivet gun/kettle/jars, cricket
  bat, defib paddles), 4-tier progression Found→Rota-issued→County→
  Beacon earned from helpers/counties/Strongholds, capped benefits,
  merged-overlay budgets (0 extra draws), silence checklist.
- Design only, canon locked, £0, no game files edited, nothing hosted.
- Neil decisions flagged in doc §11 (baton material, bodycam, cap,
  hi-vis brightness, apron, mitigation style, county cosmetics).

## 2026-12-30 — Lampkeepers' March, pomp and ceremony (Nox team)
- Neil directive: phone music needs a lot of pomp and ceremony; research term.
- AUDIO_DESIGN.md updated: term = grand formal ceremonial display
  (Shakespeare Othello; British state-occasion associations); Elgar
  Pomp and Circumstance (1901-1930, died 1934) PD UK since 2005, own
  synth performance £0, no sampled arrangements; Coates Dam Busters
  excluded to 2028. Original Lampkeepers' March spec: march strain/trio
  form, D major 116 BPM, brass/side-drum/glockenspiel/bell synth recipes,
  CBAudio.setPhone behaviour grey muffled vs freed bright, loop/duck/
  silence-fairness rules. Design only, canon locked, £0, nothing hosted.

## 2026-12-30 — Nox team — v29 Graphics Finish swarm
- Neil v28 verdict recorded; four lanes CC0/lighting, hero, interiors, district + title/Codex folded in. Integrated slice/Crusade_Britain_v29_GraphicsFinish.html base v28 untouched, £0, not hosted.
- Tests 12/0/0 headless 740/915/portrait; screenshots shot-v29-*.
- Limits: reference phone unverified, proof pocket/blockout hero, Potato bug flagged. Next .

## 2026-12-30 — God Save the King orchestral v2 (Nox team)
- Neil loved v1 track, asked proper orchestra sound. Rendered
  slice/God_Save_The_King_Orchestra_v2.mp3 (84.7s, 256kbps, -1.0 dBFS peak,
  -13.5 LUFS) via slice/render_god_save_orchestra_v2.py: fanfare intro,
  verse 1 strings/oboe/clarinet/horns, verse 2 grand trumpets/trombones/
  flute flourish, ensemble string detune/vibrato/bow noise, brass formants,
  woodwind recipes, timpani modes, double bass/bassoon, generated stereo
  hall IR (early reflections + darkening tail), phrase dynamics.
- Public-domain tune (1744); no samples/recordings/copied arrangement, £0.
- Not in any build yet: Neil listens first, then phone-open integration.

## 2026-12-30 — v29 hosted live (Nox team)
- Neil approved update live build. Pushed hosted-v29/ to HubthouGit/crusade-britain main commit e2e771f4bab2013a268eadd0d69b5c9d8a0e8d2a replacing v20; manifest + SW cache crusade-britain-v29-graphics-finish. Verified live title/size/manifest/sw.js. STATE/state.json updated. Next .

## 2026-12-30 — Accessible beaches & beach quests (Nox team)
- Neil directive: seaside/beach towns — player can actually access the
  beach and it plays a part in some quests.
- Delivered BEACH_ACCESS_QUESTS.md: access standard for every seaside
  town (walkable band, ≥2 access points incl. step-free, lateral route,
  seamless no-prompt entry like Neil's door rule, true material/compass),
  tide four-state player-controlled (tea-wait/sluice/helper, never real
  waiting), shingle/groyne/wading movement + safety dressing, silence
  fairness (traction floor, casters only ≥6m dry aprons, banned in
  groyne bays/steps/wading; Zone 2 zero-caster ruling stands), 10 beach
  quest templates + per-town first picks (St Leonards Shingle Line,
  Stade Dot's Bell/Launch Her, Dungeness, Dover, Pevensey 1066),
  beach data schema + validator, budgets ≤60 calls/150k tris.
- §9 v30 send-note for lead: feasible slice Zone 1 walkable beach +
  tide board + one quest, explicitly do not delay seamless doors;
  v31 headline if v30 full. Parent to forward to v30 lead.
- Design only, canon locked, £0, no game files edited, nothing hosted.
  Neil decisions flagged doc §10 (swimming, tide flavour, first quest,
  lifeguard station, night beach).

## 2026-12-30 — Beach materials: shingle/pebbles vs pure sand (Nox team)
- Neil directive: research team update graphics people which beaches
  have pebbles/shingle, which are pure sand.
- Delivered BEACH_MATERIALS.md: 8-material taxonomy (SHINGLE_FLINT,
  PEBBLE_COBBLE, MIXED_TIDAL, SAND_FINE, SAND_DUNE, SAND_ROCK,
  MUD_SALT, ROCK_PLATFORM) with colours/relief/roughness/profile;
  per-town tables Act I Sussex (St Leonards/Hastings/Bexhill/
  Pevensey shingle, Camber/West Wittering sand exceptions), Kent
  two-coast split (Dungeness/Dover/Deal shingle, Thanet/Greatstone
  sand, Folkestone/Whitstable mixed, Pegwell mud), later route
  (Whitby/Swansea/Tenby sand, Oban harbour, Chesil graded pebbles).
  Graphics spec: material declared in district data + validator,
  true-metre texture scale, wet-band tide system, silence ring
  readable on all surfaces, budgets unchanged, screenshot gate.
- §9 v30 send-note for lead (parent to forward): Zone 1 =
  MIXED_TIDAL flint shingle, sand low-tide only; do not delay
  seamless doors.
- Research/design only, canon locked, £0, no game files edited,
  nothing hosted. Sources cited doc §8.

## 2026-12-30 — v30 Seamless Doors + beach slice (Nox team, FRONT)
- Neil phone-tested shop in live v29: good, furniture ongoing;
  directive: door opens on approach, walk in/out, no bottom
  prompts; then across board every enterable building; research
  team implement standard for all builders. Beach §9 feasible
  slice if no delay to doors; materials Zone 1 MIXED_TIDAL flint
  shingle, sand low-tide only, validator.
- Built `slice/Crusade_Britain_v30_SeamlessDoors.html`
  (2,160,395 bytes, base v29 untouched, not hosted) +
  `slice/v30-seamless-doors-overlay.js` (CB30Doors registry/engine)
  + `slice/v30-beach-overlay.js` (CB30Beach) + `SEAMLESS_DOORS.md`
  builder standard; INTERIORS.md §2 supersede note; BEACH doc §9
  built note.
- Doors: shop approach swing (measured angle 1.19 rad at 2.4m),
  threshold-plane crossing, interior leaf, turn-straight-back-out,
  wary ajar + top threshold card → sway → inside, hostile shut,
  trade top-only at counter, legacy bottom prompts suppressed,
  fade elements removed. Bandstand steps walk-onto instance entry.
  Trust preserved, silence untouched, zero casters indoors.
- Beach: walkable shingle band prom->ramp->beach, steps + step-free
  ramp, tide board top card (4 states, wait with a tea, no real
  waiting), MIXED_TIDAL sand hidden at high/rising/falling, shown
  low only, Shingle Line 3 marks + skip, wading soft wall,
  validator green, save cb30-beach-v1.
- Test `slice/test-v30.mjs`: 20 PASS / 0 FAIL / 0 errors
  (740x360 walk in/out/wary/beach/tide/Shingle Line/vaults;
  915x412 + 360x740 boot/title). Screenshots shot-v30-740-door-open,
  -inside, -back-out, -threshold, -beach, -shingle-line, -vaults,
  shot-v30-360-opening.
- Honest limits: headless SwiftShader movement slow-motion, swing
  feel + beach look need; only 2 enterable doors
  exist in Zone 1 (standard covers all future); groyne collision/
  LOS + grey/freed beach dressing follow-up; not hosted.
- Next: on v30 + hosting decision.

## 2026-12-30 — Claude C1–C9 review + v31 graft (Nox)
- Neil relayed Claude zip (C1–C9 + RETURN_BLOCK), authorised Claude
  through queue; Claude asked Nox start C1+C2, others rougher drafts.
- Inspected safely: 28 JSON parse, no secrets, only script C1
  validate.py (read, not run; logic replicated in CB31.validate).
- Grafted C1 London finale contracts + C2 Hastings Town Hall into
  v31 (2,174,893 bytes, base v30 untouched, not hosted, live v29):
  DOM/data proof panel, petition puzzle, queue walk-out, stamps,
  Chain of Office facet, London Gate checker. Corrections: Mayor
  silence removed (zero indoors; Castle Binder first silence boss),
  Hampshire/Dorset+Cornwall flagged proposed awaiting Neil.
- C3–C9 parked in claude-parked/ with reasons; review for Claude
  in CLAUDE_C1_C9_REVIEW.md (15 points) for Neil to paste/upload.
- test-v31.mjs 13 PASS/0 FAIL/0 errors; screenshots shot-v31-*.
- Next: v31 + hosting decision; Claude revises
  C3 OSM/widths first.

## 2026-12-30 v32 Neil decisions (Nox)
Claude pack inspected (3 docs, no code/secrets). Applied decisions to CANON/ENDGAME/county docs/STATE, grafted v32 base v31 untouched, live v29 unchanged. Review: identity briefs still need Neil sign-off; Dot early promenade spot still open.

## 2026-12-30 — Claude C3–C9 revisions, sequential merge v33–v39 (Nox)
- Neil relayed files__2.zip; Claude said go C3 first to C9
  individually. Fanned out 4 read-only reviewers (C3, C4, C5,
  C6–C9); coordinator merged sequentially.
- Inspected: 54 JSON parse, no secrets, only script C9 audit.py
  (read + logic replicated: 54 files, 37 failures = 28 OSM +
  9 geometry, matches Claude). Filed verbatim in
  claude-c3c9-revisions/ (87 files); slice/packs/kent v27 files
  NOT overwritten.
- Grafted one version per chunk, base untouched each time,
  DOM/data proof overlays v33–v39 registered in one 📦 Packs
  panel (CBPacks), zero new draw calls, silence asserted via
  CB31, status/gates shown in-panel. C5 district packs PARKED
  (21 districts, 3 cloned street geometries); identity layer
  only. Corrections: Dover beach enum, Bexhill Old Ken removed,
  Old Ken Kenilworth name, Foundry/Ministry zero indoor casters.
- Review for Claude: CLAUDE_C3_C9_REVISION_REVIEW.md.
- Not hosted; live remains v29. hosting approval gate. Headless only.
- Tests: test-v33…test-v39 each 11 PASS / 0 FAIL / 0 errors (740/915/portrait boot+title, silence, validators, registry count, panel). Screenshots shot-v33…v39-740-packs.png.

## 2026-12-30 — Claude next job sorted (Nox)
- Neil: everything all good, get Claude's next job. Sorted from
  CLAUDE_C3_C9_REVISION_REVIEW.md open gates into CLAUDE_NEXT_JOB.md:
  N1 OSM gate Kent+Act I, N2 de-clone C5 districts (7 counties),
  N3 geometry 9 Stronghold stubs, N4 save shapes/progression,
  N5 London route proof/co-op/release, N6 audit v2.1 (clone/beach/
  county-id checks, run over finals). Neil note at top: do literally
  everything and finalise it; Neil's own calls sign-off-ready only.
- Zip Crusade_Britain_Claude_Next_Job.zip (205 KB, 165 entries:
  00_START_HERE + 24 docs + claude-c3c9-revisions/ verbatim),
  secrets-filename scan clean, note verified inside zip.
- Nothing hosted/pushed; live remains v29, latest local v39.
  Next: Neil sends zip to Claude; returns merge incrementally.

## 2026-12-30 — Beacon Wire social feed design (Nox team)
- Neil: in-game phone social-media app like X, notifications with story
  news. Supersedes BEACON_OS.md §3 "no social feed" line; all other
  BeaconOS rules stand (no accounts/ads/filing, no network/permissions).
- Delivered BEACON_WIRE_SOCIAL.md: original "Beacon Wire" rota
  noticeboard — Notices, Pass it on, Kettle's on, rota-confirmed chalk
  badge vs grey Official stamp; helpers/rotas/locals/mayors/Mandate
  propaganda/Prime Mandator (3 posts/game); event-triggered authored
  posts, labelled rumours, finite feed, batched notifications never
  interrupting combat/Talk/silence; grey = Official Notices only +
  rota batched "sent while you were dark", freed = Beacon 4G live.
- Prototype slice/v47-beacon-wire-overlay.js UN-GRAFTED (window.CBWire,
  12 authored Zone 1 notices, grey-queue/freed-flush, panel). Node logic
  test 8 PASS / 0 FAIL. No build edited, nothing hosted, £0, canon locked.
- Next: Nox grafts into next FRONT version (tile + amber dot, fire()
  bound to liberation/quest hooks, cbNN-wire-v1 save); Neil decisions
  in doc §8 (name, player notices, grey propaganda, Mandator posts, dock).

## 2026-12-30 — Beacon Wire parody world leaders (Nox team)
- Neil follow-up: followed accounts include world leaders with
  close-but-comical parody names (President Trump -> President Flump).
- BEACON_WIRE_SOCIAL.md new section 2A "the World Rota": 15-leader
  roster (Flump, Macaroon, Muddle, Puddin, Jin Ping, Moti, Jellysky,
  Erdo-Gone, Melon, San-Chips, Lula Lemon, Albatross, Barney,
  Shinebaum, Tusk-Tusk), big-beat posts only, PARODY stamp +
  fictional-leader badge, foreign broadcasts pass grey, no UK PM
  parody (Prime Mandator's chair) and no monarchs.
- Satire/defamation guardrails binding: identifiable-by-design so no
  factual allegations (crime/corruption/sex/health/private life/war
  crimes), joke target pomp/power/posting style, no protected
  characteristics, real wars off-limits, no real quotes/likeness/
  flags/seals/slogans, roster review per release, legal read before
  paid release (flag cost to Neil, £0 rule). Research: Defamation
  Act 2013 serious harm, jigsaw identification, CDPA s.30A copyright
  parody does not answer defamation/privacy/trade mark.
- Prototype slice/v47-beacon-wire-overlay.js updated UN-GRAFTED:
  kind parody / badge world / stamp PARODY validator-enforced,
  CBWire.leaders(), 6 authored leader posts (18 notices total).
  Node logic test 9 PASS / 0 FAIL. No build edited, nothing hosted.
- Neil decision: roster names add/drop/rename, posting rate (doc §8.6).

## 2026-12-30 — Beacon Wire leader stance split + random pop-ups (Nox)
- Neil: conservative/capitalist parody world leaders support the
  British resistance revolution; left-leaning/communist parody
  leaders always negative about its achievements; pop up randomly
  throughout the game alongside storyline. Coordinated with existing
  §2A roster (Flump etc.) already in BEACON_WIRE_SOCIAL.md + overlay.
- BEACON_WIRE_SOCIAL.md §2A rewritten camp-split (backers Flump,
  Muddle, Moti, Erdo-Gone, Melon, Tusk-Tusk, Jellysky freedom ally;
  opponents Macaroon, Puddin, Jin Ping, San-Chips, Lula Lemon,
  Albatross, Barney, Shinebaum) with plain-words stance tags; new
  §2B story-canon PROPOSAL (canon locked, CANON.md untouched):
  backers amplify/offer trade but never liberate or buy obedience,
  opponents condemn/praise queue/demand fog ceasefire, Mandate
  quotes them, act-by-act escalation I–IV + quiet two-cups ending.
- Random system: authored finite pools by act/camp/family, seeded
  shuffle-bag no-repeat, eligible moments only, ~35% + pity by
  third, caps/cooldowns, camp-balanced, no gameplay leverage,
  notifications batched, mute loses flavour only. Political-satire
  guardrail added: fictional stance/opinion only, no real party
  names/election claims/dehumanising voters; teeth bite filing/pomp.
- Prototype slice/v47-beacon-wire-overlay.js UN-GRAFTED updated:
  stance/camp fields, Macaroon/Barney fixed posts corrected to
  negative, Jin/Melon/Lula fixed beats added (22 authored), 10-pool
  WORLD_POOL (5 support/5 negative), worldReaction/resetWorldBag.
  Node test 14 PASS / 0 FAIL (validate, grey pass/held, bag finite/
  deterministic/no-repeat/cooldown/camp+act filters). £0, no build
  edited, nothing hosted. Next: graft with Wire tile; Neil §8.6
  names/camp moves/rate + §2B canon sign-off.

## 2026-12-30 — v46 Software Build credits in Beacon Phone (Nox)
- Neil directive: accrediting companies/software used, in the in-game
  phone menu under "Software Build". Coordinated with Claude N1–N6
  merge (v40–v45 already minted): built v46 on v45 base untouched,
  overlay slice/v46-software-build-overlay.js, DOM only, 0 draw calls.
- Phone: Software Build tile in #bpGrid after Settings + entry in
  Settings card; scrollable credits screen inside handset (pause
  owner preserved, back/home return). ?credits=1 deep link, CB46 API.
- Credits accuracy checked vs LICENCES.md, v28-cc0-provenance.json,
  v25 LICENCE_CREDITS.md, ADDONS_AUDIT.md: Neil/Noob Tech Limited,
  Nox (Meta Muse), Claude (Anthropic) packs; Three.js r188 MIT;
  Poly Haven CC0 textures + authors (LICENCES.md row was missing —
  added); Mesh2Motion CC0 + 100STYLE CC BY 4.0 adapted;
  game-icons.net CC BY 3.0 + Kenney CC0; OSM ODbL; build/test tools
  labelled not shipped; GitHub Pages hosting. No Blender/KayKit/
  ambientCG claims (not shipped). Opening-menu credits corrected +
  pointer to phone screen.
- Fix folded in: floating launch buttons (Packs/Town Hall/1066/
  Old Town/Kent) hidden while phone open — overlapped handset,
  stole Settings tap (first test run 13 PASS / 1 FAIL, that tap).
- Tests: test-v46.mjs 14 PASS / 0 FAIL / 0 errors (740/915/portrait
  boot+title, silence, credits validator, tile + Settings paths).
  Screenshots shot-v46-740-phone-home / -software-build / -end.png.
  Headless only; hosting approval gate. Live v29.
- Docs: CHANGELOG Unreleased, STATE.md/state.json latest local v46,
  LICENCES.md. NOTE: Claude N1–N6 coordinator docs may still land —
  reconcile STATE/nextSteps so v46 stays latest local.

## 2026-12-30 — Claude N1–N6 sequential merge v40–v45 (Nox)
- Neil relayed N1-N6_all.zip + NEIL_APPROVALS_N1-N6.md. Inspected: 97 files, 54 JSON parse, no secrets, audit.py read/replicated not run. Filed claude-n1n6/.
- Fanned out 3 read-only reviewers (N1/N2, N3/N4, N5/N6); merged one version per chunk base untouched, DOM/data proof Packs panel, zero new draw calls, OSM credit in game from v40.
- Approvals applied: OSM, cast, identity, progression cap/branch/charm, free web app, London clue spread. Proposal map facts unverified; hosting needs Neil.
- Tests test-v40..v45 each 11 PASS/0 FAIL/0 errors; final v45 retested after gate-text additions. Screenshots shot-v40..v45-740-packs.png. Review CLAUDE_N1_N6_REVIEW.md.
- Concurrent v46 Software Build appeared during merge; parent to check/rebase against final v45.

- 2026-12-30 Claude LARGE JOB issued (Neil: large, ask his approval first, then smash through, use other agents if possible): CLAUDE_LARGE_JOB.md L1-L8 (N1-N6 review gates + Beacon Wire county notices/leader pool), approval sheet front, zip Crusade_Britain_Claude_Large_Job.zip (247KB, 186 files). Nothing pushed/hosted.

## 2026-12-30 — v47 rebase + Beacon Wire graft (Nox)
- Verified v46 base: built on pre-correction v45 — final gate-text
  overlays v40–v45 not verbatim in v46 (e.g. Bexhill Old Ken gate text
  absent). Minted v47 (next sequential; also resolves v47-beacon-wire
  prototype naming): final v45 untouched + v46 Software Build overlay
  re-grafted (credits version string v47) + Beacon Wire grafted.
- Wire graft: tile first in phone grid + unread count, feed inside
  handset (panel fallback), starter official/rumour-queued/backer+
  opponent leader notices, cb47-wire-v1 validated save, 120s/35%
  random leader pop-up timer (dot only, finite camp-balanced pool).
  Observer self-loop bug caught in test (tile innerHTML rewrite) and
  fixed update-on-change only.
- Tests test-v47.mjs 17 PASS / 0 FAIL / 0 errors (740/915/portrait,
  silence, final-v45 gate text, wire+credits validators, tile/feed).
  Screenshots shot-v47-740-phone-home / -beacon-wire.png. Headless
  only; hosting approval gate. Live v29.

## 2026-12-30 — Interior instances research (Nox team)
- Neil: pubs/houses/enterable buildings should be instances separated
  from the massive 3D world like dungeons, fade to black in/out;
  research other games and report back.
- Delivered INTERIOR_INSTANCES_RESEARCH.md (design only, £0, canon
  locked, no game files edited, nothing hosted). Reconciles Neil's
  seamless-doors order (v30, no prompts/no fade) with instance
  separation: pocket/cell architecture underneath, walk-through
  threshold on surface; fade only where interior size warrants it.
- Next: Neil fade-policy decision; first building instance candidate
  Norman Road pub (sleep/drink/rested services inside instance).

## 2026-12-30 — Build-time ranking (Nox team)
- Neil asked team what will take longest/shortest to build, listed plainly.
- Delivered BUILD_TIME_RANKING.md (docs only, £0, canon locked, no game
  files edited, nothing hosted). Session = 2-4h team build+test cycle.
  Longest: playable 3D counties/districts 18-30 sessions, full story
  campaign 12-20, co-op 8-15, characters/animation 8-14, graphics 6-12.
  Shortest: host approved build <0.25, phone checklist/audit/credits
  0.25-0.5, Wire hooks/God Save/pub proof 0.5-1 each. Rows overlap;
  overall roughly 45-75 sessions single-player finished + 8-15 co-op.
- Next: re-estimate after Hastings Old Town fully playable + on post-v29 build.
## 2026-12-30 — LARGE JOB L1–L8 reallocated Claude→team, v48–v55 (Nox coordinator)
- Neil: Claude out of work time, reset ~14:50, reallocate back to team. Fanned 5 lanes A L1, B L2+L6, C L3+L7, D L5, E L8+L4. Integrated sequentially v48–v55 base untouched, Packs panel, zero draw calls, not hosted, live v29. Audit snapshot 51 overlays/62 JSON, 8 failures old filed packs, 12 warnings, exit 1 (concurrent shortlist overlays later raised tree to 44 — sibling scope). Tests test-v48..v55 10 PASS each. Claude does not resume L1–L8 unless Neil reassigns.

## 2026-12-30 — English endearments + NPC/player cutscene dialogue (Nox team)
- Neil: love/darling/sweetheart is how English people talk; research + whack in game for NPCs; good NPCs + player need cutscene dialogue, player own dialogue.
- Delivered ENDEARMENT_DIALOGUE.md + un-grafted prototype slice/endearment-dialogue-overlay.js + test 31 PASS/0 FAIL. £0, canon locked, no build edited, nothing hosted.
- Key rule: right word/person/place/trust; regional stranger terms (love/duck/pet/hen/bab/flower/chuck/my lover) vs intimate (darling/sweetheart/cariad) gated; officials none; grey withheld, freed returns; serious plain.
- Next: graft into next FRONT build, Dot's Bell first; Neil decisions in doc §7.

- Follow-up same session: enemy NPC negative/sarcastic endearments (§3A + prototype pools/scene), tests now 31 PASS/0 FAIL.

## 2026-12-30 — Shortlist complete v56–v59 (Nox coordinator)
- Fanned 4 lanes (checklist/audit/promo; Wire/History; phone music/pub/settings; systems), grafted sequentially after L v55, base untouched each version, zero new draw calls, £0, canon/silence locked, not hosted. God Save integrated procedurally (no MP3/sample/Dam Busters). Next: on v59 + hosting approval for exact build.

## 2026-12-30 — Cutscene tiers: low enemies none, bosses pre-fight (Nox team)
- Neil: low-level enemy NPCs don't have cutscenes; mini/big bosses do get cutscenes before any action starts (when fighting).
- Updated ENDEARMENT_DIALOGUE.md §4A, NPC_CUTSCENE.md (four tiers, §1.3/§1.5, test gates), prototype slice/endearment-dialogue-overlay.js (CUTSCENE_TIERS, presentationFor/canCutscene, tier+presentation on scenes, BOSS_SCENES Queue Warden/Castle Binder/Prime Mandator, Skip-to-fight label, play() guard) and validator (low-enemy/minor rejected, boss pre-fight/skippable/grace/no-buff gates, Mandator no endearment).
- Named non-combat story confrontations (Form 27B caseworker, mayor argument) keep Talk Screen — conversations, not low-level encounters. Flagged for Neil if he wants those demoted too.
- Tests slice/test-endearment-dialogue.mjs 50 PASS / 0 FAIL (Node logic, headless). £0, canon locked, un-grafted, no build edited, nothing hosted. Next: graft with dialogue into next FRONT build; boss intro trigger on arena entry + retry-skip + silence regression on device.

## 2026-12-30 — v59 hosted live (Nox)
- Neil approval: wait for shortlist build then host. Prepared hosted-v59/ from slice/Crusade_Britain_v59_ShortlistComplete.html: static title fixed to v59 ShortlistComplete, manifest/icon links + SW registration, sw.js cache crusade-britain-v59-shortlist-complete.
- Pushed index.html/manifest.json/sw.js/icon.svg to HubthouGit/crusade-britain main, commit 789c26be553ec23f50b17c45b8063c24fc99e606. Sync record hosted-v59.muse-github-snapshot-sync.json written.
- Verified live https://hubthougit.github.io/crusade-britain/ title v59, index 200 2627808 bytes, manifest/sw/icon 200 (CDN served v29 for ~1 min first). Headless hosted boot CB59 + silence true. Next: .

## 2026-12-30 — Open adjustable allocation pool (Nox, on Neil's instruction)
- Neil: with the other-AI allocations in the reading, leave a percentage
  open so any of them can adjust it, save the file, and send it back.
- Created allocation.json (revision 1) + ALLOCATION_RETURN_TEMPLATE.md;
  WORK_ALLOCATION.md new top section "OPEN ADJUSTABLE POOL" and README.md
  front section now govern remaining-work shares: Nox/team 35, Claude 20,
  ChatGPT 10, Gemini 10, OPEN POOL 25, Grok 0 (until Neil re-adds),
  others unnamed 0; total 100. Earlier fixed tables (25% equal; Claude
  100% leftover) kept as history.
- Protocol: any named AI edits allocation.json (total stays 100, bump
  revision, log old->new/reason/chunk), fills return template, saves both,
  sends back via Neil to Nox; effective when Nox logs it, first returned
  wins conflicts, later rebases. Floors Nox/team >=25, active claim >=5;
  caps external <=60, pool <=40. No canon/hosting/spending/version rights
  granted by share size. AGENTS.md read order updated.
- Handoff zip Crusade_Britain_Adjustable_Allocation.zip prepared for Neil
  to pass to other AIs; github-handoff docs copies synced + manifest
  regenerated locally, nothing pushed/hosted. No game files edited.

## 2026-12-30 — v60 AllocationNote: allocation in game file + README + protocols (Nox)
- Neil: have you written it into the game file, into the readme and the
  protocols etc so if they open that up they can just read that as well?
- Verified yes for docs: README.md front "OPEN ADJUSTABLE POOL" section,
  AGENTS.md read order item 7, WORK_ALLOCATION.md top protocol section,
  allocation.json revision 1 (35/20/10/10/OPEN25/0/0, total 100).
- Game file: built v60 AllocationNote on v59 untouched
  (slice/Crusade_Britain_v60_AllocationNote.html, 2,632,101 bytes) with
  overlay slice/v60-allocation-note-overlay.js — dev note appended inside
  Beacon Phone -> Software Build credits, naming README/AGENTS/
  WORK_ALLOCATION/allocation.json/ALLOCATION_RETURN_TEMPLATE.md and the
  adjust/save/send-back-via-Neil-to-Nox protocol with floors/caps.
- Tests slice/test-v60.mjs 11 PASS / 0 FAIL / 0 errors (740x360, 915x412,
  360x740; silence invariant; validator; note renders in Software Build).
  Screenshot slice/shot-v60-740-allocation-note.png. Headless only.
- Handoff zip Crusade_Britain_Adjustable_Allocation.zip rebuilt including
  v60 overlay. Not hosted; live remains v59; hosting needs Neil approval.

- 2026-12-30 finalize: v60 independently re-verified test-v60 11 PASS/0 FAIL/0 errors (earlier domcontentloaded timeout was load, not a bug; no v61 needed). Progress package Crusade_Britain_Progress_2026-12-30.zip (2.1MB, 158 files: v60 build + 149 docs + state/allocation json + screenshot + MANIFEST.sha256 verified) prepared for Neil download. Live remains v59; v60 hosting needs Neil approval.

## 2026-12-30 — Gemini handoff merged: allocation rev 2 + audit + G1 claim (Nox)
- Gemini returned (via Neil, Neil-approved): allocation revision 2
  (Gemini 10% -> 15%, open pool 25% -> 20%, total 100) for a read-only
  MIDDLE/cross-cutting doc-drift/claim-status/RULES-CANON-silence audit
  of the 11 readable-zip files. No build/canon/hosting touched, £0.
- Merged by Nox: allocation.json rev 2 (lanes/protocol fields preserved,
  rev 1 marked superseded); audit filed AUDIT_RULES_AND_HANDOFF_DRIFT.md;
  return block ALLOCATION_RETURN_GEMINI_2026-12-30.md; RULES.md stale
  "Live build is v20" fixed to v59 ShortlistComplete (STATE.md = source
  of truth); README/WORK_ALLOCATION shares + claims table updated;
  CHANGELOG entry added.
- Audit verdicts: README/STATE agree live v59; C1-C9, N1-N6, L1-L8 all
  delivered/grafted (no duplicate work); Hastings Town Hall already
  C2/v31 — Gemini must not rebuild; £0/silence/canon intact; art/
  licence-unverified and Potato over-budget/morphAttributes still open.
  Gemini ran no headless/phone tests — stated honestly in return block.
- Next Gemini pack assigned (one active claim): G1 Beacon Wire county
  notices QA (GEMINI_NEXT_CLAIM_G1.md) — independent QA of L5's 233
  notices (coverage/schema/satire guardrails/voice/fix list), chosen
  over dialogue/endearment graft data (FRONT-owned, graft-ready).
  Non-overlapping with C1-C9/N1-N6/L1-L8.
- No build minted, nothing hosted; live remains v59. Known drift: v60
  in-game allocation note still shows revision 1 shares — refresh at
  next FRONT mint. Gemini readable zip + progress zip rebuilt with
  rev 2 docs, audit, return block and G1 brief.

## v61 DialoguePub — 2026-12-30 (not hosted)
- Built on v60 untouched (md5 01c403ddbf75fbc32934e6a25a392cf6):
  slice/Crusade_Britain_v61_DialoguePub.html (2,688,509 bytes), DOM/data
  only, 0 new draw calls, silence invariant held, live remains v59.
- Endearment dialogue + boss cutscene tiers grafted (CBDialogue,
  cb61-dialogue-v1): regional sincere endearments trust-gated, enemy
  weaponised, hero spoken choices, low-level enemy bark only (never
  cutscene), mini/big boss pre-fight intro with Skip to fight.
- Pub rest/drink grafted (CBPubs, cb61-pub-v1): Rested +5 all core
  stats 30 active min (refresh, no stack), sleep full restore/sober/
  tab, drink stages, landlord 6-unit cap, no driving, alcohol never
  touches HP/movement/input/Silence. The Proof Arms registered as a
  seamless CB30Doors instance door (walk-in top-card panel, no bottom
  prompt, no fade; DOM pocket proof, no 3D pub interior yet).
- Honest limit: Dot/Queue-Warden quest/encounter internals not rewired
  (canon dialogue line-length decision pending, DIALOGUE_GRAFT.md);
  playable via CB61 API / ?dialogue=dot-bell-talk /
  ?boss=queue-warden-intro / ?pub=1; note in Software Build credits.
- Tests: slice/test-v61.mjs 18 PASS / 0 FAIL / 0 errors (740x360,
  915x412, 360x740 portrait); prototype regressions endearment 88,
  endearment-dom 14, pub 114 PASS. Screenshots
  slice/shot-v61-740-dot-dialogue.png, -boss-intro.png, -pub.png.
  Headless only; hosting approval pending.

## v62 DistrictManager — 2026-12-30 (not hosted)
- Built on v61 untouched (md5 782f78adf7aba63fd61f588abc85291d):
  slice/Crusade_Britain_v62_DistrictManager.html (2,795,740 bytes),
  DOM/data only, 0 new draw calls, silence invariant held, live v59.
- Grafted Lane A district template + interior instance manager
  (slice/v62-district-template-overlay.js,
  slice/v62-interior-instance-overlay.js, glue
  slice/v62-district-manager-glue-overlay.js = CB62). All five host
  hooks wired: gateCoreSpawns (all alive core enemies active=false +
  mesh hidden in Hastings, 150ms watcher re-gates core-timer
  reactivations, exact restore on return), cullDistrict (intent +
  CB29District enter/exit exterior-cull delegate, verified isEntered),
  teleportHero (proof-spawn landing delegate / Zone 1 return pos,
  never yanks hero already in pocket), setHudDistrict (#loc label +
  top chip + minimap descriptor), syncLiberation (CB28 owner read,
  hills grey). Swap unwired=[] both ways; grey-locked West Hill gate
  refuses prompt-free. Watcher syncs CB29 launch button + CB30
  proof-pub door into the state machines. Save cb62-district-v1;
  ?district=hastings / ?interior=proof-pub / ?districtManager=1 /
  ?restore=1.
- Interiors: proof-pub (services delegate CBPubs) + Bandstand Vaults
  Stronghold instances registered, cb62-interior-* save keys,
  Stronghold exit panel-Leave only, zero casters indoors, bottom
  prompts never. No 3D interior geometry (DOM pocket).
- Gemini pack (via Neil): boss-intro contract filed
  slice/packs/dialogue/boss_intro_contracts.json + embedded copy in
  glue (test deep-compares), validated vs live CBDialogue boss scenes
  (9 checks, planted violation fails). Beacon Wire shuffle-bag
  checklist: CB62.validateWire + gated CB62.wireDraw (suppression
  combat/Talk/silence/serious, session cap 3, min beat gap 2, parody
  fields, no gameplay leverage; seeded bag determinism tested).
- Honest unwired: full-pocket Hastings geometry (proof delegate),
  authored west-gate landing, Hastings full-pocket doors, P1-P7
  spawn actors (data only), CBWire v47 interval draw not routed
  through CB62 gate, 3D interiors, core-timer enemy reactivation
  between watcher polls. Panel is prototype-cluttered at 740x360.
- Tests: slice/test-v62.mjs 29 PASS / 0 FAIL / 0 errors (740x360,
  915x412, 360x740); regressions lane-a 24 PASS, interiors 50 PASS.
  Screenshots shot-v62-740-district/interior, 915-district,
  360-portrait. Headless only; Neil hosting pending.

- 2026-12-30 Nox: Neil scrapped Gemini jobs -> Grok. allocation rev3, docs updated, v63 note build, GitHub package push for Grok. Usage ~95% finalize.
- 2026-12-30 Nox: Neil changed allocation Grok -> ChatGPT. allocation rev4 (ChatGPT 25, Grok 0), docs updated, v64 note build, GitHub package push for ChatGPT. Usage finalize.

- 2026-12-30 Nox: ChatGPT G1 QA merged (3 identical uploads), v65 BeaconWireQA CB65 adapter, test-v65 16 PASS, G2 assigned ChatGPT, GitHub push. Live v59, hosting pending Neil.
- 2026-12-30 Nox: merged ChatGPT G2 into v66, allocation rev5 pool split, G3 assigned, GitHub package push. Live v59 unchanged.

## 2026-12-30 — Final save to GitHub (Neil: save everything and upload)

- Final local build v66 EnemyVoice + all docs + allocation rev5 staged and pushed to HubthouGit/crusade-britain (docs/, game/, root start files). Live hosted game unchanged v59 ShortlistComplete; v66 hosting still needs Neil approval +. Excluded: sync metadata, licence-unverified art/, old build archive, X_POST.md.

- 2026-12-30 Nox: verified Grok v67 zip (SHA256SUMS OK, main 0124f7c, diff 6 lines), merged slice/Crusade_Britain_v67_HUDTidy.html, test-v67 17 PASS, pushed 7 files to GitHub. Live v59 unchanged.

- 2026-12-30 Nox: v67 GitHub push verified be814997; allocation rev6 Shared Pool reset, v68 SharedPool built, docs+GitHub updated. Live v59.

- 2026-12-30 Nox: Neil added Copilot/Antigravity/Jules/OpenCode to quota (Gemini out of usage). Allocation rev7, ALLOCATION_REV7_FREE_CODERS.md, README/AGENTS/WORK_ALLOCATION/STATE updated, v70 FreeCoders built on v69, GitHub push. Live v68 unchanged.

## J13 licence, credits, and documentation audit — 2026-12-30

- Claimed J13 at 5% Shared Pool quota with Neil's approval. Scope:
  `docs/J13_QA_AUDIT.md`, `docs/WORK_ALLOCATION.md`,
  `docs/CHANGELOG.md`, and this log. No game build or asset edits.
- Audited `origin/main` revision `3876403`. Findings filed with repository
  evidence: the v70 visible Software Build panel still labels itself v47
  and is not wired to the newer CB58 credits dataset; build-status sources
  conflict (root README/job list/session log report live v68 and latest
  v70, while STATE/state.json/docs README/TODO retain v59–v68-era values);
  J2 is marked merged in the pool list but still looks pending in CHANGELOG
  and WORK_ALLOCATION; and LICENCES.md points to `slice/` provenance files
  absent from the tracked tree.
- Required 100STYLE CC BY 4.0, game-icons.net CC BY 3.0, and OpenStreetMap
  ODbL credits are present in v70 text. Explicit source records could not be
  independently reviewed because the linked `slice/` files are untracked.
- Checks: `allocation.json` valid at revision 7 with shares totaling 100;
  `state.json` parses but is stale against current handoff documents.
  No game tests, external licence research, asset downloads, browser
  rendering verification, or reference phone test run. No build edits.
- J13 delivered; 5% quota released. Recommended follow-up: Nox reconciles
  the status records and wires current credits into the v71 phone view as
  part of J16.

## Samsung phone-verdict clause removed — 2027-01-02 (Neil directive)

- Role: Tools, build and DevOps (docs/code sweep) for Neil. Neil directed
  removal of the clause making his Samsung phone verdict the gate for
  feel/performance; headless QA pass is sufficient test evidence.
  Hosting/publishing still needs Neil's explicit approval per build.
- Scope applied everywhere in text docs (`.md`/`.txt`/`.json`, logs and
  archives included): README, `docs/AGENTS.md`, `docs/RULES.md` (dated
  2027-01-02 with the directive recorded at the top), STATE/TODO/ROADMAP/
  POOL_JOB_LIST/WORK_ALLOCATION, `state.json`, `allocation.json`, V61
  schema, PHONE_TEST_CHECKLIST (now explicitly optional, not a gate),
  plus `tests/test-graphics-mood.mjs` log line and
  `tools/regression_suite.py` mobile check labels. Device-named
  performance specs now read reference/low-end phone; budgets unchanged.
- Excluded deliberately: frozen builds (`game/*.html`, root `index.html`,
  `snapshots/`) under the never-overwrite-a-build rule — the next minted
  build should carry clean in-game credits — and the literal frozen
  filename `game/Crusade_Britain_v80_HelperVoice_A07fixes.html` cited in
  STATE/CHANGELOG/WORK_ALLOCATION.
- Verification: grep shows no remaining device token in docs/code text
  outside the frozen filename references above; `state.json`,
  `allocation.json` and `docs/V61_DISTRICT_SCHEMA.json` parse as JSON;
  `tools/regression_suite.py` compiles (`py_compile` OK). No game build
  edited, nothing pushed or hosted. Next build work unchanged:
  `ph` shadowing fix from `docs/QA_CI_FIX.md` (on `fix/qa-ci-harness`),
  then Wave 2 CP28.

## v100 Ph Shadow Fix — 2027-01-02 (Neil direct go-ahead; built locally, not hosted)

- Role: Gameplay programmer + Tools/build. Claim: the QA CI `ph`
  shadowing fix named in `docs/QA_CI_FIX.md` (`fix/qa-ci-harness`),
  minted as a new version per AGENTS.md. Base v99 untouched.
- Built: `game/Crusade_Britain_v100_PhShadowFix.html` (3,040,957 bytes,
  md5 `fc9f0147132e66b4c19f0f118e92058e`) from v99 (3,040,937 bytes).
  Only change: in `Gd()`, hero-swing block lines 6101-6105, local
  `ph` renamed to `swPh` (declaration + 9 uses = 10); `var` hoisting
  had made that local shadow the outer projectile array `ph` for the
  whole function, so `for (let h of ph)` threw `ph is not iterable`.
  Titles/version line now identify v100. Exactly 9 lines differ from
  v99 (+20 bytes). Outer projectile array, `fl()` spawner, and the
  separate mini-boss local in `a_()` untouched. Live `index.html`
  still byte-identical to v99 (md5 verified).
- Direct evidence (Playwright Chromium 155, SwiftShader, 740x360,
  `?tier=medium`, forced swing+attack every 120ms for 6s):
  v100 frame 442 -> 1027, 0 page errors, 0 console errors;
  v99 baseline repeats `render error: TypeError: ph is not iterable`
  at `Gd` line 6092. Screenshot `slice/shot-v100-740x360-in-game.png`
  (in-game HUD after entering St Leonards, 0 errors at capture).
- Suite results on v100 (`CB_GAME_PATH=v100`, node
  `--experimental-websocket` — sandbox node is v20, CI uses 22):
  `test-j7-freeze.mjs` 14 PASS / 0 FAIL; `test-j8-startup.mjs` PASS
  (no browser errors). Named remaining failures, none caused by the
  rename (v99 baselines fail earlier: silence frames=0 with 99 ph
  errors, ledger "Renderer counters unavailable", J9 ph errors):
  `test-j8-potato-ledger` — Potato budget exceeded (calls 26-57,
  tris 103k-265k by location/viewport vs 40 calls/60k target;
  potatoErrors []); `test-j8-silence` — medium warning ring not
  submitted on every warning frame (frames 18, missingRing 4,
  rerun 6; slow software-GL timing or a real ring-pooling issue —
  needs CI rerun to call); `test-j9-interior-instances` — 2 figure
  roots (Hips) visible when the culling expectation says hidden;
  `test-j8-optim-render` — game JSON `errors: []`, but the test
  process exits 1 in this sandbox in `finally` cleanup
  (`ENOTEMPTY` rmdir of the Chrome profile), a harness/environment
  race, not a game assertion.
- Honest limits: headless SwiftShader only; no phone run (no longer
  a gate per the 2027-01-02 directive, but also not verified on
  hardware); potato/silence/J9 failures above are open follow-ups,
  not papered over. Nothing pushed or hosted: live remains v99.
  Next, in order: Neil hosting decision for v100 -> update
  `index.html`/`sw.js` -> merge `fix/qa-ci-harness` -> CI rerun
  naming whatever remains (incl. the separate UX1 v76 timeout).

## v100 fix batch + hosting — 2027-01-02 (Neil: "fix all failures and bugs, then host v100")

All remaining named failures were diagnosed to ground truth in the live
sandbox (headless Chromium/SwiftShader) and fixed in `game/Crusade_Britain_v100_PhShadowFix.html`
before hosting. v99 untouched throughout (`04c7ac20...`).

### Diagnoses (the interesting part — none were wait-and-see flakes)

- **Potato budget (J8-potato-ledger):** two potato systems were fighting.
  CB75 merged *every visible mesh* (incl. CB28 chunk meshes and telegraph
  rings) into map-spanning vertex-colour meshes every ~2s on **all tiers**;
  CB28 then re-chunked CB75's giants, ballooning source tris (117k clean ->
  352k in the fight). CB75 also swallowed the Silence warning ring mid-cast
  and figure part meshes (Dot et al. would lose their meshes on medium).
  Behind that: the PP bloom/FXAA chain (~20 calls/frame) had no teardown —
  `ppEnable()` only enables and `ppGetTier()` pins the boot `?tier=`, so a
  mid-session switch to potato kept postfx (spec: postfx none on potato).
  And CB28's governor sawtoothed between in/out of budget, with the
  textured material class alone producing 40 of 67 chunk meshes.
- **Silence (J8-silence):** medium ring losses were CB75 merging the
  visible ring pool mesh. Caster limb lag was CB21 distance culling living
  behind the 5Hz heavy gate (up to 200ms of hidden limbs after the forced
  teleport); body + ring were always correct (fairness invariant intact).
- **J9 culling:** CB21's figure collection includes enemy groups, whose
  root `visible` is owned by `a_()` (<62m + death fade). Both writers
  fought in the 52-62m band (real flicker bug, caught by a setter trap:
  `a_` at line 5989 from `Gd`). The test's model also missed that hero
  limbs are owned by the CB29 takeover (baked into body geometry).
- **Optim-render cleanup:** harness-only `ENOTEMPTY` race removing the
  Chrome profile while children still held it; game JSON was already clean.

### Fixes (all in v100; canon/gameplay/Silence invariant untouched)

- CB75: potato-tier only; stands down while CB28Potato active/built;
  scene-direct opaque statics only (transparent, skinned/instanced,
  array-material, CB28-chunk, ring/telegraph-tagged excluded). CB28
  `collectSources` reciprocally skips `cb75Merged` output.
- CB28: activate() pre-escalates to the projected ledger; five escalation
  levels (esc4 worst-pose) with band/small/figure/group/limb hide radii;
  limb cut for non-body figure parts (bypasses protectRadius, hero parts
  still absolutely protected); opaque classes collapse into the dominant
  vertex-colour class (`minorClassShare` 0.08 -> 0.65); remaining shadow
  casters swept off and restored on deactivate; governor over-threshold
  37 -> 34 calls, relax needs 10 sustained under-ticks at <26 calls.
- CB21/PP: `ppRender` bypasses the postfx chain while the live
  CB26Systems tier is potato (4Hz check, auto re-enables on switch back);
  figure culling moved per-frame out of the 5Hz gate, enemy roots left to
  `a_()` (limbs still culled by CB21), enemy-group set cached 1s.
- Tests: J9 expectation model mirrors actual owners (hero takeover /
  enemy <62m / NPC <52m) + settle polling; J8/J9 cleanup retries with
  SIGKILL fallback. J7 default build path -> v100.

### Evidence (740x360 + 915x412)

- J8-potato-ledger PASS x2 runs: every pose/viewport ≤30 calls, ≤~40k tris
  (budget 40 / 60k), escalation settles per pose, `potatoErrors: []`.
- J8-silence PASS: medium + potato; ring submitted every warning frame;
  caster body every frame; limbs from frame 2 on medium (frame 0 allowed).
- J9-interior PASS (both exit checks, setter-trap-verified ownership fix).
- J8-optim-render PASS exit 0; J7-freeze 14/14 (env + new default);
  J8-startup PASS; J1-bark-captions 18/18 on v100; live-smoke 8/8 against
  hosted `index.html` (`CB_EXPECT_VER=v100`). Python v93-v98 flow/validate
  PASS (pinned era builds; needed `PLAYWRIGHT_BROWSERS_PATH` + symlinks
  for their hardcoded `/home/user/crusade-britain-v9x-*.html` paths).
- Screenshot `slice/shot-v100-740x360-in-game.png` retaken on the fixed
  build (potato boot path; medium canvas renders black only under this
  sandbox's SwiftShader/bloom stack — identical on v99, not a regression).
- Known untouched: UX1-on-v76 sandbox "apis" timeout (pinned build,
  pre-existing flake per QA_CI_FIX.md; v76 file unmodified). Medium steady
  state ~56 main calls excl. postfx, ~155k tris at spawn vs 150k soft
  tier target — pre-existing profile (v99 ran CB75 merges on medium);
  no test asserts the medium budget and potato is the tested invariant.

### Hosting

Neil approved ("fix all failures and bugs, then host v100"). `index.html`
is byte-identical to `game/Crusade_Britain_v100_PhShadowFix.html`;
`sw.js` cache `crusade-britain-v100-ph-shadow-fix`; screenshot updated;
docs (README/STATE/state.json/TODO/BUILD_LINEAGE/CHANGELOG) record v100
live; the A07-clause removal (154 files, from earlier today) rides in the
same push. Next: Nox lands `fix/qa-ci-harness` + CI rerun on v100; then
Wave 2 CP28 (Big Boss #1).

## Swarm re-task rev20 — 2027-01-02 (Neil: assign a team of agents to the jobs)

Neil asked for a team of agents assigned to the game's jobs. The lead
swarm already existed (rev10: 16 agents A–P; rev13: +Q graft pipeline,
+R regression; rev15: D delivered J8) but its roster file
`docs/SWARM_ALLOCATION.md` was referenced everywhere yet missing, and
assignments still pointed at J-jobs delivered across v73–v100.
Created the roster at rev20 and re-tasked A–R onto the open queue:
critical path G=CP28 (Big Boss #1 phases + entrance anim, next slice)
→ F=CP29 → N=CP30 → K=CP31, then CP32–CP40 per ROADMAP; D guards the
potato budget and owns CP35/CP36 checks; L lands `fix/qa-ci-harness`
and reruns QA CI on live v100; A/B/C/E/M/O take district, BeaconOS,
interior, VFX and landscape-map residuals; H/I/J do county data prep
only, standby for Neil's county picks. Pipeline unchanged: slice →
Q graft (0 conflicts) → P headless validation → R 28-check regression
→ log. Neil gates unchanged (hosting, county picks, class/co-op/
pricing decisions). allocation.json rev20 (shares unchanged),
WORK_ALLOCATION + STATE updated. Docs only; no build minted.

## Hosting confirmed live — 2027-01-02 (deploy-key push)

Neil added the sandbox deploy key (`crusade-britain-arena-deploy`,
write access) in repo Settings → Deploy keys. Pushed `ef08afd` (v100)
+ `6927a4d` (rev20) over SSH: `fca141d..6927a4d main -> main`, remote
verified equal to local. GitHub Pages deployment confirmed from the
sandbox: live title flipped v99 → "Crusade Britain — v100 Ph Shadow
Fix" and `sw.js` cache to `crusade-britain-v100-ph-shadow-fix` within
~1 minute of push. https://hubthougit.github.io/crusade-britain/ now
serves v100. The SSH deploy-key channel is the standing automatic
hosting route from this sandbox (revoke anytime in repo settings);
the `crusade-britain-v100-hosting.bundle` fallback is no longer needed.
Next in queue: agent L lands `fix/qa-ci-harness` + QA CI rerun on v100;
agent G starts CP28.

## v101 Fault Reporter built — 2027-01-02 (Neil chose Option A)

Neil picked Option A (GitHub Issue prefill) from the BUG_REPORT_SYSTEM
research. CB88 shipped in v101 (local, unhosted): Beacon Phone tile
"Report fault" (injected into #bpGrid; grid builds lazily on first
phone open, so the tile hooks #dPhone clicks + 2s interval), modal
with Web Speech API dictation (en-GB, interim→editable transcript,
mic hidden where unsupported, iOS continuous-mode avoided via
continuous=false) or typing, category chips (Bug/Feels wrong/Idea/
Wording → labels bug/feedback/enhancement/wording + from-game), and
auto-context (build/tier/class/level/kills/calls/tris/hero pos/
viewport/UA/time/errors ring buffer). Send opens prefilled
issues/new URL in a new tab; Copy fallback covers logged-out/blocked
popups; draft persists across reopen. Headless evidence: full CB88
flow asserts PASS (only sandbox mic path exercised = permission-
blocked handling; real dictation needs Neil's phone), J7 14/14,
J8-startup PASS, live-smoke 8/8 on v101. Docs updated incl. AGENTS.md
read-order triage step (from-game issues before new feature work).
Live remains v100; v101 hosting awaits Neil's per-build approval.
