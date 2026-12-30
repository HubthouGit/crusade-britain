# GEMINI_CONTRACT_QA_REVIEW.md — Gemini Contract & QA Pack, reviewed by Nox

**Reviewed:** 2026-12-30. **Source:** `~/workspace/user/files/Gemini_Contract___QA_Pack_for_Nox.md`
(Gemini, MIDDLE/cross-cutting, via Neil). **Lane:** docs/package only — no build
HTML, `STATE.md`, `state.json`, `CHANGELOG.md` or `SESSION_LOG.md` edited in
this review (a parallel FRONT worker is building v62; latest local build is
**v61 DialoguePub**, live hosted build remains **v59 ShortlistComplete**).
£0, canon locked, nothing hosted/published.

## Verdict in one line

**Accepted as a cross-check summary. Not grafted, and NOT G1 completion.**
The boss contract is substantially correct against existing rules; the Wire
checklist is directionally correct but incomplete against v47/v51; neither
part contains the counts/IDs/fix list G1 requires. G1 stays open (see §4);
next work is sequenced in `GEMINI_NEXT_WORK_G2.md`.

---

## 1. Boss-intro & endearment contract vs existing dialogue rules

Checked against `ENDEARMENT_DIALOGUE.md` §3A/§4/§4A, `NPC_CUTSCENE.md`
§1.5, `DIALOGUE_GRAFT.md`, and the grafted validator in
`slice/v61-endearment-dialogue-overlay.js` (`CBDialogue`, save
`cb61-dialogue-v1`, prototype regressions 88+14 PASS per `STATE.md`).

### Correct (matches canon/rules as written)

- Low-level enemies: `cutsceneAllowed:false`, bark-only — Neil's tier rule.
- Zombie address `echo-only` — §3A (stolen word, never sarcasm of their own).
- Mini/big bosses: `phase:"pre-fight"`, skip allowed, skip preserves
  identical arena state, `exitGraceSeconds:1.0`, silence telegraph inactive
  during intro — §4A fairness contract points 1–3, 5.
- Prime Mandator: no sarcastic endearment, false-reassurance only — §3A/§4A.6.
- All three contracts (Queue Warden mini, Castle Binder mini, Prime Mandator
  big): tiers match the three authored `BOSS_SCENES` in the v61 overlay;
  `lineCapChars:90`, `choiceCountRange:[2,3]`, `choiceMaxChars:64` match
  §4 scene grammar exactly.
- `canonLocked:true`, `costGbp:0` — correct framing, no canon change proposed.

### Fixes needed before this could be data (naming/ambiguity, not canon)

1. **`presentation:"boss-intro-cutscene"` is the wrong enum.** Existing data
   and validator use `presentation:'boss-intro'` (tiers: talk / boss-intro /
   bubble / bark). As written, `CBDialogue.validateScene` would reject every
   contract ("presentation does not match tier"). Rename, don't fork the enum.
2. **`maxWeaponisedPerEncounterDraw:1` is ambiguous/stricter than the rule.**
   §3A rule 2 and the overlay cap is **max 1 weaponised term per enemy per
   encounter** (shuffle-bag + cooldown). "Per encounter draw" could be read
   as 1 across the whole encounter for all enemies. Restate as
   `maxWeaponisedPerEnemyPerEncounter:1`.
3. **`choicesMayMutate:[]` is vaguer than the enforced rule.** §4A.4: boss
   choices are argument/flavour only — no buff/debuff/damage/quest/trust/
   warmth/silence/exit effects (validator effect allowlist). Name the
   forbidden effect keys; an empty array alone doesn't tell an author that
   tone/reaction differences *are* allowed and expected.
4. **Prime Mandator absolute ban is a tightening, flagged not faulted.**
   §3A allows one authored finale "my dear" beat *if Neil approves it*, never
   a bark pool. Gemini's `sarcasticEndearmentAllowed:false` would block even
   that. Safer default; Neil decides if he ever wants the exception — do not
   silently relax it.

### Gaps (rules the contract omits — validator already enforces these)

- No `addressMode` tagging (`sincere|weaponised|echo|none`) and its
  rejections: enemy sincere rejected, ally weaponised needs `betrayal:true`,
  banned/rationed terms checked in lines, hero lines *and* reactions.
- No serious-beats-plain rule (Mags/two cups/Queue core/mayor climax;
  mayor drops syrup when losing), no gendered/age/class/accent-mockery ban,
  no "never during silence telegraph audio cue" (taunt never masks fairness).
- Boss fairness incomplete: single pause owner; no damage/projectiles/
  summons/silence countdown during scene; intro never casts or
  pre-telegraphs Silence (first cast only after exit grace + honest 0.9s
  ring, 0 HP, main weapon/skill 1/potion always work, skills 2–3 lock 2.0s);
  grace is a **range** in the validator (1000–3000ms), not exactly 1.0s;
  ≤3 lines; seen-flag/retry instant-skip; arena positions reset to authored
  starts; boss bar/tracker after fade.
- Hero side missing entirely: hero spoken line in full, NPC reaction per
  tone (warm/plain/dry), call-out choices ("Don't sweetheart me"), class
  flavour equal-outcome, polite exit on quest offers (talk tier).
- Roster incomplete: Deputy Registrar and mayors-as-bosses are mini/big-boss
  tier (§4A) with no contract; Vault Registrar (Stronghold boss, name
  provisional per `CANON.md`) has **no authored intro yet** (`DIALOGUE_GRAFT.md`)
  — this is the real content gap, picked up in G2.
- **The pack file does not exist.** `slice/packs/dialogue/boss_intro_contracts.json`
  is a proposed path; the JSON arrived inline in the .md only. Nothing was
  written to the repo by Gemini (stated honestly in their §3), no schema
  runner executed. So: designed-only, and largely a restatement of a
  validator that already ships in v61. Value = independent cross-check;
  graft value = nil until the enum/cap fixes above are applied. Nox will not
  add a second contract file that duplicates `CBDialogue` rules and can drift.

## 2. Beacon Wire checklist vs v47 / v51

Checked against `BEACON_WIRE_SOCIAL.md` §2A–§2B/§4/§6, `L5_BEACON_WIRE_NOTICES.md`,
`slice/v47-beacon-wire-overlay.js` (`CBWire`: 10-notice leader pool, seeded
shuffle-bag) and `slice/v51-l5-beacon-wire-notices-overlay.js` (`CB51`:
233 notices = 150 county + 32 leader + 3 Mandator + 48 player, validator ok).

### Correct

- Parody fields `kind:"parody"`, `badge:"world"`, `stamp:"PARODY"`,
  `leaderId`, `stance`, `camp` — required by §6 and enforced by both
  validators (stance/camp must match the v47 roster; camps never flip —
  backers back, opponents oppose, Neil's direction).
- Suppression gates: no leader pop-ups during combat, Talk Screens, silence
  telegraphs or serious beats — §2B.3/§4 ("never interrupt" is binding).
- Cadence in principle: per-session cap, cooldown, minimum story-beat gap,
  seeded non-repeating bag draws — §2B.2/§2B.4.
- No gameplay leverage: zero quest gates, stat buffs/debuffs or silence-rule
  overrides — §2B.5/§6 fairness. Correct as far as it goes.

### Incomplete / imprecise (a graft test built only from this checklist would miss defects)

- **Missing required parody fields:** `badgeText:'fictional leader — not a
  real account'` and plain-words `stanceTag` (Backs/Against the resistance)
  — enforced in v51's validator, absent from Gemini's list. Note v47 itself
  has **no** `badgeText`/`stanceTag` (grep: 0 hits) — a real v47↔v51 drift
  the checklist should have caught and G1 must itemise.
- **Missing base schema:** `id/author/text/area/trigger/kettle/passOn` plus
  county `county/slot/triggerMeta{batch,interrupt:false,grey}` and pool
  `pool{act,family,minTier}`; `stance` enum is `support|negative`.
- **Cadence numbers omitted:** ~35% chance per eligible moment, pity by the
  third eligible moment, ≤1 leader pop-up per district session **and** per
  ~20 minutes, minimum **2** story beats between posts (v47/v51 cooldown=2),
  camp-balanced/alternating bag, fixed big-beat posts sit **outside** the bag,
  eligible moments are liberation/quest/artefact/Stronghold/travel/trust only.
- **Batching/grey behaviour omitted:** big-news batching (one bundle, kettle
  caption, amber dot max intrusion), Official/world pass in grey, rota holds
  dark and flushes "sent while you were dark", muting World rota loses
  flavour only.
- **No-leverage list too short:** also never gates helpers or loot; rumour
  leads always have a non-Wire discovery route; disproving opponent claims
  earns at most capped trust; backer offers are flavour/rumour/photo prompts.
- **Satire guardrails absent:** no factual allegations, real quotes,
  likenesses, party names or banned terms (v51 banned-term scan); joke target
  is pomp/filing/posting style; Mandator exactly 3, serious beats plain,
  two-cups ending left quiet; roster review at release.
- **No evidence:** zero notice IDs, zero counts. Nothing in the pack
  reconciles 150+32+3+48=233, checks 10 counties × 15 slots, uniqueness,
  voice/place, rumour-true/planted marking, liberation three-beat, or the
  6 beats × 4 classes × 2 player lines. That is the G1 job (see §4).

## 3. Stale blockers — verified current state

Gemini carried over four blockers. Checked 2026-12-30:

| Blocker as stated | Verified state |
|---|---|
| `RULES.md` live-build text (`v20` vs `v59`) | **STALE — already fixed.** `RULES.md` now reads "Live build is v59 ShortlistComplete — `STATE.md` is the source of truth"; no `v20` string remains in the file. Fixed by Nox 2026-12-30 when merging Gemini's own drift audit (`AUDIT_RULES_AND_HANDOFF_DRIFT.md` §A). Gemini re-flagged their own fixed item — drop it. |
| `art/` prototype licence verification | **Still open, correctly carried.** `LICENCES.md`: generated `art/` images (embedded v16), no licence record, prototype-only, do not ship further until cleared. |
| Potato tier LOD / `morphAttributes` debt | **Still open, correctly carried.** `STATE.md` known fails: Potato 55 calls/~124k tris vs 40/60k target; merged-mesh LOD decimation still needed. FRONT/Nox lane, not Gemini's. |
| Neil's final hosting/phone verdicts | **Still open, and moved on.** Live = v59 (Neil-approved hosting); latest local = v61 DialoguePub (unhosted), v62 in progress by a parallel FRONT worker. Neil's A07 verdict + per-build hosting approval pending for v61 (and v62 when it lands). Nothing in this pack changes that gate. |

Extra drift spotted while reviewing (for Nox's next docs pass, **not** Gemini
blockers, and not edited here to avoid parallel-worker conflicts):
`ALLOCATION_RETURN_TEMPLATE.md` still shows revision-1 shares (Gemini 10 /
open pool 25) — current is revision 2 (Gemini 15 / pool 20, total 100);
`TODO.md` still lists the dialogue graft as un-grafted with "tests 50 PASS"
— it grafted in v61 (88+14 prototype regressions). Gemini: use the rev-2
numbers in the enclosed `allocation.json`, not the template's example row.

Gemini's honest-limits section is accurate and welcome: no repo writes, no
schema runner, no headless/phone tests claimed. That honesty is why this
pack can be trusted as a summary — and why it cannot be signed off as QA.

## 4. G1 decision — NOT complete; this pack is a partial

G1 (`GEMINI_NEXT_CLAIM_G1.md`) requires `QA_BEACON_WIRE_COUNTY_NOTICES.md`
with counts and notice IDs as evidence: coverage/grammar reconciling to 233,
schema, satire guardrails, voice/place, player lines, and a severity-ranked
apply-ready fix list (`id — problem — proposed replacement text`).

This pack delivers a 4-bullet checklist summary of the *rules* the audit
should test. It audits **zero of the 233 notices**. Therefore:

- **G1 remains Gemini's one active claim.** This pack is filed as a
  G1-partial (checklist draft + boss-contract cross-check), not a return.
- **G2 is assigned now but queued**: it starts only when the full G1 audit
  is returned via Neil and Nox logs it (one active claim rule,
  `WORK_ALLOCATION.md`). Full sequencing in `GEMINI_NEXT_WORK_G2.md` and the
  plain-text `GEMINI_NEXT_WORK.txt` / `Crusade_Britain_Gemini_Next_Work.zip`.
- No allocation change: Gemini stays 15% (rev 2), open pool 20%, total 100.
  Adjust only via `allocation.json` + return sheet if capacity changes.

*The Mandate files. The rota checks the filing. Kettle's on.*
