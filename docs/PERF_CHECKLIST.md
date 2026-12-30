# Crusade Britain — Engine Proof Performance Checklist

For the graphics lead. Target device: Neil's Samsung Galaxy A07 class
(Helio G99, Mali-G57 MC2, 720×1600, 90Hz). £0/free tools only.
Goal: **stable 30fps minimum in the street scene, 60fps stretch** —
frame *time* is the metric (33.3ms = 30fps, 16.7ms = 60fps), not the
headline fps number. Headless Chromium fps proves nothing about the
Mali GPU; Neil's phone is the test bench.

## Hard budgets (visible scene, per frame)

- [ ] Draw calls: **≤ 60** (aim 30–50). Every house/prop type = 1 call.
- [ ] Triangles: **≤ 150k** visible (aim ~80–120k). Shadow pass counts too.
- [ ] Dynamic lights: **1 directional + ≤ 2 point** (lamp/beacon). Rest faked
      with emissive + baked light pools/decals.
- [ ] Textures: ≤ 1024² each, **≤ 8 textures bound** in the street scene,
      total GPU texture memory ≤ ~64MB.
- [ ] Transparent overdraw: rain + fog + glow sprites together cover
      < ~30% of screen pixels. Mali is fill-rate limited; big soft
      transparencies are the silent killer.

## Renderer setup

- [ ] Pixel ratio: start **min(devicePixelRatio, 1.25)** on phones, never
      uncapped. 720×1600 at DPR 2+ is 4× the fragment work for little gain.
- [ ] Dynamic resolution: measure rolling frame time; if avg > 28ms for
      2s, step render scale down (1.25 → 1.0 → 0.85 → 0.7); step back up
      only after 5s under 14ms. Hysteresis so it doesn't oscillate.
- [ ] Antialias: no MSAA on Low/Medium (tile GPUs pay for it); rely on
      render scale, or cheap FXAA in the grade pass on High only.
- [ ] `powerPreference: 'high-performance'`, `alpha: false`,
      `stencil: false`, `depth: true`, `preserveDrawingBuffer: false`.
- [ ] Pause rAF on `visibilitychange` hidden / tab switch; resume clean.
- [ ] Fixed-timestep update decoupled from render; cap dt so a hitch
      doesn't spiral.

## Geometry: instancing, merging, LOD

- [ ] **Instancing** for repeats: houses (per variant), chimneys, bay
      windows, hedges, bins, lamps, fence posts, roof tiles detail,
      parked cars. One instanced draw per type, per-instance colour/
      variation via instance attribute — sporadic, not uniform.
- [ ] **Merge static geometry** per street chunk (kerbs, walls, road
      markings, porches) into few buffers sharing one atlas material.
- [ ] Chunk the street (e.g. 20–30m segments); frustum-cull chunks,
      skip update/animation for off-screen chunks. Fog = cull distance:
      don't draw what fog fully hides.
- [ ] LOD by distance: near house full detail (bay, porch, guttering);
      mid = simplified shell + texture detail; far = box + roof prism +
      chimney silhouette. Switch sooner on Low. Characters: 1 LOD is
      fine, but cap hero ~8–12k tris, shambler ~4–6k.
- [ ] Reuse geometries/materials; no per-frame allocation in the loop
      (pool vectors/matrices/particles) — GC pauses read as stutter.

## Textures & materials

- [ ] **One atlas** for brick/roof/door/window/hedge/road detail where
      possible; UV-map house parts into it. Fewer binds, one material.
- [ ] Compress: KTX2/Basis if pipeline allows (GPU-native, ~4–8× less
      VRAM), else WebP/JPEG at 512–1024. No 2048+ except maybe ground.
- [ ] Mipmaps ON for world textures (minification shimmer + cache);
      anisotropy cap 4. Power-of-two sizes.
- [ ] Normal maps only where they read at phone distance (brick, wet
      road); skip roughness/metalness maps on Low — bake into diffuse/AO.
- [ ] Bake AO/contact darkening into vertex colours or diffuse; fake
      wet-road reflection with specular streak decals, not planar
      reflections/render targets.
- [ ] Cheapest material that sells it: Lambert/custom diffuse+spec for
      most, full PBR only hero/near ground. `mediump` precision in
      fragment shaders where safe (Mali).

## Shadows & lighting

- [ ] Prefer **baked shadows** (houses/street are static): bake into
      ground/house textures or a lightmap; blob shadows under characters.
- [ ] If dynamic shadow map: **one** light only, **512² Low / 1024²
      High**, tight frustum around the playable street (not whole map),
      PCF basic (not soft/PCSS), casters = houses+characters only,
      small props don't cast. Update every frame only if sun/hero moves
      matter; else every 2nd–3rd frame.
- [ ] Lamp/beacon glow: emissive + additive sprite + ground light-pool
      decal. No shadow-casting point lights, ever, on this GPU.
- [ ] Fog: cheap linear/exp2 in shader, doubles as draw-distance cull.
- [ ] Post: single combined grade pass (ACES + vignette + grain) at
      render resolution. No separate bloom/SSAO/DoF passes on Low/
      Medium; bloom (half-res, few taps) High only, first thing cut.

## Quality scaling (auto, first run = Low/Auto)

| Setting | Low (A07 default) | Medium | High |
|---|---|---|---|
| Render scale | 0.85–1.0 | 1.0–1.25 | 1.25–1.5 |
| Shadows | baked/blob | 512² dynamic | 1024² dynamic |
| Rain/fog particles | half, small | full | full + splashes |
| Post | grade only | grade only | grade + bloom |
| Texture size | 512 | 1024 | 1024 |
| LOD switch | early | normal | late |
| Dynamic lights | 1 + fakes | 1 + 1 point | 1 + 2 point |

- [ ] Auto-drop a tier if frame time stays > 28ms; never auto-raise
      mid-combat. Persist choice; migrate/rescue old saved settings.
- [ ] FPS + frame-time (avg / 95th percentile) counter in proof build,
      toggleable, so Neil's phone verdict comes with numbers.

## QA protocol (before claiming smooth)

- [ ] Headless Chromium 740×360 / 915×412 / portrait gate: screenshots,
      movement driven, zero page errors. (Smoke test only.)
- [ ] On-device asks for Neil: walk full street, spin camera, combat
      with several shamblers, note FPS counter + any heat after 10 min.
- [ ] Watch worst frame, not average: zone entry, first shadow render,
      shader compile hitches — pre-compile/warm up shaders behind the
      launch gate, preload textures before first frame.
- [ ] Memory: repeat visits + zone re-entry don't grow; dispose
      geometries/textures on scene teardown.
- [ ] A/B vs v16/v17 renderer in same spot; report remaining visual
      gap honestly — no "AAA" label unless screenshots earn it.

## First cuts if fps is short (in order)

1. Render scale down. 2. Dynamic shadows → baked/blob.
3. Bloom/post off. 4. Rain/fog particle count + size down.
5. LOD earlier + cull distance in. 6. Texture size down.
Never cut: main-weapon responsiveness, joystick feel, HUD legibility.
