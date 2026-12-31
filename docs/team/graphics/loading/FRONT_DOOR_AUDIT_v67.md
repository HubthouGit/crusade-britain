# FRONT DOOR AUDIT — v67 HUDTidy (CB Graphics Loading, 30 Dec 2026)

Base: `/workspace/cb-repo/game/Crusade_Britain_v67_HUDTidy.html`, SHA-256 `84b3f09d…d119`, unchanged before and after. Read-only. Line numbers are v67 lines.
Wrapped up early on Neil's stop order. **Evidence is partial.** I took my own headless shots only at 360x800 and 740x360 (`shots/`). For 800x360 and 1280x720 I used the HUD lane's v67 baseline shots in `/workspace/cb-hud-audit/v67-spec/screenshots/v67base-*`. No DOM measurements were saved, because the probe run was cut off. Anything not seen is marked **unverified**.
The HUD handoff note `/workspace/cb-graphics/hud/LOADING_CONCEPT_HANDOFF.md` did not exist when I stopped (the folder was empty at 15:33 GMT).

## Current state by screen

**Loading screen.** v67 has none. The first paint is the menu over the rendered world (`shots/v67-740x360-00-early.png`). "NoobsTech" does not appear in the v67 HTML. The concept comes from the HUD lane's mock, `/workspace/cb-hud-audit/v67-spec/loading-mock.html`: a mantis-green (#74C365) "NoobsTech" graffiti tag on soot-stained brick, with CSS drizzle, "CRUSADE BRITAIN" underneath, an amber progress bar, "Loading… 62%" and the OSM credit. It is pure CSS/SVG, with no images and no audio, and it stops the drizzle under reduced motion. Mock shots: `loading-mock-800x360.png`, `loading-mock-360x800.png`, `loading-mock-800x360-reduced-motion.png`.

**Main menu / class select** (`#menu`, lines 83–96, z-index 10).
- The subtitle now reads **"v67 · HUDTidy · ZONE 1 — ST LEONARDS"** (set at line 7175). The "v24 · GRAFT" label in the backlog is **already fixed in v67**. Line 7176 still sets `document.title` to "v24 Graft", but line 29825 resets it to v67 at the end, so the tab title is fine (the runtime title is unverified).
- **HUD bleed-through:** the menu background is translucent (`#menu{background:…rgba(13,18,22,.78)…}`, line 5668). HUD and launch elements with z-index above 10 draw on top of it: `#dock22` (z 12), `#map22` (z 11), `#cb28-launch`/`#cb29-launch` "Old Town"/"Old Town 3D" (z 30), and Packs, History+ and 1066 (z 9998). `#loc`, `#stats` and `#bars` (z 5) show through the translucent background. Seen at 740x360, 800x360 and 1280x720.
- **Class cards clipped:** at 740x360 and 800x360 the Street Medic card is cut off at the right edge and covered by the minimap and Packs. All four cards fit at 1280x720. The menu scrolls vertically on phone landscape (`shots/v67-740x360-01b-menu-scrolled.png`), so the credits and licence sit under the dock.
- **Text below 11px:** `.classBtn small` is 10px (line 51), `#menu .credits` is 10.5px (line 54) and `#menu details` is 10px (line 55).
- The title "CRUSADE BRITAIN" is filled with Union Jack colours (v29 title overlay, lines 16190–16207). Whether to keep that or use the bible's paper title is an open Neil decision.
- The class cards use emoji (🛡🔧🥊🚑). The card copy describes kit ("Flat cap, long coat, waistcoat, watch chain") that the revised wardrobe now gives to Breakwater only. That is figure/copy territory for Characters.
- `#menuHero22` (lines 5947–5965) is a flat-cap, long-coat silhouette. It is visible at 1280x720 and faint at 740 wide (`opacity:.55` under 760px).

**Create screen.** There is no separate create screen. Class select on the menu is the only creation step. There is no gender or appearance choice (Characters audit). Canon (OPENING_SCENE.md line 13) puts creation inside the opening: the kit on the hook is the class, and the cracked hall mirror is appearance. "No menus that break the world."

**Portrait gate** (`#rotate`, z-index 20, lines 57–58). At 360x800, "Old Town", "Old Town 3D" (z 30), Packs, History+ and 1066 (z 9998) and the OSM credit draw over the "Landscape only" gate (`shots/v67-360x800-01-menu.png`).

**Shop (brief).** Three shop UIs are in the DOM:
- `#cb26shop`: the legacy full-screen DOM shop (lines 8905–8923, buttons min-height 42px). v30 force-hides it (line 19925).
- `#cb28panel`: the trade card for the 3D interior (lines 15224–15237, buttons **min-height 38px**, line 15233). v30 shows it at the top with `.cb30show` (lines 19926–19928).
- `#cb30card`: the threshold talk card (lines 19930–19940, buttons **min-height 40px**).

I did not screenshot the shop in this pass, so its look is **unverified** here. The HUD audit v66 says the same.

## Problems ranked by impact

| # | Problem | Impact | Evidence |
|---|---|---|---|
| 1 | HUD, minimap, dock and launch buttons show through or over the main menu | High: first impression, readability | 740/800/1280 menu shots |
| 2 | Street Medic class card clipped and covered at 740x360 and 800x360 | High: one of four classes can't be read or reliably tapped on phones | 740/800 menu shots |
| 3 | Launch buttons draw over the portrait "Landscape only" gate | High on phones held upright | `v67-360x800-01-menu.png` |
| 4 | No loading screen; the menu pops in with no brand moment | Medium: load-time feel, NoobsTech branding missing | early 740 shot |
| 5 | Creation is a menu, but canon puts it in the opening scene; no appearance/gender step | Medium: canon/design, Neil decision | code + OPENING_SCENE |
| 6 | Menu text under 11px (card small 10px, credits 10.5px, details 10px) | Medium: readability | CSS lines 51, 54, 55 |
| 7 | Menu scrolls on phone landscape; credits and dock overlap | Medium: phone fit | 740 scrolled shot |
| 8 | Shop: three DOMs; trade/talk buttons 38–40px | Low–medium (shop is lower priority) | CSS lines 15233, 19940 |
| 9 | Style: Union Jack title, emoji cards, and a bright modern look rather than painterly slate/brick | Low–medium: Neil decision on the title | menu shots |

Concrete fixes are in `SPEC_FrontDoor_for_v68.md`.
