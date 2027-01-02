# Crusade Britain — Cross-Device Scaling

**Date:** 2026-12-30 · **Cost:** £0 · **Status:** research/design, no game files edited
**Brief (Neil):** right builds for every device, from worse than his reference phone up to top-range high-end PCs. Researched and implemented in order.

## Head-developer verdict

**One codebase, one build, four quality tiers, auto-detected and
player-overridable.** Do not fork the game per device. The same
single-file Three.js build already runs at 90–100fps on Neil's reference phone
(v20 ); scaling *up* to a high-end PC is mostly raising
caps we deliberately set low for the phone, and scaling *down* below
the reference phone is lowering the same caps further. The work is therefore:
(1) formalise tiers, (2) detect + benchmark honestly, (3) add the
Ultra-only eye candy behind tier gates, (4) unify input, (5) make
saves portable. Native wrappers are a distribution decision for later,
not a performance necessity.

Fairness invariants hold at every tier: silence telegraphs, quest
markers, hero readability, enemy counts that affect difficulty, and
gameplay timings never scale with hardware. Only fidelity scales.

---

## 1. Device classes we support

| Class | Examples | Target |
|---|---|---|
| **Below reference phone** | Older budget Android (2–3GB RAM, Mali-G52/Adreno 610 class), old iPads, Chromebooks | 30fps floor, Low tier, reduced resolution |
| **reference phone class (reference)** | Neil's reference phone, Helio G99 / Mali-G57 MC2, 720×1600 90Hz | 60fps+ Medium, current budgets |
| **Mid phones / tablets** | Pixel 7–9, Galaxy S22–24, iPhone 13–16, iPad | 60–120fps High |
| **Laptops / integrated GPU** | Iris Xe, Apple M1–M4, Ryzen APU | 60fps High |
| **Gaming PC** | RTX 4060 / RX 7600 and up | 120fps+ Ultra |
| **Top-range PC** | RTX 4080/4090/5080 class, 4K/240Hz monitors | Ultra uncapped, every effect on |

Note the honest ceiling: even on a top PC this is a browser Three.js
game with stylised-real art direction. Ultra buys resolution, shadows,
post, density and draw distance — it does not turn the art into a
different game, and we don't claim otherwise.

## 2. Quality tiers

Extends `PERF_CHECKLIST.md` (Low/Med/High) with **Ultra** and a
**Potato** sub-Low floor. Budgets are visible-scene per frame.

| Setting | Potato | Low | Medium (reference phone) | High | Ultra (PC) |
|---|---|---|---|---|---|
| Render scale (×CSS px) | 0.6–0.75 | 0.75–1.0 | 1.0–1.25 | 1.25–1.5 | Native, cap 2.0 / 4K |
| Dynamic resolution | Aggressive | On | On | On, gentle | Optional, off default |
| Frame-rate target | 30 | 30–60 | 60 | 60–120 | Display refresh |
| Draw calls | ≤40 | ≤50 | ≤60 | ≤150 | ≤400 |
| Visible triangles | ≤60k | ≤100k | ≤150k | ≤400k | ≤1.5M |
| Texture atlas | 512² | 1024² | 1024² | 2048² | 2048²–4096² |
| Anisotropy | 1 | 2 | 4 | 8 | 16 |
| Shadows | Baked/blob only | Baked/blob | 512² dynamic, 1 light | 1024² PCF | 2048² PCF-soft, cascades if needed |
| Dynamic lights | 1 + fakes | 1 + fakes | 1 + 1 point | 1 + 4 point | 1 + 8+ point, lamp lights real |
| Post | Grade only | Grade only | Grade only | Grade + half-res bloom | Bloom + SSAO + DoF (cutscene) + motion blur optional |
| Antialiasing | None | None/FXAA | FXAA in grade | MSAA 2× / FXAA | MSAA 4× or TAA-style |
| Rain particles | 200 | 400 | 800 | 1,200 + splashes | 2,500 + splashes + ripples |
| Fog / draw distance | Short, hard cull | Standard | Standard | +40% | Full zone, no pop-in |
| LOD switch distance | Early | Early | Normal | Late | Latest / LOD0 everywhere near |
| NPC/enemy cosmetic density | Reduced crowd | Standard | Standard | +crowd/props | Full crowd, extra props, birds |
| Reflections | Streak decals | Streak decals | Streak decals | Planar puddle reflection (hero area) | Planar + env-map intensity up |
| Character detail | LOD2 crowd, hero LOD1 | Hero LOD0 | Hero LOD0 | Hero + NPC LOD0 | LOD0 all, cloth/coat sim full |
| Audio | Mono-ish, fewer voices | Standard | Standard | Full reverb | Full, spatial, higher voice cap |

Rules:
- Tier changes fidelity only — never enemy stats, quest content,
  silence timing, XP/loot, or helper behaviour.
- Cosmetic crowd density may scale; combatant counts may not (AI
  Director pacing is hardware-independent).
- Every Ultra feature must degrade to a Medium equivalent that still
  reads (e.g. real lamp lights → emissive + light-pool decals).

## 3. Dynamic resolution & frame pacing

Already designed in PERF_CHECKLIST; formalise for all tiers:

- Rolling frame-time average + 95th percentile, not headline fps.
- Step render scale down if avg >28ms for 2s (30fps tiers) or
  >14ms for 2s (60fps tiers); step up only after 5s comfortably
  under budget. Hysteresis prevents oscillation.
- Never change tier mid-combat or during a silence telegraph;
  resolution steps are allowed (invisible), tier drops wait for calm.
- High-refresh displays (90/120/144/240Hz): render at refresh when
  headroom allows, simulation fixed-timestep decoupled so gameplay
  speed is identical at 30 and 240fps. Cap dt to avoid spiral.
- Optional frame-rate cap setting (30/60/120/Uncapped) — battery
  saver on phones, coil-whine saver on PCs.
- Pause rAF on `visibilitychange`; resume clean; audio suspends.

## 4. Device detection & auto-settings

Detection is a *starting guess*; a short benchmark is the truth.
User-agent sniffing alone is banned as the decision-maker.

1. **Capability probe (instant):** WebGL2/WebGPU availability,
   `MAX_TEXTURE_SIZE`, renderer string via
   `WEBGL_debug_renderer_info` (may be masked — treat as hint),
   `navigator.hardwareConcurrency`, `navigator.deviceMemory`
   (Chromium only, coarse), screen size/DPR, touch points,
   `matchMedia('(pointer: coarse)')`.
2. **Micro-benchmark (first run, ~2s behind loading screen):**
   render the actual Norman Road scene at candidate settings,
   measure frame times, pick the highest tier holding target.
   Store result + tier in settings; re-run only on demand or when
   sustained frame times contradict it.
3. **Runtime governor:** dynamic resolution first; if still missing
   target for 30s of calm gameplay, offer (not force) a tier drop
   via toast; auto-drop only from Ultra→High→Medium, never below
   the player's chosen floor without asking. Never auto-raise
   mid-session; raise suggestion appears in Settings.
4. **Manual override always wins:** Settings → Graphics:
   Auto / Potato / Low / Medium / High / Ultra, plus individual
   toggles (shadows, bloom, rain, render scale slider, fps cap).
   Persist per device (settings are device-local, not in the save
   that syncs — a PC save loaded on a phone must not force Ultra).

## 5. Renderer: WebGL2 now, WebGPU later

Researched Dec 2026 state:

- **WebGPU** is on by default in Chrome/Edge desktop (since 113),
  Chrome Android 12+ on Qualcomm/ARM GPUs (since 121; Samsung
  Xclipse not yet), Safari 26 (macOS/iOS/iPadOS 26, Sep 2025), and
  Firefox on Windows (141+) and Apple-silicon Macs (145/147+).
  Gaps: Firefox Linux/Android, older iOS/macOS, some Android GPUs.
  Roughly 70–85% of browsers — excellent, not universal.
- **Three.js `WebGPURenderer`** (standard build since r167, our
  pinned r188 qualifies) auto-falls-back to a WebGL2 backend and
  compiles TSL node materials to WGSL or GLSL per backend. Costs
  ~94KB gzipped extra bundle (both backends shipped) and legacy
  `ShaderMaterial`/EffectComposer passes don't carry over; compute
  on the WebGL2 fallback has different rules and must be tested.
- **Verdict:** stay on `WebGLRenderer` for v26 — it already hits
  90–100fps on the reference phone and runs everywhere including worse devices.
  Schedule a **WebGPU spike** as its own gated step: swap renderer
  behind `?renderer=webgpu`, port custom shaders to TSL, A/B on
  reference-phone-class + desktop, measure draw-call CPU overhead and bundle
  size. Adopt only if it wins on measured frame time without
  breaking the fallback. WebGPU's real prizes for us later: compute
  particles/rain, cheaper many-light scenes for Ultra, and
  GPU-driven crowd — none required for current tiers.
- Keep shaders `mediump`-safe and feature-detect extensions
  (anisotropy, float textures) rather than assuming desktop GL.

## 6. Input: touch, keyboard/mouse, controller

One action layer; gameplay reads actions, never raw devices
(`move`, `attack`, `skill1–3`, `interact`, `dodge`, `phone`,
`minimap`, `pause`, `build`).

- **Touch (phone/tablet):** current joystick + buttons, thumb-safe
  dock, ≥44px targets, `touch-action: none`, Pointer Events with
  `pointerId` multitouch. Left-handed mirror option.
- **Keyboard/mouse (PC/laptop):** WASD/arrows move (use
  `event.code` physical keys so layouts don't break), mouse aims/
  targets, LMB attack, RMB/Shift dodge, 1/2/3 skills, E interact,
  Q phone, M minimap, B build, Esc/P pause. Rebindable, stored
  locally. Hover states + cursor affordances on menus; scroll
  wheel zooms camera within limits; no pointer-lock (iso camera
  doesn't need it).
- **Controller:** Gamepad API, poll `navigator.getGamepads()` every
  frame (snapshots, never cache), prefer `mapping === 'standard'`,
  radial deadzone ~0.18 with rescaling, analog triggers via
  `.value`. Left stick move, right stick aim/camera nudge, A
  interact/confirm, B back, X attack, Y skill1, bumpers skills
  2/3, triggers dodge/target, Start phone/pause, Back minimap.
  Rumble via `vibrationActuator` where available (hit, liberation
  sting), with off toggle. On-screen prompts switch glyphs to the
  last-used device (Kenney CC0 prompts already approved).
- **Auto-switching:** last input device wins; prompts/HUD hints
  update instantly; touch controls hide when keyboard/gamepad is
  active and reappear on touch. Focus loss clears all held input
  (no stuck movement — v15 lesson).

## 7. Aspect ratios, displays, UI scaling

- Support 4:3 (old tablets) through 16:9, 19.5:9/20:9 phones,
  21:9 and 32:9 ultrawide, and portrait via rotate gate on phones
  (landscape-only design) but a usable portrait layout on desktop
  windows/tablets if feasible later.
- Camera: vertical FOV fixed, horizontal expands with aspect;
  clamp so ultrawide doesn't reveal unfinished zone edges or give
  gameplay advantage in combat telegraphs — fog/cull distance is
  the limiter, telegraph ring always fully on-screen (existing
  guarantee).
- UI scales by CSS `clamp()`/viewport units with min/max sizes;
  HUD safe-areas via `env(safe-area-inset-*)` for notches;
  text scaling setting (100/115/130%) independent of tier.
- Fullscreen: Fullscreen API button on desktop, PWA install on
  mobile; handle resize/orientation without reload; devicePixelRatio
  changes when dragging a window between monitors.

## 8. Saves & cross-device continuity

- **Now:** versioned validated save in `localStorage` (small,
  synchronous — fine for settings + current save size).
- **v26 move:** saves to **IndexedDB** (async, transactional,
  large quota — up to ~60% of disk in Chrome/Safari, 10%/10GiB
  Firefox), settings stay in localStorage. Call
  `navigator.storage.persist()` on first manual save. Handle
  `QuotaExceededError` with export prompt. Note Safari's 7-day
  script-storage purge for non-installed sites — PWA install and
  export/import are the mitigations; say so plainly in Help.
- **Portability without a server (£0):** export/import save file
  (download/upload JSON with checksum + version), plus a
  copy-paste save code for phone↔PC transfer. This is the honest
  £0 "sync" until/unless Neil approves an account backend.
- **Later options if approved:** cloud save via a free-tier
  backend or platform services (Steam Cloud only inside a Steam
  build). Any account system needs Neil's explicit approval,
  privacy page, and GDPR thinking — not smuggled in.
- Save format is device-independent: no graphics settings, no
  input bindings, no tier in the synced save. Migration path
  versioned and validated on import (untrusted input rules).

## 9. Distribution: PWA first, wrappers later (£0)

| Route | Devices | Cost | Verdict |
|---|---|---|---|
| **PWA (GitHub Pages)** | All browsers, installable phone/desktop | £0 | **Primary.** Already live for v20. Offline via service worker, instant updates. |
| **Tauri 2** | Windows/macOS/Linux (+mobile) | £0 licence; signing certs cost money | Best desktop wrapper later: tiny installer, system webview (WebView2/WKWebView/WebKitGTK — engine varies per OS, test each). |
| **Electron** | Windows/macOS/Linux | £0 licence | Same Chromium everywhere (predictable), 80–150MB bundle. Steam-suitable. |
| **Capacitor** | Android/iOS | £0 licence; store accounts cost (Play $25 once, Apple $99/yr) | Only if store listings approved. Needs Android Studio / Mac+Xcode for iOS. |
| **Trusted Web Activity** | Android/Play | Play fee | Wraps the live PWA in Chrome; needs manifest + asset links. |

Rules: wrappers never fork gameplay code — same web build inside.
Store fees/signing are Neil decisions, flagged not assumed.
itch.io accepts the HTML build directly and remains the £0
storefront option already on the table.

## 10. Asset scaling strategy

- Author once at Ultra quality (2048² atlas, LOD0 models), generate
  downscaled variants in the pipeline (512/1024 atlases, LOD1/2),
  select per tier at load. Single-file build embeds Medium set;
  High/Ultra texture packs load as separate cached files when
  hosted (service worker), with procedural fallback offline.
- KTX2/Basis for GPU-compressed textures when the two-atlas phase
  lands (4–8× VRAM saving, faster upload); WebP until then.
- Geometry: instancing/merging/chunk culling at every tier;
  Ultra raises counts, not draw-call structure — a top PC should
  not be wasted on 2,000 unbatched props.
- Loading: tier-appropriate assets only; never download Ultra
  textures on a Potato phone. Progress bar honest, shader
  pre-compile behind loading gate at every tier.

## 11. QA matrix (before claiming support)

- Headless: 740×360, 915×412, 1280×720, 1920×1080, 3440×1440,
  portrait gate; each tier forced via `?tier=`; zero page errors;
  draw-call/triangle ledger per tier.
- Real devices: Neil's reference phone (reference), any available worse
  Android, desktop Chrome/Firefox/Safari, controller (Xbox/PS)
  if available. Headless fps proves nothing about real GPUs.
- Thermal: 10-minute session on reference phone at Medium — fps + heat note.
- Input: touch-only, keyboard-only, gamepad-only full quest chain.
- Save: export on one browser, import on another; corrupt-save
  rejection; old-version migration.

## 12. Implementation order (v26)

1. **Tier system core:** tier table as data, `?tier=` override,
   Settings UI (Auto + manual + toggles), persistence, governor.
2. **Detection + micro-benchmark** on first run; store result.
3. **Dynamic resolution formalised** per tier targets + fps cap
   setting + frame-time readout in Settings (not HUD clutter).
4. **Input action layer:** keyboard/mouse complete, gamepad,
   prompt-glyph switching, rebinding.
5. **Aspect/UI scaling pass:** ultrawide, 4:3, safe-areas,
   text scaling, fullscreen button.
6. **Ultra eye candy:** 2048² atlas option, real lamp lights,
   bloom+SSAO, planar puddle reflections, denser crowd/props,
   longer draw distance — each behind tier gate with Medium
   fallback look approved by screenshot.
7. **Potato floor:** 0.6 render scale, crowd/particle cuts,
   verified on the worst available device or throttled emulation.
8. **Save portability:** IndexedDB move, export/import + save
   code, persist() request, Help text on Safari purge.
9. **WebGPU spike** behind flag; adopt/reject on measurements.
10. **Wrapper proof (optional, Neil approval):** Tauri desktop
    build from the same web bundle; no store submission.

Each step gated by regression (quests/sandbox/silence/phone) and
 for anything touching the reference phone experience.
