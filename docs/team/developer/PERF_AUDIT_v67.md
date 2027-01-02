# Crusade Britain v67 — performance audit

Date: 30 December 2026. Audited file: `/workspace/cb-perf/Crusade_Britain_v67_HUDTidy.readonly.html`, a byte-identical read-only copy of `/workspace/cb-repo/game/Crusade_Britain_v67_HUDTidy.html`.
SHA-256: `84b3f09dcf9e91b53389eb6bbfa037467d15a14541b35660e6e6aa8fdf81d119`.

This is a read-only audit. No new game build was created. All fixes below are proposals for CB Developer to integrate into a new versioned file, at £0. The companion baseline is [PERF_BASELINE_v67.md](PERF_BASELINE_v67.md).

**Timing caveat:** measurements used headless Chrome with SwiftShader software rendering on a heavily loaded shared machine. Frame times and FPS are relative observations only; they are not predictions for a Galaxy reference phone or a desktop GPU.

Line references are 1-based lines in v67. Lines 4498 and 4512 are very long minified lines, so function names are given for those. The v66 → v67 diff only changes titles, HUD text/layout and captions; the core renderer is unchanged.

## 1. Protected areas

CB Developer should leave untouched, per `/workspace/cb-producer/LANES_WAVE1.md`:

- Silence timing, rings and HUD (around 4512), including the shared 8-ring pool `dl`/`gi`.
- Silence cue audio (around 4883), CB66 suppression (29780–29783), core grey→colour restoration (4502–4512, including `Zx`, `uLibAreas[5]`, `vn`, `Hs`), arena markings (5864–5865), and canon dialogue/likenesses.
- The Potato `morphAttributes` issue, which is a separate job and was not investigated or changed here.
- The existing CB Graphics World issue where `CB29Graphics.patchMaterial` (19549–19586) replaces earlier material hooks. It is noted below only as WebGL state context; that lane owns the fix.

No proposal changes audio, AudioContext, music timers or silence cues.

## 2. Measurements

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


### Idle and liberation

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

**Liberation timing note:** the desktop liberation window contained only two frames, and the computed interval between those two frames hides most of the 9.58-second window. Use the whole-window FPS and treat that row as insufficient for comparing visual effects. Some core callbacks during liberation took several seconds; with this level of machine contention, the cause cannot be attributed solely to liberation.

### Runtime counters

| Viewport / tier | Load ms | WebGL draws/frame | Buffer uploads/frame | Program binds/frame | Texture uploads/frame | Canvas 2D draws/frame | DOM mutations/s | Geometries before → after idle | Textures | Programs |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|
| 360×800 / auto | 33,968 | 41 | 7.59 | 19 | 0 | 0.88 | 40.45 | 96 → 126 | 13 | 38 |
| 360×800 / potato | 78,211 | 28.70 | 24.40 | 7.90 | 0 | 0.90 | 18.39 | 213 → 216 | 13 | 32 |
| 360×800 / low | 46,279 | 41 | 7.60 | 17 | 0 | 0.90 | 38.27 | 192 → 200 | 13 | 31 |
| 360×800 / medium | 47,663 | 41 | 8.56 | 19 | 0 | 1 | 37.65 | 172 → 181 | 13 | 39 |
| 360×800 / high | 58,749 | 41 | 8.64 | 19 | 0 | 0.82 | 40.26 | 189 → 200 | 13 | 39 |
| 360×800 / ultra | 43,719 | 41 | 7.43 | 19 | 0 | 0.64 | 40.20 | 184 → 194 | 13 | 39 |
| 360×800 / lowfx | 22,975 | 41 | 7.70 | 19 | 0 | 0.45 | 42.38 | 227 → 242 | 13 | 44 |
| 800×360 / auto | 50,380 | 55 | 17 | 20 | 0 | 0.45 | 44.23 | 167 → 235 | 13 | 39 |
| 800×360 / potato | 78,211 | 37 | 15 | 8 | 0 | 1.13 | 49.00 | 184 → 208 | 13 | 32 |
| 800×360 / low | 46,279 | 55 | 17 | 18 | 0 | 1.29 | 46.60 | 166 → 187 | 13 | 31 |
| 800×360 / medium | 47,663 | 55 | 17 | 20 | 0 | 1.50 | 41.96 | 142 → 168 | 13 | 39 |
| 800×360 / high | 58,749 | 55 | 15.25 | 20 | 0 | 0 | 46.59 | 157 → 183 | 13 | 39 |
| 800×360 / ultra | 43,719 | 55 | 15.60 | 20 | 0 | 0.90 | 51 | 148 → 183 | 13 | 39 |
| 800×360 / lowfx | 22,975 | 55 | 15.50 | 20 | 0 | 0.56 | 55.24 | 170 → 220 | 13 | 44 |
| 740×360 / auto | 33,968 | 55 | 17 | 20 | 0 | 0 | 45.09 | 140 → 164 | 13 | 38 |
| 740×360 / potato | 78,211 | 34.92 | 13.46 | 9 | 0 | 0.69 | 51.08 | 229 → 263 | 13 | 32 |
| 740×360 / low | 46,279 | 55 | 17 | 18 | 0 | 0 | 43.09 | 207 → 225 | 13 | 31 |
| 740×360 / medium | 47,663 | 55 | 14.67 | 20 | 0 | 1.50 | 43.59 | 188 → 206 | 13 | 39 |
| 740×360 / high | 58,749 | 55 | 16.60 | 20 | 0 | 1.80 | 43.12 | 207 → 228 | 13 | 39 |
| 740×360 / ultra | 43,719 | 55 | 15.29 | 20 | 0 | 1.29 | 44.61 | 201 → 219 | 13 | 39 |
| 740×360 / lowfx | 22,975 | 55 | 16.14 | 20 | 0 | 0.64 | 54.47 | 252 → 294 | 13 | 44 |
| 915×412 / auto | 33,968 | 55 | 17 | 20 | 0 | 1 | 47.70 | 170 → 200 | 13 | 38 |
| 915×412 / potato | 78,211 | 35.92 | 11.67 | 9 | 0 | 0.75 | 49.50 | 273 → 302 | 13 | 32 |
| 915×412 / low | 46,279 | 55 | 17 | 18 | 0 | 1.80 | 44.61 | 234 → 252 | 13 | 31 |
| 915×412 / medium | 47,663 | 55 | 17 | 20 | 0 | 0 | 43.36 | 215 → 233 | 13 | 39 |
| 915×412 / high | 58,749 | 55 | 14.60 | 20 | 0 | 0 | 42.62 | 234 → 249 | 13 | 39 |
| 915×412 / ultra | 43,719 | 55 | 15 | 20 | 0 | 1.50 | 44.26 | 228 → 246 | 13 | 39 |
| 915×412 / lowfx | 22,975 | 55 | 16.14 | 20 | 0 | 0.64 | 54.74 | 303 → 345 | 13 | 44 |
| 360×740 / auto | 33,968 | 43 | 7 | 19 | 0 | 0.72 | 42.76 | 208 → 223 | 13 | 38 |
| 360×740 / potato | 78,211 | 30.92 | 14.46 | 8 | 0 | 0.69 | 29.78 | 296 → 311 | 13 | 32 |
| 360×740 / low | 46,279 | 43 | 8.56 | 17 | 0 | 1 | 36.54 | 258 → 267 | 13 | 31 |
| 360×740 / medium | 47,663 | 42 | 8.67 | 19 | 0 | 0.75 | 40.27 | 238 → 250 | 13 | 39 |
| 360×740 / high | 58,749 | 43 | 7.91 | 19 | 0 | 0.82 | 38.21 | 254 → 263 | 13 | 39 |
| 360×740 / ultra | 43,719 | 43 | 7.89 | 19 | 0 | 1 | 37.56 | 251 → 259 | 13 | 39 |
| 360×740 / lowfx | 22,975 | 43 | 6.58 | 19 | 0 | 0.71 | 46 | 352 → 371 | 13 | 44 |
| 390×844 / auto | 44,484 | 41 | 8.35 | 19 | 0 | 0.58 | 38.34 | 100 → 129 | 13 | 38 |
| 1280×720 / auto | 49,544 | 54 | 17 | 20 | 0 | 0.82 | 35.10 | 148 → 189 | 13 | 39 |

The complete viewport × tier matrix, including Potato budget comparisons, is in [PERF_BASELINE_v67.md](PERF_BASELINE_v67.md).

Inclusive CPU-profile samples (nested functions overlap, so these values must not be added):

- a07l-auto.cpuprofile: `kd` (4512): 716 ms, `spawnDest` (4756): 612 ms, `render` (4631): 967 ms, `state` (15476): 463 ms, `hf` (4512): 610 ms.
- desktop-auto.cpuprofile: `kd` (4512): 0 ms, `spawnDest` (4756): 14 ms, `render` (4631): 0 ms, `state` (15476): 5 ms, `hf` (4512): 17 ms.
- reference-auto.cpuprofile: `kd` (4512): 905 ms, `spawnDest` (4756): 954 ms, `render` (4631): 1322 ms, `state` (15476): 500 ms, `hf` (4512): 649 ms.

## 3. Render-path map

### WebGL versus 2D canvas

- The main scene is Three.js r188 WebGL2 on `#c` (canvas line 62; renderer setup line 4498). The bundled renderer rejects WebGL1. The game requests antialias, alpha and stencil off, depth on, `powerPreference: "high-performance"`, and `preserveDrawingBuffer: false`. In this Chrome run the actual context reported `alpha: true`; the bundled Three.js code creates its context with `alpha: true`.
- Canvas 2D is used to generate procedural textures at startup (4498 `_i`, 5275–5297, 5351–5364) and to decode/crop CC0 atlases (13276–13298). The only other DOM canvas observed was the 264×208 minimap `#map22`. It redraws every 12 frames, and only while visible (5989–6014).
- Full-screen CSS overlays sit above the WebGL canvas: day/night `filter` on `#c` (4677–4683), soft-light and screen blend layers, vignette and animated film grain (5656–5663), plus another screen blend layer (5922).

### Draw calls and main loop

- Core loop `hf` (4512) schedules itself with `requestAnimationFrame`, updates simulation with `Gd`, resets renderer counters, then calls `xe.render(ce, zi)`. `renderer.info.autoReset` is false, so counters include everything in that core render. The measured WebGL draw count matched the renderer counters in the initial default runs.
- Static world geometry is merged by material into one mesh per material (4512 `vi`, `_l`, `Kx`). Character figures are built from several merged limb meshes by `pi`/`jx`. One instanced mesh, `Oi`, draws up to 20 blob shadows.
- The directional light has a 1024×1024 shadow map. `shadowMap.autoUpdate = false`; the map is refreshed at startup and when the game starts or Low FX changes (4512, 4513). This avoids rendering shadows every frame.
- Observed default idle rendering was 55 draw calls and 132,186 triangles at 800×360. A large share of triangles comes from map-spanning merged meshes; culling such a mesh is ineffective when only part of it is on screen.
- Three point clouds exist: 24 lamp halos, 360 burst particles and 900 rain particles. These and the sky dome disable frustum culling. A separate merged mesh supplies 260 rain streaks (5913–5917).

### Ground and ground cache

- `Ue` (4512) creates a horizontal plane for each road, pavement or grass patch. The planes are merged at startup with the other static geometry of the same material and given disabled automatic matrix updates.
- Ground images are generated once into offscreen 2D canvases and uploaded as repeating textures. CB21 creates albedo, height, roughness and normal atlases at startup (5346–5364). CB28CC0 asynchronously replaces those texture images with decoded scans (13360–13376).
- **There is no separate cached image of the rendered ground or camera view.** The existing cache is static GPU geometry plus reusable textures.
- Texture invalidation occurs when texture mode changes, when CC0 decoding completes, or when CB28's 1,500 ms scan finds newly applicable materials (13391–13408, 7597–7624). Liberation changes uniform values and material/mesh visibility; it does not repaint the ground textures. Resizing changes the drawing buffer but does not invalidate ground textures.
- Potato builds a different representation: spatial chunks with three LOD levels. It checks every 250 ms and rescans sources every 2,000 ms (13522, 14261–14324, 14368–14377). Its comments describe rebuilding when sources change, including a liberation colour swap.

### Particles

- Core burst particles use preallocated Float32Arrays: `Qr=360`, positions `Bi`, velocities `ss`, lifetimes `ih`, and one Points object `nf` (4512).
- `os` advances a circular cursor and overwrites the oldest slot when wrapping. It therefore has a hard memory cap and no per-particle object allocation. Hits emit 8–16 particles, deaths 26, and one skill emits 30.
- Rain uses 900 preallocated points, reduced to 380 by Low FX. The separate 260-streak rain mesh moves as a whole (5904–5917).
- Other pools: 10 projectiles, 8 telegraph/effect rings, 16 floating DOM labels and 14 enemy health bars.
- Both rain and burst-particle position buffers are marked for upload every frame, including when no burst particle is alive.
- Liberation itself sets area targets and saves state (`Hs`, 4512). The visible liberation wave is primarily the shader transition and a single expanding ring (5717–5748), not an uncapped burst of particles. The liberation measurement therefore should not be read as a maximum-particle stress test.

### Per-frame allocations

- `Gd`: `M.skCd.map(...)` creates a new cooldown array; each visible living enemy gets a new emissive colour object in `a_`; a new Matrix4 is created for blob shadows; each of 8 banner meshes creates a colour object on every update; `kd` returns a new object for each projection.
- `CB18.state()` filters the enemy array and creates objects; `CB18.liberation()` creates an object and entries (4513). Overlays call these repeatedly.
- Every 300 ms, `hf` copies and sorts up to 240 frame-time samples for the HUD.
- Timer callbacks in overlays allocate additional geometry and data, described below.

### Animation loops, frame timing and timers

- Up to 16 overlay animation callbacks ran alongside each core frame in the measured default session (15 named `frame` and 1 `loop`). Several are conditional and return immediately when outside an interior or unloaded district.
- Overlay callbacks run after the core callback that was registered first. Consequently, some camera and animation changes appear on the following rendered frame; interior code explicitly relies on this ordering (15318–15326).
- Simulation delta is capped at 0.05 s, so very slow frames make simulation run slower than real time. Liberation uses a separate raw delta capped at 0.5 s.
- If the document is hidden, `hf` skips simulation and rendering but continues scheduling animation frames.
- The portrait media query shows an opaque "Landscape only" overlay (57–59). The core loop does not stop rendering underneath it.
- 18 intervals were active in the first landscape gameplay session. Important ones: 120 ms interior polling (18288), 150 ms interior polling (15498), 150 ms district watcher (29666), 160 ms cutscene sync (6340), 180 ms quest HUD (4693), 180 ms area polling (9265), 220 ms sandbox (4867), 250 ms HUD (7160), 250 ms Potato (14377), 600 ms settings injection (8096), and 1,500 ms CC0 scan (13402). Audio also owns timers; leave those unchanged.

### Device pixel ratio and resizing

- Initial core pixel ratio is 0.85. The core steps are `[0.7, 0.85, 1, 1.15, 1.25]`. Normal resolution is `min(step, devicePixelRatio, 1.25)`; Low FX forces 0.7 (4498 `Ut`, `Ys`). **v67 already clamps resolution; it does not render at native DPR 2 or 3.**
- Adaptive control `Xx` lowers resolution when EMA frame time exceeds 28 ms for more than 2 seconds, and raises it only when EMA is below 14 ms for more than 5 seconds. It uses the capped simulation delta for these accumulators.
- At a stable 60 Hz (16.7 ms), an EMA of 16–17 ms normally satisfies neither threshold. The controller can therefore remain at its initial 0.85 even on a device that comfortably holds 60 FPS.
- Each adaptive change writes settings to localStorage synchronously (`Qc`).
- A separate tier system defines potato, low, medium, high and ultra (7882–8032). Its dynamic-resolution controller ignores frame intervals over 250 ms. It is not attached to the renderer by default, and manual tier application can set a scale without clamping to device DPR or Low FX.
- `resize` immediately calls `Ys`; `orientationchange` calls it again after 60 ms. There is no debounce or equality check, and even an unchanged resize calls `setSize` and updates camera projection.

### DOM/HUD

- Core HUD text and health bars update slightly more than three times per second through `an` (4512). Floating labels and enemy health bars write `left`, `top`, display and opacity during each frame while active.
- The 180 ms quest timer rebuilds tracker `innerHTML` and rewrites objective text (4631–4653, 4693). The sandbox timer rewrites its HUD every 220 ms (4853–4867). The area pill rewrites its text continuously (8956–8966).

## 4. Top hotspots

1. **Destructible props rebuilt continuously, with undisposed GPU geometry — 4738–4766, 4867.** Every 220 ms, up to 10 destructibles are removed and rebuilt. `unmesh` only removes the mesh from the scene. That is up to about 45 new geometries per second. In the 800×360 run, `renderer.info.memory.geometries` rose from 167 to 235 during the 20-second idle window; on desktop it rose from 148 to 189.
2. **Scene triangle and fragment load; tiers only partly control the renderer — 4512, 7882–8032, 13446–14382.** Normal rendering submits roughly 129k–132k lit, textured triangles while idle. Only Potato has the dedicated mesh LOD overlay. The default detected tier and other tiers do not attach the tier resolution controller.
3. **Repeated interior budget construction — 14959–14977, 15471–15481, 17963–17974, 18122–18133.** `CB28Interiors.state()` calls `budget()`, which calls `buildRoom(1)` to regenerate the room layout each time. Other interior polling requests this state even outdoors.
4. **Software-heavy rendering and duplicated weather/compositing.** The measured core callback was often much shorter than the interval between frames, indicating substantial time outside that callback, including rasterisation, compositing and contention. Two rain systems and several full-screen blended CSS layers add work. This audit did not run an ablation test to isolate each layer.
5. **Repeated HUD writes and polling — 4631–4693, 4853–4867, 8956–8966.** Most observed DOM mutations came from these timers. The profile also recorded time in `kd` projection (4512).
6. **Portrait rendering behind an opaque overlay — 57–59, 4512 `hf`.** The user cannot see the game, but the scene continues to render.

## 5. Ranked fixes

Impact estimates below are engineering judgements, not measured improvements. Names in sketches are the existing minified core names and must be preserved or mapped by CB Developer.

### 1. Reuse destructible meshes and dispose removed geometry

**Impact:** very high for sustained mobile play; removes a recurring CPU spike and GPU memory growth. **Risk:** low to medium, because Potato scans and manages scene meshes. **Effort:** low.

```js
// 4739: remove and release only geometry owned by this sandbox mesh.
function unmesh(m) {
  if (!m) return;
  window.CB19.scene.remove(m);
  if (m.geometry) m.geometry.dispose(); // do not dispose shared hero material
}

// 4756: retain existing destruction/respawn bookkeeping, then:
var hurt = st.hp < d.hp;
if (st.mesh && st.renderedHurt === hurt) return;
unmesh(st.mesh);
st.mesh = mesh(destParts(d.kind, hurt), d.x, d.z, d.kind === "sign" ? 0 : .4);
st.renderedHurt = hurt;
```

Before integrating, check that Potato's managed records release references to disposed meshes. Do not dispose or alter materials.

### 2. Rebuild ground representation only when needed; retain texture caches

**Impact:** high for triangle count; secondary benefit for loading and memory. **Risk:** medium to high because ground selection, district switching and Potato LOD overlap. **Effort:** high.

Keep using static geometry: a full-screen cached ground image would be invalidated by almost every 3D camera movement and would add memory use. For Medium and Low, split only the default static ground/world meshes into spatial chunks, sharing the original materials.

```js
// Separate performance path; coordinate with the Potato work.
// At district build time, partition static triangle data into 48 m cells
// by material, preserving all vertex attributes and original materials.
const groundCache = new Map(); // key: district + ":" + geometry revision

function getGround(district, revision) {
  const key = district + ":" + revision;
  if (!groundCache.has(key)) {
    const chunks = buildStaticChunks(district, 48);
    for (const chunk of chunks) {
      chunk.geometry.computeBoundingSphere();
      chunk.updateMatrix();
      chunk.matrixAutoUpdate = false;
    }
    groundCache.set(key, chunks);
  }
  return groundCache.get(key);
}

function invalidateGround(district) {
  for (const [key, chunks] of groundCache) {
    if (!key.startsWith(district + ":")) continue;
    for (const chunk of chunks) {
      chunk.removeFromParent();
      chunk.geometry.dispose(); // retain shared materials
    }
    groundCache.delete(key);
  }
}
```

The arena marking lines (5864–5865) must remain unchanged; preserve their geometry and vertex data when building chunks.
For texture memory, release temporary atlas canvases only after confirming that CB21 material identification and texture restoration no longer need them. Keep the backing images of live textures so Three.js can restore them after context loss. Replace the 1,500 ms full material scan with an immediate pass when a district or texture mode changes, or skip the scan unless a material revision changed.

An optional top-down texture cache is useful only if future districts draw large numbers of separate ground decals. In that case, use a bounded LRU of perhaps 4–8 tiles on mobile, regenerate a tile only after a static decal or texture change, and let the existing shader apply liberation at render time.

### 3. Unify resolution control and clamp mobile DPR

**Impact:** high if tiers currently exceed the intended resolution; otherwise medium, by preventing conflicts and unnecessary reallocations. **Risk:** low to medium. **Effort:** low to medium.

Since the core already caps rendering at 1.25, clamping DPR 3 will not by itself save much in default v67. The useful change is one controller with consistent limits.

```js
// Single owner in core Ys(), line 4498.
function targetPixelRatio() {
  const dpr = window.devicePixelRatio || 1;
  const mobile = matchMedia("(pointer: coarse)").matches;
  if (Ut.lowFx) return Math.min(dpr, 0.7);
  const active = window.CB26Systems?.tiers.state().active;
  const cap = mobile ? 1 : 1.25;
  const tierCap = active === "potato" ? 0.75 :
                  active === "low" ? 0.85 :
                  active === "high" || active === "ultra" ? 1.25 : cap;
  return Math.max(0.5, Math.min(dpr, Ut.steps[Ut.idx], tierCap,
                               mobile ? Math.min(cap, tierCap) : tierCap));
}

let lastW = 0, lastH = 0, lastPR = 0, resizeQueued = false;
function applyResolution(force = false) {
  const w = Math.max(1, innerWidth), h = Math.max(1, innerHeight);
  const pr = targetPixelRatio();
  if (!force && w === lastW && h === lastH && pr === lastPR) return;
  lastW = w; lastH = h; lastPR = pr;
  xe.setPixelRatio(pr);
  xe.setSize(w, h, false);
  zi.aspect = w / h;
  zi.updateProjectionMatrix();
}
addEventListener("resize", () => {
  if (resizeQueued) return;
  resizeQueued = true;
  requestAnimationFrame(() => { resizeQueued = false; applyResolution(); });
});
```

Preserve the existing label updates and rain draw-range changes from `Ys`. Route tier `applyScale` (7968–7978) through this single owner instead of writing renderer size independently. If a mobile device is stable at 60 Hz, allow gradual resolution increases when frame time remains near 16.7 ms and no severe frames occur. Use real elapsed time for controller duration, while leaving gameplay timing unchanged. Persist settings only for user changes, or debounce automatic writes.

Suggested mobile limits: Potato 0.6–0.75, Low 0.75–0.85, Medium 0.85–1.0. Confirm that applying these values improves relative performance before shipping.

### 4. Add tier-specific caps to particles and reduce buffer uploads

**Impact:** medium, mainly fill rate and vertex uploads. **Risk:** low if limited to decorative burst particles and rain. **Effort:** low.

The core system is already pooled and capped. Do not change the ring pool used by Silence telegraphs.

```js
// Decorative burst particles only. Keep existing 360-slot storage.
const decorativeCap = Ut.lowFx || tier === "potato" ? 120 :
                      tier === "low" ? 200 : 360;

// On spawn in os(): choose a cap, scale decorative count by tier.
// Use a separate cursor-free scan so lowering the cap remains safe.
function emitDecorative(spawnOne, count) {
  const scaled = Math.ceil(count * decorativeCap / 360);
  for (let k = 0; k < scaled; k++) {
    let slot = -1;
    for (let j = 0; j < decorativeCap; j++) {
      if (ih[j] <= 0) { slot = j; break; }
    }
    if (slot < 0) break;       // drop excess decorative particles
    spawnOne(slot);
  }
}

// Run after the existing particle update.
let liveParticles = 0;
for (let j = 0; j < Qr; j++) {
  if (j >= decorativeCap && ih[j] > 0) {
    ih[j] = 0;
    Bi[j * 3 + 1] = -10;
    particleDirty = true;
  }
  if (ih[j] > 0) liveParticles++;
}
if (liveParticles > 0 || hadLiveParticles || particleDirty) {
  fh.attributes.position.needsUpdate = true;
}
nf.visible = liveParticles > 0;
hadLiveParticles = liveParticles > 0;
particleDirty = false;
```

Declare `hadLiveParticles = true` and `particleDirty = false` once outside the frame loop. Initial particle positions are at the origin in the current build; hide dead particles as part of initialisation if changing this flag. Upload only the used rain range as an additional optimisation. Potato already disables rain.

The sketch changes behaviour when the pool is full: it drops new decorative particles instead of overwriting old ones, and reduces the number emitted per burst. Neither change should affect hit detection or telegraph rings.

### 5. Clean up WebGL context and resource ownership

**Impact:** medium for memory pressure and recovery after mobile context loss. **Risk:** low to medium. **Effort:** low to medium.

```js
// 7909–7918: release the temporary capability-probe context.
var gl = cv.getContext("webgl2");
try {
  if (gl) {
    env.webgl2 = true;
    env.maxTexture = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    var ext = gl.getExtension("WEBGL_debug_renderer_info");
    if (ext) env.renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || "");
  }
} finally {
  var lose = gl && gl.getExtension("WEBGL_lose_context");
  if (lose) lose.loseContext();
}

// Add only rendering guards to the main loop.
var graphicsLost = false;
$r.addEventListener("webglcontextlost", function (e) {
  e.preventDefault();
  graphicsLost = true;
});
$r.addEventListener("webglcontextrestored", function () {
  graphicsLost = false;
  xe.shadowMap.needsUpdate = true;
  applyResolution(true);
});
// In hf(), skip xe.render while graphicsLost.

// Mark frequently changing particle buffers as dynamic once, at creation.
// 35048 is WebGL DYNAMIC_DRAW / THREE.DynamicDrawUsage.
fh.attributes.position.setUsage(35048);
Xs.geometry.attributes.position.setUsage(35048);
```

Three.js already listens for context loss and restores its own resources; test the additional guard against that library behaviour. The probe is a one-time startup context, so releasing it is a small cleanup, not the main frame-time issue.

Materials are rendered through Three.js; no overlay was found issuing unmanaged raw WebGL draws. Do not add manual raw GL state changes. Avoid toggling `material.needsUpdate` unless a shader feature changed. Any change to shader-hook chaining belongs to CB Graphics World. Keep `preserveDrawingBuffer: false` and existing antialiasing settings.

### 6. Cache interior status and budget data

**Impact:** medium. **Risk:** low. **Effort:** low.

```js
// 14959–14977
let fixedBudget = null;
function defaultBudget() {
  if (!fixedBudget) fixedBudget = budget();
  return fixedBudget;
}
// Return a copy if callers may mutate the result.
budget: { ...defaultBudget() }

// Expose a cheap read-only accessor and use it in polling.
isInside: function () { return live.inside; }
```

Integrate the accessor into the existing exported object; do not add duplicate properties. Cache dynamic room layouts by their actual layout/liberation revision rather than assuming every room is static.

### 7. Stop or greatly reduce rendering while portrait overlay is visible

**Impact:** high for battery and heat in portrait; no improvement to active landscape play. **Risk:** medium because pausing simulation is a gameplay decision. **Effort:** low.

```js
// Rendering only; coordinate any gameplay pause with CB Developer.
const portraitQuery = matchMedia("(orientation: portrait)");
let portraitCovered = portraitQuery.matches;
let redrawBehindGate = true;
portraitQuery.addEventListener("change", () => {
  portraitCovered = portraitQuery.matches;
  redrawBehindGate = true;
});
// Replace only the core xe.render(ce, zi) call:
if (!portraitCovered || redrawBehindGate) {
  xe.render(ce, zi);
  redrawBehindGate = false;
}
```

Set `redrawBehindGate` after resizing as well.

Coordinate the portrait gate with CB Graphics HUD, which owns its layout. Baseline tests of later builds should record whether this skip is enabled, because Portrait rows would otherwise no longer measure active rendering.

### 8. Write HUD values only when they change

**Impact:** medium-low. **Risk:** low when restricted to the named non-Silence elements. **Effort:** low.

```js
const hudLast = new WeakMap();
function setTextIfChanged(el, value) {
  value = String(value);
  if (hudLast.get(el) === value) return;
  hudLast.set(el, value);
  el.textContent = value;
}
// 4644, objective
setTextIfChanged(o2, q.title + ": " + st.label);

// 4640–4643: cache the complete tracker string.
const html = buildTrackerHtml();
if (tracker._lastHtml !== html) {
  tracker.innerHTML = html;
  tracker._lastHtml = html;
}
```

Apply only to quest tracker, quest marker distance, objective, sandbox scrap HUD and area pill. If another component writes the same element, compare against the actual current text instead of a stale cache. Leave `an()`, buffs and Silence HUD unchanged. Coordinate visual HUD changes with CB Graphics HUD.

### 9. Reuse small per-frame math objects and optionally simplify mobile compositing

**Impact:** low to medium. **Risk:** low for scoped allocations; visual risk for compositing. **Effort:** low to medium.

```js
for (let i = 0; i < M.skCd.length; i++)
  M.skCd[i] = Math.max(0, M.skCd[i] - n);

const shadowScratch = new ee(); // create once outside Gd
// use shadowScratch inside Gd instead of allocating a Matrix4 each frame

// In a_(), existing material colour only:
if (n.flash > 0) e.mat.emissive.setHex(7807505);
else e.mat.emissive.setHex(0);
```

Verify that enemy materials do not share their emissive colour objects before changing assignment to mutation.

For Potato/Low mobile, consider disabling the animated film grain and reducing duplicate full-screen blend layers after a visual comparison with CB Graphics. Measure each change separately on the same device.

## 6. Suggested acceptance checks

- Rerun the same viewports and tiers on the new version, preferably on a less loaded machine and on a real reference phone.
- For Potato, require no more than 40 draw calls and 60,000 triangles.
- Confirm geometry count remains stable over at least 60 seconds of idle play, including destruction and respawn of props.
- Rotate and resize repeatedly; confirm drawing-buffer dimensions and preserved Low FX settings.
- Check that CB Graphics World's liberation acceptance test still passes, and that all protected Silence and audio behaviour remains unchanged.

## 7. File integrity

After testing, SHA-256 checks confirmed that original builds v63–v67 in /workspace/cb-repo/game were unchanged. The test copy remained read-only and byte-identical to v67.
