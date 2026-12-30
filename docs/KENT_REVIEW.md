# KENT_REVIEW.md — head-developer review of Claude's Kent pack

2026-12-30, Nox. Source: Neil relayed `kent_county_pack_v2.zip` +
`COUNTY_KENT.md` from Claude. **Verdict: PARKED — accepted as proposal,
filed at allocated paths, not grafted into any build.** Claude itself
requested review only until Neil signs off the identity brief.

## Allocation / safety / licence

- Matches claim exactly: Claude 25% MIDDLE, Kent first chunk,
  `COUNTY_KENT.md` + `slice/packs/kent/`, no build/canon edits.
- Zip inspected: 6 files (return block, doc, 4 JSON), no code, scripts,
  URLs, secrets or assets. JSON parses. Doc in zip identical to relayed md.
- £0, no licences touched, nothing hosted.

## What passes

- Identity is genuinely Kent, not Sussex reskin: flint/weatherboard/oast,
  Dungeness lighthouses/power station, Dover Castle/cliffs, Canterbury
  Westgate/cathedral; explicit must-not-reuse list.
- Canon discipline: proposals labelled (Bet Deal — Deal is a Kent town, so
  the place-name helper pattern fits — and port manifest as order-flexible
  evidence facet); Canterbury mayor conflict and Kent timing conflict
  correctly flagged for Neil, not silently resolved; Stronghold foreshadows
  the chosen-Mandate mayor without staging that fight.
- Fairness on paper: silence casters outdoors only, none indoors, authored
  clearWidth ≥6 m; puzzle free hints/skip/no timer; boss telegraphed, no
  Silence, no enrage, wipe = checkpoint; Compliant walked out, never targeted.
- Grey→colour per district; officials placeless; accent never the joke.

## Why parked, not grafted

1. **Neil decisions open**: Canterbury vs Midlands chosen-Mandate mayor;
   Kent timing (Act I edge vs full county after Act I); Bet Deal + manifest
   approve/rename/cut; identity brief sign-off.
2. **Silence placement contradiction**: doc says Canterbury caster in market
   square only, none in lanes — data puts it at (120,67), the Mercery Lane
   mouth. Move to square and measure ≥6 m clear before build. Dover
   clearWidth 16 m vs 9 m street: harbour apron not modelled in data.
   All clearWidths authored, not measured.
3. **Budgets are caps, not measurements**: 60 calls/150k tris copied from
   RULES; no per-kit tri/draw estimates. Districts are sparse skeletons
   (5–7 buildings, no NPCs, trust, interiors, vehicles, Beacon nodes).
4. **Schema inferred**, not from game code; Canterbury gate points back to
   Dover with "previous district freed" — direction/unlock needs fixing
   when the county-swap manager exists.
5. **Geography bearings-only**, not OSM-checked; distances/widths authored.
   OSM verification + attribution required before build (RULES.md).

## Next gate

Neil signs off identity + three decisions → OSM check, fix caster/gate,
flesh data to real schema with NPC/trust/interior tables → then graft as a
county pack behind the swap manager. Until then: parked, no build edits.

## Resolution, 2026-12-30 (Neil signed everything off)

**Verdict now: APPROVED pack data, still not grafted into any build (no HTML changed).**
Neil approved: identity brief; Canterbury chosen-Mandate mayor foreshadowed,
not fought, in the Filing Office; full Kent county after Act I; Bet Deal +
port manifest. Fixes applied to `COUNTY_KENT.md` + `slice/packs/kent/*.json`
(all `status:"approved"`):

1. Canterbury silencer moved from Mercery Lane mouth (120,67) to modelled
   market square (137,98): clear radius 8 m / clearWidth 16 m measured from
   authored stalls footprint + square polygon (>=6 m rule).
2. Dover harbour apron modelled (60x26 m polygon south of seafront road);
   silencer at centre (190,83): clear radius 13 m / clearWidth 26 m.
   Dungeness shingle apron modelled likewise (24 m clear).
3. Gates given id/from/to/direction/entryUnlock/unlock: Sussex->Dungeness
   (Act I complete), Dungeness->Dover (Dungeness freed), Dover->Canterbury
   moved to NW inland road (was castle-hill NE), Canterbury->Dover SE return;
   returns always open.
4. NPC/trust/interior/Beacon nodes added per district (Bet Deal, lock keeper
   rota stand-in, role-only trader/queue marshal/hut neighbour names TBC;
   trust 0-3 rises only; interiors 0 silencers; one Beacon node each).
5. Bearings verified and recorded (Canterbury Westgate west, High St NW-SE,
   Mercery Lane NE to Buttermarket/cathedral; Dover castle east, Western
   Heights west, harbour south; Dungeness power west, new lighthouse SE,
   lifeboat NE) with attribution: © OpenStreetMap contributors (ODbL),
   credit required if OSM-derived layout ships; distances authored.

Still open: graft behind county-swap manager, real-schema integration,
budget measurement (caps only), role-only NPC names, phone test on build.
