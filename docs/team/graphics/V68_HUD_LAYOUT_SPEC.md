# V68 HUD layout spec (CB Graphics HUD)

For: CB Graphics (lead) and CB Developer. Base: `/workspace/cb-repo/game/Crusade_Britain_v67_HUDTidy.html` (frozen). Target: v68, which only CB Developer mints.
Status: **spec only**. No game HTML was edited. v66 sha256 `45de714e…d600` and v67 sha256 `84b3f09d…d119` were unchanged when this was written.

Scope kept by HUD: caption layout, right edge, left column, bars, text floor, touch targets, pause, menu/cutscene layering, the v68 CSS skin, and the portrait gate (see the owner note in §6).
Moved out: loading screen, front door/menu, shop UI and create-screen layout → CB Graphics Loading (see `LOADING_CONCEPT_HANDOFF.md`). Minimap size and markers → CB Graphics MiniMap.
Layout only: no caption triggers, no timing, no queue, no Silence code. Do-not-touch: Silence timing/rings/HUD (~4512), Silence cue audio (~4883), grey→colour restoration (4502–4512), arena markings (5864–5865), CB66 suppression (29780–29783), canon text.

All CSS/DOM, 0 new draw calls. Line numbers are v67.

---

## 0. Evidence and its limits (read first)

| Source | What it gives |
|---|---|
| `/workspace/cb-hud-audit/v67-spec/work/before-measure.json` | v66 caption at top, 5 viewports (rects) |
| `…/work/proto1-measure.json` + `proto1.css` | Top-anchor caption prototype on a **v66** copy, 5 viewports (rects) |
| `…/work/proto2-measure.json` + `proto2.css` | Earlier combined prototype on v66; rejected (see §3) |
| `…/work/v67base-measure.json` | v67 baseline, 7 viewports (first pass) |
| `…/work/v67b-measure.json` | v67 baseline re-run with the caption frozen visible, 7 viewports: caption rects, overlaps, hit tests, small targets, portrait gate leaks |
| `…/work/proto3.css` / `proto3.html` | Combined v68 prototype on a **v67** copy. Screenshots exist; **its rect measurements were not written before the stop order → proto3 numbers are "not yet measured"** |
| `/workspace/cb-qa-v67/QA_HUDTIDY_v67_TESTER.md` | CB Tester v67 pass |
| `/workspace/cb-phone-qa/v67_phone_qa_notes.md` | CB Tester Phone v67 numbers |
| `/workspace/cb-characters/CHARACTER_AUDIT_v67.md`, `shots/menu-measure.json`, `shots/talk-measure.json` | Menu and cutscene overlaps |

Screenshots: `/workspace/cb-hud-audit/v67-spec/screenshots/` (`before-*` = v66, `v67base-*`/`v67b-*` = v67, `proto1-*`, `proto2-*`, `proto3-*`).
Scratch diff of proto3 against the v67 copy: `/workspace/cb-graphics/hud/v67_to_proto3_scratch.diff`. It is a scratch prototype, **not** the final patch: §3 explains what must change in it.

---

## 1. Caption layout (final)

### 1.1 The problem in v67
v67 moved `#cb66-caption` to bottom centre. The cssText is at line 29777: `top:auto; bottom:calc(86px + env(safe-area-inset-bottom)); z-index:8; width:max-content; max-width:min(92vw,440px,max(300px,calc(100vw - 380px)))`. The element is created in `caption()` (lines 29775–29779).

**CB Tester's main v67 risk:** the bottom-centre caption is overlapped by `#cb24bark` and by `#cb29panel` at all 4 tested viewports (1280×720, 740×360, 915×412, 390×844). In the 46-text sweep, all 46 captions overlapped `#cb24bark` at every viewport. `#cb29panel` overlapped 6 of 46 at 1280×720 and 46 of 46 at the other three. The `#cb29panel` overlap for the longest bark was 400 px² at 1280×720, 10,565 px² at 740×360, 9,525 px² at 915×412 and 10,239.8 px² at 390×844.

My own v67 measurements agree (Hastings 3D entered through `CB29District.enter()`, boss intro re-triggered):

| Viewport | v67 caption rect | `#cb29panel` rect | Overlap |
|---|---|---|---|
| 1280×720 | [420,584 → 860,634] | [8,547.3 → 428,712] | 8×50 |
| 915×412 | [237.5,276 → 677.5,326] | [8,263.9 → 428,404] | 190.5×50, plus a Hastings label "The Stade — Screeche…" 202.2×6.7 |
| 800×360 | [190,224 → 610,274] | [8,229.6 → 428,352] | 238×44.4 |
| 740×360 | [190,224 → 550,274] | [8,229.6 → 428,352] | 238×44.4 |
| 640×360 | [170,224 → 470,274] | [8,229.6 → 404.8,352] | 234.8×44.4 |
| 390×844 (behind gate) | [45,708 → 345,758] | [8,549 → 249.8,836] | 204.8×50; also joystick 79×38, attack 55×14, skill 2 58×44, skill 3 43×24 |
| 360×800 (behind gate) | [30,664 → 330,714] | [8,520 → 231.2,792] | 201.2×50; also joystick 94×38, attack 70×14, skill 2 58×44, skill 3 58×24 |

`#cb24bark` (line 6524: bottom `calc(64px + safe-area)`, z 8) sits directly under the v67 caption. Measured `#cb24bark` rects (`v67b-measure.json`, coexist state): 1280×720 [561.3,628 → 718.7,656]; 915×412 [378.8,320 → 536.2,348]; 800×360 [321.3,268 → 478.7,296]; 740×360 [291.3,268 → 448.7,296]; 640×360 [241.3,268 → 398.7,296]. In every case the overlap with the caption is 157.4×6 px (the caption's bottom 6 px sits on the pill's top). Screenshots `v67b-800x360-04-long-plus-cb24bark-plus-toast.png` and `v67b-640x360-04-…png` show the caption and the pill stacked and touching or overlapping in the same bottom lane. `#cb29panel` is bottom-left, z 29 (lines 17282–17287).

### 1.2 Earlier report check (v66, caption at top:8px, z 9999)
Measured on the v66 copy (`before-measure.json`):

| Viewport | Normal bark | Two-line boss intro |
|---|---|---|
| 1280×720 | covers `#qtracker` 202.4×31; clear of `#loc` (gap 276.6) | covers `#qtracker` 202.4×31; clear of `#loc` |
| 915×412 | covers `#qtracker` 202.4×31; clear of `#loc` (gap 94.1) | covers `#qtracker` 202.4×50 **and `#loc` 1.3×44** |
| 800×360 | covers `#qtracker`; clear of `#loc` (gap 36.6) | covers `#qtracker` and **`#loc` 30.1×44** |
| 740×360 | covers `#qtracker`; clear of `#loc` (gap 6.6) | covers `#qtracker` and **`#loc` 45.1×44** |
| 360×800 (behind gate) | covers `#loc`, `#stats`, `#qtracker`, `#map22` | same, plus `#bars` |

The producer's report holds: the caption covered the quest tracker at 1280×720, and the boss intro covered `#loc` at 740×360 and 915×412. Correction: at 915×412 and 740×360 the **normal one-line bark did not** cover `#loc`; only the two-line boss intro did. At 800×360 the boss intro also covered `#loc`.

### 1.3 Decision: top anchor, below the quest tracker (separate lanes)
Two candidates:
- **A. v67 bottom centre.** Clears the top HUD, but shares the bottom lane with `#cb24bark`, `#cb29panel`, `#qdlg`/`#cutBox` and `#qinteract`, and in portrait sits on the controls.
- **B. Top anchor under `#qtracker`.** Puts the enemy caption in the top-centre lane under the tracker. `#cb24bark` stays in its own bottom lane, and `#cb29panel` is bottom-left, so neither can meet the caption. No timing or queue is needed.

**Pick B.** It resolves the tester's risk by layout alone.

Measured for B on the v66 copy (`proto1-measure.json`, caption `top:76px + safe-area`):

| Viewport | Bark rect | Boss rect | Overlap with `#loc`, `#stats`, `#qtracker`, `#map22`, skills/attack |
|---|---|---|---|
| 1280×720 | [508.7,76 → 771.3,104.2] | [420,76 → 860,122.4] | none |
| 915×412 | [328.6,76 → 586.4,103.8] | [237.5,76 → 677.5,121.7] | none |
| 800×360 | [285.7,76 → 514.3,101.6] | [200,76 → 600,117.2] | none |
| 740×360 | [263.4,76 → 476.6,100.4] | [185,76 → 555,114.8] | none |
| 360×800 | [90,176 → 270,214.6] (portrait rule) | same | none of those; 1 px touch with `#sandboxHud` at top 176, fixed by moving the portrait top to 184 |

Known cost of B: `#toast` (line 23, `top:calc(58px + safe-area)`, z 7) overlaps the caption when both show: 372.4×12 at 1280/915/800 and 370×28 at 740 (proto1 coexist). `#toast` already overlaps `#qtracker` today (202.4×11). This is a pre-existing lane clash; see §1.5.

Proto3 (v67 copy, same caption rule) screenshots at 1280×720 and 915×412 show the boss caption under the tracker, clear of the quest text, `#loc`, `#stats` and the minimap (`proto3-1280x720-03-boss.png`, `proto3-915x412-03-boss.png`). Proto3 rects: **not yet measured**. At 740×360 the boss caption is one line under the tracker and clear of `#loc` (`proto3-740x360-03-boss.png`). 640×360 and portrait for B: **not yet measured**.

### 1.4 CSS (overrides the inline cssText with `!important`; or replace the inline string at line 29777)
```css
#cb66-caption{
  top:calc(76px + env(safe-area-inset-top,0px)) !important;
  bottom:auto !important;
  z-index:8 !important;                 /* below #qdlg 9, #bp 21, #cb29panel 29, #cb30card 34, #cb62-district-chip 41 */
  box-sizing:border-box !important;
  width:max-content !important;
  max-width:min(440px, calc(100vw - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px) - 300px)) !important;
  font:600 clamp(11px, 1.5vw, 14px)/1.3 system-ui, sans-serif !important;
  padding:5px 12px !important;
  display:-webkit-box !important;
  -webkit-box-orient:vertical;
  -webkit-line-clamp:2;                 /* boss intro: max 2 lines */
  overflow:hidden;
}
html.cb-short-captions-off #cb66-caption{display:none !important;}   /* Captions setting, class toggled at line 25039; existing rule line 25068 */
@media (orientation:portrait){
  #cb66-caption{top:calc(184px + env(safe-area-inset-top,0px)) !important; max-width:calc(100vw - 24px) !important;}
}
```
The caption is `pointer-events:none` already. Keep the 3400 ms hold and text as they are (timing belongs to CB Audio).

### 1.5 Interface needed from the queue/trigger owner (CB Developer Quests) — note only
- The caption element is created lazily, so CSS must target `#cb66-caption` (not rely on an inline style without `!important`).
- If a shared queue is added later, it must not change this element's position or z-index.
- Toast vs caption overlap (§1.3) is left for that owner or a later layout pass: either move `#toast` below the caption band or accept it. Not specced here.

### 1.6 Acceptance tests (caption)
For each of 1280×720, 915×412, 800×360, 740×360, 640×360, and 390×844 / 360×800 behind the gate:
1. Trigger a normal bark and the boss intro `queue_warden`. `#cb66-caption` has zero intersection with `#loc`, `#stats`, `#qtracker`, `#map22`, `#btnAtk`, `#btnSk1`, `#btnSk2`, `#btnSk3`, `#btnPot`, `#joy`.
2. Show `#cb24bark` (heckle warning "Problematic!" text) with the caption: zero intersection.
3. Enter Hastings 3D so `#cb29panel` shows, with the caption: zero intersection.
4. Boss intro is at most 2 lines; font-size ≥ 11px.
5. With Captions OFF (`html.cb-short-captions-off`), `#cb66-caption` is not displayed.
6. Caption computed z-index is 8.

---

## 2. Minimap footprint — to agree with CB Graphics MiniMap

Buttons on the right edge are placed **relative to the minimap rect**. v67 footprint: `#map22` is 132×104 at `right:10px; top:54px` (line 5945), and 104×82 at `top:calc(50px + safe-area)` under `@media(max-height:420px)` (line 5946, added in v67).

Measured v67 `#map22` rects (gameplay):

| Viewport | `#map22` rect [l,t → r,b] | Size |
|---|---|---|
| 1280×720 | [1138,54 → 1270,158] | 132×104 |
| 915×412 | [801,50 → 905,132] | 104×82 |
| 800×360 | [686,50 → 790,132] | 104×82 |
| 740×360 | [626,50 → 730,132] | 104×82 |
| 640×360 | [526,50 → 630,132] | 104×82 |
| 390×844 | [248,54 → 380,158] | 132×104 |
| 360×800 | [218,54 → 350,158] | 132×104 |

If MiniMap changes size or position, only the four variables change:
```css
:root{
  --cb-map-top:54px;  --cb-map-right:10px; --cb-map-w:132px; --cb-map-h:104px;
  --cb-map-bottom: calc(var(--cb-map-top) + var(--cb-map-h) + env(safe-area-inset-top,0px));
}
@media (max-height:420px){
  :root{ --cb-map-top:50px; --cb-map-w:104px; --cb-map-h:82px; }
}
```

---

## 3. Right edge

### 3.1 v67 problems (measured / reported)
- `#map22` covers Fullscreen `#btnFs` and Low FX `#btnFx` at all 4 tester viewports (Fullscreen 3,139.8 px², Low FX 2,078.4 px²; hit test returns the minimap). Day/night `button.smallbtn` starts at the map's bottom edge (740: map bottom 132, Day/night [618.9,136 → 730,164]).
- `#map22` overlaps `#cbPacksBtn` at 800×360 and 740×360 (72.9×18, v66 measurement).
- `#cbShortHistBtn` (History+, lines 24810–24815) sits on `#cb31Btn` (Town Hall, lines 20904–20908): 88×42 overlap. History+ covers the centre of skill 3 (Phone QA, every landscape viewport).
- `#cb29CodexBtn` (1066, line 16252) overlaps attack 56×24 and skill 3 44×8.
- History+ is missing from the v46 hide-while-phone-open rule (line 21676) and covers Pause → Resume: hit test at the Resume centre returned `cbShortHistBtn` at 640×360, 740×360 and 800×360; it returned `bpResume` at 915×412 and 1280×720 (`v67b-measure.json`). Hit test at the skill 3 centre returns `cbShortHistBtn` at all five landscape viewports; at the joystick centre it returns `cb29-launch` at 640, 740 and 800; at Fullscreen and Low FX it returns `map22` at all five.
- `#buildBtn` (line 4713) is covered by Packs/History; at 640×360 and 667×375 BUILD covers the Potion centre (Phone QA).

### 3.2 proto3 result (honest)
proto3 put Fullscreen, Low FX and Day/night in a row under the minimap, and Packs, Town Hall, History+ and 1066 in a 2×2 on the right edge. At 1280×720 this looked clean. **At 915×412, 740×360 and 640×360 it failed:** the lower row (1066 and History+) sits on skill 2/skill 3 and attack (`proto3-915x412-01-gameplay.png`, `proto3-740x360-03-boss.png`, `proto3-640x360-01-gameplay.png`). Cause: the 2×2 kept `right:10px`, inside the skill column. proto3 also hid `#buildBtn`, which removes the overlap but removes a control; the dock already has BUILD, but this needs a decision. **Do not graft proto3 §B as is.**

### 3.3 Spec (revised, not yet prototyped)
```css
/* History+ steps aside while the phone is open (extends line 21676) */
body:has(#bp.open) #cbShortHistBtn{display:none !important;}

/* Settings row directly under the minimap, right-aligned, each ≥44px tall */
#btnFs,#btnFx,button.smallbtn{
  top:calc(var(--cb-map-bottom) + 6px) !important;
  min-height:44px !important; min-width:44px !important;
}
#btnFs{right:calc(var(--cb-map-right) + env(safe-area-inset-right,0px)) !important;}
#btnFx{right:calc(var(--cb-map-right) + 90px + env(safe-area-inset-right,0px)) !important;}
button.smallbtn:not(#btnFs):not(#btnFx){right:calc(var(--cb-map-right) + 176px + env(safe-area-inset-right,0px)) !important;}

/* Launch buttons: 2×2 whose RIGHT edge is left of skill 2 (#btnSk2 left edge ≈ vw − 154) */
#cbPacksBtn,#cb31Btn,#cbShortHistBtn,#cb29CodexBtn{
  bottom:auto !important; min-width:44px !important; min-height:44px !important;
  right:auto !important;
}
#cbPacksBtn     {left:calc(100vw - 160px - 92px - env(safe-area-inset-right,0px)) !important;  top:calc(var(--cb-map-bottom) + 54px) !important;}
#cb31Btn        {left:calc(100vw - 160px - 190px - env(safe-area-inset-right,0px)) !important; top:calc(var(--cb-map-bottom) + 54px) !important;}
#cbShortHistBtn {left:calc(100vw - 160px - 92px - env(safe-area-inset-right,0px)) !important;  top:calc(var(--cb-map-bottom) + 102px) !important;}
#cb29CodexBtn   {left:calc(100vw - 160px - 190px - env(safe-area-inset-right,0px)) !important; top:calc(var(--cb-map-bottom) + 102px) !important;}
```
The 90/92/176/190 px offsets assume the current button widths (Fullscreen ≈83, Low FX ≈80, Day/night ≈111, launch buttons ≈64–96). Use `display:flex` wrappers only if widths change. The settings row at 640×360 may reach the caption band horizontally but not vertically if the caption ends near y 122 and the row starts at 138: **not yet measured**. The 2×2 at 640×360 may reach `#dock22` or Potion: **not yet measured**. If it cannot fit at 640×360, the fallback is the coverage proposal in §8 (fold these buttons into phone tiles), which needs Neil.

### 3.4 Acceptance tests (right edge)
At 1280×720, 915×412, 800×360, 740×360, 640×360:
1. `#map22` has zero intersection with `#btnFs`, `#btnFx`, Day/night and `#cbPacksBtn`.
2. `#cb31Btn` and `#cbShortHistBtn` have zero intersection; both are visible and hit-test to themselves.
3. `#cb29CodexBtn`, `#cbShortHistBtn`, `#cb31Btn`, `#cbPacksBtn` have zero intersection with `#btnAtk`, `#btnSk1`, `#btnSk2`, `#btnSk3`, `#btnPot`, `#dock22`.
4. Hit test at the centre of `#joy`, `#btnAtk`, `#btnSk1–3`, `#btnPot` returns that control.
5. Phone open → Pause: hit test at the centre of `#bpResume` returns `bpResume`; clicking it closes the phone.
6. Every one of these buttons is ≥44×44.

---

## 4. Left column

### 4.1 v67 problems
- `#bars` [10,58 → 152,167] overlaps `#sandboxHud` [10,152 → 211.9,177] by 142×15 at 800/740 (168×15 at 915/1280). `#sandboxHud` is at line 4717.
- `#cb28-launch` (Old Town, line 15905) and `#cb29-launch` (Old Town 3D, lines 17275–17276) sit on the joystick. Phone QA: Old Town 3D receives the touch at the joystick centre at 640×360, 667×375, 740×360 and 844×390.
- `#cbOsmCredit` (line 21443) duplicates the OSM credit in `#loc small` (line 64) and overlaps the joystick's bottom edge (108×13).
- Text below 11px: `#loc small` 9.5, `#stats`/`#bars` 10.5, `#qtracker small` 10.5, skill/dock labels 8, `#btnPot` 10 (Phone QA issue 7: 23–26 visible text elements under 12px).

### 4.2 proto3 result
At 1280×720 and 915×412 the screenshots show: Old Town and Old Town 3D moved to the right of the joystick and above the dock; `#sandboxHud` moved to the right of the bars; the duplicate credit gone; the `#loc` credit still visible. proto3 rects: **not yet measured**. Earlier proto2 raised `#loc small` to 11px and `#loc` grew taller and overlapped `#bars` at 740×360, so proto3 widened `#loc` to `max-width:min(46vw,300px)`. Whether `#loc` still clears `#bars` at 740 and 640: **not yet measured**.

**Regression seen at 640×360:** in `proto3-640x360-01-gameplay.png` the moved `#sandboxHud` runs into the Day/night button of the new settings row (the Day/night label is hidden behind the scrap counter), and the `#loc` OSM credit line is partly covered by `#bars`. So proto3 §C is not safe at 640×360. Fix direction: keep `#sandboxHud` right of `#bars` but end it before the settings row, or stack it under `#bars`; **not yet prototyped or measured**. At 740×360 (`proto3-740x360-03-boss.png`) the sandbox counter sits clear between `#bars` and Day/night.

### 4.3 CSS
```css
#loc{max-width:min(46vw,300px) !important;}
#sandboxHud{left:calc(196px + env(safe-area-inset-left,0px)) !important; top:calc(146px + env(safe-area-inset-top,0px)) !important;}
#cb28-launch,#cb29-launch{top:auto !important; bottom:calc(58px + env(safe-area-inset-bottom,0px)) !important; min-height:44px !important;}
#cb28-launch{left:calc(132px + env(safe-area-inset-left,0px)) !important;}
#cb29-launch{left:calc(246px + env(safe-area-inset-left,0px)) !important;}
#cbOsmCredit{display:none !important;}   /* keep the credit in #loc small and the menu/settings credits */

/* 11px floor */
#loc small,#stats,#bars,#qtracker small,#qmarker small,#btnPot{font-size:11px !important;}
.btn.cb24-btn span,#dock22 button.cb24-btn{font-size:11px !important;}
.btn.cb24-btn span,#dock22 button.cb24-btn span{white-space:normal !important; overflow:visible !important; text-overflow:clip !important; line-height:1.05 !important;}
#bpStatus,#bpArea,.bpApp span,#bpNote{font-size:11px !important;}
```
Skill labels at 11px wrap to two lines inside the round buttons (seen in proto3 at 915: "READ HIM", "THREE-PIECE"). Check they stay inside the circle.

### 4.4 Acceptance tests (left column)
At the five landscape viewports:
1. `#bars` ∩ `#sandboxHud` = 0; `#sandboxHud` ∩ caption = 0; `#sandboxHud` ∩ `.cb29-label`/`#qtracker` = 0.
2. `#cb28-launch` and `#cb29-launch` ∩ `#joy` = 0, and ∩ `#dock22` = 0, ∩ `#cb26pill` = 0.
3. Joystick centre hit test returns `joy` (or `nub`).
4. Exactly one visible OSM credit on the gameplay HUD (`#loc small`); `#cbOsmCredit` not displayed.
5. No visible HUD text under 11px (walk visible text nodes).
6. `#loc` ∩ `#bars` = 0 and `#loc` ∩ `#qtracker` = 0.

---

## 5. Touch targets under 44px

Phone QA: every viewport has the same five undersized gameplay controls. Sizes from Phone QA and the v66 audit.

| Selector | Where | Current size | Spec'd size | Owner |
|---|---|---|---|---|
| `#btnFs` | Fullscreen, line 81 | 82.6×38 | min-height 44 | HUD |
| `#btnFx` | Low FX, line 82 | 79.9×26 | min-height 44 | HUD |
| `button.smallbtn` (Day/night, line 4685) | top right | 111.1×28 | min-height 44 | HUD |
| `#buildBtn` | line 4713 | 75.6×36 | min-height 44 (or remove if the dock BUILD replaces it — decision) | HUD |
| `#cb26pill` | area pill, line 8893 | 244.3×30 | min-height 44 | HUD |
| `#bpResume` | Pause, line 6181 | 112.3×38 | min-height 44 | HUD |
| `#bpBack` | phone, line 6075 | 30×30 | 44×44 | HUD |
| `#bpClose` | phone, line 6077 | 30×30 | 44×44 | HUD |
| `#bpHomeBar` | phone, line 6076 | 52.2×4.5 | 44 tall hit area (keep the 4.5px bar look with padding) | HUD |
| `.bpApp .ic` | phone app icons, line 6064 area | 41×41 | 44×44 | HUD |
| `#cb28panel button` | shop trade card, line 15234 | min-height 38 | min-height 44 | **owner: Loading** |
| `#cb30card button` | threshold talk card, line 19941 | min-height 40 | min-height 44 | **owner: Loading** |
| `#cb26shop button` | legacy shop, line 8918 (hidden by v30) | min-height 42 | min-height 44 if kept | **owner: Loading** |
| menu links (Three.js, MIT, OpenStreetMap) | title | 11px tall | n/a for gameplay | Loading |

```css
#cb26pill{min-height:44px !important;}
#bpResume{min-height:44px !important;}
#bpBack,#bpClose{width:44px !important; height:44px !important;}
#bpHomeBar{height:44px !important; padding:20px 0 !important; background-clip:content-box !important; box-sizing:border-box !important;}
.bpApp .ic{width:44px !important; height:44px !important;}
```
Enlarging `#bpBack`/`#bpClose` may crowd the phone's bottom bar: **not yet measured**.

Acceptance: at each viewport, no visible gameplay, pause or phone button has width or height under 44 CSS px (shop/talk rows checked by Loading).

---

## 6. Portrait gate

Owner note: the 15:30 graphics board (`/workspace/cb-graphics/LANES_GRAPHICS.md`) lists "portrait-gate leak" under CB Graphics Loading, while the earlier HUD brief kept the portrait gate with HUD. This section is written so either owner can apply it; the lead should confirm.

v67: `#rotate` is z-index 20 (line 57), shown by `@media(orientation:portrait)` (line 59).
- Phone QA: on all seven portrait devices, 7 elements paint above the gate: `#cb31Btn`, `#cbPacksBtn`, `#cbOsmCredit`, `#cb28-launch`, `#cb29CodexBtn`, `#cb29-launch`, `#cbShortHistBtn` (3.3–11.1% of the screen). Tapping the leaked Packs button opened `cbPacksPanel` every time.
- CB Tester: in portrait the v67 caption overlaps the joystick, attack and two skill buttons behind the gate (my measurement at 390×844: joystick 79×38, attack 55×14, skill 2 58×44, skill 3 43×24). The caption itself is behind the gate in v67 (z 8 < 20).
- CB Narrative Dialogue: legacy quest dialogue `#qdlg` (z 9, line 4578) renders behind the rotate prompt. That is already hidden by the opaque gate; the fix below keeps it that way.
- `#cb-dialogue` (Talk Screen) is z-index 9999 (line 26950), above the gate, so it would show over it if opened in portrait.

Fix: put the gate above every floating button, panel, caption and dialogue.
```css
@media (orientation:portrait){
  #rotate{z-index:10050 !important;}   /* above 9999 (#cb-dialogue, Packs panel) and 9998 (floating buttons) */
}
```
`#cbOsmCredit` is hidden by §4 anyway. Loading screen (z 10060 in the concept) would sit above the gate only while loading; Loading owns that.

Acceptance, at 390×844, 360×800 and 360×640, on the title and in gameplay:
1. Sample `elementFromPoint` on a 12 px grid: every point returns `#rotate` or its children.
2. No fixed element with z-index above `#rotate` is visible.
3. Tap the Packs position: `#cbPacksPanel` does not open.
4. Force `#qdlg`, `#cb-dialogue` and `#cb66-caption` visible: none paints above the gate.

My portrait grid sample on v67 (390×844) found leaks from `cb28-launch`, `cb29-launch`, `cb31Btn`, `cbPacksBtn`, `cbShortHistBtn`, `cb29CodexBtn`. Proto3 includes the z-index rule, but The proto3 portrait screenshot `proto3-390x844-06-portrait-qdlg.png` shows the gate with no floating buttons, caption or dialogue visible. Grid sampling of proto3: **not yet measured**.

---

## 7. Menu, create screen and cutscene layering

CB Graphics Characters (`CHARACTER_AUDIT_v67.md` lines 45–48, `shots/menu-measure.json`, `shots/talk-measure.json`):
- 740×360 menu: Street Medic card [552,79 → 722,196] is hit by `#map22` [626,50 → 730,132] and `#cbShortHistBtn`.
- 640×360 menu: Scrapper card [413,30 → 583,147] is hit by `#cbPacksBtn` [557.1,140 → 630,184].
- 915×412 menu: Packs [832.1,192 → 905,236] sits on the Street Medic card [639.5,168.5 → 809.5,285.5]; the hero SVG also covers it (Characters' figure lane).
- Cutscene: `#cutBox` is [251.6,103.4 → 710.4,303.5] at 740, [217.6,103.4 → 614.4,303.5] at 640, [311.1,126.5 → 878.4,347.4] at 915. Packs and History+ overlap the right end of the choice buttons at every size. `#cut23` is z 15 (line 6293).

Spec item: hide the floating buttons and the minimap whenever the menu, create screen, talk or cutscene is up. Extend the v46 rule (line 21676) with state selectors, no JS needed if the state is visible in the DOM:
```css
body:has(#menu:not([style*="none"])) :is(#map22,#cbPacksBtn,#cb31Btn,#cbShortHistBtn,#cb29CodexBtn,#cb28-launch,#cb29-launch,#dock22,#buildBtn),
body:has(#cut23.on) :is(#map22,#cbPacksBtn,#cb31Btn,#cbShortHistBtn,#cb29CodexBtn,#cb28-launch,#cb29-launch,#buildBtn),
body:has(#cb-dialogue) :is(#map22,#cbPacksBtn,#cb31Btn,#cbShortHistBtn,#cb29CodexBtn,#cb28-launch,#cb29-launch,#buildBtn)
{visibility:hidden !important; pointer-events:none !important;}
```
The menu is hidden by inline `display:none` at start (line 4512). `#cut23` is shown by the class `on` (line 6294). The `#menu` inline-style check is fragile (the menu is shown by default CSS, line 45, and hidden by script); CB Developer should instead toggle a body class (`cb-ui-modal`) when the menu, cutscene or Talk Screen opens and closes. The proto3 menu screenshots at 1280×720 and 640×360 (`proto3-1280x720-00-menu.png`, `proto3-640x360-00-menu.png`) show the menu with the HUD, minimap, dock and floating buttons hidden, and all four class cards unobstructed.

Acceptance: at 740×360, 640×360 and 915×412, on the menu, each class card's five hit points return the card; in the Dot cutscene, each choice button's centre returns that button; `#map22`, Packs, History+, Town Hall and 1066 are not visible. After closing, all of them are visible again in gameplay.

---

## 8. HUD coverage reduction (estimate, Phone QA method)

Phone QA primary union coverage, landscape: Galaxy A small 640×360 **50.2%**, iPhone SE 667×375 47.7%, Galaxy S8 740×360 **44.0%** (v66 45.1%), iPhone 14 844×390 36.8%, Pixel 7 915×412 32.7%, iPhone 15 Pro Max 932×430 32.4%, iPad Mini 17.2%. Target ≤15%.

Estimate only, from their method (union of HUD rects / viewport area), not re-measured:
- Removing the duplicate `#cbOsmCredit` (≈225×21) saves about 1.5–2 points at 640×360.
- Folding Packs, History+, Town Hall, 1066, Old Town and Old Town 3D into Beacon Phone tiles removes about 6 buttons (≈75–130 × 44 each). Rough saving 6–9 points at 640×360.
- Hiding the gameplay HUD on the title screen does not change gameplay coverage.
- Even with all of that, 640×360 would be around 40%, still far above 15%. Reaching 15% needs Neil to accept a lighter HUD (for example auto-hiding the dock and secondary counters). Proposal only.

---

## 9. Pause
Pause is the Pause app inside the Beacon Phone (`#bpResume`, line 6181). Fixes: History+ hidden while the phone is open (§3.3), Resume/Back/Close/Home targets to 44px (§5). Pause layout otherwise unchanged.

---

## 10. Style tokens (proposal, not required for v68 layout)
Keep the British street-sign base; add enamel-plate and printed-ticket styling. Pure CSS, no images, 0 draw calls. Muted ink colours; amber only for the key action (amber is sacred: liberation and beacon). Text ≥11px, targets ≥44px.

| Token | Hex | Use |
|---|---|---|
| `--cb-enamel` | `#232c36` | plate fill (slate) |
| `--cb-enamel-edge` | `#8d99a6` | 1px plate border, blue-grey |
| `--cb-ink` | `#0d1216` | panel base |
| `--cb-paper` | `#e8e0cc` | text |
| `--cb-ticket` | `#d9d2bf` | printed-ticket surface for chips/captions (dark text `#1d232a`) |
| `--cb-amber` | `#f0a832` | key action only |

```css
.hud, #qtracker{background:linear-gradient(180deg,#2b3540,#232c36); border:1px solid #8d99a6;
  box-shadow:inset 0 1px 0 rgba(232,224,204,.18), 0 2px 6px rgba(0,0,0,.45);}
#cb66-caption{background:#d9d2bf; color:#1d232a; border:1px dashed #6b7480;}
```
Contrast of `#e8e0cc` on `#232c36` and `#1d232a` on `#d9d2bf`: not yet measured. Skin is a proposal for Neil.

---

## 11. QA findings → fix

| # | Finding | Source | Spec item |
|---|---|---|---|
| 1 | Bottom-centre caption overlapped by `#cb24bark` (incl. heckle warning) at all 4 viewports | CB Tester | §1.3 top anchor, separate lane |
| 2 | `#cb29panel` covers the caption | CB Tester, handoff | §1.3 top anchor |
| 3 | Portrait: caption overlaps joystick, attack, 2 skills behind gate | CB Tester | §6 gate z 10050; §1.4 portrait top 184 |
| 4 | Minimap covers Fullscreen and Low FX | CB Tester, handoff, Phone QA | §3.3 settings row under minimap |
| 5 | Legacy quest dialogue renders behind rotate prompt | CB Narrative Dialogue | §6 gate above all (already behind; stays hidden) |
| 6 | HUD coverage 32–50% vs 15% | Phone QA | §8 estimate + proposal |
| 7 | Targets under 44px: Fullscreen, Low FX, Day/night, Build, area pill, Pause Back/Close/Resume | Phone QA | §5 |
| 8 | Old Town 3D on joystick centre on small phones | Phone QA | §4.3 |
| 9 | History+ over skill 3 and Town Hall | Phone QA | §3.3 |
| 10 | Text as small as 8px | Phone QA | §4.3 |
| 11 | Missing safe-area offsets (`#dock22`, `#cbOsmCredit`, `#map22`, Talk Screen) | Phone QA | `#cbOsmCredit` removed (§4.3); `#dock22`/`#map22` offsets → MiniMap/Developer, not yet specced; Talk Screen → Loading |
| 12 | Title screen shows gameplay HUD, clipped on iPhone SE | Phone QA | §7 hides HUD on menu; clipping → Loading (front door) |
| 13 | Portrait gate leaks floating buttons; Packs opens behind it | Phone QA | §6 |
| 14 | Floating buttons/minimap cover class cards and cutscene choices | Characters | §7 |
| 15 | History+ covers Pause → Resume | v66 audit, Phone QA | §3.3 |
| 16 | Hastings world labels can cover caption (z 12 > 8) | handoff, Tester (not reproduced) | §1.3 moves caption to top; label overlap at top: not yet measured |

## 12. Implementer checklist
- [ ] Work on a new file from v67; do not edit v66 or v67.
- [ ] §1.4 caption CSS; keep text and 3400 ms hold.
- [ ] §2 minimap variables.
- [ ] §3.3 right edge (not proto3 §B).
- [ ] §4.3 left column and 11px floor.
- [ ] §5 targets.
- [ ] §6 portrait gate (confirm owner).
- [ ] §7 menu/cutscene layering.
- [ ] Do not touch the do-not-touch list at the top.
- [ ] Run the acceptance tests per viewport; report anything not verified. Headless is not the reference phone.
