# World lane: style retune plan (not built yet)
Target: /workspace/cb-graphics/STYLE_DIRECTION.md (Neil-confirmed 2026-12-30). Base is my v67-rebased liberation-fix copy (/workspace/cb-graphics/world/v67-rebase/). No edits to v66/v67, no version numbers, £0, code only, generic period look (nothing from any show, film, actor or game).

## What changes
1. **Grade (v29 GRADE table, ~line 19516 in the v67 copy).** Push the unliberated end colder and bluer: fog 0x39434c moves toward slate blue (around 0x323f4f), bg and hemiSky go cooler, and dirColour takes a cold grey-blue. Keep the freed end's warm low sun (dirColour 0xffd9a8, raised exposure) so warmth and brightness carry the change, not hue alone. Fog near/far stays the same.
2. **Procedural atlas (makeAtlas, ~line 5275).** Brick becomes soot-stained: darker mortar, and a soot gradient that's heavier toward the eaves. Roofs become blue-grey slate with course lines. Roads and pavements become small wet cobbles/setts in the albedo and height maps. Stone becomes wet grey stone, and grass becomes damp dark green. Atlas resolution and count stay the same.
3. **Wet-cobble sheen.** Lower roughness on road, pavement and cobble materials, with a puddle/gap mask in the roughness map and a slightly darker albedo where wet. This uses the existing lights and v21 reflection streaks, adds no post-processing, and adds no new draw calls.
4. **Liberation interplay.** Core liberation lines 4502–4512 stay untouched, including its cool grey lum*(0.9,0.96,1.06). The colder look comes from the grade and atlas. Amber stays reserved for liberation and the beacon, so no new amber goes into the base palette.

## Budget and checks
- Draw calls stay around 55, programs stay at 39, and there are no new textures or passes. Any triangle change is close to zero.
- Before/after shots at 800x360 (360x800 shows the landscape gate): grey start, beacon grey, beacon freed, and a junction.
- Liberation mesh count must stay at 13, assertSilence must stay true, selfTest must pass 7/7, and there must be 0 console or GLSL errors.
- The reference phone run is the real gate, so headless frame times count as a rough guide only.

## Not mine (lane board)
- Rain, mist, lamp halos, the liberation wave and the colour floor belong to CB Graphics VFX. The global-grade "max area vs hero area" point overlaps with VFX's liberation feel, and I'll leave it to them unless you reassign it.
- Biome prefab palettes for future counties belong to CB Graphics Biomes. I only cover the current Hastings/St Leonards streets.
