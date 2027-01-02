# Potato-tier `morphAttributes` fix — patch on a copy of v67

Owner: CB Developer Performance. Base: `game/Crusade_Britain_v67_HUDTidy.html` (sha256 84b3f09d…d119, unchanged). £0. No version minted.

## Files
- `Crusade_Britain_v67_HUDTidy_COPY.html`: byte-identical copy of v67 (read-only).
- `Crusade_Britain_v67_potatoMorphFix_PATCH.html`: patched copy.
- `potato-morph.patch`: unified diff, COPY → PATCH. It applies cleanly to v67 and gives a file identical to the patched copy.
- `test.cjs`: headless harness (playwright-core + Chrome/SwiftShader). Logs and screenshots are `before-*` / `after-*`.
- `diag.html`, `diag.cjs`: diagnostic copy that logs per-bucket LOD triangle counts. Not for delivery.

## Root cause
The bug is in the v28 Potato LOD overlay (`slice/v28-potato-overlay.js`, inlined). It is not in the hero skinning.
When the overlay builds chunks on Potato, `decimateArrays(merged, CFG.l0)` (line 13955) can drop **every** triangle of a bucket. This happens to 4 buckets of the transparent `MeshBasicMaterial|-|t|…` class (4–5 tris each, all reported `degenerate`). `geometryFromArrays()` returns `null` when `!arrays.tris` (line 13774).
Line 13963 then did `mesh.geometry = null`, and the mesh was still added to the scene. `tickChunks` (line 14183) hides these chunks because `geos[0]` is null, so they never draw. But `renderer.compile()` walks invisible meshes too.
Pressing **TAKE UP THE FIRE** runs the start handler `cf` (line 4512), which calls `xe.compile(ce, zi)`. Three's `getParameters` then reads `geometry.morphAttributes` on the null geometry and throws.
The boot-time compile (line 4513) runs before the overlay builds its chunks, which is why the error only shows on start.

Diagnostic (`diag.cjs`, `?tier=potato`): 4 buckets with `merged` 4/5/5/4, `l0` 0, `l1` 0, `l2` 0, `l0deg` = merged. The scene held exactly 4 `cb28-chunk` meshes with `geometry === null`, all invisible.

## Fix (smallest cause fix, no try/catch)
v67 lines 13963 and 13980, plus one disposal line at 14053:
- `var l0geo = geometryFromArrays(template.geometry, l0);`
- `mesh.geometry = l0geo || new template.geometry.constructor();`: if L0 is empty, the mesh gets an empty BufferGeometry, whose `morphAttributes` is `{}`.
- `geos: [l0geo, …]` instead of `[mesh.geometry, …]`, so `geos[0]` stays null and `tickChunks` keeps the chunk hidden exactly as before.
- `teardownChunks`: dispose the placeholder geometry if it is not one of the `geos`.

Diff: 3 hunks, +9 / −2 lines. Lines touched: 13963–13968 (new lines), 13980→13986, 14053→14060.
Do-not-touch check: nothing is changed at 4502–4512, ~4512, ~4883, 5864–5865 or 29780–29783, and no dialogue is touched. All edits are inside the Potato overlay (13453–14380). `CB28Potato.assertSilence()` returned true in every run.

## Reproduction and results (headless SwiftShader, `?tier=potato`)
At 360x800 the portrait "Landscape only" gate swallows pointer clicks, so the harness starts the game with `document.getElementById('start').click()`. That runs the same `cf` handler.

| Run | Page errors before | Page errors after | Null-geometry meshes before → after |
|---|---|---|---|
| Potato 740x360 | 1 (`morphAttributes`, on start) | 0 | 4 → 0 |
| Potato 360x800 | 1 (`morphAttributes`, on start) | 0 | 4 → 0 |
| Low 740x360 | 0 | 0 | 0 → 0 |
| Medium 740x360 | 0 | 0 | 0 → 0 |
| High 740x360 | 0 | 0 | 0 → 0 |

Console errors were 0 in every run, before and after.

Before, the stack was:
```
TypeError: Cannot read properties of null (reading 'morphAttributes')
    at Object.x [as getParameters] (…:4447:2694)
    at tr (…:4498:38625)
    at Mh (…:4498:30988)
    at … (…:4498:31786)
    at ge.traverse (…:125:60543)
    at pr.traverse (…:125:60607)
    at jo.compile (…:4498:31590)
    at HTMLButtonElement.cf (…:4512:37508)
```

Each run also covered:
- boot, start, start + 5 s, and WASD movement;
- on Potato, switching tier to medium and back to potato;
- a manual `renderer.compile`.

After the fix, switching away from Potato and back left 0 null geometries, and the manual compile returned ok. Before the fix it threw.
The 4 placeholder chunks are `visible:false` after the fix, the same as the null ones before. Chunk count stays at 67.
Low, medium and high gave identical calls and tris before and after: boot 50 / 125,046, start 57 / 189,276, after move 55 / 132,186.
Syntax check: `node --check` on all 85 inline scripts, 0 errors in both the copy and the patch.

## Draw calls / tris on Potato (renderer.info via CB18.state)
| Viewport | Step | Before calls / tris | After calls / tris |
|---|---|---|---|
| 740x360 | boot | 37 / 32,066 | 37 / 32,073 |
| 740x360 | after start | 30 / 28,256 | 36 / 35,446 |
| 740x360 | after move | 34 / 28,546 | 36 / 35,446 |
| 360x800 | boot | 28 / 29,586 | 29 / 29,604 |
| 360x800 | after start | 28 / 29,610 | 29 / 29,604 |
| 360x800 | after move | 33 / 30,540 | 31 / 36,731 |

The placeholder chunks add no draws because they stay hidden. The differences above come from run-to-run variation: the governor escalation level, the day/night clock and NPC positions. For example, the visible-chunk count at boot was 23 in one run and 30 in another.
Before the fix, the start handler also threw before `xe.shadowMap.needsUpdate = true`, so the "before" start frame is not strictly comparable.

## Limits
- Headless SwiftShader only. This has not been checked on Neil's reference phone.
- Potato draw calls reach 36–41 in places against the target of 40, while tris stay around 28–37k against the 60k target. The draw-call budget is separate LOD debt and is not addressed here.
- The `slice/` test folder named in the brief is not present in the repo, so the harness was written fresh in this folder.
