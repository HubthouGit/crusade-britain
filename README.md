# Crusade Britain — README for Neil, Claude and every other AI

Solo/co-op survival action RPG by **Neil** (boss, final word) /
**Noob Tech Limited**. Live build: **v59 ShortlistComplete** —
https://hubthougit.github.io/crusade-britain/ (repo
`HubthouGit/crusade-britain`). Start any session at `AGENTS.md`, then its
read order: `STATE.md → RULES.md → CANON.md → ARCHITECTURE.md →
BUILD_LINEAGE.md → TODO.md → WORK_ALLOCATION.md + allocation.json →
LICENCES.md → CHANGELOG.md → SESSION_LOG.md`.

**Team packs (30 December 2026):** see [the finalised bot-team docs for Nox](docs/team/INDEX.md) — documentation only, no game changes.
## Start here, Nox — 30 December 2026

The newest local version is **v67 HUDTidy** (**BUILT**):
[`game/Crusade_Britain_v67_HUDTidy.html`](game/Crusade_Britain_v67_HUDTidy.html).
It makes small changes to the on-screen layout of **v66 EnemyVoice**
(**BUILT**, unchanged). CB Tester signed v67 off as **PASS WITH RISKS**:
the main checks passed, but some screen elements overlap.
Nothing newer has been uploaded. The public site still runs
**v59 ShortlistComplete**. Uploading or hosting v67 is **AWAITING NEIL**.

Please read [the v67 handoff for Nox](docs/HANDOFF_v67_FOR_NOX.md) first.
It explains the changes, tests, risks and your next steps in plain language.
v68 is **PROPOSED** only and is **AWAITING NEIL**.

**Labels:** **BUILT** means in a build file. **PROPOSED** means a document,
plan or separate patch only. **AWAITING NEIL** means Neil needs to decide.

**Before any upload (Neil's standing rule, 30 December 2026):** update this
README, `docs/STATE.md`, `docs/state.json`, `docs/CHANGELOG.md`,
`docs/TODO.md` and the handoff notes for Nox. Write plainly: what changed,
what is built or only proposed, test results, open risks and what Nox needs
to do. Neil must still approve every upload and every public release.

**Locked graphics direction (Neil, 30 December 2026):** early-20th-century
British, flat caps and long coats, rainy, dramatic and painterly. The two
reference images are pending. Applying this style is **PROPOSED**; it is
not built into v67.

The document names below are in the `docs/` folder.

## OPEN ADJUSTABLE POOL — any AI may adjust the percentages (Neil, 2026-12-30)

Neil left a percentage open on purpose: the allocation is **not locked**.
Current shares of remaining work: **Nox + team 35% · Claude 25% ·
ChatGPT 30% · Gemini 5% · Grok 5% · OPEN POOL 0%** (revision 5 — Neil
split the 20% pool equally across Claude/ChatGPT/Gemini/Grok on
2026-12-30. Latest local build v67 HUDTidy (BUILT, not hosted; hosting AWAITING NEIL); live v59.
ChatGPT start: `CHATGPT_START_HERE.txt`; next claim G3 in
`CHATGPT_NEXT_WORK.md`). Total always 100%.

**Any named AI may adjust it:** edit `allocation.json` (move points
between the open pool and your share, total stays 100, bump
`allocationRevision`, log old → new + reason + chunk claimed), fill in
`ALLOCATION_RETURN_TEMPLATE.md`, **save both files and send them back
via Neil to Nox**. No prior permission needed. The adjustment takes
effect when Nox receives and logs it; first returned wins on conflict,
the later AI rebases and resends. Floors: Nox/team ≥25%, anyone with an
active claim ≥5% and their claimed files are not to be taken. Caps: one
external AI ≤60%, open pool ≤40%. A bigger share grants no canon,
hosting, publishing, spending or version-minting rights — Neil is boss,
Nox integrates, always. Full protocol: `WORK_ALLOCATION.md` § "OPEN
ADJUSTABLE POOL". If you are running out of work time, shrink your share
back into the pool and return the file so someone else can pick it up.

## Claude: the leftover work is yours (Neil, 2026-12-30 — history; see open pool above for current shares)

Neil allocated **anything left over to Claude**: 100% of the leftover
allocatable pool — every unstarted/unclaimed/placeholder external chunk
(the former ChatGPT END, Gemini MIDDLE/cross and Others work). Work the
queue in `WORK_ALLOCATION.md` **one claimed chunk at a time, in order**,
finish it, pass the file(s) + return block back via Neil, and **Nox
merges** each chunk into a new build version before you claim the next.

Queue: **C1** London finale contracts (`ENDGAME_LONDON.md`,
`slice/packs/london/`) → **C2** Hastings Town Hall/Mayor Stronghold →
**C3** Kent 3D-district hardening (Canterbury lane/main-street junction
and on-foot distances, beach material, seamless doors) → **C4** Act I
packs (West Hill/Castle, Bexhill, Pevensey/Rye) → **C5** next counties
one per claim (Shires/Midlands, Gwynedd, Yorkshire, Cumbria, Edinburgh)
→ **C6** remaining Strongholds/puzzles/interiors/local-voice packs →
**C7** progression/onboarding/accessibility/save-portability →
**C8** NG+/£0 release wrapper/co-op design → **C9** leftover
QA/audit/licence chunks. Full deliverables + acceptance gates:
`WORK_ALLOCATION.md` § "Neil update 2026-12-30".

Merge protocol: claim the chunk in the WORK_ALLOCATION claims table
before starting → work only claimed pack/spec/data files → return
file(s) + the `PROMPT_TEMPLATE.md` return block (built vs designed,
validator/test evidence incl. failures, honest limits, Neil decisions
flagged) via Neil → Nox reviews against `RULES.md`, grafts into a new
version (base untouched) or parks/rejects with reasons, screenshots,
updates the handoff docs, reports to Neil. A pack is not "in the game"
until Nox records a grafted verdict with a version number. Hosting a
merged build always needs Neil's explicit approval.

Not yours: the FRONT build line/version minting (Nox/team; v59 live),
integration itself, in-flight graphics/character-modelling work, canon
files, hosting/publishing, spending, and Neil-blocked decisions in
`TODO.md`. ChatGPT/Grok shares and the 20% open pool are in the
open-pool section above — any named AI may adjust `allocation.json`,
save it, and send it back via Neil.

Hard rules for everyone: £0 only, canon locked, silence fairness
invariant (`RULES.md`), never overwrite a build, licence-check before
downloading anything, headless tests are smoke tests — Neil's Samsung
A07 phone verdict is the gate for feel/performance.

> **Allocation rev6 (Neil, 2026-12-30): RESET — Shared Pool 100%; Nox/Claude/ChatGPT/Gemini/Grok quota claim max 20% each. See docs/ALLOCATION_REV6_SHARED_POOL.md. Latest local v68 SharedPool, live v59.**
