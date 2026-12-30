# AUDIT_RULES_AND_HANDOFF_DRIFT.md — Gemini audit, merged by Nox

**From:** Gemini (MIDDLE/cross-cutting), approved by Neil 2026-12-30.
**Merged by:** Nox 2026-12-30. Return block:
`ALLOCATION_RETURN_GEMINI_2026-12-30.md`. Allocation revision 2 logged
(Gemini 10% -> 15%, open pool 25% -> 20%, total 100%).
**Audit scope:** read-only check of the 11 files in
`Crusade_Britain_Gemini_Readable.zip` (`GEMINI_START_HERE.txt`,
`README.md`, `AGENTS.md`, `WORK_ALLOCATION.md`, `allocation.json`,
`ALLOCATION_RETURN_TEMPLATE.md`, `STATE.md`, `state.json`, `RULES.md`,
`CANON.md`, `PROMPT_TEMPLATE.md`). No build HTML, canon files or hosting
touched; £0; canon locked.

## A. Live-build & version drift

| Document | What it stated | Reconciliation |
|---|---|---|
| `README.md` | Live build: **v59 ShortlistComplete** | Matches `STATE.md`. No change needed. |
| `STATE.md` | Live hosted **v59 ShortlistComplete** (commit `789c26be553ec23f50b17c45b8063c24fc99e606`); latest local **v60 AllocationNote** (unhosted) | Also notes local v59 static `<title>` still reads v32 (fixed in hosted copy). |
| `RULES.md` | Stated `Live build is v20 (STATE.md).` | **Stale — FIXED by Nox 2026-12-30:** now v59 ShortlistComplete, pointing to `STATE.md` as source of truth. |
| `STATE.md` (legacy sections) | Earlier lines referencing `Live remains v20` / `live v29` | Historical chronology; superseded by the top Builds table. |
| `WORK_ALLOCATION.md` | Older sections mention `v29 live; v30 in progress`, `v26 framework proof` | Historical context; labelled as history so new AIs don't branch off v26/v29. |

Known follow-on drift (Nox note, not Gemini's): the v60 in-game
allocation note still shows revision 1 shares (Gemini 10 / pool 25).
No build minted for this docs merge; update the note at the next FRONT
version mint. Live v59 unaffected.

## B. Queue & claim status (no duplicate work)

- **C1–C9 (Claude leftover queue):** all delivered and grafted/reviewed
  across v31 and v33–v39 (`CLAUDE_C1_C9_REVIEW.md`,
  `CLAUDE_C3_C9_REVISION_REVIEW.md`).
- **N1–N6 (Claude next job):** all delivered and grafted sequentially
  into v40–v45 (`CLAUDE_N1_N6_REVIEW.md`).
- **L1–L8 (large job):** reallocated from Claude (paused until ~14:50
  GMT 2026-12-30) to Nox team lanes A–E, grafted into v48–v55.
- **Gemini's original suggestion (Hastings Town Hall / Mayor
  Stronghold):** already delivered as **C2**, grafted in v31. Do not
  rebuild it.
- **Gemini next claim (assigned by Nox 2026-12-30):** G1 Beacon Wire
  county notices QA — see `GEMINI_NEXT_CLAIM_G1.md`. Non-overlapping
  with C1–C9 / N1–N6 / L1–L8.

## C. Hard-rule & canon compliance

- **£0 only:** maintained in all rules/specs; no paid tools, assets or
  store fees introduced in this audit.
- **Silence fairness invariant:** intact in `RULES.md` (0 HP loss, no
  slow, main weapon/skill 1/movement/potion always work, skills 2–3
  locked 2.0 s, 0.9 s ground telegraph ring r=2.0, zero indoor silence
  casters).
- **Canon locked:** no canon files touched; Neil's 2026-12-30 decisions
  stand in `CANON.md` (Hampshire & Dorset + Cornwall approved, Dot alive
  for the final two cups, stolen Flames = hoarded consent).
- **Licensing risk (existing):** generated art in `art/` (embedded in
  v16) still **licence unverified, prototype-only** — open in
  `LICENCES.md`.
- **Performance debt (existing):** Potato tier over budget in headless
  ledger (55 draw calls / ~124k tris vs 40 / 60k target) and Potato
  `morphAttributes` bug noted in `STATE.md`.

## Evidence & honest limits (Gemini)

- Read-only cross-document verification across the 11 readable-zip files.
- Pass: total = 100; floors/caps respected (Nox/team 35% >= 25%,
  Gemini 15% <= 60%, open pool 20% <= 40%).
- Not run: headless boot tests, syntax checks, screenshots, licence
  downloads, Samsung A07 phone tests.
- Open gates unchanged: Neil's A07 verdict on v59/v60, v60 hosting
  approval, art/ licence verification, Potato LOD/morphAttributes.
  Neil retains final approval on deliverables, canon, hosting,
  spending and phone verdicts.
