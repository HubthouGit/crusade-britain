# LICENCES.md — what may ship, what is poison, credits owed

Last updated: 2026-12-30. **Licence before download.** This repo is public
and the game is a single HTML file: every asset is extractable, so the bar
is stricter than most games. Log every third-party item here *before* it
enters a build: source, licence, attribution text, date checked, ship status.
Re-verify before any paid release. Full research: TOOLS_RESEARCH.md,
ASSET_PIPELINE.md, ASSET_SPEED_VERDICT.md, ASSET_INTEGRATION.md.

## Safe to ship (raw, in public repo)

CC0 · CC BY (with credit + "adapted" note where changed) · MIT · ISC · OFL
fonts. Paid release stays open with these. GPL *tools* are fine (Blender
output is ours); GPL *code* is never inlined into the game.

## Poison however "free" (no-redistribution / wrong terms)

Mixamo raw files · Quaternius QAL-tagged clips (hold, see below) ·
Fab/Unity/Blendkit freebies · Sketchfab Standard · Sonniss/Pixabay raw ·
NC/ND/SA licences · Editorial · BBC Sound Effects · REAPER past trial ·
AI free tiers for shipped art · Google Maps tiles/imagery/tracing (look
only) · OSM tile hotlinking. Trademarks are separate from copyright:
no badges, logos, brand grilles, readable plates, GDS Transport/Johnston.

## Currently in the build — credits owed

In-game credits screen: Beacon Phone → **Software Build** (v46,
`slice/v46-software-build-overlay.js`), plus a Settings entry and an
opening-menu pointer. Keep that screen and this table in sync — any new
third-party item gets a row here *and* a line there before it ships.

| Material | Source | Licence | Credit required |
|---|---|---|---|
| Three.js r188 | threejs.org | MIT | Licence notice in file |
| Textures (brick/stucco/roof/asphalt/paving/shingle/wood, adapted) | Poly Haven (Rob Tuytel, Dimitrios Savva/Rico Cilliers, Amal Kumar, Charlotte Baglioni — per-asset register `slice/v28-cc0-provenance.json`) | CC0 1.0 | Optional, given in Software Build |
| Animation clips (14) | Mesh2Motion | CC0 1.0 | Optional, given anyway |
| Gaits neutral/proud/zombie | 100STYLE — Ian Mason, Sebastian Starke, Taku Komura | CC BY 4.0, adapted | **Required** (text in slice/v25-assets/LICENCE_CREDITS.md) |
| HUD icons | game-icons.net (Lorc, Delapouite) | CC BY 3.0 | **Required** (Beacon Phone → Software Build) |
| Key glyphs | Kenney Input Prompts | CC0 | Optional |
| Street layout facts | OpenStreetMap contributors | ODbL | "© OpenStreetMap contributors" |
| CB76 Dot skinned model (J10a) | Original/procedural code (CPU linear-blend skinning, rounded geometry via PP_pi) | Project-owned | — |
| CB77 Enemy family skinned model (J10b) | Original/procedural code (CPU linear-blend skinning, rounded geometry via PP_pi) | Project-owned | — |
| CB78 Class kit overlays (J15) | Original/procedural code (rounded per-class weapon/armour overlays via PP_pi) | Project-owned | — |
| CB79 Door spawn wiring (J5) | Original/procedural code (door spawn-actor logic) | Project-owned | — |
| Everything else | Original/procedural (code, atlas, audio, icons identity) | Project-owned | — |

## Hold / unverified — do not ship further until cleared

- `art/` generated images (embedded in v16): **no licence record found.
  Prototype-only.** Confirm provenance/rights before any paid release;
  prefer replacing with CC0/original in the texture/art rungs.
- Quaternius-tagged Mesh2Motion clips (`idle-shield`, `jog`, `sprint`,
  `hit-chest`, `push`, `spell-simple-shoot`, `idle-talking`, `roll`):
  downloaded, **not baked**. Re-verify provenance before shipping.
- Raw mocap folders (`slice/mocap-bakeoff/bvh/`): CMU terms forbid raw
  redistribution. Ship trimmed/retargeted clips in-game only; never publish
  the raw folder. ACCAD (CC BY 3.0) / CMU acknowledgement required if used.
- KayKit animations: CC0 claimed, not yet downloaded (manual £0
  click-through). Verify on download, then log here.

## Approved sources for future downloads (check per file anyway)

Poly Haven + ambientCG (CC0 PBR/HDRI) · Kenney (CC0) · game-icons.net
(CC BY) · Freesound **CC0-filtered only** · Rocketbox (MIT, test first) ·
MPFB/MakeHuman (CC0 body) · OFL fonts (Barlow/Inter/IBM Plex Mono subsets).
Download the substrate, build the identity: county buildings, hero/classes,
vehicles and BeaconOS identity are ours (ASSET_SPEED_VERDICT.md).

## Claude N1–N6 licence notes — 2026-12-30

- OpenStreetMap-derived street lengths (Canterbury, via OSM-derived secondary source): © OpenStreetMap contributors, ODbL. Neil approved OSM-derived data with credit in `NEIL_APPROVALS_N1-N6.md`; credit shown in game from v40. Record ODbL attribution/share-alike/change-indication obligations for derived databases.
- streetlist.co.uk Rye lengths: terms unchecked — HOLD, do not ship as verified sourced data until terms checked or replaced with OSM.
- Walking guides: facts only claimed, sources unnamed — not auditable until named.
- No images/code/fonts/audio/models added by N1–N6; repo ledger not fully re-audited.
