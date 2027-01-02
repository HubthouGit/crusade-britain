# Crusade Britain — Lighting & Atmosphere Spec for v68

**From:** CB Graphics Lighting · **For:** CB Developer (v68 implementation) · **Review:** CB Graphics (lead)
**Date:** 30 Dec 2026, ~15:35 GMT
**Status:** SPEC ONLY. Nothing has been prototyped or applied. **Every value in this document is PROVISIONAL** until it has been checked against World's new atlas textures and on the Samsung Galaxy reference phone.
**Base audited:** CB Graphics World's v67-rebased liberation-fix file, \`/workspace/cb-graphics/world/v67-rebase/cb_world_patch_on_v67.html\` (SHA-256 \`78e275db…153778\`). Line numbers below refer to that file. They match v67 (\`Crusade_Britain_v67_HUDTidy.html\`, SHA-256 \`84b3f09d…d119\`) up to about line 5823; after World's street changes, later lines sit about 46 lower in v67.
**Rules followed:** £0, procedural only, no external assets. v66, v67 and World's file were not edited, and no version number was minted. No patch HTML and no diff were produced (producer scope change). Per Neil's stop order, no prototype and no screenshots were made.

---

## 0. Summary

- v67 already has a rainy blue-hour look, but it is **not dramatic or wet enough**, and its **liberation warmth is global**: fog, sun, exposure, lamp glow and the amber screen wash all follow the **maximum** liberation across all five areas. Freeing one area therefore warms the lighting over grey areas too.
- The fix proposed here is to keep the **global grade as a weather/time-of-day grade only** (overcast rain, dusk, night), and to carry liberation warmth **locally**, per area, through the \`areaLight\` hook agreed with VFX (lamps, halos) and through per-area window emissive.
- **LEAD DECISION (CB Graphics):** \`readWorld()\` (~19720) drives the global grade from the max over areas. World confirms this is not part of its grey→colour fix, because that fix only restores the per-fragment shader. See §3.
- Cost of the whole proposal: **+0 draw calls, +0 shader programs, +0 textures, +0 lights, +0 post passes** (PROVISIONAL estimate, to be confirmed by CB Developer Performance).

---

## 1. Audit: how the base does lighting and atmosphere

### 1.1 Renderer
- **Three.js r188, WebGL2**, on canvas \`#c\` (line 62). Renderer setup is in the core at **4498**: \`antialias:false\`, \`toneMapping\` set (4498), \`toneMappingExposure = 1.28\`, \`shadowMap.enabled = true\`, \`shadowMap.autoUpdate = false\` (the 1024² directional shadow map is refreshed only at start, on game start and on Low FX change).
- Initial pixel ratio is 0.85, with steps \`[0.7, 0.85, 1, 1.15, 1.25]\`; Low FX forces 0.7 (4498 \`Ut\`, \`Ys\`).
- Canvas 2D is used only to generate procedural textures and the minimap. Full-screen **CSS** layers sit over the canvas (see 1.3). They are compositor blends, not WebGL post passes.

### 1.2 Core lighting rig (4512)
| Item | Where | Current value |
|---|---|---|
| Hemisphere light | 4512 | sky/ground, retuned by v21 (5413) |
| Directional sun \`ti\` | 4512 | \`0xffd090\`, intensity 2.9, casts shadows; retuned by v21/v29 |
| Beacon point light \`ch\` | 4512 | \`0xff9a3c\`, flickers \`52 + sin·10 + sin·6\`, at (−58.5, 2.2, −20.8) |
| Lamp point light \`ll\` | 4512 | \`0xffb45e\`, intensity 38 (0 on Low FX), moves to the nearest of the core lamp heads each frame |
| Core sky dome | 4512 | vertex colours \`0x16233a\` zenith → \`0x3c4c63\` → \`0xc97e3e\` horizon |
| Core fog | 4498 | \`Fog 0x3d4c5e\`, near 42, far 125 (overwritten later by v21/v29) |
| Core lamp heads | \`ls()\` 4512 | 24 lamps; heads merged into the \`glassLit\` mesh, colour \`0xffe0b0\` |
| Core lamp glow sprites | 4512 | one Points mesh, 24 sprites, additive, \`map\` = generated point texture, size 3.4, opacity 0.55, colour **\`0xffc478\`** (amber) |

### 1.3 Overlays that change the look
- **v19 day/night (4676–4688):** \`dayNight()\` sets a **CSS \`filter\` on \`#c\`** from device local time or a manual mode (\`cb19-daynight\`): day \`brightness(1.08) saturate(1.05)\`; dawn \`brightness(.98) sepia(.18) saturate(1.05)\`; dusk \`brightness(.94) sepia(.28) saturate(1.12) contrast(1.03)\`; night \`brightness(.84) contrast(1.05) saturate(.92)\`. It does not touch lights, fog or sky. Other overlays detect "night" by regex on that filter string (\`/brightness\(0\.84\)/\`, 5753 and v29 \`readWorld\`).
- **v21 graphics (5139–5798):**
  - Rig retune 5413–5416: hemi \`0x5a6b7d\`/\`0x2e2a26\` at 1.3; dir \`0xb8c4cc\` at 3.0; fog \`0x39434c\` 38/122; background \`0x232e3a\`.
  - Sky dome 5417–5431: teal-charcoal zenith with an amber break to the S/SW.
  - Lamp grammar 5433–5449: 22 \`lampSpots\`; halo shells \`0xffb45e\`, wet pools \`0xff9a3c\`, streaks \`0xffc978\` and \`0x9fc4d8\`, all merged into one additive mesh \`halos\` at opacity 0.15.
  - Puddles 5450–5455: 30 dark glossy cards \`0x42586a\`, roughness 0.07, metalness 0.25.
  - CSS grade 5656–5663: \`#grade21\` soft-light teal wash, \`#amber21\` screen amber from the top, \`#vig21\` vignette, \`#grain21\` animated grain (stopped under reduced motion), \`#hurt21\`.
  - Live loop 5738–5756 (5 Hz): reads **max** liberation \`maxA\`; fog lerps \`0x39434c → 0x46586a\`, near 38→46, far 122→136; background \`0x232e3a → 0x2c4258\`; hemi 1.3→1.6; dir 3.0→3.7 and \`0xb8c4cc → 0xffd9a8\`; \`halos.material.opacity = 0.15·(night?1.5:1)·(0.55+maxA·0.75)·(1−maxA·0.15)\`; \`#amber21\` opacity 0.26→0.52.
- **v22 (5939–5966):** a cloned hero key/rim point light \`0xffc98a\`, intensity 26, distance 15, placed at hero + (2.6, 4.2, 3.2). Rain streak mesh: 260 boxes, \`0xbcd4e2\`, opacity 0.55 (5913–5917, \`CB22Rain\` 5904). CSS forces \`#grade21\` opacity .72 and \`#amber21\` .65, plus a warm screen "lift" layer \`rgba(255,205,140,.20)\`.
- **v29 graphics (\`CB29Graphics\`, ~19499–19866):** \`GRADE\` table **19516–19524** holds [grey, freed] pairs: exposure 1.18/1.30; hemiSky \`0x64788c\`/\`0x7d94ad\`; hemiGround \`0x33291f\`/\`0x4a3d30\`; hemiInt 1.45/1.70; dirColour \`0xc3ced4\`/\`0xffd9a8\`; dirInt 2.9/3.7; fogColour \`0x39434c\`/\`0x46586a\`; fogNear 34/44; fogFar 118/134; bg \`0x232e3a\`/\`0x2c4258\`; heroInt 9/7; windowEmissive 0.95/1.35. \`applyGrade()\` ~19699 writes all of these plus \`renderer.toneMappingExposure\`. \`readWorld()\` ~19720 runs at 4 Hz and sets \`S.lib\` to the **max** over areas. \`tuneMaterials()\` sets wet roughness: asphalt 0.68, paving 0.76, brick 0.88, envMapIntensity 0.45; puddle cards get envMapIntensity 1.25. Window material (\`patchMaterial(m,"window")\`) gives per-window lit/curtained variation with warm tint \`vec3(1.0,0.78,0.48)\` and cool \`vec3(0.62,0.72,0.86)\`. \`makeHeroLight()\` adds a **third** hero-following point light \`cb29-hero-light\`, \`0xffc98a\`, Medium+ only.

### 1.4 Rain, wet surfaces, lightning
- **Rain:** core \`Xs\` (4512) is 900 points, \`0xaec4dc\`, size 0.09, opacity 0.55, falling at 13 m/s with a 2.2 m/s drift; Low FX draws 380. v22 adds 260 streak boxes (see above), so **rain is drawn twice** (VFX patch \`/workspace/cb-vfx/patches/01-weather-duplicate-rain.patch\` addresses this; VFX owns rain particles). Potato already disables rain.
- **Wet surfaces:** wet look comes from material roughness, the roughness atlas (puddles painted with low roughness, ~5217–5221), the 30 puddle cards, and the painted streaks in the v21 lamp mesh. There are no real reflections and no screen-space effects.
- **Lightning:** none. The only "lightning" hits are icon names.
- **Liberation grey→colour (core, do-not-touch, 4502–4512):** \`Zx(n)\` injects \`uLibAreas[5]\`; per fragment \`lib = max(smoothstep(r, r·0.5, d)·amount)\`; \`grey = lum·(0.9, 0.96, 1.06)\`; \`mix(grey, colour, 0.16 + 0.84·lib)\`. Areas \`vn\` (4498): norman (−32,−26,r44), mercatoria (−47,10,r26), square (30,4,r32), junction (58,38,r28), parade (0,49,r58).

### 1.5 Which fog writer wins: v21 or v29?
Both write \`scene.fog\`, the background, and the hemi/dir intensities. v21 writes at 5 Hz (5746–5752) and v29 at 4 Hz (\`applyGrade\`). Their rAF callbacks run in registration order, so v29, registered later, runs after v21 within the same frame. **v29 therefore wins on any frame where both fire, and v21's values show for at most the gap until v29's next tick (≤250 ms).** At grey (maxA 0) the two mostly agree on colour, but they differ on fog range (v21 38/122 vs v29 34/118). After liberation they diverge more (v21 far 136 vs v29 134, and different timings). World's \`apply_style.mjs\` planned a guard for this ("Guard v21 5Hz fog/light lerp when CB29Graphics is enabled"), but that guard is **not** in the rebase base or in World's current style diff, which now leaves grade, fog and wet roughness to Lighting. **This was reasoned from code order and not measured at runtime** (no browser runs, per the stop order). Recommendation: make v29 \`applyGrade()\` the single owner and skip v21's fog/background/light writes while \`CB29Graphics\` is enabled (World's planned guard). That guard touches only v21 overlay lines 5746–5752, not core code.

### 1.6 World texture handover
World's style diff (\`/workspace/cb-graphics/world/style/cb_world_style.diff\`) retunes the atlas only: soot-stained brick, wet grey stone/render, blue-grey slate roofs, granite setts/cobbles, cool slate flagstones, wet grey shingle, damp dark grass. \`apply_style.mjs\` says the GRADE table, v21 fog and wet-sheen roughness are left to Lighting, and that atlas roughness stays in neutral/matte-to-damp bands. \`STATUS_SPEC.md\` was not present when checked. **All grade values below are PROVISIONAL until seen on World's new textures.**

---

## 2. Ownership boundaries
| Item | Owner |
|---|---|
| Global grade, sun, sky, fog colour, day/night and rain lighting states, wet-surface sheen (roughness/albedo), rim light, lamp and window light warmth, \`areaLight\` values | **Lighting** |
| Lamp halo sprites (tint/alpha from \`areaLight\`), rain-in-halo, rain/mist particles, liberation wave, beacon, colour floor | **VFX** |
| Grey→colour fix, street meshes, atlas textures | **World** |
| Particle caps, tier budgets, resolution | **Performance** |
| Core 4502–4512, Silence code/rings/cues | **Do not touch (anyone)** |

---

## 3. LEAD DECISION for CB Graphics: global grade follows the max over areas

**Finding.** Three global systems warm the whole frame when **any** area is freed:
1. v29 \`readWorld()\` (~19720–19723): \`max = Math.max(... lib[k].amount)\` → \`S.lib\` → \`applyGrade()\` moves exposure, sun colour/intensity, hemi, fog, background, window emissive and hero light toward their freed values.
2. v21 live loop (5738–5756): same max → fog, background, hemi, dir, \`halos\` opacity, \`#amber21\` opacity.
3. v22 warm lift layer and \`#amber21\` add a constant warm screen tint regardless of area.

**Why it matters.** The locked style says colour returns per freed area. The core shader does that per fragment, but the global grade lifts warmth, brightness and exposure across grey areas as well. Freeing Norman Road, for example, warms the sun and fog over still-grey London Road. World confirms this is outside its grey→colour fix.

**Options for the lead (Lighting recommendation: A):**
- **A (recommended). Global grade = weather and time of day only.** Remove liberation from the global grade. Keep the grey-end values (retuned, §4) at all times, and let liberation warmth come only from per-area sources: \`areaLight\` lamps/halos, per-area windows, and VFX's wave/beacon. Cost 0. Needs Neil's OK because it changes the current "freed = brighter/warmer everywhere" feel.
- **B. Grade follows the hero's own area.** Use the liberation amount of the area under the hero (smallest distance/radius, as VFX does). Simple, but the whole frame, including visible grey areas, still shifts when the hero crosses a boundary.
- **C. Keep max-over-areas as it is.** No change; accept the global warm lift.

Lighting does **not** propose editing \`readWorld\` until the lead decides. Whatever is chosen, it must not touch 4502–4512.

---

## 4. Grade, sun, sky and fog tuning (PROVISIONAL)

Target: overcast, rainy, dramatic; muted industrial blues, slates and greys; warm accents kept local. Fog near/far are left to VFX, per World's plan.

| Parameter | Base grey (v29) | **Proposed base (all liberation states under option A)** | Notes |
|---|---|---|---|
| exposure | 1.18 | **1.14** | slightly darker, dramatic; check readability on a dim reference phone |
| fogColour | \`0x39434c\` | **\`0x323f4f\`** | World's proposed colder slate blue |
| bg | \`0x232e3a\` | **\`0x1f2a38\`** | |
| hemiSky | \`0x64788c\` | **\`0x5c6f84\`** | |
| hemiGround | \`0x33291f\` | **\`0x262a2e\`** | removes the warm brown bounce |
| hemiInt | 1.45 | **1.35** | |
| dirColour | \`0xc3ced4\` | **\`0xb4c2cf\`** | cold overcast key |
| dirInt | 2.9 | **2.6** | leaves headroom for local lamp pools |
| fogNear / fogFar | 34 / 118 | **unchanged** | VFX |
| windowEmissive | 0.95 global | **per area, §6** | |

Freed-end values (exposure 1.30, dirColour \`0xffd9a8\`, dirInt 3.7, fog \`0x46586a\`) stay in the table but are **unused under option A**. Under option B or C they would apply, and the freed sun \`0xffd9a8\` is a warm sunset, not the reserved amber.

Sky dome (v21 5417–5431): keep the structure. Reduce the amber break strength in the grey state by about 40% (PROVISIONAL), so the sky reads overcast; the break can stay as a faint warm horizon, since it is sky, not a lamp. Sky vertex colours are per-vertex, so this costs nothing at runtime.

CSS layers: \`#amber21\` is a global amber screen wash whose opacity rises with max liberation (0.26→0.52). Under option A, hold it at **0.18** (PROVISIONAL) or remove its liberation link. The v22 lift layer \`rgba(255,205,140,.20)\` is warm and global; propose **0.10**. Both are global blend layers, and Performance suggests reducing duplicate full-screen blends on Potato/Low, so on the low tier set both to 0 and stop \`#grain21\` animation.

---

## 5. Rain and night lighting states, rim light (PROVISIONAL)

### 5.1 Rain state
- Rain is always on in Act I (bible §4, VFX). Lighting defines the **look** of rain, not the particles: overcast grade above, wet sheen (§7), and lamp pools.
- Optional **heavy-rain** state (proposal): fog colour unchanged, exposure −0.04, dirInt ×0.9. Drive it from the existing audio state \`rain\` value only if a gameplay rain level exists; otherwise leave it out. No new particles.

### 5.2 Day/night
Keep the v19 CSS filter mechanism and the Day/night button. Proposed lighting-side additions, all value changes on existing objects at the existing 4–5 Hz tick:
| Phase | CSS filter (keep v19 unless noted) | dirInt × | lamp \`lampI\` × | hemi × |
|---|---|---|---|---|
| day | v19 | 1.05 | 0.35 | 1.05 |
| dawn | v19 | 0.95 | 0.6 | 1.0 |
| dusk (default mood) | v19 | 1.0 | 1.0 | 1.0 |
| night | v19 | 0.75 | **1.35** | 0.85 |
Night detection should use the day/night phase, not the regex on the CSS filter string, but only if v19 exposes it; otherwise keep the regex. Do not change the Day/night button or its saved key.

### 5.3 Lightning (optional, proposal)
Not present today. If wanted: a sky/hemi intensity lift only (no full-screen white overlay), peak **+25% hemi** for ≤120 ms, at most **1 flash per 10 s**, never more than 2 in any 1 s (well inside the 3-per-second photosensitivity limit), **off by default**, with a toggle, and disabled under reduced motion and on the low tier. Neil decision.

### 5.4 Rim light on characters
There are already **two** hero-following warm point lights: v22 (intensity 26, distance 15) and v29 \`cb29-hero-light\` (9→7). Proposal: no new light. Repurpose the v22 hero light as a back rim by moving it behind the hero relative to the camera, e.g. hero + (−2.2, 3.6, −2.6) (PROVISIONAL; depends on camera yaw), colour **\`0x9fb6cc\`** cool rim in grey areas. Do not add a rim shader (new program). Low tier: v29 hero light is already off on Potato/Low; keep the single v22 light.

---

## 6. Liberation lighting accents: PROPOSAL, needs Neil's approval

### 6.1 \`areaLight\` hook (agreed with CB Graphics VFX)
Lighting computes and publishes; VFX reads.

\`\`\`js
// window.CBLighting.areaLight — read-only for consumers
areaLight[areaId] = { lampI, lampWarm, lampTint }
// lampI, lampWarm: 0..1, driven by that area's own liberation amount (CB18.liberation()[areaId].amount)
// lampTint: 0xRRGGBB, cool gas-lamp tone (grey) -> warm tone (freed); never the reserved amber
\`\`\`

**Locked colours for the hook (pending Neil on the proposal as a whole):**
| Role | Hex | Use |
|---|---|---|
| Cool gas-lamp tone (grey state) | **\`0x8fa9b8\`** | lampTint at lampWarm 0 (matches VFX proposal) |
| Warm gas-lamp tone (freed state) | **\`0xd8c09c\`** | lampTint at lampWarm 1 (warm cream, matches VFX proposal) |
| Reserved, never used for lamps | \`0xf0a832\`, \`0xffd27a\`, \`0xffb45e\`, \`0xff9a3c\`, \`0xffc478\`, \`0xe5b46d\` | liberation / beacon amber and gold |

Drive (per area, using that area's own \`amount\`, never the max):
\`\`\`
lampWarm = smoothstep(0.15, 0.85, amount)
lampI    = lerp(0.45, 1.0, lampWarm) * nightMul * flicker      // grey lamps dim, not off
lampTint = lerpHex(0x8fa9b8, 0xd8c09c, lampWarm)               // sRGB-space lerp, as VFX does
flicker  = 1 + 0.04*sin(t*7.3 + phase) + 0.02*sin(t*13.7 + phase)   // ±6%; 1.0 on low tier / reduced motion
\`\`\`
Area ids: \`norman\`, \`mercatoria\`, \`square\`, \`junction\`, \`parade\`. Update at 4–5 Hz, reusing objects (no per-tick allocation). Lamps outside all five circles use the nearest area by distance/radius, as VFX does.

**Current conflict to fix through this hook:** the core lamp glow sprites are \`0xffc478\` and the v21 halos/pools are \`0xffb45e\`/\`0xff9a3c\`, so grey-state lamps are amber today. VFX owns the halo sprites and applies \`lampTint\`/\`lampI\`; Lighting supplies the values. Lighting does not change halo geometry or sprites.

**Lamp lights (Lighting):** the core lamp point light \`ll\` (\`0xffb45e\`, 38) takes its colour from \`lampTint\` and its intensity from \`38 · lampI\` of the area of the lamp it currently sits at. The beacon light \`ch\` is VFX's.

### 6.2 Window emissive, same per-area drive
- Grey: dim slate blue **\`0x71889b\`**, intensity ×0.35 (PROVISIONAL). Freed: warm cream **\`0xd6b992\`**, intensity ×1.0 (VFX proposal values).
- Today the window material is one shared material with \`emissiveIntensity = windowEmissive · (night?1.3:1)\` from global \`S.lib\`, and v29's window shader varies lit/curtained per window but not per area.
- Implementation for CB Developer: per-area window colour needs the area at each window. Two routes, both 0 draw calls: (a) sample the existing \`uLibAreas[5]\` uniform in the window shader, chained after World's fix and v29's window patch (same approach as World's proposal item 2); or (b) VFX's per-vertex area attribute. **Pick one with VFX** so windows are not driven twice. Route (a) adds no attribute memory. Either adds a few ALU ops per window fragment and must not add a program (chain, don't replace, and keep the cache key chained).
- Lamp heads and vehicle headlights share the \`glassLit\` mesh with windows; headlights should go neutral pale grey in grey areas (VFX note).

### 6.3 Warm liberation accents without new VFX
Only grade/lighting values: per-area lamp and window warmth as above. No wave, beacon or particle work.

---

## 7. Wet surfaces (PROVISIONAL; Lighting owns wet-sheen roughness)

Material-value changes in v29 \`tuneMaterials()\` (~19660–19675), on top of World's atlas:
| Surface | Base roughness | Proposed | Albedo |
|---|---|---|---|
| road / setts (metalness ≈0.08) | 0.68 | **0.46** | material colour × **0.86** (darker wet) |
| paving / flagstones (metalness ≈0.02) | 0.76 | **0.56** | × **0.90** |
| shingle (metalness ≈0) | ~1.0 | **0.78** | × 0.92 |
| brick (metalness ≈0.04) | 0.88 | **0.84** | unchanged |
| puddle cards | 0.07 | keep; envMapIntensity 1.25 → **1.4** | keep \`0x42586a\` |

- **Puddle mask:** use the existing roughness atlas, which already paints puddles at low roughness (~5217–5221). Do not add a texture. If World's atlas changed those puddle bands, re-check.
- Specular glints come from the existing directional light and lamp point light on the lower roughness; no new pass.
- Wet look stays after liberation (bible: rain continues). Remove v21's "streets dry as colour returns" factor \`(1−maxA·0.15)\` on halo opacity only in coordination with VFX, which owns halo opacity.
- Low tier: same roughness values (free), puddle cards kept (already merged, 1 call).

---

## 8. Cost estimates and low tier (PROVISIONAL)

| Feature | Draw calls | Programs | Textures | Lights | Per-frame CPU | Fill/GPU |
|---|---|---|---|---|---|---|
| Grade/fog/sun/sky values | 0 | 0 | 0 | 0 | 0 (4 Hz writes) | 0 |
| Single fog owner guard (v21) | 0 | 0 | 0 | 0 | saves duplicate writes | 0 |
| Day/night light multipliers | 0 | 0 | 0 | 0 | 0 | 0 |
| \`areaLight\` compute | 0 | 0 | 0 | 0 | 5 areas at 4 Hz | 0 |
| \`ll\` lamp colour/intensity | 0 | 0 | 0 | 0 | ~0 | 0 |
| Per-area windows (route a) | 0 | 0 (chained) | 0 | 0 | 0 | small ALU per window fragment |
| Wet roughness/albedo | 0 | 0 | 0 | 0 | 0 | ~0 |
| Rim repurpose | 0 | 0 | 0 | 0 | 0 | 0 |
| Lightning (optional) | 0 | 0 | 0 | 0 | ~0 | 0 |
| CSS amber/lift reduction | 0 | 0 | 0 | 0 | 0 | saves blend fill on low tier |

**Low tier (reference phone):** no flicker; no lightning; v29 hero light already off; CSS amber and lift layers 0; grain static; rain counts as set by VFX/Performance (Potato: rain off).

**Numbers CB Developer Performance should check (budgets from v67 tier table 7882–7888, as quoted in \`/workspace/cb-perf/PERF_BASELINE_v67.md\`):**
- Draw calls at 800×360: baseline about **55**; must stay ≤ **60** (Medium). Potato ≤ **40** calls / **60,000** triangles; Low 50 / 100,000; Medium 60 / 150,000.
- Shader programs: hold **39**.
- Point light count unchanged (hemi, dir, \`ch\`, \`ll\`, v22 hero, v29 hero).
- Triangles unchanged (132,186 at 800×360 baseline).
- Liberation mesh count stays 13; \`assertSilence()\` true; 0 console/GLSL errors.
- reference phone ≥ 30 fps during rain + liberation + combat, including after 10 minutes. Headless SwiftShader timings are relative only.

---

## 9. Handoffs
- **CB Graphics (lead):** decide §3 (A/B/C); review provisional grade values on World's atlas.
- **VFX:** \`areaLight\` contract (§6.1); halo sprites read \`lampTint\`/\`lampI\`; rain-in-halo; fog near/far; choose window route (§6.2); halo opacity "drying" factor.
- **World:** atlas textures (grade sits on them); grey→colour fix stays chained before any window shader addition.
- **CB Developer:** implement in v68 after v67 passes and Neil's go; single fog owner.
- **Performance:** checks in §8.

## 10. Open decisions for Neil
1. Liberation lighting accents (per-area lamp and window warmth, cool grey-state lamps) — proposal, needs approval.
2. Global grade decoupled from liberation (option A) vs hero-area (B) vs keep max (C) — lead decision first, then Neil if it changes the freed look.
3. Optional lightning: include or not (off by default if included).
4. Darker base exposure (1.14) vs readability on a dim phone.

## 11. Verification status
- Code audit only. **No prototype, no screenshots, no headless runs** (Neil's stop order). \`/workspace/cb-graphics/lighting/shots/\` is empty.
- No patched HTML and no diff exist.
- Canonical v67 and World's rebase file hashes unchanged (checked 15:33 GMT).
