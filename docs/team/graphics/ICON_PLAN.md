# Crusade Britain: icon direction and plan (v67 audit follow-up)

**Author:** CB Graphics Icons, reporting to CB Graphics. **For:** Neil (boss).
**Style source:** `/workspace/cb-graphics/STYLE_DIRECTION.md` (Neil-confirmed): atmospheric, painterly-but-grounded early-20th-century British working-class illustration; muted industrial blues, slates and greys; warm sunset and amber accents. **Icons: muted ink-style SVG line icons with amber highlights, matching the enamel and street-sign HUD. SVG only. Emoji only for 🔇 and 🔔.** Original work only.
**Companion:** `ICON_AUDIT_v67.md` (inventory, licence table, gap list). **Proposal patch:** `patches/`.

## 1. Direction

- **Drawing:** 24×24 grid, 1.75 stroke, round caps and joins, open line work rather than filled silhouettes. Ink colours: muted paper `#d8d0bc` for the main line, slate `#8f9aa3` for secondary parts.
- **Amber `#e0a040`** is a highlight only, and only where it means Beacon, quest, liberation or the key action (steam on the tea, flame in the lantern or brazier, stamp on the form, the quest diamond). Never decorative.
- **Red `#b5483a`** only for danger or a Mandate stamp (enemy marker, stronghold stamp). **Green** only for freed or heal.
- **Motifs:** enamel plates, printed tickets, chalk marks, forms and stamps, braziers, lanterns, boat bells, flat caps and overcoats as generic period objects. No franchise references, no razor-cap motifs tied to a show, no logos or brand marks.
- **Grey to colour:** in grey areas icons sit in slate and paper. In freed areas the amber highlight can warm up (for example opacity or saturation), driven by the same liberation state as the HUD. Brightness and warmth carry the change, not hue alone.
- **Markers:** shape carries meaning, colour is secondary: player chevron (heading), quest amber diamond, helper ring, enemy triangle, beacon flame, stronghold ink square with stamp, shop front, chalk dash.
- **Delivery:** one inline SVG module, no external requests, no icon fonts, no PNG. Target ≤25 KB for the full set.
- **Existing game-icons silhouettes** on the combat buttons are licensed and consistent with each other, but they are filled silhouettes. Keep them for now; restyle or redraw to ink line in a later pass if Neil wants one look everywhere.

## 2. Priorities

| P | Fix | Why |
|---|---|---|
| 1 | Minimap markers: shape-coded set, quest diamond drawn last, legend | Colour-only dots; quest marker hidden under Dot at the start of Dot's Bell |
| 2 | Add missing minimap markers: enemies, beacons/braziers, strongholds, helpers, shop, chalk pins (`marksForMap()`) | Not present in v67 |
| 3 | Shop item icons: potion, tea, bandage & tape, supplies | Text-only buttons |
| 4 | Bag: replace emoji rows; add artefact and charm icons | Emoji against the rule; artefacts are text only |
| 5 | Class-select cards and `#className`: replace 🛡 🔧 🥊 🚑 | First icons seen; emoji |
| 6 | Build HUD and build panel emoji | Emoji |
| 7 | Interact prompt emoji except 🔔 | Emoji |
| 8 | Distinct icons where skills collide: Medic attack = skill 3, Breakwater shields look alike, Boffin spanner for rivet gun | Readability |
| 9 | Doubled silence badge (🔇 plus padlock); fallback emoji in static HTML and class table | Consistency |
| 10 | Phone apps and launcher emoji; chalk placeholder glyphs; restyle combat silhouettes to ink line | Later pass |

## 3. Sources and licences (checked live 30 Dec 2026)

| Source | Licence | Licence page | Use |
|---|---|---|---|
| **Self-authored SVG by CB Graphics Icons** (recommended main route) | Project-owned, CC0 by us | — | All new icons and markers (`patches/cb_icons_v1.js`) |
| game-icons.net (Lorc, Delapouite) | CC BY 3.0, credit required | https://game-icons.net/about.html ; repo licence https://github.com/game-icons/icons/blob/master/license.txt | Already in v67 combat/dock icons. Usable for gaps if credited, but filled silhouettes differ from the ink-line target |
| Kenney (Input Prompts, Game Icons, UI packs) | CC0 | https://kenney.nl/assets/input-prompts (page states "CC0 License") | Key glyphs already in Help. Flat filled style, so reference only for new icons |
| Tabler Icons / Lucide (optional, not yet needed) | MIT (permissive, notice kept) | Not checked live in this pass | Only if a generic UI glyph is missing; recolour to ink palette |

Avoid: itch.io custom-licence packs, anything NC/ND/SA, emoji fonts, franchise art.

## 4. Credits block

If game-icons paths remain in the build, keep verbatim:
> Icons made by Lorc and Delapouite. Available on game-icons.net (CC BY 3.0). Key glyphs: Kenney Input Prompts (kenney.nl), CC0.

If all icons become self-authored:
> Icons drawn for Crusade Britain by the CB Graphics team.

New icons in `cb_icons_v1.js` add no third-party credit.

## 5. Proposal patch

- `patches/cb_icons_v1.js`: 17 ink-line icons (potion, tea, bandage, coin, scrap, barricade, house, form_stamped, lantern, boat_bell, four class marks, talk, brazier, lock) and 8 minimap marker kinds, with `svg()`, `marker()` and `paintMinimap()`. Passes `node --check`; rendered in `patches/preview.png`.
- `patches/cb_icons_v1_apply.md`: insertion point and find/replace steps against v67 for the developer. Not applied.
- Status: first-draft drawings for review, not final art. Neil's approval is needed before any graft, and only CB Developer mints a version.

## Update 30 Dec 15:30 (GMT): class icons as modern job kit (Neil via CB Graphics, ask-opifr7)
Per docs/CLASS_WEAPONS_ARMOUR.md and the updated STYLE_DIRECTION.md, class/skill icons read as modern job kit, in muted ink style:
- Breakwater: flat cap + shield. Boffin: goggles + coil. Scrapper: bat + taped fist. Street Medic: defib paddles + hi-vis stripe.
- No green cross, no medical cross of any colour, and no NHS, SIA, police or brand marks. The cross was removed from cls_medic (it was a cross on a kit bag) and from the bandage item (now a tape weave).
- The previous version is kept at work/cb_icons_v1.pre-classkit.js.

## STOP 30 Dec 15:32 (GMT), Neil via CB Graphics (ask-f32h2p)
Work stopped. No more icon drawing and no in-game application. The scratch application to v67 had just started when the stop came. The partial file is scratch/v67_icons_test.INCOMPLETE_STOPPED.html: it's untested, don't use it. Its shots stopped at before_360x800_01 only. CB Graphics has handed patches/cb_icons_v1.js to CB Developer, to be included only if it passes testing. Per the lane change, minimap marker drawing, priority, legend and marksForMap() belong to CB Graphics MiniMap. This lane keeps the marker SVG art and the icon licences. v67 sha256 unchanged: 84b3f09d…d119.
