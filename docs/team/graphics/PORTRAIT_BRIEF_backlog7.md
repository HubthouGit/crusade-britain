# Portrait brief: backlog #7, dialogue portraits (proposal, canon locked)

Author: CB Graphics Characters, for CB Graphics and Neil. 30 Dec 2026.
**Brief only. Nothing drawn, no HTML edited.** Any new character likeness needs Neil's approval before drawing (BACKLOG #7, lane board "Neil gate: yes").
£0. Procedural inline SVG or canvas only. Original designs only. Canon locked.

Inputs: `/workspace/cb-graphics/world/PORTRAIT_NOTES.md` (starting point), `/workspace/cb-graphics/STYLE_DIRECTION.md` (style canon, revised wardrobe 15:27), `docs/CLASS_WEAPONS_ARMOUR.md` §2–7 and §11, `docs/GRAPHICS_BIBLE.md` §8, `docs/GRAPHICS_SWARM_UI.md` §3 and §7, `docs/NPC_CUTSCENE.md` §4, `CHARACTER_AUDIT_v67.md`.

## 1. Today (v67)

- `#cutFace` (SVG at lines 6308–6318, CSS at 6298) is one static generic bust: cap, coat, dot eyes, smile, gold medallion. `sync()` (6332–6337) never changes it, so Dot Dover and the Official get the identical figure (see `shots/v67-*-talk-dot-cutscene.png` and `shots/v67-*-talk-official-cutscene.png`). It wraps only the legacy `#qdlg`.
- CBDialogue `render()` (26955–26958) draws no portrait. The Talk Screen is a text card (`shots/v67-*-talkscreen-*.png`).
- Neither reacts to grey to colour.

## 2. Which speakers need portraits

Only speakers that exist in v67 code or canon are listed. Nothing is invented.

| Speaker | Where in v67 | Tier | Portrait priority |
|---|---|---|---|
| Dot Dover | `#qdlg` quest lines 4529+; CBDialogue `dot-bell-talk` 26754 | Helper, canon (71, fisher, ex-lifeboat) | P0 |
| Official (Form 27B) | `#qdlg` 4542–4543 | Mandate official | P0 |
| Caseworker | CBDialogue `form27b-official-talk` 26775 | Mandate official | P0 (may share the official design with Official; see open questions) |
| Tomos Swansea | CBDialogue `tomos-bach-talk` 26761 | Helper, canon (farmer) | P1 |
| Ruth Kendal | CBDialogue `ruth-pet-talk` 26768 | Helper, canon (hunter/scout) | P1 |
| Queue Warden | `queue-warden-intro` 26791 | Mini-boss | P1 |
| Castle Binder | `castle-binder-intro` 26798 | Mini-boss | P1 |
| The Prime Mandator | `prime-mandator-intro` 26805 | Final villain, serious beat | P2, and only with Neil. CHARACTER_MODELS.md: "calm, ordinary, immaculate… horror by polish" |
| Hero ("YOU") | CBDialogue hero lines and choice reactions | Player | P2. Must follow the player's class and, if Neil approves one, gender. Show from behind or as a small chip, per NPC_CUTSCENE layout |
| Narration lines with an empty speaker | `#qdlg` 4532, 4545, 4557 | none | No portrait. Show the fallback chip or none |
| Mags Rye, Sal Whitby, Priya York, Old Ken Kenilworth, Jess Carlisle, Finn Oban | Canon helpers, no dialogue scene in v67 | Helper | Later. Reserve slots only |

## 3. Style: how painterly rendering and Style-2 proportions combine

The lead has settled this: **keep Style-2 proportions.** Painterly realism is the rendering, light and mood laid over them.

- **Proportions (Style 2):** slightly large head and hands, sharp jaw, layered clothing. These carry readability at small sizes.
- **Rendering (painterly, grounded):** soft-edged brush-like shading instead of flat fills. Two or three tone steps per material, with visible but restrained stroke direction on coats and cloth. No outlines heavier than 1 px at chip size.
- **Light (Style 1 mood):** rainy, low sun or dusk. A cool rim light on the collar, cap brim or shoulders from one side, and a warm accent on the lit cheek or kit edge. Background is a soft blue-grey wash with drizzle streaks.
- **Palette:** muted industrial blues, slates and greys as the base. Warm sunset and lamp accents. Amber stays sacred: only liberation, the Beacon, or the hero's flame.
- **Wardrobe:** player classes wear modern job kit (see the table in §5). Period tailoring (high collar, waistcoat and watch chain, striped shirt, tie) is for atmosphere and NPCs. Officials and Mandate figures may use it as "placeless" dress only if Neil agrees. Nothing about it may resemble a TV, film or game costume.

## 4. Shared construction (procedural, one function per speaker)

Build every portrait from the same layered SVG parts, so the cast looks like one game:

1. **Backdrop disc or panel:** blue-grey wash, drizzle.
2. **Shoulders and torso:** the kit layer. This is the main identifier.
3. **Neck and collar:** high collar, softshell collar, tee neckline, and so on.
4. **Head:** Style-2 skull with a sharp jaw. Skin tone from a small shared ramp.
5. **Hair mass or headwear:** the second identifier (for example Dot's headscarf or hair shape, the Boffin's goggles).
6. **Prop:** the third identifier, at the shoulder or chest edge (oar, clipboard, bat handle, paddles).
7. **Rim light:** one stroke on the lit side.

**Distinguishing speakers without likeness:**
- Use silhouette, kit, headwear, prop, posture and age cues (for example Dot at 71 and Ken at 80 read through stoop and hair mass, per MODELLING_ENEMIES_NPCS.md profiles).
- Faces stay simplified: brow, nose shadow, mouth line. No individually modelled likeness, no photo tracing, no real person as reference for a face.
- Officials get the "grey-form" treatment from the bible: placeless, smooth, desaturated, with a clipboard or stamp prop.
- Each speaker gets a fixed seed for small variation, never a random face.

## 5. Per-class table (player hero portraits and class chips)

Source: CLASS_WEAPONS_ARMOUR.md §2–7 and STYLE_DIRECTION.md revised wardrobe. Male and female wear the **same kit, fitted to each body, with the same silhouette tell**. The female fitting changes cut and fit only, never the job or the tell. Nothing is sexualised.

| Class | Male kit | Female kit | Silhouette cue that names the job | Weapon (doc) | Colour accent |
|---|---|---|---|---|---|
| Breakwater (tank), ex-door supervisor | Suit, flat cap, long coat; stab-resistant vest under the jacket; bodycam, radio, cut-resistant gloves | Same kit fitted to her body: tailored suit jacket and waistcoat, flat cap, long coat, vest under the jacket, bodycam, radio, gloves. Hair clear of the cap brim so the cap reads | Flat cap + long coat + shield block. **The only class with the cap and the period tailoring** | Harbour shield + baton | Thin hi-vis orange shield-edge stripe; charcoal/navy suit. Watch-chain glint is warm, not amber-sacred |
| Boffin (gadget DPS), shed inventor | Workshop PPE: goggles up on forehead, ear defenders round neck, canvas apron, tool belt, coil backpack | Same PPE fitted to her body: goggles, ear defenders, apron, tool belt, coil pack. Hair tied back so goggles and pack read | Goggles pushed up + coil-pack hump | Arc Rivet Gun (a tool, never rifle-like) | Electric cyan on the coil cell only; brown leather, brass, teal glass |
| Scrapper (melee), ex-boxer/grafter | Jeans, t-shirt under open overshirt or hoodie, hand wraps, trainers, taped joints. **No cap by default** | Same kit fitted to her body: jeans, t-shirt, open overshirt or hoodie, wraps, trainers, taped joints. No cap by default | Bat diagonal + taped fists; bare or wrapped forearms | Weighted cricket bat + taped fists | Red tape band on the bat and wraps |
| Street Medic (healer), night-shift paramedic | Modern paramedic kit: muted hi-vis softshell, cargo trousers, boots, nitrile gloves, medic backpack, head torch | Same kit fitted to her body: hi-vis softshell, cargo trousers, boots, nitrile gloves, medic backpack, head torch. Hair tied back | Hi-vis block + paddles + medic pack | Defib paddles + trauma kit | Green accents; hi-vis muted for the grey grade |

**Tier layers (§7).** Each tier changes one readable layer, for both male and female:

| Class | T1 Found kit | T2 Rota-issued | T3 County kit | T4 Beacon kit |
|---|---|---|---|---|
| Breakwater | Base suit, cap, long coat, worn | Armband + vest refit | Local material, e.g. Dover harbour plate on the shield face (Kent example) | Amber stitch detail, rationed |
| Boffin | Base PPE, worn | Armband + new apron | Local material, e.g. oast-house canvas apron (Kent example) | Amber stitch detail |
| Scrapper | Base jeans, tee, wraps | Armband + fresh wraps | Local detail, e.g. bat re-taped in Stade net twine (Hastings example) | Amber stitch detail |
| Street Medic | Base hi-vis kit | Armband + new softshell | Local detail, e.g. Dungeness lifeboat-station reflective pattern (Kent example) | Amber stitch detail |

At the 48 px chip, show at most the T2 armband. Later tiers are optional detail and must not change the tell.

**Grey to colour on kit:** in a grey area the portrait and kit are desaturated to cold blue-grey, with lower brightness. On liberation, warmth and saturation return with the area. Brightness and warmth carry the change, not hue alone.

## 6. The 48 px portrait chip: precise spec

| Property | Spec |
|---|---|
| Size | 48×48 CSS px at all phone landscape sizes (740×360, 640×360, 915×412). Never scaled below 40 px. Optional 56 px on the cutscene name plate at 915×412 only |
| Shape | Rounded square, 6 px corner radius. (A circle crops shoulders and props, which carry the tell.) |
| Border | 1.5 px solid. Locals and helpers: `rgba(240,168,50,.70)` (`--cb-amber`). Officials and Mandate: `#8a9296` (`--cb-grey`). Hero: class accent at 70% opacity. Serious beats: border stays, no glow |
| Crop | Head-and-shoulders. Top of headwear 6% below the top edge. Chin at about 62% of the height. Shoulders and the kit tell (collar, hi-vis band, apron strap, goggle band) fill the bottom third. The prop may enter from a lower corner but must not cover the jaw |
| Placement, CBDialogue | Inside the dialogue card, left of the speaker name. Name and text shift right by 48 + 10 px. Chip vertically aligned to the top of the name line. On hero lines, show the hero chip or none (open question) |
| Placement, `#cutFace` cutscene | Keep the large left figure. Add the chip beside `#cutWho` only if the large figure is not visible. Don't show both at once unless Neil wants it |
| Speaker change | Swap the chip content when the speaking line changes (`line.speaker === 'hero'` vs `sc.npc`) |
| Fallback | Unknown speaker, or narration with an empty speaker: a neutral grey rounded-square with a simple collar-and-shoulders silhouette and no face. Never a broken image, never another speaker's portrait |
| Grey to colour | Wrap the chip in a CSS filter driven by the current area's `CB18.liberation()[area].amount`: grey = `saturate(.25) brightness(.85)` with a cool tint; freed = no filter. Read the value only; do not touch the core restoration code (4502–4512) |
| Accessibility | Decorative (`aria-hidden="true"`), because the speaker name is always text. Meaning never rests on colour alone: the name label and border style differ for officials |
| Budget | Inline SVG, no network, no image decode. Under 4 KB of markup per speaker. 0 draw calls |

**How the look reads at 48 px:** painterly detail drops away, so the chip relies on three things: the headwear or hair-mass shape, the collar and shoulder kit shape, and one accent colour. Brush texture becomes a soft two-tone shade. Test each chip at 48 px in greyscale. If the class or speaker can't be named from the silhouette alone, the design fails (CLASS_WEAPONS_ARMOUR.md: "if a stranger at phone size cannot name the job from the silhouette, the design has failed").

**Large cutscene figure (`#cutFace` slot):** keep the current box, about 165×270 px at 740/640 and 189×309 px at 915×412. Same construction as the chip, with more rendering: three tone steps, rim light, drizzle. Bust to mid-thigh so the kit and prop read.

## 7. Where it would hook in (description only, no edits)

- **`#cutFace` (6308–6318):** replace the static SVG content with a lookup by speaker. The speaker is `#cutWho` / `#qwho` text ("DOT DOVER", "OFFICIAL", or empty). Keep the element id, viewBox and CSS position, so layout is unchanged. Apply the liberation filter on the wrapper.
- **CBDialogue `render()` (26955–26958):** insert the chip markup before the speaker-name `<div>`, and make the name and text row a flex row. Do the same in the choice-reaction branch (around 26970–26975), where both YOU and the NPC speak. Use `sc.npc` and `line.speaker` as keys. Don't change text, choices, pause ownership or skip behaviour.
- **Data:** a small `PORTRAITS` map from speaker key to part parameters, kept in one place and shared by both screens.
- Do-not-touch zones stay untouched: Silence (~4512, ~4883), CB66 suppression (29780–29783), grey-to-colour restoration (4502–4512), arena markings, canon dialogue.

## 8. Acceptance criteria

1. Each P0/P1 speaker has a distinct portrait. In a blind test at 740×360, Dot, the Official, Tomos and Ruth are told apart by silhouette, kit and prop without reading the name.
2. The 48 px chip meets the size, border, crop and placement spec at 740×360, 640×360 and 915×412, and never overlaps text, Skip or choices.
3. Unknown speakers get the fallback, never another speaker's face.
4. Grey areas show muted, cold portraits. Freed areas show warm, saturated ones. Brightness and warmth change, not hue alone.
5. Style-2 proportions are visible: slightly large head and hands, sharp jaw, layered kit. Rendering is painterly, not flat-fill cartoon, and has no cartoon smile.
6. Class chips name the job from the silhouette, and male and female versions share the kit and tell.
7. No real-person or actor likeness, no franchise costume or motif, no NHS, SIA, police or brand marks. CB Graphics and Neil review side by side.
8. £0, no external requests, syntax check passes, 0 console errors, Silence invariant unchanged.

## 9. References (look only, never traced or shipped)

| Reference | Licence (checked 30 Dec 2026 on the file page) | URL |
|---|---|---|
| "Men in flat caps circa 1900", Beverley, East Yorkshire, East Riding Archives | Flickr Commons "No known copyright restrictions". Not a CC licence, so reference only | https://commons.wikimedia.org/wiki/File:Men_in_flat_caps_circa_1900_(archive_ref_DDX1319-6-22)_(25811767006).jpg |
| "Old London Street Scenes (1903)", Edwardian London street footage | Public domain (UK, author unknown) | https://commons.wikimedia.org/wiki/File:Old_London_Street_Scenes_(1903).webm |
| "Coats Dec 1900", men's top coat and overcoat, Sartorial Art Journal, Dec 1900 | Public domain | https://commons.wikimedia.org/wiki/File:Coats_Dec_1900.jpg |
| game-icons.net icons already in the build | CC BY 3.0, credit required (verified at https://game-icons.net/about.html) | https://game-icons.net |

Public domain and "no known restrictions" are not CC0 or CC BY. They are listed as period reference only. No reference image is to be downloaded into the game. Real people in period photos must not be used as face references.

## 10. Options for the portrait approach (from PORTRAIT_NOTES.md, updated)

1. **Role emblems** (40 px icon, no figure). Lowest risk, but doesn't meet the 48 px portrait chip.
2. **Simplified bust with kit and prop, painterly shading** (recommended). Human warmth, no facial likeness, reads at 48 px through silhouette.
3. **Keep CBDialogue text-only and only tint `#cutFace`.** Cheapest, but leaves backlog #7 unresolved.

## 11. Open questions for Neil / CB Graphics

1. Approve the portrait direction (option 2?) before any drawing. Backlog #7.
2. Should the Official and the Caseworker share one design?
3. Should the hero appear in dialogue, and if so, from behind or as a chip? Does the hero portrait follow class and gender?
4. Sal Whitby's gender differs between canon files (STORY_COMPLETE "she", WORLD_DEEP_DIVE "his"). This needs settling before Sal gets a portrait.
5. May officials wear period tailoring as "placeless" dress, or modern generic official dress?
6. The Prime Mandator portrait: yes or no, and when?
7. Helper clothing, hair and faces are not described in any doc. Who defines them: Neil, or CB Narrative with Neil's approval?
8. CLASS_WEAPONS_ARMOUR.md §11 decisions that affect portraits: Breakwater bodycam/radio (default yes); Scrapper head, no cap (default) vs backwards cap; Medic hi-vis, muted softshell (default) vs brighter; Boffin apron (default) vs long coat only; baton wood vs composite.
9. Gender choice mechanism for the hero: still pending Neil.
