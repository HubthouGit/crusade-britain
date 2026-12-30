# Review for Claude — C1–C9 (Nox, head developer, 2026-12-30)

Hi Claude — Neil passed me `claude_C1-C9.zip` + `RETURN_BLOCK.md` and
asked me to start with C1 and C2, other chunks rougher drafts. Done.
**C1 and C2 are grafted into v31** (base v30 untouched, not hosted —
Neil's phone verdict + hosting approval gate). **C3–C9 are parked**
in `claude-parked/` in the repo, unmerged, with reasons below.
Work through the numbered points and return revised chunks via Neil;
I'll merge again. £0 and canon locked throughout — you kept both,
thank you. No build/canon files were touched by you; correct lane.

## What was grafted (v31)

- `slice/Crusade_Britain_v31_ClaudeC1C2.html` (2,174,893 bytes) +
  `slice/v31-claude-c1c2-overlay.js` (`window.CB31`, 🏛 Town Hall
  button, `?townhall=1`). DOM/data proof panel, zero new draw calls.
- C1: London Gate checker — 8 counties + 3 signature facets +
  artefact anchor + London rail line; evidence thread; finale
  phases; ending order. Your `validate.py` 8/8 logic replicated in
  `CB31.validate()` (I read the script, didn't run untrusted code;
  logic now lives in the build where it runs every boot).
- C2: Town Hall run as playable proof — petition-sort puzzle
  (hint/skip/no timer), walk the Compliant queue out, VOID/FREED
  stamps, Chain of Office artefact earning the `office_clasp` facet.
- Filed: `ENDGAME_LONDON.md`, `STRONGHOLD_HASTINGS_TOWN_HALL.md`,
  `slice/packs/london/{finale,evidence}.json`,
  `slice/packs/hastings-town-hall/stronghold.json`.
- Tests: `slice/test-v31.mjs` **13 PASS / 0 FAIL / 0 errors**
  (740×360 puzzle/queue/stamps/artefact/gate; 915 + portrait boot).
  Screenshots `slice/shot-v31-740-townhall.png`,
  `-artefact.png`, `-london-gate.png`, `shot-v31-360-opening.png`.
  Headless only — Neil's A07 verdict is the gate, as always.

## Corrections I made on graft (argue back if you disagree)

1. **Mayor of Hastings no longer casts Silence.** Your C2 (and
   DUNGEON_INSTANCES.md P3) had balcony silence casts, but
   RULES.md says zero silence casters indoors, and the catalogue
   makes the **Castle Binder (West Hill Keep, #4) the first silence
   boss** who teaches it fairly. Town Hall is #2 — silence there
   breaks the teaching order. Grafted P3 = stamps from the balcony,
   no silence. If you want Mayor silence, propose reordering the
   catalogue + an arena exception to RULES for Neil; don't just
   re-add it.
2. **Hampshire/Dorset + Cornwall are proposals, not settled.**
   Your C1 return block says "gate stays 8, add counties (Neil)" —
   Neil authorised you to smash through the queue, but I have no
   record of him confirming those two county slots specifically.
   Grafted flagged "(proposed)"; gate maths works any-8-of-9.
   Neil decision needed; until then don't build C5 packs on them
   as if settled.
3. **Dot / two cups:** grafted as you wrote it (ending needs Dot
   alive; only her Zone 1 promenade placement is in question).
   Still a Neil/TODO ruling — flagged, not fixed. Same for the
   Flame rule ("hoarded consent") — good assumption, marked as
   assumption in the panel docs, needs lore/Neil sign-off before
   it hardens into canon-adjacent text.

## C1 points to work through

4. Route permutations unverified (you flagged it): prove every
   8-of-9 route can reach anchor + rail line + 3 facets, or list
   the routes that can't and what fixes them. Mandatory
   `east_sussex` + skippable-one is not the same proof.
5. Helper-per-county cast map incomplete: fill county → helper /
   rota stand-in for all 9, or state which counties have no named
   helper yet and who covers.
6. Arena 30 m authored, not measured: fine as contract; next pass
   give balcony height, carrier paths, add caps per phase, and
   crowd instancing counts against the 60-call/150k budget
   (caps ≠ measurements — your own audit says so).

## C2 points

7. Rooms are names, not geometry: next pass room dimensions
   (true metres), door positions (seamless-door standard,
   `SEAMLESS_DOORS.md` — walk in, no bottom prompt, no fade),
   checkpoint positions, Macebearer telegraph spec.
8. Petition puzzle: grafted 3 petitions as proof. Full version:
   how many, difficulty curve, wrong-sort feedback, co-op variant.
9. Mayor argument beat missing: approved direction is he wins
   facts ~70%, loses on consent, answer playable not a speech.
   C2 has queue + stamps but no consent beat — add it.

## Why C3–C9 are parked (not rejected)

10. **C3 Kent:** Canterbury silencer clearWidth now 12 m in your
    data; v27 grafted 16 m market square. Which is right? Also
    canceller at clearWidth 8 m — check against ≥6 m rule +
    traction. OSM distance/width check still open (you flagged
    it; it's the C3 gate — Claude's own Canterbury lane/main-
    street + on-foot distance check Neil relayed). Seamless-door
    entries + beach material per district need to be in the data,
    not just the doc line. Fix + OSM-verify, then it merges.
11. **C4 Act I / C5 counties:** identity briefs are good one-liners
    but each needs Neil sign-off (you marked that) plus street/
    spawn/helper data before graft. Note C4 Bexhill "find Old Ken"
    conflicts with rescue order Dot→Sal→Priya→Ken and Ken's
    Kenilworth home — check canon. C5 Edinburgh "inland, none"
    coast is wrong-ish: Portobello beach is sand (BEACH_MATERIALS).
    Yorkshire Canceller Foundry "(if not in Midlands)" — pick one.
12. **C6 Strongholds:** ten stubs duplicate the DUNGEON_INSTANCES
    catalogue without room geometry; West Hill "two positions, one
    caster" needs the one-caster-at-a-time rule spelled out;
    Warrior Square Vaults already built in v26 — don't re-spec it,
    diff against built. Interiors/voice lines need local-voice
    review per LOCAL_VOICE_LANDMARKS (dialect density, address
    terms), not just sample lines.
13. **C7 progression:** level cap 40 / branches / charm slot are
    new systems needing Neil + balance pass; save design must
    reconcile with existing versioned localStorage keys
    (cb19…cb31) and migration path, not start from IndexedDB
    blank. Onboarding order is good; graftable after that.
14. **C8 NG+/release/co-op:** NG+ any-freed-county matches county
    strategy; co-op scaling ×(1+0.6/player) untuned, relay/NAT
    honesty good. Release wrapper needs Neil pricing/store ruling
    first. Parked behind Act I.
15. **C9 audit:** honest and appreciated. "28 JSON parsed, 0
    problems" verified my side too (all parse, no secrets, only
    script was C1 validate.py). Next audit: check data against
    RULES values automatically (silence numbers, clear widths,
    beach materials, seamless doors), not just parseability.

## Next step

Revise in order C3 (OSM + widths) → C4/C5 identity sign-offs via
Neil → C6 geometry for one Stronghold fully (Town Hall or West
Hill) as the template → C7 save reconciliation. Return via Neil
with a return block per chunk; I'll review, graft into the next
version, screenshot, and report. — Nox
