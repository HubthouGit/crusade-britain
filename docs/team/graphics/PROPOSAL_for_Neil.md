# World & Environment Graphics Proposal — For Neil

**Author:** CB Graphics World (reporting to CB Graphics)
**Status:** Proposal only — **not built** into the scratch patch. Awaiting Neil's go-ahead.
**Constraints:** £0, code-only (no new art/assets/licences), no likenesses/IP, canon locked, Silence invariant and combat telegraphs untouched.

---

## Item 2 — Per-Area Liberation for Emissive Windows, Lamp Glows, Beacon Flame, and (Optional) Characters

### Problem
Even with Fix 1 chaining the v29 overlay onto the core liberation shader (`Zx`), three prominent world elements stay warm/bright in unfreed grey areas:
1. **Lit windows** (`windowMats`, v29 `applyGrade()` ~lines 19668–19670): currently driven by a single global `S.lib` (`max` across all 5 areas) rather than each window's own area.
2. **Lamp glows / halos / wet pools** (v21 merged additive lamp mesh, ~lines 5410–5470): static warm amber additive cards at full intensity even when an area is at `lib = 0`.
3. **Beacon flame** (core beacon mesh, ~lines 4498–4512): always renders bright gold regardless of whether its area is grey, contesting, or freed.
4. **Characters / NPCs (optional):** hero and town figures are outside `mi`'s `Zx` loop or have bright outfits in grey zones; optionally, non-combat town NPCs (never enemies/telegraphs/hero readability markers) can carry a gentle partial desaturation in grey areas.

### Proposed Approach & Code Locations
- **Windows (v29 `patchMaterial(m, "window")` ~lines 19555–19572):** Sample `uLibAreas[5]` (already bound via chained `Zx`) inside the `#include <emissivemap_fragment>` block to compute local `lib` at `vCb29Wp.xz`. Scale `totalEmissiveRadiance` from a dim cool-curtained state at `lib = 0` (`~0.25×`, cool tint) to warm lit windows at `lib = 1` (`1.0×`, warm amber). Remove the global `windowMats` intensity override in `applyGrade()` (~line 19668) or cap it to the night multiplier only.
- **Lamp glows (v21 lamp mesh ~lines 5410–5470):** Attach `Zx` (or a 6-line `onBeforeCompile` sampling `qd` / `uLibAreas[5]`) to the merged additive lamp material so halos and wet reflection streaks shift from dim pale slate-blue at `lib = 0` to warm sodium-amber at `lib = 1`.
- **Beacon flame (core/v21 beacon update ~line 4512 or v29 `readWorld()`):** Update each area's beacon flame emissive/colour and scale from a **dim blue-grey pilot flame** at `amount = 0` to **full gold** at `amount = 1`, driven directly by `vn[area].amount`.
- **Optional NPC desaturation:** Apply a lighter liberation mix (e.g. `0.45 + 0.55 * lib`) to non-hostile town NPC materials only. **Exemptions (hard rule):** enemy combat telegraphs (Silence purple ring, red/amber attack cones), quest markers, beacon pickup prompts, and hero weapon/readability highlights are never desaturated or dimmed.

### Phone Cost & Budget
- **Cost:** £0 (pure GLSL/JS, zero new assets).
- **Phone performance:** **0 extra draw calls**, **0 extra triangles**, **0 extra textures**. Window and lamp shaders reuse the existing `uLibAreas[5]` uniform array (5-iteration distance loop already running on world geometry); beacon flame update is 5 CPU colour lerps at 4 Hz. Negligible Mali GPU impact.

---

## Item 3 — 4–6 Second Liberation Wave Front from the Beacon

### Problem
When an area is freed (`Hs(n)`, line 4512), `amount` eases smoothly (`1 - exp(-0.55 * dt)`), so colour fades in uniformly across the whole area radius. A visible expanding wave front radiating from the beacon makes liberation feel earned and unmistakable on a small phone screen.

### Proposed Approach & Code Locations
- **Reuse the existing v21 liberation ring (`ring` / `ringMat` / `ringT`, lines 5505–5511 and 5725–5743):**
  - Currently `ring` spawns at `hero.x, hero.z` and expands for 3 s (`rs = 1 + ringT * 7`).
  - Retarget it to spawn at the **liberated area's beacon / centre** `(vn[id].x, 0.09, vn[id].z)` and expand over **4.5–5.5 s** with an ease-out curve, **clamped to the area's exact radius** `vn[id].r`, fading opacity smoothly at the edge so it never bleeds into a neighbouring grey district.
- **Shader wave coupling (optional phase 2, inside `Zx` or a v29 uniform `uWave[5]`):** Drive a per-area wave radius uniform `rWave = r * easeOut(t / 5.0)` so colour actually sweeps outward behind the ring over 4–6 s, with a subtle warm rim highlight (`+12%` luminance band, 2 m wide) right behind the leading edge.

### Phone Cost & Budget
- **Cost:** £0 (code only, reuses existing 40-box merged ring mesh).
- **Phone performance:** **0 extra draw calls**, **0 extra triangles** (reuses `ring`, 1 draw call only while active during the 4–6 s wave, hidden when idle). Shader wave check adds 1 `smoothstep` per fragment inside the existing 5-area loop.

---

## Minor Colour & Liberation Points (For Neil's Ruling)

1. **Unfreed colour floor: 16% vs Style Bible's saturation ×0.45**
   - **Location:** Core `Zx(n)` (~line 4512): `diffuseColor.rgb = mix(grey, diffuseColor.rgb, 0.16 + 0.84 * lib);`
   - **Observation:** At `lib = 0`, unfreed areas keep only **16%** of original saturation (heavily cool-grey), whereas the style bible targets **×0.45** saturation (muted but still distinguishable brick/slate hues).
   - **Recommendation:** Keep 16% if Neil wants maximum "grey-to-colour" drama on phone screens, or test a middle value (`0.28–0.35`) on the reference phone. Changing one constant is £0 and 0 perf cost (note: requires touching core `Zx`, so only on Neil's explicit sign-off).

2. **Overlapping soft area circles (`smoothstep(r, r * 0.5, d)`)**
   - **Location:** Core `vn` area definitions (~line 4498) and `Zx` (~line 4512).
   - **Observation:** `norman` (`(-32,-26), r=44`), `mercatoria` (`(-47,10), r=26`), and `parade` (`(0,49), r=58`) overlap at their outer edges, so liberating Norman Road slightly tints the northern edge of Mercatoria.
   - **Recommendation:** Tighten the feather band to `smoothstep(r, r * 0.75, d)` or trim overlapping radii slightly so each district reads cleanly as its own block until freed. £0, 0 perf cost.

3. **Global colour grade uses `max` area instead of the hero's current area**
   - **Location:** v29 `readWorld()` (~lines 19675–19680): `for (k in lib) max = Math.max(max, lib[k].amount || 0); S.lib = max;`
   - **Observation:** Once *any* single area (e.g. Norman Road) is freed, `S.lib` jumps to `1.0` globally, warming the hemisphere light, directional light, sky background, fog, and exposure even when the hero walks into a still-grey area like London Road or Grand Parade.
   - **Recommendation:** Sample liberation at the **hero's position** `(hero.x, hero.z)` using the same `smoothstep(r, r * 0.5, d) * amount` formula as `Zx` (5 distance checks at 4 Hz on CPU). Then walking from freed Norman Road into unfreed London Road smoothly cools the sky, fog, and lighting back to grey. £0, 0 GPU cost, negligible CPU cost.
