# Crusade Britain: character visuals audit, v67 HUDTidy

Author: CB Graphics Characters. 30 Dec 2026. Read-only audit: briefs only, nothing drawn, no patches.
Base: `/workspace/cb-repo/game/Crusade_Britain_v67_HUDTidy.html`, SHA-256 `84b3f09d…d119`, unchanged before and after this audit. Nothing in the repo was edited, committed or pushed.
Style canon used: `/workspace/cb-graphics/STYLE_DIRECTION.md` (revised wardrobe, 15:27), `docs/CLASS_WEAPONS_ARMOUR.md`, `docs/GRAPHICS_BIBLE.md`, `docs/RULES.md`, `docs/OPENING_SCENE.md`. Starting point for portraits: `/workspace/cb-graphics/world/PORTRAIT_NOTES.md`.

## 1. What the docs say (canon and direction)

- **Hero:** an ordinary St Leonards local who volunteered. Nobody anointed them (CANON.md). No doc gives the hero a gender, age or appearance.
- **Character creation in canon:** OPENING_SCENE.md line 13 puts it inside the opening. You pick up "the jacket / tools / kit that was your life", and "the cracked hall mirror is appearance". It adds: "No menus that break the world." The build has a class-select menu instead. The graphics backlog lists "canon opening-scene character creation vs class-select menu" as a Neil decision.
- **Gender choice:** Neil's uploaded NoobsTech v15 had a gender screen (TEAM_BRIEF.md line 24: "preload → gender → 4 classes"). The current lineage dropped it. Backlog #8 lists "no gender choice in char creation" and marks "gender: yes" as a Neil decision. **It is still pending.** Several docs call separate male/female bodies a scope trap and prefer one body with profile, hair and kit variation (GRAPHICS_SWARM_CHARACTERS.md:22–24, CHARACTER_MODELS.md:415–417, MODELLING_ENEMIES_NPCS.md:97–98).
- **Classes:** four. Breakwater (tank), Boffin (gadget DPS), Scrapper (melee), Street Medic (healer). CLASS_WEAPONS_ARMOUR.md §2–7 gives each class's job kit, weapon, silhouette tell, accent and tier layers. It is a design proposal for Neil, and STYLE_DIRECTION.md adopts its wardrobe.
- **Style:** STYLE_DIRECTION.md sets an atmospheric, painterly but grounded early-20th-century look with rainy rim light, muted blues and greys and warm accents. It keeps Style-2 proportions (slightly large head and hands, sharp jaw, layered tailoring). Playable clothing is modern job kit per class, the same kit for male and female fitted to each body. Period tailoring is for atmosphere and NPCs, and reaches the player only through Breakwater's suit and long coat.
- **Grey to colour:** RULES.md says colour returns per freed area only. CLASS_WEAPONS_ARMOUR.md §1.4 says the grey-zone grade desaturates kit with the street, and freed colour returns to the kit with the area.
- **Portraits:** GRAPHICS_BIBLE.md §8 and GRAPHICS_SWARM_UI.md §3 and §7 call for static class-card portraits (Style-2 proportions under Style-1 light) and a 48 px portrait chip in dialogue. NPC_CUTSCENE.md §4 defers painted portraits. Backlog #7 says new likenesses need Neil.
- **Helpers:** canon names Mags Rye, Dot Dover, Sal Whitby, Priya York, Old Ken Kenilworth, Jess Carlisle, Tomos Swansea, Finn Oban and Ruth Kendal. Ages and jobs are in WORLD_DEEP_DIVE.md:86–93. **No doc describes any helper's clothing, hair or face.** One conflict: STORY_COMPLETE.md:68 and :124 call Sal "she", while WORLD_DEEP_DIVE.md:87 says "his old crew's tools".

## 2. Inventory (v67 line numbers; v66 is one line earlier after line 5945)

| Element | Location / lines (v67) | Technique | Licence status | Issues |
|---|---|---|---|---|
| Start menu / "create screen" | `#menu` 83–96; class buttons 91–94; CSS 45, 49–52; restyle 5669–5673 | DOM buttons | Project code | Class choice only. No appearance or gender choice, and no separate create screen exists. HUD, minimap, Packs, History+, 1066 and the dock show through the menu. |
| Class icons on cards | 91–94 (static emoji 🛡 🔧 🥊 🚑). `applyLook()` 4666–4674 rewrites each card with `LOOKS[cls].label`, which carries the same emoji (LOOKS 4655–4663). Pips added at 5700–5705 | System emoji glyph in text | Emoji font of the device. No asset embedded | Platform-dependent rendering. Bible §11.13 says meaning is never carried by emoji alone; here the class name text carries it, so that is acceptable. The icons are about 13 px and not distinct enough to tell classes apart by silhouette. Card text is 12.5 px, and the `<small>` lines are 10 px, below the 11 px floor. |
| Class portraits on cards | none | none | n/a | The bible's static class portraits are not built. |
| Menu hero figure | `#menuHero22`, CSS 5947–5948, SVG 5952–5965 | Inline SVG, flat shapes: flat cap, long coat, waistcoat, watch chain, rain | Original procedural | One male-coded figure. It overlaps the right-hand class card (see §3). Opacity is .55 at ≤760 px wide but .96 at 915 px. |
| In-world hero | Core rig `Pe=Qx()` (4512). v19 LOOKS parts 4655–4663. v21 kits `KITS` 5551+. v29 CPU-skinned rounded hero 18296+, kits 18636–18720 | Three.js procedural meshes, vertex colours | Original procedural | Class kits exist in 3D. One body, no gender variants. |
| HUD attack/skill icons | CB24HUD 7012–7106, `CLASSES` 7053–7058 | Inline SVG paths | game-icons.net CC BY 3.0 (Lorc, Delapouite), credited in Settings. Kenney CC0 key glyphs | Fine. These are skill icons, not class portraits. Owned by the Icons lane. |
| Cutscene portrait | `#cut23` / `#cutFace`: CSS 6293–6298, SVG 6308–6318, `sync()` 6332–6337 | One static inline SVG, viewBox 0 0 220 360 | Original procedural | The same figure for every speaker. It wraps the legacy `#qdlg` (4584, 4602–4606) only. |
| Talk Screen (CBDialogue) | Renderer comment 26924; `render()` 26955–26958; scenes 26754–26810 | DOM card, text only | Project code | No portrait (0 svg/img/canvas inside `#cb-dialogue`). Menu and HUD show faintly through the 92% backdrop. |
| In-world Dot | `addFigure("official", DOT.x, DOT.z, …)` 4592. Core `makeFigure` = `jx` at 4512. Also 6953–6954 and 17150–17155 | Three.js box figure, "official" kind | Original procedural | Dot, a helper, uses the official figure kind. Boxy, against the "rounded characters" rule. |
| Base64 images | 10753, 11807, 12378 (texture atlas) | WebP data URIs | Poly Haven CC0 per LICENCES.md | Textures only, no character art. |

Line check requested by the lead: in v66, `#cutFace` is at 6307–6317 and CBDialogue `render()` at 26954. **In v67 they are at 6308–6318 and 26955–26958.** v67 adds one line at 5946.

## 3. Screenshots and measurements

All in `/workspace/cb-characters/shots/`, headless Chrome, DPR 1:
- Menu / class picker: `v67-{740x360,640x360,915x412}-menu-create.png`, plus `-menu-boffin-selected.png`.
- Quest cutscene with `#cutFace`: `v67-*-talk-dot-cutscene.png` (Dot) and `v67-*-talk-official-cutscene.png` (Official).
- CBDialogue Talk Screen: `v67-*-talkscreen-dot-cbdialogue.png` and `v67-*-talkscreen-tomos-cbdialogue.png`.
- Measurements: `menu-measure.json`, `measure.json`, `talk-measure.json`.
- `*-talk-dot-quest.png` is a failed first attempt: the teleport missed Dot, so no dialogue opened. Ignore those three.

Findings:
- **740×360 menu:** four cards of 170×117 px. The Street Medic card (x 552–722) sits under the minimap `#map22` (626–730 × 50–132) and the History+ button. The hero SVG spans x 534–725.
- **640×360 menu:** the cards wrap 3 + 1. The Scrapper card's lower right corner is under Packs (557–630 × 140–184). The menu scrolls (scrollHeight 410 vs 360).
- **915×412 menu:** all four cards are on screen, but the hero SVG (x 678–897, opacity .96) covers the right part of the Street Medic card, and Packs (832–905 × 192–236) sits on it too. The menu scrolls (451 vs 412).
- **Cutscene:** `#cutFace` measures 164.7×269.6 px at 740 and 640 wide, and 188.5×308.5 px at 915×412. Dot and the Official get a pixel-identical figure: a smiling capped bust with a gold medallion. The HUD stays visible: class label, bars, minimap, Packs, History+, 1066, and the Old Town buttons. Packs and History+ overlap the right end of the choice buttons at every size.
- **CBDialogue:** text only. The menu cards and buttons are faintly visible behind the backdrop, most clearly at 915×412.
- **Console:** no page errors. There is one "404" resource error on some loads, probably a missing favicon or manifest. It is not character-related.

## 4. Concrete problems

1. **No per-speaker portraits.** `#cutFace` is one generic figure for Dot, the Official and anyone else. CBDialogue has none. This fails the bible's 48 px chip and the Talk Screen idea of "one face, one voice".
2. **Portraits ignore grey to colour.** `#cutFace` and `#cutStage` use fixed warm colours (skin `#a87e5e`, gold `#ffd27a`, amber glow) even in grey areas. The Official shot was taken after Grand Parade was freed, and the figure looks the same as in the grey Dot shot.
3. **Dot is drawn as an "official" in the world** (4592), which blurs helper and Mandate visually.
4. **Class cards have no portraits or silhouettes.** They use small emoji plus text. The bible asks for a portrait on the top 55% of each card.
5. **Class cards are covered on the menu** at all three sizes (Medic at 740 and 915, Scrapper at 640). The HUD lane owns menu layering (backlog #8), so this is reported, not fixed here.
6. **Male/female parity cannot be assessed.** No female figure exists anywhere, and no gender or appearance choice exists. The only menu figure is the male-coded flat-cap, long-coat hero.
7. **Canon mismatch.** Creation is a menu, but canon puts it in the opening scene (kit on the hook, cracked hall mirror).
8. **Style drift.** The current figures are flat-shaded SVG or boxy meshes. They are not painterly, and `#cutFace` has a cartoon smile that doesn't fit the gritty tone.
9. **Licence, likeness and IP:** no third-party character art, no real-person likeness and no franchise motifs were found. The emoji are device glyphs. The existing SVG figures are original and generic. Risk is low today. It rises only if new portraits are drawn, which is why the briefs set guardrails.

## 5. Prioritised fixes (proposals only; nothing built)

1. **Per-speaker portrait system** for `#cutFace` and CBDialogue, with a 48 px chip, procedural SVG, and grey-to-colour tinting. Spec in `PORTRAIT_BRIEF_backlog7.md`. Needs Neil (backlog #7).
2. **Class figures and cards for the create moment**, fitted into the canon opening scene (kit and mirror), with male and female versions wearing the same job kit. Spec in `CREATE_FIGURES_BRIEF.md`. Needs Neil (gender mechanism, opening vs menu).
3. Replace the class-card emoji with small procedural SVG kit silhouettes or bust crops from fix 2. This depends on fix 2 and on the menu layout fix.
4. Give Dot her own in-world figure instead of the "official" kind, rounded, with a helper palette. Coordinate with CB Graphics World.
5. Tie `#cutStage` lighting to the area's liberation amount (`CB18.liberation()`), so the cutscene matches grey to colour. Small, and can ship with fix 1.
6. Menu and cutscene layering: hide the HUD, Packs and History+ behind the menu and cutscene. This belongs to the HUD lane (backlog #8 and #3). Reported only.

Patches: none, per the producer's scope change (Neil approved). No diffs or patched copies were created.
