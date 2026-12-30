# SHORTLIST_AUDIT_LICENCE.md — audit + licence ledger run (Lane A)

Run 2026-12-30 over current docs/builds. £0, canon locked, no build HTML
edited, nothing hosted. Sources read: `BUILD_TIME_RANKING.md` (shortest
list ranks 2–3 = this job), `LICENCES.md`, `STATE.md`, plus the v46
Software Build overlay, `slice/v28-cc0-provenance.json`,
`slice/v25-assets/LICENCE_CREDITS.md`, and a fresh run of the existing
audit tool. This doc reports; it does not fix filed packs or builds —
fixes belong to the coordinator graft (v56+).

**State discrepancy flagged:** `STATE.md` still names v47 as latest local
build, but `slice/Crusade_Britain_v55_L4Audit.html` (2,518,053 bytes,
v48–v55 L-grafts) is on disk. Live hosted build remains **v29**
(`hosted-v29/index.html`, 2,127,625 bytes per STATE.md). Coordinator to
update STATE/state.json — not done here (lane boundary).

## 1. Audit tool run (reproduced, not quoted)

`node slice/audit-v55.mjs --json` → **exit 1, 8 failures, 12 warnings.**
Scanned: 51 overlays, 8 lane docs, 6 contract docs, 62 JSON packs.
Checks by category: json-parsed 62, licence 73, cast 36, silence 168,
beach 28, county-id 31, clone 31, lane-validate 9, wire 258,
wire-notices 256, wire-leaders 15, any8 11, cb54-checks 16,
release-labels 8.

Failures (all in old filed packs, corrections claimed in CB48+ data
layers per v55 overlay — labelled, not hidden):

| # | Category | File | Failure |
|---|---|---|---|
| 1 | cast | `claude-n1n6/N1/C4/.../bexhill/seafront.json` | Old Ken assigned to Bexhill (canon home: shires_midlands) |
| 2 | beach | `claude-n1n6/N2/C5/.../chesil_and_portland.json` | Chesil must be PEBBLE_COBBLE, got SHINGLE_FLINT |
| 3–5 | county-id | `claude-n1n6/N1/C3/.../kent/{canterbury,dover,dungeness}.json` | district ids not namespaced |
| 6–8 | county-id | `slice/packs/kent/{canterbury,dover,dungeness}.json` | same, second tree |

Warnings (12): streetlist Rye HOLD; OSM use without in-file credit in
`slice/v33-claude-c3-overlay.js`; Bet Deal role unconfirmed; v47 Wire
overlay mentions Silence with no RULES/CB31 invariant reference; Cornwall
SAND_ROCK unverified ×2; 11 coastal districts with beach material but no
source field; canterbury/dover/dungeness present in 2 source trees
(coordinator: confirm final copy); 71 identical template door leaves in
old packs; London routes field superseded by CB54 proof.

**Verdict:** no green claim. Data evidence only — Neil A07 verdict +
hosting approval still gate everything.

## 2. Shipped assets & licences (in v55 local / v29 live)

| Material | Source | Licence | In credits? | Status |
|---|---|---|---|---|
| Three.js r188 engine | threejs.org | MIT | Yes, + licence text on opening menu | Ship-safe |
| Textures: Red Brick 03, Asphalt 02, Wood Planks Grey (Rob Tuytel); Beige Wall 001 (Dimitrios Savva & Rico Cilliers); Clay Roof Tiles 02, Dry River Pebbles (Amal Kumar); Concrete Pavement (Charlotte Baglioni), adapted | Poly Haven, per-asset register `slice/v28-cc0-provenance.json` | CC0 1.0 | Yes, named | Ship-safe |
| Animation clips (14) | Mesh2Motion | CC0 1.0 | Yes | Ship-safe |
| Gaits neutral/proud/zombie, adapted (trim/retarget/resample) | 100STYLE — Ian Mason, Sebastian Starke, Taku Komura | CC BY 4.0 | Yes, required credit + "adapted" | Ship-safe with credit |
| HUD icons (Lorc, Delapouite), recoloured | game-icons.net | CC BY 3.0 | Yes, required credit | Ship-safe with credit |
| Key glyphs | Kenney Input Prompts | CC0 | Yes | Ship-safe |
| Street layout facts | OpenStreetMap contributors | ODbL | Yes, "© OpenStreetMap contributors", no imagery copied/traced | Ship-safe with credit; record share-alike/change-indication duties for derived databases |
| Code, story, procedural art/audio, hero/world models, system fonts | Original | Project-owned | Yes | Ship-safe |
| Build/test tools (esbuild MIT, sharp Apache-2.0, Playwright Core Apache-2.0, Chromium, Node, Python/Pillow/NumPy, SVGO + glTF-Transform MIT) | — | as listed | Yes, labelled "not shipped in the game" | Fine; see gap 4 |

## 3. Credits accuracy vs LICENCES.md

Checked the v46 Software Build overlay text (present in v55: "Software
Build" ×9, Poly Haven ×18, OpenStreetMap ×21, 100STYLE/game-icons.net/
Mesh2Motion/Kenney ×4 each, Three.js r188 ×2) against the LICENCES.md
"Currently in the build" table:

- **All required credits present and accurate:** 100STYLE CC BY 4.0 with
  authors + adapted note; game-icons.net CC BY 3.0 with authors +
  recoloured note; OSM © + ODbL + no-imagery note; Three.js MIT;
  Poly Haven CC0 with per-asset authors matching the provenance
  register; Mesh2Motion CC0; Kenney CC0. Optional CC0 credits given
  anyway, as LICENCES.md intends.
- **Stale version labels (accuracy defects, text-only):** credits header
  hardcodes "Credits & licences · v47" inside v55; browser `<title>`
  still "Crusade Britain — v32 Neil Decisions…" in v55. Fix at graft:
  derive/refresh both per version so Neil's phone test isn't confusing.
- **Menu pointer present:** opening-menu credits patched to point at
  Beacon Phone → Software Build, and the old "all other art…" line
  corrected to original/procedural. Good.
- **No paid/AAA claims** in credits text; £0 footer present.

## 4. Gaps & holds (do not ship further until cleared)

1. **Generated art — prototype-only, still embedded.** `art/` holds 25
   generated files with no licence record (LICENCES.md hold). Both live
   v29 and local v55 contain **4 `data:image/webp` embeds**, consistent
   with the v16 embedding LICENCES.md describes. Until provenance/rights
   are confirmed or the images are replaced with CC0/original art, this
   blocks any paid release and should be called out before wider
   public promotion. Highest-priority licence gap.
2. **Streetlist HOLD.** streetlist.co.uk Rye street lengths: terms
   unchecked. Present in filed pack
   `claude-n1n6/N1/C4/.../pevensey_rye/rye.json` (audit warning) and
   "streetlist" appears ×4 in v55 HTML — coordinator to confirm whether
   shipped data derives from it; replace with OSM or check terms before
   calling it verified sourced data. Do not ship as verified.
3. **Walking-guide facts unnamed** (LICENCES.md): not auditable until
   sources are named.
4. **Ledger incompleteness (low risk):** build/test tools credited
   in-game are not rows in LICENCES.md's table. Add rows (or a tools
   subsection) at next ledger edit so screen and ledger stay in sync
   per LICENCES.md's own rule.
5. **Quaternius-tagged Mesh2Motion clips** (`idle-shield`, `jog`,
   `sprint`, `hit-chest`, `push`, `spell-simple-shoot`, `idle-talking`,
   `roll`): downloaded, not baked — re-verify provenance before shipping.
6. **Raw mocap** `slice/mocap-bakeoff/bvh/` (11 entries on disk): CMU
   terms forbid raw redistribution; ship trimmed/retargeted clips only,
   never publish the raw folder. ACCAD CC BY 3.0 / CMU acknowledgement
   required if used — not currently credited because not shipped; log
   before any use.
7. **KayKit animations:** CC0 claimed, not downloaded; verify + log on
   download.
8. **OSM in-file credit warning** on `slice/v33-claude-c3-overlay.js`:
   ledger + in-game credits may cover it, but verify at graft.
9. **Pub/music not yet shipped, so not yet credited:** pub prototype
   (`slice/pub-rest-drink-overlay.js`, un-grafted; "Rested" ×0 in v55)
   and music (`slice/God_Save_The_King_Orchestra_v2.mp3` 2.6 MB,
   `God_Save_The_King.mp3` 1.5 MB, `Lampkeepers_March.mp3` 1.2 MB;
   "God Save" ×0 in v55). At graft: log provenance/licence for each MP3
   in LICENCES.md + Software Build before it ships, and note the
   alcohol/PEGI implication flagged in BUILD_TIME_RANKING.md. God Save
   the King integration still needs Neil's explicit okay after listening.
10. **Poison list stands** (LICENCES.md): Mixamo raw, Fab/Unity/Blendkit
    freebies, Sketchfab Standard, NC/ND/SA, BBC SFX, AI free tiers for
    shipped art, Google Maps imagery/tracing, OSM tile hotlinking,
    trademarks/badges/plates. Nothing in this run found poison in the
    shipped set beyond gap 1's unverified generated art.

## 5. Recommended coordinator actions at graft (v56+)

1. Refresh credits header version + `<title>` per build.
2. Confirm/replace the 4 embedded webp images; record outcome in
   LICENCES.md either way.
3. Resolve streetlist: terms check or OSM replacement; update ledger.
4. Add build-tools rows to LICENCES.md; log pub/music provenance before
   grafting them; add Software Build lines in the same version.
5. Confirm final Kent pack tree (delete or mark superseded copy) to
   clear 3 county-id warnings; keep the 8 filed-pack failures labelled
   until packs are corrected or formally superseded.
6. Re-run `node slice/audit-v55.mjs` after graft; record exit code
   honestly. Re-verify all licences before any paid release.
