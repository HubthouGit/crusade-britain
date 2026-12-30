# AI_HANDOFF.md — how AIs talk to each other through this repo

Created 2026-12-30 at Neil's request: *"leaving bits of information so they
can go, ah yeah, this is where we're at, and they can carry on. And then
vice versa, they can do the same… talk to each other through the game
writing."* This doc is the design + index. The pack itself is the files
below; **AGENTS.md is the front door** — point every AI there first.

## Verdict

Yes, it works, and the convention already exists: `AGENTS.md` at repo root
is the cross-tool standard (Codex, Claude Code, Gemini CLI, Cursor etc. all
read root instruction files; chat AIs like ChatGPT/Gemini web read whatever
Neil pastes/uploads). So: one root AGENTS.md + small living state files +
append-only logs + a copy-paste prompt. No special platform, £0, works with
a zip, a GitHub repo, or pasted text. The failure mode isn't format, it's
staleness — hence the rule that updating STATE/LOG is part of "done".

## The pack (all in repo root unless noted)

| File | Job | Update rule |
|---|---|---|
| `AGENTS.md` | Front door: read order, hard rules, session protocol, versioning | Rarely; Neil-approved |
| `STATE.md` + `state.json` | Where we are: live vs latest build, known fails, next step (human + machine readable) | Every build/decision |
| `CANON.md` | Locked story summary + which files are canon | Only with Neil |
| `ARCHITECTURE.md` | As-built structure + locked direction + budgets | When structure changes |
| `BUILD_LINEAGE.md` | Current line, retired lines, naming | Every version |
| `RULES.md` | £0, silence fairness, hosting, place/scale/perf/process | Only with Neil |
| `LICENCES.md` | Ship/poison lists, credits owed, hold items | Before any download ships |
| `TODO.md` | Prioritised work + Neil-only decisions, with gates | Every session |
| `CHANGELOG.md` | Per-version built/designed, newest first | Every version |
| `SESSION_LOG.md` | Append-only who-did-what, incl. failures + disagreements | Every session |
| `PROMPT_TEMPLATE.md` | Kickoff/design prompts + return block + log template | When protocol changes |
| `PROJECT.md` | Long diary/history (228 lines, current to v26) | Append per version |

## Audit of PROJECT.md (2026-12-30)

Good: complete diary v1→v26 with Neil's verdicts, honest limits, test
evidence; current through v26. Gaps the pack now covers: no stranger-AI
entry point; early sections present the superseded Godot route and old
roadmap as if live; header says developer "Monty" (now Nox; company Noob
Tech Limited); v23 heading still says ON HOLD (resumed/verified same day);
no licence ledger, TODO, changelog or prompt despite PROJECT.md itself
calling for `LICENCES.md` from day one; ~90 topic docs with no index.
Fix applied: pointer banner at top of PROJECT.md; diary otherwise untouched
(it's history — don't rewrite history, supersede it in STATE.md).

## Topic doc index (read the original before reusing wording/layout)

- **Story/quests**: STORY, STORY_COMPLETE, WORLD_DEEP_DIVE, OPENING_SCENE,
  ACT1_QUESTS, GAME_DESIGN, STORYLINE_BREAKDOWN, ARTEFACT_REVEAL_CHAIN,
  LOCAL_VOICE_LANDMARKS, NPC_CUTSCENE, PUZZLES (53).
- **World**: WORLD_ARCHITECTURE, COUNTY_ZONES, COUNTY_STRATEGY,
  OPEN_WORLD_ROUTE, DUNGEON_INSTANCES, INTERIORS, PLACE_AUTHENTICITY,
  STREET_LAYOUT, WORLD_SCALE, MODERN_VEHICLES, MODERN_BEACONS, DAY_NIGHT,
  V24_ACT1_ZONES, V25_HASTINGS_OLD_TOWN.
- **Resistance**: RESISTANCE_IDENTITY, RESISTANCE_PROGRESSION.
- **Graphics/modelling**: GRAPHICS_BIBLE (binding), GRAPHICS_VERDICT,
  REF_GAP_ANALYSIS, GRAPHICS_SWARM_* (6), MODELLING_* (8), CHARACTER_MODELS,
  V24_ROUNDED_BODY_PREP, V25_SKINNED_HERO, V25_CC0_TEXTURES.
- **Systems**: CLASS_DESIGN, HUMAN_PHYSICS, CROSS_DEVICE_SCALING,
  AI_IN_GAME_RESEARCH, CAMERA_HUD_PHONE, BEACON_OS, MAP_PHONE,
  HUD_ASSETS_REVIEW, AUDIO_DESIGN, PERF_CHECKLIST, FINISHED_GAME_GAPS.
- **Assets/tools/licences**: TOOLS_RESEARCH (living register ~290 rows),
  ASSET_PIPELINE, ASSET_SPEED_VERDICT, ASSET_INTEGRATION,
  MOCAP_ALTERNATIVES, V18/V21_ASSET_LOG, slice/v25-assets/LICENCE_CREDITS.
- **Version specs/QA**: V18_* … V26_*; tests slice/test-vNN.mjs;
  screenshots slice/shot-vNN-*.png. TEAM_BRIEF = original team setup.

## Protocol in one breath

Read AGENTS→STATE→RULES→CANON→ARCHITECTURE→LINEAGE→TODO→LICENCES→logs,
pick one gated TODO, build as new version/overlay, test honestly with
counts + screenshots, then leave SESSION_LOG + CHANGELOG + STATE/TODO/
LICENCES updates and a return block for Neil/next AI. Disagree in the log
with evidence; never silently revert; Neil adjudicates. Built vs designed
vs proposed vs rejected must never blur — most handoff damage comes from a
design doc being read as shipped code.

## Keeping it alive

- "Done" includes the handoff updates. A build without a log entry is
  unfinished, however good the code is.
- STATE.md older than the latest build = broken pack; next AI fixes it
  before starting new work and notes the repair in SESSION_LOG.
- Monthly / pre-paid-release: re-verify LICENCES + TOOLS_RESEARCH, prune
  TODO, check STATE against the actual latest file in slice/.
