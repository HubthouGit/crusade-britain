# Crusade Britain — orientation brief

Read-only survey of [HubthouGit/crusade-britain](https://github.com/HubthouGit/crusade-britain), branch `main`, commit `0124f7c` (30 December 2026). Local clone: `/workspace/cb-repo`. Paths are relative to the repo root; docs usually cite other docs by bare filename, and those files live in `docs/`. Wrapped lines in quotes are joined into single lines.

## 1. Repo layout

- **Root:** `README.md` (overview; duplicated as `docs/README.md`), `CHATGPT_START_HERE.txt` and `GROK_START_HERE.txt` (role handoffs; also duplicated in `docs/`), `AUDIT.md` (what the public package excluded), `MANIFEST.sha256`, and PWA files (`manifest.json`, `sw.js`, icons).
- **Start here:** `docs/AGENTS.md` → `STATE.md` + `state.json` → `RULES.md` → `CANON.md` → `ARCHITECTURE.md` → `BUILD_LINEAGE.md` → `TODO.md` → `WORK_ALLOCATION.md` + `allocation.json` → `LICENCES.md` → `CHANGELOG.md` → `SESSION_LOG.md`.
- **Canon:** `docs/CANON.md` lists `STORY.md`, `STORY_COMPLETE.md`, `WORLD_DEEP_DIVE.md`, `OPENING_SCENE.md`, `ACT1_QUESTS.md` and `GAME_DESIGN.md` as canon files. Note that `STORY_COMPLETE.md` still calls itself a draft, and `WORLD_DEEP_DIVE.md` and `OPENING_SCENE.md` were written for Neil's approval (`docs/STORY.md`). Approved direction, not canon text: `STORYLINE_BREAKDOWN.md`, `ARTEFACT_REVEAL_CHAIN.md`, `LOCAL_VOICE_LANDMARKS.md`, `RESISTANCE_IDENTITY.md`, `RESISTANCE_PROGRESSION.md`, `COUNTY_STRATEGY.md`.
- **Decisions:** `docs/NEIL_DECISIONS_2026-12-30.md`, `docs/NEIL_APPROVALS_N1-N6.md`.
- **Most useful for research:** `docs/PLACE_AUTHENTICITY.md`, `docs/LOCAL_VOICE_LANDMARKS.md`, `docs/ENDEARMENT_DIALOGUE.md`, `docs/BEACH_MATERIALS.md`, `docs/UK_HISTORY_LANDMARKS.md`, `docs/STREET_LAYOUT.md`, `docs/COUNTY_*.md`, `docs/L1_MAP_BEACH_CAST.md`, `docs/LICENCES.md`.
- **Conflicts:** `docs/AGENTS.md`: "If two docs disagree: **Neil's latest instruction > STATE.md > RULES/CANON > topic docs > PROJECT.md**". Many documents are stale: `docs/BUILD_LINEAGE.md` stops at v26, and the root `GROK_START_HERE.txt` is marked superseded.
- The appendix lists every file in `docs/` with its title.

### Builds

| File | Version | Notes |
|---|---|---|
| `index.html` | v59 ShortlistComplete | Live hosted build. |
| `game/Crusade_Britain_v63_GrokAllocation.html` | v63 | Allocation note. |
| `game/Crusade_Britain_v64_ChatGPTAllocation.html` | v64 | Allocation note. |
| `game/Crusade_Britain_v65_BeaconWireQA.html` | v65 | Beacon Wire QA fixes. |
| `game/Crusade_Britain_v66_EnemyVoice.html` | **v66, latest** | Enemy voice pack: 42 barks across 7 factions and 4 boss intros. Not hosted. |

**v66 exists; nothing later than v66 was found.** `docs/STATE.md` names v66 as the latest local build and v59 as live. `docs/state.json` is stale and still says v64. The static HTML title of the v66 file still reads v65; its script changes the title to v66 at runtime. Other versions appear only in docs and overlay files (`docs/v47-…`, `v51-…`, `v65-…`, `v66-…overlay.txt`). Hosting a new build needs Neil's approval and his Samsung A07 verdict. The only other branch, `musical-carnival`, belongs to PR #1 and adds no game build. I found no repo rule phrased as "work from build v66 or later".

`MANIFEST.sha256` does not match 10 current files: `README.md`, and in `docs/` `README.md`, `AGENTS.md`, `CHANGELOG.md`, `SESSION_LOG.md`, `STATE.md`, `TODO.md`, `WORK_ALLOCATION.md`, `allocation.json` and `state.json`. The manifest contains no entries for the HTML build files.

## 2. Canon locks

`docs/CANON.md`:

> **The storyline is never scrapped in a rebuild.** Neil's formula: scrap graphics/gameplay, keep the storyline. Neil edits story files himself; **his edited files beat any AI draft, including this summary.** Canon changes need Neil's explicit approval. Proposals must be labelled "proposal, canon locked" and must not edit canon files.

Locked core, `docs/CANON.md`:

> - Tone (Neil's words): "Gritty Dark, satirical teeth, cinematic, sharp jokes, some seriousness." Satire aims at power/procedure; locals are heroes; accent is never the joke; serious beats are plain.
> - The scourge is **The Mandate**. Final villain: **the Prime Mandator** in ruined London — an ordinary official who chose quiet over consent, ordered the Beacons out, signed the landing agreement, harvested Flames. Old Ken taught him as a boy. Approved fate: filed away alive, his order stamped VOID, faces the people. Not killed in a cutscene power fantasy.
> - Hero: ordinary St Leonards local, run-down seafront house (Hastings / St Leonards), takes up the **Beacon Flame**. Nobody anointed them; they volunteered. Start is locked to St Leonards (town/county pick is NG+).
> - Enemies: Woke Zombies (enemy NPCs fighting for the Mandator), government officials, mayors, foreign invaders (Vostani; one War-Captain defects, not forgiven). The Compliant queue politely and are walked out, never targeted.
> - Helpers named after UK places: Mags Rye, Dot Dover, Sal Whitby, Priya York, Old Ken Kenilworth, Jess Carlisle, Tomos Swansea, Finn Oban, Ruth Kendal (files win where Neil renamed). Rescue order approved: Dot → Sal → Priya → Ken; Finn early Act II.
> - Arc: Prologue *The Last Light* → Act I South Coast / Mayor of Hastings / Pevensey (Rye = Act I late set-piece) → Act II Shires/Midlands, a mayor who chose the Mandate (wins facts ~70%, loses on consent; answer is playable) → Act III Wales/North/Scotland, oldest Beacon → Act IV London, survivors carry Flames to the Great Beacon → ending home, two cups with Dot, lamp in the window final shot.
> - Gameplay loop = story loop: volunteer → rescue → free place → colour returns there only → helper settles/unlocks system → next grey area.
> - Quest plumbing order: **Dot's Bell → Form 27B → The Queue.**
> - Artefacts are evidence, not stat sticks: each reveals one layer of who is pulling the strings (redacted authoriser → London-stamped chain → harvest tags → landing agreement → … → original order stamped VOID). Earned by hand, never auto-granted on zone entry.
> - Taunts tiered by faction, off in serious beats. Choices never make the hero cruel to a helper. Defectors join by taking a turn on the rota.

Later Neil decisions, `docs/CANON.md`:

> - Counties **Hampshire and Dorset** (one slot) and **Cornwall** approved; remove "(proposed)". County identity briefs themselves still need sign-off (`COUNTY_HAMPSHIRE_DORSET.md`, `COUNTY_CORNWALL.md`).
> - **Dot is alive for the final two cups**; only her early promenade spot is in question.
> - **Stolen Flames empower the Prime Mandator because they are hoarded consent**; carried by choice, they leave him.

Further approvals, `docs/NEIL_APPROVALS_N1-N6.md`:

> 2. **Cast proposals: approved** as listed in N1 `C4/docs/CAST_SIGNOFF.md`: Bet Deal; port manifest; Bexhill rota stand-in; Tomos Swansea covering Gwynedd; Finn Oban covering Edinburgh; Cornwall and Hampshire/Dorset stand-ins; Oldest Beacon in Edinburgh.
> 3. **Identity briefs: approved:** Act I districts (C4) and the seven new counties (C5).

The pending identity-brief labels in `CANON.md` and the Cornwall and Hampshire/Dorset briefs were not updated after this approval. Kent is a full county after Act I (`docs/KENT_REVIEW.md`, resolution).

Still provisional, `docs/CANON.md`:

> - Zone 1 Dot on the promenade is plumbing adaptation; canon rescue is Hastings Old Town (see V25_HASTINGS_OLD_TOWN.md). Zone 1 Dot retirement is an open Neil decision (TODO.md).
> - "Strongholds" is the recommended in-world name for dungeon instances; boss name "Vault Registrar" (v26) is provisional.
> - Beacon Rota / Lampkeepers / lit-window glyph: Neil approved the resistance direction; exact names await his confirmation.

World locks, `docs/RULES.md`:

> - **Grey → colour per freed area only.** Next area stays grey until freed.
> - **Place authenticity**: recognisably that place or don't ship it. Real geography (OSM facts, attributed; never copy Google imagery/tiles), landmark silhouettes, local materials/roofline/voice. Screenshot gate: hide HUD — can someone who knows the place name it?
> - **True scale**: 1 unit = 1 m; average UK heights (man 1.758 m, woman 1.621 m); only distances between places compress, never object sizes.

## 3. Silence invariant and £0 rule

**Silence invariant.** This is a combat-fairness rule, not a rule about being quiet. `docs/RULES.md`, section "Silence fairness (invariant, tested every build)":

> Enemy Silence, in every zone, Stronghold, boss, tier and party size:
>
> - **0 HP loss. No movement slow.**
> - Main weapon, main ability (skill 1), movement and potion **always work**.
> - Only skills 2–3 lock, for **2.0 s**. No stacking/refresh; 3 s grace after.
> - **0.9 s ground telegraph ring** (radius 2.0); walk out to dodge. Ring is honest, guaranteed on-screen, traction floor so wet/shingle physics can never make escape unfair.
> - Potion cleanses. Caster rooted while casting; 8 s cooldown.
> - No quest/puzzle/boss may require skills 2–3. Zero silence casters indoors or anywhere telegraph space can't be guaranteed (twittens, small rooms).
> - Same family: slams/hecklers telegraphed and dodgeable; no hitscan through walls; LOS + range required; no MP/cooldown consumed on whiff.

It applies regardless of scaling (`docs/RULES.md`): "Scaling (county tier, London proximity, co-op, hardware tier) may change HP/damage bands, composition, adds, loot, Mandate Attention — **never** silence rules, telegraph honesty, quest/helper availability, puzzle solvability or solo-clearability." v66 also protects the audio cue: "Silence cue host-owned, never masked/ducked/altered by voice." (`docs/v66-enemy-voice-overlay.txt`).

**£0 rule.** `docs/RULES.md`:

> - **£0 only**: free software, free/CC0/CC BY assets with licences checked, no paid tools/services/hosting/asset packs/store fees. Flag cost; stop.

`docs/AGENTS.md` adds: "**Licence before download.** Public repo + single HTML = every asset is extractable. Only CC0 / CC BY (credited) / MIT / ISC / OFL ship. Log every third-party item in `LICENCES.md` before it enters a build." Also from `docs/RULES.md`: "**Nothing hosted, published, posted or shared publicly without Neil's explicit approval for that build/action.**"

## 4. Game setting

- **Premise:** The Mandate drains colour from Britain. An ordinary volunteer from St Leonards inherits Mags Rye's Beacon-fire and restores colour place by place (`docs/CANON.md`, `docs/STORY.md`).
- **Regions and places:** Prologue and Act I: St Leonards, Hastings, Bexhill, Pevensey, Rye, Dungeness, Battle Abbey, South Downs and Seven Sisters. Then Kent (Canterbury, Dover, Dungeness), Act II Shires/Midlands, and Act III Wales, the North and Scotland, ending in ruined London. District data also covers Shires/Midlands (Foxton Locks, Market Harborough, Stoke), Yorkshire (Haworth, Hebden Bridge, Whitby), Cumbria (Grasmere, Honister Pass, Keswick), Gwynedd (Beddgelert, Blaenau Ffestiniog, Llanberis Pass), Edinburgh, Cornwall, and Hampshire/Dorset (`docs/STORY.md`, `docs/L1_MAP_BEACH_CAST.md`). Players choose county order after the fixed St Leonards start (`docs/state.json`).
- **Characters:** The unnamed hero; Mags Rye, the last Beacon-keeper; Dot Dover (fisher), Sal Whitby (builder), Priya York (carer), Old Ken Kenilworth (teacher), Jess Carlisle (rail engineer), Tomos Swansea (farmer), Finn Oban (bard), Ruth Kendal (hunter); the Prime Mandator; mayors; and the fictional Vostani invaders. Bet Deal is an approved Kent character (`docs/STORY_COMPLETE.md`, `docs/CANON.md`, `docs/NEIL_APPROVALS_N1-N6.md`).
- **Voice and dialect:** Write local word choice in standard spelling, one or two local words per line, never phonetic spellings; accent is never the joke. Officials speak impersonally and have no local origin. Serious beats switch dialect colour and taunts off (`docs/LOCAL_VOICE_LANDMARKS.md`). Endearments depend on origin and trust: Sussex *love*/*mate*, East Midlands *duck*, Yorkshire *love*/*flower*, Scotland *hen*, Wales *bach*/*cariad*, West Country *my lover* (`docs/ENDEARMENT_DIALOGUE.md`). v66 adds enemy barks that use endearments sarcastically.
- **Landmarks:** Hastings Pier, Bottle Alley, Warrior Square, the Stade net shops, West Hill and Hastings Castle; Rye's Mermaid Street; Pevensey Castle; Dungeness lighthouses; Dover Castle and white cliffs; Canterbury Cathedral and Westgate; Kenilworth Castle; York walls and Minster; Whitby Abbey; Edinburgh Castle and Arthur's Seat; McCaig's Tower; the Thames (`docs/LOCAL_VOICE_LANDMARKS.md`, `docs/KENT_REVIEW.md`, `docs/UK_HISTORY_LANDMARKS.md`).
- **Beaches:** Eight surface types: `SHINGLE_FLINT`, `PEBBLE_COBBLE`, `MIXED_TIDAL`, `SAND_FINE`, `SAND_DUNE`, `SAND_ROCK`, `MUD_SALT`, `ROCK_PLATFORM`. St Leonards is `MIXED_TIDAL`: mostly flint shingle, with shallow sand and rock exposed at low tide. Hastings Stade, Bexhill, Pevensey, Dover and Dungeness are shingle; Camber, Thanet, Whitby and Swansea are sand; Chesil is graded pebbles (`docs/BEACH_MATERIALS.md`).
- **OSM:** Neil approved OpenStreetMap-derived data with the credit "© OpenStreetMap contributors" under ODbL (`docs/NEIL_APPROVALS_N1-N6.md`). v66 displays that credit next to the St Leonards location label. `docs/LICENCES.md` records Canterbury street lengths taken through an OSM-derived secondary source and asks to record ODbL attribution, share-alike and change-indication obligations.
- **History:** Every freed place gives back a true, sourced local story through a neighbour and the Beacon Phone. History is optional and never gates progress. The Act I spine is 1066: Pevensey landing, Stamford Bridge, Battle of Hastings and Battle Abbey. Later history covers castles, cathedrals, city walls and dockyards (`docs/UK_HISTORY_LANDMARKS.md`).

## 5. Open issues

**No open GitHub issues found.** The GitHub connector returned zero issues, for both open and all states, on 30 December 2026. The public [issues page](https://github.com/HubthouGit/crusade-britain/issues) also showed no results.

One pull request is open: [#1 Add C4/C5 county pack runtime and data](https://github.com/HubthouGit/crusade-britain/pull/1), opened 30 December 2026 at 14:07 GMT, not merged. It adds East Sussex Act I and Shires/Midlands county specs and JSON, a standalone runtime proof and validators. It is a design/runtime proof only, pending integration and Neil's decisions. Its new `docs/COUNTY_EAST_SUSSEX_ACT1.md` describes "Rye as a late set-piece and a canon home for Dot's final two-cups ending"; `docs/CANON.md` says the hero "goes home" and ends with "two cups with Dot", in St Leonards, without naming Rye for that scene. Flag this rather than treat it as canon.

## 6. Research gaps, ranked

1. **St Leonards and Hastings street facts.** `docs/STREET_LAYOUT.md` is a proposal based on "general knowledge + public sources" without naming them. Collect OSM street order, junctions, bearings and landmark positions, including Mercatoria and Bottle Alley, because this is the locked starting area and a full Hastings district swap is still pending (`docs/TODO.md`).
2. **OSM geometry for all districts.** `docs/L1_MAP_BEACH_CAST.md` (v48) recorded 28 district layouts, none verified. Start with Act I and Kent: Canterbury's four street lengths came from a secondary source, and its junction geometry and widths are unverified. The earlier Kent review left street widths unmeasured; its later fixes still used modelled placements for the Silence casters (`docs/KENT_REVIEW.md`).
3. **Helper endearments and local voice.** The current queued job is G3 Helper Voice Data Pack (`docs/CHATGPT_NEXT_WORK.md`). `docs/ENDEARMENT_DIALOGUE.md` says many sources were read through search summaries and to "Re-verify per county at build time". Resolve differences between docs: `LOCAL_VOICE_LANDMARKS.md` calls *hen* a Glasgow term and says Edinburgh is plainer, while `ENDEARMENT_DIALOGUE.md` lists *hen* under Edinburgh; *pet* is assigned to the Ruth/Kendal route in one and restricted to North East NPCs in the other. Also check the Cornish *Dreckly* usage flagged in `docs/QA_BEACON_WIRE_COUNTY_NOTICES.md`.
4. **Beacon Wire geography and landmarks.** The same QA doc flags unverified helper placements (for example Sal at Poole, Ruth at St Ives, Mags in Kent), Kenilworth canal references, and a Kent granary Stronghold. These flags remained for Neil when v66 was saved.
5. **Unsourced beaches.** `docs/L1_MAP_BEACH_CAST.md` marks Mevagissey and St Agnes (`SAND_ROCK`) and Portsmouth Hard (`PEBBLE_COBBLE`) as proposal-unverified; v66 still contains `proposal-unverified` labels. Cornwall and Hampshire/Dorset briefs also lack layouts and street data (`docs/COUNTY_CORNWALL.md`, `docs/COUNTY_HAMPSHIRE_DORSET.md`).
6. **Rye street lengths.** Lengths from streetlist.co.uk are on hold; replace them with OSM data (`docs/LICENCES.md`, `docs/L1_MAP_BEACH_CAST.md`).
7. **History sources.** `docs/UK_HISTORY_LANDMARKS.md` says castle and cathedral dates not sourced there (Dover 1216, Becket 1170, Edwardian Wales, etc.) must be source-checked before each county ships. Each county needs one sourced true story with a named teller. The 1066 trail itself already lists sources, some of them secondary.
8. **Later counties' landmarks.** Gwynedd, Cumbria, Cornwall, Hampshire/Dorset and the Shires have less landmark detail in `docs/LOCAL_VOICE_LANDMARKS.md` than the home coast. Build landmark and material sheets for each before those counties are built.

## Appendix — docs index

- `docs/ACT1_QUESTS.md` — Act I Quest Outline: The South Coast & Downs
- `docs/ADDONS_AUDIT.md` — Add-ons / installed tools audit — 2026-12-30
- `docs/AGENTS.md` — AGENTS.md — Crusade Britain (read this first, any AI)
- `docs/AI_HANDOFF.md` — AI_HANDOFF.md — how AIs talk to each other through this repo
- `docs/AI_IN_GAME_RESEARCH.md` — AI In-Game Research — Crusade Britain
- `docs/allocation.json` — Machine-readable work allocation between AIs
- `docs/ALLOCATION_RETURN_GEMINI_2026-12-30.md` — Gemini's returned work-allocation adjustment
- `docs/ALLOCATION_RETURN_TEMPLATE.md` — ALLOCATION_RETURN_<YOUR-AI-NAME>_<YYYY-MM-DD>.md — copy, fill, save, send back via Neil
- `docs/ARCHITECTURE.md` — ARCHITECTURE.md — how the game is put together (as-built + locked design)
- `docs/ARTEFACT_REVEAL_CHAIN.md` — Artefact Reveal Chain: Who Is Pulling the Strings?
- `docs/ASSET_INTEGRATION.md` — Asset Integration: Do Different AIs / Assets / Code Conflict?
- `docs/ASSET_PIPELINE.md` — Free Asset Pipeline
- `docs/ASSET_SPEED_VERDICT.md` — Asset Speed Verdict: Download vs Build From Scratch
- `docs/AUDIO_DESIGN.md` — Audio Design (£0 procedural Web Audio)
- `docs/AUDIT_RULES_AND_HANDOFF_DRIFT.md` — AUDIT_RULES_AND_HANDOFF_DRIFT.md — Gemini audit, merged by Nox
- `docs/BEACH_ACCESS_QUESTS.md` — Accessible Beaches & Beach Quests
- `docs/BEACH_MATERIALS.md` — Beach Materials: Shingle, Pebbles & Pure Sand
- `docs/BEACON_OS.md` — BeaconOS: The In-Game Phone Operating System
- `docs/BEACON_WIRE_SOCIAL.md` — Beacon Wire: the in-game social feed
- `docs/BUILD_LINEAGE.md` — BUILD_LINEAGE.md — which version is which (don't build on a dead line)
- `docs/BUILD_TIME_RANKING.md` — BUILD_TIME_RANKING.md — longest and shortest jobs left
- `docs/CAMERA_HUD_PHONE.md` — Camera, HUD Declutter & In-Game Phone
- `docs/CANON.md` — CANON.md — locked storyline (summary; files below are canon)
- `docs/CHANGELOG.md` — CHANGELOG.md — Crusade Britain
- `docs/CHARACTER_MODELS.md` — CHARACTER MODELS: rounded, not blocky
- `docs/CHATGPT_G1_REVIEW.md` — ChatGPT G1 review — merged by Nox 2026-12-30
- `docs/CHATGPT_G2_HANDOVER.md` — G2 Enemy Voice Data Pack
- `docs/CHATGPT_G2_REVIEW.md` — ChatGPT G2 Enemy Voice — Nox review (2026-12-30)
- `docs/CHATGPT_NEXT_WORK.md` — ChatGPT next work (Neil 2026-12-30, allocation rev 5, ChatGPT 30%)
- `docs/CHATGPT_START_HERE.txt` — ChatGPT start handoff
- `docs/CLASS_DESIGN.md` — Modern Class Design
- `docs/CLASS_WEAPONS_ARMOUR.md` — Class Weapons & Modern Armour
- `docs/CLAUDE_C1_C9_REVIEW.md` — Review for Claude — C1–C9 (Nox, head developer, 2026-12-30)
- `docs/CLAUDE_C3_C9_REVISION_REVIEW.md` — Claude C3–C9 revisions — Nox review and merge record
- `docs/CLAUDE_LARGE_JOB.md` — Claude — LARGE JOB (approval first, then smash through)
- `docs/CLAUDE_N1_N6_REVIEW.md` — Claude N1–N6 review — Nox, 2026-12-30
- `docs/CLAUDE_NEXT_JOB.md` — Claude — next job (Nox, 2026-12-30, after C3–C9 review)
- `docs/CLAUDE_WORKLOAD_C3_C9.md` — Claude workload — C3–C9 revisions (Nox, 2026-12-30)
- `docs/COUNTY_CORNWALL.md` — COUNTY: Cornwall
- `docs/COUNTY_HAMPSHIRE_DORSET.md` — COUNTY: Hampshire and Dorset
- `docs/COUNTY_KENT.md` — COUNTY_KENT.md: Kent county pack
- `docs/COUNTY_STRATEGY.md` — County Strategy: Player-Chosen Route, Rising Difficulty, London Endgame
- `docs/COUNTY_ZONES.md` — County Zones (WoW-style zone structure)
- `docs/CROSS_DEVICE_SCALING.md` — Cross-Device Scaling
- `docs/DAY_NIGHT.md` — Real Day & Night (Neil directive, 2026-12-30)
- `docs/DIALOGUE_GRAFT.md` — Dialogue Graft Instructions (lane D prep, 2026-12-30)
- `docs/DUNGEON_INSTANCES.md` — Open World + Dungeon Instances (WoW-style runs)
- `docs/ENDEARMENT_DIALOGUE.md` — English Terms of Endearment & Cutscene Dialogue
- `docs/ENDGAME_LONDON.md` — ENDGAME_LONDON.md: C1, London finale contracts (worked backwards)
- `docs/enemy_voice_pack.json` — Enemy voice data pack used by v66
- `docs/FINISHED_GAME_GAPS.md` — Finished-Game Gap Analysis
- `docs/GAME_DESIGN.md` — Game Design Doc: Systems, Skills, Building
- `docs/GEMINI_CONTRACT_QA_REVIEW.md` — GEMINI_CONTRACT_QA_REVIEW.md — Gemini Contract & QA Pack, reviewed by Nox
- `docs/GEMINI_NEXT_CLAIM_G1.md` — GEMINI_NEXT_CLAIM_G1.md — Gemini's next pack (assigned by Nox, 2026-12-30)
- `docs/GEMINI_NEXT_WORK.txt` — CRUSADE BRITAIN - GEMINI NEXT WORK (START HERE)
- `docs/GEMINI_NEXT_WORK_G2.md` — GEMINI_NEXT_WORK_G2.md — Gemini's next work (assigned by Nox, 2026-12-30)
- `docs/GEMINI_START_HERE.txt` — GEMINI — START HERE (updated 2026-12-30, allocation revision 2)
- `docs/GEMINI_UPDATED_WORK.txt` — CRUSADE BRITAIN - GEMINI UPDATED WORK PACKAGE 2026-12-30
- `docs/GRAPHICS_BIBLE.md` — GRAPHICS BIBLE (unified final)
- `docs/GRAPHICS_SWARM_CHARACTERS.md` — Graphics Swarm 2: Characters & Animation
- `docs/GRAPHICS_SWARM_ENVIRONMENT.md` — Graphics Swarm 4: Environment, Props & Place Identity
- `docs/GRAPHICS_SWARM_LIGHTING.md` — Graphics Swarm 3: Lighting / Grade / Post
- `docs/GRAPHICS_SWARM_TEXTURES.md` — Graphics Swarm 1: CC0 PBR Texture Atlas Plan
- `docs/GRAPHICS_SWARM_UI.md` — Graphics Swarm 6: UI / HUD / Menu Art Direction
- `docs/GRAPHICS_SWARM_VFX.md` — Graphics Swarm VFX / Particles / Animation Juice
- `docs/GRAPHICS_VERDICT.md` — Graphics Verdict: Character Style + Real Streets, High-End
- `docs/GROK_NEXT_WORK.md` — Grok next work (Neil 2026-12-30, allocation rev 3, Grok 15%)
- `docs/GROK_START_HERE.txt` — Grok start handoff, marked superseded
- `docs/HUD_ASSETS_REVIEW.md` — Free HUD Packs & Assets Review
- `docs/HUMAN_PHYSICS.md` — Human Physics
- `docs/INTERIOR_INSTANCE_GRAFT.md` — Lane C graft note: Interior Instances / Pub / Stronghold
- `docs/INTERIOR_INSTANCES_RESEARCH.md` — Interior Instances Research
- `docs/INTERIORS.md` — Interiors: houses, shops, churches, safehouses
- `docs/KENT_REVIEW.md` — KENT_REVIEW.md — head-developer review of Claude's Kent pack
- `docs/L1_MAP_BEACH_CAST.md` — L1 — Map / beach / cast truth (Lane A, for v48)
- `docs/L2_STRONGHOLD_GEOMETRY_VOICE.md` — L2 — Stronghold geometry + voice (v49 data pack)
- `docs/L3_SAVES_PROGRESSION.md` — L3 — Saves + progression (Lane C, v50 data proof)
- `docs/L4_AUDIT_V22.md` — L4 — Audit v2.2 (draft for coordinator final v55)
- `docs/L5_BEACON_WIRE_NOTICES.md` — L5 — Beacon Wire county notices (v51 data pack, Lane D)
- `docs/L6_DISTRICT_LIFE.md` — L6 — District life data (v52 data pack)
- `docs/L7_ONBOARDING_ACCESSIBILITY.md` — L7 — Onboarding / accessibility / balance (Lane C, v53 data proof)
- `docs/L8_ENDGAME_COOP.md` — L8 — Endgame / co-op contracts (v54, Lane E)
- `docs/LANE_A_DISTRICT_TEMPLATE.md` — Lane A: district template / Hastings full-pocket swap
- `docs/LICENCES.md` — LICENCES.md — what may ship, what is poison, credits owed
- `docs/LOCAL_VOICE_LANDMARKS.md` — Local Voice & Landmarks
- `docs/MAP_PHONE.md` — Beacon Phone Map (Landscape Full Map)
- `docs/MOCAP_ALTERNATIVES.md` — MOCAP / ANIMATION ALTERNATIVES TO ADOBE MIXAMO
- `docs/MODELLING_CHARACTERS.md` — MODELLING: CHARACTERS
- `docs/MODELLING_ENEMIES_NPCS.md` — MODELLING: ENEMIES & NPCs
- `docs/MODELLING_ENVIRONMENT.md` — MODELLING ENVIRONMENT: terrain, beach & streets, rounded not blocky
- `docs/MODELLING_HOUSES.md` — Modelling: Houses & Architecture
- `docs/MODELLING_PROPS.md` — MODELLING: Props & Vehicles
- `docs/MODELLING_STREETS.md` — MODELLING STREETS: width, pavements, kerbs & crossings
- `docs/MODELLING_SWARM.md` — MODELLING SWARM — Unified Pipeline (Crusade Britain)
- `docs/MODELLING_WEAPONS.md` — Modelling: Weapons, Gadgets & Artefacts
- `docs/MODERN_BEACONS.md` — Modern Beacons — Options for Neil
- `docs/MODERN_VEHICLES.md` — MODERN VEHICLES (2020s UK road fleet)
- `docs/NEIL_APPROVALS_N1-N6.md` — Neil's approvals, 2026-12-30 (for Nox)
- `docs/NEIL_DECISIONS_2026-12-30.md` — Neil's decisions, 2026-12-30 (for Nox)
- `docs/NPC_CUTSCENE.md` — NPC Cutscene Screen ("Talk Screen")
- `docs/OPEN_WORLD_ROUTE.md` — Open World Route Debate
- `docs/OPENING_SCENE.md` — Opening Scene Script: "The Last Light"
- `docs/PERF_CHECKLIST.md` — Engine Proof Performance Checklist
- `docs/PHONE_TEST_CHECKLIST.md` — PHONE_TEST_CHECKLIST.md — Neil's Samsung A07 test (Crusade Britain)
- `docs/PLACE_AUTHENTICITY.md` — Place Authenticity Rule (all agents)
- `docs/PROJECT.md` — Project Brief
- `docs/PROMPT_TEMPLATE.md` — PROMPT_TEMPLATE.md — handing Crusade Britain to another AI (and back)
- `docs/PUBS_REST_DRINK.md` — Old Pubs: Rest, Rested Buff, Drink
- `docs/PUZZLES.md` — PUZZLES.md
- `docs/QA_BEACON_WIRE_COUNTY_NOTICES.md` — QA — Beacon Wire county notices (G1)
- `docs/README.md` — README for Neil, Claude and every other AI
- `docs/REF_GAP_ANALYSIS.md` — Reference Gap Analysis — v21 vs Neil's Two Pictures
- `docs/RESISTANCE_IDENTITY.md` — Resistance Identity — British, Not Borrowed
- `docs/RESISTANCE_PROGRESSION.md` — Resistance Progression — Earning the Rota
- `docs/RULES.md` — RULES.md — hard rules for every AI and human on Crusade Britain
- `docs/SEAMLESS_DOORS.md` — Seamless Doors Standard (every enterable building)
- `docs/SESSION_LOG.md` — SESSION_LOG.md — append-only, every AI, every session
- `docs/SHORTLIST_AUDIT_LICENCE.md` — SHORTLIST_AUDIT_LICENCE.md — audit + licence ledger run (Lane A)
- `docs/state.json` — Machine-readable project state (contains some stale fields)
- `docs/STATE.md` — STATE.md — where Crusade Britain actually is
- `docs/STORY.md` — Storyline v2 (core locked)
- `docs/STORY_COMPLETE.md` — Complete Storyline (whole game, fully structured)
- `docs/STORYLINE_BREAKDOWN.md` — Storyline Breakdown
- `docs/STREET_LAYOUT.md` — St Leonards Street Layout Proposal
- `docs/STRONGHOLD_HASTINGS_TOWN_HALL.md` — STRONGHOLD: Hastings Town Hall: The Mayor's Filing
- `docs/TEAM_BRIEF.md` — Helper Team Brief
- `docs/TIME_ESTIMATE.md` — TIME_ESTIMATE.md — rough time to almost finished / finished
- `docs/TODO.md` — TODO.md — prioritised next work (pick one, check its gate)
- `docs/TOOLS_RESEARCH.md` — TOOLS RESEARCH (living register)
- `docs/UK_HISTORY_LANDMARKS.md` — UK History & Landmarks
- `docs/V18_ASSET_LOG.md` — v18 (Three.js) Asset / Licence Log
- `docs/V18_MECHANICS_SPEC.md` — Crusade Britain v18 (Three.js) — Mechanics Spec
- `docs/V18_THREEJS_PERF.md` — Crusade Britain v18 — Three.js Phone Performance Guide
- `docs/V18_ZONE1_LAYOUT.md` — V18 Zone 1 Layout (build-ready coordinates)
- `docs/V19_QA_PLAN.md` — Crusade Britain v19 — Quest System Hook Map + QA Plan
- `docs/V19_QUEST_SPEC.md` — Crusade Britain v19 — Quest Spec: Dot's Bell → Form 27B → The Queue
- `docs/V19_UI_PERF.md` — Crusade Britain v19 — Quest UI, St Leonards Authenticity & Perf Guardrails
- `docs/V20_LORE_HELPERS.md` — v20 Lore / Helpers Spec (Sandbox-Lite)
- `docs/V20_QA_PLAN.md` — Crusade Britain v20 — Sandbox-Lite Regression + QA Plan
- `docs/V20_SANDBOX_SPEC.md` — Crusade Britain v20 — Sandbox-Lite Spec (Phase 5)
- `docs/V20_UI_GRAPHICS.md` — V20 UI / Graphics: Sandbox-Lite Build Mode
- `docs/V21_ASSET_LOG.md` — v21 Asset / Licence Log
- `docs/V21_GRAPHICS_QA.md` — Crusade Britain v21 GraphicsExtreme — Graphics QA
- `docs/V22_GRAPHICS_QA.md` — Crusade Britain v22 Wide Streets — Graphics QA
- `docs/V22_STREET_MODELLING.md` — Crusade Britain v22 — WIDE STREETS: street modelling spec
- `docs/V24_ACT1_ZONES.md` — v24 Act I Zones Plan
- `docs/V24_HELPER_AI.md` — Crusade Britain v24 — Helper AI Design + Prototype Plan
- `docs/V24_HUD_ICONS.md` — v24 HUD icons pass
- `docs/V24_MOTION_ANIMATION_PREP.md` — Crusade Britain v24 — MOTION / ANIMATION PREP (push hard edition)
- `docs/V24_ROUNDED_BODY_PREP.md` — Crusade Britain v24 — ROUNDED BODY SESSION PREP (no Adobe ID needed yet)
- `docs/V25_CC0_TEXTURES.md` — Crusade Britain v25 — CC0 PBR TEXTURE A/B PREP
- `docs/V25_HASTINGS_OLD_TOWN.md` — v25 Hastings Old Town & the Stade (Act I Prep)
- `docs/V25_QA_PLAN.md` — Crusade Britain v25 — QA / Phone Motion Gate Plan
- `docs/V25_SKINNED_HERO.md` — CPU-SKINNED ROUNDED HERO (spec, no game edits yet)
- `docs/V26_QA_PLAN.md` — Crusade Britain v26 — QA Plan + Regression Suite
- `docs/V26_STRONGHOLD.md` — Crusade Britain v26 — Stronghold overlay (helper C)
- `docs/V26_WORLD.md` — Crusade Britain v26 — World Overlay (helper B)
- `docs/V28_CC0.md` — Crusade Britain v28 lane B — real CC0 textures (Phase A)
- `docs/V28_HASTINGS.md` — v28 lane D: Hastings Old Town (staged)
- `docs/V28_POTATO.md` — V28 Potato LOD — lane A deliverable
- `docs/V29_DISTRICT.md` — v29 lane D: 3D district proof (Hastings) + Kent arena contract
- `docs/V29_GRAPHICS.md` — Crusade Britain v29 — graphics lane A: CC0 look + lighting/materials
- `docs/V29_HERO.md` — Crusade Britain v29 lane B — CPU-skinned rounded hero
- `docs/v47-beacon-wire-overlay.txt` — Crusade Britain — Beacon Wire overlay — GRAFTED in v47 (2026-12-30).
- `docs/v51-l5-beacon-wire-notices-overlay.txt` — v51 Beacon Wire county notices overlay
- `docs/V61_DISTRICT_SCHEMA.json` — JSON schema for district data
- `docs/V61_DISTRICT_TEMPLATE.md` — v61 district template: playable 3D district swap
- `docs/v65-beacon-wire-qa-overlay.txt` — Crusade Britain v65 BeaconWireQA: ChatGPT G1 fixes adapter. Base v64 untouched, DOM/data only, 0 new draw calls, not hos
- `docs/v66-enemy-voice-overlay.txt` — Crusade Britain v66 EnemyVoice: ChatGPT G2 data pack grafted. Base v65 untouched, DOM/data only, 0 new draw calls, not h
- `docs/WORK_ALLOCATION.md` — WORK_ALLOCATION.md — cross-AI lanes, claims and integration
- `docs/WORLD_ARCHITECTURE.md` — World Architecture
- `docs/WORLD_DEEP_DIVE.md` — Deep Dive: Factions, Survivors & Opening
- `docs/WORLD_SCALE.md` — WORLD SCALE — Crusade Britain true-metre scale bible
