# Crusade Britain v18 — Three.js Phone Performance Guide

For the implementer. Companion to `PERF_CHECKLIST.md` (budgets there are law;
this file is how to hit them in Three.js specifically, with paste-ready code).
Target: Neil's Galaxy A07 class — Helio G99, Mali-G57 MC2, 720×1600, 90Hz.
Goal: stable 30fps floor (33.3ms), 60fps stretch (16.7ms). £0/free only.
Neil is boss; nothing here publishes anything.

Context: the raw-WebGL2 Engine Proof hit ~19k tris but **185 draw calls**
(budget ≤60), figures alone ~90 calls. Three.js does not fix that by itself —
it makes it *easier to cause* (one `Mesh` = one call, plus shadow pass).
The whole game below is: **few materials, few meshes, instanced/merged
everything, frozen shadows, capped pixels.**

---

## 1. Inlining Three.js into one HTML file — size & the core-split trap

Current Three.js is r187/r188 (Dec 2026). Sizes, measured by others with
esbuild in Nov–Dec 2026 and consistent across sources:

| Build | Minified | Gzip |
|---|---|---|
| Full `three.module.min.js` (+ core, see below) | ~690–725 KB | ~180–210 KB |
| Tree-shaken bundle, minimal lit scene | ~535–556 KB | ~135–140 KB |
| Tree-shaken + our addons (merge utils, GLTF loader) | ~560–620 KB est. | ~145–160 KB est. |

**Trap:** since the r16x series the npm build is split — `three.module.min.js`
imports `./three.core.min.js`. Pasting just the module file into the HTML
gives a broken import on Neil's phone. Three ways round it, in order:

1. **Bundle at build time (recommended).** Keep game source as a module,
   bundle game + Three.js + only the addons used into one minified script,
   inline that into the single HTML. Free: esbuild.
   ```bash
   npx esbuild src/main.js --bundle --minify --format=iife \
     --target=es2020 --outfile=build/game.bundle.js
   # then inline build/game.bundle.js into the HTML template <script> tag
   ```
   Tree-shaking only works with named imports (`import { Scene, Mesh } from
   'three'`), never `import * as THREE` if size matters — though with
   `* as THREE` esbuild still drops a lot if you don't pass the namespace
   around. Named imports are the safe habit. Pin the version
   (`three@0.187.0` in package.json); Three.js breaks APIs between numbered
   releases (no semver), so never float "latest".
2. **Inline both files + import map with blob/data URLs.** Works, ugly,
   ~700KB uncompressed in the HTML, no tree-shaking. Only if no build step.
3. **CDN import map.** Smallest HTML, but fails offline/installed, version
   can drift, first load depends on network. Reject for Neil's phone proof;
   the single-file pattern (Vortex Surf) is proven with him.

Size reality check: inlined, the HTML grows by the *minified* size
(~550–700KB), not the gzip size — gzip only helps if the host serves it
compressed (GitHub Pages does). Parse/compile of ~600KB JS on a Helio G99
is a few hundred ms; acceptable behind the launch gate, but don't add
addons casually. Known expensive addons to avoid on Low:

- `EffectComposer` + passes (bloom etc.) — size + HalfFloat render targets
  + extra full-screen passes. Use built-in tone mapping instead (§2).
- `KTX2Loader` — needs the Basis transcoder (JS+WASM, several hundred KB)
  inlined too. Worth it only when texture VRAM actually bites (§5).
- `GLTFLoader` — fine if we ship glTF characters; skip if procedural.
- WebGPU build (`three.webgpu.min.js`, ~800KB min, +~90KB gzip over
  WebGL) — **no**. Mali-G57 Chrome WebGPU support/perf is not the safe
  path; `WebGLRenderer` (WebGL2) only.

Keep the MIT licence notice comment in the bundle (`--legal-comments=inline`
in esbuild) — £0 doesn't mean no attribution.

---

## 2. Renderer setup (paste-ready)

```js
import { WebGLRenderer, ACESFilmicToneMapping, SRGBColorSpace,
         PCFShadowMap } from 'three';

const renderer = new WebGLRenderer({
  canvas,
  antialias: false,          // Low/Medium: rely on render scale (checklist).
                             // A/B test true @ scale 1.0 vs false @ 1.25 on
                             // Neil's phone — Mali MSAA is tile-local and
                             // *can* be cheap, but Chrome's default-
                             // framebuffer resolve on Android often isn't.
  alpha: false,              // opaque canvas: lets compositor skip blending
  stencil: false,            // we never use stencil; don't pay for the buffer
  depth: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: false, // true forces a copy every frame; never
  failIfMajorPerformanceCaveat: false,
});
renderer.outputColorSpace = SRGBColorSpace;   // default in modern three; say it
renderer.toneMapping = ACESFilmicToneMapping; // FREE grade in the material
renderer.toneMappingExposure = 1.1;           // shaders — no post pass needed
renderer.shadowMap.enabled = true;            // tier-dependent, §6
renderer.shadowMap.type = PCFShadowMap;       // NOT PCFSoft (extra taps),
                                              // NOT VSM (extra blur passes)
renderer.info.autoReset = false;              // we reset manually so the
                                              // counter sees shadow+main (§9)
renderer.sortObjects = true;                  // keep: transparent sorting
                                              // needs it; opaque sort is cheap
                                              // at our object counts
```

Notes that bite people:

- **No `logarithmicDepthBuffer`** — it writes `gl_FragDepth`, kills
  early-Z on Mali, costs real fps. Set camera near/far tight instead
  (near 0.3, far = fog cull distance, e.g. 120) for depth precision.
- **Lights are physical now** (r155+, `useLegacyLights` gone). Directional
  intensity ~2.5–3.5 with ACES; point lights need big intensities
  (candela) and `decay = 2` default — a lamp at intensity 1 is invisible.
  Test values on device, don't copy pre-r155 tutorials.
- `renderer.setAnimationLoop` or rAF both fine; pause on
  `visibilitychange` hidden, cap dt at 50ms, fixed-timestep update
  decoupled from render (checklist). On resume, reset the clock so the
  dynamic-resolution logic doesn't see a 5-second "frame".
- Warm up behind the launch gate: `renderer.compile(scene, camera)` and
  `renderer.initTexture(tex)` for every texture, then render one frame
  off-screen. Shader compile hitches mid-street read as "laggy game".

---

## 3. Draw-call ledger — design the scene to ≤60

`renderer.info.render.calls` counts **everything**, shadow pass included.
Budget the street scene on paper first, e.g.:

| Item | Calls |
|---|---|
| Sky dome / backdrop | 1 |
| Ground + road (merged, atlas) | 2 |
| Merged street chunks (kerbs, walls, porches, markings) | ~6 |
| Houses: InstancedMesh per variant (4 variants) | 4 |
| Instanced props: chimneys, bays, hedges, bins, lamps, fences, cars, dishes | ~10 |
| Decals / light pools (merged, transparent) | 1–2 |
| Lamp glow sprites (one InstancedMesh/Points) | 1 |
| Rain (one Points) | 1 |
| Hero (1 skinned mesh, 1 material) + blob shadow | 2 |
| Shamblers ×5 (1 skinned mesh each) + blobs merged | 6 |
| **Main pass subtotal** | **~34** |
| Shadow pass (only casters: house instances + chunks) | ~10–15 |
| **Total** | **~45–50 ✅** |

Rules that keep it there:

- **One material per atlas.** Material *array* on a mesh = one call per
  group. Never use geometry groups for multi-material houses; UV into the
  atlas instead.
- `transparent: true` + `side: DoubleSide` draws the mesh **twice**
  (back then front faces) unless `material.forceSinglePass = true`.
  Avoid DoubleSide generally; fix winding in the geometry.
- `MeshPhysicalMaterial` with `transmission > 0` re-renders the whole
  opaque scene into a transmission buffer. Never on this GPU. Fake glass
  with envmap-ish emissive/specular streaks.
- Characters: articulated box-limb figures are how the proof reached ~90
  calls for figures. One `SkinnedMesh` + one material per character = 1
  call. If procedural limbs must stay, merge each limb chain per material
  and cap shambler count — or accept fewer, better shamblers.

---

## 4. Instancing & merging

### InstancedMesh — repeats (houses, props)

```js
import { InstancedMesh, Matrix4, Color, StaticDrawUsage } from 'three';

const houses = new InstancedMesh(houseGeo, atlasMat, placements.length);
const m = new Matrix4(), c = new Color();
placements.forEach((p, i) => {
  m.makeRotationY(p.rotY).setPosition(p.x, 0, p.z);
  houses.setMatrixAt(i, m);
  // Sporadic, not uniform (Neil's taste): per-instance tint variation
  c.setHSL(0.05 + rand() * 0.02, 0.25, 0.5 + (rand() - 0.5) * 0.12);
  houses.setColorAt(i, c);
});
houses.instanceMatrix.setUsage(StaticDrawUsage); // default; say it anyway
houses.instanceMatrix.needsUpdate = true;
if (houses.instanceColor) houses.instanceColor.needsUpdate = true;
houses.castShadow = true;      // whole set = 1 shadow call
houses.receiveShadow = true;
houses.computeBoundingSphere(); // else frustum culling uses geometry bounds
                                // and instances vanish at screen edge.
                                // (Or frustumCulled = false for street-wide sets.)
scene.add(houses);
```

- `setColorAt` before first render creates `instanceColor`; adding it
  later changes the shader program → recompile hitch. Decide up front.
- Dynamic instances (rain splashes, debris): `DynamicDrawUsage`, update
  matrices, set `needsUpdate` **only when changed** — it re-uploads the
  whole buffer. Partial updates: `instanceMatrix.addUpdateRange(start,
  count)` (r159+) if only a few moved.
- Reduce drawn count cheaply: `houses.count = n` (≤ allocated).
- One InstancedMesh per house *variant*; variants share the atlas material
  so program switches stay at zero.

### Merging — static, unique geometry per chunk

```js
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// parts: array of BufferGeometry, already transformed into chunk space,
// ALL with identical attributes (position/normal/uv [+color]) and index-ness.
const chunkGeo = mergeGeometries(parts, false); // false = no groups = 1 call
const chunk = new Mesh(chunkGeo, atlasMat);
chunk.matrixAutoUpdate = false;  // static: skip per-frame matrix compose
chunk.updateMatrix();
```

- Attribute mismatch (one part has `uv2`/`color`, another doesn't) makes
  `mergeGeometries` return `null` — normalise attributes before merging,
  delete what you don't use. Bake AO/tint into vertex `color` and set
  `material.vertexColors = true` — free variation, no extra textures.
- Merge **per 20–30m chunk**, never whole street: one merged mesh culls
  all-or-nothing and always enters the shadow pass. Chunks + fog cull
  distance = free perf. Toggle `chunk.visible` by distance to hero.
- Same for every static object: `matrixAutoUpdate = false` after placing.
  Hundreds of objects × matrix compose is real CPU on a G99.

### BatchedMesh — probably skip in v18

`BatchedMesh` (r159+) packs *different* geometries sharing one material
into one multi-draw. Tempting for props, but: per-object frustum culling
and sorting run on CPU every frame (`perObjectFrustumCulled`,
`sortObjects` — set the latter `false` for opaque), and where
`WEBGL_multi_draw` is missing it degrades to a draw per instance anyway.
Merged chunks + InstancedMesh are deterministic on Mali. Revisit only if
unique-prop count explodes.

### LOD

`THREE.LOD` with 2–3 levels for houses/props if geometry is authored that
way; switch distances earlier on Low (tier table §8). `lod.autoUpdate`
costs a distance check per LOD per frame — fine at our counts, or update
LODs at 5Hz manually. Characters: single LOD, cap tris (checklist).

---

## 5. Texture budgets

VRAM math (RGBA8 + mipmaps ≈ w×h×4×1.33), regardless of file size —
a 40KB WebP still costs full VRAM once decoded:

| Size | VRAM |
|---|---|
| 512² | ~1.4 MB |
| 1024² | ~5.6 MB |
| 2048² | ~22 MB ← one texture eats a third of the 64MB budget |

Street-scene allocation (≤8 bound, ≤~64MB): 1×1024 atlas (brick/roof/
door/window/hedge) + 1×1024 ground/road + 1×512 normal (brick/wet road,
High/Medium only) + 1×512 character atlas + 1×256 glow/rain sprite +
shadow map 512²/1024² depth (~1–4MB) ≈ **~15MB**. Huge headroom — spend
it on the atlas quality, not on more textures.

```js
function prepTexture(tex, { srgb = true } = {}) {
  tex.colorSpace = srgb ? SRGBColorSpace : NoColorSpace; // diffuse=SRGB,
                                  // normal/rough/AO = NoColorSpace. Wrong
                                  // one = washed-out or double-dark art.
  tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  tex.generateMipmaps = true;                    // default; keep ON
  tex.minFilter = LinearMipmapLinearFilter;      // default; keep
  tex.wrapS = tex.wrapT = RepeatWrapping;        // atlas: ClampToEdge +
                                  // padded UV islands to stop bleeding
  return tex;
}
```

- Atlas UV islands need padding (≥8px at 1024, more if mips go deep) or
  brick bleeds into door frames at distance. This is the #1 atlas bug.
- Format: WebP/JPEG inlined as data-URL or separate file; decode cost at
  load only. KTX2/Basis (ASTC/ETC2 on Mali-G57) cuts VRAM 4–8× but adds
  the transcoder to the bundle (§1) — defer until a scene actually
  pressures 64MB. At ~15MB we are nowhere near.
- Materials: `MeshLambertMaterial` (per-fragment in modern three, cheap) or
  `MeshStandardMaterial` with roughness/metalness as *uniforms*, no maps,
  for most things; full PBR maps only hero/near ground. Every extra map
  is a texture sample per fragment — Mali is bandwidth-bound (§7).
  `flatShading: true` costs derivative instructions; use real normals.
- Environment: a PMREM env map makes Standard material look 10× better
  and costs a texture sample + IBL math per fragment. If used: tiny
  (64–128px equirect → PMREM), `scene.environment` set once, never
  reassigned per frame (program recompile). A/B it on device; hemisphere
  light + baked AO may sell the same street for free.

---

## 6. Shadow config — freeze them

Houses/street are static; the sun doesn't move. So the correct number of
shadow-map renders per frame is **zero** after the first:

```js
renderer.shadowMap.autoUpdate = false;   // render once, reuse forever
renderer.shadowMap.needsUpdate = true;   // request that one render
// Re-request only when: tier changes, sun moves, a caster is added/removed,
// or hero crosses into a new chunk if the shadow camera follows the hero.
```

Characters get blob shadows (merged transparent quads, 1 call) — they
don't cast into the frozen map, so nothing dynamic needs it. This deletes
the entire shadow pass from the per-frame budget in §3. If a dynamic map
is ever needed (moving sun), update every 2nd–3rd frame, same mechanism.

```js
const sun = new DirectionalLight(0xffe0b3, 3.0);
sun.castShadow = true;
sun.shadow.mapSize.set(tier.shadow, tier.shadow); // 512 Low / 1024 High
const sc = sun.shadow.camera;      // TIGHT frustum = sharper + cheaper
sc.left = -35; sc.right = 35; sc.top = 35; sc.bottom = -35;
sc.near = 5; sc.far = 90;
sc.updateProjectionMatrix();
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.03;      // fixes acne on brick without peter-panning
sun.shadow.radius = 2;             // PCF blur radius (ignored by PCFSoft)
```

- Casters: houses + merged chunks only. `castShadow = false` on small
  props, rain, sprites, characters (blobs instead). Receivers: ground,
  road, house walls. Every receiver pays shadow-sample cost per fragment.
- **Never** shadow-casting point/spot lights on Mali-G57: point = 6 cube
  face renders of all casters. Lamps = emissive + additive sprite +
  ground light-pool decal (checklist).
- Changing `mapSize` at runtime: dispose `sun.shadow.map` and set it
  `null`, else the old target lingers. Tier changes do this (§8).

---

## 7. Mali-G57 pitfalls (the tile-GPU list)

Mali renders in 16×16 tiles, on-chip; **memory bandwidth, not ALU, is the
wall**. Consequences, worst first:

1. **Overdraw / big transparencies.** Rain + fog + glow covering the
   screen = every covered pixel shaded repeatedly. Keep total transparent
   coverage <~30% of screen (checklist). Small sprites, `depthWrite:
   false`, no full-screen fog quad (use `scene.fog` — it's per-fragment
   math in materials that already shade those pixels, nearly free).
2. **Render-target switches flush tiles to DRAM.** Each post pass,
   transmission buffer, or reflection target is a full-screen write+read.
   One combined grade pass max on High; built-in ACES (§2) on Low/Med.
   If a composer is used, its targets default to HalfFloat (r152+) —
   double bandwidth; set `UnsignedByteType` unless HDR is truly needed.
3. **`discard` / alphaTest** breaks early-Z hidden-surface rejection —
   fragments get shaded that depth would have culled. Hedge/foliage
   alpha-cutout is the usual offender: prefer modelled low-poly hedges
   (we already instance them) or keep alphaTest geometry small on screen.
4. **Precision.** Mali does true 16-bit `mediump` at up to 2× throughput.
   Three.js defaults fragment precision to `highp`. For simple custom
   shaders (rain, glow, grade) set `material.precision = 'mediump'`.
   Don't force it on standard materials — world-space math in mediump
   bands/wobbles at street scale. Test per material.
5. **Texture samples per fragment.** Diffuse+normal+rough+AO+env+shadow
   = 6 samples × every pixel. Bake AO into vertex colour/diffuse, drop
   roughness maps on Low, cap anisotropy at 4 (aniso = extra samples on
   grazing-angle road — exactly where our camera looks).
6. **Shader program switches & recompiles.** Each distinct material
   config (lights count, fog, instancing, vertexColors, maps present)
   is a program. Adding/removing a light or map at runtime recompiles
   *everything* using it — hitch. Fix the light rig at load; toggle
   intensity/visibility of *meshes*, not lights. Never set
   `material.needsUpdate = true` in the loop; uniform changes don't need it.
7. **Tiny triangles.** Sub-pixel tris still pay full tile/vertex cost.
   Roof-tile geometry, guttering detail at distance: texture/normal-map
   it, LOD it out early. Vertex count matters via binning too — merged
   chunks shouldn't carry off-screen vertices (chunking, §4).
8. **CPU is half the battle.** Helio G99 JS: per-frame allocations → GC
   stutter. Pool `Vector3/Matrix4/Quaternion` temps at module scope;
   no `new` in the loop; no array spreads/filter in update; update
   distant shamblers' animation at half rate (`mixer.update` every other
   frame with doubled dt); `AnimationMixer` per character is fine,
   per-limb JS posing of 6 figures is how CPU dies.
9. **Thermal.** A07 will throttle after minutes at full tilt. The 30fps
   floor must hold at minute 10, not minute 1 — hence starting Low/Auto
   and dynamic resolution with headroom, not maxing the first frame.

---

## 8. Dynamic resolution + auto quality tiers

Tiers per checklist table. First run on an unknown Android/Mali = Low.
Persist under a **versioned** key and migrate/rescue old saves (standing
lesson from earlier builds — stale settings must never brick a new build).

```js
const TIERS = {
  low:  { scale: [0.7, 0.85, 1.0],  shadow: 0,    rain: 0.5, post: false,
          tex: 512,  lodBias: 0.6, pointLights: 0 },
  med:  { scale: [0.85, 1.0, 1.25], shadow: 512,  rain: 1.0, post: false,
          tex: 1024, lodBias: 1.0, pointLights: 1 },
  high: { scale: [1.0, 1.25, 1.5],  shadow: 1024, rain: 1.0, post: true,
          tex: 1024, lodBias: 1.4, pointLights: 2 },
};
```

Dynamic resolution within the tier (hysteresis, checklist numbers):

```js
let scaleIdx = 1;                    // start mid-step of the tier
let emaMs = 16, slowTime = 0, fastTime = 0, cooldown = 0;

function applyScale() {
  const s = TIERS[tier].scale[scaleIdx];
  // Scale is relative to the NATIVE panel: pixelRatio = DPR x scale.
  // A07-class: 720x1600 panel, CSS ~360x800, DPR ~2, so scale 1.0 =>
  // 720x1600 buffer, 0.85 => ~612x1360 (72% of the pixels), 0.7 => ~504 wide.
  // Cap DPR at 2 so a DPR-3 flagship doesn't render 1.5x native at scale 1.
  // (Checklist's "min(DPR, 1.25)" cap = ~0.62 native on a DPR-2 phone —
  // very soft; treat 1.25 as the High-tier ceiling, not the start point,
  // and let Neil's eyes + the counter settle it on device.)
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2) * s);
  renderer.setSize(innerWidth, innerHeight, false);
}

function dynRes(frameMs, dt) {
  emaMs += (frameMs - emaMs) * 0.05;
  cooldown -= dt;
  if (cooldown > 0) return;
  if (emaMs > 28) { slowTime += dt; fastTime = 0; }
  else if (emaMs < 14) { fastTime += dt; slowTime = 0; }
  else { slowTime = 0; fastTime = 0; }

  if (slowTime > 2 && scaleIdx > 0) {          // struggling: step down
    scaleIdx--; applyScale(); slowTime = 0; cooldown = 3;
  } else if (slowTime > 2 && scaleIdx === 0 && tier !== 'low') {
    setTier(tier === 'high' ? 'med' : 'low');  // floor of tier: drop tier
    cooldown = 5;
  } else if (fastTime > 5 && scaleIdx < TIERS[tier].scale.length - 1) {
    scaleIdx++; applyScale(); fastTime = 0; cooldown = 5; // step up slowly
  }
  // Never auto-RAISE tier mid-session (checklist); scale-up within tier only.
}
```

- `setTier()` applies: shadow on/off+size (dispose old map, §6; toggling
  `renderer.shadowMap.enabled` recompiles all materials — do it behind a
  fade/gate, not mid-combat), rain `points.geometry.setDrawRange` count,
  post on/off, LOD distances, point-light *intensity* (not add/remove, §7.6).
- Texture size per tier means shipping two atlas sizes or downscaling via
  canvas at load — only bother if VRAM/load time demands; at ~15MB (§5)
  one 1024 atlas for all tiers is fine and simpler.
- First-run detection: `navigator.userAgent` Android + (if exposed)
  `WEBGL_debug_renderer_info` GPU string containing "Mali" → Low. The
  string is often masked in Chrome; unknown Android still starts Low/Auto.
  Neil can raise it manually; persist his choice, auto only ever lowers.

---

## 9. FPS / frame-time counter (proof build)

Neil's verdict needs numbers: fps, frame ms avg + p95, worst frame, draw
calls, tris, tier, scale. DOM overlay updated 4×/s (per-frame DOM writes
cost fps themselves), toggleable, with a copyable log (his Vortex Surf
preference — no screenshots mid-action).

```js
const frameTimes = new Float32Array(240); let ftHead = 0, ftCount = 0;
let worstMs = 0;

function recordFrame(ms) {
  frameTimes[ftHead] = ms; ftHead = (ftHead + 1) % 240;
  ftCount = Math.min(ftCount + 1, 240);
  if (ms > worstMs) worstMs = ms;
}
function p95() {
  const a = Array.from(frameTimes.subarray(0, ftCount)).sort((x, y) => x - y);
  return a[Math.floor(a.length * 0.95)] || 0;
}

// In loop, after render:
recordFrame(frameMs);
if (now - lastHud > 250) {           // 4 Hz DOM update
  lastHud = now;
  const info = renderer.info;
  hud.textContent =
    `${(1000 / emaMs).toFixed(0)} fps  ${emaMs.toFixed(1)}ms avg  ` +
    `p95 ${p95().toFixed(1)}  worst ${worstMs.toFixed(0)}  ` +
    `calls ${info.render.calls}  tris ${(info.render.triangles/1000).toFixed(0)}k  ` +
    `${tier} x${TIERS[tier].scale[scaleIdx]}  ` +
    `tex ${info.memory.textures} geo ${info.memory.geometries}`;
}
renderer.info.reset();               // because autoReset=false (§2):
                                     // call AFTER reading, once per frame,
                                     // so shadow+main both counted
```

- `info.render.calls/triangles` are the budget enforcers (§3): if calls
  >60 in the street, something un-instanced crept in. Check in headless
  QA too — calls/tris are valid headless even though fps isn't.
- `info.memory.textures/geometries` climbing across zone re-entry = leak;
  dispose geometry/material/texture on teardown.
- rAF interval never goes below refresh (11.1ms @90Hz) — it shows dropped
  frames, not headroom. Also time CPU update with `performance.now()`
  around update+render submit if diagnosing CPU vs GPU bound.
- Copy-log button: dump the HUD line + device UA + tier history to
  clipboard for Neil to paste back. Reset `worstMs` on tap.

---

## 10. Pre-flight checklist (Three.js-specific)

- [ ] Bundled single file, pinned three version, licence notice kept,
      no CDN, no WebGPU build, addons only what's used.
- [ ] `info.render.calls` ≤60, tris ≤150k in street (headless-verifiable).
- [ ] Shadows frozen (`autoUpdate=false`) or baked/blob on Low; one
      directional, no point-light shadows ever.
- [ ] Pixel ratio = tier scale, never raw DPR; dyn-res + auto-drop live.
- [ ] Atlas ≤1024, ≤8 textures bound, SRGB/NoColorSpace correct, padded UVs.
- [ ] No transmission, no DoubleSide transparents, no alphaTest hedges,
      no log depth, no per-frame allocation, no `needsUpdate` in loop.
- [ ] `renderer.compile` + texture warm-up behind launch gate.
- [ ] Counter shows fps/ms/p95/worst/calls/tris/tier/scale + copy log.
- [ ] Settings key versioned; old saves migrated, never crash on load.
- [ ] Neil on-device: full street walk, camera spin, multi-shambler
      fight, 10-min heat check. Headless fps = smoke test only.

First cuts if short (checklist order): render scale → shadows to blob →
post off → rain/fog down → LOD/cull in → textures down. In Three.js terms
the scale + frozen-shadow levers are the two that move Mali-G57 most;
everything else is garnish until those are right.
