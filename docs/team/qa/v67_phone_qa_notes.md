# Crusade Britain v67 — phone and viewport QA

| Device / viewport | HUD coverage | ≤15% | Targets <44×44 | Portrait gate |
|---|---:|---|---:|---|
| iPhone SE 667×375 L | 47.7% | FAIL | 5 | Hidden (correct) |
| iPhone SE 375×667 P | 46.7% underlying | FAIL | 0 visible; 5 behind gate | FAIL — shown, 5 controls leak |
| iPhone 14 844×390 L | 36.8% | FAIL | 5 | Hidden (correct) |
| iPhone 14 390×844 P | 36.0% underlying | FAIL | 0 visible; 5 behind gate | FAIL — shown, 5 controls leak |
| iPhone 15 Pro Max 932×430 L | 32.4% | FAIL | 5 | Hidden (correct) |
| iPhone 15 Pro Max 430×932 P | 30.2% underlying | FAIL | 0 visible; 5 behind gate | FAIL — shown, 5 controls leak |
| Pixel 7 915×412 L | 32.7% | FAIL | 5 | Hidden (correct) |
| Pixel 7 412×915 P | 31.7% underlying | FAIL | 0 visible; 5 behind gate | FAIL — shown, 5 controls leak |
| Galaxy S8 740×360 L | 44.0% | FAIL | 5 | Hidden (correct) |
| Galaxy S8 360×740 P | 43.2% underlying | FAIL | 0 visible; 5 behind gate | FAIL — shown, 5 controls leak |
| Galaxy A small 640×360 L | 50.2% | FAIL | 5 | Hidden (correct) |
| Galaxy A small 360×640 P | 50.0% underlying | FAIL | 0 visible; 5 behind gate | FAIL — shown, 5 controls leak |
| iPad Mini 1024×768 L | 17.2% | FAIL | 5 | Hidden (correct) |
| iPad Mini 768×1024 P | 17.2% underlying | FAIL | 0 visible; 5 behind gate | FAIL — shown, 5 controls leak |
| v66 reference 740×360 L | 45.1% | FAIL | 5 | — |

L = landscape, P = portrait. **Portrait HUD %** is the area of the underlying gameplay HUD; the portrait gate itself is excluded. The amount actually visible above the gate is listed under HUD coverage details. Every portrait gate fails because floating controls remain visible and usable above it.

## Summary verdict

**Not ready for phone release on these criteria.** HUD coverage exceeds the 15% target in all 14 viewports. On the six phones it is 32.4–50.2% in landscape and 30.2–50.0% for the underlying portrait HUD. v67 barely reduces coverage compared with v66 at 740×360 (45.1% → 44.0%). Floating buttons intercept movement and combat touches, and the portrait gate does not block every control. The game booted and started by touch in landscape on every device, with no console errors, page errors, or failed requests recorded. No build files were changed.

## Build and test environment

- Tested /workspace/cb-repo/game/Crusade_Britain_v67_HUDTidy.html using a copy in /workspace/cb-phone-qa/. SHA-256: 84b3f09dcf9e91b53389eb6bbfa037467d15a14541b35660e6e6aa8fdf81d119. The copy in /workspace/cb-qa-v67/ is identical.
- The repository has one commit, 0124f7c (30 Dec 2026, 12:58 GMT), containing v63–v66. v67 is untracked and is the newest numbered build in the repository's game folder; its file time is 30 Dec 2026, 14:54 GMT. Other folders contain scratch prototypes, which are not release builds. The game menu reports v67 · HUDTidy.
- Headless Chrome with SwiftShader, reusing Playwright from /workspace/cb-graphics/tools/node_modules. Playwright device profiles supplied touch, user agent, mobile mode, and DPR. Viewports were set to the requested full-screen dimensions because some Playwright profiles subtract browser toolbars.
- iPhone SE used iPhone SE (3rd gen); iPhone 13/14 used iPhone 14. There is no 360×640 Galaxy A profile, so that case used Galaxy S8 with a 360×640 viewport, DPR 2, and a Galaxy A13 user agent. The other devices used matching profiles.
- **All devices ran in Chromium**, including Apple profiles. This is emulation, not Safari/WebKit or a physical phone. Screenshots were saved at CSS-pixel scale.
- Each device booted in portrait, rotated to landscape to start and measure gameplay, then rotated back to portrait. Default minimap and quality settings were used.
- Following the revised scope, caption and overlay testing stopped at the captures already taken. Caption overlap belongs to CB Tester.

## HUD coverage method

Script: /workspace/cb-phone-qa/priority.cjs. Raw data: /workspace/cb-phone-qa/data/priority/.

1. Start normal Zone 1 gameplay with default settings. Wait at least 1.2 seconds, then up to about 6 more seconds for initial toast/bark messages to clear. No captions or panels were triggered.
2. Collect rendered, visible elements: controls, joystick, minimap and other UI canvases, images/SVGs, elements with a background, border or backdrop filter, and elements containing their own text.
3. Exclude the main game canvas #c, full-screen colour grading, vignette and grain effects, transparent wrapper containers, and the portrait gate. World-anchored labels and markers are excluded from the primary figure; adding them did not change the recorded percentages.
4. Clip rectangles to the viewport and clipping ancestors. Compute the **exact union** of rectangles by coordinate sweep, counting overlaps once, and divide by viewport area. Circular controls count as their bounding rectangles.
5. In portrait, the same calculation measures the underlying HUD layout so orientations can be compared. A separate hit-tested figure records only HUD elements painted above the gate. Counting the full-screen gate itself would make portrait coverage 100%, which would not describe gameplay HUD coverage.
6. Pass if the primary union is **≤15%**.

### 740×360 comparison with v66

- Same current method: **v66 45.1%**, **v67 44.0%**, a reduction of 1.1 percentage points, consistent with v67's smaller landscape minimap.
- The earlier v66 figure of 50.7% is recorded in /workspace/cb-graphics/v66-baseline/GRAPHICS_QA_V66.md and came from /workspace/cb-graphics/tools/hudcov.mjs. That script measured 2.5 seconds after starting, at DPR 1, and did not filter every element hidden by an invisible ancestor.

- Replication of that original script and timing at 740×360, DPR 1: **v66 50.7%**, **v67 49.7%**.

- The original timing included a 370×46 px starting toast; the primary measurement waited until that toast disappeared. Both builds still fail under either method.

## HUD coverage details

| Device / viewport | DPR | Primary union | Without transient messages | Including world labels | Original v66 baseline algorithm | Sum of outer boxes (double-counts overlaps) | Portrait: HUD visible above gate |
|---|---:|---:|---:|---:|---:|---:|---:|
| iPhone SE 667×375 | 2 | 47.7% | 47.7% | 47.7% | 47.9% | 74.0% | — |
| iPhone SE 375×667 | 2 | 46.7% | 46.7% | 46.7% | 52.8% | 78.5% | 10.2% |
| iPhone 14 844×390 | 3 | 36.8% | 36.8% | 36.8% | 36.9% | 54.3% | — |
| iPhone 14 390×844 | 3 | 36.0% | 36.0% | 36.0% | 41.7% | 60.1% | 7.8% |
| iPhone 15 Pro Max 932×430 | 3 | 32.4% | 32.4% | 32.4% | 32.5% | 47.4% | — |
| iPhone 15 Pro Max 430×932 | 3 | 30.2% | 30.2% | 30.2% | 35.2% | 48.1% | 6.4% |
| Pixel 7 915×412 | 2.625 | 32.7% | 32.7% | 32.7% | 32.9% | 49.0% | — |
| Pixel 7 412×915 | 2.625 | 31.7% | 31.7% | 31.7% | 36.7% | 50.9% | 6.8% |
| Galaxy S8 740×360 | 3 | 44.0% | 44.0% | 44.0% | 44.2% | 67.1% | — |
| Galaxy S8 360×740 | 3 | 43.2% | 43.2% | 43.2% | 49.8% | 74.4% | 9.6% |
| Galaxy A small 640×360 | 2 | 50.2% | 50.2% | 50.2% | 50.4% | 79.9% | — |
| Galaxy A small 360×640 | 2 | 50.0% | 50.0% | 50.0% | 56.0% | 86.0% | 11.1% |
| iPad Mini 1024×768 | 2 | 17.2% | 17.2% | 17.2% | 17.3% | 24.1% | — |
| iPad Mini 768×1024 | 2 | 17.2% | 17.2% | 17.2% | 19.3% | 24.1% | 3.3% |

The original algorithm gives higher portrait values; it uses weaker checks for hidden ancestors and clipping. Pass/fail uses the primary method.

## Device × issue

| Device | Landscape issues and shared issues | Portrait |
|---|---|
| iPhone SE | Joystick centre covered by Old Town 3D; BUILD covers Potion centre; History+ covers skill 3; minimap covers settings; 5 small gameplay targets; HUD >15%; cluttered title | Gate leaks 5 controls; Packs opens in portrait |
| iPhone 14 | Joystick centre covered by Old Town 3D; History+ covers skill 3; minimap covers settings; 5 small gameplay targets; HUD >15%; cluttered title | Gate leaks 5 controls; Packs opens in portrait |
| iPhone 15 Pro Max | Joystick centre unobstructed; History+ covers skill 3; minimap covers settings; 5 small gameplay targets; HUD >15%; cluttered title | Gate leaks 5 controls; Packs opens in portrait |
| Pixel 7 | Joystick centre unobstructed; History+ covers skill 3; minimap covers settings; 5 small gameplay targets; HUD >15%; cluttered title | Gate leaks 5 controls; Packs opens in portrait |
| Galaxy S8 | Joystick centre covered by Old Town 3D; History+ covers skill 3; minimap covers settings; 5 small gameplay targets; HUD >15%; cluttered title | Gate leaks 5 controls; Packs opens in portrait |
| Galaxy A small | Joystick centre covered by Old Town 3D; BUILD covers Potion centre; History+ covers skill 3; minimap covers settings; 5 small gameplay targets; HUD >15%; cluttered title | Gate leaks 5 controls; Packs opens in portrait |
| iPad Mini | Joystick centre unobstructed; History+ covers skill 3; minimap covers settings; 5 small gameplay targets; HUD >15%; cluttered title | Gate leaks 5 controls; Packs opens in portrait |

## Issues

No blockers were found: every landscape device could start the game. Suggestions have not been applied.

### 1. [Major] HUD covers far more than 15% of the screen

**Suggested owner:** CB Graphics HUD / CB Developer

**Repro:** Open v67 in landscape on any tested phone and tap TAKE UP THE FIRE.

All viewports fail; the smallest 640×360 phone is worst at 50.2%. v67's changes are too small to meet the target. Consider moving secondary counters and launch buttons into the Beacon Phone.

**Screenshots:** [galaxy-a-small-landscape-priority-game.png](/workspace/cb-phone-qa/shots/galaxy-a-small-landscape-priority-game.png), [galaxy-s8-landscape-priority-game.png](/workspace/cb-phone-qa/shots/galaxy-s8-landscape-priority-game.png), [v66-740x360-priority-game.png](/workspace/cb-phone-qa/shots/v66-740x360-priority-game.png)

### 2. [Major] District buttons overlap the movement joystick

**Suggested owner:** CB Graphics HUD

**Repro:** Start in landscape at 640×360, 667×375, 740×360, or 844×390. Try to use the upper part of the joystick.

#cb29-launch (Old Town 3D) receives touches at the centre of #joy on those four landscape viewports. #cb28-launch (Old Town) is also close to the joystick. The map credit overlaps the joystick's bottom edge on several phones.

**Screenshots:** [galaxy-a-small-landscape-priority-game.png](/workspace/cb-phone-qa/shots/galaxy-a-small-landscape-priority-game.png), [galaxy-s8-landscape-priority-game.png](/workspace/cb-phone-qa/shots/galaxy-s8-landscape-priority-game.png)

### 3. [Major] Floating buttons cover combat and settings controls

**Suggested owner:** CB Graphics HUD

**Repro:** Start in landscape on any device and inspect the right edge. Then open PHONE → Pause.

In every landscape viewport, History+ covers the centre of skill 3 and of Town Hall, and the minimap covers Fullscreen and Low FX. At 640×360 and 667×375, BUILD covers the centre of Potion. On previously captured iPhone SE and iPhone 14 screens, History+ overlaps Pause → Resume. Consider moving secondary buttons into the Beacon Phone.

**Screenshots:** [galaxy-s8-landscape-priority-game.png](/workspace/cb-phone-qa/shots/galaxy-s8-landscape-priority-game.png), [iphone-14-landscape-pause.png](/workspace/cb-phone-qa/shots/iphone-14-landscape-pause.png)

### 4. [Major] Portrait gate leaks floating controls

**Suggested owner:** CB Graphics HUD / CB Developer

**Repro:** Open v67 in portrait, or start in landscape and rotate to portrait. Tap Packs while the rotate message is showing.

The opaque “Landscape only, Crusader.” gate appears on all seven devices, both on the title screen and during gameplay. It hides the 3D scene and core HUD, prevents starting through the covered Start button, and receives taps aimed at the covered attack button, joystick, phone button, and minimap. However, #rotate has z-index 20, while several floating controls and the map credit are stacked higher. Five controls remained reachable on every portrait device, and tapping Packs opened its panel in portrait every time. On iPhone SE and the small Galaxy A, Old Town 3D covers part of the rotate instruction. Keyboard input and whether the simulation pauses in portrait were not tested.

**Screenshots:** [galaxy-a-small-portrait-priority-game.png](/workspace/cb-phone-qa/shots/galaxy-a-small-portrait-priority-game.png), [iphone-se-portrait-priority-game.png](/workspace/cb-phone-qa/shots/iphone-se-portrait-priority-game.png), [iphone-14-portrait-leaked-packs.png](/workspace/cb-phone-qa/shots/iphone-14-portrait-leaked-packs.png)

### 5. [Major] Touch targets smaller than 44×44 CSS px

**Suggested owner:** CB Graphics HUD

**Repro:** Start gameplay in landscape and inspect the top-right controls, extra Build button, and area information pill.

Every viewport has the same five undersized gameplay controls; the complete per-viewport list is below. Earlier landscape captures on iPhone SE and iPhone 14 also found undersized Pause controls: #bpResume 112.3×38, #bpBack 30×30, #bpClose 30×30, and #bpHomeBar 52.2×4.5.

**Screenshots:** [iphone-14-landscape-pause.png](/workspace/cb-phone-qa/shots/iphone-14-landscape-pause.png), [galaxy-s8-landscape-priority-game.png](/workspace/cb-phone-qa/shots/galaxy-s8-landscape-priority-game.png)

### 6. [Major] Title screen is cluttered and clipped on small phones

**Suggested owner:** CB Graphics HUD

**Repro:** Open v67 in landscape and look at the title before starting.

Gameplay HUD and floating buttons remain visible over or through the title. On iPhone SE landscape, the top of the title is cut off and the right-hand class card is partly obscured by the minimap and Packs. The phone dock covers part of the credits.

**Screenshots:** [iphone-se-landscape-priority-title.png](/workspace/cb-phone-qa/shots/iphone-se-landscape-priority-title.png), [iphone-14-landscape-title.png](/workspace/cb-phone-qa/shots/iphone-14-landscape-title.png), [ipad-mini-landscape-priority-title.png](/workspace/cb-phone-qa/shots/ipad-mini-landscape-priority-title.png)

### 7. [Minor] HUD text below 12 CSS px

**Suggested owner:** CB Graphics HUD

**Repro:** Start gameplay on iPhone SE or iPhone 14 in landscape.

Previously captured gameplay has 23 (SE) and 26 (iPhone 14) visible text elements below 12 px. Dock and skill labels are 8 px, location details 9.5 px, and health/stats about 10.5 px. The THREE-PIECE label also exceeds its own label box.

**Screenshots:** [iphone-se-landscape-game.png](/workspace/cb-phone-qa/shots/iphone-se-landscape-game.png)

### 8. [Minor] Safe-area handling is incomplete for some HUD elements

**Suggested owner:** CB Graphics HUD / CB Developer

**Repro:** Open v67 in fullscreen or standalone mode on a notched phone and rotate to landscape.

The viewport meta tag correctly includes viewport-fit=cover, and the core joystick, combat buttons, and several panels use env(safe-area-inset-*). Other rules do not fully do so: #dock22 is bottom:6px, #cbOsmCredit is left:8px; bottom:8px, #map22 is right:10px, and the Talk Screen uses fixed padding without safe-area insets. Its header and Skip button sit 14 px and 10 px from the top. This is a CSS inspection finding; physical notches and nonzero safe-area insets were not tested.

**Screenshots:** [iphone-15-pro-max-landscape-priority-game.png](/workspace/cb-phone-qa/shots/iphone-15-pro-max-landscape-priority-game.png), [iphone-14-landscape-talk.png](/workspace/cb-phone-qa/shots/iphone-14-landscape-talk.png)

### 9. [Minor] 3D canvas renders below device pixel density

**Suggested owner:** CB Developer Performance / Graphics

**Repro:** Start gameplay and compare the main canvas backing size with its CSS size.

In all 14 viewports the main canvas had about 0.85 backing pixels per CSS pixel, despite DPRs of 2–3. iPhone 15 Pro Max landscape rendered 792×365 pixels for 932×430 CSS px. Rotation resized the canvas correctly and preserved its aspect ratio. Automatic rendering is capped at 1.25, and Low FX uses 0.7. Lower resolution helps performance but softens the 3D scene; HTML HUD text is unaffected.

**Screenshots:** [iphone-15-pro-max-landscape-priority-game.png](/workspace/cb-phone-qa/shots/iphone-15-pro-max-landscape-priority-game.png)

## Performance

Pixel 7 landscape, 915×412 CSS px, DPR 2.625, touch enabled. A fresh browser was used for each run, and CPU throttling was applied before navigation. Each measurement ran for 10 seconds after starting gameplay, with a short movement input and periodic attack input.

| CPU | Boot to load | Start → rendered | FPS | Median / p95 frame | Long tasks during gameplay | Long-task total / max | JS heap start → end | Heap after GC | Boot long tasks |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Unthrottled (1×) | 70.1 s | 10.3 s | 1.0 | 1017 / 1400 ms | 0 | 0 / 0 ms | 17.4 → 17.9 MB | 14.8 MB | 13 (71.4 s) |
| 4× | 56.7 s | 8.8 s | 1.2 | 850 / 1483 ms | 8 | 853 / 270 ms | 17.8 → 18.9 MB | 14.9 MB | 27 (58.6 s) |
| 6× | 51.3 s | 11.2 s | 0.8 | 1467 / 2017 ms | 10 | 938 / 214 ms | 17.5 → 19.6 MB | 14.8 MB | 28 (48.2 s) |

Long tasks are tasks longer than 50 ms. During the unthrottled gameplay sample, CDP recorded only 0.55 seconds of renderer task time over 10 seconds, although frames were about one second apart. The frame rate therefore appears heavily limited by software rendering or contention; zero reported long tasks does not mean smooth rendering. JS heap values in this table come from CDP. The shared 8-CPU box was loaded by other agents (1-minute load average at the start of these runs: 74.1, 76.4, 58.3), and rendering used software WebGL. The results were not monotonic: the 4× run booted faster and had slightly higher FPS than the unthrottled run. Do not use this pass to quantify the effect of CPU throttling. Gameplay long tasks did increase from 0 unthrottled to 8 at 4× and 10 at 6×. Confirm on a physical low-end phone. Performance run errors: 0.

### 10. [Major] Low frame rate and slow boot in the test environment

**Suggested owner:** CB Developer Performance

**Repro:** Open v67 on the emulated Pixel 7 in landscape, start the game, and count animation frames for 10 seconds.

See the table above. Severity is provisional because of the software-rendered, heavily loaded test environment.

**Screenshots:** [perf-1x.png](/workspace/cb-phone-qa/shots/perf-1x.png), [perf-4x.png](/workspace/cb-phone-qa/shots/perf-4x.png), [perf-6x.png](/workspace/cb-phone-qa/shots/perf-6x.png)

## Portrait gate results

| Device / viewport | Gate shown on title and in game | Start tap in portrait | Taps on covered gameplay controls | HUD painted above gate | Tapping leaked Packs button | Screenshot |
|---|---|---|---|---|---|---|
| iPhone SE 375×667 | Yes, opaque | Blocked | 4/4 received by gate; phone remained closed | #cb31Btn, #cbPacksBtn, #cbOsmCredit, #cb28-launch, #cb29CodexBtn, #cb29-launch, #cbShortHistBtn (10.2%) | Opened cbPacksPanel | [game](/workspace/cb-phone-qa/shots/iphone-se-portrait-priority-game.png), [title](/workspace/cb-phone-qa/shots/iphone-se-portrait-priority-title.png) |
| iPhone 14 390×844 | Yes, opaque | Blocked | 4/4 received by gate; phone remained closed | #cb31Btn, #cbPacksBtn, #cbOsmCredit, #cb28-launch, #cb29CodexBtn, #cb29-launch, #cbShortHistBtn (7.8%) | Opened cbPacksPanel | [game](/workspace/cb-phone-qa/shots/iphone-14-portrait-priority-game.png), [title](/workspace/cb-phone-qa/shots/iphone-14-portrait-priority-title.png) |
| iPhone 15 Pro Max 430×932 | Yes, opaque | Blocked | 4/4 received by gate; phone remained closed | #cb31Btn, #cbPacksBtn, #cbOsmCredit, #cb28-launch, #cb29CodexBtn, #cb29-launch, #cbShortHistBtn (6.4%) | Opened cbPacksPanel | [game](/workspace/cb-phone-qa/shots/iphone-15-pro-max-portrait-priority-game.png), [title](/workspace/cb-phone-qa/shots/iphone-15-pro-max-portrait-priority-title.png) |
| Pixel 7 412×915 | Yes, opaque | Blocked | 4/4 received by gate; phone remained closed | #cb31Btn, #cbPacksBtn, #cbOsmCredit, #cb28-launch, #cb29CodexBtn, #cb29-launch, #cbShortHistBtn (6.8%) | Opened cbPacksPanel | [game](/workspace/cb-phone-qa/shots/pixel-7-portrait-priority-game.png), [title](/workspace/cb-phone-qa/shots/pixel-7-portrait-priority-title.png) |
| Galaxy S8 360×740 | Yes, opaque | Blocked | 4/4 received by gate; phone remained closed | #cb31Btn, #cbPacksBtn, #cbOsmCredit, #cb28-launch, #cb29CodexBtn, #cb29-launch, #cbShortHistBtn (9.6%) | Opened cbPacksPanel | [game](/workspace/cb-phone-qa/shots/galaxy-s8-portrait-priority-game.png), [title](/workspace/cb-phone-qa/shots/galaxy-s8-portrait-priority-title.png) |
| Galaxy A small 360×640 | Yes, opaque | Blocked | 4/4 received by gate; phone remained closed | #cb31Btn, #cbPacksBtn, #cbOsmCredit, #cb28-launch, #cb29CodexBtn, #cb29-launch, #cbShortHistBtn (11.1%) | Opened cbPacksPanel | [game](/workspace/cb-phone-qa/shots/galaxy-a-small-portrait-priority-game.png), [title](/workspace/cb-phone-qa/shots/galaxy-a-small-portrait-priority-title.png) |
| iPad Mini 768×1024 | Yes, opaque | Blocked | 4/4 received by gate; phone remained closed | #cb31Btn, #cbPacksBtn, #cbOsmCredit, #cb28-launch, #cb29CodexBtn, #cb29-launch, #cbShortHistBtn (3.3%) | Opened cbPacksPanel | [game](/workspace/cb-phone-qa/shots/ipad-mini-portrait-priority-game.png), [title](/workspace/cb-phone-qa/shots/ipad-mini-portrait-priority-title.png) |

## Every touch target under 44×44 CSS px

Sizes are width × height in CSS px. Landscape gameplay counts include controls that exist in the HUD but are covered by another HUD element; those are marked. In portrait, the first list is controls reachable above the rotate gate; the second is the underlying HUD, which the gate blocks. Title-screen lists include only controls whose centre receives the touch.

### iPhone SE — 667×375 landscape

- Gameplay: #btnFs — ⛶ Fullscreen — **82.6×38** (covered by #map22); #btnFx — Low FX: off — **79.9×26** (covered by #map22); button.smallbtn — 🕐 Day/night: auto — **111.1×28**; #buildBtn — 🔨 Build — **75.6×36** (covered by #cbPacksBtn); #cb26pill — ▦ Mercatoria · Hostile (Filed) · no armband yet — **244.3×30**
- Title screen: a — MIT License — **54.3×11**; a — OpenStreetMap — **66.5×11**

### iPhone SE — 375×667 portrait

- Reachable above portrait gate: None
- Underlying HUD blocked by gate: #btnFs — ⛶ Fullscreen — **82.6×38** (covered by #rotate); #btnFx — Low FX: off — **79.9×26** (covered by #rotate); button.smallbtn — 🕐 Day/night: auto — **111.1×28** (covered by #rotate); #buildBtn — 🔨 Build — **75.6×36** (covered by #rotate); #cb26pill — ▦ Mercatoria · Hostile (Filed) · no armband yet — **244.3×30** (covered by #rotate)
- Title screen: None

### iPhone 14 — 844×390 landscape

- Gameplay: #btnFs — ⛶ Fullscreen — **82.6×38** (covered by #map22); #btnFx — Low FX: off — **79.9×26** (covered by #map22); button.smallbtn — 🕐 Day/night: auto — **111.1×28**; #buildBtn — 🔨 Build — **75.6×36** (covered by #cbPacksBtn); #cb26pill — ▦ Mercatoria · Hostile (Filed) · no armband yet — **244.3×30**
- Title screen: a — Three.js — **34.1×11**; a — MIT License — **54.3×11**; a — OpenStreetMap — **66.5×11**

### iPhone 14 — 390×844 portrait

- Reachable above portrait gate: None
- Underlying HUD blocked by gate: #btnFs — ⛶ Fullscreen — **82.6×38** (covered by #rotate); #btnFx — Low FX: off — **79.9×26** (covered by #rotate); button.smallbtn — 🕐 Day/night: auto — **111.1×28** (covered by #rotate); #buildBtn — 🔨 Build — **75.6×36** (covered by #rotate); #cb26pill — ▦ Mercatoria · Hostile (Filed) · no armband yet — **244.3×30** (covered by #rotate)
- Title screen: None

### iPhone 15 Pro Max — 932×430 landscape

- Gameplay: #btnFs — ⛶ Fullscreen — **82.6×38** (covered by #map22); #btnFx — Low FX: off — **79.9×26** (covered by #map22); button.smallbtn — 🕐 Day/night: auto — **111.1×28**; #buildBtn — 🔨 Build — **75.6×36**; #cb26pill — ▦ Mercatoria · Hostile (Filed) · no armband yet — **244.3×30**
- Title screen: a — Three.js — **34.1×11**; a — MIT License — **54.3×11**; a — OpenStreetMap — **66.5×11**

### iPhone 15 Pro Max — 430×932 portrait

- Reachable above portrait gate: None
- Underlying HUD blocked by gate: #btnFs — ⛶ Fullscreen — **82.6×38** (covered by #rotate); #btnFx — Low FX: off — **79.9×26** (covered by #rotate); button.smallbtn — 🕐 Day/night: auto — **111.1×28** (covered by #rotate); #buildBtn — 🔨 Build — **75.6×36** (covered by #rotate); #cb26pill — ▦ Mercatoria · Hostile (Filed) · no armband yet — **244.3×30** (covered by #rotate)
- Title screen: None

### Pixel 7 — 915×412 landscape

- Gameplay: #btnFs — ⛶ Fullscreen — **82.6×38** (covered by #map22); #btnFx — Low FX: off — **79.9×26** (covered by #map22); button.smallbtn — 🕐 Day/night: auto — **111.1×28**; #buildBtn — 🔨 Build — **75.6×36**; #cb26pill — ▦ Mercatoria · Hostile (Filed) · no armband yet — **244.3×30**
- Title screen: a — MIT License — **54.3×11**; a — OpenStreetMap — **66.5×11**

### Pixel 7 — 412×915 portrait

- Reachable above portrait gate: None
- Underlying HUD blocked by gate: #btnFs — ⛶ Fullscreen — **82.6×38** (covered by #rotate); #btnFx — Low FX: off — **79.9×26** (covered by #rotate); button.smallbtn — 🕐 Day/night: auto — **111.1×28** (covered by #rotate); #buildBtn — 🔨 Build — **75.6×36** (covered by #rotate); #cb26pill — ▦ Mercatoria · Hostile (Filed) · no armband yet — **244.3×30** (covered by #rotate)
- Title screen: None

### Galaxy S8 — 740×360 landscape

- Gameplay: #btnFs — ⛶ Fullscreen — **82.6×38** (covered by #map22); #btnFx — Low FX: off — **79.9×26** (covered by #map22); button.smallbtn — 🕐 Day/night: auto — **111.1×28**; #buildBtn — 🔨 Build — **75.6×36** (covered by #cbShortHistBtn); #cb26pill — ▦ Mercatoria · Hostile (Filed) · no armband yet — **244.3×30**
- Title screen: a — Three.js — **34.1×11**; a — MIT License — **54.3×11**; a — OpenStreetMap — **66.5×11**

### Galaxy S8 — 360×740 portrait

- Reachable above portrait gate: None
- Underlying HUD blocked by gate: #btnFs — ⛶ Fullscreen — **82.6×38** (covered by #rotate); #btnFx — Low FX: off — **79.9×26** (covered by #rotate); button.smallbtn — 🕐 Day/night: auto — **111.1×28** (covered by #rotate); #buildBtn — 🔨 Build — **75.6×36** (covered by #rotate); #cb26pill — ▦ Mercatoria · Hostile (Filed) · no armband yet — **244.3×30** (covered by #rotate)
- Title screen: None

### Galaxy A small — 640×360 landscape

- Gameplay: #btnFs — ⛶ Fullscreen — **82.6×38** (covered by #map22); #btnFx — Low FX: off — **79.9×26** (covered by #map22); button.smallbtn — 🕐 Day/night: auto — **111.1×28**; #buildBtn — 🔨 Build — **75.6×36** (covered by #cbShortHistBtn); #cb26pill — ▦ Mercatoria · Hostile (Filed) · no armband yet — **244.3×30**
- Title screen: a — MIT License — **54.3×11**; a — OpenStreetMap — **66.5×11**

### Galaxy A small — 360×640 portrait

- Reachable above portrait gate: None
- Underlying HUD blocked by gate: #btnFs — ⛶ Fullscreen — **82.6×38** (covered by #rotate); #btnFx — Low FX: off — **79.9×26** (covered by #rotate); button.smallbtn — 🕐 Day/night: auto — **111.1×28** (covered by #rotate); #buildBtn — 🔨 Build — **75.6×36** (covered by #rotate); #cb26pill — ▦ Mercatoria · Hostile (Filed) · no armband yet — **244.3×30** (covered by #rotate)
- Title screen: None

### iPad Mini — 1024×768 landscape

- Gameplay: #btnFs — ⛶ Fullscreen — **82.6×38** (covered by #map22); #btnFx — Low FX: off — **79.9×26** (covered by #map22); button.smallbtn — 🕐 Day/night: auto — **111.1×28**; #buildBtn — 🔨 Build — **75.6×36**; #cb26pill — ▦ Mercatoria · Hostile (Filed) · no armband yet — **244.3×30**
- Title screen: a — Three.js — **34.1×11**; a — MIT License — **54.3×11**; a — OpenStreetMap — **66.5×11**; summary — Three.js MIT licence (full text) — **135.1×11**

### iPad Mini — 768×1024 portrait

- Reachable above portrait gate: None
- Underlying HUD blocked by gate: #btnFs — ⛶ Fullscreen — **82.6×38** (covered by #rotate); #btnFx — Low FX: off — **79.9×26** (covered by #rotate); button.smallbtn — 🕐 Day/night: auto — **111.1×28** (covered by #rotate); #buildBtn — 🔨 Build — **75.6×36** (covered by #rotate); #cb26pill — ▦ Mercatoria · Hostile (Filed) · no armband yet — **244.3×30** (covered by #rotate)
- Title screen: None


## Previously captured captions, overlays, and silence

- On iPhone SE and iPhone 14 landscape, the longest enemy caption was triggered through CB66.bark(...). Its new bottom position did not overlap other HUD elements in those two captures. Initial gameplay toasts overlapped the quest tracker and, on iPhone SE, the location panel.
- The Dot Dover Talk Screen, opened with CB61.playDot(), displayed its dialogue and three choices without detected clipping on those two devices. Beacon Phone and Pause were also captured.
- No gameplay calls to CB66.bark or CB66.bossIntro were found in the source; these captions were triggered manually.
- **Audio:** nothing was added or changed, and the test browser was muted. The game started its own existing Web Audio during earlier tests. CB66.assertSilence() returned true after both earlier runs. Gameplay Silence is a skill lock with its own designed audio cues, so those sounds alone do not indicate a violation. This pass did not establish whether unexpected sound plays during intended narrative silence; CB Tester and CB Audio own that check.

## Console and integrity

Across all seven devices in the priority run and the v66 comparison run, there were no console errors, uncaught page errors, or failed requests. The earlier iPhone SE and iPhone 14 runs were also clean.

Scripts and raw measurements: /workspace/cb-phone-qa/. Screenshots: /workspace/cb-phone-qa/shots/.
