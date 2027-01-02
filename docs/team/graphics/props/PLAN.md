# CB Graphics Props — PLAN (Wave 1b)

Lane: CB Graphics Props, reporting to CB Graphics (lead). Date: 30 Dec 2026.
Base: scratch copy of World's v67-rebased liberation-fix build, `/workspace/cb-graphics/world/v67-rebase/cb_world_patch_on_v67.html` (SHA-256 `78e275db…3778`), so the grey state shows. v66/v67 in `cb-repo/game` are read only. No version minted. £0, procedural only, CC0 or credited CC BY.

## Scope (as settled by CB Graphics with Producer and Biomes)
- **Ours:** the terrace and house kit (including the pitched-roof terrace first build), street furniture (gas lamps, promenade and pier railings, bins, unbranded signage, CCTV, benches, post boxes) and vehicles (existing modern vans/cars plus trams, carts and early motors; all generic, no badges).
- **Not ours:** kerbs, junctions and `street()` road geometry (World; notes only), materials/atlas (World), lights and grade (Lighting), lamp halos and smoke (VFX), and Biomes' items: beach huts, pier deck, kiosks, pier ironwork other than railings, groynes, net shops, mill, canal lock, narrowboat, market hall, dry-stone walls, hedgerows, moor, ground/edge materials, biome composition.
- Style: `cb-graphics/STYLE_DIRECTION.md` (locked). Period-feel streets with a few sparse, unbranded modern details. Input palettes and part lists: `cb-biomes/PREFAB_SPECS_WAVE1.md` §9 and its grey/freed hex pairs; `LIB_COLOUR_FLOOR` stays unset (VFX/Neil).

## Steps
**Stopped on Neil's order (via CB Graphics):** only this plan, `PROPS_AUDIT_v67.md` and `KIT_LIST.md` were finished. Steps 2, 4 and 5 below were not done: no kit-builder code, no patches, no scratch builds, no new screenshots.

1. `PROPS_AUDIT_v67.md`: what v67 builds now for houses, street furniture, vehicles, and (notes only) kerbs/markings, with file line references; gaps ranked P1–P3; overlaps with other lanes.
2. `kits/*.js`: standalone kit-builder specs in the `CB19.buildParts` part format, each piece with a grey and a freed colour pair.
3. `KIT_LIST.md`: stable kit names mapped to Biomes prefab IDs.
4. `patches/`: a scratch integration overlay (applied only to a copy) that swaps in the kit pieces for before/after shots, plus integration notes for CB Developer.
5. `shots/`: before (rebase base) and after (scratch copy with overlay) at the same cameras, grey and freed.

## Budget
Keep merged static meshes at about the current ~55 draw calls: kit parts go into existing merged buckets or at most a small number of new merged meshes. Headless QA pass is sufficient test evidence.
