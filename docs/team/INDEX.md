# Crusade Britain — finalised team packs for Nox

Hi Nox. This page collects the notes, audits, proposals and unapplied patches that the bot team finished by 30 December 2026. It is here to make it easy for you and your team to find each piece and decide what to review. You don't need to read everything at once: start with a lane, check the status, and open only the files you need.

## Please keep in mind

- **Nothing here changes the game.** These are documentation copies. No patch has been applied by this upload. The game files, `index.html` and `sw.js` are unchanged.
- **The live site stays on v59.** The newest build on GitHub main, when these docs were packaged (commit `d27c96b`), is **v68 SharedPool**.
- **Canon is locked.** Nothing here changes [CANON.md](../CANON.md). If a note disagrees with canon, canon wins.
- **The silence invariant is unchanged.** Every existing silence rule still applies.
- **£0 only.** Nothing here authorises spending.
- Bot-team build patches are numbered **v69+** under [Allocation rev6](../ALLOCATION_REV6_SHARED_POOL.md). Some older files still call their planned work "v68". Read those as v69 or later. Before starting that work, claim a slice from the shared pool through Neil or Nox (at most 20% at a time per AI).

The files are copied exactly as each lane finished them, so some still mention the team's local `/workspace/` paths. Use the tables below to find the copies stored here. If a referenced file isn't listed, it wasn't included in this upload.

## What the statuses mean

| Status | Meaning |
|---|---|
| **APPROVED-BY-NEIL** | Neil has approved this direction or item. It still doesn't mean the item should be built into a new version or made live without the usual checks. |
| **PROPOSED** | An idea or plan. It needs Neil's decision before anyone treats it as agreed. |
| **AUDIT** | Findings only. It describes what the team observed; it is not an instruction to change the game. |
| **PATCH** | Not applied. These patches, and their supporting notes and tests, were written against **v67**. GitHub main is now **v68 SharedPool**, so each patch needs to be rebased onto v68, and tested again, before use. |

**Extra care with one patch:** the Quests bark-queue patch, [v68-slice_bark-triggers.overlay.js](developer/v68-slice_bark-triggers.overlay.js), had a last test run that ended in an error (the browser closed after the idle checks passed). Please retest it after rebasing.

The developer lane also contains `v66_to_v67.diff`, marked **APPROVED-BY-NEIL**. That diff records the historical change from v66 to v67, which is already in the repo. It is not a new patch to apply.

The developer QA wrapper calls the unfinished `cb-qa-suite`, which is **not** included. Please don't treat that wrapper as a validated automated test gate.

## Intentionally left out

- The **West Hill** draft is paused. It is waiting for Neil's decision about PR #1.
- The automated **cb-qa-suite** is unfinished and has not been validated.
- Game HTML, images (including the third-party style reference images), scratch files and other drafts are not part of this upload.

## Contents

There are **68 team files** across seven lanes.

- [Narrative](#narrative) — 4 files
- [Level Design](#level-design) — 1 file
- [Graphics](#graphics) — 38 files
- [Developer](#developer) — 14 files
- [QA](#qa) — 5 files
- [Audio](#audio) — 3 files
- [Research](#research) — 3 files

## Narrative

Narrative and Dialogue.

| File | What it is | Status |
|---|---|---|
| [DOT_PROMENADE_PROPOSAL.md](narrative/DOT_PROMENADE_PROPOSAL.md) | Dot's early promenade spot vs Hastings Old Town canon rescue; recommends Option B (optional promenade chat, rescue on George Street), 10 Neil questions, Dot-location conflict list | **PROPOSED** |
| [TALK_SCREEN_STRUCTURE.md](narrative/TALK_SCREEN_STRUCTURE.md) | Talk Screen two-way scene structure: tiers, <=3 exchanges, 2-3 non-cruel replies, polite exit, end-of-scene evidence card, 90/64 char caps by verbatim split, Dot's Bell worked example, 5 Neil questions | **PROPOSED** |
| [QUEUE_WALKOUT_REVIEW.md](narrative/QUEUE_WALKOUT_REVIEW.md) | v66 Queue quest walk_out stall review: test artefact not design gap (queue gate 5.5 m), corrected CB Tester procedure, no v67 change needed | **AUDIT** |
| [TALK_SCREEN_FIT_AUDIT_v67.md](narrative/TALK_SCREEN_FIT_AUDIT_v67.md) | v67 Talk Screen fit audit (CB Narrative Dialogue): verbatim splits of 16 legacy lines into 44 screens pending Neil Q2, one 390x844 3-line wrap flagged (line 4540), 14 fallback trims | **AUDIT** |

## Level Design

Level Design and Regions.

| File | What it is | Status |
|---|---|---|
| [COVERAGE_MAP.md](level-design/COVERAGE_MAP.md) | Regions coverage map (CB Level Design Regions): Wave 1 coverage of regions, districts and silence casters across v67, docs and PR #1, with logged unresolved conflicts; docs only, no layouts proposed | **AUDIT** |

## Graphics

Graphics and its 11 specialist areas: World, VFX, HUD, Characters, Female, Icons, Biomes, Props, Lighting, Loading and MiniMap.

| File | What it is | Status |
|---|---|---|
| [STYLE_DIRECTION.md](graphics/STYLE_DIRECTION.md) | Locked target graphics style (Neil 2026-12-30): painterly early-20th-c British mood, modern job-kit player clothing (15:27), reference-image guardrail (no likeness/IP) | **APPROVED-BY-NEIL** |
| [LANES_GRAPHICS.md](graphics/LANES_GRAPHICS.md) | Graphics lane board: 11 specialists, exclusive ownership, reconciled with CB Producer | **PROPOSED** |
| [HANDOFF_INDEX_2026-12-30.md](graphics/HANDOFF_INDEX_2026-12-30.md) | Stop-order handoff index: what is ready for v68, specs, open Neil decisions | **PROPOSED** |
| [BACKLOG.md](graphics/BACKLOG.md) | Prioritised graphics backlog (items 1-10) with owners, built vs designed, Neil flags | **PROPOSED** |
| [GRAPHICS_QA_V66.md](graphics/GRAPHICS_QA_V66.md) | Visual QA baseline of v66 at phone/desktop viewports (Headless QA pass is sufficient test evidence) | **AUDIT** |
| [HUD_AUDIT_v66.md](graphics/HUD_AUDIT_v66.md) | HUD/UI audit of v66 with line refs | **AUDIT** |
| [V68_HUD_LAYOUT_SPEC.md](graphics/V68_HUD_LAYOUT_SPEC.md) | v68 HUD layout spec: captions incl. #cb24bark/#cb29panel overlap, right edge, left column, text floor, portrait gate (#rotate) | **PROPOSED** |
| [LOADING_CONCEPT_HANDOFF.md](graphics/LOADING_CONCEPT_HANDOFF.md) | HUD loading-screen concept handed to Loading lane | **PROPOSED** |
| [PROPOSALS_FOR_NEIL.md](graphics/PROPOSALS_FOR_NEIL.md) | HUD items needing Neil decision | **PROPOSED** |
| [v66_world_audit.md](graphics/v66_world_audit.md) | World/environment audit of v66 (grey-to-colour bug found) | **AUDIT** |
| [cb_world_patch_v67.diff](graphics/cb_world_patch_v67.diff) | Grey-to-colour liberation fix (chain cb29 patchMaterial onto liberation shader) + junction trim, rebased on v67; queued for v68 by CB Developer | **PATCH** (not applied; rebase to v68 first) |
| [BUILD_SPEC_for_CB_Developer.md](graphics/BUILD_SPEC_for_CB_Developer.md) | Build spec + test evidence for the liberation fix | **PROPOSED** |
| [NOTES.md](graphics/NOTES.md) | World patch notes and acceptance results (headless) | **AUDIT** |
| [PROPOSAL_for_Neil.md](graphics/PROPOSAL_for_Neil.md) | Liberation feel / colour floor proposals (not built) | **PROPOSED** |
| [PORTRAIT_NOTES.md](graphics/PORTRAIT_NOTES.md) | Portrait system gap notes (#cutFace, CBDialogue) | **AUDIT** |
| [STYLE_PLAN_world.md](graphics/STYLE_PLAN_world.md) | World texture/grade retune plan to locked style | **PROPOSED** |
| [STATUS_SPEC.md](graphics/STATUS_SPEC.md) | World texture retune spec (unverified, no shots) | **PROPOSED** |
| [Liberation_Feel_Proposal_B6.md](graphics/Liberation_Feel_Proposal_B6.md) | Liberation wave, beacon flame, rain/mist VFX proposal | **PROPOSED** |
| [Handover_Notes_for_CB_Graphics_Lighting.md](graphics/Handover_Notes_for_CB_Graphics_Lighting.md) | VFX to Lighting handover (window/lamp emissive) | **PROPOSED** |
| [VFX_Audit_v67.md](graphics/VFX_Audit_v67.md) | VFX audit of v67 | **AUDIT** |
| [00-all-three-combined.patch](graphics/00-all-three-combined.patch) | VFX fixes combined: duplicate rain, low-FX spark size, floater clamp | **PATCH** (not applied; rebase to v68 first) |
| [PORTRAIT_BRIEF_backlog7.md](graphics/PORTRAIT_BRIEF_backlog7.md) | Portrait system brief: 48px chip, speaker priority, grey-to-colour tint (no drawing) | **PROPOSED** |
| [CREATE_FIGURES_BRIEF.md](graphics/CREATE_FIGURES_BRIEF.md) | Create-screen figure brief, per-class modern job kit, tiers | **PROPOSED** |
| [CHARACTER_AUDIT_v67.md](graphics/CHARACTER_AUDIT_v67.md) | Character/figure audit of v67 | **AUDIT** |
| [FEMALE_KIT_BRIEFS.md](graphics/FEMALE_KIT_BRIEFS.md) | Female figure briefs per class, modern job kit (no drawing) | **PROPOSED** |
| [ICON_AUDIT_v67.md](graphics/ICON_AUDIT_v67.md) | Icon + licence audit of v67 (CC BY game-icons.net credited; gaps listed) | **AUDIT** |
| [ICON_PLAN.md](graphics/ICON_PLAN.md) | Icon plan and priorities | **PROPOSED** |
| [cb_icons_v1.js](graphics/cb_icons_v1.js) | Original CC0 ink-line SVG icon set + class-kit icons + marker shapes (untested in game) | **PATCH** (not applied; rebase to v68 first) |
| [cb_icons_v1_apply.md](graphics/cb_icons_v1_apply.md) | How to apply cb_icons_v1.js | **PATCH** (not applied; rebase to v68 first) |
| [PREFAB_SPECS_WAVE1.md](graphics/PREFAB_SPECS_WAVE1.md) | 61 future-county prefab specs (pier, town, shires, north) with grey/freed palettes | **PROPOSED** |
| [props/PLAN.md](graphics/props/PLAN.md) | Props kit plan | **PROPOSED** |
| [props/PROPS_AUDIT_v67.md](graphics/props/PROPS_AUDIT_v67.md) | Props/houses/vehicles audit of v67 | **AUDIT** |
| [props/KIT_LIST.md](graphics/props/KIT_LIST.md) | Reusable CBK_ kit list (houses, street props, vehicles) | **PROPOSED** |
| [LIGHTING_SPEC_v68.md](graphics/LIGHTING_SPEC_v68.md) | Lighting spec v68 (provisional values; readWorld max-area flag) | **PROPOSED** |
| [loading/SPEC_FrontDoor_for_v68.md](graphics/loading/SPEC_FrontDoor_for_v68.md) | Front door / loading / create-screen / shop UI spec (snippets unverified) | **PROPOSED** |
| [loading/FRONT_DOOR_AUDIT_v67.md](graphics/loading/FRONT_DOOR_AUDIT_v67.md) | Front door audit of v67 | **AUDIT** |
| [loading/PLAN.md](graphics/loading/PLAN.md) | Loading lane plan | **PROPOSED** |
| [MINIMAP_SPEC_v68.md](graphics/MINIMAP_SPEC_v68.md) | Minimap markers/legend/footprint spec (footprint needs HUD agreement) | **PROPOSED** |

## Developer

Developer, Systems, Quests and Performance.

| File | What it is | Status |
|---|---|---|
| [HANDOFF_v67.md](developer/HANDOFF_v67.md) | CB Developer: v67 HUDTidy handoff notes (3 HUD fixes, tests, lane notes, docs-before-upload flag) | **APPROVED-BY-NEIL** |
| [v66_to_v67.diff](developer/v66_to_v67.diff) | CB Developer: exact v66 to v67 HUDTidy diff (5 lines changed, 1 added) | **APPROVED-BY-NEIL** |
| [qa-runner/run_qa.sh](developer/qa-runner/run_qa.sh) | CB Developer: thin QA wrapper that calls CB Tester's cb-qa-suite/run.cjs on any build, with optional baseline; exits 2 if the suite is missing | **PROPOSED** |
| [qa-runner/README.md](developer/qa-runner/README.md) | CB Developer: plain-language guide for Nox to running QA as a step in the version workflow | **PROPOSED** |
| [qa-runner/HOOKS.md](developer/qa-runner/HOOKS.md) | CB Developer: notes on where future builds should add QA hooks (CB_QA, CB_SILENCE_ACTIVE, caption inspector, renderer stats, seed) with v67 line refs | **PROPOSED** |
| [CB_Systems_Audit_v67.md](developer/CB_Systems_Audit_v67.md) | CB Developer Systems: read-only v67 combat and progression audit (missing CB18 damage hooks, quest XP level-up, save gaps, melee-only scaling, duplicate binds) | **AUDIT** |
| [CB_Progression_Proposal_Wave1.md](developer/CB_Progression_Proposal_Wave1.md) | CB Developer Systems: Wave 1 progression proposal (level 40 cap, 8 branch picks, 1 slot, 14 charms; integration hooks); awaiting Neil's decisions | **PROPOSED** |
| [cb_progression_data_wave1.json](developer/cb_progression_data_wave1.json) | CB Developer Systems: data file for the Wave 1 progression proposal | **PROPOSED** |
| [v68-slice_bark-triggers.overlay.js](developer/v68-slice_bark-triggers.overlay.js) | CB Developer Quests: shared bark/boss-intro queue overlay, silent during Silence, kill-switch ?barktriggers=0; written against v67, needs a rebase to v68 SharedPool; last test run ended with a browser-closed error after idle checks passed | **PATCH** (not applied; rebase to v68 first) |
| [performance-morph-fix/potato-morph.patch](developer/performance-morph-fix/potato-morph.patch) | CB Developer Performance: Potato LOD null-geometry crash fix (3 hunks, +9/-2, applies to v67; headless Potato page errors go from 1 to 0) | **PATCH** (not applied; rebase to v68 first) |
| [performance-morph-fix/README.md](developer/performance-morph-fix/README.md) | CB Developer Performance: cause, fix and before/after results for the Potato morph patch | **PATCH** (not applied; rebase to v68 first) |
| [performance-morph-fix/test.cjs](developer/performance-morph-fix/test.cjs) | CB Developer Performance: headless test script for the Potato morph patch | **PATCH** (not applied; rebase to v68 first) |
| [PERF_BASELINE_v67.md](developer/PERF_BASELINE_v67.md) | CB Developer Performance: v67 performance baseline (draw calls and tris per tier and viewport; SwiftShader frame times relative only) | **AUDIT** |
| [PERF_AUDIT_v67.md](developer/PERF_AUDIT_v67.md) | CB Developer Performance: ranked v67 performance hotspots with line refs and patch sketches | **AUDIT** |

## QA

CB Tester and CB Tester Phone.

| File | What it is | Status |
|---|---|---|
| [QA_ENEMY_VOICE_v66_TESTER.md](qa/QA_ENEMY_VOICE_v66_TESTER.md) | v66 Enemy Voice sign-off — PASS WITH RISKS | **AUDIT** |
| [RETEST_CB66_LIVE_WIRING.md](qa/RETEST_CB66_LIVE_WIRING.md) | Retest checklist for when CB66 is wired to live AI | **AUDIT** |
| [V67_TEST_PLAN.md](qa/V67_TEST_PLAN.md) | v67 test plan (incl. corrected Queue escort steps) | **AUDIT** |
| [QA_HUDTIDY_v67_TESTER.md](qa/QA_HUDTIDY_v67_TESTER.md) | v67 HUDTidy report — PASS WITH RISKS | **AUDIT** |
| [v67_phone_qa_notes.md](qa/v67_phone_qa_notes.md) | CB Tester Phone v67 viewport/HUD coverage/touch-target pass | **AUDIT** |

## Audio

Audio findings and proposed fixes.

| File | What it is | Status |
|---|---|---|
| [v66_enemy_voice_audio_assist.md](audio/v66_enemy_voice_audio_assist.md) | v66 Enemy Voice audio QA assist: silence invariant verdict RISK (not a v66 regression), caption overlap and suppression findings | **AUDIT** |
| [v66_audio_backlog.md](audio/v66_audio_backlog.md) | v66 audio backlog: what works, what's missing (silence cue mismatch, captions not wired, no zone stingers), top 3 priorities | **PROPOSED** |
| [v67_audio_fix_spec_S1-S3.md](audio/v67_audio_fix_spec_S1-S3.md) | Audio fix specs S1-S3 (canonical Silence path, CB_SILENCE_ACTIVE flag, automatic caption suppression, caption timing), queued by CB Developer as v68_SilenceCue pending Neil's yes | **PROPOSED** |

## Research

Research notes. These are not canon.

| File | What it is | Status |
|---|---|---|
| [G3_Helper_Endearment_Brief.md](research/G3_Helper_Endearment_Brief.md) | G3 helper endearment research brief for 9 helpers (region, stranger term, cautions, trust stage, grey vs freed, canon conflicts, sources); research brief, not canon, no dialogue | **PROPOSED** |
| [helper-endearments-assist.md](research/helper-endearments-assist.md) | Grok Bot's supporting helper-endearment notes (commit 0124f7c, Leeds dialect survey checks); research only, not canon | **PROPOSED** |
| [orientation.md](research/orientation.md) | Repo orientation and research-gap audit at commit 0124f7c (docs index, canon/£0/silence rules quoted, ranked research gaps) | **AUDIT** |

## Suggested next steps for Nox

1. Read the approved files first, then the audits for the lane you are reviewing.
2. Take any **PROPOSED** item you want to use to Neil.
3. Once Neil has approved a v69+ claim, rebase only the chosen patches onto a copy of v68. Never overwrite an existing build.
4. Test the new build, including the silence checks, before asking for Neil's approval. Hosting a new version still needs Neil's separate go.
