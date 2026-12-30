# Crusade Britain — Female class kit briefs

Author: CB Graphics Female, for CB Graphics and Neil (final decision-maker). 30 Dec 2026.
Text brief only. Awaiting Neil's approval before any drawing.
Sources: `/workspace/cb-repo/docs/CLASS_WEAPONS_ARMOUR.md` (cited as "class doc" §), `/workspace/cb-graphics/STYLE_DIRECTION.md`, `/workspace/cb-graphics/LANES_GRAPHICS.md`, `/workspace/cb-graphics/characters/CREATE_FIGURES_BRIEF.md`, `CHARACTER_AUDIT_v67.md` (identical copies in `/workspace/cb-characters/`), and the supporting palette and weapon notes in `GRAPHICS_BIBLE.md` and `MODELLING_WEAPONS.md`.
Lane: this brief covers the female kit (the female column of CREATE_FIGURES_BRIEF.md §5) and female create-screen figures. Male figures and the portrait system remain with CB Graphics Characters.

## Summary

| Class | Silhouette cue | Key pieces | Accent | Weapon |
|---|---|---|---|---|
| Breakwater | Flat cap + long coat + broad shield wall | Flat cap, suit, stab vest under jacket, long coat, bodycam, radio, gloves | Thin orange shield-edge stripe | Harbour shield + baton |
| Boffin | Coil-pack hump + goggles on forehead | Goggles, ear defenders, canvas apron, tool belt, coil pack | Cyan coil cell | Arc Rivet Gun |
| Scrapper | Diagonal bat + taped fists | Jeans, t-shirt, hand wraps, trainers | Red tape | Weighted cricket bat + taped fists |
| Street Medic | Hi-vis block + medic pack + raised paddles | Hi-vis softshell, cargo trousers, boots, medic backpack, head torch | Green panels and heal VFX | Defib paddles + trauma kit |

## Shared rules

- **Rendering:** playable clothing is modern British job kit per CLASS_WEAPONS_ARMOUR.md for both bodies, drawn in the overall early-20th-century painterly atmosphere and rainy light of STYLE_DIRECTION.md; period tailoring is otherwise for NPCs and atmosphere only, with Breakwater's existing suit, flat cap and long coat as the one player exception already locked by STYLE_DIRECTION.md.
- **Parity:** male and female wear the same kit items, fitted to each body, with the same silhouette tell, accent colour and weapons. All figures are original adults; practical, fully covered working clothes; no exaggerated body shapes, cropped tops or decorative poses.
- **Four figures:** read by profile, hair mass and fit. The shoulder line narrows slightly compared with the male; sleeve, torso and trouser lengths are shortened to her body; straps and belts sit on the hips without cinching the waist. Hair varies by class but never covers the class tell.
- **Originality and cost:** £0, procedural work or licence-checked CC0/CC BY (credited). No real-person likeness, no show, film, game or brand IP, no logos. Evoke real working clothes without copying a uniform: no NHS, SIA or police marks or insignia, and no green or red medical cross. No military gear or sci-fi exosuits. Amber is reserved for Beacon, liberation and T4 stitching.
- **Colour:** kit is cold and muted in unliberated areas; on liberation it regains colour, brightness and warmth with the area, without changing the kit itself. Author one texture and let the area grade do the change. Hex values below are proposed swatches, written **grey → liberated**; the grey values approximate the bible's 0.45 saturation grade and are not new canon.
- **Tiers:** per class doc §7: T1 Found kit, T2 Rota-issued, T3 County kit, T4 Beacon kit. Tiers are cumulative and the same for both bodies. Each step here changes one layer. For T2, the plain Rota armband is a small texture detail included with the single issued piece (see question 9). County details follow named examples; T3 sidegrades are A or B, never both. T4 amber is a few stitches only.
- **Readability and budget:** check every class at 740×360 and 640×360, in both colour states and at far LOD. Rounded forms; 1 unit = 1 m. Kit stays within class doc §8: merged into the body, no extra draw calls, no new bones. Small details are for close-ups only.

## Breakwater — ex-door supervisor (tank)

**Silhouette cue:** the broad shield wall beside a long coat, topped by the flat cap.

- **Base:** collared shirt and straight suit trousers, with room to hold a wide stance.
- **Mid:** stab-resistant vest under a suit jacket and waistcoat. Show it only as a slightly squared chest and a vest edge at the collar. Watch chain is a small close-up detail.
- **Outer:** calf-length charcoal long coat, worn open, with a modest shoulder line and a back vent so the coat can swing. Dark rain sheen in grey areas; drier cloth when liberated.
- **Accessories:** flat cap (default; question 1); dark close-fitting cut-resistant gloves; small bodycam on the chest with a dull red recording dot; radio on a shoulder strap; torch and keys on a retractable reel, close-up only; polished boots with tread.

**Female fit:** keep her the widest-shouldered of the four female classes. Use the same padded vest, reshaped with bust ease so it doesn't gap; narrow the shoulder seams slightly and adjust the jacket side seams. Coat hangs straight from the shoulders to the same calf length. Shades and coverage match the male. Hair is a low braid or flat bun at the nape, with everything swept back from the brim; short hair is also fine. If she wears no cap, use the same tidy low bun and keep the coat and shield unchanged.

**Colour:** charcoal and navy. **Accent:** thin hi-vis orange edge stripe on the shield only; in grey it should remain a distinct mid-value edge.

| Tier | The one layer that changes | Palette (grey → liberated) |
|---|---|---|
| T1 Found kit | Worn personal base kit | Long coat and cap `#242A33` → `#2B323D`; suit `#333C49` → `#38485C`; shirt `#9B9B9A` → `#BDB6A6`; shield `#29313B` → `#2D3A49`; shield stripe `#8D6C5B` → `#D4773D` |
| T2 Rota-issued | Mid: refitted stab vest under the same jacket, with plain Rota armband on the jacket sleeve | Vest edge `#333B45` → `#394653`; armband `#8B8F90` → `#A7A99F`; rest as T1 |
| T3 County kit | Weapon: shield face re-skinned (Kent: Dover harbour plate with dull fittings), updated stencil | Shield plate `#737777` → `#8A8D80`; dull fittings `#5B5954` → `#76684F`; rest retained |
| T4 Beacon kit | Outer: a few amber stitches along the coat collar and cuffs; coat neatly repaired | Stitching `#AB926A` → `#F0A832`; rest retained |

**Weapon carry/pose:** 0.62 × 0.95 m curved harbour-sign shield strapped to the left forearm; 0.55 m dark-wood baton in the right hand, or at the right hip. Idle: feet planted, shield ready, baton low. Sea Wall: shield grounded and coat still. Shoulder Check: shield stays up and the coat swings. Travel: shield slung on the back.

**Do not:** add police or riot-police kit, helmets, chequer bands, shoulder epaulettes or badges; put the stab vest outside the jacket; use firearms or swords; copy any gangster costume or razor-cap motif; swap the boots for heels; spread orange beyond the shield stripe.

## Boffin — shed inventor (gadget DPS)

**Silhouette cue:** the coil-pack hump behind the shoulders, with goggles pushed up on the forehead.

- **Base:** plain long-sleeved work top and sturdy work trousers tucked into boots.
- **Mid:** short, hip-length modern work jacket with rolled cuffs.
- **Outer:** heavy canvas workshop apron, chest to just above the knee, with burn marks and solder spots; pockets hold pens, calipers and spare fuses.
- **Accessories:** goggles (up on the forehead when idle, down when skills are ready; lenses opaque and tinted); ear defenders resting around the neck, or over the ears when in use; coil backpack with cyan cell; tool belt with three jam jars that visibly deplete, multimeter, tape and cable ties; one heat glove on the left (kettle) hand; knee pads; work boots; kettle clipped at the left hip.

**Female fit:** use a cross-back apron with adjustable straps so no pressure sits on the neck; keep the apron wide enough to read as the same shape. Set the coil pack higher and centred, with adjustable chest and waist straps passing above and below the bust. Keep every pouch. Hair is tied back in a low braid or ponytail below the goggle strap; flat enough at the temples for ear defenders to seal, and clear of the pack's top. Curly or fuller hair is gathered into a compact low bunch.

**Colour:** cool work blue-grey against warm canvas and brown leather. **Accent:** cyan on the coil cell and rivet-gun cell only.

| Tier | The one layer that changes | Palette (grey → liberated) |
|---|---|---|
| T1 Found kit | Worn personal base kit | Apron `#6D6964` → `#8C7B60`; work jacket `#424E5A` → `#465E70`; trousers `#363B42` → `#41464B`; leather `#524A47` → `#71543F`; cyan `#679AA2` → `#45C4CC` |
| T2 Rota-issued | Outer: new canvas apron with plain Rota band adapted onto its strap area, or shown on the upper arm as part of the same swap | Apron `#86847E` → `#A99B7D`; armband `#8B8F90` → `#A7A99F`; rest as T1 |
| T3 County kit | Outer: apron replaced with local material (Kent: oast-house canvas, hop-pocket for fuses) | Apron `#5C5853` → `#79664D`; pocket `#4E5851` → `#596B4C`; rest retained |
| T4 Beacon kit | Accessories: a few amber stitches on the coil-pack straps; pack neatly repaired | Stitching `#AB926A` → `#F0A832`; rest retained |

**Weapon carry/pose:** 0.58 m Arc Rivet Gun with a chunky receiver, squat rivet drum and short barrel. Carry in the right hand, pointed down at her side; aim with both hands and a slight forward lean. The cable sags from the gun to the backpack. Peer Review rails deploy on this same tool. Leave space between the shoulder and coil pack in three-quarter views.

**Do not:** give her a flat cap, lab coat or long coat; add a rifle stock, magazine or long barrel; use laser rifles, weapon drones or sci-fi armour; leave long hair loose near the pack or tools.

## Scrapper — ex-boxer / grafter (melee)

**Silhouette cue:** the cricket bat held on a diagonal, with both taped fists visible.

- **Base:** plain full-length t-shirt and straight jeans.
- **Mid:** none by default; an open overshirt or hoodie is only an optional cosmetic (question 7). If worn, roll the sleeves back so the forearms and wraps show.
- **Outer:** none.
- **Accessories:** red and white hand wraps with knuckle padding; worn grippy trainers; ankle supports; one knee brace; tape accents on the lower leg; gumshield case on the belt (close-up). No cap.

**Female fit:** relaxed, straight t-shirt reaching below the belt, with enough room across the chest and back for a full swing; straight jeans with a secure waistband. Keep athletic shoulders and arms consistent with a boxer. No crop tops or skin-tight leggings. Hair is a short practical cut or tight braids gathered into a low, compact knot, swept off the face so nothing swings into her eyes during a dash.

**Colour:** off-white t-shirt and faded denim. **Accent:** red wrap tape and the red band at the bat's shoulder. Keep red limited to these.

| Tier | The one layer that changes | Palette (grey → liberated) |
|---|---|---|
| T1 Found kit | Worn personal base kit | T-shirt `#AAAAA7` → `#D0C8B4`; jeans `#475363` → `#4B6380`; trainers `#474C52` → `#555A5D`; bat `#7F776D` → `#A68A64`; tape `#6D4445` → `#B64338` |
| T2 Rota-issued | Accessories: fresh hand wraps, with a plain Rota armband as part of the same arm-kit swap | Wraps `#B6B6B4` → `#DDD6C4`; armband `#8B8F90` → `#A7A99F`; red tape retained |
| T3 County kit | Weapon: bat re-taped with local material (Hastings: Stade net-mending twine), keeping the red band | Twine `#7A776F` → `#9C8B6A`; rest retained |
| T4 Beacon kit | Accessories: a few amber stitches on the wrist ends of the hand wraps | Stitching `#AB926A` → `#F0A832`; rest retained |

The class doc's Hastings T3 example also mentions resoled trainers; use that only as a texture alternative if Neil chooses trainers as the T3 layer, not as a second changed layer.

**Weapon carry/pose:** 0.85 m weighted cricket bat with toe cap and ball marks. Idle: light bouncing boxer's stance, bat across the body on a diagonal, other fist up. One-handed carry at her side, or back-slung diagonally with the handle above the shoulder. Keep the bat clear of the ground; on her shorter body, carry it angled upward.

**Do not:** add caps, hoods over the head, masks, combat vests, knives, knuckledusters or crowbars; put brand marks on trainers, jeans or the bat; make her a thug caricature; use heels or platform shoes.

## Street Medic — night-shift paramedic (healer)

**Silhouette cue:** the pale hi-vis torso block, with the medic pack behind and a pair of defib paddles in front.

- **Base:** plain dark short- or long-sleeved work shirt and cargo trousers with knee pockets.
- **Mid:** optional thin fleece, visible only at the collar.
- **Outer:** hip-length muted hi-vis softshell with two broad horizontal reflective bands, plain green-accent panels and a stand collar. Invented "ROTA MEDIC" back print at close-up detail only.
- **Accessories:** medic backpack holding the defib unit, dressings and a small capped oxygen cylinder; safety boots; knee pads; blue nitrile gloves; head torch (no extra real light); radio on the shoulder; trauma shears, tourniquet, glove pouch and pen torch on the belt. Bodycam optional.

**Female fit:** same jacket length and reflective pattern; adjust shoulder width, sleeve length and bust ease so the zip stays closed and the bands remain level. Cargo trousers sized with room through the hips and knees for kneeling. Shorten the medic pack's back length and balance its weight on the hips. Hair is tied back in a low ponytail or bun below the head-torch band and above the pack, so the torch stays level.

**Colour:** pale muted yellow-olive hi-vis over dark cargo trousers. **Accent:** green jacket panels, green paddle charge dots and green healing VFX. Healing reads through green VFX, hi-vis and paddles only.

| Tier | The one layer that changes | Palette (grey → liberated) |
|---|---|---|
| T1 Found kit | Worn personal base kit | Softshell `#949786` → `#B4B47B`; panels `#51645B` → `#527C57`; cargo trousers `#2D3438` → `#343F3C`; pack `#757A7B` → `#8B9185`; gloves `#536170` → `#58748F`; green accent/VFX `#798E78` → `#7FB069` |
| T2 Rota-issued | Outer: new softshell with plain Rota armband on the sleeve | Softshell `#A1A494` → `#C3C38C`; armband `#8B8F90` → `#A7A99F`; rest as T1 |
| T3 County kit | Outer: local reflective pattern on the same softshell (Kent: generic harbour-style chevron bands inspired by Dungeness, no service emblem) | Reflective bands `#B8BBBB` → `#DDDCD0`; rest retained |
| T4 Beacon kit | Accessories: a few amber stitches on the medic-pack flap; pack neatly repaired | Stitching `#AB926A` → `#F0A832`; rest retained |

**Weapon carry/pose:** one oversized paddle (0.24 m) in each hand. Drawn guard: both paddles raised in front, apart, so the pair reads separately from the torso. Contact strike: push both forward. Healing: paddles lowered or clipped to the sides of the pack, kneeling beside the open kit, green VFX around her hands. Cables sag behind the hip to the pack. Holstered: paddles clipped to the pack.

**Do not:** use a green cross, red cross, Star of Life, NHS lettering or any real ambulance-service badge; add syringes as weapons, poison or combat drugs; use a short-skirt nurse costume; make the hi-vis neon; make the oxygen cylinder look like a bomb.

## Female create-screen figure

- **Base body:** one adult female base for all four classes: ordinary working build, rounded forms, natural shoulders and hips, neutral skin and hair choices from the shared atlas. Simplified original face. In-world height 1.621 m against the male's 1.758 m. Default implementation is a profile and hair variant on the shared rig (question 3).
- **Proportions:** Style-2 in every class: slightly large head and hands, sharp jaw, layered clothing. Keep the head-to-body ratio the same as the male figure; do not lengthen the legs or shrink the head.
- **Pose:** standing three-quarter view, weight on both feet, feet about hip-width apart, chin level. Breakwater plants her feet wider; Scrapper has a lighter boxing bounce; Boffin stands with the pack turned enough to show; Medic stands ready to move. Use the weapon carry described for each class, holding weapons slightly away from the body so there is a gap in the silhouette.
- **Beside the male figure:** on a shared comparison view, both stand on the same ground line, at the same scale, in the same light and three-quarter angle, facing slightly inward. She is visibly about 8% shorter; do not stretch her to match. Leave a clear gap between them so neither weapon nor coat overlaps the other figure. Give both equal size treatment in their own previews and equal detail. Place weapons on the outer sides where possible. In the actual creation flow, show only the chosen figure; the paired view is for the mirror's appearance choice or for review. This lane supplies only the female figure; male figures remain with CB Graphics Characters.
- **Kit swaps:** keep the same face, base body and skin when changing class. Remove every previous class layer, including headwear, pack, gloves, footwear and weapons, then apply the new class in order: base, footwear, mid, outer, pack and accessories, hair variant, headwear, weapons. Hair and headwear are matched per class as above. Reset to the class pose. Apply the current tier and preserve it across the swap; whichever colour state the area has applies to the whole figure.
- **Placement:** on the hook, show each class kit as objects (long coat, cap and shield; apron, goggles and coil pack; bat, wraps and trainers; hi-vis and medic pack). In the cracked hall mirror, keep the complete figure within the largest shard. On menu cards, the figure sits in the top 55%. Sizes from CREATE_FIGURES_BRIEF.md: mirror about 110–150 px tall at 740×360 and 110–140 px at 640×360; cards about 70–90 px. Fit the tallest weapon and lowest boot inside the frame.
- **Rendering:** procedural layered figure with two or three soft painterly tone steps, cool rim light on collars and shoulders, and a rainy blue-grey backdrop. Start in the grey state of the opening house. UI layout and the existing menu overlap fixes belong to CB Graphics Loading and HUD.

## Open questions for Neil

1. **Female Breakwater and the flat cap.** Class doc §3 says "flat cap, always", and both bodies are meant to share the kit; the lead now lists the female cap as undecided. Options: (a) same flat cap as the male, with hair tucked back; (b) no cap, low bun or braid, relying on long coat and shield; (c) player cosmetic choice between cap and no cap at T1. **Recommended default: (a).** (c) could be added later as an appearance option, with the cap on by default.
2. **Gender-choice mechanism.** Still pending (CREATE_FIGURES_BRIEF.md §1). **Recommended default:** offer male and female at the cracked hall mirror in the opening scene, independent of class choice, with no mechanical difference. Until that scene exists, put an equally prominent two-option toggle in the current class-select menu (layout belongs to CB Graphics Loading).
3. **One body or two?** RULES.md and CREATE_FIGURES_BRIEF.md use different heights for men and women; GRAPHICS_BIBLE.md §2, CHARACTER_MODELS.md:415–417 and MODELLING_ENEMIES_NPCS.md:97–98 reject separate bodies as a scope trap. **Recommended default:** one shared rig and animation set, with a female profile variant, hair swaps and refitted kit.
4. **Sal Whitby's gender** (this belongs to CB Narrative and, for any portrait, CB Graphics Characters; flagged here only).
   - `/workspace/cb-repo/docs/STORY_COMPLETE.md:68–69`: "- **Sal Whitby**, builder/scaffolder. Unlocks advanced building. Arc: guilt over a compliance camp she was forced to build; personal quest demolishes it." Line 124: "Sal Whitby rescued from the camp she was forced to build."
   - `/workspace/cb-repo/docs/WORLD_DEEP_DIVE.md:87`: "- **Sal Whitby, 40s — builder/scaffolder.** Unlocks advanced building pieces and repairs. Builds your settlement's first real roof while complaining about your technique. Quest: his old crew's tools, left in a compliance camp."
   - STORYLINE_BREAKDOWN.md:66 also notes the separate quest conflict (demolish camp vs recover tools).
   - **Recommended default:** use she/her, which appears twice and is tied to Sal's personal arc, unless Neil prefers otherwise. Until he decides, refer to Sal by name.
5. **Caps on other classes.** Boffin has an optional singed flat cap in class doc §4, and Scrapper may have a backwards cap (§5, §11), while STYLE_DIRECTION.md gives the flat cap to Breakwater alone. LANES_GRAPHICS.md also lists an open question about flat caps for all male classes. **Recommended default:** Breakwater only; female Boffin and Scrapper wear no cap.
6. **Boffin apron vs coat.** §4 specifies a canvas apron over a "coat"; §11 offers apron (default) vs long coat only. GRAPHICS_SWARM_CHARACTERS.md says only Breakwater wears a long coat. **Recommended default:** canvas apron over a short, hip-length modern work jacket; no Boffin long coat.
7. **Scrapper overshirt or hoodie.** The latest lead refinement lists jeans, t-shirt, wraps and trainers; class doc §5 and both character briefs add an open overshirt or hoodie. **Recommended default:** bare short-sleeved t-shirt as the base, with the open overshirt or hoodie as an optional cosmetic.
8. **Medic hi-vis brightness.** §6 and §11 default to a muted softshell; the alternative is brighter classic hi-vis. **Recommended default:** muted yellow-olive hi-vis with pale reflective bands, still clearly lighter than the cargo trousers in grey areas.
9. **Same-layer meaning at T2–T4.** §7 says each tier changes one readable layer, but lists T2 as armband + one issued piece, and T3–T4 as material and stitch details. **Recommended default:** treat the T2 issued piece and its small armband as one swap, and make T3 and T4 each change a single existing layer, as tabled above.
10. **VFX in grey areas.** Class doc §1.4 desaturates kit with the street; GRAPHICS_BIBLE.md §1.2 exempts semantic VFX. Baton material is also formally open (dark wood vs black composite). **Recommended default:** mute clothing accent colours, keep active cyan, green and telegraph VFX readable, and use the dark-wood baton.
