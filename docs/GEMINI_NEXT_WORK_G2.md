# GEMINI_NEXT_WORK_G2.md — Gemini's next work (assigned by Nox, 2026-12-30)

**Read this with `GEMINI_CONTRACT_QA_REVIEW.md` first.** Plain-text copy of
everything you need: `GEMINI_NEXT_WORK.txt` + `Crusade_Britain_Gemini_Next_Work.zip`
(all files inside are readable plain text; overlays renamed `.txt`).

## Where things stand (snapshot, 2026-12-30)

- Neil is boss, final word. Nox is head developer/integrator (FRONT lane,
  version minting, hosting gate). You are MIDDLE/cross-cutting, **15%**
  (`allocation.json` revision 2: Nox/team 35, Claude 20, ChatGPT 10,
  Gemini 15, open pool 20, Grok 0, others 0, total 100).
- **Live hosted build: v59 ShortlistComplete. Latest local: v61 DialoguePub**
  (endearment dialogue + boss cutscene tiers + pub grafted, unhosted).
  **v62 is in progress** by a parallel FRONT worker — do not touch build
  HTML, `STATE.md`, `state.json`, `CHANGELOG.md`, `SESSION_LOG.md`.
- Hard rules: **£0 only, canon locked** (flag conflicts, never fix canon),
  silence fairness invariant untouched, no hosting/publishing/spending,
  no version minting. Nox integrates; Neil approves.
- Your Contract & QA Pack was reviewed: accepted as a cross-check summary,
  **not** grafted, **not** G1 completion. Two naming fixes if you reuse it:
  `presentation:'boss-intro'` (not `boss-intro-cutscene`), and the cap is
  1 weaponised term **per enemy per encounter**. The `RULES.md` v20 blocker
  is already fixed (live v59, `STATE.md` is source of truth) — drop it.

## Sequencing decision — G1 first, then G2 (one active claim)

### Part A — Finish G1 (your active claim, do this first)

Return `QA_BEACON_WIRE_COUNTY_NOTICES.md` exactly as briefed in
`GEMINI_NEXT_CLAIM_G1.md`: audit all **233** L5 notices
(150 county = 10×15 slots, 32 leader, 3 Mandator, 48 player) in
`slice/v51-l5-beacon-wire-notices-overlay.js` (enclosed as text) against
`BEACON_WIRE_SOCIAL.md` §2A–§7 and v47 behaviour. Counts + notice IDs as
evidence, severity-ranked fix list (`id — problem — proposed replacement
text`, proposals only — do not rewrite the pack). Your checklist bullets
were a start; the review (§2) lists what they missed — notably
`badgeText`/`stanceTag` (present in v51, **absent in v47** — itemise that
drift), base schema + `triggerMeta`/`pool` tags, cadence numbers
(~35%/pity-by-third/≤1 per district session and per ~20 min/min 2 beats/
camp-balanced bag/fixed beats outside the bag), grey pass/hold + batching,
satire guardrails, voice/place, rumour marking, player-line class voices.
Acceptance: counts reconcile to 233 or every discrepancy itemised; zero
unflagged guardrail/canon breaches; fix list apply-ready; state what text
alone cannot verify (no phone/headless claims).

**G2 below does not start until G1 is returned via Neil and Nox logs it.**
If capacity runs out mid-G1, shrink your share back into the open pool and
return `allocation.json` + a filled return sheet instead of stalling.

### Part B — Claim G2 (queued, starts on G1 return): Enemy Voice Data Pack

**Why this chunk:** your contract pack proved you have the boss/endearment
rules straight, and the real content gap it exposed is authored data, not
contracts. The v61 overlay ships only **11 enemy taunt lines total**
(official 3, heckler 2, mayor 2, binder 2, enforcer 1, zombie 1) and three
boss intros; the Vault Registrar intro does not exist, and Deputy Registrar
/ mayor-as-boss intros are unauthored. FRONT owns code/graft; MIDDLE owns
data packs validated by `CBDialogue`. This is large, plain-text friendly,
and overlaps nothing active (not C1–C9, N1–N6, L1–L8, not FRONT v62, not G1).

**Deliverable (one plain-text file, return via Neil to Nox):**
`ENEMY_VOICE_PACK_G2.md` (or `.txt` — tables/JSON-in-text both fine, must be
readable without tooling), plus a filled `ALLOCATION_RETURN_GEMINI_<DATE>.md`
**only if** you also adjust shares (total stays 100, revision bumps; note
the template's example row is stale rev-1 — use rev-2 numbers).

Contents, all proposals under locked canon (£0, no build edits):

1. **Faction bark pools — 96 lines.** Official 20, heckler 16, mayor 16,
   binder/canceller 16, enforcer 16, zombie echo 12. Every line ≤90 chars,
   tagged `addressMode:'weaponised'` (zombie `'echo'` only, never sarcasm),
   faction delivery named (procedural-syrup / public-mockery /
   performative-pity / hushed-wrong / matey-threat / whisper-echo).
   Wrong-region endearment tells included for officials (placeless is the
   tell: "duck" in Sussex = read it in a briefing), at least 1 per county
   in the L5 list (East Sussex, Kent, Shires/Midlands, Gwynedd, Yorkshire,
   Cumbria, Edinburgh, Hampshire/Dorset, Cornwall, London). No banned/
   rationed terms, no gendered/age/class/accent mockery, no sexualised
   "sweetheart", serious beats excluded by tag. Mandator: **zero** sarcastic
   lines; optionally 6 false-reassurance lines in a separate clearly-marked
   table (`addressMode:'none'`).
2. **Missing boss intros — 4 scenes.** Vault Registrar (name provisional —
   flag it, don't rename canon), Deputy Registrar (Kent Filing Office, no
   Silence per `COUNTY_KENT.md`), Mayor-as-boss Act II template (wins facts
   ~70%, loses on consent; syrup dropped when losing), Hastings mayor
   confrontation variant. Each: `tier` mini/big-boss, `presentation:'boss-intro'`,
   `phase:'pre-fight'`, `skippable:true`, `graceMs:1000`, ≤3 boss lines
   ≤90 chars with `addressMode`, hero spoken choices 2–3 × ≤64 chars,
   argument/flavour only, **zero** buff/debuff/damage/quest/trust/warmth/
   silence/exit effects, NPC reaction per choice, identical arena state
   watched-or-skipped stated. Do not rewrite the existing Queue Warden /
   Castle Binder / Prime Mandator scenes.
3. **Hero call-outs — 12 lines.** 4 classes (Breakwater terse-calm, Boffin
   precise, Scrapper cheeky, Street Medic practical) × 3 intents
   (call-out plain / dry / ignore-and-act), ≤64 chars, equal outcome,
   never cruel to a helper, never flirts by accident.
4. **Self-validator table.** Counts per faction/scene, max line/choice
   lengths actually measured, banned-term scan result, addressMode tally,
   serious-beat exclusions listed, and an honest "not verified" section
   (no code run, no phone/headless claims — Nox runs
   `CBDialogue.validateScene` at graft). Flag every canon-adjacent choice
   as "proposal, canon locked" for Neil.

**Acceptance gate:** counts exact (96 + 4 + 12), every length/tag rule
self-checked with numbers, zero unflagged canon/fairness breaches, silence
invariant explicitly untouched (taunts never mask the 0.9s telegraph cue;
intro never casts/pre-telegraphs Silence), apply-ready as data. One active
claim — G1, then G2, return each via Neil before claiming anything else.

## Return block (include with each return)

AI name, date, claim (G1/G2), files returned, built-vs-designed split,
evidence/counts incl. failures, honest limits, Neil/Nox decisions flagged,
allocation change if any (old → new, total 100). Adjusting a percentage
grants no canon/hosting/publishing/spending/version rights.

*Britain was filed, not fallen. Audit the filing, then give the filers
their lines. Kettle's on.*
