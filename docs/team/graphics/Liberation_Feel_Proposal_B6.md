# Liberation feel proposal — graphics backlog #6

**Decisions for Neil — recommended answer in bold:**
1. Approve this VFX package? **Yes, subject to a Galaxy reference phone performance test.**
2. Beacon flame: **blue-grey pilot flame to muted sunset gold**, following bible §6.
3. Lamp halos: **use Lighting's provisional areaLight interface**; dim cool halos become brighter warm cream.
4. Liberation wave: **5 seconds, reusing the existing v21 ring, centred on the freed area and stopping at its boundary.**
5. Colour floor: **36% before liberation → 72% after**, keeping the world muted and industrial.
6. Weather and sparks: **keep rain and add a few small golden beacon sparks; rain catches warmth near freed beacons and lamps.**
Awaiting Neil's decision. No integration is approved; further prototyping stopped at Neil's request.

## Basis and boundaries

From CB Graphics VFX, for Neil and CB Graphics. Builds on [World's proposal](/workspace/cb-graphics/world/PROPOSAL_for_Neil.md).

- **Style:** [STYLE_DIRECTION.md](/workspace/cb-graphics/STYLE_DIRECTION.md), confirmed by Neil, governs: rainy, dramatic early-20th-century British streets; muted industrial blues and greys; warm accents. Unliberated areas are cold blue-grey in the rain. Liberation brings warmth without full saturation. Supporting rules: [GRAPHICS_BIBLE.md](/workspace/cb-repo/docs/GRAPHICS_BIBLE.md). Amber remains reserved for liberation and the beacon.
- **Ownership:** per [LANES_GRAPHICS.md](/workspace/cb-graphics/LANES_GRAPHICS.md), VFX owns the liberation wave front, beacon flame, rain and mist particles, lamp halo sprites, sparks and the colour-floor proposal. CB Graphics Lighting owns window emissive and lamp lights; see Appendix A.
- **Prototype:** `/workspace/cb-graphics/vfx/scratch/liberation_feel_proto.html` is a separate copy based on World's liberation fix rebased onto v67, `/workspace/cb-graphics/world/v67-rebase/cb_world_patch_on_v67.html`. It was first developed on `/workspace/cb-graphics/world/scratch/cb_world_patch.html`. Neither original was edited.
- **References:** line numbers refer to the v67 rebase, unless stated otherwise. Core line numbers 4498–4513 are the same in `Crusade_Britain_v67_HUDTidy.html`. Much of the core is minified, so function names are included.
- **Hands off:** World's grey→colour fix, core restoration 4502–4512, Silence timing, `ah()`, Silence rings and HUD, and Silence-arena markings. The prototype retains the existing 16% colour floor.
- **Budget and canon:** £0, procedural effects only; any future asset must be CC0. No changes to lore, dialogue, characters, locations or quests.

### Shared driver

`vn` (4498) defines five circular areas: `norman`, `mercatoria`, `square`, `junction` and `parade`. `Hs(n,t)` (4512) starts liberation. Saved freed areas load in their final state. VFX reads `CB18.liberation()` (4513) ten times a second and never writes liberation state.

V21's grade uses the maximum liberation across all areas (5738–5740). VFX instead assigns each object to the area with the smallest ratio of distance to radius, so neighbouring districts remain distinct.

**Common fallbacks:** Low means the existing Low FX/Potato settings. Reduced motion follows either the operating system or the in-game setting (25089). No `shadowBlur` is used. Soft glows reuse the existing generated point texture or simple shader arithmetic. No new textures.

## 1. Beacon flame

**Current state:** the original beacon at (−58.5, −20.8) is merged into `mi.glassLit` (4512). The separate approved Hybrid Signal Beacon at (−50, −21) builds `flame` at 7247–7249, sharing the hero's material, and animates it at 7256–7259.

The bible conflicts here: §1.1 describes an always-warm beacon, whereas §6 describes a "low blue-grey pilot → tall gold" flame. The requested blue-grey start follows §6.

| Area liberation | Hex | HSL | Look |
|---|---|---|---|
| 0% | `#627d91` | 206°, 19%, 48% | Industrial blue-grey pilot flame |
| 25% | `#82909a` | 205°, 11%, 56% | Lighter slate |
| 50% | `#ad9f8d` | 34°, 16%, 62% | Faintly warm grey |
| 75% | `#c9a36f` | 35°, 45%, 61% | Muted sunset |
| 100% | `#e5b46d` | 36°, 70%, 66% | Soft gold |

Interpolate between adjacent stops in display RGB before converting to linear rendering values. The flame becomes slightly brighter as well as warmer. Both beacons belong to Norman Road. Partial liberation uses that area's actual amount; during a full liberation, the visual ramp runs for five seconds. The flame grows from 60% to full height, with very small flicker. The hybrid flame receives a separate material so the hero is not recoloured. In the shared core mesh, only the original beacon flame is changed.

**Phone cost:** zero extra draw calls. Two flames and a 101-entry colour table generated once. The separate hybrid material adds a shader variant. Expected reference phone impact is negligible. **Low:** same colours and height, no flicker. **Reduced motion:** steady flame, no flicker or bobbing; colour fades over four seconds.

**Recommended default:** this five-stop ramp. Alternative if Neil prefers bible §1.1: retain a warm beacon and show liberation through height and brightness only.

## 2. Liberation wave front

**Existing v21 code:**
- **5505–5511:** `ringMat`, `ringParts`, `ring` and `ringT`. A single merged additive ring made from 40 boxes, colour `#ffd27a`.
- **5725–5727:** v21 `frame(now)` sets `rs = 1 + ringT * 7` and opacity `0.38 - ringT * 0.16`. The timer limit is 3 seconds, but the ring disappears after about 2.31 seconds, around 17 m from its origin.
- **5742–5745:** the ring starts at the hero. Its trigger watches the maximum target across all areas, so only the first liberation triggers it.

**Proposed retiming and reuse:** keep the same ring mesh and material. Disable only its old visual animation and trigger code, and detect liberation separately for each area. A chained shader reshapes the existing boxes into a soft band.

| Time | Effect |
|---|---|
| 0–0.25 s | Fade in near the centre of the liberated area. |
| 0–4.2 s | Expand using `u = time / 4.2` and `e = 0.45u + 0.55(1 − (1 − u)²)`. |
| 4.2 s | Stop at the area boundary: 44 m Norman Road, 26 m Mercatoria, 32 m Warrior Square, 28 m London Road junction and 58 m Grand Parade. |
| 4.2–5.0 s | Hold at the boundary while fading out, then hide. |

- **Centre:** start at the area centre. A circular front starting from an off-centre hero or beacon would cross one side of the circular area before reaching the opposite side.
- **Hard boundary:** set the ring's outer leading edge to 0.65 m inside the radius at most, and discard any fragment beyond the area radius. The front never expands outside the area, including when neighbouring areas overlap.
- **Appearance:** widen the existing ring into a soft band up to 2.6 m, from muted russet `#b98560` behind to sunset gold `#e5b46d` at the leading edge. Raise it to 0.20 m to reduce clipping by pavements, keeping depth testing.
- **Fairness:** render order 2, below the existing combat ring pool at render order 3 (`dl` / `gi()`, 4512). Do not reuse or modify combat or Silence rings.
- **Ground colour:** existing world restoration continues on its unchanged curve, so the ground may fade on a different schedule from the decorative front. Changing that would require a separate decision about protected restoration code.
- **Simultaneous areas:** the single ring shows the newly freed area nearest the hero. Later separate liberations queue, up to five entries. If several areas are freed together, the other areas still restore normally but do not each show a ring.
- **Saved games:** loading an already freed area does not replay the wave.

Illustrative pseudo-code:

~~~text
front = 1.5 + (area.radius - 0.65 - 1.5) * ease(clamp(time / 4.2, 0, 1))
place existing v21 ring at the area centre
if distance from area centre > area.radius: do not draw
at 5 seconds: hide the ring
~~~

**Phone cost:** no additional draw call beyond the existing ring; hidden when idle. Same 480 triangles, plus 16 bytes per vertex (about 23 KB). The wider band adds temporary transparent fill for five seconds. **Low:** retain this single ring. **Reduced motion:** stationary ring at 35% of the area radius, fading in and out over four seconds.

**Recommended default:** 5 seconds, centred on the area, one ring. Keep existing FREED stamp and audio triggers.

## 3. Lamp halo sprites — agreed interface with CB Graphics Lighting (provisional)

The interface below is **agreed with CB Graphics Lighting as provisional; names may change**. Lighting is the only writer. VFX reads it and owns only the sprite's look, size and the rain-catch effect.

~~~js
// Provisional location in the scratch prototype: window.CBLighting.areaLight
areaLight[areaId] = { lampI, lampWarm, lampTint };
~~~

| Field | Meaning | Use by VFX |
|---|---|---|
| `areaId` | `norman`, `mercatoria`, `square`, `junction`, `parade` | Select the values for the lamp's own area. |
| `lampI` | 0–1, lamp intensity | Multiplies halo alpha. 0 hides the halo. |
| `lampWarm` | 0–1, lamp warmth | Blends the low ground mist and determines how strongly rain catches warm light. |
| `lampTint` | `0xRRGGBB`, computed by Lighting; cool gas-lamp tone when grey, warm when freed | Sets the halo tint directly, converted from sRGB to linear colour for the shader. |

~~~text
halo.colour = toLinear(areaLight[area].lampTint)
halo.alpha  = spriteMask * spriteBaseOpacity * areaLight[area].lampI * qualityFactor
~~~

`/workspace/cb-graphics/lighting/LIGHTING_SPEC_v68.md`, where Lighting will lock exact colours, did not exist when this was written. The scratch prototype therefore stubs `areaLight` with **placeholder values only**: lamp intensity 0.30 → 1.00, warmth 0 → 1, and tint from cool `#8fa9b8` to warm cream `#d8c09c`. These placeholders do not change actual lights. If `window.CBLighting.areaLight` exists, the prototype reads that instead. If an individual area is missing from Lighting's feed, the scratch stub falls back to its placeholder; a production version should hide that area's halo if no valid value exists.

Because the feed is per area, all halos in one area change together. A lamp-by-lamp progression as the wave passes would require Lighting to publish per-lamp values later. The published location, `window.CBLighting.areaLight`, is also provisional. Lighting should fold night changes into `lampI`; the current scratch prototype still applies its own night boost of 1.5, which should be removed when the feed is connected if Lighting already includes night, to avoid applying it twice.

**Existing state:** core `ls()` (4512) creates 24 street lamps and one point-sprite mesh for their glows. V21 `lampSpots` (5434–5437) adds glows at 22 positions. `glowMesh()` combines halo, ground pool and streak geometry into the single additive `halos` mesh (5438–5449). Its existing opacity at 5755 follows global liberation; VFX replaces only the sprite opacity with the per-area interface.

**Look and size:** soften the edges of existing halos and enlarge their extent modestly, by 1.65× horizontally and 1.55× vertically. Base sprite opacity is 0.20 for the merged v21 mesh and 0.55 for core points, before multiplying by `lampI` and the soft edge mask. Ground streaks are dimmer. These remain painted-looking glows and wet-ground reflections; no new lights or real reflections.

**Phone cost:** zero extra draw calls. Capped at the existing 24 core lamps and 22 v21 glow positions. Five area records are copied into fixed uniform arrays. Enlarged glows add transparent fill on the reference phone. Halo geometry also receives extra vertex attributes: 32 bytes per vertex, a one-time loading and memory cost. The halo mesh currently disables frustum culling, which should be replaced with corrected bounds if integrated. **Low:** no enlarged mist and 25% lower halo alpha. **Reduced motion:** static sprite and a gentle fade supplied by Lighting.

## 4. Rain and mist

**Current state:** core rain `Xs` (4512) contains 900 points, with 380 drawn in Low FX. V22 draws 260 additional streaks in `rainMesh` (5957–5961). 

**Proposal:** rain remains visible before, during and after liberation. Most rain is pale blue-grey `#a6bdcc`. Rain within 7 m of a freed beacon takes on some of the beacon's gold; rain within 5.5 m of a lamp catches that area's `lampTint`, scaled by `lampI × lampWarm`. Streets between the lights stay cool. Slightly increase rain visibility in both states, capping shader alpha at 0.85.

**Mist:** enlarge the existing lamp ground pools on Medium, by 2.6× horizontally, and fade their edges to suggest low mist. Mist is cool blue-grey before liberation and faintly takes the lamp tint afterwards, using `lampWarm`. Lighting retains control of scene-wide fog.

**Phone cost:** recolour existing geometry only; zero extra draw calls or raindrops. Rain highlights use up to eight sources, two beacons and six nearby lamps, calculated per vertex. The enlarged ground mist is the first effect to drop if the reference phone struggles. **Low:** check only three sources, keep the existing reduced rain count, and disable enlarged mist. **Reduced motion:** mist is static. The prototype adds no rain movement; core rain movement is unchanged. A future reduced-motion option could use slower, sparser drizzle.

**Recommended default:** continuous rain with local warm highlights, and low lamp mist on Medium only.

## 5. Sparks — proposal only

Add an optional small burst of 12 muted-gold sparks at the Hybrid Signal Beacon when its area is liberated, using the same final gold as the flame. Sparks would rise about 1–1.5 m and fade within 1.5 seconds, inside the liberation area. No continuous spark stream and no new lights. This is not present in the existing prototype or screenshots.

**Phone cost:** reuse the existing shared additive particle pool (bible §7), targeting zero extra draw calls if that pool is compatible; otherwise omit the effect. Hard cap of 12 sparks across the whole scene, with no per-frame allocations. **Low:** maximum 4 sparks. **Reduced motion:** no sparks. Estimated reference phone impact is negligible within these caps.

## 6. Colour floor — for Neil's decision

**Read-only context:** line 4511 in `Zx(n)` is `diffuseColor.rgb=mix(grey,diffuseColor.rgb,0.16+0.84*lib);`. Line 4510 defines the cool-tinted grey. These percentages are blend amounts toward the original material colour.

Bible §1.2 rule 5 and §11.4 say occupied areas should retain **35–50% of their freed saturation**, with a default of ×0.45. Neil's newer direction calls for cold blue-grey before liberation and warm accents afterwards without full saturation.

| Option | Before | After | Before relative to after | Look | Cost |
|---|---:|---:|---|---|---|
| A — keep current | 16% | 100% | 16%; below bible range | Strongest drama, but brick and foliage nearly lose their identity. Freed world is at full colour. | £0; unchanged |
| B — adopt bible | 45% | 100% | 45%; within range | Muted but distinguishable materials before liberation; full colour afterwards. A strict sat×0.45 shader interpretation would apply 45% to saturation itself. | £0; same runtime cost |
| C — middle value | 35% | 100% | 35%; bottom of range | Colder and more dramatic than B, while keeping some material colour. | £0; same runtime cost |
| D — capped transition | 36% | 72% | 50%; top of range | Cold blue-grey before; subdued brick and stone afterwards, with warmth concentrated in the beacon, liberation wave and lighting. | £0; same runtime cost |

These ratios are approximate because the existing grey itself has a cool tint.

**Recommendation, for Neil's decision: D, 36% before and 72% after.** D reads as a cold, rainy industrial city at the start and still leaves room for warm accents after liberation without turning the whole world vivid. If Neil only wants to change the starting floor, choose **C, 35%**. D differs from the bible's final value of 100%, so it needs Neil's approval as a palette exception.

Any floor or ceiling change affects protected core restoration line 4511. Only proceed with Neil's explicit approval and in coordination with CB Graphics World. No colour-floor change is implemented in the scratch prototype.

**Phone cost:** all options cost the same, with no additional draw calls. No separate Low or reduced-motion behaviour is needed.

![Static illustration of the flame ramp, colour-floor options, rain and wave](/workspace/cb-graphics/vfx/shots/colour_options_mock.png)

The illustration above is a static mock-up, not a game capture.

## 7. Existing screenshots and verification

All game screenshots are 800×360. "Before" means World's baseline; "after" means the VFX prototype. **The after screenshots were taken from an earlier scratch version, before the Lighting lane change.** They still show the earlier combined VFX treatment, including window and lighting changes that are no longer VFX work. They do not show the final Lighting interface or the newly proposed sparks. Prototyping and captures stopped at Neil's order, so no replacement screenshots were made.

| State | World's baseline | Earlier VFX prototype |
|---|---|---|
| Before liberation | [grey baseline](/workspace/cb-graphics/vfx/shots/before_800x360_grey.png) | [cool grey prototype](/workspace/cb-graphics/vfx/shots/after_800x360_grey.png) |
| Wave | [original v21 wave](/workspace/cb-graphics/vfx/shots/before_800x360_wave.png) | [expanding warm wave](/workspace/cb-graphics/vfx/shots/after_800x360_wave.png) |
| Near boundary | — | [wave at 4.3 seconds](/workspace/cb-graphics/vfx/shots/after_800x360_wave_boundary.png) |
| Freed | [freed baseline](/workspace/cb-graphics/vfx/shots/before_800x360_freed.png) | [freed prototype](/workspace/cb-graphics/vfx/shots/after_800x360_freed.png) |

![Earlier VFX prototype before liberation](/workspace/cb-graphics/vfx/shots/after_800x360_grey.png)
![Earlier VFX prototype during the liberation wave](/workspace/cb-graphics/vfx/shots/after_800x360_wave.png)
![Earlier VFX prototype after liberation](/workspace/cb-graphics/vfx/shots/after_800x360_freed.png)

The saved baseline screenshots are the latest existing baseline captures. Recorded draw calls, baseline → earlier prototype: 55 → 55 before liberation, 69 → 59 during the wave, and 52 → 52 after liberation. Shader programs were 39 → 46. Both saved runs recorded no page or shader errors, passed the seven CB29 self-tests, and passed the Silence check. The latest scratch revision with the `areaLight` stub was generated before the stop order but **has not been rendered or verified**.

## Overall phone budget

The target is zero additional draw calls against the corresponding existing scene, preserving roughly 55 draw calls and the 60-call ceiling. The baseline itself recorded 69 draw calls during one wave capture, so the overall scene still needs a phone check. No new lights or textures are proposed. Shader variants and transparent fill remain costs on the reference phone's Mali-G57-class GPU. If performance drops, remove enlarged mist first, then sparks, then reduce rain highlights.

These are desktop headless observations and estimates. The reference phone must maintain at least 30 fps; no real-phone test has been done. If Neil restarts this work, check liberation during rain and combat on his Galaxy reference phone, including after ten minutes of play.

## Appendix A — Handover notes for CB Graphics Lighting

These are previous findings only. Window emissive and lamp lights belong to CB Graphics Lighting. They have been removed as driven effects from the latest VFX scratch revision; older screenshots still show them. Lighting decides the final design and values.

**Code locations (v67 rebase):**
- **Core windows:** `mi.glassLit` (4498) has warm emissive colour `#ffb45e`. On 4512, `Bd()` and the house builders merge windows into one mesh with lamp heads, vehicle headlights and the original beacon flame at (−58.5, −20.8). The VFX prototype changes only that beacon flame in this mesh.
- **V21/v29 material chain:** v21 changes roughness at 5385. V29 `tuneMaterials()` identifies the window material at 19655 by its emissive colour and roughness; changing the base emissive colour before this check could prevent recognition. `patchMaterial(m,"window")` (19591) adds curtain detail. `applyGrade()` (19699–19714) sets `GRADE.windowEmissive` (19524; 0.95 grey, 1.35 freed). `readWorld()` (19720) uses maximum liberation across all areas.
- **Additional windows:** v22 decorative panes at 5928–5936 include warm panes, cool panes and dark panes, merged with other facade parts.
- **Lamp lights:** core `ls()` (4512) creates 24 lamps. The same line defines beacon point light `ch` at (−58.5, 2.2, −20.8), colour `#ff9a3c`, and lamp point light `ll`, colour `#ffb45e`, range 22 m. `ll` moves to the nearest lamp and has intensity 38, or 0 in Low FX. `ch` intensity flickers around 52 each frame. Changing the colour of `ch` may affect agreement with the VFX beacon flame.
- **Braziers:** Warrior Square's three quest braziers are at 4597, positions (20, −2), (40, −2) and (30, 16), with orange components. Their quest cue should remain readable.
- **Halo overlap:** v21 `halos` (5444–5449) and its opacity update (5755) are existing sprite code. VFX drives the sprite look through `areaLight`.

**Previously tried values, for reference only:**
- Windows: dim slate-blue `#71889b` before liberation, fading over 0.45 seconds to warm cream `#d6b992`, starting 0.12–0.32 seconds after the front reached a terrace. Dark windows stayed dark.
- Lamps: cool gas-lamp `#8fa9b8` to warm cream `#d8c09c`. Vehicle headlights were treated as neutral so they did not signal liberation early.
- Reduced motion: a shared four-second crossfade. Low: no fine curtain variation.

**Cost and integration notes:** per-vertex tagging of the core glass mesh added 16 bytes per vertex, about 0.4 MB, with no extra draw calls. The v66 inventory records 8,084 triangles for that mesh. Reusing the two existing point lights avoided new lights and shadows; additional real-time lights would be more expensive on the reference phone. Both lanes touch the shared `glassLit` shader: chain previous `onBeforeCompile` and `customProgramCacheKey` hooks, preserving World's fix, and leave the beacon-flame components to VFX. Use unique attribute and uniform names.

VFX exposes optional read-only timing through `window.CBLfPrototype.wave(areaId)`, returning the area centre, current front radius, time and limit. It is a scratch diagnostic, not part of the agreed halo interface. Lighting only needs to publish `areaLight[areaId] = { lampI, lampWarm, lampTint }` for VFX halos.
