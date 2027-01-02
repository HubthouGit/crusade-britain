# Crusade Britain v66: world and environment graphics audit

Auditor: CB Graphics World (world/environment lane). For CB Graphics (lead) and Neil. Scope: world and environment only; loading screen and captions belong to CB Graphics HUD (lane note, 14:50).
Base: `/workspace/cb-repo/game/Crusade_Britain_v66_EnemyVoice.html`. Read only. SHA-256 `45de714e…d600` was the same before and after the audit. Working copy: `/workspace/cb-world/v66_copy.html`.
Method: read the code, then booted the game headless in Chrome (SwiftShader) at 844x390 landscape and 390x844 portrait, DPR 2. I moved the hero with `CB18.setHeroPos`, freed Norman Road with `CB18.liberate('norman')`, and checked which materials carry the liberation shader at runtime. I also compared against `?gfx=off`.

**Scope note.** v66 is not the old 2D isometric canvas. It is a Three.js r188 WebGL 3D world (Zone 1, St Leonards) with a perspective orbit camera. The "isometric 2:1 canvas world, offscreen world cache" in `TEAM_BRIEF.md` describes an earlier prototype. So there is no 2D iso projection, no tile grid and no ground cache in v66. I audited the 3D equivalents instead.

Line numbers are lines in the v66 HTML file. The core game sits on lines 4498–4513 as a few very long minified lines.

---

## 1. What is solid

- **Per-area liberation state (core, line 4498).** `vn` holds 5 Zone 1 areas, each with a centre, radius, `amount` and `target`: norman (-32,-26,r44), mercatoria (-47,10,r26), square (30,4,r32), junction (58,38,r28), parade (0,49,r58). It is saved to `localStorage` key `cb18-liberation-v1`. `Hs(n)` (line 4512) sets the target and shows the "COLOUR RETURNS — … is free." toast. The per-frame update (line 4512) eases `amount` toward `target` with `1-exp(-0.55·dt)` and writes it into the uniform array `qd`.
- **Liberation shader `Zx(n)` (lines 4498–4512).** It is injected with `onBeforeCompile` and keyed `"liberation"`. It computes `lib = max over 5 areas of smoothstep(r, r·0.5, d)·amount`, turns the colour into a cool grey (`lum·(0.9,0.96,1.06)`) and mixes with `0.16+0.84·lib`. It is cheap: one 5-iteration loop per fragment and no extra pass. It is applied to every material in `mi` except `sea`. **It works, but only when the v29 graphics overlay is off (see section 5).**
- **Non-shader liberation dressing (line 4512).** `th` holds awning/banner planes whose colour lerps from grey to colour with the area amount. `Yd` holds debris piles that are hidden once `amount ≥ 0.65`. Both are CPU-side and cost almost nothing.
- **Merged static world.** `vi()` bakes transformed, vertex-coloured geometry into per-material lists `$e[mat]`, which are then merged (`_l`). Houses (`hh`, `yi`, `Qd`), ground (`Ue`), boxes (`wt`) and props end up as a handful of meshes. At start I measured **55 draw calls and about 132k triangles**.
- **Procedural texture atlas (v21 overlay, lines 5139+).** `makeAtlas`/`sobelNormal` build albedo, normal and roughness maps in code, and `applyPBR` re-skins the existing materials by role. v21 also adds a seeded per-house vertex tint so neighbouring houses differ. v29 makes the CC0 textures the default. No external downloads are needed.
- **v21 lamp grammar and wet street.** Lamp halos, wet pools and reflection streaks are merged into one additive mesh (renderOrder 4). Puddles are glossy cards. Rain is one merged streak mesh of 260 boxes that follows the hero (`CB22Rain`, lines 5904–5916).
- **Camera and resolution governor.** `Ys()` (line 4498) caps the pixel ratio at `min(step, dpr, 1.25)`, and Low FX forces 0.7. `Xx()` steps resolution down when the frame-time EMA goes over 28 ms. At runtime the label read "Auto x0.85", and later shots dropped to "Low FX" / "x0.70". The camera is perspective, FOV 42 (set at line 5909), default pitch `Fi=.56` rad (about 32°) and yaw `gn=-1.78`. It pulls in when blocked by collision.
- **Hybrid Signal Beacon (lines 7182–7221).** The Street Node on Norman Road (-50,-21) is a cabinet, stone bowl, mast and antenna panels, with a flickering flame (cones and sphere, scale animated). It is visible in shots 05, 12, 18 and 19.
- **Particles and floaters.** Hit sparks use one pooled `Points` buffer of 360 (`Qr=360`, `os()`, line 4512). Damage numbers and callouts are DOM floaters (`Kt()`, `#floaters`, CSS lines 41–42) projected with `kd()`. Telegraph rings come from `gi()`.
- **HUD icons (lines 7010+).** These are inline SVG from game-icons.net (CC BY 3.0, credited in the code) and Kenney (CC0). They are crisp at phone size in every screenshot.
- **Landscape gate.** Portrait 390x844 shows the "Landscape only, Crusader." overlay (shot 03), so no world is drawn in portrait.

## 2. What looks placeholder or unfinished

- **Grey→colour does not show in the default build.** At start every area reads `amount 0`, yet Norman Road, the beacon view, Mercatoria and Warrior Square are all fully coloured: orange brick, yellow panels, warm windows (shots 04–08). After Norman Road is freed, the same view looks almost the same (shots 05 vs 12). The cause is in section 5.
- **Houses are plain boxes.** Facades are flat textured boxes with slab roofs and flat window quads. There is little silhouette variety. This is a judgement from the screenshots, not a code defect.
- **Props read as simple primitives.** Bins, crates, stalls and benches are boxes and cylinders. The vehicles are simple boxes (shot 05 shows a grey van shape).
- **The beacon flame is always gold.** In the `?gfx=off` grey state the flame is still bright orange/gold (shot 18). The bible asks for a "low blue-grey pilot → tall gold" change with liberation. I did not find any code that ties the flame colour or height to liberation. That is a grep-level check, so treat it as likely rather than proven.
- **Menu label is stale.** The menu shows "v24 · GRAFT · ZONE 1" while the build is v66. (Loading screen is now out of world scope; it sits with CB Graphics HUD.)
- **Character portraits.** The v23 notes mention cutscene portraits (lines 6230+). I did not open a cutscene or inspect portrait art, so this is **unverified**.
- **Mercatoria camera (shots 06 and 14).** After teleporting to (-47, 8), the camera sits under or inside a stall canopy, and a dark roof fills most of the frame. This may be an artefact of teleporting rather than walking there, so it is **unverified in normal play**.

## 3. Top 3 recommended world/visual improvements (visual only, canon locked)

### 1. Restore the per-area grey→colour shader that the v29 graphics overlay removes (highest priority)
- **What:** In the default build, houses, ground, roofs and windows render in full colour while their area is unliberated. That breaks the locked rule "Grey → colour per freed area only".
- **Where:** v29 graphics overlay, `patchMaterial(m, kind)`, lines 19551–19584. It assigns `m.onBeforeCompile = function…` and `m.customProgramCacheKey = () => "cb29-" + kind`, which replaces the core `Zx` liberation injection on every mapped material and on the window material.
- **Approach:** Chain the patches instead of replacing them. Keep a reference to the previous `onBeforeCompile` (the liberation one) and call it first inside the new callback. Build the cache key as `"liberation+cb29-" + kind`. Alternatively, merge the liberation GLSL (the `uLibAreas[5]` block from lines 4499–4511) into the cb29 fragment shader before the variation multiply. Do not change the liberation maths or area data.
- **Phone cost:** Roughly zero. It adds back the 5-iteration loop per fragment that the core already shipped, with no new draw calls or textures.
- **£0:** Code only, no assets.
- **Check:** Boot the default build and `?gfx=off` and compare. At runtime, count materials whose `onBeforeCompile` contains `uLibAreas`. Today the default has 2 and `?gfx=off` has 13.

### 2. Make windows, lamps, the beacon flame and characters follow liberation
- **What:** Even with the shader intact (`?gfx=off`), some things stay coloured in grey areas. The beacon flame is gold (shot 18). The hero keeps his skin, shirt and jeans colours. Warm lamp glows and lit windows are visible in the grey default shots.
- **Where:** Window material `glassLit` (emissive 0xffb45e). The liberation mix happens at `color_fragment`, and emissive is added later, so the glow is not desaturated (from reading the shader order; I did not confirm it in isolation). Lamp halo/pool mesh (v21, additive, Basic material, never patched). Beacon flame (lines 7182–7221). Character materials (hero and enemies use their own materials, which never had the liberation shader, even with `?gfx=off`).
- **Approach:** Drive these from the same per-area `amount`. Scale window emissive and lamp-glow opacity/warmth by the area value. Tint the beacon flame from a dim blue-grey pilot to gold as its area frees, as the bible describes. For characters, either leave them coloured on purpose for readability (a lead/Neil call) or apply a mild desaturation by the area under them. Keep telegraph rings and markers exempt, as the bible requires.
- **Phone cost:** A few uniform or colour writes per frame, or at 4 Hz. No new draw calls.
- **£0:** Procedural, code only.

### 3. Give the liberation moment a visible wave
- **What:** Liberation currently eases a uniform over time with no spatial front. The bible asks for a 4–6 s wave rippling out from the Beacon/hero that stops at the area boundary.
- **Where:** The core update loop (line 4512) and shader `Zx` (lines 4499–4511). The v21 "liberation wave ring" (around line 5505) already exists as a reused ring.
- **Approach:** Once fix 1 is in, add a wave radius that grows over 4–6 s from the beacon position. Inside the freed area, fragments beyond the wave front stay grey until the front passes. Clamp the front to the area radius. Reuse the existing ring mesh for the gold front. This is a proposal only.
- **Phone cost:** One extra uniform and a distance compare in the fragment shader during the transition only. The ring is an existing draw call.
- **£0:** Procedural, no assets, no likeness or IP.

## 4. Isometric issues spotted

- **No isometric projection exists in v66.** The camera is a perspective orbit camera (FOV 42, pitch about 32°, free yaw by drag). There are no iso maths, no tile diamonds and no painter's-order depth sort. Depth comes from the GPU depth buffer, and Three.js `sortObjects` is left at its default.
- **Transparent ordering** uses explicit `renderOrder`: sky -10, lamp glows and halos 4, blob shadow 1. I saw no sorting artefacts in the screenshots.
- **Tile seams:** not applicable, because the ground is merged meshes, not tiles. I saw no visible ground seams in the screenshots.
- **Scaling/DPR:** the pixel ratio is capped at 1.25 and was 0.85 at runtime, dropping to 0.70 under Low FX. The image is slightly soft but readable at 844x390. Portrait is blocked by the landscape gate.
- **Camera occlusion:** in Mercatoria after a teleport (shots 06, 14), a stall roof fills the frame. Possibly a teleport artefact; unverified in normal play.
- **No ground cache:** there is no offscreen ground cache or render target in v66 (no `WebGLRenderTarget` in game code). The static world is merged per material instead, which is the 3D equivalent.

## 5. Colour-liberation issues spotted

1. **Main bug: the v29 graphics overlay removes the liberation shader from the world.** At runtime in the default build, only **2** meshes still carry the `"liberation"` program: the unmapped glossy trim (336 tris) and dark glass (3132 tris). With `?gfx=off`, **13** meshes carry it, including the 57k-triangle house mesh, the ground, roads, roofs and the emissive windows. `?tex=proc` still shows only 2, so the cause is the v29 shader patch, not the CC0 textures. `patchMaterial` (line 19551) overwrites `onBeforeCompile` and the cache key.
2. **Visual confirmation.** Default grey start (shot 04) and default beacon (shot 05) are fully coloured. `?gfx=off` grey start (shot 17) and grey beacon (shot 18) are clearly desaturated, with grey brick and grey walls. `?gfx=off` after freeing Norman Road (shot 19) brings the red brick and colour back. Default after freeing (shot 12) looks nearly the same as default before (shot 05).
3. **Global grade still follows liberation, but it uses the strongest area.** v29 `readWorld()` (around line 19670) and v21 set fog, exposure and light from `max` over all areas. Once any area is freed, the global grade warms everywhere. That matches the bible's "global channels follow hero area" only loosely. It is a minor issue next to item 1.
4. **Floor of 16% colour.** Even with the shader intact, `mix(grey, colour, 0.16+0.84·lib)` keeps 16% colour at lib 0. The bible target is saturation ×0.45. This is a tuning choice, not a bug.
5. **Things that stay coloured in grey areas:** the beacon flame (shot 18), the hero (shots 17 and 18), and probably window emissive and lamp glows (shader-order reasoning, not isolated). Sea is excluded from `Zx` by design (`n!=="sea"`).
6. **Area edges are soft circles.** `smoothstep(r, r·0.5, d)` gives full colour only inside half the radius and fades out to the radius. Neighbouring circles overlap: Norman r44 reaches Mercatoria and the square. Freeing one area can therefore partly colour the edge of the next. This is from the maths; I did not capture a clear boundary shot.
7. **Transition:** `amount` eases exponentially toward the target (rate 0.55), with no distance ripple. Shots 10 and 11 show the "COLOUR RETURNS" toast and a FREED stamp, but in the default build there is no visible colour change.
8. **Performance:** the liberation shader is cheap. There are no CSS filters on the canvas for liberation. v29 reads night state from `c.style.filter`, which is day/night, not liberation. Mobile cost of the fix is negligible.

## Screenshots produced (all under `/workspace/cb-world/shots/`)

- `01-landscape-844x390-first-paint.png`
- `02-landscape-844x390-menu.png`
- `03-portrait-390x844-rotate-gate.png`
- `04-landscape-844x390-start-grey-norman-default.png`: all areas 0, but coloured
- `05-landscape-beacon-street-node.png`: grey state, default
- `06-landscape-mercatoria-grey.png`: camera under canopy
- `07-landscape-warrior-square-grey.png`
- `08-landscape-grand-parade-grey.png`
- `09-landscape-parade-seafront.png`
- `10-landscape-norman-liberating-early.png`, `11-landscape-norman-liberating-mid.png`, `12-landscape-norman-liberated-beacon.png`
- `13-landscape-start-after-norman-freed.png`, `14-landscape-mercatoria-after-norman-freed.png`
- `15-landscape-attack-particles.png`: damage floater "15"
- `16-landscape-silence-telegraph.png`
- `17-landscape-start-gfxoff-grey.png`, `18-landscape-beacon-gfxoff-grey.png`, `19-landscape-beacon-gfxoff-liberated.png`
- `probe-loading-or-menu-844x390.png`, `probe-start-844x390.png`

Lead baseline shots looked at: `/workspace/cb-graphics/v66-baseline/screenshots/` (portrait boot, landscape boot, landscape gameplay).
Supporting dumps: `/workspace/cb-world/mats3.txt` (default), `mats3_gfxoff.txt`, `mats3_proc.txt`. Scripts: `probe.mjs`, `mats3.mjs`, `shots.mjs`, `gfxoff.mjs`.

## Limits
- Headless SwiftShader on the box, not Neil's reference phone. Frame-rate numbers are not meaningful here.
- Hero positions were set by teleport, and liberation was triggered through the debug API, not by play.
- Not checked: cutscene portraits, interiors, the Hastings Old Town district, and Potato tier.
