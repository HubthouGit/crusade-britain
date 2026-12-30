# Create-figures brief: male and female player figures (proposal, canon locked)

Author: CB Graphics Characters, for CB Graphics and Neil. 30 Dec 2026.
**Brief only. Nothing drawn, no HTML edited.** Backlog #8 lists "gender choice in char creation" as a Neil decision. **The gender choice mechanism is still pending Neil.** This brief specifies the figures so they are ready whichever way he decides. It does not assume a gender screen exists or will exist.
£0. Procedural SVG, canvas or Three.js only. Original designs only. Canon locked.

Inputs: `/workspace/cb-graphics/STYLE_DIRECTION.md` (revised wardrobe 15:27), `docs/CLASS_WEAPONS_ARMOUR.md` §2–7 and §11, `docs/OPENING_SCENE.md` line 13, `docs/GRAPHICS_BIBLE.md`, `docs/GRAPHICS_SWARM_UI.md` §3, `docs/RULES.md`, `CHARACTER_AUDIT_v67.md`.

## 1. Where creation happens in canon

OPENING_SCENE.md line 13: in your broken house, "a work jacket on a hook — **this is character creation**: pick up the jacket / tools / kit that was your life… The cracked hall mirror is appearance. No menus that break the world."

So the figures belong to two diegetic moments, not a separate menu screen:
- **Kit on the hook:** the class choice. Each kit hangs or lies as the job it names. Picking it up dresses the hero.
- **Cracked hall mirror:** appearance. This is where a male or female figure would be seen, **if** Neil approves a gender choice, and wherever he decides it is offered.

The current build uses the start-menu class cards (`#menu`, lines 83–96). Whether the menu stays as a stand-in until the opening scene is built is a Neil decision (backlog addendum). The figure specs below work in either place.

## 2. Today (v67)

- The menu has four text cards with emoji (lines 91–94), and no portraits or figures on the cards.
- One menu hero SVG, `#menuHero22` (5952–5965): flat cap, long coat, waistcoat, watch chain. It is male-coded, and there is no female figure.
- No gender or appearance choice exists. `heroGender` appears only as an unused address-term input (26686–26697).
- Cards are covered by HUD elements: the Medic card at 740×360 and 915×412, the Scrapper card at 640×360. See the audit §3.
- In-world hero kits exist in 3D (v21 `KITS` 5551+, v29 kits 18636–18720), on one body.

## 3. Style

- **Rendering and mood:** atmospheric, painterly but grounded, early-20th-century in feel. Rainy, low sun or dusk, rim light on collars and shoulders, muted blues, slates and greys, warm sunset and lamp accents. Amber stays sacred.
- **Proportions:** Style 2 kept. Slightly large head and hands, sharp jaw, layered clothing.
- **Clothing:** modern British work kit that names the job from the silhouette, per CLASS_WEAPONS_ARMOUR.md. Period tailoring reaches the player only through Breakwater's suit, flat cap and long coat. Otherwise it is for NPCs and atmosphere.
- **True scale:** RULES.md gives average UK heights of 1.758 m (man) and 1.621 m (woman). Use them for the in-world bodies. On the mirror or card figures, keep the same relative proportions.

## 4. Parity rules (male and female)

1. **Same kit, fitted to each body, same silhouette tell.** The female figure is an equal counterpart, not a recoloured or reskinned male. Fit changes cut, seam lines and how the kit sits. It never changes the job, the kit items or the tell.
2. **Same stance language and presence.** Both stand as workers ready for the job: grounded, practical, hands in pockets or on the tool where that suits the class. Neither is posed decoratively. Nothing is sexualised: no exaggerated body shapes, no cut-down kit.
3. **Same detail budget and rendering quality** for both.
4. **Same readability at phone size.** Each figure must pass the silhouette test in both versions.
5. **Difference comes from body profile, hair mass and fit**, following MODELLING_ENEMIES_NPCS.md:97 ("Gender, age and build read through profile + hair mass + palette + prop"). Whether that means one body with profile edits or two bodies is part of Neil's pending gender decision. Docs call separate bodies a scope trap.
6. Hair: practical and job-appropriate. Tied back for the Medic and Boffin so kit reads. No franchise haircuts.

## 5. Per-class table

| Class | Male kit | Female kit | Silhouette cue that names the job | Weapon (doc) | Colour accent |
|---|---|---|---|---|---|
| Breakwater (tank), ex-door supervisor | Suit, flat cap, long coat; stab-resistant vest under the jacket (squared chest, vest edge at the collar); bodycam, radio on shoulder strap, cut-resistant gloves; suit trousers, polished tread boots | Same kit fitted to her body: tailored suit and waistcoat, flat cap, long coat, vest under the jacket, bodycam, radio, gloves, same trousers and boots. Hair clear of the brim | Flat cap + long coat flare + shield block; widest shoulders. **Only class with the cap and period tailoring** | Harbour shield + baton | Thin hi-vis orange shield-edge stripe; charcoal/navy |
| Boffin (gadget DPS), shed inventor | Workshop PPE: goggles up on forehead, ear defenders round neck, heavy canvas apron over coat, tool belt with jam jars, coil backpack with sagging cable, knee pads, boots | Same PPE fitted to her body: goggles, ear defenders, canvas apron, tool belt, coil pack, knee pads, boots. Hair tied back | Goggles pushed up + coil-pack hump + apron shape | Arc Rivet Gun (reads as a tool) | Cyan coil-cell glow only; brown leather, brass, teal glass |
| Scrapper (melee), ex-boxer/grafter | Jeans, t-shirt under open overshirt or hoodie, hand wraps, trainers, ankle supports, one knee brace. **No cap by default** | Same kit fitted to her body: jeans, t-shirt, open overshirt or hoodie, wraps, trainers, supports, knee brace. No cap by default | Bat diagonal + taped fists; bare or wrapped forearms | Weighted cricket bat + taped fists | Red tape band on bat and wraps |
| Street Medic (healer), night-shift paramedic | Muted hi-vis softshell, cargo trousers with knee pockets, safety boots, nitrile gloves, medic backpack with paddles clipped on, head torch, radio | Same kit fitted to her body: hi-vis softshell, cargo trousers, boots, nitrile gloves, medic backpack, head torch, radio. Hair tied back | Hi-vis block + paddles + medic pack | Defib paddles + trauma kit | Green accents; hi-vis muted for the grey grade |

**Tier layers (§7).** Each tier adds one readable layer, the same for male and female:

| Class | T1 Found kit | T2 Rota-issued | T3 County kit | T4 Beacon kit |
|---|---|---|---|---|
| Breakwater | Base suit, cap and long coat, worn and personal | Armband + vest refit | Local material, e.g. Dover harbour plate on the shield face | Amber stitch detail, rationed |
| Boffin | Base PPE, worn | Armband + new apron | Local material, e.g. oast-house canvas apron | Amber stitch detail |
| Scrapper | Base jeans, tee and wraps | Armband + fresh wraps | Local detail, e.g. bat re-taped in Stade net twine | Amber stitch detail |
| Street Medic | Base hi-vis kit | Armband + new softshell | Local detail, e.g. Dungeness lifeboat-station reflective pattern | Amber stitch detail |

## 6. How class shows

- **On the hook (kit choice):** each kit is shown as an object with its tell: Breakwater's long coat and cap with the shield leaning beside it; the Boffin's apron with goggles and coil pack; the Scrapper's bat, wraps and trainers; the Medic's hi-vis softshell and medic pack.
- **In the mirror (appearance):** the hero wears the chosen kit, in the chosen body. The mirror is cracked, so the figure is seen in a few shards. Keep the silhouette complete in the largest shard.
- **Class cards (menu stand-in):** portrait or figure on the top 55% of the card (bible §8), then the serif name, role and one line. Replace the emoji with the figure or a kit silhouette.
- **Grey to colour:** the opening house is grey, so the figures start muted and cold. Kit colour returns with liberation.

## 7. Sizes for phone landscape

| Use | 740×360 | 640×360 | 915×412 |
|---|---|---|---|
| Mirror figure (full body) | about 110–150 px tall | about 110–140 px | about 150–190 px |
| Class card figure (top 55% of card) | card about 168 px wide (bible), figure about 80–90 px tall | 2×2 grid if needed, figure about 70–80 px | card about 168–190 px, figure about 90–100 px |
| Kit on the hook | about 70–100 px tall | about 70–90 px | about 90–120 px |
| Chip / small badge | 48 px (see portrait brief) | 48 px | 48 px |

Touch targets stay at least 44 px. Text stays at least 11 px. Card `<small>` text is 10 px today.

## 8. Technique

- Procedural inline SVG for mirror, hook and card figures: layered parts (body profile, kit layers, headwear, prop, rim light), painterly through two or three tone steps and soft edges. No external images.
- The in-world 3D hero keeps the existing rounded rig and kits. Any female body is a profile or fit variant, subject to Neil's decision.
- Grey to colour through a CSS filter or tint driven by the area's liberation amount, read-only.
- Budget: 0 extra draw calls for SVG figures. Keep the current ~55 draw calls in the world.

## 9. Guardrails

- Original designs only. No likeness of any actor or real person.
- Nothing from any TV show, film or game: no recognisable characters, copied costumes, logos, title treatments or franchise motifs.
- Generic kit only. No NHS, SIA, police or brand insignia, and no military or sci-fi gear (CLASS_WEAPONS_ARMOUR.md §1.1).
- Period look used generically. References are for look only, never traced.
- £0. Canon dialogue and story untouched.

## 10. Acceptance criteria

1. At 740×360, 640×360 and 915×412, a stranger can name each class from the silhouette alone, in both the male and female versions.
2. Male and female versions of a class share kit items, tell and accent. They differ only in body profile, hair mass and fit. Side-by-side review by CB Graphics.
3. Parity: equal stance, presence, detail and rendering. Nothing sexualised.
4. Breakwater is the only player class with the flat cap and period tailoring. The Scrapper has no cap unless Neil decides otherwise.
5. The figures fit the canon opening (kit on the hook, cracked hall mirror) and also work on the menu cards if the menu stays.
6. Grey opening shows muted figures. Freed states show colour returning.
7. Style-2 proportions are visible, and the rendering is painterly and rainy, not flat cartoon.
8. No likeness, franchise or brand marks. No card or figure is covered by HUD elements. This depends on the HUD lane's menu layering.
9. £0, no external requests, and no HTML edits from this lane.

## 11. References (look only)

| Reference | Licence (checked 30 Dec 2026) | URL |
|---|---|---|
| "Men in flat caps circa 1900", Beverley, East Yorkshire | Flickr Commons "No known copyright restrictions" (not CC; reference only) | https://commons.wikimedia.org/wiki/File:Men_in_flat_caps_circa_1900_(archive_ref_DDX1319-6-22)_(25811767006).jpg |
| "Old London Street Scenes (1903)" | Public domain (UK, author unknown) | https://commons.wikimedia.org/wiki/File:Old_London_Street_Scenes_(1903).webm |
| "Coats Dec 1900", Sartorial Art Journal | Public domain | https://commons.wikimedia.org/wiki/File:Coats_Dec_1900.jpg |

These show period atmosphere, light and Breakwater's tailoring. They are not sources for faces. No verified CC0/CC BY reference for modern British work kit was gathered. Modern kit should be designed from the doc descriptions, generically.

## 12. Open questions for Neil / CB Graphics

1. **Gender choice mechanism:** whether, where and how the player picks male or female (mirror, earlier step, or none). Pending Neil. Backlog #8.
2. Canon opening-scene creation vs the class-select menu: which is the target for these figures?
3. One body with profile and fit variants, or separate male and female bodies? Docs warn that separate bodies are a scope trap.
4. Should the hero's gender affect anything beyond the figure (for example gendered address terms)? G3 recommends endearments independent of hero gender.
5. CLASS_WEAPONS_ARMOUR.md §11: baton dark wood (default) vs black composite; Breakwater bodycam/radio yes (default) or pure suit-and-cap; Scrapper head no cap (default) vs backwards cap; Medic hi-vis muted softshell (default) vs brighter; Boffin canvas apron (default) vs long coat only.
6. Approve the figure direction before any drawing.
