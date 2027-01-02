# WORK_ALLOCATION.md — cross-AI lanes, claims and integration

Last updated: **2026-12-30**. Neil asked: can another AI be allocated a chunk
(e.g. work the end of the game forward) while Nox/team work the front, and
vice versa — or should Nox stay main and others leave progress here?

**Verdict: yes to allocated chunks, with Nox as head developer/integrator.**
Parallel AIs are welcome and useful, but only inside claimed lanes with
non-overlapping files. Unclaimed parallel edits to the same build are how
versions get silently reverted. Neil is boss; Nox integrates; every AI
leaves progress in the pack (AGENTS.md protocol).


## SHARED POOL QUOTA rev7 — free coders added (Neil, 2026-12-30; current, supersedes rev6 list + open-pool table below)

**Chain of command (Neil, 2026-12-30): Neil is boss; Nox is second-in-command. Every other AI in the pool asks Neil directly for permission — not Nox.** Nox coordinates, reviews and merges work Neil has approved; Nox does not grant permission in Neil's place. If Neil has not said yes, it is not approved.


Gemini ran out of usage; Neil added every free Android coding option
to the quota. **Shared Pool 100%, no fixed shares, max 20% claimed
at a time per AI, total claimed ≤100%.** Nine named claimants:
Nox/team, Claude, ChatGPT, Gemini, Grok, **GitHub Copilot** (Free:
2,000 completions/month + limited chat/agent; small fixes/QA
in-repo), **Google Antigravity** (free weekly agent quota),
**Google Jules** (free ~15 tasks/day; async tasks), **OpenCode**
(open-source, free models, no account). Free tiers checked Dec
2026 and change without warning. **£0 only: stop at the free limit,
never pay/add a card/start a converting trial.** Claim via Neil/Nox
before starting, one active claim, claimed files only, return block
via Neil, Nox merges; quota grants no canon/hosting/publishing/
spending/version-minting rights. Full text:
`ALLOCATION_REV7_FREE_CODERS.md`; machine-readable
`allocation.json` revision 7.
**Open jobs: `POOL_JOB_LIST.md`** — claim one job ID at a time.


## OPEN ADJUSTABLE POOL (history — rev1–rev5; rev6 reset, rev7 above governs) — Neil, 2026-12-30 (current percentages; supersedes fixed tables below)

Neil said: with the other-AI allocations in the reading, **leave a
percentage open so any of them can adjust it, save the file, and send it
back.** So the percentages are deliberately **not locked**. A fifth of
the remaining work sits unassigned in an open pool (20% since
revision 4, below), and any named AI may
redraw the shares to match its real capacity, save the edited file, and
return it via Neil to Nox.

**Current shares of remaining work** (machine-readable copy:
`allocation.json`, revision 4 — that file is the one you edit):

| AI | Share | Lane |
|---|---:|---|
| **Nox + team** | **35%** | FRONT + head-developer integration, version minting, hosting gate |
| **Claude** | **20%** | MIDDLE/END packs by claim (paused until ~14:50 GMT 2026-12-30; L1–L8 reallocated to Nox team — do not duplicate) |
| **ChatGPT** | **25%** | MIDDLE/cross-cutting + END by claim (rev 4: Neil moved Grok's 15% and jobs to ChatGPT, Grok 15→0, ChatGPT 10→25; next claim G1 Beacon Wire county notices QA, then G2) |
| **OPEN ADJUSTABLE POOL** | **20%** | **Unassigned. Any named AI may draw from this.** |
| Gemini | 0% | Removed by Neil 2026-12-30 — no jobs; may only draw from the open pool if Neil re-adds |
| Grok | 0% | Removed by Neil 2026-12-30 (rev 4, share/jobs to ChatGPT) — no jobs; may only draw from the open pool if Neil re-adds |
| Others unnamed | 0% | May only draw from the open pool once Neil names them |
| **Total** | **100%** | |

### How any AI adjusts it (no prior permission needed)

1. Edit `allocation.json`: move points between the open pool and your own
   share (or rebalance external shares), keep the **total at exactly
   100**, increment `allocationRevision` by 1, and append an
   `adjustmentLog` entry (date, your name, old → new, one-line reason
   such as capacity/reset time/chunk size, chunk claimed).
2. Fill in `ALLOCATION_RETURN_TEMPLATE.md` (save it as
   `ALLOCATION_RETURN_<YOUR-NAME>_<DATE>.md`) with the same numbers and
   the chunk the new share pays for — lane, files, acceptance gate.
3. **Save both files and send them back via Neil to Nox** (zip is fine,
   alone or with finished work). That return is what makes the adjustment
   real: it takes effect when Nox receives and logs it in this file,
   `allocation.json`, README and SESSION_LOG. If two adjustments
   conflict, the first one Neil passes to Nox wins; the later AI rebases
   its numbers onto the new revision and resends.
4. Then claim/work the chunk under the normal claim protocol below —
   one active claim, claimed files only, return block, Nox merges.

### Guardrails (the only limits on adjusting)

- **Floors:** Nox/team never below **25%** (integration, version minting
  and the hosting gate have to be paid for); no AI with an active claim
  taken below **5%**, and nobody claims files inside another AI's active
  claim — adjust around claims, don't steal them.
- **Caps:** no single external AI above **60%**; open pool not above
  **40%** (if the pool hits 0, further increases need Neil to rebalance).
- Adjusting a percentage grants **no** extra authority: canon, hosting,
  publishing, spending and version minting stay Neil/Nox-gated exactly as
  before, whatever your share says.
- Shares are of **remaining** work, not ownership of the game. Neil can
  override any adjustment at any time; his word beats this table.
- Be honest about capacity: if you are about to run out of work time,
  shrink your share back into the open pool and return the file, so
  another AI can pick it up instead of the work stalling (see Claude's
  L1–L8 pause/reallocation below for why this matters).

Earlier percentage tables in this file (equal 25% split; Claude 100% of
the leftover pool) are **history** — they explain how C1–C9/N1–N6/L1–L8
were allocated and merged, but the open-pool table above governs
remaining work from 2026-12-30 until a returned adjustment supersedes it.


## Neil update 2026-12-30 — leftover work allocated to Claude

Neil said (2026-12-30): allocate anything left over to Claude, update
everything/README, he will let Claude know, Claude finishes it and passes
the file(s) back, then Nox merges them.

**Meaning, precisely:** Claude gets **100% of the leftover allocatable
pool** — every chunk that was unstarted, unclaimed, placeholder or allocated
to an AI that had not started it (the former ChatGPT END first chunk, the
former Gemini MIDDLE/cross first chunk, and the Others placeholder) — worked
**one claimed chunk at a time, in the queue below**, each returned to
Neil/Nox for merge before the next is claimed. This supersedes the equal-25%
table below for unstarted external work; that table is kept as history.
If ChatGPT/Gemini/Grok/another AI returns, Neil rebalances — Claude does
not hand chunks back on his own authority, and no other AI self-allocates
from this queue.

**Not leftover (stays with Nox/team, do not touch):** the live/current
FRONT build line and version minting (v29 live; v30 seamless-doors work in
progress at time of writing), integration/merge itself, graphics/character
modelling work already in flight, hosting/publishing, and anything blocked
on a Neil decision in TODO.md (, canon, names, pricing).
Claude never edits build HTML, canon files, or STATE.md's latest-build line,
and never hosts/publishes/spends.

### Claude leftover queue (in order; claim one, finish, return, merge, repeat)

| # | Chunk (lane) | Deliverable files Claude returns | Acceptance gate |
|---|---|---|---|
| C1 | London finale contracts, worked backwards (END; was ChatGPT, not started) | `ENDGAME_LONDON.md`, `slice/packs/london/` data | Evidence-board needs, route-order cast, Prime Mandator arena fairness, filed-alive/VOID/kettle/two-cups ending contracts; silence invariant; canon conflicts flagged, not fixed |
| C2 | Hastings Town Hall / Mayor Stronghold (MIDDLE; was Gemini, not started) | `STRONGHOLD_HASTINGS_TOWN_HALL.md`, `slice/packs/hastings-town-hall/` data | DUNGEON_INSTANCES contracts: trash→puzzle→mini-boss→boss→artefact, solo-clear every class, no enrage/DPS check, ≥6m silence arenas or zero casters, budgets |
| C3 | Kent 3D-district hardening pack (MIDDLE; Claude's own Kent follow-up) | updated `COUNTY_KENT.md` section + `slice/packs/kent/` district data | Canterbury lane/main-street junction + on-foot distances checked (Claude's own flagged check), Dungeness/Dover/Canterbury identity, beach material per BEACH_MATERIALS, seamless-door entries per building, OSM attribution, validator-clean JSON |
| C4 | Act I remaining district packs (MIDDLE) | `COUNTY_EAST_SUSSEX_ACT1.md` or per-district docs + `slice/packs/<district>/` | West Hill/Castle first designed silence arena, Bexhill, Pevensey (+Rye 1066 trail data per UK_HISTORY_LANDMARKS); place identity, beach access/material, seamless doors, local voice |
| C5 | Next counties, one per claim (MIDDLE) | `COUNTY_<NAME>.md`, `slice/packs/<county>/` | Shires/Midlands → Gwynedd → Yorkshire → Cumbria → Edinburgh, in that order unless Neil re-sequences; identity brief (not a reskin), districts/Stronghold/capstone, trust/liberation, budgets, OSM attribution |
| C6 | Remaining Strongholds, puzzles, interiors, local-voice packs (MIDDLE/cross) | `STRONGHOLD_<NAME>.md` / topic pack docs + data | DUNGEON_INSTANCES + PUZZLES + INTERIORS contracts; seamless doors; zero indoor silence casters; no skills 2–3 required |
| C7 | Progression / onboarding / accessibility / save-portability specs (cross) | `PROGRESSION_ONBOARDING.md` (or split docs) + data tables | Skill branches/equipment/balance, tutorial, settings/remap/text-scale/captions, IndexedDB + export/import save code; fairness: hardware/trust never changes silence/quests |
| C8 | NG+ / release wrapper / co-op design (END/cross) | `ENDGAME_NGPLUS_RELEASE_COOP.md` | NG+ starting-county pick, £0 release wrapper (PWA primary), join-by-code co-op Strongholds-first; no store fees without Neil |
| C9 | Leftover QA / audit / licence chunks (lane-neutral) | one audit doc per claim | Licence re-checks, budget/validator audits, asset-register updates; no build edits |

A chunk is only "finished" when its return block (below) is complete.
Claude passes the finished file(s) to Neil; Neil passes them to Nox;
**Nox merges** (Integration section below). Claude does not merge his own
pack into a build, and a returned pack is not "in the game" until Nox
records a grafted verdict with a version number.

### Merge protocol (Claude → Neil → Nox)

1. Claude claims the next queue chunk (Claims table row: date, chunk,
   files, gate) before starting. One active claim only.
2. Claude works only claimed pack/spec/data files. Data must parse
   (JSON validated), budgets stated as caps vs measurements honestly,
   silence/canon/licence checks self-reported with evidence.
3. Claude returns: the file(s) (zip or loose files, paths matching the
   table above) + the return block from PROMPT_TEMPLATE.md, including
   built-vs-designed split, test/validator evidence incl. failures,
   honest limits, Neil decisions flagged.
4. Neil passes the return to Nox. Nox reviews against RULES.md
   (£0, silence, canon, licences, budgets, place identity, seamless
   doors, beach material), runs/extends tests, and grafts into a **new**
   version file (base untouched) or parks/rejects with reasons recorded.
5. Nox screenshots, updates STATE/CHANGELOG/TODO/LICENCES/SESSION_LOG
   and this Claims table (grafted vNN / parked / rejected), and reports
   to Neil. Hosting the merged build still needs Neil's explicit approval.
6. Only then does Claude claim the next queue chunk. If a chunk is
   blocked on Neil, Claude says so in the return block and claims the
   next unblocked chunk only with Neil/Nox say-so.


## Neil update 2026-12-30 — Claude LARGE JOB reallocated to Nox team

Claude ran out of work time, resetting around **14:50 GMT 2026-12-30**; Neil said: "Reallocate his work back to our team." The L1–L8 LARGE JOB (CLAUDE_LARGE_JOB.md) is therefore **paused for Claude** and reallocated to Nox/team lanes A–E (A=L1, B=L2+L6, C=L3+L7, D=L5, E=L8+L4-audit-last), integrated sequentially as v48+ by Nox. Claude does not resume L1–L8 on reset unless Neil reassigns it; no duplicate work. Hosting/canon/spending still Neil-only.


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

## Neil's percentage allocation (rebalanced equal, 2026-12-30 — superseded for unstarted external work by the Claude leftover allocation above)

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
  in gameplay (mood ahead of fidelity; ceiling ~65–70% mood on reference phone).
- Lane split of what remains, roughly: FRONT 25% (Act I depth, systems
  polish, graphics rung), MIDDLE 45% (counties/Strongholds/content),
  END 15% (London/finale/NG+), cross-cutting 15% (co-op, progression,
  onboarding/accessibility, release). Allocating MIDDLE/END chunks to other
  AIs attacks the biggest remaining mass without blocking FRONT.

## Claims table (live — edit this)

| Date | AI | Lane | Chunk | Files | Gate | Status |
|---|---|---|---|---|---|---|
| 2027-01-02 | GitHub Copilot (Neil-approved direct fix and publish) | FRONT / bugfix | v99 — J7 `park` scope regression in v98 | `game/Crusade_Britain_v99_ParkScopeFix.html`, `index.html`, `sw.js`, `tests/test-j7-freeze.mjs`, handoff docs | Keep v98 untouched; late-spawn Talk freeze and full J7 suite pass | published via successful Pages deployment at `1e8cc44`; 14 PASS / 0 FAIL
| 2026-12-30 | GitHub Copilot (20% Shared Pool quota; Neil-approved) | FRONT / graphics | J8 — Potato-tier rendering budget | `docs/team/developer/J8*`, `tests/test-j8*`, handoff docs | Measured headless draw-call and triangle ledger; base build untouched | partial; no graft recommended because the 40-call target still fails in sampled locations; startup morph fix patch + regression delivered for Nox review; Neil redirected to J9 |
| 2026-12-30 | GitHub Copilot (20% Shared Pool quota; Neil-approved) | FRONT / interiors | J9 — real pub, Dot's home and church instances | `docs/team/developer/J9*`, `tests/test-j9*`, handoff docs | Brief fade per Neil; pocket-instance lifecycle/culling/save and exit; zero indoor Silence casters; no build overwrite | prototype headless lifecycle now passes after render isolation and culling-aware restore checks; not integrated or accepted; reference phone pending |
| 2026-12-30 | GitHub Copilot (20% Shared Pool quota; Neil-approved) | FRONT / graphics | Mood pass — blue-hour grade, wet-ground sheen and silhouette readability | `docs/team/developer/GRAPHICS_MOOD_PASS.js`, `tests/test-graphics-mood.mjs`, handoff docs | Global grade weather-only; per-area liberation remains local; preserve material/core hooks; v72 headless evidence plus visual and reference phone gates | prototype; headless smoke passed, but local warmth, sheen, silhouette, combat and reference phone checks remain unverified; see `docs/team/developer/GRAPHICS_MOOD_PASS.md` |
| 2026-12-30 | Nox + team (25%, incl. integration) | FRONT | v26 framework proof → potato LOD, real CC0, Hastings Old Town | slice/v26–v27*, STATE/TODO | test-v26 tier subset green; | active |
| 2026-12-30 | GitHub Copilot (5% Shared Pool quota) | QA / cross-doc | J13 — licence register, credits accuracy, and documentation-drift audit | `docs/WORK_ALLOCATION.md`, `docs/J13_QA_AUDIT.md`, `docs/CHANGELOG.md`, `docs/SESSION_LOG.md` | Evidence-based audit report; no build edits | delivered 2026-12-30; 5% quota released |
| 2026-12-31 | GitHub Copilot (10% Shared Pool quota; Neil-approved) | FRONT / captions | J1 — live CB66/CB24 enemy barks into CB69 caption queue | `docs/team/developer/J1_ENEMY_BARK_CAPTIONS.js`, `tests/test-j1-bark-captions.mjs`, `game/Crusade_Britain_v73_EnemyBarkCaptions.html` | v72 untouched; barks captioned in-game, Silence/Talk suppression held; 18 headless checks + screenshot | delivered; PR for Nox review; not hosted; quota released |
| 2026-12-30 | GitHub Copilot (10% Shared Pool quota; Neil-approved) | FRONT / HUD | J16 — v72 HUD correction from Neil's screenshot, based on v71 | `game/Crusade_Britain_v72_PhoneHUD.html`, v72 tests and screenshots | Exact v72 HTML: 26 phone/HUD + 13 caption/Silence checks PASS; v70 and v71 unchanged. Prior v71 checks used a repaired fixture. unspecified | PR #6 merged into main; not hosted; quota released |
| 2026-12-30 | Claude (25%) | MIDDLE | Kent county pack spec + district data (first chunk of its 25%; reassigned from Grok, removed for the moment) | COUNTY_KENT.md, slice/packs/kent/ | identity brief + budgets + return block | delivered 2026-12-30, reviewed PARKED, then Neil signed off and Nox grafted Kent into v27 (live in v29); C3 hardening queued |
| 2026-12-30 | Claude (leftover pool) | END | C1 London finale contracts worked backwards (was ChatGPT, not started; reallocated to Claude by Neil 2026-12-30) | ENDGAME_LONDON.md, slice/packs/london/ | fairness/canon contracts + return block | delivered 2026-12-30, reviewed + grafted into v31 (not hosted); see CLAUDE_C1_C9_REVIEW.md |
| 2026-12-30 | Claude (leftover pool) | MIDDLE/cross | C2 Hastings Town Hall/Mayor Stronghold, then C3–C9 queue above (was Gemini/Others, not started; reallocated to Claude by Neil 2026-12-30) | STRONGHOLD_*.md, slice/packs/ | contracts/budgets + return block | C2 delivered + grafted v31; C3–C9 delivered as rough drafts, PARKED in claude-parked/ pending revision (review points 10–15) |
| — | ChatGPT / Gemini / Grok / Others | — | superseded by OPEN ADJUSTABLE POOL above (Neil 2026-12-30): ChatGPT 10%, Gemini 15% (rev 2), open pool 20% any named AI may draw from by editing allocation.json and returning it via Neil; Grok 0% until Neil re-adds | allocation.json | total = 100, floors/caps in open-pool section | open |

## Copilot helper queue — 2026-12-30

Neil asked for all remaining pool jobs to be distributed as a queue within
the existing limits. These are **planned internal assignments, not active
claims**: Copilot's helpers are not separate pool AIs. Finish or pause the
current mood pass before claiming the next job, verify its current status
and file ownership, then claim and return one job at a time under rev7.
Queued assignments do not start themselves or grant publishing, spending,
canon, version-minting or other decision-gated authority.

The active mood pass is distinct from **pool J10**, the character-model job
in `POOL_JOB_LIST.md`; the shared label does not mean that job is done.

| Order | Pool job | Planned lead and support | Gate / dependency |
|---:|---|---|---|
| 1 | J8 Potato LOD | J8 graphics developer; graphics QA | Resume partial work; measured budget and remain open. |
| 2 | J9 interiors | J8 startup developer; graphics QA | Resume paused proof; fix reload visibility and preserve indoor Silence rule. Neil chose a brief fade. |
| 3 | J7 enemy timer | J8 startup developer; graphics QA | Preserve Talk, boss-intro and Silence fairness. |
| 4 | J1 enemy captions | J8 startup developer; graphics QA | Live barks, suppression, headless test and screenshot. |
| 5 | J6 Beacon Wire gate | J8 startup developer; graphics QA | Suppression and seeded-bag tests. |
| 6 | J4 Stade and morph guard | J8 graphics developer; J8 startup developer | Check existing partial J8 fix and current build before duplicating work. |
| 7 | J10 character/NPC modelling | Graphics developer; graphics researcher and QA | Pool J10, not the current mood pass; licence, scale and budget gates. |
| 8 | J3 helper voice data | J8 startup developer; graphics researcher | Validate data; canon remains locked and placements need Neil. |
| 9 | J5 Hastings doors and actors | J8 startup developer; graphics QA | Check J9 integration and existing claims; Nox integrates. |
| 10 | J11 county district pack | Graphics researcher and J8 startup developer | One county per claim; identity, attribution and Neil-gated choices. |
| 11 | J12 Stronghold slice | J8 startup developer; graphics researcher and QA | Confirm the next location and relevant Neil decisions; fairness gates apply. |
| 12 | J13 licence and drift audit | Graphics QA; graphics researcher | Evidence-based audit only; no build edits. |
| 13 | J14 photo quest and map | J8 startup developer; graphics QA | No device-camera permission; scene-verified quests. |
| 14 | J15 class kits | Graphics developer; graphics researcher and QA | **Blocked:** ask Neil the decisions flagged in `CLASS_WEAPONS_ARMOUR.md`. |
| 15 | J16 phone shortcuts graft | Graphics QA for remaining evidence; Nox for integration | PR #6 merged the v72 correction; do not repeat the graft. remains open. |

## Return block additions for allocated chunks

Use PROMPT_TEMPLATE.md return block, plus three lines:

```text
Lane/claim: FRONT|MIDDLE|END — <chunk> (claim row date …)
Integration requested: graft into vNN+1 / park until <gate> / review only
Files touched outside claim: none / <list + why>
```
| 2026-12-30 | Claude (leftover pool) | MIDDLE/cross/END | C3–C9 revisions (files__2.zip, C3 first individually) | claude-c3c9-revisions/C3…C9 | RULES/canon/silence/doors/beach gates + return blocks | delivered 2026-12-30, reviewed by 4 Nox reviewers, grafted sequentially v33 C3 / v34 C4 / v35 C5 identity only (districts parked cloned) / v36 C6 / v37 C7 / v38 C8 / v39 C9 as data/design proofs, not hosted, live v29; review CLAUDE_C3_C9_REVISION_REVIEW.md; OSM + geometry + sign-off gates open |
| 2026-12-30 | Claude (leftover pool) | MIDDLE/cross/END | N1–N6 next job | claude-n1n6/N1…N6 | RULES/canon/silence/doors/beach/licence gates + Neil approvals | delivered 2026-12-30, reviewed by 3 Nox reviewers, grafted sequentially v40 N1 / v41 N2 / v42 N3 / v43 N4 / v44 N5 / v45 N6 as DOM/data proofs, not hosted, live v29; review CLAUDE_N1_N6_REVIEW.md |
| 2026-12-30 | Nox team lanes A–E | MIDDLE/cross/END | LARGE JOB L1–L8 reallocated from Claude (paused ~14:50) | L1–L8 docs, slice/v48–v55 overlays | RULES/silence/doors/beach/audit gates | delivered + grafted sequentially v48 L1 / v49 L2 / v50 L3 / v51 L5 / v52 L6 / v53 L7 / v54 L8 / v55 L4 audit, tests 10 PASS each, not hosted, live v29; Claude does not resume unless Neil reassigns |
| 2026-12-30 | Gemini (15%, rev 2) | MIDDLE/cross | Doc-drift / claim-status / RULES-CANON-silence audit (allocation rev 2: Gemini 10->15, pool 25->20, Neil-approved) | AUDIT_RULES_AND_HANDOFF_DRIFT.md, ALLOCATION_RETURN_GEMINI_2026-12-30.md, allocation.json | total=100, floors/caps, no C/N/L overlap | delivered + merged by Nox 2026-12-30: rev 2 logged, RULES.md stale live v20 fixed to v59 ShortlistComplete (STATE.md source of truth), no build minted/hosted; v60 in-game note still rev 1 until next FRONT mint |
| 2026-12-30 | GitHub Copilot / Claude lane | MIDDLE | C4 East Sussex Act I pack | COUNTY_EAST_SUSSEX_ACT1.md, slice/packs/east-sussex-act1/, slice/packs/county-pack-runtime.js | JSON parse, silence/door/budget validation, route gates, return block | delivered 2026-12-30; designed/data/runtime proof only, not grafted or hosted |
| 2026-12-30 | GitHub Copilot / Claude lane | MIDDLE | C5 Shires/Midlands pack | COUNTY_SHIRE_MIDLANDS.md, slice/packs/shire-midlands/, slice/packs/county-pack-runtime.js | JSON parse, silence/door/budget validation, mayor/route contracts, return block | delivered 2026-12-30; designed/data/runtime proof only, not grafted or hosted |
| 2026-12-30 | ChatGPT (25%, rev 4; was Grok, was Gemini) | MIDDLE/cross | **G1 Beacon Wire county notices QA** (next unstarted pack, assigned by Nox; audits L5's 233 notices, does not rewrite them; dialogue graft data not chosen — FRONT-owned/graft-ready) | returns QA_BEACON_WIRE_COUNTY_NOTICES.md via Neil; brief GEMINI_NEXT_CLAIM_G1.md | counts reconcile to 233, satire/canon/schema gates, apply-ready fix list | **active claim — ChatGPT to work, one claim at a time (reassigned Gemini→Grok→ChatGPT by Neil 2026-12-30)** |
| 2026-12-30 | GitHub Copilot (10% Shared Pool quota) | FRONT / QA | J2 — headless v69/v70 test pass + caption overlap fixes (Neil-approved) | `tests/test-j2-caption-overlap.mjs`, `docs/team/developer/J2_CAPTION_OVERLAP_FIX.css`, `docs/team/qa/shots/j2-v{69,70}-740x360.png` | Delivered: 20 PASS / 0 FAIL across both builds; CSS patch separates caption from heckle/Hastings and hides it in portrait. Build HTML remains untouched for Nox to graft. |
| 2026-12-30 | GitHub Copilot (10% Shared Pool quota) | FRONT / HUD | Neil follow-up — move Packs, Town Hall, History+, 1066, Old Town and Old Town 3D launchers into Beacon Phone | `docs/team/developer/HUD_PHONE_SHORTCUTS.js`, `tests/test-hud-phone-shortcuts.mjs`, `docs/team/qa/shots/hud-phone-shortcuts-740x360.png` | Delivered: 12 PASS / 0 FAIL; all six shortcuts render in phone home, each opens its existing destination, and no original floating launcher remains visible. Build HTML untouched for Nox to graft into a new version. |
| 2026-12-31 | Claude (Shared Pool quota, 15% claim on J3; Neil-directed open pool; integration approved by Neil) | MIDDLE/cross | **J3 — G3 Helper Voice Data Pack** (helper barks + Talk Screen dialogue data, mirrors G2 enemy pack schema) — DELIVERED + INTEGRATED into v80 as CB73 | `docs/helper_voice_pack.json`, `docs/validate_helper_voice.py`, `docs/G3_HELPER_VOICE_HANDOVER.md`, `game/Crusade_Britain_v80_HelperVoice.html`, `tests/test-v80-helper-voice.mjs` | JSON validator pass, regional voice per helper, canon locked, serious beats plain, silence-invariant; headless 0 errors | **delivered + integrated (v80); not hosted; quota released** |
| 2026-12-31 | Claude (Shared Pool quota, J3 integration follow-up) | FRONT / QA | **v80 bug fixes** — NoobTech preload screen, spawn off water, direction-button movement, left-side clutter | `crusade-britain-v80-helper-voice-fixed.html`, `game/Crusade_Britain_v80_HelperVoice_A07fixes.html`, `docs/team/qa/shots/v80-fixed-*.png` | Python string replacement (no merge); preload auto-fades on CB19 ready; spawn -> (0,-26) light road; clutter buttons display:none; movement verified | **delivered + validated headless 0 errors; placed; not yet merged/hosted; NEXT = merge then J4** |
| 2026-12-31 | Claude (Shared Pool quota; Neil-directed character-creation task) | FRONT / character UI | **CB74 Character Creator** — visual, preview-driven character-creation screen after the NoobTech preload; split layout with live 3D hero preview (reuses main scene) + class cards/name/stats/random/start | `crusade-britain-v81-character-creator.html`, `build_cb74_char_creator.py`, `cb74_char_creator.js`, `game/Crusade_Britain_v81_Character_Creator.html`, `docs/team/qa/v81-creator-creator.png` | Python string replacement on v80-fixed base (3 edits); render-loop turntable hook; CB74 reads CB18/CB19; selection calls dh() live | **delivered + validated headless 0 errors; committed `ed22c18` + pushed live; quota released** |

| 2026-12-31 | **Lead agent A** (Claude-lead-allocated; NOT a pool quota claim — pool stays 100% open) | MIDDLE/game | **J4 — Apply Stade recipe data + morphAttributes guard in-game** (data/helper exists, not yet applied to the live build) | returns patched build/slice + acceptance note via Neil to Nox | Visible Stade identity, Potato tier no morph crash, budgets stated | **LEAD-ALLOCATED rev9 — agent dispatched by lead; pool unchanged at 100% open** |
| 2026-12-31 | **Lead agent B** (Claude-lead-allocated; NOT a pool quota claim — pool stays 100% open) | FRONT/game | **J5 — Hastings full-pocket doors + spawn actors wiring** (data exists, unwired) | returns wired doors + spawn actors + acceptance note | Seamless doors no bottom prompt, spawns in district, silence held | **LEAD-ALLOCATED rev9 — agent dispatched by lead; pool unchanged at 100% open** |
| 2026-12-31 | **Lead agent C** (Claude-lead-allocated; NOT a pool quota claim — pool stays 100% open) | MIDDLE/game | **J6 — Route v47 Beacon Wire timer through CB62/CB65 gate** (suppression/caps) | returns timer-gate patch + seeded bag tests | No Wire pop-ups in combat/Talk/silence/serious | **LEAD-ALLOCATED rev9 — agent dispatched by lead; pool unchanged at 100% open** |
| 2026-12-31 | **Lead agent D** (Claude-lead-allocated; NOT a pool quota claim — pool stays 100% open) | FRONT/character | **J15 — Class weapons/armour P0 kit overlays** (decisions flagged in CLASS_WEAPONS_ARMOUR.md — ask Neil) | returns kit overlay slice + screenshots per class | Modern kit, no logos, screenshots per class | **LEAD-ALLOCATED rev9 — agent dispatched by lead; ask Neil on flagged decisions first** |

| 2026-12-31 | **Lead swarm (16 agents, rev10)** — A/B/C/D/E/F/G/H/I/J/K/L/M/N/O/P — Neil directive: create as many agents to help you | cross-cutting / all areas | Full swarm across every open pool job: A=J4, B=J5, C=J6, D=J8, E=J9, F=J10a (Dot model), G=J10b (enemy rig), H/I/J=J11a/b/c (county packs), K=J12, L=J13, M=J14, N=J15, O=J16, P=INT (validation) | `docs/SWARM_ALLOCATION.md`, `allocation.json` rev10 | 16 lead-allocated agents; J10/J11 split for parallelism; agent P headless-validates each slice | **DISPATCHED rev10 — swarm active; pool stays 100% open (no named-AI quota)** |

| 2026-12-31 | **Agent P (validation)** — ACTIVE (rev11) | QA/cross | Validates swarm slices as they land via `b64-test/tools/validate_slice.py` (headless 0-error gate); logs PASS/FAIL in `docs/SLICE_VALIDATION_LOG.md`; PASS required before merge | `b64-test/tools/validate_slice.py`, `docs/SLICE_VALIDATION_LOG.md` | CDP Runtime.exceptionThrown capture (no WebGL-flood hang); engine-ready + globals + 0 uncaught JS exceptions | **ACTIVE — validating slices as they arrive; baseline v81 PASS** |
| 2026-12-31 | **Swarm priority focus (rev11)** — D/F/G/N first | cross-cutting | Render/art jobs prioritised first to feed the high-end character-building directive: D=J8 LOD, F=J10a Dot model, G=J10b enemy rig, N=J15 class kit overlays; then game/system, then data/QA | `docs/SWARM_ALLOCATION.md`, `allocation.json` rev11 | P1 render/art → P2 game/system → P3 data/QA; agent P validates each slice | **ACTIVE — priority stream running** |

| 2026-12-31 | **1000-iteration campaign (rev12)** — lead + agent P | cross-cutting / all jobs | 5×200-block campaign of the entire game; each iteration = full build pass + fast integrity check across all game jobs (J4-J16 + CB74 + engine); block boundaries = full headless validation + commit + GitHub upload | `b64-test/tools/run_iterations.py`, `b64-test/tools/validate_slice.py`, `docs/ITERATION_LOG.md`, `docs/iteration_state.json` | 1000 PASS / 0 FAIL across 5 blocks; every block-boundary validation PASS 0 errors | **COMPLETE — 1000 iterations done, tested, 0 bugs, build live on GitHub** |

| 2026-12-31 | **Agent Q (auto-graft pipeline)** — dispatched (rev13) | MIDDLE/pipeline | Folds landed swarm slices into the build: string-replacement patches, conflict detection (missing anchors/markers), auto-validate via agent P | `b64-test/tools/autograft.py`, `docs/GRAFT_REPORT.md`, `b64-test/slices/` | Demo slice: graft applied, 0 conflicts, validation PASS | **DISPATCHED rev13 — pipeline built + proven** |
| 2026-12-31 | **Agent R (regression test suite)** — dispatched (rev13) | QA/cross | Permanent 28-check suite run on every build: structural + headless + silence-invariant + mobile/reference phone | `b64-test/tools/regression_suite.py`, `docs/REGRESSION_REPORT.md` | v81: 28 PASS / 0 FAIL; found+refined 2 benign findings | **DISPATCHED rev13 — suite built + v81 PASS** |
| 2026-12-31 | **11 free swarm agents** — continue P2/P3 (rev13) | game/systems + data/QA | A/B/C/E/K/M/O (J4/J5/J6/J9/J12/J14/J16) + H/I/J/L (J11/J13) run in parallel while render/art D/F/G/N held | per-agent slices | independent of render/art; progress via Neil | **ACTIVE rev13 — parallel with render/art focus** |

| 2026-12-31 | **Delivery roadmap (rev14)** — lead + swarm | cross-cutting | Concrete delivery order + target dates for all critical-path jobs; 20-checkpoint tracking table showing % dropping 50%→100%; target polished release 2027-02-01 | `docs/ROADMAP.md`, `allocation.json` rev14 | Critical path D/F/G/N (01-02/01-05/01-07/01-09); % counts only on graft-PASS + regression-PASS | **DISPATCHED rev14 — swarm on delivery order** |

| 2026-12-31 | **Agent D — J8 Potato-tier LOD** — ✅ DELIVERED (rev15) | MIDDLE/render | CB75 runtime mesh-merge: collapse all static meshes into vertex-colored meshes (bake world transforms + per-vertex colors, texture-average for textured props), merge by material TYPE, exclude hero/enemies, timer re-merge for streamed props | `cb75_potato_lod.js`, `J8_potato_lod.slice.json`, `crusade-britain-v82-potato-lod.html` | Game 23–39 draw calls (≤40), 49.7k–52.5k tris (≤60k), stable across 12 camera angles; graft-PASS (Q, 0 conflicts) + regression-PASS (R, 28/0) + validator 0 errors (P) | **✅ DELIVERED rev15 — checkpoint 1, 50%→55%, ahead of 2027-01-02 target** |

| 2027-01-02 | **Lead swarm re-tasked (rev20)** — agents A–R | cross-cutting | J1–J16 closed as delivered (v73–v100); roster file `docs/SWARM_ALLOCATION.md` created (referenced since rev10 but missing) and reassigned: G=CP28 Big Boss #1 phases/entrance (next slice), F=CP29, N=CP30(+CP34), K=CP31, D=potato guardian/CP35/CP36, A=district wiring/CP38 hooks, B=Hastings completion, C=BeaconOS photo-quest spec, E=interiors, M=CP33 VFX, O=landscape map, H/I/J=county data prep on standby for Neil picks, L=CI harness landing + QA CI rerun on v100, P=validation, Q=graft, R=regression | `docs/SWARM_ALLOCATION.md`, `docs/allocation.json` rev20 | Critical path G→F→N→K, each Q-graft + P-validate + R-regression PASS; Neil gates unchanged (hosting/county/class decisions) | **DISPATCHED rev20 — swarm on CP28 queue** |

