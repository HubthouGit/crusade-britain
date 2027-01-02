# World Style Retune — Status & Specification

**Author:** CB Graphics World (reporting to CB Graphics)  
**Date:** 2026-12-30 (UTC)  
**Status:** Stopped on owner STOP order after applying the atlas-only patch (Items 2 & 4) to the scratch copy. No runtime/headless tests or screenshots were completed.

---

## 1. Base File Integrity (SHA-256)
- `/workspace/cb-repo/game/Crusade_Britain_v66_EnemyVoice.html`: `45de714e2273549a27a386bde0d2932ff380a02912b0b3df569cf2117428d600` (untouched)
- `/workspace/cb-repo/game/Crusade_Britain_v67_HUDTidy.html`: `84b3f09dcf9e91b53389eb6bbfa037467d15a14541b35660e6e6aa8fdf81d119` (untouched)
- Base patch copy `/workspace/cb-graphics/world/v67-rebase/cb_world_patch_on_v67.html`: `78e275db18b8220f5b7997c4951cf078b9194678019c369d685cfa9664153778` (untouched)
- Core liberation lines `4500–4515` (`Zx(n)`, `uLibAreas[5]`, `lum*(0.9,0.96,1.06)`, `Hs`): verified **byte-identical** (`diff -u` exit 0) between pristine v67 and `scratch/cb_world_style.html`.

---

## 2. What Is Done vs. What Is Left

### Done
- Created `/workspace/cb-graphics/world/style/scratch/cb_world_style.html` from `cb_world_patch_on_v67.html` with **only Item 2 (procedural atlas textures in `paintCell`) and Item 4 (no amber in base palette)** applied.
- Reverted/excluded Item 1 (GRADE table, fog, v21 fog) and Item 3 (wet-surface sheen roughness tuning in `v29` `tuneMaterials`) per the lane reassignment to CB Graphics Lighting.
- Generated unified diffs:
  - `/workspace/cb-graphics/world/style/cb_world_style.diff` (base v67-rebase -> style scratch; only hunks `@@ -5179,78 +5179,87 @@` and `@@ -5264,10 +5273,10 @@` in `paintCell`).
  - `/workspace/cb-graphics/world/style/cb_world_style_full_v67.diff` (pristine v67 -> style scratch, including liberation chaining + junction trims + atlas retune).

### Left (Not Run Due to STOP Order)
- Headless Chrome/SwiftShader before/after screenshots at `800x360` and `360x800` (grey start, freed beacon at `(-50,-21)`, dusk wet street via `localStorage["cb19-daynight"]="dusk"`, `?tex=proc` view, `after_800x360_grey_dim40.png` dim-screen readability check, and exported procedural atlas PNGs).
- Headless runtime checks: `renderer.info` draw calls (~55), triangles, program count (39), liberation mesh count (13), `CB29Graphics.selfTest()` (7/7), `assertSilence()`, Silence telegraph/banner/lock behavioural test, 4 s frame times (mean/p50/p95), and 0 console/page/GLSL errors.
- On-device Galaxy reference phone verification.
- Separate `NOTES.md` and `VFX_HANDOFF.md` files (all handoff details are consolidated below).

---

## 3. Exact Atlas Changes Applied (Items 2 & 4)

**Location:** `paintCell(c, name, x, y, mode)` in v21 procedural PBR atlas, lines `5179–5282` of `cb_world_style.html` (replaces lines `5179–5273` of `cb_world_patch_on_v67.html`).  
**Budget:** Same `1024x512` atlas, same 8 cells (`256x256` each), same seed (`20261230`), 0 new textures/draw calls/programs. `applyPBR` `normalScale`/`metalness` signatures untouched so `CB28CC0.identifyMaterial()` keeps working.  
**Item 4 (Amber sacred):** Zero amber hues added to any atlas cell.

| Cell | Before (v67-rebase) | After (`cb_world_style.html`) |
|---|---|---|
| **`brick`** | Lime mortar `#cfc8ba`, warm brick `rgb(212*v,172*v,148*v)` (`v=0.78..1.05`), warm speckles | Soot-dark mortar `#6a6662` (H `#303030`), weathered brick `rgb(194*v,152*v,134*v)` (`v=0.74..1.02`), charcoal/soot speckles (`#464240,#5c5450,#8e7668,#a6968a`), top eaves soot gradient `rgba(24,28,34,.44)->0` over top 62%, damp base gradient `rgba(26,32,38,.28)` over bottom 18%. Roughness kept `#c8c8c8`/`#a8a8a8`. |
| **`stucco`** (stone/render) | Warm beige `#ddd8cc`, sweeps `#a89f8e/#ddd6c6`, lower grime `rgba(50,54,48,.34)` | Cool wet grey stone/render `#b6bcc2`, sweeps `#828a92/#c8ced2`, cracks `rgba(42,48,54,.52)`, speckles `#687078,#c8ced4,#4e565e`, damp foot gradient `rgba(28,34,42,.38)` over bottom 35%. Roughness kept `#bcbcbc`. |
| **`roof`** | Warm clay arched tiles `32x32`, base `#6e625a`, tile `rgb(172*v,142*v,126*v)` | Blue-grey Welsh slate rectangular courses `tw=32, th=24` staggered, base `#3c4652` (H `#282828`), slate `rgb(110*v,124*v,140*v)` (`v=0.76..1.12`), dark course shadow `rgba(18,24,30,.52)` (3 px), restrained moss `#3a483c,#4a5848,#2c3630`. Roughness kept `#b4b4b4`/`#9c9c9c`. |
| **`asphalt`** (roads) | Flat speckled asphalt `#82888c`, 4 tar lines, 7 puddles | Staggered granite setts/cobbles (`cw=24, ch=16`) in albedo + height; mortar joints `#424a52` (H `#2a2a2a`, R `#787878`); setts `rgb(122*v,130*v,140*v)` (`v=0.78..1.14`, H `186*v`, R `#8e8e8e`); stone speckles; original 7-puddle band preserved (`#262626..#343434` rough). |
| **`paving`** | Warm-grey slabs `128x64`, base `#a9adb0`, slab `rgb(196*v,198*v,194*v)` | Staggered cool slate flagstones `64x48`, joints `#4a525a` (H `#383838`, R `#6e6e6e`), slabs `rgb(156*v,162*v,168*v)` (`v=0.82..1.08`, H `#c0c0c0`, R `#8c8c8c`), cool speckles, original 5-puddle band preserved. |
| **`shingle`** | Warm tan pebbles `#6a655c`, `rgb(178*v,170*v,154*v)` | Cool wet grey coastal shingle/stone `#4e565e`, pebbles `rgb(142*v,148*v,154*v)`, cool sky glint `rgba(220,232,244,.26)`, dark damp seaweed flecks `#344236,#26322a`. Roughness kept `#a4a4a4`/`#989898`. |
| **`wood`** | Unchanged | Unchanged (groyne timber). |
| **`hedge`** (grass/foliage) | Base `#3c4c34`, ellipses `rgb(66*v,92*v,52*v)` | Damp dark grass/hedge base `#2c3b2c`, ellipses `rgb(50*v,76*v,48*v)` (`v=0.65..1.25`). Roughness kept `#c4c4c4`/`#b0b0b0`. |

> **Important runtime note on `CB28CC0`:** On default boot (`?tex` absent), `v29` `applyCC0Default()` (`~line 19745`) calls `CB28CC0.setMode("cc0")`, which swaps `brick`, `asphalt`, `paving`, and `shingle` to embedded Poly Haven CC0 scans (matched by `normalScale`/`metalness`). Thus these procedural atlas updates show immediately at boot before CC0 decode, in `?tex=proc` / CC0 fallback, and permanently on unswapped cells (`hedge`, `roof`, `stucco`, `wood`).

---

## 4. Handoff Notes for CB Graphics Lighting & CB Graphics VFX

### A. For CB Graphics Lighting (Grade & Wet-Surface Sheen Proposals — NOT Applied)

1. **Global Grade (`v29` `GRADE` table, `~line 19516` in `cb_world_patch_on_v67.html`)**  
   Proposed slate-blue unliberated `[0]` end that stays readable on a dim phone (slate, not black; `exposure` not reduced, `hemiInt` slightly lifted) while keeping freed `[1]` warm low sun and leaving `fogNear`/`fogFar` untouched for VFX:
   - `exposure`: `[1.18, 1.30]` (unchanged; passes `selfTest` band `>=1.1` and `<=1.35`)
   - `hemiSky`: `0x64788c` -> `0x58718e` at `[0]`; keep `0x7d94ad` at `[1]`
   - `hemiGround`: `0x33291f` -> `0x2a313a` at `[0]` (cold wet slate-soot shadows instead of warm brown); keep `0x4a3d30` at `[1]`
   - `hemiInt`: `1.45` -> `1.48` at `[0]` (dim-screen readability lift); keep `1.70` at `[1]`
   - `dirColour`: `0xc3ced4` -> `0xaec4d8` at `[0]` (cold grey-blue); keep `0xffd9a8` at `[1]` (warm low sun)
   - `dirInt`: `[2.9, 3.7]` (unchanged)
   - `fogColour`: `0x39434c` -> `0x323f4f` at `[0]` (slate-blue); keep `0x46586a` at `[1]`
   - `bg`: `0x232e3a` -> `0x1d2b3c` at `[0]`; keep `0x2c4258` at `[1]`
   - `heroInt`: `[9, 7]`, `windowEmissive`: `[0.95, 1.35]` (unchanged)

2. **Bug discovered — v21 vs v29 Fog/Grade Fight (`~lines 5746–5753` vs `~lines 19702–19733`)**  
   `v21`'s 5 Hz loop (200 ms) unconditionally writes `scene.fog.color`, `scene.fog.near` (`38+maxA*8`), `scene.fog.far` (`122+maxA*14`), `scene.background`, `hemi.intensity`, `dir.intensity`, and `dir.color`, while `v29`'s 4 Hz `readWorld() -> applyGrade()` (250 ms) writes its own `GRADE` values (`fogNear [34,44]`, `fogFar [118,134]`, etc.). When Lighting updates `v29` `GRADE`, guard `v21` lines `5746–5753` with `if(!(window.CB29Graphics&&window.CB29Graphics.state&&window.CB29Graphics.state().enabled))` so `v29` wins cleanly without 200 ms/250 ms strobing while `?gfx=off` keeps pure v28 behaviour.

3. **Wet-Surface Sheen (`v29` `tuneMaterials()`, `~lines 19665–19672`)**  
   Works in both default (`cc0`) and `?tex=proc` modes without touching `normalScale`/`metalness` (which `CB28CC0.identifyMaterial()` relies on):
   - `asphalt` (`metalness ~ 0.08`): `m.roughness` `0.68` -> `0.48`
   - `paving` (`metalness ~ 0.02`): `m.roughness` `0.76` -> `0.58`
   - `shingle` (`metalness ~ 0.00` with `m.map`): add branch `m.roughness = 0.78` (currently left at `1.0`)
   - `brick` (`metalness ~ 0.04`): `m.roughness` `0.88` -> `0.84`
   - `envMapIntensity`: `0.55` on wet ground (`asphalt`/`paving`), `0.45` on others.

### B. For CB Graphics VFX (Fog Density & Colour Floor)
- **Fog density (left untouched):**
  - `v29` `GRADE` (`~line 19520`): `fogNear: [34, 44]`, `fogFar: [118, 134]`
  - `v21` boot (`~line 5415`): `near = 38`, `far = 122`
  - `v21` 5 Hz lerp (`~line 5747`): `near = 38 + maxA*8`, `far = 122 + maxA*14`
  - Note: `v29` `selfTest()` asserts `g1.fogFar > g0.fogFar`.
- **Colour floor:** Core `Zx` shader (`~lines 4502–4512`, **do-not-touch**) uses `0.16 + 0.84 * lib` (16% colour retained at `lib=0`), whereas the style bible targets `saturation x0.45`. Changing it requires either a non-core overlay approach or an explicit lead/Neil waiver on core `Zx`.

---

## 5. Files Created Under `/workspace/cb-graphics/world/style/`
- `/workspace/cb-graphics/world/style/STATUS_SPEC.md` (this document)
- `/workspace/cb-graphics/world/style/scratch/cb_world_style.html` (atlas-only scratch build)
- `/workspace/cb-graphics/world/style/cb_world_style.diff` (unified diff from `cb_world_patch_on_v67.html`)
- `/workspace/cb-graphics/world/style/cb_world_style_full_v67.diff` (unified diff from pristine v67)
- `/workspace/cb-graphics/world/style/apply_style.mjs` (deterministic patch script used to generate the scratch copy)
- `/workspace/cb-graphics/world/style/verify_style.mjs` (Playwright verification script — written, not completed due to STOP order)
- `/workspace/cb-graphics/world/style/shots/` (empty directory)
