# Crusade Britain — Minimap spec for v68 (CB Graphics MiniMap)

Status: **SPEC ONLY**, for CB Developer to implement in v68 (Nox mints versions). No build was patched.
Base reviewed: `/workspace/cb-repo/game/Crusade_Britain_v67_HUDTidy.html`, sha256 `84b3f09d…d119` (unchanged).
Stopped early on Neil's STOP order (30 Dec 2026, ~15:33 UK time). **No screenshots, headless renders or scratch patch were made**, so every finding below comes from reading the code and from CB HUD's own v67 measurements (`/workspace/cb-hud-audit/v67-spec/work/v67base-measure.json`). Nothing here has been visually verified by MiniMap.
Budget £0, CC0 / self-authored art only. Style: `/workspace/cb-graphics/STYLE_DIRECTION.md`.
Ownership: MiniMap owns the `#map22` rect and `drawMap()`. CB Graphics HUD owns every button around the map (Fullscreen, Low FX, Day/night, Packs, History+, Town Hall, 1066). **Do not move any button.** HUD will also hide the minimap on the menu, create screen, talk and cutscenes, so that is out of scope here. Never touch Silence code.

---

## 1. Footprint for HUD — TO AGREE WITH HUD

HUD places the buttons around the map using the CSS variables `--cb-map-top`, `--cb-map-right`, `--cb-map-w` and `--cb-map-h`. `#map22` must take its rect **only** from these variables. HUD currently assumes v67's rect: 104×82 at top 50 px + safe area when `max-height: 420px`.

**Proposal:** use one footprint on every viewport, the same one HUD already assumes for short screens. That keeps the map's bottom edge at 132 px + safe-area everywhere, so HUD's latest right-edge prototype (`proto3.css`, which starts the Fullscreen / Low FX / Day-night row at top 138) has a 6 px gap under the map.

```css
:root{
  --cb-map-top: calc(50px + env(safe-area-inset-top, 0px));
  --cb-map-right: calc(10px + env(safe-area-inset-right, 0px));
  --cb-map-w: 104px;
  --cb-map-h: 82px;
}
#map22{
  top: var(--cb-map-top) !important;
  right: var(--cb-map-right) !important;
  width: var(--cb-map-w) !important;
  height: var(--cb-map-h) !important;
  box-sizing: border-box;
}
```
Remove the v67 `@media(max-height:420px)` override (line 5946) once the variables are in, so there is only one source for the rect.

| Viewport | v67 today (measured) | Proposed top | right | w | h | Proposed rect [x0,y0 → x1,y1] | Clearance zone buttons must keep out of |
|---|---|---|---|---|---|---|---|
| 360×800 portrait | 132×104, top 54 → [218,54 → 350,158] | 50 + sat | 10 + sar | 104 | 82 | [246,50 → 350,132] | [240,44 → 356,138] |
| 640×360 | 104×82, top 50 → [526,50 → 630,132] | 50 + sat | 10 + sar | 104 | 82 | [526,50 → 630,132] (no change) | [520,44 → 636,138] |
| 740×360 | 104×82, top 50 → [626,50 → 730,132] | 50 + sat | 10 + sar | 104 | 82 | [626,50 → 730,132] (no change) | [620,44 → 736,138] |
| 800×360 | 104×82, top 50 → [686,50 → 790,132] | 50 + sat | 10 + sar | 104 | 82 | [686,50 → 790,132] (no change) | [680,44 → 796,138] |
| 915×412 | 104×82, top 50 → [801,50 → 905,132] | 50 + sat | 10 + sar | 104 | 82 | [801,50 → 905,132] (no change) | [795,44 → 911,138] |
| 1366×768 desktop | 132×104, top 54 (from CSS; not measured) | 50 + sat | 10 + sar | 104 | 82 | [1252,50 → 1356,132] | [1246,44 → 1362,138] |
| 1920×1080 desktop | 132×104, top 54 (from CSS; not measured) | 50 + sat | 10 + sar | 104 | 82 | [1806,50 → 1910,132] | [1800,44 → 1916,138] |

Clearance zone = the map rect plus 6 px on every side. `sat`/`sar` = `env(safe-area-inset-top/right)`. Rects assume zero safe-area insets.

**Buttons that need space (HUD owns all of them; listed only so HUD can place them):**
- `#btnFs` Fullscreen, `#btnFx` Low FX: in v67 they sit under the map at every viewport (z 6 under the map's z 11).
- Day/night `.smallbtn`: under the map on tall screens (y 136–164 vs map bottom 158). On short screens it starts at y 136, 4 px under the map.
- `#cbPacksBtn`: in v67 it starts at y 140 on short screens, 8 px under the map, so it does not overlap at 740×360 in v67. On tall screens it is lower down (`bottom:176px`).
- `#cbShortHistBtn` History+, `#cb31Btn` Town Hall, `#cb29CodexBtn` 1066: below Packs. Not overlapping the map in v67.
- `#buildBtn`: y 176–212, not overlapping.

**Trade-off to agree with HUD:** on desktop the map shrinks from 132×104 to 104×82. If HUD would rather keep the larger desktop map, the alternative is desktop 132×104 at top 54 (bottom 158). HUD would then have to start its button rows at y ≥ 164 on screens taller than 420 px. Either way the variables carry the values, so HUD only reads them.

**Portrait 360×800 / 390×844:** the quest tracker `#qtracker` reaches x 270 (360 wide) and the v67 map starts at x 218, so they overlap at y 54–86. The proposed 104 px width starts the map at x 246, which still overlaps by 24 px. Portrait sits under the landscape-only gate, so this is low priority. If HUD wants it fixed, the options are a narrower portrait map or moving the map below the tracker, and both change the variables.

Legend: it must live **inside** the `#map22` canvas (see §4), so it adds nothing to the footprint.

---

## 2. How the v67 minimap works (line references)

- `#map22` CSS: line 5945 (`right:10px; top:54px; z-index:11; width:132px; height:104px`) and line 5946 (v67 short-screen rule: 104×82, `top: calc(50px + env(safe-area-inset-top))`).
- Canvas created at line 5974, backing size 264×208. On/off state comes from `localStorage` `cb22-minimap` (5975). The dock MAP button toggles it (5987).
- `drawMap()` lines 5989–6005:
  - Fixed projection: `X(x) = (x+80)/160*264`, `Z(z) = (z+46)/116*208`, i.e. world x −80..80, z −46..70 (5990).
  - Background `#22303a`, sea band from z 55 in `#2e5a72` (5991–5992).
  - Five fixed street lines in `#e8e0cc` (5993–5996) and the Warrior Square outline in `#7fb069` (5997).
  - Liberation tints for parade and square from `CB18.liberation()` (5998–6000).
  - Quest step: amber circle r 7 at `CB19Q.step()` (6001–6002).
  - Dot: pink circle r 5 at (30, 53) (6003).
  - Player: white circle r 6 (6004).
  - Label "ST LEONARDS" (6005).
- Redraw: every 12th animation frame in the v22 camera loop (6014). It returns early when the map is off.
- Settings: the CB short settings graft shows or hides `#map22` and syncs `cb22-minimap` (25049–25054, CSS 25069).
- Indoors: `body.cb29-inside #map22` fades the map out (18097–18100).
- Region data that exists but is unused by the map: `CBDistrictTemplate.minimap(d, lib)` (28110) returns `{district, northUp, bounds, streets[{id,name,polyline,subArea,lib}], beach, gates, attribution}`. `setHudDistrict` stores it in `hud.minimap` (29147), but `drawMap` never reads it. Hastings streets H1–H8 with polylines are at 27724–27750; Hastings bounds are x −80..80, z −55..55 (15568); the beach band is z 42..54 (27798).
- `CB26World.marksForMap()` (8573–8579, exported 9234) returns chalk pins `{id,x,z,glyph,pin,label}` for marks that are discovered or taught. Nothing draws them.

## 3. Findings, ranked by severity

1. **High: the map covers Fullscreen and Low FX** at every viewport, plus Day/night on tall screens (HUD audit, phone QA: "minimap covers settings" on all 7 devices). Fix: the footprint in §1, agreed with HUD.
2. **High: markers differ by colour only.** They are plain circles: white player, amber quest, pink Dot. Pink `#ff9ab0` is outside the palette. There is no legend. (Icon audit M2–M4, M9.)
3. **High: the quest marker is hidden under Dot.** The quest circle is drawn before Dot's circle, and the first step of "Dot's Bell" is at Dot (30, 53). (Icon audit, shot `cb-icons/shots/v67-740x360-02-minimap-crop.png`.)
4. **High: the map is hardcoded to St Leonards.** In Hastings Old Town it still draws Zone 1 streets and "ST LEONARDS". Hastings z goes down to −55, which projects above the canvas top (Z(−55) ≈ −16 canvas px), so northern Hastings is clipped.
5. **Medium: missing markers.** No enemies, beacon, stronghold, shop or chalk pins, although the data exists: `CB18.enemies()` (fields `kind,x,z,dead,active`), beacon `CB24Beacon.pos` (−50, −21), stronghold door `CB26Stronghold` INSTANCE.door (30, 8.5), shop door `CB26World.shop().door` (−38, −27.4), and `marksForMap()`.
6. **Medium: markers are not clamped.** Anything outside the fixed bounds is drawn off-canvas and clipped, with no edge arrow. The player marker has no heading (`hero.yaw` exists; `hero.facing` does not).
7. **Medium: markers are small on phones.** At 104×82 the canvas scale is 0.394, so the r 6 player dot is about 4.7 CSS px across. The brief asks for 10–12 px at 800×360.
8. **Low: portrait overlap** with `#qtracker` (see §1).
9. **Low: performance is fine.** It redraws every 12th frame and skips when off. Keep that, and don't add per-frame work.
10. **Low: `#map22` has `right:10px` with no safe-area inset** (phone QA safe-area note). The variables fix this.

## 4. Marker rules (shapes from CB Icons)

Use `/workspace/cb-icons/patches/cb_icons_v1.js`: `CBIcons.paintMinimap(ctx, markers, project, size)`. Icons owns the art; MiniMap owns the code that calls it. Keep a plain-circle fallback if `CBIcons` is missing, as in the Icons apply notes.

| Kind | Shape (colour is secondary) | Source |
|---|---|---|
| quest | amber diamond, dark outline | `CB19Q.step()` |
| player | paper chevron, rotated to `hero.yaw` | `CB18.hero` |
| helper | paper ring with a centre dot (Dot) | (30, 53), as in v67 |
| enemy | red stamp triangle | `CB18.enemies()`, skip `dead` or `active === false` |
| beacon | amber flame on a paper base | `CB24Beacon.pos` |
| stronghold | slate square with a red stamp bar | stronghold INSTANCE.door (30, 8.5) |
| shop | paper stall / awning outline | `CB26World.shop().door` (−38, −27.4) |
| chalk | dashed paper stroke | `CB26World.marksForMap()` |

**Draw order (bottom to top):** base → chalk → stronghold → shop → beacon → enemy → helper → player → **quest last**. The quest marker is always on top.

**Size:** each marker must be **at least 10–12 CSS px** across at 800×360 and the other short screens. At scale 0.394 that means about 26–30 canvas px, so pass `size` ≈ 12–13 to `paintMinimap` (the quest diamond is 2.4·size tall). The Icons default of 7 gives only about 6.6 px. On a devicePixelRatio above 1, keep the backing store at 264×208 or scale it up; the CSS size decides the on-screen size.

**Declutter:**
- If a lower-priority marker is within 0.8·marker-size of the quest marker, nudge it away along the line between them by up to one marker size. Never move the quest marker.
- Enemies closer than one marker size to each other merge into one triangle. No count badge unless it is at least 11 px text.
- Chalk pins are the lowest priority and are dropped when they collide with anything.

**Quest always visible:**
- Draw it last.
- If the quest step projects outside the map area, clamp it to the edge inset by the marker radius plus 2 px, and draw a small amber chevron pointing toward the true position.
- Apply the same edge clamp to the player if the player is outside the bounds. Other off-map markers are simply not drawn.
- If the quest marker sits on Dot, the nudge moves Dot, not the quest.

**Legend:** a small strip inside the bottom of the canvas, only on desktop or when the map is tapped open. On 104×82 show at most the quest, player and helper glyphs at 11 px. Tapping the map must keep a target of at least 44×44; the map is already 104×82. Legend text must be at least 11 px.

## 5. Per-region layout (data-driven)

Replace the fixed projection and streets with a region config chosen from `CBDistrictTemplate.state().activeId`:

```js
var REGIONS = {
  "zone1-st-leonards": { label: "ST LEONARDS", bounds: {x:[-80,80], z:[-46,70]},
     streets: "legacy",  /* keep the v67 hand-drawn lines 5993–5997 */
     sea: {z0: 55}, pois: "zone1" },
  "hastings-old-town": { label: "HASTINGS OLD TOWN", bounds: {x:[-80,80], z:[-55,55]},
     streets: "descriptor", /* CBDistrictTemplate.minimap(d, lib).streets polylines */
     sea: {z0: 42, z1: 54, material: "shingle"}, pois: "hastings" }
};
```
- Fit the bounds to the canvas with one uniform scale (letterbox), north-up, so nothing is clipped.
- Hastings: draw the street polylines from the descriptor, thinner for the twittens (H4). Draw the shingle band from z 42 to 54 as a hatched or stippled slate band, not blue sea alone, because brightness and texture must carry meaning as well as hue. Draw grey-locked gates as small slate bars.
- Hastings proof pocket: the 3D proof sits at world offset (0, +8) (line 16287). The developer must confirm which coordinate space `CB18.hero` uses while inside before projecting. Not verified.
- Zone 1 keeps its current look, so players see no change there apart from the markers.
- Liberation tints: keep them for Zone 1. For Hastings, tint freed sub-areas from the descriptor's `streets[].lib`. Warm amber/green tint plus a brighter street line, never hue alone.
- Region label: 11 px minimum on screen. At scale 0.394 that is about 28 canvas px. The v67 label is 17 canvas px, about 6.7 CSS px on short screens, which is below the 11 px floor.

## 6. Constraints checklist
- Redraw every 12th frame or less often. Keep the early return when the map is off.
- Tap targets at least 44 px. Text at least 11 px.
- Never touch Silence code, timing or rings.
- Do not move or restyle HUD buttons. Do not add menu/talk/cutscene hiding (HUD owns that).
- No emoji. Only self-authored or CC0 art.

## 7. Acceptance checks for CB Developer (on a copy)
1. `#map22` rect equals the §1 table at 360×800, 640×360, 740×360, 800×360, 915×412 and desktop, and no HUD button intersects the clearance zone.
2. At the start of Dot's Bell the amber quest diamond is visible on top of Dot's ring.
3. Every marker is distinguishable in greyscale by shape.
4. In Hastings the label reads HASTINGS OLD TOWN and the H1–H8 streets show, with nothing clipped at the north edge.
5. A quest step outside the bounds shows an edge-clamped diamond with a direction chevron.
6. `marksForMap()` pins appear once a mark is discovered or taught.
7. `node --check` passes on all inline scripts, the boot has no console errors, and the Silence checks are unchanged.

## Files
- This spec: `/workspace/cb-graphics/minimap/MINIMAP_SPEC_v68.md`
- Unmodified v67 copy made before the stop (identical sha256, not a scratch patch): `/workspace/cb-graphics/minimap/work/v67_readonly_copy.html`
- Screenshot script, never run to completion: `/workspace/cb-graphics/minimap/work/shoot.cjs`
- No screenshots, no diff, no patched HTML.
