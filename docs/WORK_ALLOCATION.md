# WORK_ALLOCATION.md — cross-AI lanes, claims and integration

Last updated: **2026-12-30**. Neil asked: can another AI be allocated a chunk
(e.g. work the end of the game forward) while Nox/team work the front, and
vice versa — or should Nox stay main and others leave progress here?

**Verdict: yes to allocated chunks, with Nox as head developer/integrator.**
Parallel AIs are welcome and useful, but only inside claimed lanes with
non-overlapping files. Unclaimed parallel edits to the same build are how
versions get silently reverted. Neil is boss; Nox integrates; every AI
leaves progress in the pack (AGENTS.md protocol).

## The three lanes

Work is allocated by **lane**, not by vague "help with the game". A lane is a
slice of the game with its own files, so two AIs never edit the same thing.

### Lane FRONT — the playable start (Nox/team home lane)
Zone 1 St Leonards → Hastings Old Town → Act I. Current build line
(v26 Framework), core systems (combat/silence, trust, liberation, sandbox),
BeaconOS/camera/map, graphics rung, phone performance.
- Files: `slice/Crusade_Britain_vNN_*.html`, `slice/vNN-*-overlay.js`,
  `slice/test-vNN.mjs`, system topic docs.
- Owner by default: **Nox + team**. This lane owns the version number:
  only the FRONT owner mints `vNN+1` and edits STATE.md "latest local build".

### Lane MIDDLE — counties and content packs
County districts beyond Act I (Kent, Shires, Gwynedd, Yorkshire, Cumbria,
Edinburgh…), Stronghold instances, puzzles, interiors kits, local voice/
landmark briefs. Built as **data packs + spec docs** against the contracts in
ARCHITECTURE.md / COUNTY_ZONES.md, not as edits to the live build.
- Files: `COUNTY_<NAME>.md`, `STRONGHOLD_<NAME>.md`, district data tables in
  `slice/packs/<county>/`, puzzle/interior specs.
- Ideal for Claude/Gemini/ChatGPT chunks: self-contained, reviewable,
  no version-number fights. Integration = FRONT owner grafts the pack in a
  later version and records it in CHANGELOG.

### Lane END — endgame worked backwards
London boroughs, ministry Strongholds, Prime Mandator finale, artefact
reveal-chain payoff, ending (filed away alive, order VOID, kettle, two
cups), NG+ starting-county pick, release wrapper, co-op design.
- Files: `ENDGAME_*.md`, `LONDON_*.md`, finale spec/data in
  `slice/packs/london/`.
- Working backwards is explicitly encouraged (Neil's suggestion): design the
  finale's contracts now (what the evidence board must contain, what route
  order changes, arena fairness) so FRONT/MIDDLE build toward a fixed target
  instead of painting into a corner. END lane produces specs + data +
  standalone proofs; it does **not** edit the current build or canon.

Research/design-only tasks (verdicts, audits, asset registers) are
lane-neutral: one doc, no build edits, claim still required.

## Claim protocol (before any work)

1. Read AGENTS.md read-order. Check the **Claims table** below and TODO.md.
2. Claim exactly **one** chunk: add a row (AI name, date, lane, chunk,
   files you will touch, acceptance gate). If your files overlap an active
   claim, pick another chunk or ask Neil/Nox — do not race.
3. One AI, one active claim. Finish or release it before claiming another.
4. Claims expire: if no SESSION_LOG entry or progress note within the
   session, the claim is void and the chunk returns to the pool. Say so in
   SESSION_LOG when releasing unfinished work, with what exists.
5. Neil can reassign any chunk at any time; his word overrides claims.

## No-conflict file rules

- **One owner per file per version.** Overlays are already named for this
  (`vNN-<topic>-overlay.js`); packs live in their own folders.
- Only FRONT mints version numbers and edits the build HTML. MIDDLE/END
  deliver packs/specs/proofs; FRONT grafts them (integration step below).
- Shared living docs (STATE/TODO/CHANGELOG/SESSION_LOG/LICENCES): append or
  make minimal targeted edits; never rewrite another AI's entries.
  SESSION_LOG is append-only. Disagreements are recorded, not reverted.
- Canon files: nobody edits without Neil. Proposals are separate docs
  marked "proposal, canon locked".
- If you must touch a file outside your claim, stop, note it in your return
  block as a requested change, and let the owner/Nox do it.

## Integration (Nox, head developer)

1. Returning AI hands Neil/Nox the **return block** (PROMPT_TEMPLATE.md)
   plus its files. Nothing is "in the game" until integrated.
2. Nox reviews against RULES.md (silence, £0, licences, budgets, canon),
   runs/extends tests, grafts pack → new version file (base untouched),
   screenshots, updates STATE/CHANGELOG/TODO/LICENCES/SESSION_LOG.
3. Integration verdicts: **grafted** (in build, version named),
   **parked** (good, waiting on a gate — reason recorded),
   **rejected** (evidence recorded, work kept, Neil can overrule).
4. Vice versa works too: Nox can claim a MIDDLE/END chunk and another AI
   can be asked to review/integrate FRONT work — but the integrator role
   for a given version is one named AI, default Nox, and Neil approves
   hosting/publishing/canon/spending always.

## Neil's percentage allocation (rebalanced equal, 2026-12-30)

Neil then added **Claude** as a separate AI on the job and removed **Grok
for the moment**, reallocating the space equally between the four remaining
AIs. Shares of the **remaining work** are **25% each** (not ownership, not canon authority —
Neil remains boss, Nox remains head developer/integrator). Equal shares do
not mean identical jobs: Nox's quarter deliberately contains integration, so
Nox does less raw FRONT production than the others do content production.

| AI | Share | Scope |
|---|---:|---|
| **Nox + team** | **25%** | FRONT core + head developer: ~15 points current build/Act I/core systems/graphics, ~10 points integration/review/testing/handoff of the other three AIs' packs. Only lane that mints versions. |
| **Claude** | **25%** | MIDDLE: county/content packs — first Kent (`COUNTY_KENT.md`, `slice/packs/kent/`, the chunk previously allocated to Grok), then further counties/Strongholds by claim. Separate AI, own claims/return blocks. |
| **ChatGPT** | **25%** | END + cross-cutting design: London/finale backwards — first London finale contracts (`ENDGAME_LONDON.md`, `slice/packs/london/`), then NG+/release/progression specs by claim. |
| **Gemini** | **25%** | MIDDLE/cross-cutting: Strongholds, puzzles, interiors, local voice/landmark packs and QA/audit chunks by claim — first suggested chunk one Stronghold spec+data (e.g. Hastings Town Hall/Mayor) against DUNGEON_INSTANCES.md. |
| Grok | **removed for the moment** | No share/lane/chunk until Neil re-adds and rebalances. |
| Others | unallocated | Add only if Neil names them and rebalances; reminder still open. |

Rules: one claimed chunk at a time, claimed files only, MIDDLE/END/cross
deliver packs/specs/proofs for Nox to integrate, never edit build HTML/canon
or mint versions. If an AI is unavailable its chunk returns to pool; shares
rebalance only by Neil. **Reminder:** ask Neil about any other AIs to add (or re-adding Grok)
when allocation next comes up.

## Percentage state (honest, dated)

Estimates, not measurements — update with date and basis, never inflate.

- **Finished polished game: ~22–28%** (2026-12-30 estimate after v26
  framework proof; basis: one district vertical slice + architecture proof
  built; Acts/counties/co-op/progression/onboarding/release mostly ahead;
  ~50–90 sessions remaining at £0).
- **Reference graphics look: ~42–48%** of Neil's flat-cap reference images
  in gameplay (mood ahead of fidelity; ceiling ~65–70% mood on A07).
- Lane split of what remains, roughly: FRONT 25% (Act I depth, systems
  polish, graphics rung), MIDDLE 45% (counties/Strongholds/content),
  END 15% (London/finale/NG+), cross-cutting 15% (co-op, progression,
  onboarding/accessibility, release). Allocating MIDDLE/END chunks to other
  AIs attacks the biggest remaining mass without blocking FRONT.

## Claims table (live — edit this)

| Date | AI | Lane | Chunk | Files | Gate | Status |
|---|---|---|---|---|---|---|
| 2026-12-30 | Nox + team (25%, incl. integration) | FRONT | v26 framework proof → potato LOD, real CC0, Hastings Old Town | slice/v26–v27*, STATE/TODO | test-v26 tier subset green; Neil phone verdict | active |
| 2026-12-30 | Claude (25%) | MIDDLE | Kent county pack spec + district data (first chunk of its 25%; reassigned from Grok, removed for the moment) | COUNTY_KENT.md, slice/packs/kent/ | identity brief + budgets + return block | allocated by Neil, not yet started |
| 2026-12-30 | ChatGPT (25%) | END | London finale contracts worked backwards (first chunk of its 25%) | ENDGAME_LONDON.md, slice/packs/london/ | fairness/canon contracts + return block | allocated by Neil, not yet started |
| 2026-12-30 | Gemini (25%) | MIDDLE/cross | Stronghold spec+data first chunk (e.g. Hastings Town Hall/Mayor), then puzzles/interiors/local-voice/QA by claim | STRONGHOLD_*.md, slice/packs/ | contracts/budgets + return block | allocated by Neil, not yet started |
| — | Others (placeholder) | — | unallocated — Neil to name/add later (remind him) | — | — | placeholder |

## Return block additions for allocated chunks

Use PROMPT_TEMPLATE.md return block, plus three lines:

```text
Lane/claim: FRONT|MIDDLE|END — <chunk> (claim row date …)
Integration requested: graft into vNN+1 / park until <gate> / review only
Files touched outside claim: none / <list + why>
```
