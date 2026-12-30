# Crusade Britain: icon and UI asset audit, v67 HUDTidy

**Author:** CB Graphics Icons, reporting to CB Graphics. **For:** Neil (boss).
**Base (read-only):** `/workspace/cb-repo/game/Crusade_Britain_v67_HUDTidy.html`, sha256 `84b3f09dcf9e91b53389eb6bbfa037467d15a14541b35660e6e6aa8fdf81d119`. The hash was the same before and after this audit. No game file was edited and no version was minted.
**Scope (lane board Wave 1, plus the producer updates):** skill and ability icons, item, inventory and shop icons, and minimap markers. Loading screen and PWA icons are covered only briefly. Button sizes and layout belong to CB Graphics HUD and are left out.
**Style target:** `/workspace/cb-graphics/STYLE_DIRECTION.md`, confirmed by Neil. Icons are muted ink-style SVG line icons with amber highlights, matching the enamel and street-sign HUD. **Emoji are allowed only for 🔇 and 🔔.** Every other emoji in skill, item or minimap assets is a gap. Original work only: nothing may copy a franchise, show, game or brand.
**Rules:** £0. Only CC0, or CC BY with credit.

Line numbers refer to v67. Screenshots are in `/workspace/cb-icons/shots/` (headless Chrome, 740×360, DPR 2).

---

## 1. Summary

1. **The combat buttons already use drawn SVG icons.** The attack, skill 1–3, potion and dock buttons are repainted at runtime by the v24 overlay `CB24HUD` (lines 7012–7110, glue at 7114–7180). They use 41 inline SVG paths from game-icons.net (CC BY 3.0, Lorc and Delapouite) and Kenney Input Prompts (CC0). The emoji written into the static HTML (lines 76–80) and the core class table `skillIcons` (line 4512) are overwritten once the overlay loads. They remain as a fallback if the overlay fails.
2. **Everything outside the combat buttons and dock is still emoji or plain text.** This covers the Bag app, the phone app grid, the class-select cards, the class name in the bars, the build HUD, the quest marker, the interact prompt, the shop and the artefacts. Under the new rule, all of these emoji except 🔇 and 🔔 are gaps.
3. **The minimap (`#map22`, `drawMap()` lines 5989–6005) draws only plain canvas circles:** white for the player, amber for the quest step and pink for Dot. There is no legend, and the markers differ by colour alone. The amber quest dot is drawn first and the pink Dot dot on top, so at the start of "Dot's Bell" the quest marker is hidden under Dot's marker (see `shots/v67-740x360-02-minimap-crop.png`, enlarged in `work/minimap_x3.png`). Enemies, beacons, strongholds, helpers other than Dot, and shops have no minimap markers. The chalk-mark pins from `marksForMap()` (line 8573) are exported but never drawn.
4. **Licence position:** no external bitmap or icon of unknown origin was found in this remit. The SVG set is verified against upstream (section 3). The emoji and Unicode glyphs are characters rendered by each device's own font, so they carry no asset licence, but they look different on each phone and break the style rule. Two data defects were found in the embedded game-icons paths (`me1`, `silence`): some small decimals were rounded wrongly. Rendering them next to the upstream files shows no visible difference (`work/cmp.png`).
5. **Franchise and brand check:** no Peaky Blinders or other franchise names, logos or razor-cap motifs were found in the icon assets. The flat cap appears only as generic period wardrobe. The Union Jack colour treatment on the v29 title (line 16189 onward) and the Packs and History buttons is a national flag, not an icon in this remit. It is noted for the HUD and title owners only.

---

## 2. Inventory

"Shown" means what the player sees in v67 after all overlays have loaded, checked in the headless screenshots.

### 2.1 Skill, ability and combat icons

| # | Asset | Where defined | How drawn (shown) | Fallback / source data | Issues |
|---|---|---|---|---|---|
| S1 | Attack, Breakwater (SHIELD) | `CB24HUD.CLASSES` line 7054, painted by `setClass()` 7064 | SVG `atk_bw` = lorc/bordered-shield, amber | Static HTML ⚔ (line 76); class table `weaponIcon` 🛡 (4512) | Filled silhouette, not the ink-line style. Fine otherwise |
| S2 | Attack, Boffin (RIVET) | 7055 | SVG `atk_bo` = lorc/mighty-spanner, cyan | `weaponIcon` ⚡ (4512) | A spanner stands in for the rivet gun (known since v24). The fallback data says lightning, which does not match |
| S3 | Attack, Scrapper (BAT) | 7056 | SVG `atk_sc` = delapouite/cricket-bat | `weaponIcon` 🏏 | OK |
| S4 | Attack, Street Medic (DEFIB) | 7057 | SVG `me3` = lorc/defibrilate, green | `weaponIcon` 💚 | **Same icon as Medic skill 3** (S16) |
| S5–S7 | Breakwater skills: Shoulder Check, NOT TONIGHT, Seawall Sweep | 7054 | SVG bw1 shield-impact, bw2 shield-reflect, bw3 wave-crest | `skillIcons` 🛡 💢 🌊 (4512) | Three shield-like shapes across attack and skills 1–2 are hard to tell apart at phone size |
| S8–S10 | Boffin skills: Tesla Kettle, Thermite Jam Jars, Peer Review | 7055 | SVG bo1 lightning-arc (cyan), bo2 fire-bomb (red), bo3 on-target (cyan) | ⚡ 🫙 🎯 | Tesla Kettle has no kettle. Peer Review as a target reticle is unclear. Thermite is red, which the palette reserves for danger |
| S11–S13 | Scrapper skills: Slip In, Read Him, Three-Piece | 7056 | SVG sc1 dodging, sc2 behold (gold), sc3 fist (red) | 💨 👁 🏏 | Read Him (an eye) reads OK. Three-Piece in red |
| S14–S16 | Medic skills: Patch Up, Beacon Barrier, Defib Overcharge | 7057 | SVG me1 bandage-roll, me2 healing-shield, me3 defibrilate | 💚 🔵 ⚡ | me1 has the rounding defect (cosmetic). Skill 3 duplicates the attack icon |
| S17 | Potion button | 7069 | SVG `potion` = delapouite/health-potion, green, plus count | Static 🧪 (line 80) | The icon is a heart in a bottle. Fine, but it is a filled silhouette |
| S18 | Silence lock badge on skills 2–3 | `setSilenced()` 7073–7076 | SVG `lock` = lorc/padlock on a violet disc | — | **Doubled:** the base CSS `.btn.locked::after{content:'🔇'}` (line 31) still applies, so a 🔇 emoji sits next to the SVG padlock. 🔇 is allowed, but showing both is redundant |
| S19 | Silence status text `#buffs` | core, line 4512 (offset ~37950) | Text "🔇 SILENCED n.ns · skills 2–3 locked" | — | 🔇 allowed. Barrier buff uses 🛡 (emoji, a gap) |
| S20 | Class name in bars `#className` | core class select, line 4512 (offset ~23941) | Emoji plus text, e.g. "🥊 THE SCRAPPER" | class `icon` 🛡 🔧 🥊 🚑 | Emoji, a gap. Ambulance 🚑 for the Street Medic is a modern emoji look |
| S21 | Class-select cards | static HTML lines 91–94 | Emoji 🛡 🔧 🥊 🚑 plus name | — | Emoji, a gap. These are the first icons a player sees |
| S22 | Skill labels | `CB24HUD` | Text labels under the icons, cut to the button width | — | Labels are truncated ("NOT TON…"). This is a layout matter for HUD, noted only |
| S23 | Cooldown and locked states | `CB24HUD` CSS 7032–7037, core `.btn.cooling/.locked` 29–30 | CSS conic sweep, countdown number, grey plus violet | — | States exist. No separate "skill not yet unlocked" icon state was found |
| S24 | Stronghold and boss action buttons (Bandstand Vaults, Canterbury) | lines 9517–9520, 9723–9726, 10570–10572 | Text with emoji or glyphs: ⚔ Weapon, ✦ Skill 1–3, 🔒 locked, 🧪 Potion, ↪ Dodge | — | Emoji and mixed glyphs, a gap. ✦ is used for all three skills, so they look identical |

### 2.2 Item, inventory and shop icons

| # | Asset | Where defined | How drawn | Issues |
|---|---|---|---|---|
| I1 | Bag app rows: Gold, Potions, Scrap, Barricades, House repair | v23 phone, lines 6156–6160 | Emoji 🪙 🧪 🔩 🧱 🏠 plus text rows | All emoji, a gap. No item icons as such: the Bag is a list of counters |
| I2 | Bag heading | 6156 | 🎒 Bag | Emoji, a gap |
| I3 | Artefacts in Bag ("Stamped Form 27B", "Bandstand Lantern") | 6161; quest data 4549, 4561 | **Text only** | **Missing icons.** Artefacts and charms (charm slot approved, line 22926) have no icons |
| I4 | Corner-shop stock: Potion (15g), Hot tea (5g), Bandage & tape bundle (10g) | `ITEMS` lines 8265–8272, rendered 9035–9038 | **Text-only buttons** "name · price gold" | **Missing icons** for all three shop items. Tea and supplies have no icon anywhere |
| I5 | Supplies "Use supplies (n)" | 9040–9042 | Text only | Missing icon |
| I6 | Build HUD readout | v20, line 4856 | Emoji "🔩 n scrap · 🧱 n/12 · 🏠 repair n/3" | Emoji, a gap. The `scrap` SVG (lorc/gears) exists in CB24HUD but is unused |
| I7 | Build panel buttons | 4720–4727 | 🔨 Build, 🧱 Barricade, ↩ Remove, 🏠 Repair, 🛠 Helper station, ✕ Close | Emoji, a gap |
| I8 | Dock Bag button | `CB24HUD` DOCK 7059 | SVG `bag` = delapouite/backpack | OK (drawn SVG) |
| I9 | Pickups (bins, stall, bandstand, bus stop, Beacon Flame) | data around 25449–25860 | No icon found; rewards arrive as text toasts | Missing pickup icons (low priority) |
| I10 | Unused resource SVGs in CB24HUD | `P` line 7017 | hp, charge, scrap, gold, beacon, interact, map, silence | Drawn and licensed, but never placed. Cheap wins for I1 and I6 |

### 2.3 Minimap markers and map-like markers

| # | Asset | Where defined | How drawn | Issues |
|---|---|---|---|---|
| M1 | Minimap base (streets, sea, Warrior Square, freed tints, "ST LEONARDS" label) | `drawMap()` 5989–6005, canvas `#map22` 264×208 (shown at 104×82 on short screens, v67 CSS 5946) | Canvas strokes and fills, self-drawn | Self-drawn, no licence issue |
| M2 | Player marker | 6004 | White filled circle, r=6 canvas px (about 5 CSS px) | No facing or heading. Colour only |
| M3 | Quest-step marker | 6001–6002 | Amber filled circle, r=7 | **Hidden under Dot's marker** when the step is at Dot (start of Dot's Bell). No shape difference from other dots |
| M4 | Dot Dover marker | 6003 | Pink filled circle, r=5 (#ff9ab0) | Pink is outside the palette. Colour only |
| M5 | Enemy markers | — | **None** | Missing |
| M6 | Beacon, brazier and stronghold markers | — | **None** | Missing |
| M7 | Helper, shop and station markers | — | **None** (only Dot) | Missing |
| M8 | Chalk-mark pins | `marksForMap()` 8573–8579, exported 9234 | Data only, with placeholder glyphs ▦ ▦✕ ≋ ▦→ ◠ ▭ — (MARK_GLYPH 8262–8263) | **Not drawn on the minimap.** Placeholder glyphs |
| M9 | Minimap legend | — | None | Missing. Needed because markers rely on colour |
| M10 | World quest marker `#qmarker` | 4575, 4584, 4645–4649 | Unicode "◆" plus distance in `<small>` | Glyph, not emoji. Acceptable as a shape, but it should become an SVG diamond for consistency. Style rule allows it as a glyph |
| M11 | Quest tracker `#qtracker` | 4641 | "◆ TITLE" text | Same as M10 |
| M12 | Interact prompt `#qinteract` | 4651 | Emoji "💬 Talk" or the step action (🔔 Take the bell, 📄, ✉, 🔥, 🕯) or "◆ Interact" | 🔔 allowed. 💬 📄 🔥 🕯 are emoji gaps |
| M13 | Dock MAP button | DOCK 7059 | SVG `minimap` = lorc/compass | OK |
| M14 | Phone Map app | APPS 6138 | Emoji 🗺️ | Emoji, a gap |
| M15 | Chalk-mark discovery toast | 8589 | Placeholder glyph plus text, e.g. "≋ Kettle-steam mark — …" | Placeholder glyphs (shot 08) |

### 2.4 Adjacent UI emoji (outside the core remit, listed for the replacement pass)

Phone app grid (APPS 6136–6144): 📜 🎒 🗺️ 👥 🧥 🔨 ⚙️ 💾 ⏸️, plus added apps ▣ Beacon Wire (22143), 🛠️ Software Build (21709), ⚓ Old Town. Phone headings and notes: 📵 🔔 ◆ (6146–6147). Other buttons: 🕐 Day/night (4685), 🔨 Build (4720), ⚓ Old Town launchers (16141, 17305), 📜 1066 (16251), 📜 History+ (24812), 📦 Packs (20968), 📋 Rota (9820). ⛶ Fullscreen (line 81) is a glyph.

### 2.5 Loading, title and PWA (optional, brief)

- There is no separate loading screen in v67. The menu `#menu` (line 83) doubles as the title. Its hero art `#menuHero22` (5950–5966) is a self-drawn inline SVG silhouette of a flat-cap, long-coat figure, so it is original. The menu shows the dock icons and emoji class cards before play.
- `icon.svg` is a self-drawn beacon mark (dark ground, orange and yellow circles, cream flame). `icon-192.png` and `icon-512.png` are **base64 text files with a .png extension**, not binary PNGs. They decode to 192×192 and 512×512 PNGs with the same beacon colours. `manifest.json` references only `icon.svg`, so the PNGs appear unused. Origin is presumably the project, with no record found. Low risk, and owned by the HUD/loading lane.

---

## 3. Licence table (per asset)

Evidence checked live on 30 Dec 2026:
- **game-icons.net:** https://game-icons.net/about.html says "provided under the terms of the Creative Commons 3.0 BY license … credit the original author". The upstream repo https://github.com/game-icons/icons (`license.txt`) says "Creative Commons 3.0 BY or CC0 if mentioned below". Lorc and Delapouite are not marked CC0, so **CC BY 3.0 with credit** applies.
- **Kenney Input Prompts:** https://kenney.nl/assets/input-prompts says "CC0 License".
- **Path match:** each of the 29 game-icons paths embedded in v67 (line 7017) was compared with the upstream SVG in `game-icons/icons` master. 27 match on coordinates (rounded to 1 decimal) and commands. `me1` (bandage-roll) and `silence` have a few small decimals rounded wrongly (for example `.034` became `.34`). They are still clearly the same drawings, and a side-by-side render shows no visible difference. The 12 Kenney key glyphs were not compared file by file, because the Kenney download link returned 404 to curl. Their licence is verified from the pack page.

| Asset group | Origin | Licence | Verified? | Credit in build? |
|---|---|---|---|---|
| Combat, potion, dock and lock SVG icons (S1–S18, I8, M13) | External: game-icons.net, authors Lorc and Delapouite, adapted (background square removed, rounded, recoloured with currentColor) | CC BY 3.0 | **Yes**: path comparison with upstream, licence pages read | Yes: `CB24HUD.credit` (7019) goes into `#phone22` (7104) and phone Settings (7155). Software Build credits (21651) |
| Help key glyphs key_w/a/s/d/e/m/1/2/3/p/escape | External: Kenney Input Prompts | CC0 | Licence yes; file match not checked | Courtesy credit in the same line |
| Unused CB24HUD SVGs (hp, charge, scrap, gold, beacon, interact, map, silence) | External: game-icons.net, Lorc/Delapouite | CC BY 3.0 | Yes, same comparison | Same credit |
| Emoji in skill, item, shop, Bag, class, phone and prompt UI | Unicode characters drawn by the device emoji font (Apple, Google Noto, Samsung and others) | No asset is embedded, so no redistribution licence applies. Not CC0/CC BY in any recorded sense | Not applicable, but **style non-compliant** | None needed |
| Unicode glyphs ◆ ◇ ▦ ≋ ◠ ▭ ✓ ✕ ★ ○ ● ▣ ‹ ⛶ ⚙ | System symbol fonts | As for emoji | Not applicable | None |
| Minimap canvas drawing (M1–M4) | Self-drawn code | Project-owned, treated as CC0 by us | Yes (code inspection) | None |
| Shop interior `roomSvg()` (8971) | Self-drawn SVG code | Project-owned | Yes | None |
| Menu hero SVG `#menuHero22` | Self-drawn, "original flat-cap long-coat silhouette" (comment 5950) | Project-owned, stated original | Code comment only | None |
| `icon.svg`, icon-192/512 (optional) | Presumably project-made beacon mark | No provenance record found | **Unverified origin**, low risk | None |
| Embedded WebP textures (lines 10753, 11807, 12378, 13422) | Poly Haven | CC0 per LICENCES.md | Out of remit (textures, not icons) | Software Build |

**Flags:**
- No icon asset of unknown external origin was found in the remit.
- The PWA PNGs have no provenance record. This is optional scope.
- The game-icons credit must stay in any build that keeps those icons. If the set is replaced by self-authored SVG, the credit can be dropped once no game-icons path remains.
- Emoji are not a licence problem, but they fail the "emoji only 🔇 and 🔔" rule.

## 4. Franchise, brand and likeness check

- Searched v67 for peaky, blinders, shelby and razor: no matches. "Flat cap" appears only as wardrobe description and in the menu hero comment.
- The icon set uses generic objects: shields, bat, fist, spanner, bandage, defibrillator, potion bottle. None is a recognisable franchise or brand mark.
- Emoji such as 🚑 (ambulance) or 📱 carry vendor-specific artwork, which is another reason to replace them with our own SVG.
- The Union Jack colour treatment (v29 title, Packs and History buttons) is a national flag. It is not an icon in this remit, and it is left to the HUD and title owners and Neil.

---

## 5. Gap list (prioritised)

Priority reflects icon consistency and the emoji rule, not layout.

| P | Gap | Where | Replace with |
|---|---|---|---|
| 1 | **Minimap markers are colour-only dots, and the quest marker is hidden under Dot's marker** | drawMap 6001–6004 | Shape-coded markers: player = arrow or chevron showing heading, quest = amber diamond, helper/Dot = paper ring or person glyph, enemy = red stamp triangle, beacon = amber flame, stronghold = ink square with a stamp. Draw the quest marker last. Add a small legend |
| 2 | **Missing minimap markers:** enemies, beacons and braziers, strongholds, helpers, shop and stations, chalk-mark pins | — / marksForMap 8573 | Add the markers above. Wire `marksForMap()` pins |
| 3 | **Shop items have no icons** (Potion, Hot tea, Bandage & tape bundle, supplies) | 8265–8272, 9035–9042 | Ink-line SVG: bottle, enamel mug with steam, bandage roll with tape |
| 4 | **Bag is emoji rows; artefacts and charms have no icons** | 6155–6162 | SVG rows: coin, bottle, gear/scrap, barricade, house. Artefact icons: stamped form, lantern, boat bell, chain of office |
| 5 | **Class-select cards and `#className` use emoji** (🛡 🔧 🥊 🚑) | 91–94, 4512 | Four class SVG marks in ink line with amber highlight |
| 6 | **Build HUD and build panel emoji** (🔩 🧱 🏠 🔨 🛠) | 4856, 4720–4727 | Use existing `scrap`/`build` SVGs or new ink-line ones |
| 7 | **Interact prompt emoji** other than 🔔 (💬 📄 🔥 🕯) | 4651, 4531–4556 | SVG speech, form, brazier flame, candle. Keep 🔔 |
| 8 | **Doubled silence indicator** (SVG padlock plus 🔇 ::after) | line 31 vs 7075 | Keep one. 🔇 is allowed, so this is a consistency choice |
| 9 | **Medic attack and skill 3 share one icon**; Breakwater shield shapes look alike; Boffin attack is a spanner | 7054–7057 | Distinct ink-line icons: defib paddles with a charge arc for Overcharge, baton or shield-bash for Shoulder Check, rivet gun for Boffin |
| 10 | **Stronghold and boss buttons** use ⚔ ✦ 🔒 🧪 glyphs, and ✦ is the same for all skills | 9517–9520, 9723, 10570 | Reuse the class skill icons |
| 11 | **Fallback emoji still in static HTML and class table** | 76–80, 4512 | Replace with the same SVG so a failed overlay does not show emoji |
| 12 | **Phone apps, launchers and dev buttons emoji** | 6136–6144, 16141, 16251, 20968, 24812 | Later pass, adjacent UI |
| 13 | Style: current SVG icons are **filled silhouettes**, while the target is **muted ink line with amber highlights** | CB24HUD | Restyle or redraw over time. Not urgent if they stay consistent |
| 14 | Placeholder chalk glyphs ▦ ≋ ◠ ▭ — | 8262–8263 | Small chalk-style SVG marks |
| 15 | Rounding defect in `me1` and `silence` paths | 7017 | Cosmetic. Re-export from upstream if those icons are kept |

## 6. Screenshots (`/workspace/cb-icons/shots/`)

- `v67-740x360-00-menu-classselect.png`: emoji class cards, SVG dock.
- `v67-740x360-01-gameplay-skills-minimap.png`: Scrapper SVG skills, emoji class name, emoji build readout, minimap.
- `v67-740x360-02-minimap-crop.png`: player white dot; Dot's pink dot covering the amber quest dot.
- `v67-740x360-03-silenced-skills.png`, `03b-silenced-full.png`, `07-silenced-skills-crop.png`: skills 2–3 silenced, with the lock badge.
- `v67-740x360-04-phone-home.png`: emoji app grid.
- `v67-740x360-05-phone-bag.png`: emoji Bag rows, artefacts as text.
- `v67-740x360-06-skills-{crusader,mage,warden}.png`: SVG skill sets per class.
- `v67-740x360-08-near-shop.png`: chalk-mark toast with placeholder glyph ≋.
- `v67-740x360-09-shop.png`: 3D shop interior. The shop stock buttons are text only.

Headless note: the first `load` wait timed out on v67, and `domcontentloaded` worked. Setting `hero.silenceT` directly closed the page once, while `CB18.silence()` worked.
