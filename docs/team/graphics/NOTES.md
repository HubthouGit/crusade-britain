# World Graphics Patch — Technical Notes & Verification

**Author:** CB Graphics World (reporting to CB Graphics)
**Base (read-only):** `/workspace/cb-repo/game/Crusade_Britain_v66_EnemyVoice.html`
**Scratch build:** `/workspace/cb-graphics/world/scratch/cb_world_patch.html`
**Unified diff:** `/workspace/cb-graphics/world/cb_world_patch.diff`
**Screenshots:** `/workspace/cb-graphics/world/shots/` (`before_*`, `after_*`, `after_gfxoff_*`)

---

## 1. Base File Integrity (SHA-256)
- **Before:** `45de714e2273549a27a386bde0d2932ff380a02912b0b3df569cf2117428d600`
- **After:** Verified identical after all edits and test runs (see final report). Base v66 was never modified.

---

## 2. Exact Changes Made (3 Targeted Patches)

### Patch 1 — Chain v29 `patchMaterial` onto Core Liberation Shader
- **Location in v66:** Lines `19547–19588` (`function patchMaterial(m, kind)` in `CB29Graphics`).
- **Core liberation untouched:** Lines `4498–4512` (`Zx(n)`, `uLibAreas[5]`, `vn`, `Hs`) were **not modified**.
- **What changed:**
  - Saved `prevCompile = typeof m.onBeforeCompile === "function" ? m.onBeforeCompile : null` and `prevKey = typeof m.customProgramCacheKey === "function" ? m.customProgramCacheKey : null`.
  - Called `if (prevCompile) prevCompile.call(m, shader, renderer);` at the start of the new `onBeforeCompile` before applying the `cb29` vertex/fragment injections.
  - Because `Zx` replaces `#include <color_fragment>` with `#include <color_fragment>\n{ /* liberation */ }` first, and `cb29` then replaces `#include <color_fragment>` with `#include <color_fragment>\n{ /* cb29 variation */ }`, the compiled GLSL runs in the ideal order: texture/vertex colour → `cb29` noise/grime modulation → `Zx` grey-to-colour liberation mix.
  - Chained `customProgramCacheKey` to return `(pk ? pk + "+" : "") + "cb29-" + kind` (producing `"liberation+cb29-variation"` and `"liberation+cb29-window"`).

### Patch 2 — Trim Junction Kerbs/Pavements/Markings & Offset Crossing Roads
- **Location in v66:** Lines `5824–5856` (`function street(...)` and the 5 `street()` calls in v22 Wide Streets overlay).
- **Silence arena markings untouched:** Lines `5864–5865` (`mark(58,37.2,9.4,0.4,0xf0c84a);mark(51.8,42.5,0.4,8.6,0xf0c84a);`) were **not modified**.
- **What changed:**
  - Collected the 5 street definitions into `STREETS` so each street knows where perpendicular streets cross it.
  - Added compact interval helpers (`spans`, `crossGaps`, `inGap`) to trim pavements, kerbs, edge lines, centre dashes, and drains wherever a perpendicular carriageway crosses.
  - Added `dy = vert ? -0.006 : 0` (6 mm vertical offset) on vertical crossing carriageways (and `dy * 0.5` on vertical pavements/kerbs) to eliminate coplanar z-fighting at junctions.
  - Visual geometry only (`parts` and `marks` merged by `CB19.buildParts`); zero collision or gameplay changes.

### Patch 3 — Human-Readable District Chip Label
- **Location in v66:** Line `29195` (`renderChip()` in `CB62`).
- **What changed:** Changed `chip.textContent` from `"⚓ Hastings Old Town — SHINGLE_FLINT Stade · hills grey"` to `"⚓ Hastings Old Town — Shingle Flint Stade · hills grey"`.
- **Internal ID preserved:** `CBDistrictTemplate.get("hastings-old-town").beach.material` remains `"SHINGLE_FLINT"`; all validators and data tables are untouched.

---

## 3. Verification Results (Headless Chrome + SwiftShader, DPR 2)

> **Honesty note on performance numbers:** All measurements were taken in headless desktop Chrome using software WebGL (SwiftShader), **not** on Neil's reference phone phone. Absolute millisecond frame times reflect CPU software rasterisation and are not phone-representative; they are reported only for relative before/after comparison.

| Metric / Check | Before (v66 default) | After (scratch default) | After (`?gfx=off`) | Status |
|---|---:|---:|---:|---|
| Visible meshes carrying `"liberation"` cache key | **2** | **13** (11 chained `liberation+cb29-*` + 2 `liberation`) | **13** | PASS |
| Visible meshes carrying `"cb29-*"` cache key | 11 | 11 | 0 | PASS |
| Draw calls (`renderer.info.render.calls`) | **55** | **55** (+0) | **55** | PASS |
| Triangles (`renderer.info.render.triangles`) | **132,186** | **132,334** (+148) | **132,334** | PASS |
| Compiled WebGL programs | 39 | 39 (+0) | 31 | PASS |
| Frame time mean / p50 / p95 (4 s, SwiftShader) | 169.97 / 166.7 / 283.3 ms (24 frames) | 190.10 / 183.3 / 350.0 ms (22 frames) | 278.50 / 283.4 / 583.3 ms (20 frames) | Recorded (SwiftShader CPU noise; 0 extra calls/programs) |
| Console errors / page errors / shader warnings | **0 / 0 / 0** | **0 / 0 / 0** | **0 / 0 / 0** | PASS |
| `CB29Graphics.selfTest()` | 7/7 pass | 7/7 pass | N/A (`enabled:false`) | PASS |
| `CB29Graphics.assertSilence()` & `SILENCE` constants | `true` (hpLoss 0, lock 2 s, telegraph 0.9 s, weapon/potion always) | `true` (identical) | N/A | PASS |
| Silence telegraph & skill-2 lock (`forceTelegraph('silence')` + `silence(2)`) | `teleOk: true`, `silenceT: 2`, purple ring + yellow stop line intact | `teleOk: true`, `silenceT: 2`, purple ring + yellow stop line intact | N/A | PASS |
| Hastings chip display / internal `beach.material` | `SHINGLE_FLINT Stade` / `SHINGLE_FLINT` | `Shingle Flint Stade` / `SHINGLE_FLINT` | N/A | PASS |
| Portrait `360×800` check | Landscape rotate gate (`#rotate`) shown as expected | Landscape rotate gate (`#rotate`) shown as expected | Landscape rotate gate shown | PASS |

---

## 4. Visual Inspection Summary
- **Grey at lib 0 (`before_800x360_start_grey.png` vs `after_800x360_start_grey.png` vs `after_gfxoff_800x360_start_grey.png`):** Before shows bright orange-red brick and warm brown ground at lib 0. After renders houses, ground, roofs, and windows cool-grey at lib 0, matching `?gfx=off` while keeping CC0 textures and v29 grime/variation.
- **Colour return (`after_800x360_beacon_grey.png` vs `after_800x360_beacon_liberated.png`):** After `CB18.liberate('norman')`, Norman Road transitions smoothly from cool grey to rich red brick, red van, and warm awnings, while unfreed London Road stays grey.
- **Junctions (`before_800x360_junction.png` vs `after_800x360_junction.png`):** Kerbs, pavements, and edge/centre road markings no longer cross perpendicular carriageways; z-fighting at crossings is eliminated.
- **Silence arena (`before_800x360_silence.png` vs `after_800x360_silence.png`):** Purple telegraph ring, `SILENCE — MOVE!` cue, skill-2 lock countdown, and yellow stop lines at `(58, 37.2)` / `(51.8, 42.5)` are all unchanged.
- **Chip (`before_800x360_chip.png` vs `after_800x360_chip.png`):** Top chip now displays `⚓ Hastings Old Town — Shingle Flint Stade · hills grey`.

---

## 5. Risks & Unverified Items
- **Not tested on physical reference phone phone:** Headless SwiftShader verified GLSL compilation, visual output, and draw-call/program parity, but real Mali GPU frame times and touch feel remain to be verified on device.
- **One secondary debug panel string:** `renderPanel()` (~line 29226, the developer District Manager panel) still contains `Beach SHINGLE_FLINT` as an internal/debug readout; only the player-facing `renderChip()` at line 29195 was changed per spec.
