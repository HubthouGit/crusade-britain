# Build Spec for CB Developer — v66 World Graphics Patch

**From:** CB Graphics World (via CB Graphics)
**Base reference:** `Crusade_Britain_v66_EnemyVoice.html` (SHA-256 `45de714e…d600`)
**Diff file:** `/workspace/cb-graphics/world/cb_world_patch.diff`
**Rules:** £0, code-only, no new assets, no likeness/IP, canon locked.

> **DO NOT TOUCH:**
> - Core liberation shader & state (`Zx(n)`, `uLibAreas[5]`, `vn`, `Hs`) around lines **4498–4512**.
> - Silence arena stop-line markings at lines **5864–5865** (`mark(58,37.2,9.4,0.4,0xf0c84a);mark(51.8,42.5,0.4,8.6,0xf0c84a);`).
> - Internal `SHINGLE_FLINT` enum / `HASTINGS.beach.material` data values.

---

## Hunk 1 — Chain `patchMaterial` in `CB29Graphics` (v66 lines 19547–19588)

**Why:** `patchMaterial` previously overwrote `m.onBeforeCompile` and `m.customProgramCacheKey`, stripping the core liberation shader (`Zx`) from 11 of 13 world meshes in the default build.

**Find:**
```js
  function patchMaterial(m, kind) {
    if (m.userData && m.userData.cb29) return false;
    var uni = { value: 1 };
    uniforms.push(uni);
    m.onBeforeCompile = function (shader) {
      shader.uniforms.uCb29Amt = uni;
```

**Replace with:**
```js
  function patchMaterial(m, kind) {
    if (m.userData && m.userData.cb29) return false;
    var uni = { value: 1 };
    uniforms.push(uni);
    var prevCompile = typeof m.onBeforeCompile === "function" ? m.onBeforeCompile : null;
    var prevKey = typeof m.customProgramCacheKey === "function" ? m.customProgramCacheKey : null;
    m.onBeforeCompile = function (shader, renderer) {
      if (prevCompile) prevCompile.call(m, shader, renderer);
      shader.uniforms.uCb29Amt = uni;
```

**Find (in same function, ~line 19584):**
```js
    m.customProgramCacheKey = function () { return "cb29-" + kind; };
```

**Replace with:**
```js
    m.customProgramCacheKey = function () {
      var pk = prevKey ? prevKey.call(m) : "";
      return (pk ? pk + "+" : "") + "cb29-" + kind;
    };
```

*Ordering note:* Calling `prevCompile` first injects `Zx`'s block after `#include <color_fragment>`. When `cb29` then replaces `#include <color_fragment>`, `cb29`'s noise/grime runs *before* `Zx`'s grey-to-colour mix, so unfreed areas stay properly desaturated.

---

## Hunk 2 — Trim Junction Kerbs/Markings & Offset Crossing Roads in `street()` (v66 lines 5824–5856)

**Why:** Crossing roads shared `y = 0.045` (z-fighting) and ran kerbs, pavements, and white edge/centre lines straight across perpendicular carriageways.

**Apply:** Replace lines `5824–5856` using the first hunk of `/workspace/cb-graphics/world/cb_world_patch.diff` (`STREETS`, `spans`, `crossGaps`, `inGap`, updated `street()` with `dy = vert ? -0.006 : 0`). Visual meshes only (`parts`/`marks`); stop immediately before `/* zebra crossings + dropped kerbs */`. Leave lines 5864–5865 untouched.

---

## Hunk 3 — Human-Readable Label in `renderChip()` (v66 line 29195)

**Find:**
```js
      chip.textContent = "⚓ Hastings Old Town — SHINGLE_FLINT Stade · hills grey";
```

**Replace with:**
```js
      chip.textContent = "⚓ Hastings Old Town — Shingle Flint Stade · hills grey";
```

---

## Acceptance Checks Before Merging
1. **Liberation shader count:** At runtime in default build (no query params), count visible meshes whose `material.customProgramCacheKey()` includes `"liberation"` → must be **13** (11 `liberation+cb29-*` + 2 `liberation`), matching `?gfx=off` (**13**).
2. **Visual liberation:** Houses, ground, roofs, and windows render cool-grey at `lib = 0` on Norman Road, turn full colour after `CB18.liberate('norman')`, and unfreed London Road stays grey.
3. **Zero errors & draw-call parity:** 0 console/page/GLSL errors; `renderer.info.render.calls` remains **55** (+0); `CB29Graphics.selfTest()` passes **7/7**.
4. **Junctions:** At `(58, -26)` (London Rd × Norman Rd) and `(58, 42.5)` (London Rd × Grand Parade), kerbs/pavements/edge lines stop cleanly at crossing carriageways with no z-fighting.
5. **Silence invariant:** `CB29Graphics.assertSilence() === true`; `CB18.forceTelegraph('silence')` + `CB18.silence(2)` behave identically; yellow Silence-arena stop lines at `(58, 37.2)` and `(51.8, 42.5)` are intact.
6. **Chip:** Calling `CB62.swapToHastings()` shows `"⚓ Hastings Old Town — Shingle Flint Stade · hills grey"` while `CBDistrictTemplate.get("hastings-old-town").beach.material === "SHINGLE_FLINT"`.
