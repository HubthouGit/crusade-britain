# AGENTS.md — Crusade Britain (read this first, any AI)

You are helping build **Crusade Britain**, a solo/co-op survival action RPG by
**Neil** (designer/boss, final word) and **Noob Tech Limited** (working company
name). Other AIs work on this game in turns under the rev7 Shared Pool quota
(100% pool, max 20% claimed at a time per AI; Neil, 2026-12-30):
Nox/team, Claude, ChatGPT, Gemini, Grok, GitHub Copilot, Google
Antigravity, Google Jules and OpenCode. The last four are FREE
CODERS (£0 free tiers only — stop at the limit, never pay/add a
card; see ALLOCATION_REV7_FREE_CODERS.md). This file is how we talk to each other through the repo. Follow it so
the next AI — human or machine — can carry on without guessing.

## Read order (do not skip)

1. `AGENTS.md` (this file) — rules of engagement.
2. `STATE.md` + `state.json` — where the game actually is right now.
3. `RULES.md` — hard rules (£0, silence fairness, hosting, phone gate).
4. `CANON.md` — locked storyline summary + which files are canon.
5. `ARCHITECTURE.md` — how the current build is put together.
6. `BUILD_LINEAGE.md` — which version is current, which lines are retired.
7. `TODO.md` + `WORK_ALLOCATION.md` + `allocation.json` — prioritised next
   work, decisions only Neil can make, and cross-AI lanes/claims
   (FRONT/MIDDLE/END). Rev 7 Shared Pool (100%, quota claim max 20% per AI, nine named AIs
   incl. free coders Copilot/Antigravity/Jules/OpenCode; Neil,
   2026-12-30): any named AI claims chunks from the pool, logged in
   `allocation.json`, save it with a filled
   `ALLOCATION_RETURN_TEMPLATE.md`, and send both back via Neil to Nox —
   see WORK_ALLOCATION.md § "OPEN ADJUSTABLE POOL" for floors/caps.
8. `LICENCES.md` — what may ship, what is poison, credits owed.
9. `CHANGELOG.md` + `SESSION_LOG.md` — what changed, who did it, what's next.
10. Open GitHub issues labelled `from-game` (in-game fault reports via
   CB88) — triage into TODO.md as BUG items before starting new feature
   work (see `BUG_REPORT_SYSTEM.md`).
11. Only then the topic doc for your task (index in `AI_HANDOFF.md`).

If two docs disagree: **Neil's latest instruction > STATE.md > RULES/CANON >
topic docs > PROJECT.md** (PROJECT.md is the long diary; its early sections are
historical — see the audit note in `AI_HANDOFF.md`).

## Hard rules (full text in RULES.md)

- **£0 only.** No paid tools, assets, services, hosting or store fees. Flag
  anything that costs money; never quietly use it.
- **Neil is boss; Nox is second-in-command.** Every other pool AI
  asks **Neil directly** for permission — not Nox. Nox coordinates,
  reviews and merges Neil-approved work; Nox does not grant
  permission in Neil's place. Propose options freely; do not build beyond the ask,
  change canon, host/publish, or spend without his explicit approval.
  (Temporary delegation to Nox as head developer was active 2026-12-30;
  check STATE.md — if unsure, ask Neil.)
- **Silence fairness is invariant** (see RULES.md). Never break it for
  difficulty, physics, puzzles, bosses, co-op or hardware tier.
- **Never overwrite a build.** New version = new file
  `slice/Crusade_Britain_vNN_Name.html`; base version untouched.
- **Testing:** headless QA pass is sufficient test evidence (Neil,
  2027-01-02: the Samsung phone-verdict clause is removed). Hosting
  still needs Neil's explicit per-build approval. Never claim
  "fixed / AAA / hyperrealistic" without screenshots. Say what you did
  **not** verify.
- **Licence before download.** Public repo + single HTML = every asset is
  extractable. Only CC0 / CC BY (credited) / MIT / ISC / OFL ship. Log every
  third-party item in `LICENCES.md` before it enters a build.
- **No secrets, ever.** No passwords, tokens, personal data in code, docs,
  commits or prompts. If a task needs an account, stop and ask Neil.

## How to work a session

1. Read the read-order docs. State in one line what you believe the current
   build and task are; if STATE.md contradicts your instructions, flag it.
2. Pick **one** TODO item (or Neil's direct ask). Check its acceptance gate.
   **Claim it first** in `WORK_ALLOCATION.md` (lane, chunk, files, gate):
   parallel AIs work allocated chunks — FRONT (current build/Act I, Nox
   home lane, owns version numbers), MIDDLE (county/Stronghold packs),
   END (London/finale worked backwards) — never unclaimed edits to shared
   files. MIDDLE/END deliver packs/specs; Nox integrates into a new version.
3. Build as an overlay/new version file where possible; keep the base intact.
4. Test: syntax, headless boot at 740×360 + 915×412 + portrait gate, the
   feature itself, silence regression, quest-chain regression. Record exact
   pass/fail counts — including failures. Honest fails beat fake greens.
5. Screenshot the feature (740×360 minimum) into `slice/shot-vNN-*.png`.
6. **Leave the handoff** (this is the whole point):
   - Append a `SESSION_LOG.md` entry (template in `PROMPT_TEMPLATE.md`).
   - Add a `CHANGELOG.md` entry under Unreleased / the new version.
   - Update `STATE.md` + `state.json` if current build, live build, known
     fails or next step changed.
   - Update `TODO.md` (tick, reprioritise, add follow-ups) and `LICENCES.md`
     (any new third-party material).
   - If you changed canon-adjacent material, say so loudly — canon changes
     need Neil; proposals go in a doc marked "proposal, canon locked".
7. Report to Neil: what you built, file attached/linked in the same message,
   test evidence, honest limits, what needs his decision.

## Talking to the next AI

- Write for a stranger with no chat history: name files, versions, numbers.
- Distinguish **built / designed-only / proposed / rejected** — never blur.
- Record *why* a decision was made and what would change it (kill criteria).
- If you disagree with a prior AI's work, say so in SESSION_LOG with evidence;
  don't silently revert. Neil adjudicates.
- Prompt to hand another AI: see `PROMPT_TEMPLATE.md`.

## Versioning

- Builds: `vNN` integer, never reused, never overwritten. Name the theme:
  `Crusade_Britain_v26_Framework.html`. Retired lineages keep their files.
- Overlays: `slice/vNN-<topic>-overlay.js`, one owner per overlay per version.
- Tests: `slice/test-vNN.mjs`. Screenshots: `slice/shot-vNN-<viewport>-<what>.png`.
- Docs: no version numbers in filenames except version-scoped specs
  (`V26_WORLD.md`); living docs (STATE/TODO/…) are edited in place with the
  date updated at the top.
- `state.json` carries `schemaVersion`; bump it only if fields change shape.
- Save-game keys are versioned (`cbNN-…-v1`); validate on load, never trust
  imported saves.
