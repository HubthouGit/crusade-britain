# Crusade Britain — Graphics Backlog v1 (base v66 EnemyVoice @0124f7c, read-only)
Lead: CB Graphics · 2026-12-30 · For Neil; patches go to CB Developer (v67 HUDTidy) / Nox.
Sources: /workspace/cb-hud-audit/HUD_AUDIT_v66.md · /workspace/cb-world/v66_world_audit.md · CB Developer gap skim · baseline shots in ./screenshots/
Headless = smoke test only; Neil's Samsung A07 is the gate.

| # | Item | Built vs designed | Owner | Status | Neil? |
|---|------|-------------------|-------|--------|-------|
| 1 | Grey→colour broken by default: v29 patchMaterial (~19551) replaces onBeforeCompile + cache key, stripping liberation shader (2 meshes keep it vs 13 with ?gfx=off) | Designed + core built; overlay breaks it | World | PATCHED on scratch (2→13 liberation meshes, 55 draw calls, Silence unchanged); spec sent to CB Developer; A07 check pending | No (bug fix) |
| 2 | Enemy caption #cb66-caption z9999 covers #qtracker/phone/door cards; ignores Captions toggle | Built, mis-layered | HUD (layout) · Audio (timing) · Tester | Assigned (CSS) → v67 | Trigger wiring + bark queue: yes |
| 3 | Right edge: minimap over Fullscreen/LowFX/Day-night; Packs overlap at 740x360; History+ hides Town Hall; #cbShortHistBtn covers Resume (missing from v46 hide rule ~21675) | Built, overlapping | HUD | Assigned (CSS) → v67 | No |
| 4 | Left column: Old Town buttons + duplicate OSM credit on joystick; #bars/#sandboxHud overlap; text below 11px floor (8–10.5px) | Built, overlapping | HUD | Assigned (CSS) → v67 | No |
| 5 | Street junctions: kerbs/markings run through, coplanar roads z-fight (street() 5824–5856); raw SHINGLE_FLINT label (renderChip ~29195) | Built, unfinished | World | PATCHED on scratch; renderPanel() dev label ~29226 left as-is | No |
| 6 | Liberation feel: window emissive, lamps, beacon flame (blue-grey→gold) driven by area amount; 4–6s wave front reusing v21 ring; colour floor 16% vs bible sat×0.45 | Designed only | VFX (moved from World, Wave 1) | Proposal: /workspace/cb-graphics/world/PROPOSAL_for_Neil.md | Yes |
| 7 | Portraits: #cutFace static generic SVG for all speakers (6307–6317); CBDialogue has none | Placeholder | Characters (Wave 1) | Brief + create-screen brief; notes: /workspace/cb-graphics/world/PORTRAIT_NOTES.md | Yes (new likenesses) |
| 8 | Front-door polish: no NoobsTech loading screen; menu says "v24 · GRAFT"; no gender choice in char creation; 3 shop UIs in DOM, trade/talk buttons 38–40px | Designed only / stale | HUD (loading screen + touch targets, Wave 1) | Next after v67 | Loading screen + gender: yes |

## Neil decisions needed
1. Isometric: docs ask for it, v66 is Three.js perspective 3D. Keep 3D (recommended, it performs fine at ~55 draw calls/132k tris) or commit to an iso camera?
2. Gameplay trigger for enemy captions/boss intros (nothing calls them in v66) + shared bark queue with #cb24bark.
3. Liberation feel package (#6) and the colour floor value.
4. Portrait direction (original, non-likeness art) — approve brief before any drawing.
5. NoobsTech loading screen + gender choice in character creation.

## Do-not-touch (all lanes)
Silence timing/rings/HUD (ah(), core loop ~4512), Silence cue audio (~4883), CB66 suppression (29780–29783), core grey→colour restoration (4502–4512), Silence-arena markings (5864–5865), canon dialogue/likenesses. Never edit v66; no version minting.

## Addendum (QA baseline, GRAPHICS_QA_V66.md)
- HUD covers ~45% of frame at 800x360, ~51% at 740x360 (target ≤15%; desktop 15.7%). Under-44px targets: Low FX 26, Day/night 28, Fullscreen 38, Build 36. → HUD, folds into items 3–4.
- Portrait 360x800: launch buttons draw over the "Landscape only" gate. → HUD.
- Menu: HUD shows through, class cards clipped at 740/800 wide; static <title> says v65. → HUD item 8.
- Hero ~64px tall at 800x360 vs spec 110–130px; camera pitch ~32° vs 38–42°. → Neil decision (camera).
- Silence display observed working (skills 2–3 locked, attack/skill 1 live). 0 console errors.
Extra Neil decisions: which HUD layout is final (UI swarm vs camera/HUD declutter into phone); Union Jack title vs bible paper title; canon opening-scene character creation vs class-select menu.

## Wave 1 additions (Producer lane board /workspace/cb-producer/LANES_WAVE1.md; reassignments via CB Producer)
| 9 | Icon + licence audit (CC0/CC BY credits, SVG-not-emoji rule, 🔇/🔔 exceptions) | Built, unaudited | Icons | Wave 1 | Only if a licence fails |
| 10 | Future-county prefabs (pier, town, shires, north) | Designed only | Biomes | Wave 1, low priority behind 1–8 | Canon/county scope: yes |
