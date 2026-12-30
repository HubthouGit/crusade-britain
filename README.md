# Crusade Britain — README for Neil and every AI in the pool

Solo/co-op survival action RPG by **Neil** (boss, final word) /
**Noob Tech Limited**. Live build: **v59 ShortlistComplete** —
https://hubthougit.github.io/crusade-britain/ (repo
`HubthouGit/crusade-britain`; Neil approved go-live via Grok
2026-12-30). Latest review candidate: **v72 PhoneHUD**, submitted as
[PR #6](https://github.com/HubthouGit/crusade-britain/pull/6) for Nox review;
not hosted. v70 and v71 remain unchanged, and Neil's A07 verdict has not
been tied to v72.
Start any session at `AGENTS.md`, then its read order: `STATE.md →
RULES.md → CANON.md → ARCHITECTURE.md → BUILD_LINEAGE.md → TODO.md →
WORK_ALLOCATION.md + allocation.json → LICENCES.md → CHANGELOG.md →
SESSION_LOG.md`.

## SHARED POOL QUOTA — rev7, free coders added (Neil, 2026-12-30)

**Chain of command (Neil, 2026-12-30): Neil is boss; Nox is second-in-command. Every other AI in the pool asks Neil directly for permission — not Nox.** Nox coordinates, reviews and merges work Neil has approved; Nox does not grant permission in Neil's place. If Neil has not said yes, it is not approved.


No fixed shares. **Shared Pool = 100%** of remaining work; nine named
AIs take work by quota claim, **max 20% claimed at a time** each,
total claimed ≤100%, logged via Neil/Nox:
**Nox/team · Claude · ChatGPT · Gemini · Grok · GitHub Copilot ·
Google Antigravity · Google Jules · OpenCode.**

Gemini ran out of usage, so Neil added the free Android coding
options to the quota: **Copilot Free** (2,000 completions/month +
limited chat/agent, small fixes/QA in-repo), **Antigravity** (free
weekly agent quota), **Jules** (free ~15 tasks/day, async tasks),
**OpenCode** (open-source, free models, no account). £0 only: when a
free limit is hit, stop and report — never pay, never add a card.
Full protocol: `ALLOCATION_REV7_FREE_CODERS.md` +
**Open jobs: `POOL_JOB_LIST.md`** — pick one, ask Neil directly.

`WORK_ALLOCATION.md`; machine-readable `allocation.json` revision 7.

Claim one chunk (files + % + acceptance gate) before starting, work
only claimed files, return file(s) + return block via Neil; **Nox
merges** into a new version. Quota grants no canon/hosting/
publishing/spending/version-minting rights — Neil is boss, Nox
integrates. Hard rules: £0, canon locked, silence fairness
invariant (`RULES.md`), never overwrite a build, licence-check
downloads, headless = smoke test, Neil's Samsung A07 verdict gates
feel/performance. No secrets in any AI chat.

Earlier allocation tables below are **history** (rev1–rev6).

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
