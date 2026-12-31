# Crusade Britain v67 HUDTidy — tester sign-off for Neil

**Verdict: PASS WITH RISKS**, only as a local test build. Syntax, boot, Silence, suppression and quest behaviour match v66. The caption now clears the top HUD, but it introduces overlaps at the bottom of the screen in all four viewports, including the existing heckle-warning pill. Fix those overlaps before wiring CB66 into gameplay or releasing this layout.

- v67: `/workspace/cb-repo/game/Crusade_Britain_v67_HUDTidy.html` — SHA-256 `84b3f09dcf9e91b53389eb6bbfa037467d15a14541b35660e6e6aa8fdf81d119`. Matches the developer's handoff.
- v66: `/workspace/cb-repo/game/Crusade_Britain_v66_EnemyVoice.html` — SHA-256 `45de714e2273549a27a386bde0d2932ff380a02912b0b3df569cf2117428d600`. Unchanged.
- Both repo files and the tested copies have these hashes. The repo still has only the new, uncommitted v67 file as a change.
- Tests ran on copies in `/workspace/cb-qa-v67/` using Playwright and headless Chrome over `file://`. No HTML, repo file, canon or documentation was edited; nothing was hosted; cost £0.

## Core results

| Check | v66 (measured now) | v67 (measured now) | Result |
|---|---|---|---|
| `node --check` on inline scripts | 85 pass, 0 fail | 85 pass, 0 fail | PASS |
| Headless boot | CB66 present; 0 console errors, 0 warnings, 0 page errors | CB66 and CB24 present; 0 console errors, 0 warnings, 0 page errors | PASS |
| Errors across 4 viewport runs | 0 console errors, 0 page errors | 0 console errors, 0 page errors | PASS |
| Initial idle before starting, at least 10 s | 0 displayed voice captions, 0 audio starts | 0 displayed voice captions, 0 audio starts | PASS |
| Idle after starting, first repeat run | 10.517 s: 0 captions, 70 audio hook events | 12.772 s: 0 captions, 98 audio hook events | Same behaviour |
| Idle after starting, second run | 10.536 s: 0 captions, 104 audio hook events | 10.532 s: 0 captions, 76 audio hook events | Same behaviour |
| Enemy-voice pack | 42 barks / 4 boss intros / 3 hero responses = 49 | 42 / 4 / 3 = 49 | PASS; 7 factions × 6; both equal to `docs/enemy_voice_pack.json` |
| Quest chain, original teleport method | 11/13 steps, 2/3 quests | 11/13 steps, 2/3 quests | PASS; intended escort gate |
| Quest chain, corrected escort method | 13/13 steps, 3/3 quests | 13/13 steps, 3/3 quests | PASS |

The initial-idle monitor also recorded 3 text nodes containing pack text in each build. These were hidden script source nodes added during loading, not displayed captions. No `#cb66-caption` element existed.

After starting, both builds play the existing music and ambience. The reused audio monitor hooks some oscillator starts on two prototypes, so these are hook-event counts, not unique sound counts. No CB66 caption appeared and CB66 state did not change during either started-idle run.

## Diff

6 lines added and 5 removed in total: 5 lines replaced and 1 line inserted. My generated diff matches the developer's `v66_to_v67.diff` apart from file-header metadata. Four of the 85 scripts changed.

1. Three version-label replacements: static title, menu heading and runtime title.
2. One inserted CSS rule shrinking the minimap from 132×104 to 104×82 when the viewport is at most 420 px tall.
3. One display-text replacement for the Hastings district chip: `SHINGLE_FLINT` became `Shingle & flint`.
4. One caption CSS replacement: top centre, z-index 9999 → bottom centre, bottom 86 px plus safe area, z-index 8.

No audio, Silence, quest or enemy-voice data line changed. The functions `ah()`, `r_()`, `pe()`, `gi()` and `Kt()` are byte-identical between the builds. The only replaced wording in the district display is the chip text; the voice pack is identical.

## Caption and HUD overlap

Each viewport used separate sessions for v66 and v67; the three phone sizes used mobile touch emulation. The main measurement used the longest bark, `caseworker_01`. "Yes" means an overlap was seen in at least one state: Zone 1, Silence, the older CB24 pill, or Hastings. The `#cb24bark` escort message was triggered through `CB24.startQueueEscort()`; a second check manually displayed that same pill with the heckle-warning text.

| Caption overlaps | 1280x720 v66 → v67 | 740x360 v66 → v67 | 915x412 v66 → v67 | 390x844 v66 → v67 |
|---|---|---|---|---|
| Quest tracker | Yes → No | Yes → No | Yes → No | Yes → No |
| Location HUD / district chip | Yes → No | Yes → No | Yes → No | Yes → No |
| Landscape gate | Not visible → Not visible | Not visible → Not visible | Not visible → Not visible | Yes → Yes |
| SILENCE text | No → No | No → No | No → No | No → No |
| #cb24bark | No → Yes | No → Yes | No → Yes | No → Yes |
| #cb29panel | No → Yes | No → Yes | No → Yes | No → Yes |
| Minimap | No → No | No → No | No → No | Yes → No |
| Fullscreen | No → No | No → No | No → No | No → No |
| Low FX | No → No | No → No | No → No | No → No |
| World labels (initial states) | Not visible → Not visible | No → No | No → No | Not visible → Not visible |
| **Overlapping categories (of 10)** | 2 → 2 | 2 → 2 | 2 → 2 | 4 → 3 |


### Bounding boxes

Full measurements are in `overlap-v6*.json`, and selected boxes follow after the main sections. Screenshots: `/workspace/cb-qa-v67/shots/`.

### All 46 displayed caption texts, Hastings

| Viewport | v66 overlaps, out of 46 | v67 overlaps, out of 46 |
|---|---|---|
| 1280×720 | 46 quest tracker; 46 location | 46 `#cb24bark`; 6 `#cb29panel` |
| 740×360 | 46 quest tracker; 46 location | 46 `#cb24bark`; 46 `#cb29panel` |
| 915×412 | 46 quest tracker; 46 location | 46 `#cb24bark`; 46 `#cb29panel` |
| 390×844 | 46 quest tracker; 46 location; 46 landscape gate; 45 minimap | 46 landscape gate (behind it); 46 `#cb24bark`; 46 `#cb29panel`; 46 controls (behind gate) |

In this sweep, boss captions were shown through the API and bark text was placed into the same caption element to measure its size. All 184 caption layouts per build stayed inside the viewport and had the expected text.

### Developer-reported issues

- **Minimap over Fullscreen and Low FX: confirmed, pre-existing.** At all 4 viewports in both builds, the minimap covers all of both buttons (3,139.8 px² for Fullscreen and 2,078.4 px² for Low FX). At the three landscape/desktop sizes, a hit test at either button's centre returns the minimap. In portrait, the landscape gate covers them.
- **`#cb29panel`: confirmed, new in v67.** No overlap in v66 at any viewport. In v67 the panel (z-index 29) covers part of the caption (z-index 8) at all 4 viewports. Overlap areas for the longest bark: 400 px² at 1280×720, 10,565 px² at 740×360, 9,525 px² at 915×412 and 10,239.8 px² at 390×844.
- **World labels: not reproduced in v67.** A further run sampled the same 11 Hastings positions at each viewport, changing viewport size within one session per build. This includes `#qmarker` and Hastings `.cb29-label` elements.

| Viewport | v66 positions with a label overlap / 11 | v67 positions with a label overlap / 11 |
|---|---:|---:|
| 1280×720 | 1 | 0 |
| 740×360 | 2 | 0 |
| 915×412 | 2 | 0 |
| 390×844 | 1 | 0 |

Total: 6/44 in v66 and 0/44 in v67. Camera settling differed between the two runs under load, so this sample does not prove that a label can never overlap. Hastings labels are in a z-index 12 layer, above v67's z-index 8 caption, so they can cover it if their positions coincide.

- **Separate overlap, unchanged:** in Hastings, the district chip itself covers part of the quest tracker in both builds: 5,061.3 px² at 1280×720 and 915×412, 5,466.2 px² at 740×360, and 4,875 px² at 390×844.
- **SILENCE text:** no overlap was measured in either build at the starting location. v67 renders the caption at z-index 8, while the Silence text layer is z-index 5, so an overlap elsewhere would still put the caption above that text.
- **Portrait gate:** the caption's rectangle still lies within the full-screen gate, but v66 painted the caption above the gate and v67 hides it behind the gate. Under the gate, the v67 caption also overlaps the joystick, attack button and two skill buttons.

## Suppression

Same in both builds.

| Condition | With caller flag, v66 and v67 | Without caller flag, v66 and v67 |
|---|---|---|
| Forced Silence telegraph | `suppressed-telegraph` | `bark` |
| Active Silence | `suppressed-telegraph` (using telegraph flag) | `bark`; all 4 boss intros also displayed |
| Serious (`CB65.setSerious(true)`) | `suppressed-serious` | `bark` |
| Quest dialogue open | `suppressed-talk` | `bark` |
| Reduced | 210 attempts: 75 barks, 0 weaponised | 42 attempts: 42 barks, 15 weaponised |

The telegraph, serious and talk flags left CB66 state unchanged when they suppressed a bark. Reduced mode only filters weaponised lines; it does not block every bark.

## Silence cue and CB Audio S1–S3

The regression comparison passes: v67 matches v66. S1, S2 and S3 were checked separately against the definitions supplied for this test. Their absence was disclosed by the developer; they are planned for v68.

Three forced Silence casts per build each created a 0.9 s silence telegraph, activated the radius-2 purple ring and showed `SILENCE — MOVE!`. Two further casts per build each recorded one 880 Hz sine of 0.2 s. No gain-target changes occurred during those casts, and a cricket-bat SFX started during the telegraph. With Silence active, both builds kept HP at 130, locked skills 2 and 3, and left attack and skill 1 unlocked.

| Spec | v67 | Evidence |
|---|---|---|
| S1 — canonical cue | **Absent** | The played cue remains legacy `ah()`. CBAudio's ducking `silenceTelegraph` is defined but never called; the other two textual matches are separate contract fields named `silenceTelegraphActiveDuringIntro`. No ducking was recorded, an SFX played during the cue, and `CB_SILENCE_ACTIVE` occurs 0 times in either file and was absent from `window`. |
| S2 — automatic suppression and clearing | **Absent** | Without a caller flag, barks appeared during telegraph and Silence, and 4/4 boss intros appeared during Silence. Existing CB66 captions and the CB24 pill remained visible when Silence began. A real CB24 heckle warning (1.1 s) was replaced by another CB24 message from `CB24.setDotMode()`. |
| S3 — timing and one caption | **Absent (only part exists)** | The 3.4 s hold works: hidden after 3,406 ms in both builds. After Silence was ended through the hero's state field, an immediate bark still displayed. A forced bark and a boss intro replaced the current caption, and CB66 and CB24 captions were visible together. A normal second bark was blocked by the existing global cooldown. |

The first attempt to wait for Silence to end naturally timed out after 60 s of wall time in both builds, because the game clock advances at most 0.05 s per frame and the headless frame rate was very low. The post-Silence result above therefore used a test-only change to `CB18.hero.silenceT`.

## Queue quest

| Test | v66 | v67 |
|---|---|---|
| (a) Teleport to the destination | First attempt teleported before the slow game loop changed the target, landing at the original point 6.8 m from the queue; the gate still blocked interaction. Not a valid >12 m comparison. | **PASS:** 45.83 m from the queue head. Click and E key did not advance. After 10 simulated seconds the queue had not moved, and the step remained `walk_out`. |
| (b) Lead the queue and wait for arrival | Arrived after 18.8 simulated seconds; click advanced to `return_queue` | **PASS:** maximum distance to queue head 2.71 m; arrived after 20.2 simulated seconds; head was 5.42 m from destination. Click opened dialogue and advanced to `return_queue`. |
| (c) WASD movement for 20 s | Hero moved 1.37 m; queue head moved 0.21 m from its start position | Hero moved 1.73 m; queue head moved 0.44 m from its start position. Both remained in `walk_out`; queue did not arrive. |
| Final chain | 13/13 steps, 3/3 quests, Bandstand Lantern | 13/13 steps, 3/3 quests, Bandstand Lantern |

Test (b) placed the hero beside the queue, then moved it in small increments with `setHeroPos` and advanced CB24 with `simulate()`. It is an assisted test. Test (c) started separately from the position left by the last brazier and used only keyboard movement. The hero started 12.75 m from the queue and walked back toward it. Keyboard movement worked in both builds, but very slow headless frames and the game's 0.05 s frame-time cap meant neither build completed the escort in 20 s. The Queue itself still blocked the premature interaction.

## Regressions versus v66

1. **`#cb24bark` overlap at 4/4 viewports.** The new bottom caption is painted over the older bottom pill, including the pill when it displays the heckle warning. All 46 caption texts overlapped this pill at every viewport in v67; none overlapped it in v66.
2. **`#cb29panel` overlap at 4/4 viewports.** The Hastings panel now covers the caption; it did not in v66.
3. **Portrait controls beneath the gate.** At 390×844, the v67 caption overlaps the joystick, attack button and skills 2 and 3 underneath the landscape gate. These are hidden while the gate is shown.
4. **Contract change.** The original v66 contract placed the caption at the top. v67 intentionally moves it to the bottom; the developer handoff says this placement is provisional pending CB Graphics HUD.

No functional, audio, Silence, data or quest regression was measured.

## Other risks

- S1–S3 are absent, as detailed above. A caller that omits suppression flags can still show barks during Silence or dialogue.
- CB66 remains API-only: the v67 source contains no game call to `CB66.bark` or `CB66.bossIntro`, so normal play does not show these captions.
- The smaller minimap on short screens still completely covers Fullscreen and Low FX.
- The developer notes that the Hastings chip wording still awaits CB Narrative non-objection.
- Earlier v66 issues remain unchanged in the code: filtered shuffle bags can become exhausted, the weaponised cap is per enemy per encounter, boss intros ignore suppression, and an incomplete save can cause an error. These were confirmed as unchanged by the diff and, for Reduced mode, by the 75 emitted barks out of 210 attempts.
- The 1.1 s heckle warning can still be replaced by another CB24 message, as in v66.

## Not verified

- Samsung A07 or any other real phone, touch gameplay on a device, performance, safe-area hardware, and screen readers.
- S1–S3 acceptance as working features; S1–S3 were checked and found absent.
- Live enemy-AI, combat and boss integration, and actual boss skipping and grace timing.
- Completion of the Queue escort using only normal keyboard movement, and a full quest playthrough without setting positions.
- A valid >12 m negative teleport run on v66; the valid run was on v67.
- Natural expiry of Silence followed immediately by a bark in real time; the end of Silence was forced for that check. The live audio itself was instrumented, not listened to.
- Every zone, camera angle and possible world-label position; the 640×360 viewport mentioned in the developer handoff.
- Standalone captions for the 3 hero responses, which are returned as data only.
- Save migration from v66, reloading saved games, and the incomplete-save error; these were not rerun.

## Appendix: measured bounding boxes

#### 1280x720

| Element | v66 box (x, y, width × height) | v67 box (x, y, width × height) |
|---|---|---|
| CB66 caption (Zone 1) | 399.3, 8, 481.4 × 31 ; z=9999 | 420, 584, 440 × 50 ; z=8 |
| Quest tracker | 538.8, 8, 202.5 × 63 — overlap 6276 px², caption above | 538.8, 8, 202.5 × 63 |
| Location HUD | 10, 8, 220.1 × 44 | 10, 8, 220.1 × 44 |
| Hastings district chip | 474.7, 6, 330.7 × 27 — overlap 8266.8 px², caption above | 484.2, 6, 311.6 × 27 |
| Landscape gate | not visible | not visible |
| SILENCE text | 578.5, 195, 130.7 × 16 | 579, 194.6, 130.7 × 16 |
| #cb24bark (escort) | 462.1, 628, 355.8 × 28 | 462.1, 628, 355.8 × 28 — overlap 2134.5 px², caption above |
| #cb29panel | 8, 547.3, 420 × 164.8 | 8, 547.3, 420 × 164.8 — overlap 400 px², element above |
| Minimap | 1138, 54, 132 × 104 | 1138, 54, 132 × 104 |
| Fullscreen | 1187.4, 64, 82.6 × 38 | 1187.4, 64, 82.6 × 38 |
| Low FX | 1190.1, 100, 79.9 × 26 | 1190.1, 100, 79.9 × 26 |
| World labels | not visible | not visible |

#### 740x360

| Element | v66 box (x, y, width × height) | v67 box (x, y, width × height) |
|---|---|---|
| CB66 caption (Zone 1) | 185, 8, 370 × 50 ; z=9999 | 190, 224, 360 × 50 ; z=8 |
| Quest tracker | 268.8, 6, 202.5 × 63 — overlap 10122.7 px², caption above | 268.8, 6, 202.5 × 63 |
| Location HUD | 10, 8, 220.1 × 44 — overlap 1984.1 px², caption above | 10, 8, 220.1 × 44 |
| Hastings district chip | 204.7, 6, 330.7 × 27 — overlap 8266.8 px², caption above | 214.2, 6, 311.6 × 27 |
| Landscape gate | not visible | not visible |
| SILENCE text | 306.6, 89.5, 130.7 × 16 | 306.8, 89.3, 130.7 × 16 |
| #cb24bark (escort) | 192.1, 268, 355.8 × 28 | 192.1, 268, 355.8 × 28 — overlap 2134.5 px², caption above |
| #cb29panel | 8, 229.6, 420 × 122.4 | 8, 229.6, 420 × 122.4 — overlap 10565 px², element above |
| Minimap | 598, 54, 132 × 104 | 626, 50, 104 × 82 |
| Fullscreen | 647.4, 64, 82.6 × 38 | 647.4, 64, 82.6 × 38 |
| Low FX | 650.1, 100, 79.9 × 26 | 650.1, 100, 79.9 × 26 |
| World labels | -80, 15.4, 160.7 × 18 | -80.9, 15.4, 160.7 × 18 |

#### 915x412

| Element | v66 box (x, y, width × height) | v67 box (x, y, width × height) |
|---|---|---|
| CB66 caption (Zone 1) | 228.8, 8, 457.5 × 50 ; z=9999 | 237.5, 276, 440 × 50 ; z=8 |
| Quest tracker | 356.3, 8, 202.5 × 63 — overlap 10122.7 px², caption above | 356.3, 8, 202.5 × 63 |
| Location HUD | 10, 8, 220.1 × 44 — overlap 59.1 px², caption above | 10, 8, 220.1 × 44 |
| Hastings district chip | 292.2, 6, 330.7 × 27 — overlap 8266.8 px², caption above | 301.7, 6, 311.6 × 27 |
| Landscape gate | not visible | not visible |
| SILENCE text | 393.9, 105.1, 130.7 × 16 | 394.1, 104.9, 130.7 × 16 |
| #cb24bark (escort) | 279.6, 320, 355.8 × 28 | 279.6, 320, 355.8 × 28 — overlap 2134.5 px², caption above |
| #cb29panel | 8, 263.9, 420 × 140.1 | 8, 263.9, 420 × 140.1 — overlap 9525 px², element above |
| Minimap | 773, 54, 132 × 104 | 801, 50, 104 × 82 |
| Fullscreen | 822.4, 64, 82.6 × 38 | 822.4, 64, 82.6 × 38 |
| Low FX | 825.1, 100, 79.9 × 26 | 825.1, 100, 79.9 × 26 |
| World labels | -45.3, 20.3, 160.7 × 18 | -46, 20.3, 160.7 × 18 |

#### 390x844

| Element | v66 box (x, y, width × height) | v67 box (x, y, width × height) |
|---|---|---|
| CB66 caption (Zone 1) | 97.5, 8, 195 × 88 ; z=9999 | 45, 708, 300 × 50 ; z=8 |
| Quest tracker | 97.5, 8, 195 × 78 — overlap 15210 px², caption above | 97.5, 8, 195 × 78 |
| Location HUD | 10, 8, 117 × 96 — overlap 2596 px², caption above | 10, 8, 117 × 96 |
| Hastings district chip | 29.7, 6, 330.7 × 27 — overlap 4875 px², caption above | 39.2, 6, 311.6 × 27 |
| Landscape gate | 0, 0, 390 × 844 — overlap 17160 px², caption above | 0, 0, 390 × 844 — overlap 15000 px², element above |
| SILENCE text | 131.4, 234.8, 130.7 × 16 | 133.6, 234.5, 130.7 × 16 |
| #cb24bark (escort) | 97.5, 736, 195 × 44 | 97.5, 736, 195 × 44 — overlap 4290 px², caption above |
| #cb29panel | 8, 549, 241.8 × 287 | 8, 549, 241.8 × 287 — overlap 10239.8 px², element above |
| Minimap | 248, 54, 132 × 104 — overlap 1869 px², caption above | 248, 54, 132 × 104 |
| Fullscreen | 297.4, 64, 82.6 × 38 | 297.4, 64, 82.6 × 38 |
| Low FX | 300.1, 100, 79.9 × 26 | 300.1, 100, 79.9 × 26 |
| World labels | not visible | not visible |

