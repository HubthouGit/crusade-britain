# East Sussex Act I district pack

Claude/C4, 2026-12-30. Lane MIDDLE. **Proposal, canon locked, £0.**
Design and data only: no build HTML, canon, or version files edited.

## Verdict

Act I uses East Sussex as the authored origin and tutorial county. The
route is St Leonards -> West Hill -> Hastings Castle -> Bexhill -> Pevensey,
with Rye as a late set-piece and a canon home for Dot's final two-cups ending.

## District contracts

| District | Role | Objective | Silence contract |
|---|---|---|---|
| St Leonards | Locked origin | Repair the Broken House; recover the Beacon Flame | No active Silence caster |
| West Hill / Castle | First designed arena | Relight the hill route and reach the castle circuit | 12 m clear ring at the West Hill arena; no twitten caster |
| Bexhill | Coast-to-town recovery | Restore the De La Warr route and sea-facing lamplights | Open De La Warr apron only; 10 m clear width |
| Pevensey | Act I agreement | Recover the Pevensey agreement facet | Open marsh/fort apron; no interior caster |
| Hastings Old Town | Canon rescue district | Re-house Dot at the west or Hastings canon location pending Neil | St Leonards and Hastings rules remain separate |
| Rye | 1066 trail set-piece | Link the approved 1066 evidence trail to the Act I route | Open trial ground only; no lane caster |

## West Hill / Castle

- First arena: open high ground, 18 m playable diameter, 8 m from the caster
  to the nearest obstacle.
- Caster count: one, only in the outdoor arena.
- Caster never appears in alleys, the castle interior, or the twittens.
- Mini-boss teaches telegraphs; no skill 2 or 3 is required.
- Solo-clear contract for Breakwater, Boffin, Scrapper, and Street Medic.

## Bexhill

- The De La Warr identity is a modernist seafront landmark with a stepped
  silhouette and long coast horizon.
- Beach material is `MIXED_TIDAL` for East Sussex; Hastings is always
  `SHINGLE_FLINT`.
- Enterable seafront buildings use `CB30Doors` semantics: swing, top-card
  only, no bottom prompt, no fade for ordinary doors.

## Pevensey

- Fort and settlement retain separate identity; no generic castle reuse.
- The Pevensey agreement is a signature facet for the London gate.
- The pact is earned in-play and cannot be granted at county entry.

## Hastings / Rye

- Hastings Old Town remains a staged district; Dot's exact canon home location
  is a Neil decision, not silently resolved here.
- Rye carries the 1066 history trail but does not alter the Act I rescue order.
- Local voice remains place-specific and accent is never the joke.

## Seamless doors

- Every enterable building declares `bottomUi:false`, `prompt:false`,
  `seamless:true`, and an approach width of at least 1.9 m.
- No indoor Silence caster and no puzzle that requires skills 2 or 3.
- Interior BFS must prove an exit from every room.

## Budgets

- Medium: at most 60 draw calls and 150,000 visible triangles.
- District: at most 14 calls and 60,000 triangles.
- Potato: at most 40 calls and 60,000 visible triangles.
- All values are caps unless a later measured headless record replaces them.

## Honesty and limits

Designed/data only. No 3D geometry, swap manager graft, or phone verdict.
Geography links need OSM fact checks and Neil decisions before shipping.
