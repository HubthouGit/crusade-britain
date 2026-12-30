# QA — Beacon Wire county notices (G1)
Date: 2026-12-30 | Reviewer: ChatGPT | Status: RETURNED FOR REVIEW — changes/graft gates open
Scope: docs/v51-l5-beacon-wire-notices-overlay.txt, SHA f981b1788276562b4235b7cef06c9980a757ba1b; L5_BEACON_WIRE_NOTICES.md; BEACON_WIRE_SOCIAL.md; RULES.md; CANON.md; uploaded v64 embedded v47.
No notices rewritten. No repository/build/canon/hosting changes. Apply-ready recommendations below are for Nox, not patches applied.

## Verdict
Counts and standalone schema: PASS. Integration, grey delivery, canon geography, serious ending and satire sign-off: HOLD. Do not treat validator green as approval to graft.

## Independent evidence
Executed exact GitHub overlay source as CommonJS in a JavaScript isolate (not Node CLI). Returned counts and validator: ok true, 0 errors.
- 150 county notices, 15 in each of 10 counties.
- 32 leaders, 4 support and 4 negative in each act.
- 3 Prime Mandator, 48 player lines; total 233.
- 233 unique IDs and 233 unique texts, independently counted.
- Kent liberation fire returned 3; forced unfiltered seeded bag returned 32 distinct draws then null.
- Source exports 15 fixed county slots; reviewed all 150 county text outputs and 32 leader rows; Mandator and player structures reviewed in source. No edits.
- Did not independently run node --check, browser/phone, integrated v64 regression, or all original author tests. Source doc reports those standalone tests; do not conflate with this run.

## Findings / apply-ready list

### P1 — Grey delivery contract contradicts embedded v47
All 30 county official-badge notices set grey='passes'; all 32 leaders and 3 Mandator notices likewise. But uploaded v64 embedded v47 post() only passes official/world badges and queues everything else; its deliver() unconditionally sets sentWhileDark to false when post passes, and fire() only traverses v47 AUTHORED, not CB51 notices. CB51.fire is separate and deliver returns post(n)||n, which can mask a queued null. Thus metadata is not enforced by v47 and queued versus delivered cannot be inferred from return. Rota holds are plausible, but grey official/world behaviour must be demonstrated, not assumed.
Recommendation: Nox add adapter/graft contract with explicit delivery/queued status, correct sentWhileDark on allowed dark broadcasts, event routing and idempotency. Test 30 official + 32 leader + 3 Mandator dark delivery; 120 nonofficial county notices queue as intended; flush once; no duplicate on repeated hooks. Keep v47 base intact.

### P1 — Parody roster and canon proposal gate
All 32 pool rows use fictional-looking authors and PARODY/world metadata, but the roster includes close real-world name/country mappings. L5 says v47 roster matching; embedded v64 roster must be compared explicitly before graft. No UK PM or monarch present. Party-term scan is narrow; absence of banned strings is not proof of no real quotes, slogans or likenesses. No artwork in this pack. The source design labels §2B canon locked proposal. Do not promote its wording to canon without Neil. Recommendation: explicit roster ID/stance/camp diff and human release review for all 32, no real assets/quotes/party branding; record approval or reject/park. No claim of legal clearance.

### P1 — Finale quietness not enforced
Mandator finale asks to file last page; London hold-void declares final file VOID. Player finale includes two-cups references, and London county liberation declares whole London in colour. Design calls for serious ending plain, world noise stops, two cups at home; canon says colour returns per freed area only, final villain filed alive and two cups home. Generic county event is not a finale timing contract. Recommendation: bind London county completion only after actual per-area liberation, suppress optional world pop-ups at serious beats and after finale, preserve final home quiet; keep Prime Mandator's three posts separate from county official notices. Verify event order and no premature all-Britain colour.

### P1 — Helper placements and geography not canon-verified
Pack assigns Dot Hastings, Mags Kent, Old Ken Kenilworth, Tomos Caernarfon, Priya York, Jess Carlisle, Finn Edinburgh, Sal Poole, Ruth St Ives. CANON locks Dot→Sal→Priya→Ken and Finn early Act II; names are not proof of these placements. L5 itself flags placements as proposal. Kenilworth canal references, Kent granary Stronghold, and other local Strongholds/landmarks are authored but not verified against county/Stronghold packs or real geography. Recommendation: compare each county with signed-off county packs, rescue order and named helper locations; flag mismatches to Neil/Nox, do not silently rewrite. Confirm actual local leads and landmark identity.

### P2 — Rumour proof and discovery not encoded
10 planted notices mention witness photo in prose; 10 true rumours claim leads. No explicit evidence IDs, discovery route IDs, or proof flags in notice schema. London planted fog notice says lamps were lit rather than explicitly naming a witness photo. Recommendation: add graft-side mapping for every true lead to independent discovery and every planted rumour to witness-photo proof; verify photo quests exist, are optional, and cannot block progress. Don't count prose as test evidence.

### P2 — Seed, eligibility and persistence contract
worldReaction filters only future acts (allows earlier acts), family and stance; minTier is populated but not checked. Cooldown is two calls unless force. No persisted seed/draw state in pack; v47 separate timer in uploaded build calls its own worldReaction every 120 seconds at 35%, potentially independently of G1. Recommendation: one owner for fixed and random world reactions; route through eligible story events only, suppress combat/Talk/silence/serious beats, persist seed + remaining/drawn IDs + cooldown; test no repeat after reload, no double timer, act/tier/family/stance policy, muting only removes flavour. Clarify earlier-act eligibility with Nox; do not assume exact-act policy.

### P2 — Structural validator gaps
validate() checks IDs, selected fields, enums, interrupt false, parody tags, banned terms, slot counts, pool balance and player line ranges. It does not verify all required schema fields, unique text, triggerMeta.batch/grey, expected county trigger/slot metadata, author voice, no real quote/likeness, or minTier eligibility. Independently found 233 unique texts. Recommendation: add explicit assertions for all these, and negative fixtures proving validator catches wrong grey, duplicate text, wrong slot trigger, and malformed tags.

### P2 — Local voice and repetition
All county rows have unique text but share repeated scaffolding (lamps, queue, tide board, kettle, filing). Cornwall uses 'Dreckly' in a way that reads as reversing its usual sense; Welsh voice mostly English with Croeso; Yorkshire/Edinburgh use local terms but helper identities remain pending. No evidence of phonetic caricature. Recommendation: local voice review against LOCAL_VOICE_LANDMARKS and county briefs; preserve satire at power/procedure, not locals or accents. No rewrite supplied.

### P2 — Source location/document drift
G1 handoff explicitly points to docs/v51-l5-beacon-wire-notices-overlay.txt. L5 doc claims slice/v51-l5-beacon-wire-notices-overlay.js; exact v47 slice path returned 404 through GitHub connector/web, but embedded v64 copy was inspectable. Treat docs text as audited source, not proof slice asset matches. L5 header says latest v47/live v29; STATE and handoff say latest local v64/live v59. Recommendation: Nox verify intended overlay path and byte identity before graft; update stale header through owner. No repository change made.

## Acceptance checklist for Nox
1. Verify source path/hash and exact v47 roster/contract.
2. Fix or explicitly accept grey delivery, event wiring, duplicate handling and random scheduler ownership.
3. Verify county helper/Stronghold/rumour mappings against signed county data; Neil decides canon-adjacent conflicts.
4. Enforce serious-beat silence and finale quiet; no premature global colour.
5. Extend validator and run standalone plus integrated tests, including RULES silence regression and actual phone gate as applicable.
6. Record pass/fail, screenshot evidence and unverified items in handoff. G1 is review-only; no build minted.

## Return block
Lane/claim: MIDDLE/cross — G1 Beacon Wire county notices QA, assigned ChatGPT rev4.
Integration requested: review only / park pending P1 gates; no direct graft.
Built: QA report and independent standalone count/uniqueness/draw checks.
Designed-only: proposed integration assertions and fix list.
Files returned: QA_BEACON_WIRE_COUNTY_NOTICES.md.
Files touched outside claim: none. Repository, build, canon, hosting untouched.
Evidence: exact source SHA above; JavaScript isolate output 233 total, 233 IDs, 233 texts, validator 0 errors, Kent fire 3, forced bag 32 then empty. Embedded v64 v47 post/deliver/fire inspected.
Honest limits: no Node CLI, no browser/phone test, no independent full roster/legal/landmark sign-off, no integrated CB51 test. Findings requiring graft are risks/contract mismatches, not claims of runtime failure after integration.
£0; no external assets or downloads. Canon locked.
Next: Nox review via Neil; G2 remains queued until G1 returned.
