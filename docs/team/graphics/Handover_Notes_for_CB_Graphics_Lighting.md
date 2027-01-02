# Handover notes for CB Graphics Lighting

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
