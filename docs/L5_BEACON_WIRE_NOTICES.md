# L5 — Beacon Wire county notices (v51 data pack, Lane D)

**Status:** delivered as data, un-grafted. Latest build v47, live v29 —
neither edited. Canon locked, £0, nothing hosted. No build or shared doc
touched; Nox mints the graft version.
**Files:** this doc + `slice/v51-l5-beacon-wire-notices-overlay.js`
(`window.CB51`, 38.5 KB authored data, 0 draw calls).
**Brief:** `CLAUDE_LARGE_JOB.md` L5 (Claude paused ~14:50, job reallocated
to team by Neil) + `BEACON_WIRE_SOCIAL.md` §2A–§7 + `RULES.md`.
**Direction (Neil):** parody world leaders pop up apparently at random;
conservative/capitalist camp backs the resistance, left/communist camp is
negative; neither camp switches sides.

## What shipped

| Pack | Count |
|---|---|
| County notices | **150** (10 counties × 15 slots) |
| Expanded leader pool | **32** (Acts I–IV, 8/act, 4 support / 4 negative) |
| Prime Mandator | **exactly 3** |
| Player line choices | **48** (6 beats × 4 classes × 2 lines) |
| **Total** | **233 notices, all texts unique** |

Counties: East Sussex, Kent, Shires/Midlands, Gwynedd, Yorkshire, Cumbria,
Edinburgh, Hampshire/Dorset, Cornwall, London — 15 each, validator-proved.

## County slot grammar (every county, all 15)

Liberation three-beat (`lib-rota` FREED / `lib-helper` / `lib-denial`
OFFICIAL — *it happened / it mattered / it officially didn't*), `quest`,
`helper-recruit`, `artefact` tease (stamp chain county-to-county, drives
Evidence Board), Stronghold `hold-rumour` → `hold-cleared` → `hold-void`
(VOID), `mayor-denial`, `rumour-true` (real lead, non-Wire discovery route)
+ `rumour-planted` (Mandate-planted, disprovable by witness photo, marked
in text), trust voices `trust-wary` → `trust-braver`, and `local-service`
(tide board / shop reopened / Beacon signal where seaside; river/market/
signal inland). Each county's rota sounds like that county (dialect in
word choice, never phonetic soup; locals are heroes).

Schema per notice: `{id, author, badge, kind, text, area, trigger, stamp,
kettle, passOn}` + `county`, `slot`, and
`triggerMeta {batch:'big-news', interrupt:false, grey:'passes'|'holds-dark-queue'}`
— notifications batch, never interrupt combat/Talk/silence; Official and
world notices pass in grey, rota notices wait for signal (v47 behaviour).

## Leader pool + Mandator + player

- Pool adds to v47's 10 (fixed big beats stay in v47: first street, county
  freed, artefact, boss VOID, London gate, finale). New pool tagged
  `pool {act, family, minTier}`, families liberation/quest/artefact/
  Stronghold/travel/trust. Backers cheer, offer trade/boats/tea/engineers,
  claim credit; opponents condemn "unlicensed liberation", praise the
  queue, demand fog ceasefires/summits/sanctions.
- **Shuffle-bag:** seeded, shuffled within camp, interleaved
  support/negative, drawn without replacement (32 unique draws verified),
  2-eligible-beat cooldown, act/family/stance filtering. Graft calls
  `CB51.worldReaction()` only at eligible moments (~35% + pity per §2B is
  graft-side policy); muting World rota loses flavour only.
- **Satire guardrails (validator-enforced):** every leader notice has
  `kind:'parody'`, `badge:'world'`, `stamp:'PARODY'`,
  `badgeText:'fictional leader — not a real account'`, plain-words
  `stanceTag` (Backs/Against the resistance), leader stance/camp matching
  the v47 roster. No factual allegations, real quotes, likenesses or party
  names (banned-term scan in validator). Joke target = pomp, filing,
  posting style. Roster review at release; legal read before any paid
  release (flag cost to Neil, £0 rule).
- **Mandator ×3:** first / mid / finale, reassuring, never shouts, serious
  beats plain; finale leaves the two-cups ending quiet.
- **Player choices:** first-street, county-freed, artefact, stronghold-void,
  london-gate, finale × Breakwater/Boffin/Scrapper/Street Medic × 2 lines
  (+ pin nothing at graft). Class voices: terse / delighted / cheeky /
  practical. Never free-text.

## API (extends CBWire if present, v47 untouched)

`CB51.fire(eventId)` posts matching notices via `CBWire.post` when present
(else returns them); `CB51.worldReaction({act,family,stance,force})`;
`CB51.resetBag(seed)`; `CB51.counts()`; `CB51.validate()`. Sets
`window.CB51` and `CBWire.l5` when CBWire exists. Node-requireable for tests.

## Validator / tests (run 2026-12-30)

- `node --check` — syntax OK.
- `CB51.validate()` — **ok, 0 errors**: schema fields, kind/badge/stamp
  enums, dup ids, rumour/official/parody stamps, parody guardrails,
  banned party terms, per-county slot completeness (10×15), pool balance
  per act (4/4 ×4), Mandator = 3, player lines 2–3 per class/beat.
- Logic: bag draws 32 unique then empty; act filter exhausts at 8;
  cooldown blocks 2 beats; `fire('liberate:county:kent')` = 3-beat;
  CBWire-present stub: extension + delivery verified; 233/233 unique texts.
- **Not verified:** in-build graft, phone rendering, Neil's verdict on
  helper placement per county (canon roster names used; placement is a
  proposal for Nox/Neil at graft), §2B canon wording sign-off.

## Gates open

1. Nox grafts into a new version (base untouched), binds `fire()` to
   liberation/quest/artefact/Stronghold hooks, persists bag seed in the
   Wire save, screenshots at 740×360.
2. Neil: roster/camp sign-off, pop-up rate, helper-per-county placement,
   §2B into canon or edit first.
3. L4 audit picks up Wire schema/stamps/stance checks from `validate()`.

*The Mandate has a broadcast. Britain has a noticeboard. Kettle's on.*
