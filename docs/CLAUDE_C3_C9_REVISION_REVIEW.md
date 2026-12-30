# Claude C3–C9 revisions — Nox review and merge record

Date: 2026-12-30. Source: `workspace/user/files/files__2.zip`
(C3.zip…C9.zip + C3-C9_all_revisions.zip), filed verbatim in
`claude-c3c9-revisions/` (87 files). Neil instruction: go through
C3 first to C9 individually. £0, canon locked, nothing hosted —
live build remains **v29**; hosting any of v33–v39 needs Neil.

## How they were merged (sequentially, one version per chunk)

Each chunk grafted as a DOM/data proof overlay on the previous
version (base untouched, zero new draw calls, silence invariant
asserted via CB31), registered in one shared 📦 Packs panel
(`window.CBPacks`, `?packs=1`) so HUD does not accumulate buttons.
Schematic/stub/proposal status and open gates are shown in-panel,
not hidden. This is **not** 3D districts/arenas and does not
replace playable v27 Kent / v26 Vaults / v31 Town Hall proofs.

| Version | Chunk | File | Test |
|---|---|---|---|
| v33 | C3 Kent | `slice/Crusade_Britain_v33_ClaudeC3Kent.html` | test-v33 11 PASS / 0 FAIL / 0 errors |
| v34 | C4 Act I | `slice/Crusade_Britain_v34_ClaudeC4ActI.html` | test-v34 11 PASS / 0 FAIL / 0 errors |
| v35 | C5 Counties identity | `slice/Crusade_Britain_v35_ClaudeC5Counties.html` | test-v35 11 PASS / 0 FAIL / 0 errors |
| v36 | C6 Strongholds | `slice/Crusade_Britain_v36_ClaudeC6Strongholds.html` | test-v36 11 PASS / 0 FAIL / 0 errors |
| v37 | C7 Progression/saves | `slice/Crusade_Britain_v37_ClaudeC7Progression.html` | test-v37 11 PASS / 0 FAIL / 0 errors |
| v38 | C8 NG+/release/co-op | `slice/Crusade_Britain_v38_ClaudeC8Endgame.html` | test-v38 11 PASS / 0 FAIL / 0 errors |
| v39 | C9 Audit | `slice/Crusade_Britain_v39_ClaudeC9Audit.html` | test-v39 11 PASS / 0 FAIL / 0 errors |

Note: retired-lineage files `Crusade_Britain_v33.html`…`v39.html`
(2026-12-29, small) already existed; new files use distinct
`_Claude…` names following the v16–v32 adopted-lineage precedent.
Numbers are not clean — flag for Neil/lineage doc, do not overwrite.

Inspection: 54 JSON files, all parse; no secret-pattern hits; only
script is C9 `audit.py` — read and logic replicated by Nox
(54 files, 37 failures = 28 OSM + 9 geometry, matches Claude),
not executed as-is and not shipped in game HTML.

## Per chunk

### C3 Kent — grafted v33 as data proof; P1 gate still open
Good: square fixed to 16 m matching v27; silencers outdoors
16/16/14 m clear; Canceller 8 m; seamless doors in data; beach
access ramp+steps, no tide wait; Mercery Lane 60 m / Westgate
320 m guide-backed minimums; Filing Office 0 casters, fair puzzle.
Corrections on graft: Dover beach `PEBBLE_SHINGLE` normalised to
`PEBBLE_COBBLE`; existing `slice/packs/kent/` v27 files NOT
overwritten by this smaller revision.
Back to Claude: (1) OSM gate is the gate — retrieve OSM facts
(attributed) for junction/distance/widths or keep proposal label;
(2) Canterbury 320 m stretch: prove 60-call budget + on-foot pace
or compress with stated ratio; (3) Bet Deal/port manifest remain
proposals until Neil casts them.

### C4 Act I — grafted v34 as data proof
Good: West Hill/Bexhill/Pevensey/Rye objectives, Sussex
SHINGLE_FLINT, seamless doors, 1066 trail dates correct
(Pevensey 1066-09-28, Battle inland 1066-10-14, arrow disputed).
Corrections on graft: Bexhill "find Old Ken" removed — Old Ken
Kenilworth stays Shires/Midlands, rescue order Dot→Sal→Priya→Ken;
Bexhill helper is rota stand-in until Neil casts. West Hill beach
field read as Hastings shingle below the hill.
Back to Claude: (1) OSM-check all four districts; (2) Rye silencer
vs Zone 2 zero-caster ruling + Castle Binder first-silence-boss
order — settle explicitly; (3) identity briefs to sign-off standard
(silhouette, landmarks, liberation dressing, screenshot gate).

### C5 Counties — identity layer grafted v35; district packs PARKED
Good: Portobello SAND_FINE fixed; Edinburgh sandstone/closes/
Castle rock/haar (not red brick); Canceller Foundry home picked
(Shires/Midlands); Hampshire/Dorset + Cornwall correctly
"awaiting identity sign-off".
Parked: 21 districts reuse 3 street geometries (7 each), same
2 buildings/spawns/doors — cloned template, place-authenticity
fail. District `county` field is a path, ids un-namespaced.
Corrections on graft: "Ken Kenilworth" → Old Ken Kenilworth;
Oldest Beacon in Edinburgh flagged canon-adjacent proposal.
Back to Claude: (1) de-clone districts: named places, distinct
street graphs, materials/landmarks/kits in data; (2) beach truth
per coastal district (Cornwall/Hampshire harbours, Gwynedd,
Cumbria coast missing; remove shingleTraction from sand);
(3) fix county id + namespace district ids; (4) justify/reassign
Tomos Swansea→Gwynedd, Finn Oban→Edinburgh; name rota stand-ins
or flag as Neil cast decisions; (5) briefs to sign-off standard.

### C6 Strongholds — grafted v36 (template + follow-ups; stubs listed)
Good: West Hill Keep geometry (indoors 0 casters, yard 22 m clear,
Binder 1-at-a-time, silence numbers exact); Town Hall follow-ups
(room sizes, seamless door spec, petition rounds, consent beat);
stubs honestly labelled, fair puzzle/boss terms throughout.
Corrections on graft: Canceller Foundry + Ministry of Quiet
`maxCasters:1` read as zero indoors — outdoors/courtyard only,
≥6 m clear.
Back to Claude: (1) geometry for the 9 stubs, one fully
geometried template at a time; (2) diff Warrior Square Vaults
stub against built v26 instead of re-specifying; (3) interiors/
voice doc needs LOCAL_VOICE review.

### C7 Progression/saves — grafted v37 as proposal proof
Good: 18-key save migration table read from v31 build (keys
verified present in v32 HTML), device-only keys excluded,
old keys kept until two successful loads, paidLoot false,
onboarding/accessibility order sound.
Back to Claude / Neil decisions: level cap 40, branch-every-5,
charm slot need Neil + balance pass; 4 save shapes not extracted
(cb24-helper, cb26-world, cb28-interiors, cb29-interiors) —
extract shapes before any real migration; IndexedDB migration
not implemented in graft (real saves untouched).

### C8 NG+/release/co-op — grafted v38 as design proof
Good: NG+ county start with first run locked St Leonards; PWA
first, no fees without Neil; co-op join-by-code, Silence
identical, solo design target; arena/add caps authored.
Back to Claude / Neil decisions: route proof is circular while
all five sources sit in East Sussex — author placements per
county; co-op 0.6 factor untuned, relay limits must be in Help;
release A/B/C is Neil's pricing call, no choice made.

### C9 Audit — grafted v39; failures visible
Audit replicated exactly: 54 files, 37 failures (28 OSM-not-
checked + 9 no-room-geometry). Honest and useful. Limits:
data-only (no game/phone/FPS), licence ledger not re-audited,
beach-access check passes cloned access points, no clone/
place-authenticity check (C5 template passes audit — add one).
Back to Claude: audit v2.1 with clone detection, beach-material
truth table, county-id/id-namespace checks, return-block format.

## Neil decisions flagged
1. Identity brief sign-offs (C4 districts, C5 seven counties).
2. Cast: Bet Deal, Bexhill helper, Cornwall/Hampshire stand-ins,
   Tomos/Finn placements, Oldest Beacon in Edinburgh.
3. Progression: level cap 40, branches, charm slot.
4. Release A/B/C pricing; co-op priority.
5. Hosting v33–v39 (live remains v29) + phone verdict.
