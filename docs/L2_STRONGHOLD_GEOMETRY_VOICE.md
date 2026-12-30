# L2 — Stronghold geometry + voice (v49 data pack)

Lane B, 2026-12-30. Neil reallocated Claude's LARGE JOB L1–L8 to the Nox
team (Claude paused until ~14:50 GMT); this is L2. Latest local v47, live
v29, £0, canon locked, **nothing hosted, no build HTML or shared docs
edited**. Deliverable: `slice/v49-l2-stronghold-overlay.js` (`window.CB49`),
merge-ready data only — zero draw calls until Nox grafts 3D.

**Honesty labels.** All room sizes/centres are *proposal geometry*
inherited from `claude-n1n6/N3/C6` — authored, **not surveyed, not
OSM-verified**. Fixes below are arithmetic on that proposal. Voice lines
follow `LOCAL_VOICE_LANDMARKS.md` (dialect in word choice, ≤0.3 density,
serious beats plain, officials placeless); **no local speaker has reviewed
them** — that review, plus Neil's A07 verdict after grafting, are gates.

## Silence (invariant, absolute)
RULES.md + engine are the single source; CB49 carries a validation mirror
only and fails loudly on drift. Placement encoded per room/apron:
**zero casters indoors**; outdoor casters only inside a declared
obstacle-free apron disc of **radius ≥6m** fully inside room bounds
(graft must keep props/spawns out of the disc). One caster at a time,
0 HP, no slow, main + skill 1 + movement + potion always work, skills
2–3 lock 2.0s, 0.9s ring radius 2.0m, grace, rooted caster, LOS/range.

## Geometry fixes (the two 0.5m faults)
- **Bottle Alley:** pump_room overlapped culvert by 0.5m and gapped sump
  by 0.5m. Centre z −32 → **−32.5**; bounds −28..−37, flush with both
  neighbours and the existing doors. No door moves.
- **Pevensey Landing:** command_tent overlapped wall_walk by 0.5m.
  Centre z −61 → **−61.5**; bounds −58..−65, flush with wall_walk and the
  existing door. No door moves.
- **West Hill Keep casters** sat 5m from the yard walls (N3 ±7), failing
  the ≥6m apron rule: alternate spawns moved to **±5** (7m to wall).
- Hastings Town Hall + West Hill centres were absent in N3: derived
  sequentially from room sizes, labelled *derived, not surveyed*.
- Validator proves: no overlaps, no gaps, across all 31 rooms.

## Canon placements
- **Consent beat:** removed from Hastings Town Hall (canon-misplaced
  duplicate); it lives once, in **chosen-granary** (Act II mayor who
  chose, wins facts ~7/10, loses on consent, playable: bread counter,
  walk queuers home, relight lamp). Town Hall keeps Act I petitions/
  queue/stamps; its N3 followups delta is completed into a full spec in
  the overlay (petition rounds, macebearer slam ring, co-op read/file).
- **Oldest Beacon = Edinburgh** everywhere: `oldest-beacon-vault` placed
  under Castle Rock, reached via `edinburgh.castle_rock`; exactly one
  entry carries `isOldestBeacon`, validator-enforced.

## Doors (31, de-templated)
Shared seamless constants (SEAMLESS_DOORS.md: 3.2m approach, 1.85 rad,
0.95m lane, no prompt/fade/bottom UI) are the standard, referenced once.
Identity differs per door — leaf material, hardware, hinge, grey-state
(wary ajar / hostile / sealed), threshold bark, swing sound — **31/31
distinct signatures**, validator-proved. Stronghold entry walk-onto;
exit via instance panel Leave (§6 exception).

## Strongholds
| id | place (proposal) | rooms | doors | casters/aprons |
|---|---|---|---|---|
| battle-depot | Battle, East Sussex (proposal placement) | 3 | 3 | 0/0 |
| bottle-alley | Hastings seafront, Bottle Alley (proposal placement) | 3 | 3 | 0/0 |
| canceller-foundry | Stoke kiln yards, Shires/Midlands (proposal placement) | 3 | 3 | 1/1 |
| chosen-granary | Market Harborough, Shires/Midlands (proposal placement) | 3 | 3 | 0/0 |
| hastings-town-hall | Hastings, East Sussex (proposal placement) | 4 | 4 | 0/0 |
| ministry-of-quiet | Whitehall, London (proposal placement) | 3 | 3 | 1/1 |
| oldest-beacon-vault | Edinburgh, Castle Rock (proposal placement) | 3 | 3 | 0/0 |
| pevensey-landing | Pevensey Bay, East Sussex (proposal placement) | 3 | 3 | 0/0 |
| pier-head | Hastings Pier (proposal placement) | 3 | 3 | 0/0 |
| west-hill-keep | West Hill, Hastings (proposal placement) | 3 | 3 | 1/2 |
| warrior-square-vaults | St Leonards (built) | 0 | 0 | 0/0 |

Warrior Square Vaults is built (v26) — reference only, excluded from
counts, not re-specced.

## Counts + tests
11 entries (10 authored + 1 built reference),
31 rooms, 31 doors, 4 caster aprons,
0 indoor casters. `node --check` clean;
`CB49.validate()` **12 PASS / 0 FAIL** (geometry adjacency,
apron containment, door distinctness, consent/oldest-Beacon placement,
silence mirror, voice density). Headless data proof only — no 3D grafted,
no phone verdict yet.

## Gates open
1. Nox graft into a new version (base untouched) + screenshots 740×360.
2. Neil A07 verdict on door swing / apron fairness in play.
3. Local-voice review of lines (Sussex, Midlands, Edinburgh, London).
4. L1 map verification before any proposal geometry is called surveyed.
