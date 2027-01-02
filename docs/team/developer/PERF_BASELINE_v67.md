# Crusade Britain v67 — official phone-viewport performance baseline

Date: 30 December 2026. Measured on /workspace/cb-perf/Crusade_Britain_v67_HUDTidy.readonly.html, mode 0444.
SHA-256: 84b3f09dcf9e91b53389eb6bbfa037467d15a14541b35660e6e6aa8fdf81d119.

**These are headless SwiftShader measurements. Frame times and FPS are relative only and do not represent real-device performance.** The shared test machine was heavily loaded.

## Method

- **Environment:** headless Chrome 157.0.8103.78, Playwright, ANGLE/SwiftShader; no hardware GPU device was present. The box has 8 logical CPUs, shared with other agents running browsers and tests. Recorded one-minute load average: 38.16–83.64. **All frame times are relative only.**
- **Input:** all recorded runs opened the same read-only copy. External HTTP requests were blocked. The browser was launched muted; no game audio code was changed.
- **Emulation:** every phone test used mobile/touch emulation and 4× CPU throttling. reference-phone-class viewports were 360×800 and 800×360 CSS pixels at DPR 2, equivalent to 720×1600 physical pixels. The existing sizes 740×360, 915×412 and 360×740 were also tested at DPR 2. The additional reference phone was 390×844 at DPR 3. Desktop was 1280×720, DPR 1, without CPU throttling.
- **Idle:** the default Scrapper game was started and no further player input was sent. Enemies and world simulation continued running, so the hero could still take damage.
- **Portrait:** v67 shows an opaque landscape-only overlay in portrait (lines 57–59). Portrait games were started programmatically or through the underlying start button. The overlay remained visible while the renderer continued.
- **Initial runs:** fresh browser contexts for 800×360, desktop and 390×844 on automatic quality. Each sampled 20 seconds idle, then requested 8 seconds after calling `CB18.liberate()` for all five areas.
- **Tier matrix:** to avoid reloading a very slow page for every combination, each forced tier loaded once using `?tier=potato`, low, medium, high or ultra. The first viewport was 800×360; the same session was then resized through 360×800, 740×360, 915×412 and 360×740. Automatic quality reused the earlier 800×360 result and loaded a new session for the other four sizes. A separate Low FX session used the game's Low FX button. Matrix samples were 6 seconds after a short settling period, except automatic 360×800, which sampled 20 seconds. Grouped sessions accumulate the geometry leak over time, so later viewports are not identical to fresh loads.
- **Frame timing:** instrumented requestAnimationFrame around the core callback hf. Average and percentile frame times are differences between consecutive core callback starts. p95 is the sorted sample at floor((n−1)×0.95). FPS in these reports is completed core frames divided by the whole observation window, which avoids inflating FPS when a window contains long stalls at either end. Core callback time measures only synchronous work inside hf; it excludes other callbacks and most GPU/compositor work.
- **Renderer counters:** renderer.info.render.calls and triangles were recorded after every core frame. WebGL, Canvas 2D and DOM counters were also instrumented, adding some overhead. CPU sampling profiles were collected during the three initial automatic-quality idle runs.
- **Low sample counts:** at roughly 1–2 FPS, a 6-second window contains only a handful of frames. Differences between individual timing rows should not be treated as reliable. Repeat each important comparison on a quieter machine or real hardware.
- **Raw data:** /workspace/cb-perf/results/. Scripts: /workspace/cb-perf/baseline.cjs (initial runs) and /workspace/cb-perf/grouped.cjs (tier matrix).


## Idle results for every viewport and tier

Budgets are taken from the tier definitions at v67 lines 7882–7888: Potato 40 calls / 60,000 triangles; Low 50 / 100,000; Medium 60 / 150,000; High 150 / 400,000; Ultra 400 / 1,500,000. PASS means every sampled frame was within both limits. Automatic and Low FX rows are compared with the budget of the tier detected by the game.

| CSS viewport | DPR | CPU | Requested tier | Actual tier | Canvas buffer | Pixel ratio | Frames | FPS | Avg frame ms | p95 frame ms | Draw calls avg (min–max) | Triangles avg (min–max) | Budget |
|---|---:|---:|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| 360×800 | 2 | 4× | auto | medium | 306×680 | 0.85 | 41 | 2.04 | 441.53 | 1,090 | 41 | 128,646 | PASS vs detected medium |
| 360×800 | 2 | 4× | potato | potato | 306×680 | 0.85 | 10 | 1.15 | 839.43 | 1,670.60 | 28.70 (28–30) | 30,251.20 (29,600–35,922) | PASS |
| 360×800 | 2 | 4× | low | low | 306×680 | 0.85 | 10 | 1.66 | 550.37 | 730.90 | 41 | 128,646 | OVER 10/10 |
| 360×800 | 2 | 4× | medium | medium | 306×680 | 0.85 | 9 | 1.49 | 605.16 | 1,129.20 | 41 | 128,646 | PASS |
| 360×800 | 2 | 4× | high | high | 306×680 | 0.85 | 11 | 1.82 | 477.06 | 715.30 | 41 | 128,646 | PASS |
| 360×800 | 2 | 4× | ultra | ultra | 306×680 | 0.85 | 14 | 2.33 | 404.10 | 608.50 | 41 | 128,646 | PASS |
| 360×800 | 2 | 4× | lowfx | medium | 251×560 | 0.70 | 20 | 3.31 | 274.32 | 674.40 | 41 | 128,646 | PASS vs detected medium |
| 800×360 | 2 | 4× | auto | medium | 680×306 | 0.85 | 20 | 1.00 | 975.18 | 1,528.40 | 55 | 132,186 | PASS vs detected medium |
| 800×360 | 2 | 4× | potato | potato | 680×306 | 0.85 | 8 | 1.33 | 726.07 | 865.50 | 37 | 35,696 | PASS |
| 800×360 | 2 | 4× | low | low | 680×306 | 0.85 | 7 | 1.16 | 818.72 | 1,123 | 55 | 132,186 | OVER 7/7 |
| 800×360 | 2 | 4× | medium | medium | 680×306 | 0.85 | 6 | 1.00 | 1,005.28 | 1,334.50 | 55 | 132,186 | PASS |
| 800×360 | 2 | 4× | high | high | 680×306 | 0.85 | 8 | 1.33 | 748.07 | 1,029.90 | 55 | 132,186 | PASS |
| 800×360 | 2 | 4× | ultra | ultra | 680×306 | 0.85 | 10 | 1.67 | 612.98 | 780.70 | 55 | 132,186 | PASS |
| 800×360 | 2 | 4× | lowfx | medium | 560×251 | 0.70 | 16 | 2.66 | 360.57 | 548.40 | 55 | 132,186 | PASS vs detected medium |
| 740×360 | 2 | 4× | auto | medium | 629×306 | 0.85 | 6 | 1.00 | 815.72 | 1,057.80 | 55 | 132,186 | PASS vs detected medium |
| 740×360 | 2 | 4× | potato | potato | 629×306 | 0.85 | 13 | 2.16 | 433.60 | 873.60 | 34.92 (33–41) | 29,123.77 (28,499–32,398) | OVER 2/13 |
| 740×360 | 2 | 4× | low | low | 629×306 | 0.85 | 5 | 0.83 | 1,002.53 | 1,303.90 | 55 | 132,186 | OVER 5/5 |
| 740×360 | 2 | 4× | medium | medium | 629×306 | 0.85 | 6 | 1.00 | 815.20 | 1,029.80 | 55 | 132,186 | PASS |
| 740×360 | 2 | 4× | high | high | 629×306 | 0.85 | 5 | 0.83 | 1,155.35 | 1,295.70 | 55 | 132,186 | PASS |
| 740×360 | 2 | 4× | ultra | ultra | 629×306 | 0.85 | 7 | 1.16 | 872.95 | 1,125 | 55 | 132,186 | PASS |
| 740×360 | 2 | 4× | lowfx | medium | 518×251 | 0.70 | 14 | 2.32 | 392.97 | 641.90 | 55 | 132,186 | PASS vs detected medium |
| 915×412 | 2 | 4× | auto | medium | 777×350 | 0.85 | 9 | 1.48 | 642.85 | 766.90 | 55 | 132,186 | PASS vs detected medium |
| 915×412 | 2 | 4× | potato | potato | 777×350 | 0.85 | 12 | 1.99 | 381.86 | 612.80 | 35.92 (35–36) | 28,998 (28,965–29,001) | PASS |
| 915×412 | 2 | 4× | low | low | 777×350 | 0.85 | 5 | 0.83 | 990.05 | 842.50 | 55 | 132,186 | OVER 5/5 |
| 915×412 | 2 | 4× | medium | medium | 777×350 | 0.85 | 5 | 0.83 | 1,095.07 | 1,563.10 | 55 | 132,186 | PASS |
| 915×412 | 2 | 4× | high | high | 777×350 | 0.85 | 5 | 0.83 | 1,103.28 | 1,785.60 | 55 | 132,186 | PASS |
| 915×412 | 2 | 4× | ultra | ultra | 777×350 | 0.85 | 6 | 1.00 | 954.44 | 987.70 | 55 | 132,186 | PASS |
| 915×412 | 2 | 4× | lowfx | medium | 640×288 | 0.70 | 14 | 2.33 | 396.70 | 590.20 | 55 | 132,186 | PASS vs detected medium |
| 360×740 | 2 | 4× | auto | medium | 306×629 | 0.85 | 25 | 4.11 | 244.15 | 614.20 | 43 | 129,710 | PASS vs detected medium |
| 360×740 | 2 | 4× | potato | potato | 306×629 | 0.85 | 13 | 2.16 | 436.84 | 1,010.20 | 30.92 (30–31) | 30,460.23 (30,427–30,463) | PASS |
| 360×740 | 2 | 4× | low | low | 306×629 | 0.85 | 9 | 1.50 | 499.66 | 622.60 | 43 | 129,710 | OVER 9/9 |
| 360×740 | 2 | 4× | medium | medium | 306×629 | 0.85 | 12 | 2.00 | 360.97 | 648.90 | 42 | 129,686 | PASS |
| 360×740 | 2 | 4× | high | high | 306×629 | 0.85 | 11 | 1.83 | 461.50 | 754 | 43 | 129,710 | PASS |
| 360×740 | 2 | 4× | ultra | ultra | 306×629 | 0.85 | 9 | 1.48 | 588.95 | 1,001.80 | 43 | 129,710 | PASS |
| 360×740 | 2 | 4× | lowfx | medium | 251×518 | 0.70 | 38 | 6.33 | 158.06 | 455.30 | 43 | 129,710 | PASS vs detected medium |
| 390×844 | 3 | 4× | auto | medium | 331×717 | 0.85 | 31 | 1.55 | 651.89 | 1,534.20 | 41 | 128,646 | PASS vs detected medium |
| 1280×720 | 1 | 1× | auto | medium | 1088×612 | 0.85 | 11 | 0.55 | 1,931.34 | 2,577.60 | 54 | 132,078 | PASS vs detected medium |

## Potato versus 40 draw calls / 60,000 triangles

| CSS viewport | Avg calls / 40 | Max calls | Avg triangles / 60,000 | Max triangles | Frames over either limit | Result | Potato active | Escalation | Errors recorded |
|---|---:|---:|---:|---:|---:|---|---|---:|---:|
| 360×800 | 28.70 | 30 | 30,251.20 | 35,922 | 0/10 | PASS | True | 0 | 1 |
| 800×360 | 37 | 37 | 35,696 | 35,696 | 0/8 | PASS | True | 2 | 1 |
| 740×360 | 34.92 | 41 | 29,123.77 | 32,398 | 2/13 | OVER 2/13 | True | 1 | 1 |
| 915×412 | 35.92 | 36 | 28,998 | 29,001 | 0/12 | PASS | True | 1 | 1 |
| 360×740 | 30.92 | 31 | 30,460.23 | 30,463 | 0/13 | PASS | True | 0 | 1 |

The Potato morphAttributes problem is a separate job. It is recorded here only as an observed error and was not changed.

## Liberation comparison

| CSS viewport | Tier | Phase | Window s | Frames | FPS over window | Avg ms | Median ms | p95 ms | Max ms | Core callback avg ms | Core callback max ms | Draw calls avg | Triangles avg |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 800×360 | auto | idle | 20.03 | 20 | 1.00 | 975.18 | 1,003 | 1,528.40 | 1,969.40 | 30.15 | 92.90 | 55 | 132,186 |
| 800×360 | auto | liberation | 8.04 | 8 | 1.00 | 911.84 | 214.30 | 1,663.20 | 3,332.80 | 430.95 | 3,245.50 | 56.25 | 132,984 |
| 360×740 | auto | idle | 6.08 | 25 | 4.11 | 244.15 | 153.90 | 614.20 | 1,349.20 | 5.92 | 23 | 43 | 129,710 |
| 360×740 | auto | liberation | 6.04 | 33 | 5.46 | 180.45 | 43.50 | 505.80 | 1,320.60 | 62.69 | 1,315.30 | 43.48 | 130,206.73 |
| 360×740 | potato | idle | 6.01 | 13 | 2.16 | 436.84 | 162.60 | 1,010.20 | 2,114.50 | 20.44 | 115.40 | 30.92 | 30,460.23 |
| 360×740 | potato | liberation | 6.04 | 21 | 3.48 | 290.11 | 215.70 | 712.20 | 940.30 | 55.67 | 702 | 32.10 | 31,247 |
| 390×844 | auto | idle | 20.03 | 31 | 1.55 | 651.89 | 581.20 | 1,534.20 | 1,622.50 | 21.34 | 84.90 | 41 | 128,646 |
| 390×844 | auto | liberation | 8.14 | 8 | 0.98 | 689.69 | 88.30 | 1,189.70 | 3,142.80 | 350.99 | 2,781.70 | 43.50 | 130,385.50 |
| 1280×720 | auto | idle | 20.03 | 11 | 0.55 | 1,931.34 | 1,769.30 | 2,577.60 | 3,059.60 | 2.92 | 11.30 | 54 | 132,078 |
| 1280×720 | auto | liberation | 9.58 | 2 | 0.21 | 309.70 | 309.70 | 309.70 | 309.70 | 2,540.45 | 5,078.80 | 55 | 132,558 |

## Browser errors and warnings

Grouped viewports carry forward errors from earlier in the same tier session.

- 5 run(s): `pageerror: Cannot read properties of null (reading 'morphAttributes')`

## Completeness

All requested matrix combinations were measured.

See [PERF_AUDIT_v67.md](PERF_AUDIT_v67.md) for the render-path audit and proposed fixes.

## Baseline findings and file integrity

- Potato stayed below 60,000 triangles in every sampled frame. At 740×360, two transient frames used 41 draw calls, one above the 40-call limit.
- Across all five phone viewports, Low, Medium, High, Ultra and automatic quality recorded the same draw-call and triangle averages for each corresponding viewport. The measured rendering pixel ratio was 0.85 in every run except Low FX, which used 0.7.
- Low FX did not reduce triangle counts: for example, 800×360 remained at 55 draw calls and 132,186 triangles.
- After testing, SHA-256 checks confirmed that the original v63, v64, v65, v66 and v67 files in /workspace/cb-repo/game were unchanged.
