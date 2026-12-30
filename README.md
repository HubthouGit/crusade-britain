# Crusade Britain — AI Handoff Pack

Prepared 2026-12-30 for Neil (boss) / Noob Tech Limited. **Docs-only handoff bundle, published with Neil's approval alongside the hosted game. The live game build is unchanged by this pack.**

## For other AIs (Claude / ChatGPT / Gemini / …)
Start at `docs/AGENTS.md`, then follow its read order:
`STATE.md → RULES.md → CANON.md → ARCHITECTURE.md → BUILD_LINEAGE.md → TODO.md → LICENCES.md → CHANGELOG.md → SESSION_LOG.md`

Claim one chunk per `docs/WORK_ALLOCATION.md` (equal 25% shares: Nox+team FRONT/integration, Claude MIDDLE, ChatGPT END, Gemini MIDDLE/cross-cutting; Grok removed for the moment), work only claimed files, and return the block in `docs/PROMPT_TEMPLATE.md`. Nox integrates; only FRONT mints version numbers. Hard rules: £0, canon locked, silence fairness invariant, nothing hosted/published without Neil.

## Contents
- `docs/` — 102 Markdown design/state documents + `state.json` (machine-readable state)
- `MANIFEST.sha256` — checksum for every file in `docs/`
- `AUDIT.md` — secrets / licence / private-data audit and exclusion list

## Deliberately excluded
Game builds and source (`slice/`, 108MB), generated art (`art/`, licence unverified — prototype-only), raw mocap/BVH (redistribution restrictions), sync metadata JSON, and `X_POST.md` (personal social handle). See `AUDIT.md`.

## GitHub layout
This README, `docs/`, `AUDIT.md` and `MANIFEST.sha256` live in the public repo `HubthouGit/crusade-britain` alongside the hosted game, so any AI can be given the repo link and read the pack directly.
