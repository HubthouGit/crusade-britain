# Crusade Britain — G2 Enemy Voice Data Pack
2026-12-30 | ChatGPT | Return via Neil to Nox
Status: DATA BUILT AND VALIDATED; NOT GRAFTED. Canon locked.
Allocation revision 4: ChatGPT 25%; £0.

## Files
- enemy_voice_pack.json: machine-readable original authored draft.
- validate_enemy_voice.py: Python standard-library structural validator.
- test_results.txt: independent execution output.
- G2_HANDOVER.md: integration instructions and limits.

## Counts
42 low-level barks (7 factions × 6), 4 boss introductions, 3 hero responses.
49 distinct dialogue records. Low-level address modes: {'weaponised': 15, 'none': 24, 'echo': 3}. Boss intros: 3 weaponised, 1 none.
Factions: caseworker, heckler, enforcer, binder, mayor, zombie, war captain.
Bosses: Queue Warden, Castle Binder, Deputy Registrar, Prime Mandator.
Prime Mandator has no sarcastic endearment and no generic hero response/choice.

## Integration contract (designed, not implemented)
1. Low enemies: bark only, never pause or cutscene. No bark during protected telegraph, active serious beat, Talk Screen, or finale. Caption all displayed barks.
2. Boss intros: pre-fight only, skip-to-fight, >=1s grace; no combat, summons, damage or silence during intro. Hero choices voice only; identical gameplay state. Prime Mandator stays plain.
3. Weaponised: maximum one per enemy per encounter. Proposed 12s per-enemy and 4s global cooldown; seeded no-replacement shuffle bag. Persist encounter-scoped draw/cap state through reload; Nox owns save adapter. Reset only on actual new encounter, not wipe/reload. Echo is not weaponised and must not consume weaponised quota.
4. Wrong-region briefing: placeless officials, deliberate duck/pet misuse flagged; no inferred local identity. Do not apply to local allies. Regional authenticity remains human review.
5. Hero plain/dry/ignore variants equal outcome. Familiar address Reduced should suppress optional weaponised stranger terms, not fairness cues; preserve authored boss story only if approved by Nox. This is a proposed setting mapping, not implemented.
6. Serious suppression must be scene-owned, not a global permanent mute. Binder cue is host-owned and never replaced, ducked or delayed by voice. Existing silence mechanics remain unchanged.
7. No audio assets. Text and captions only; host may render procedural voice separately if already supported. No external download or licensing dependency.

## Honest limits
Python validator executed locally, not Node, browser, phone or v65 runtime. Validator tests schema/policy examples; it does not prove host timing, seeded bag behaviour, save integration, accessibility rendering, real-world dialect authenticity or legal sign-off. Lines are original drafts informed by project docs; no real-world source research or quote clearance claimed. No GitHub write, HTML change, hosting or canon edit. No claim of runtime integration.

## Outstanding G1 flags (not decided)
- Parody leader roster/legal sign-off remains open per docs/CHATGPT_G1_REVIEW.md.
- Helper placement/geography mismatches remain open; canon summary names Dot Dover, Sal Whitby, Priya York, Old Ken Kenilworth, Jess Carlisle, Tomos Swansea, Finn Oban, Ruth Kendal. County G1 source placements were flagged; no county pack re-audit performed in G2. Nox/Neil to reconcile.
- STATE and BUILD_LINEAGE contain older contradictory entries; explicit handoff and latest STATE appended entry identify v65 local and v59 live. No edits.

## Return block
Built: JSON data, Python validator, 12 passing unit tests, handover.
Designed only: runtime selection, cooldown, save, cue protection, caption/setting adapters.
Files touched outside claim: none.
Cost: GBP 0.
Next: Nox review and integration into a new version; Neil approval for hosting/canon.
