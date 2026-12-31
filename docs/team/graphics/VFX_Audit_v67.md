# Crusade Britain v67 HUDTidy: VFX audit (CB Graphics VFX)

Base: `/workspace/cb-repo/game/Crusade_Britain_v67_HUDTidy.html`, sha256 `84b3f09d…d119`. It is still the newest build (v63–v67 are the only ones in `game/`). I only read it; the repo copy is unchanged (same sha256 at the end of the work).
Date: 30 Dec 2026, about 15:30 GMT. Line numbers are lines in the v67 HTML. Lines 4498 and 4512 are single minified lines of about 65k and 48k characters, so those refs also give the function name.

Scope limits I followed:
- Notes and patches only. Every patch is an append-only `<script>` graft placed before `</body>`.
- Nothing touches lines 4502–4512. The core grey→colour restoration belongs to CB Graphics World.
- The liberation-wave and beacon-feel design is left out, because the backlog #6 proposal covers it. Those systems get perf observations only.
- All Silence-related code and presentation is untouched. The floater patch skips any floater whose text contains "SILENCE".
- Style target: `cb-graphics/STYLE_DIRECTION.md`. The look is painterly and grounded, early-20th-century British industrial, with rain, mist, gas-lamp halos and wet cobbles. Amber/gold is reserved for liberation and the beacon.

The brief describes canvas 2D, but the game renders in **Three.js / WebGL**. `shadowBlur` appears 0 times and `globalCompositeOperation` 0 times. The canvas-2D gradients (lines 4498, 5223, 5241, 7523) are all built once, at texture or atlas creation, never per frame.

## Summary: top 5 issues and opportunities, ranked by impact

1. **Rain is drawn twice.** The core Points rain has 900 points, or 380 on Low FX (line 4512). On top of that, the v22 merged streak mesh draws 260 boxes, which is 3,120 tris and 9,360 verts, transparent at opacity 0.55 (lines 5913–5917). Low FX does not touch the streak mesh; only the Potato tier hides it (about lines 13827 and 13999–14006). Rain is the style's primary atmosphere layer, so it should stay on. It just shouldn't be paid for twice on the low tier. → `01-weather-duplicate-rain.patch`
2. **Floaters can go off-screen or slide under the HUD.** There is no clamping and no stacking (Kt and the update loop, line 4512). `#floaters` is z-index 5 (line 41), the same as or below the HUD. Phone QA recorded "SILENCE — MOVE!" at [-65,-16,65,0], off the top edge, and my headless run reproduced it. → `03-floaters-clamp-stack.patch` fixes non-Silence floaters only. The Silence floater is left as it is and flagged for its owner.
3. **Amber/gold is used by non-beacon, non-liberation VFX, which breaks the reserved-amber rule.** The hit-spark pool is tinted `0xffc478` (line 4512). Several floater colours are gold or amber: `#ffd35c`, `#ffb43c`, `#ffe28a`. The hero ground glow is `0xffb45e` (line 5776). Details are in the palette section. I have not patched these, because recolouring is a look decision for Neil and CB Graphics.
4. **Sparks have no low-quality path, and the pool is shared by every class.** It is one additive Points object of 360, capped by ring overwrite (Qr, os(), line 4512). Low FX never reduces it. → `02-sparks-lowfx-size.patch` makes the sprites 25% smaller on Low FX, with the same count and timing. Separately, the Boffin's Tesla sparks come from the hero's centre, not the coil pack (see class rules).
5. **Liberation and beacon perf (observations only).** The liberation dressing allocates on the CPU every frame: `new Rt(...)` inside the `th` awning loop (line 4512). The v21 liberation ring is one additive draw and cheap (lines 5505–5511, 5725–5743). The beacon flame runs its own requestAnimationFrame loop (lines 7214–7217). There are no shadowBlur glows anywhere.

## VFX code paths (inventory)

| System | Where | What it is |
|---|---|---|
| Spark pool | line 4512: `Qr=360`, `Bi/ss/ih` arrays, `nf` Points, `os()` spawn, update loop | One additive Points object, sprite `al` (128² radial gradient, line 4498), size 0.32, colour 0xffc478. Ring buffer overwrites the oldest spark. The update walks all 360 slots every frame and sets `needsUpdate` every frame. |
| Spark sprite | line 4498 `al=_i(128,128,…createRadialGradient)` | Warm white-to-amber soft disc, built once |
| Hit / kill / skill / potion / summon sparks | line 4512: `as()` 8 or 16 (crit), kill 26, hero hurt 10, `Jr()` 30, scout dash 16, potion 18, summon 18 | All go through `os()` |
| Projectiles | line 4512: `ph` pool of 10 meshes, `fl()` | 10 separate meshes, so up to 10 draw calls. Colours: 0x7dd8ff cyan, 0xffd35c gold, 0xc9a7ff lilac |
| Telegraph / skill rings | line 4512: `dl` pool of 8 ring meshes, `gi()` | Pooled. Silence rings live here, so they are not touched |
| Points rain | line 4512: `Xs` Points, 900 points; `Ys()` on line 4498 sets the draw range to 380 on Low FX | Normal blending, size 0.09, colour 0xaec4dc. Each frame it moves every point with `getY/setX/setZ` accessors and sets `needsUpdate` |
| Streak rain | lines 5904–5917: `rainMesh`, `CB22Rain` | 260 boxes merged, 9,360 verts, opacity 0.55, normal blending. Moved by its own rAF loop (5906–5912) |
| Fog | line 4498: `ce.fog=new fr(0x3d4c5e,42,125)`; lines 5745–5746 lerp fog colour and range with liberation at 5 Hz | Cheap linear fog. There are no fog particles and no mist layer |
| Lamp halos / wet pools | lines 5434–5448 `halos` (merged additive, renderOrder 4); line 5755 opacity follows night and liberation | One draw |
| Lamp glow points | line 4512: Points, size 3.4, additive, colour 0xffc478 | One draw |
| Hero ground glow | line 5776 `heroGlow`, 0xffb45e, opacity 0.20 | One draw |
| Liberation wave ring | lines 5505–5511, 5725–5727, 5742–5743 | 40 boxes, additive, one draw, about 2.4 s. Perf only, see below |
| Liberation shader / state | lines 4498–4512 | Owned by CB Graphics World. Not assessed for changes |
| Beacon flame | lines 7183–7221 | Cone and sphere flame, its own rAF flicker. Perf only |
| Beacon lights | line 4512: `ch` point light (flicker), `ll` nearest-lamp point light (0 on Low FX) | — |
| Floaters | line 4512: `pl` 16 pooled divs, `Kt()`, `kd()` projection, update loop; CSS lines 41–42 | DOM. left/top/opacity strings written every frame |
| Enemy HP bars | line 4512: `Yr` 14 divs in `#floaters` | DOM |
| Grade overlays | lines 5658–5681: `#grade21 #amber21 #vig21 #grain21 #hurt21` | Full-screen DOM layers. Two use mix-blend-mode, which costs fill rate on phones |
| Quality | line 4498: `Ys()` pixel ratio min(step, dpr, 1.25), 0.7 on Low FX; `Xx()` governor steps down above 28 ms. Line 7332: the v24 governor clicks Low FX when frame EMA > 40 ms | DPR is capped, which is good |
| Potato tier | lines 13827–13829, 13999–14006 | Hides the streak rain and all Points, which includes hit sparks |
| Reduced motion | line 5681 only stops the grain animation | Rain, sparks and floaters ignore it |

## Per-system findings

### Weather (rain, fog)
- **Perf:** two rain layers overlap (see headline 1). The Points rain uses per-element accessors for 900 points every frame and uploads the buffer every frame. That is a small CPU cost, but it sits on line 4512, so I did not change it. The streak mesh adds 3,120 transparent tris and one draw call, and it stays on under Low FX. The streak mesh is identified at runtime as 9,360 verts.
- **Style:** both rains are pale blue-grey (0xaec4dc, 0xbcd4e2), which fits the muted industrial palette. There is no mist or fog-particle layer. Fog is linear and blue-grey (0x3d4c5e), which suits the style. A cheap mist layer would be a later proposal, not part of this patch.
- **Patch 01:** when Low FX is on, or the OS asks for reduced motion, hide the duplicate streak mesh and keep the Points rain. Rain therefore stays visible as the cheap always-on layer, now with a low tier. The streak mesh comes back when Low FX goes off, unless something else (Potato) hid it. Headless check: default streak visible → Low FX streak hidden, Points rain at 380 → Low FX off, streak visible again. No errors.

### Sparks / hit particles
- **Perf:** one draw call and a hard cap of 360, which is good. Low FX does not change sparks. The Potato tier hides all Points, so hit sparks disappear entirely there. That is worth a look by the Performance lane.
- **Palette clash:** the spark material colour is `0xffc478`, a warm amber-gold, multiplied onto the amber sprite `al`. Hit sparks, crit sparks, kill bursts and potion sparks are therefore amber. Under the reserved-amber rule they should not be. Suggested alternatives within the palette:
  - Generic hits: pale warm-white / bone `0xe8e2d2` or cool spark `0xcfd8dc`.
  - Boffin: cyan `0x7dd8ff` / `0x5ac8e8`, matching the coil cell.
  - Medic: green `0x7dff8a` muted toward `0x9cc7a0`.
  - The pool has one material colour for all sparks. Per-class tints would need per-particle colour (vertex colours) or a second pool, which costs a draw call. Not proposed as a patch.
- **Class rule, Boffin:** Tesla Kettle (mage skill 1, `xh()`) calls `Jr(5.5,32,0x35d3ff)`. `Jr()` calls `os(M.x,1.1,M.z,30,6,3)`, so 30 sparks spawn at the hero's centre, at chest height. The ring colour is cyan, but the spark sprites themselves are still amber-tinted by the shared material. **Mismatch:** the sparks should come from the coil backpack, which sits behind the torso at local offset about (0, 1.28, −0.36) (lines 5615 and 18720–18723). The Boffin's main attack (`gh()`) spawns no sparks; it fires a cyan projectile `fl()` from the hero centre. The fix needs the spawn call on line 4512 changed, or a core hook. I did not patch it, because that line is in the do-not-touch range and the change belongs with the class/character work. Suggested approach for the owner: in `Jr()`, when `M.cls==="mage"`, spawn at `M.x − sin(yaw)·0.36`, `M.z − cos(yaw)·0.36`, y ≈ 1.3.
- **Class rule, Street Medic:** Patch Up (`xh()`, warden branch) shows `Kt("+45","#7dff8a")` plus a green ring `gi(...,0x7dff8a)`. It is green, and there is no cross symbol anywhere in the heal path. **Matches the rule.** One caveat: the potion (`yh()`) adds 18 sparks from the shared amber pool at the hero, so a heal-like moment throws amber sparks. Flag only.
- **Patch 02:** on Low FX, spark size goes from 0.32 to 0.24, which cuts additive overdraw by about 44% of spark area. Count and timing are unchanged. Headless check: size 0.32 → 0.24 on Low FX → 0.32 after. I dropped an earlier idea of gating buffer uploads from outside, because I couldn't prove it stayed correct while sparks were live.

### Floaters
- **Perf:** 16 pooled divs, which is good. Every frame each live floater gets `left`, `top` and `opacity` strings, which causes style and layout work. Small cost.
- **Readability:** no clamping, so floaters leave the viewport (the Silence case above). No stacking: floaters from the same spot overlap. When the pool is full, `Kt` reuses `pl[0]`, not the oldest. `#floaters` is z-index 5, so floaters pass under captions (z 8), the dock (z 12) and the minimap (z 11).
- **Palette clashes (amber/gold on floaters):**
  - `#ffd35c`: CRIT numbers, "+N gold", "NO LINE OF SIGHT", "OUT OF RANGE", "PEER REVIEW".
  - `#ffb43c`: "NOT TONIGHT", "THERMITE JAM JARS".
  - `#ffe28a`: "Reported" / "REPORTED".
  - Also saturated, though not amber: `#7dff8a` heal/potion/READ HIM, `#7dd8ff` and `#9cf` barrier/charge.
  - Suggested alternatives: crit and gold → bone/parchment `#e8e2d2` with a heavier dark outline, or muted copper `#c98a5a`. Warnings → slate-white `#cfd8dc`. Keep green for Medic heals and violet for Silence. Not patched: this is a look decision, and the colour strings are on line 4512.
- **Patch 03:** after the core frame, nudge visible non-Silence `.floater` elements back inside the viewport and away from visible HUD panels and captions, and stack floaters that overlap each other. It uses the CSS `translate` property, which combines with the existing transform and doesn't fight the core's left/top writes. Enemy HP bars (`.ebar`) are not moved. Any floater whose text contains "SILENCE" is skipped. Headless check: "READ HIM — crit 55%" was nudged by 8.5 px on its first frame. The Silence floater stayed at [-65,-16,65,0], untouched. No errors.

### Liberation wave and beacon (perf observations only)
- Liberation ring (lines 5505–5511): one additive mesh, hidden when idle. Trigger and update run in the v21 loop. Cheap.
- Liberation dressing (line 4512): the `th` awning loop does `color.setHex(...).lerp(new Rt(...), y)` every frame, which allocates one Color per awning per frame. Debris visibility is toggled per frame. Small GC churn. Noted only, because it is on line 4512 and in the liberation lane.
- Beacon flame (lines 7183–7221): its own rAF loop scales the flame each frame. Negligible cost, one extra rAF callback. The flame materials are the shared lit material, with no glow sprite and no shadowBlur.
- Beacon lights: `ch` flickers every frame. `ll` is 0 on Low FX. The point-light count is within budget (4 point lights seen at runtime, including the hero light).

### Other perf notes
- Full-screen grade layers with `mix-blend-mode` (soft-light, screen) at lines 5658–5661 cost fill rate on tile-based mobile GPUs. They belong to the grade/world look, so this is noted only.
- About 40 separate rAF loops are registered across overlays. Not VFX-specific.
- Runtime at 740×360, DPR 2, headless: 55–57 draw calls at spawn.

## Patches (`/workspace/cb-vfx/patches/`)

| Patch | What it does | `patch --dry-run` | `node --check` (all scripts) | Reverse |
|---|---|---|---|---|
| `01-weather-duplicate-rain.patch` | Hides the duplicate streak rain on Low FX or reduced motion; Points rain stays | clean | 86/86 pass | restores original |
| `02-sparks-lowfx-size.patch` | Spark sprites 25% smaller on Low FX | clean | 86/86 pass | restores original |
| `03-floaters-clamp-stack.patch` | Clamps and stacks non-Silence floaters away from HUD and captions | clean | 86/86 pass | restores original |
| `00-all-three-combined.patch` | All three grafts together | clean | 88/88 pass | restores original |

The three single patches all insert at the same end-of-file spot, so applied one after another the second and third fail. Apply them separately, or use `00-all-three-combined.patch`. The unpatched v67 also passes `node --check` on 85/85 scripts. The patched copies booted headless in Chrome with 0 page errors. This was a smoke test only; the Samsung A07 is the real gate.

## Questions for Neil / CB Graphics lead
1. Spark colour: move hit sparks off amber `0xffc478`? If so, to bone/cool white for generic hits, with cyan for Boffin and green for Medic? Per-class tints need vertex colours or a second pool.
2. Floater colours: replace gold/amber `#ffd35c`, `#ffb43c`, `#ffe28a` with parchment or copper? Crit readability matters here.
3. Low-tier rain: is keeping the Points rain and dropping the streak mesh the right low tier, or should the streaks be kept instead? Also, should reduced motion drop the streak layer?
4. The Silence "SILENCE — MOVE!" floater can spawn off the top edge. Silence is off-limits for me, so who owns fixing its placement?
5. Boffin coil-pack spark origin: this needs a change at the `Jr()` spawn on line 4512. Who makes it, given that line is in the do-not-touch range?
