# Crusade Britain v66: visual QA baseline (CB Graphics lead)

Base: `/workspace/cb-repo/game/Crusade_Britain_v66_EnemyVoice.html` at commit 0124f7c, md5 `c32ab6f47889b71f9d2b2fe21b34099b`. Read only: no repo or build file was edited, nothing was committed or hosted.
Date: 2026-12-30 (Europe/London). Line numbers are lines in the v66 HTML file.

**Headless is a smoke test only. Neil's Samsung A07 is the real gate.** All screenshots come from headless Chrome 157 with SwiftShader (software GL) through Playwright. Frame rates in headless (about 3–6 fps) say nothing about phone performance. Nothing here has been checked on a phone.

Specialist audits used and not repeated here:
- HUD/UI: `/workspace/cb-hud-audit/HUD_AUDIT_v66.md` (full HUD audit).
- World/environment: `/workspace/cb-world/v66_world_audit.md`.

## 1. The look the docs ask for

Precedence when docs disagree (AGENTS.md): Neil's latest instruction > STATE.md > RULES/CANON > topic docs. GRAPHICS_BIBLE.md says it wins over the swarm specs until Neil rules.

- **Style-1 vs Style-2.** RULES.md: "Style-1 gritty cinematic world/tone + Style-2 character proportions; amber sacred/rationed; ACES teal/amber; dark but colour kept." GRAPHICS_VERDICT.md and GRAPHICS_BIBLE.md §0: Style 1 is the painted gritty cinematic world (flat cap, long coat, rain, amber sky) and sets the world, light and weather. Style 2 is the stylised 3D character render (sharp suit, exaggerated features) and sets character proportions and readability: slightly large head and hands, sharp jaw, layered tailoring. References are style only. The hero is an original St Leonards local, with no likeness or IP copied.
- **Grey-to-colour liberation.** RULES/CANON: colour returns **per freed area only**, and the next area stays grey. Bible §1.2: grey is not monochrome. Occupied saturation is 35–50% of freed (material saturation ×0.45, cool-biased), and total desaturation reads as a broken build. Liberation must read in luminance and warmth, not hue alone, and the greyscale screenshot test applies. Bible §6: per-area `lib` 0..1, a 4–6 s ease-out wave that ripples from the Beacon/hero and **clamps at the area boundary**, a banner "NORMAN ROAD — FREED" with a green stamp, and the UI theme itself liberated (grey-form to warm hand-painted). Telegraphs, HP and quest markers are exempt from desaturation.
- **HUD hierarchy.** Bible §8 / GRAPHICS_SWARM_UI §4: street-sign UI, not a fantasy frame. Top-left holds the location sign plus a GREY/FREED chip and the bars. Top-centre holds the quest tracker. Top-right holds a compact FPS readout. CAMERA_HUD_PHONE.md (Neil's declutter idea) goes further: only health, danger and the next step stay on screen. That means HP/Charge bars, a one-line objective, a toggleable 104×104 minimap, the interact pill, and a bottom-centre dock (Phone, Bag, Quests, Minimap, Build) of 48 px icons. Everything else moves into the Beacon Phone. RULES: HUD ≤ ~15% of frame, landscape only, hero central, targets ≥ 44 px, colour never the sole signal. UI text floor is 11 px at 360 px height, and "cut words, never shrink type".
- **Isometric projection.** GRAPHICS_VERDICT §7: "fixed diagonal iso follow (Diablo framing)". CAMERA_HUD_PHONE §1.1: hero feet anchored at (50%, 56%), pitch ~38–42° (down from v21's high iso), FOV 40–45°, hero 110–130 px tall at 740×360. There is no true orthographic isometric spec.
- **Portraits.** Class cards: static WebP portraits by default, Style 2 proportions under Style 1 light, ≤120 KB each (bible §8, §11.12). Dialogue: 48 px portrait chip (bible §8). NPC_CUTSCENE §4: painted portraits are optional and deferred. V19_UI_PERF: no portrait art in v19.
- **Icons.** Drawn SVG by default. 🔇 and 🔔 are the only emoji exceptions, and meaning is never carried by emoji alone (bible §11.13). Dock icons are enamel street-sign style in final art. HUD_ASSETS_REVIEW: adopt Kenney (CC0) and game-icons.net (CC BY 3.0), reject fantasy HUD art.
- **Loading screens.** No loading-screen design exists. The docs say the opposite for transitions: seamless doors and interiors with no loading screen or fade (SEAMLESS_DOORS, INTERIORS), and county swaps hidden behind a train window (COUNTY_ZONES §4). V21_ASSET_LOG mentions a credits/map "loading screen" only as a place for attribution. The menu is specified as a live grey raining street (bible §8).
- **Biomes.** The word "biome" is not used in the docs. The equivalent is the per-place **identity layer** (bible §5.3): a 5-colour per-place palette under one global teal/amber grade, plus the beach rule (shingle where shingle is true).
- **Character creation.** OPENING_SCENE (canon): character creation is diegetic, through the jacket/kit you pick up and the cracked hall mirror, with "no menus that break the world". The menu spec says "New Volunteer", not Hero.

### Gaps and contradictions between docs
1. **HUD layout.** GRAPHICS_SWARM_UI §4 keeps a multi-line tracker, FPS, FX and fullscreen buttons on the HUD. CAMERA_HUD_PHONE §2 (later, Neil's idea) removes FPS and debug text, counters and the location name, and adds the dock and phone. The bible follows the UI swarm. Neil has not ruled on which layout is final.
2. **Camera.** "Isometric" (verdict, REF_GAP) vs a perspective camera at pitch 38–42° and FOV 40–45° (CAMERA_HUD_PHONE). v66 is perspective at FOV 42 and pitch about 32°.
3. **Title colours.** The bible wants a paper-coloured serif title with an amber rule. The v29 title overlay applies Union Jack colours, noted in code as a "Neil suggestion". This needs Neil to confirm.
4. **Liberation timing and saturation.** Resolved inside the bible (§11: 4–6 s, ×0.45), but the build does not match either value (see QA-02).
5. **Character creation.** Canon opening makes it diegetic. The build has a class-select menu. No gender/body choice is specified as built.
6. **STATE.md drift.** STATE's "latest local build" table still lists v61 in one row and v66 in the next. This is a docs issue only and was not edited.

## 2. How v66 draws (rendering inventory)

| System | Where in v66 | How it draws | Built vs designed |
|---|---|---|---|
| Renderer | Three.js r188 (MIT) inlined at lines 120–4515. Renderer setup on line 4498: `outputColorSpace`, `toneMapping = ACESFilmic`, `toneMappingExposure = 1.28`, shadows on | WebGL, perspective camera `zi = PerspectiveCamera(55,…)` (line 4498), FOV later set to 42 (line 5909) | Built. ACES is in. Exposure is fixed at 1.28 in core, and v29 grade lerps 1.18→1.30 |
| Main loop | `hf()` on line 4512, `xe.render(ce, zi)` | requestAnimationFrame loop, camera follow, liberation easing, resolution governor | Built |
| Camera / "isometric" | line 4512: distance `l=11`, pitch `Fi=.56` rad (≈32°), yaw `gn=-1.78` with drag | Perspective orbit/follow, not orthographic | **Not isometric.** Pitch is below the 38–42° spec. Hero measured **64 px** tall at 800×360 against the 110–130 px target |
| World cache / tiles | Merged static geometry: `vi()` bakes into per-material lists, merged meshes. No tile grid, no offscreen world cache (that belongs to the retired 2D canvas prototype in TEAM_BRIEF) | Merged meshes plus GPU depth buffer | Built as 3D merges. 55 calls / ~132k tris at start (inside the Medium budget of ≤60 / ≤150k) |
| Liberation grey→colour | Area state `vn` (line 4498), shader `Zx` (lines 4498–4512, mix `0.16+0.84·lib`), easing and dressing (line 4512), grade follow (v21, lines 5736–5755), interior palette (line 14461) | Fragment shader per area plus CPU lerps | **Broken by default.** v29 `patchMaterial` (lines 19551–19584) replaces `onBeforeCompile` and the cache key. Runtime count of materials carrying `uLibAreas`: **2 by default, 13 with `?gfx=off`** (verified) |
| Grade | v21 DOM overlays `#grade21 #amber21 #vig21 #grain21 #hurt21` (lines 5654–5693), v29 graphics overlay (lines 19418–19816) | CSS blend layers over the canvas | Built, DOM only |
| Biomes / place identity | Zone 1 only in 3D. Kent, Hastings and county packs are mostly DOM/data panels | — | Designed. Identity layer not built in 3D beyond Hastings proofs |
| Streets / junctions | v22 `street()` lines 5824–5856, `mark()` line 5815 (y 0.085), roads at y 0.045 | Merged boxes | Kerbs and markings run through junctions, and crossing roads are coplanar, so z-fighting is possible (from code, not seen flickering in stills) |
| Characters | v21 kits, v25 animation library (lines 7375+), v29 CPU-skinned rounded hero (lines 18294–19417) | Skinned/merged meshes, vertex colours | Built as procedural rounded hero, labelled blockout, not mocap. Style-2 proportions partly there |
| Character creation | Menu `.classBtn` ×4 plus `#start` (lines 88–96) | DOM | Class choice only. No appearance/gender choice. Canon diegetic creation not built |
| Loading screen | none | Menu `#menu` is the first paint | Not built, and not designed. **HUD lane owns it** |
| Particles | Hit sparks: pooled `Points` of 360 (`Qr=360`, `os()`, line 4512). Rain: merged 260-box streak mesh (lines 5913–5917). Floaters: DOM `#floaters` | Points plus merged mesh | Built, simpler than the bible's GPU pools |
| Minimap | `#map22` CSS line 5945, `drawMap()` line 5988 | 2D canvas 264×208 shown at 132×104 | Built, hard-coded to St Leonards |
| Shop | v26 `#cb26shop` DOM/SVG room (lines 8904–8922), v28 3D interiors (lines 14383+), v30 top cards | DOM plus 3D interior | Built. Legacy DOM shop is force-hidden by v30 |
| Pause | Beacon Phone Pause app (lines 6179–6180), freeze/hold (6188–6196) | DOM handset | Built |
| Portraits | Menu hero SVG `#menuHero22` (lines 5951–5965). Cutscene `#cutFace` SVG (lines 6307–6317), static and generic for every speaker in `sync()` (6332–6337). CBDialogue `render()` (26954–26956) has no portrait. Class cards have no portraits | Inline SVG | Placeholder. Painted portraits designed, not built |
| Captions | `#cb66-caption` in `caption()` (lines 29774–29779), `#cb24bark`, `#cb-short-caption` (25371) | DOM | Built, three uncoordinated channels. HUD audit notes CB66 barks are not called by gameplay |
| Icons | v24 HUD icons (lines 7010+): game-icons.net CC BY 3.0 plus Kenney CC0, credited | Inline SVG | Built |
| Dialogue | CBDialogue `?dialogue=dot-bell-talk` | DOM panel, "GRAND PARADE · GREY" label | Built, no portrait |

## 3. Test evidence

Viewports: 360×800 portrait (DPR 2, touch), 800×360 and 740×360 landscape (DPR 2, touch), 1280×720 desktop. Console errors and page errors: **0** on every boot. Runtime title: "Crusade Britain — v66 EnemyVoice …". The static `<title>` on line 4 still says v65.

Screenshots are in `screenshots/`:
- `phone-portrait-360x800-01-boot.png`, `phone-portrait-360x800-02-rotate-during-play.png`: rotate gate with Old Town, Old Town 3D, Packs, History+ and 1066 drawn on top of it.
- `phone-landscape-800x360-01-boot.png`, `phone-landscape-740x360-01-boot.png`, `desktop-1280x720-01-boot.png`: menu. HUD shows through, subtitle "v24 · GRAFT", Union Jack title, class cards clipped at 740/800.
- `*-02-gameplay.png`: HUD clutter, hero small, world in colour while grey.
- `phone-landscape-800x360-03-phone.png`, `-04-phone-settings.png`: History+ over the handset.
- `-06-liberation-wave.png`, `-07-liberated-norman.png`: liberation by debug API `CB18.liberate('norman')`.
- `-08-silence-telegraph.png`, `-09b-silenced-immediate.png`: violet ring visible. Skills 2–3 get `locked … cb24-silenced`, and attack and skill 1 keep `cb24-never-lock` (DOM check). Silence visuals were only observed, never changed.
- `-12-bark-caption.png`: `CB66.bark('zombie',{force:true})` caption covers the quest tracker.
- `-13-dialogue-dot.png`: dialogue with no portrait.
- `-14-default-grey.png` vs `-14-gfxoff-grey.png` vs `-15-gfxoff-norman-freed.png`: liberation comparison.
- `-10-packs-panel.png`: developer Packs panel.

Failures and limits:
- The Old Town panel could not be opened: `#cb28-launch` reported "not visible" after the Packs panel step. Not captured.
- The shop interior, Hastings district, interiors and Potato tier were not captured by me. The HUD audit captured shop states.
- Liberation and barks were triggered through debug APIs, not by play.
- Pixel measurements below are from headless screenshots and include some HUD pixels in the crop.

Measurements:
- Central world crop, default build, 800×360: before liberation, median saturation 0.30, mean luminance 84, warmth (R−B) 45. After Norman Road was freed: 0.37, 99, 54. The grey state keeps about 82% of the freed saturation, against the bible's 35–50%.
- With `?gfx=off`, the grey state is visibly desaturated (slate road, grey-brown facades), and freeing Norman brings colour back. The right-hand facade and some windows stay warm even then.
- HUD coverage (union of painted HUD/DOM element boxes, full-screen layers excluded): **45% at 800×360, 50.7% at 740×360, 15.7% at 1280×720**, against ≤ ~15%. Dev/launch buttons alone are 7.3% at 800×360.
- Text sizes: dock and skill labels 8 px, `#loc small` 9.5 px, `#stats`/`#bars` 10.5 px. The floor is 11 px.
- Touch targets under 44 px: `#btnFx` 26 px high, Day/night 28 px, `#btnFs` 38 px, `#buildBtn` 36 px. Dock 48, attack 82, skills 58–62, potion 54, launch buttons 44.
- Contrast on dark HUD panels is fine (about 9:1 to 15:1 for sampled labels). The problem is size and clutter, not contrast.

## 4. Visual QA list

Severity: S1 breaks a locked rule or blocks play. S2 clearly hurts the look or readability on phone. S3 polish.

| ID | Sev | Where | Docs require | v66 shows | Proposed fix | Owner / status |
|---|---|---|---|---|---|---|
| QA-01 | S1 | World, default boot. v29 `patchMaterial` lines 19551–19584 | Grey → colour per freed area only (RULES, CANON) | Unfreed Zone 1 renders in full warm colour. 2 of 13 materials keep the liberation shader | Chain the previous `onBeforeCompile` instead of replacing it, and combine cache keys. Do not change liberation maths | World, **assigned** |
| QA-02 | S2 | Core shader lines 4502–4511 | Occupied saturation ×0.45, cool-biased | Mix floor is 0.16, but with `?gfx=off` the grey still reads as place, not monochrome | Propose only, after QA-01 is fixed and judged on the phone. Flag for Neil | World, propose only (do-not-touch zone) |
| QA-03 | S1 | Right edge, 740/800 landscape | Targets ≥ 44 px, nothing covering controls | Minimap covers Fullscreen, Low FX and Day/night. Packs overlaps the minimap. History+ covers Town Hall and Pause/Resume. 1066 overlaps attack/skill 3 | Move or fold the dev buttons into the phone, add `#cbShortHistBtn` to the hide rule | HUD, **assigned / in progress** (v67 HUDTidy by CB Developer) |
| QA-04 | S1 | Left column and joystick | Thumb zones sacred | Old Town and Old Town 3D sit on the joystick and take the touch. `#sandboxHud` overlaps `#bars`. OSM credit duplicated | Move launch buttons, fix the column spacing | HUD, **assigned / in progress** |
| QA-05 | S2 | Captions | Captions readable, objective readable | `#cb66-caption` (z 9999, top 8 px) covers `#qtracker` | Reposition below the tracker, lower z-index | HUD layout, **assigned / in progress**. Cue timing: CB Audio. Testing: CB Tester |
| QA-06 | S2 | Text floor | ≥ 11 px | 8 px dock/skill labels, 9.5 px loc small | Raise to 11 px or drop labels | HUD, **assigned / in progress** |
| QA-07 | S2 | Portrait gate 360×800 | Clean rotate gate, Dot's voice | Launch buttons draw over the gate. Copy is "Landscape only, Crusader." | Raise `#rotate` z-index or hide buttons in portrait | HUD |
| QA-08 | S2 | Whole HUD | HUD ≤ ~15% of frame | 45–51% on phone landscape | Declutter per CAMERA_HUD_PHONE after the overlap fixes | HUD, later, Neil layout decision |
| QA-09 | S2 | Menu | Live grey street, paper title, zone subtitle, HUD hidden | HUD and dev buttons visible through the menu, subtitle "v24 · GRAFT", Union Jack title, class cards clipped at 740/800, minimap empty | Hide HUD on menu, fix subtitle, card layout | HUD (subtitle, menu). Title colours: Neil |
| QA-10 | S2 | Camera / hero | Hero 110–130 px, pitch 38–42°, FOV 40–45° | Hero 64 px, pitch ≈32°, FOV 42. Perspective, not isometric | Proposal only. Camera change affects framing and telegraph visibility | World, **Neil decision** |
| QA-11 | S3 | Streets, `street()` 5824–5856 | Clean junctions | Kerbs/markings cross junctions, coplanar crossing roads | Trim visual meshes only. Do not touch 5864–5865 arena markings | World, **assigned** |
| QA-12 | S3 | Hastings chip, line 29195 | Player-facing labels | Raw ID "SHINGLE_FLINT" shown | Display label only | World, **assigned** |
| QA-13 | S3 | Portraits | Portrait chips / class portraits | Generic static `#cutFace`, no portrait in CBDialogue, no class portraits | Notes only. New likenesses need Neil | World (portraits) |
| QA-14 | S3 | Liberation moment | 4–6 s wave, gold front, banner | Toast plus FREED stamp, white ring, no spatial wave | Proposal after QA-01 | World, propose only |
| QA-15 | S3 | Static title line 4 | Correct version | Says v65 | Cosmetic, Nox | Nox |

Not verified: phone rendering, thermal behaviour, colour on the A07 panel, touch feel, audio.
