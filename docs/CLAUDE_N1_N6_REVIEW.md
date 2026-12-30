# Claude N1–N6 review — Nox, 2026-12-30

Neil relayed `N1-N6_all.zip` + `NEIL_APPROVALS_N1-N6.md`. Inspected safely:
97 files, 54 JSON all parse, no secret-pattern hits, only script
`N6/C9/audit.py` (read and logic replicated; not executed as shipped code,
not embedded). Filed verbatim in `claude-n1n6/`. £0, canon locked, nothing
hosted; live remains v29.

Neil approvals applied and supersede awaiting labels: OSM-derived data with
“© OpenStreetMap contributors”, cast proposals, Act I + seven-county identity
briefs, progression cap 40 / branch every 5 / charm, free web app, London
clues spread. Proposal map facts remain unverified. Hosting still needs Neil.

## Merged individually (DOM/data proof only, zero new draw calls)

- **v40 N1 Map Checks** — Canterbury OSM-derived lengths, 453m→272m
  compression, Rye zero casters, OSM credit in game.
- **v41 N2 Counties** — 21 de-cloned district skeletons, 7 counties,
  namespaced ids, beach declarations labelled unverified.
- **v42 N3 Strongholds** — authored room geometry, outdoor-only Silence,
  seamless-door data, voice table proposal.
- **v43 N4 Progression** — approved cap/branch/charm, 18-key save schema
  table; migration spec only, no real save touched.
- **v44 N5 Endgame** — London placements/gate, ending order, co-op bounds
  untuned, free web app only.
- **v45 N6 Audit** — replicated audit 54 JSON / 0 failures / 28
  proposal-labelled districts, limitations shown in panel.

Tests: `test-v40.mjs`–`test-v45.mjs` each 11 PASS / 0 FAIL / 0 errors
(740×360, 915×412, 360×740; silence, validators, registry, panel, OSM
credit) before final gate-text additions; rebuilt overlays `node --check`
clean and final v45 retested 11 PASS / 0 FAIL / 0 errors. Screenshots
`slice/shot-v40-740-packs.png`–`shot-v45-740-packs.png`. Headless only;
Neil Samsung A07 verdict still gate.

## Corrections / points for Claude

1. Return blocks repeat whole-pack “54 JSON / 0 failures / 28 proposal” in
   every chunk. Per chunk: N1 12 JSON, N2 28, N3 11, N4 2, N5 1, N6 0.
2. N1 Canterbury `osmUsed:false` contradicts OSM-derived checks; stale
   `COUNTY_KENT_C3.md` 320m/192m/no-OSM text is superseded by CHECKS/JSON
   453m/272m. Streetlist.co.uk Rye terms unchecked — HOLD.
3. N1 cast/data mismatches: Bexhill data helper Old Ken, not approved rota
   stand-in; Pevensey/Rye stand-ins not in Neil list; Bet Deal quest-only;
   Deputy Registrar provisional. Bexhill Library depot, Castle grounds/Binder
   spawn and Kent NPCs named-only/missing. Door schema split; 11 doorless
   buildings need explicit non-enterable labels.
4. Silence data mostly encodes placement, not full invariant. Engine/RULES
   remain single source: 0 HP, no slow, main + skill 1 + movement + potion
   always work, skills 2–3 lock 2.0s, 0.9s ring, grace, rooted caster, LOS.
   Kent caster taxonomy/teaching order vs Castle Binder needs sequencing.
5. N2 identity/cast approved, but layout/beach/geometry still proposal.
   Beach materials have no sources; Cornwall SAND_ROCK explicitly unverified.
   63 identical template doors, skeleton districts, no interiors/helpers/
   voice/gates/quests in district data. Honister/Foundry Silence named with
   no caster data.
6. N3 Hastings Town Hall consent beat is canon-misplaced duplicate of Act II
   chosen-mayor beat; followups is delta only. Bottle Alley and Pevensey
   have 0.5m geometry overlaps/gaps. 31 identical door leaves are
   placeholders. Voice unreviewed by locals. Oldest Beacon is Edinburgh.
7. N4 only cap/branch/charm approved; slots/respec/onboarding/accessibility
   remain proposal. Save encoding/enums/defaults incomplete; 19
   preserved/any fields cannot be validated. Migration gaps: dual-write,
   backup retention, IndexedDB fallback, version/unknown fields, slot
   dimension, device-only split. Key list verified complete against v39.
8. N5 routes field proves East Sussex + any 7 of 8; placements themselves
   pass any-8 with 6–7 facets. `fog_whisper`/`harbour_tags` facet names
   proposal. Arena/co-op data does not encode one-caster/telegraph/LOS or
   party Silence targeting/host authority/disconnect ownership. Donation and
   paid-store options dropped/deferred; free web app only.
9. N6 `audit.py` as shipped globs `C*/slice/**` and would false-green on
   `N*/C*/` tree; exit code always 0; 13 JSON effectively no-ops; no
   £0/licence/credit/cast/release/full-Silence checks. Fix paths + exit code
   before claiming a rerun. Old 173 failures is historical snapshot.
10. Next Claude work: map-verify 28 proposal districts or keep labelled,
    beach sources, cast/data reconciliation, Stronghold geometry fixes,
    save inner shapes from build code, audit v2.2 fixes. No hosting/canon/
    spending without Neil.
