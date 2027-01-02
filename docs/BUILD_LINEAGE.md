# BUILD_LINEAGE.md — which version is which (don't build on a dead line)

Last updated: 2026-12-30. Full diary: PROJECT.md. Topic history:
`~/memory/topics/crusade-britain.md` (Nox-side; not in repo).

## Current line (build on this)

Neil's uploaded **NoobsTech v15** (`~/workspace/user/files/crusade-britain-v15.html`,
adopted 2026-12-30, untouched) → each version a new file in `slice/`,
base untouched:

| Ver | File | What it added | Hosted? |
|---|---|---|---|
| v16 | Crusade_Britain_v16_OneStreetProof.html | Painted-sprite Zone 1 proof, A/B vs v15 | Was live, replaced |
| v17 | Crusade_Britain_v17_Mechanics.html | Silence fairness rework (RULES.md) | No |
| — | Crusade_Britain_EngineProof.html | Raw WebGL2 engine proof → Three.js chosen | No |
| v18 | Crusade_Britain_v18_ThreeJS.html | Real 3D Zone 1, liberation, 4 modern classes | No |
| v19 | Crusade_Britain_v19_Quests.html | Dot's Bell → Form 27B → The Queue, artefacts, day/night | No |
| v20 | Crusade_Britain_v20_SandboxLite.html | Destructibles, barricades, house repairs, stations | **LIVE** (90–100 FPS on Neil's reference phone) |
| v21 | Crusade_Britain_v21_GraphicsExtreme.html | Procedural PBR atlas, rounded figures, audio graft | No |
| v22 | Crusade_Britain_v22_WideStreets.html | True-width streets/pavements, central hero camera, HUD declutter, phone shell, minimap | No |
| v23 | Crusade_Britain_v23_BeaconPhone.html | Handset-look phone, modern vehicles, NPC Talk Screen | No |
| v24 | Crusade_Britain_v24_Graft.html | Helper AI, HUD icons, Hybrid Signal Beacon proof, AI stack | No |
| v25 | Crusade_Britain_v25_Animation.html | Baked animation library (17 clips), gait assignments | No |
| v26 | Crusade_Britain_v26_Framework.html | Stronghold instance, puzzles, trust/chalk, shop interior, physics ph.1, tiers, CC0 proof swap | No — |
Live: https://hubthougit.github.io/crusade-britain/ = v100 Ph Shadow Fix
+ J8/J9 fix batch (Neil approved 2027-01-02: fix all failures, then
host). v99 Park Scope Fix (commit `1e8cc44`) remains in `game/`
untouched. **Hosting any newer build needs Neil's explicit per-build
approval.** (STATE.md is the source of truth.)

## Recent repository builds

| Ver | File | What it added | Hosted? |
|---|---|---|---|
| v69 | `game/Crusade_Britain_v69_StadeHUDQueue.html` | Stade HUD queue and caption layout baseline | No |
| v70 | `game/Crusade_Britain_v70_FreeCoders.html` | Free-coder allocation note; J16 base, untouched | No |
| v71 | `game/Crusade_Britain_v71_BeaconPhoneHUD.html` | Beacon Phone shortcuts and HUD-lite reference; inherited malformed HTML boundary, previous checks used a repaired fixture | No — superseded for review by v72 |
| v72 | `game/Crusade_Britain_v72_PhoneHUD.html` | Phone-only content launchers including Kent and Dot, hidden Build dock button, inherited HTML boundary repaired | No — Nox review and v72 |
| v99 | `game/Crusade_Britain_v99_ParkScopeFix.html` | J7 `park()` scope fix (late spawns during Talk/boss intro); byte-identical live `index.html` | **YES - was live** (commit `1e8cc44`; superseded by v100) |
| v100 | `game/Crusade_Britain_v100_PhShadowFix.html` | `ph`->`swPh` freeze fix + J8/J9 batch (CB75 potato-gated behind CB28; CB28 inside 40-call/60k-tri budget at all tested poses; PP postfx potato bypass; culling ownership + per-frame); byte-identical live `index.html` | **YES - live** (Neil approved 2027-01-02) |
| v101 | `game/Crusade_Britain_v101_FaultReporter.html` | CB88 in-game fault reporter: Beacon Phone tile, Web Speech API dictation + typed fallback, prefilled GitHub issue (Option A), auto-attached context | No - local only, needs Neil per-build hosting approval |

## Retired lines (reference only — do not extend)

- `Crusade_Britain_Slice_v1–v24.html`, `Crusade_Britain_3D_v25–v28.html`,
  `Crusade_Britain_Dungeon_v29–v31.html`, and the v32–v43 Diablo-style line
  (2026-12-29): superseded when Neil adopted uploaded v15. Storyline,
  lessons (fullscreen/grey-bar, phone testing) carried over; code did not.
- Godot route: parked by Neil until a full working HTML version exists.
  Engine verdicts: Three.js now; Godot web disqualified for single-file
  proof (WASM size/multi-file); native later only if Neil reopens it.
- Adobe/Mixamo: skipped by Neil. Mesh2Motion + 100STYLE + ACCAD/CMU +
  procedural instead (MOCAP_ALTERNATIVES.md). Don't reintroduce Adobe as a
  dependency.

## Naming (see AGENTS.md)

`slice/Crusade_Britain_vNN_Name.html` · `slice/vNN-topic-overlay.js` ·
`slice/test-vNN.mjs` · `slice/shot-vNN-viewport-what.png` ·
version specs `VNN_TOPIC.md` in repo root. Never reuse a version number
across lines again — the 2026-12-29 collisions are why this file exists.
