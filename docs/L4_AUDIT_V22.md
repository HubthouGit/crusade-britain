# L4 — Audit v2.2 (draft for coordinator final v55)

Lane E, 2026-12-30. **Tooling + draft report, canon locked, £0,
nothing hosted.** Tool: `slice/audit-v55.mjs` (Node, no
dependencies). This draft records a real run over the current tree;
the coordinator re-runs it over the final lane packs for v55 and
replaces §3 with that run as completion evidence. A green audit is
data evidence only — no game, phone or FPS claims.

## 1. What was broken in audit v2.1, and what v2.2 fixes

From `CLAUDE_N1_N6_REVIEW.md` point 9 / `CLAUDE_LARGE_JOB.md` L4:

| v2.1 defect | v2.2 fix |
|---|---|
| Globbed only `C*/slice/**` — false-green on the `N*/C*` tree | Correct scan paths for the current tree (below); prints exactly what it scanned |
| Exit code always 0 | **Exit 1 on any failure**, 2 on usage/nothing scanned, 0 only when clean (`--strict` also fails on warnings) |
| 13 JSON effectively no-ops | Every scanned JSON is parsed and categorised; per-category check counts are printed so a no-op category is visible |
| No £0/licence/credit checks | Licence ledger + credit + HOLD + paid/enrage claim checks |
| No cast-vs-canon check | Canon-home / approved-covering cast check |
| No full Silence checks | Invariant-reference + placement + forked-number checks |
| No beach truth table beyond spots | Enum + documented truth table + source labelling |
| No county-id/namespace check | Namespaced-id, prefix=county, known-county, duplicate checks |
| Clone check unproven on finals | Clone signatures per source tree; `--parked` proves it fails the old cloned packs |
| No Wire schema check | Notice schema/stamps/stance/pool/Mandator-count checks |
| Old 173 failures quoted as current | Labelled historical; current run reported separately |

## 2. How to run (coordinator, final v55)

```sh
node slice/audit-v55.mjs              # current tree; exit 1 = failures
node slice/audit-v55.mjs --json       # machine-readable report
node slice/audit-v55.mjs --strict     # warnings also fail (release gate)
node slice/audit-v55.mjs --parked     # + historical trees: clone proof
node slice/audit-v55.mjs /path/to/repo  # explicit root
```

Default scan set: lane overlays `slice/v*-overlay.js`; lane docs
`L*.md` plus contract docs (`LICENCES/RULES/CANON/ENDGAME_LONDON/
BEACON_WIRE_SOCIAL/BEACH_MATERIALS.md`); data packs
`claude-n1n6/**/*.json` (the `N*/C*` tree) and `slice/packs/**/*.json`.
`--parked` additionally scans `claude-parked/` and
`claude-c3c9-revisions/` (old cloned packs, historical — failures
expected and labelled).

Checks, by category:

- **licence** — ledger present with OSM credit, CC BY credits
  (100STYLE, game-icons.net), streetlist HOLD, `art/` prototype-only
  hold, poison list; no paid-loot / enrage-timer true-claims;
  paid-store mentions must carry deferred/Neil labelling; streetlist
  data must not be labelled verified.
- **cast** — canon helpers only at home or Neil-approved coverings
  (Tomos→Gwynedd, Finn→Edinburgh approved; stand-ins always allowed);
  Bet Deal role warning; Deputy Registrar provisional label; Dot
  alive.
- **silence** — caster spawns/rooms never indoors or under 6 m clear;
  no Rye caster; overlay Silence numbers must not fork RULES
  (hpLoss/lock/telegraph); lane overlays mentioning Silence must
  reference the invariant; L8 one-caster/LOS/host/disconnect/
  telegraph contract present.
- **beach** — enum only; truth table from `BEACH_MATERIALS.md`
  (Dungeness shingle, Dover not sand, Portobello/Whitby/Thanet/
  Camber/Swansea sand, Chesil `PEBBLE_COBBLE`, Sussex coast not
  `SAND_FINE/DUNE`); no shingle traction on sand; unsourced coastal
  materials and Cornwall `SAND_ROCK` warned as proposal/unverified.
- **county-id** — district ids namespaced `county.district`, prefix
  equals county field, county in the known set, no duplicate id
  within a source tree; same id across trees warned as a superseded
  copy for the coordinator to adjudicate.
- **clone** — normalised street/building/spawn shape signatures;
  duplicates within a tree fail (Kent single-street shape exempt);
  identical template door leaves counted and warned.
- **wire** — notices harvested by loading lane overlays (v47+) in a
  stub sandbox (generated packs cannot be read statically without
  false positives), static extraction as fallback, JSON notices
  recursively; schema fields, kind/badge/stamp enums, parody =
  badge `world` + stamp `PARODY` + leaderId/stance/camp agreeing
  with the leader table, pool act/family tags, duplicate ids,
  Prime Mandator exactly three posts. Lane overlay `validate()`
  functions are also run and must report ok.
- **any8** — all 9 skip-one county sets re-checked against the
  placements gate (≥3 facets + anchor + rail), ending order exact,
  `CB54.validate()` run in sandbox.
- **release-labels** — lane docs carry proposal/approved/sign-off
  labelling; hosting claims anchored to live v29.

Limitations, stated plainly: clone comparison is exact-shape, not
place authenticity; beach truth table only fails documented musts
(everything else is a source warning); cast check reads
helper/carrier/cast fields, not prose; Wire harvest trusts overlay
code to expose its notices (static fallback covers literal packs);
nothing here verifies 3D, phone performance or feel.

## 3. Draft run over the current tree (2026-12-30, Lane E)

Command: `node slice/audit-v55.mjs` → **exit 1 (honest fail)**.

```
Scanned: 49 overlays, 8 lane docs, 6 contract docs, 62 JSON packs
Checks: json-parsed=62 licence=71 cast=36 silence=166 beach=28
  county-id=31 clone=31 lane-validate=8 wire=258 wire-notices=256
  wire-leaders=15 any8=11 cb54-checks=16 release-labels=8
8 failures, 14 warnings
```

**Failures (8) — owners in brackets:**

1. `[cast]` Bexhill helper is "Old Ken" in
   `claude-n1n6/N1/C4/.../bexhill/seafront.json` — approved Bexhill
   rota stand-in not yet in pack data. [L1 cast truth]
2. `[beach]` Chesil declared `SHINGLE_FLINT`, truth table requires
   `PEBBLE_COBBLE` (`hampshire_dorset/chesil_and_portland.json`).
   [L1 beach truth]
3–8. `[county-id]` Kent district ids unnamespaced (`canterbury`,
   `dover`, `dungeness`) in both `claude-n1n6/N1/C3/.../kent/` and
   `slice/packs/kent/` — coordinator to pick the final copy and
   namespace it `kent.*`. [L1/coordinator]

Note: lane overlays may already carry corrections for 1–2 (e.g. L1
v48); the audit checks pack data as shipped, so the fix must land
in the pack (or the pack retired) — silencing the check is not a
fix.

**Warnings (14), grouped:** streetlist HOLD data present (Rye);
Bet Deal role beyond quest-only unconfirmed; 11 coastal districts
declare beach material with no source field + 2 Cornwall
`SAND_ROCK` unverified; 71 identical template door leaves; Kent ids
present in two source trees (superseded copy); N5 routes field
proves only East Sussex + 7 (superseded by CB54 any-8 proof);
3 overlays mention Silence without an invariant reference
(v47/v51/v52 — comment-level fix); 1 OSM credit verify (v33).

**Passing evidence worth recording:** Wire schema clean over
**256 notices / 15 leaders**, Prime Mandator **exactly 3** posts;
all 8 lane overlay `validate()` functions ok; any-8 proof passes
all 9 skip-one sets and `CB54.validate()` 16/16; zero clone
failures, zero Silence placement failures, licence ledger complete.

**Historical proof:** `node slice/audit-v55.mjs --parked` → exit 1,
141 JSON scanned, **152 failures including 63 clone failures** over
the old parked/C3–C9 packs. Clone detection bites on the old packs
and passes the finals; the old 173-failure snapshot remains
historical, not a current result.

## 4. Coordinator final v55 — completion evidence checklist

- [ ] Re-run `node slice/audit-v55.mjs` over final L1–L8 packs;
      paste scanned counts + failures/warnings here, replacing §3.
- [ ] Failures fixed in data, or each remaining failure explicitly
      gated with owner + reason (no silent scope cuts).
- [ ] `--strict` run reviewed: warnings fixed or accepted in writing.
- [ ] `--parked` clone proof still bites (historical failures > 0,
      finals clone failures = 0).
- [ ] Exit code recorded (0 required for a green claim).
- [ ] Neil gates untouched by audit green: canon sign-offs, pricing,
      hosting, phone verdict remain his.
