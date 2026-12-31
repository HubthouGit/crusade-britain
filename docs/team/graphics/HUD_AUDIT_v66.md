# Crusade Britain v66: HUD and UI graphics audit (read-only)

Base: `/workspace/cb-repo/game/Crusade_Britain_v66_EnemyVoice.html` (29,827 lines). SHA-256 `45de714e…d600`, checked before and after the audit and unchanged. All extraction and headless runs used a copy at `/workspace/cb-hud-audit/extract/v66.html`.
Line numbers refer to the v66 file. Headless runs used Playwright with Chrome/SwiftShader at 800×360 and 740×360 landscape (DPR 2, touch) and 360×800 portrait. Screenshots are in `/workspace/cb-hud-audit/screenshots/`, and the raw DOM dumps are `probe.json`, `states.json` and `shop.json`.

Method notes:
- v66 enemy captions were triggered by calling `window.CB66.bark('heckler',{force:true})` and `window.CB66.bossIntro('queue_warden')` from the test harness. No game code calls them (see §4).
- The older bark pill `#cb24bark` was shown by hand in screenshot 04 to test co-visibility. In screenshots 09–13 it appeared on its own, from gameplay (heckler telegraph, line 6878).
- The shop interior was reached through the API (`CB26World.enterShop` + talk choices), not by walking.

---

## 1. What is solid

- **Safe-area handling on the core HUD.** The viewport uses `viewport-fit=cover` (line 2). `#loc`, `#stats`, `#objective`, `#bars`, `#buffs` and `#toast` offset by `env(safe-area-inset-top)` (lines 10–23). The joystick and skill buttons use the left, right and bottom insets (lines 24–35). The v19 quest DOM (`#qtracker`, `#qdlg`, `#qinteract`, lines 4573–4581), the v25 bark pill (line 6523) and the v26 pill (line 8893) do the same.
- **Thumb zones are kept clear at the bottom.** The joystick sits bottom-left and the attack, skill and potion buttons sit bottom-right (lines 24–35). The v24 icon pass gives the dock buttons 48×48 targets (`#dock22 button.cb24-btn`, line 7126). The dock labels are 8px, though (same line).
- **The HP bar has a damage ghost.** v24 adds `#cb24Ghost` behind `#hpFill` and follows it with a MutationObserver (`apply()`, lines ~7098–7102). The low-HP state turns amber at ≤30% (`.cb24-low`, lines 7042 and 7086), which matches the UI bible rule that HP is never green.
- **Silence feedback on skills is readable without colour.** Locked skills 2–3 are greyed and get a violet lock badge. Attack and skill 1 are forced to stay live (`setSilenced`, lines ~7076–7082).
- **The minimap is cheap and remembers its state.** `#map22` is a 2D canvas (264×208 backing, shown at 132×104 CSS px, `right:10px; top:54px; z-index:11`, lines 5945 and 5973). `drawMap()` returns early when the map is off and redraws every 12th animation frame (lines 5987–6012). On/off is saved in `localStorage` `cb22-minimap` (lines 5974 and 5986). It can be toggled from the dock MAP button, the phone Map app and phone Settings (lines 5986, 6164 and 6175).
- **Pause has one owner.** Opening the Beacon Phone snapshots the hero and enemies and restores them every frame while it is open (`freeze`/`hold`, lines 6188–6196). Pause is the phone's Pause app, which shows "⏸ Paused … ▶ Resume" (lines 6179–6180). Escape opens it (line 6207).
- **"Never bottom" door UI.** v30 hides the legacy bottom prompts and the DOM shop (`#cb26door`, `#cb26shop`, `#cb28panel {display:none!important}`, lines 19923–19925). It moves the shop trade card `#cb28panel` to the top with `.cb30show` (line 19926). The threshold talk card `#cb30card` is at the top, `z-index:34` (lines 19929–19933). v30 also removes the `#cb26fade`/`#cb28fade` divs (lines 19949–19952). They are still in the DOM on the menu, but gone once play starts (probe: `fades [true,true]` on the menu, `[false,false]` in game).
- **Floating launch buttons step aside for the phone, mostly.** v46 hides `#cbPacksBtn`, `#cb31Btn`, `#cb29CodexBtn`, `#cb27-launch`, `#cb28-launch` and `#cb29-launch` while the phone is open (`body:has(#bp.open) …`, line 21675). The gap is `#cbShortHistBtn` (see §2).
- **Icons are licence-clean.** v24 uses game-icons.net (CC BY 3.0) and Kenney (CC0), with the credit shown in Settings (lines 7011–7014 and 7018).

## 2. What is messy or unfinished

**HUD hierarchy**
- **`#objective` is dead but still in the DOM.** v22 hides it with `#objective{display:none!important}` (line 5939). The visible objective is the v19 `#qtracker` (lines 4573–4574, z-index 7, top centre). At 800×360 it measured [299,6 → 501,69].
- **`#stats` is mostly debug.** `#fps` is hidden by `#fps{display:none!important}` (line 5939). What remains is "· Auto x0.85" plus Lv/Kills/Gold at 10.5px (lines 12–13 and 66–67).
- **Small type.** Measured sizes: `#loc` 11px with its `small` at 9.5px (lines 10–11), `#stats` and `#bars` 10.5px (lines 12 and 15), and the v24 dock and skill labels 8px (lines 7126–7127 and 7131). The UI bible (`GRAPHICS_SWARM_UI.md`) sets 11px as the floor.
- **The left column is stacked and overlaps.** At 800×360 in play the measured boxes were:
  - `#bars` [10,58 → 152,167]
  - `#sandboxHud` [10,152 → 212,177], which overlaps `#bars` by 142×15
  - `#cb26pill` [10,180 → 254,210]
  - `#cb28-launch` "Old Town" [10,232 → 117,276]
  - `#cb29-launch` "Old Town 3D" [10,286 → 138,330]

  The two Old Town buttons sit on top of the joystick [16,236 → 124,344]. The overlap is 101×40 and 108×44, and `elementFromPoint` returns the launch button, so it takes the touch.
- **The right side is crowded, and one button is completely hidden.**
  - `#map22` [658,54 → 790,158] covers the top-right buttons `#btnFs` [707,64 → 790,102], `#btnFx` [710,100 → 790,126] and the Day/night `.smallbtn` [679,136 → 790,164]. All three are z-index 6, under the minimap's 11.
  - `#cbPacksBtn` (z 9998, `right:10px; bottom:176px`, line 20967) overlaps the minimap's lower edge.
  - `#cb31Btn` "Town Hall" (`right:10px; bottom:126px`, z 9998, lines 20904–20908) and `#cbShortHistBtn` "History+" (`right:10px; bottom:128px`, z 9998, lines 24810–24814) occupy almost the same spot: [694,190 → 790,234] and [702,188 → 790,232]. History+ is painted on top, so Town Hall is not visible in any landscape screenshot.
  - `#cb29CodexBtn` "1066" (`bottom:76px`, line 16252) overlaps `#btnAtk` and `#btnSk3`.
  - `#buildBtn` [714,176 → 790,212] is covered by the same right-hand stack.
- **The OSM credit appears twice.** It is in `#loc small` (line 64) and again in the injected `#cbOsmCredit` (fixed, `left:8px; bottom:8px`, z 9997, line 21443), which overlaps the joystick's lower edge.
- **Portrait is landscape-only, but the gate leaks.** `#rotate` is z-index 20 (line 57). At 360×800 the buttons with z 30 (`#cb28-launch`, `#cb29-launch`) and z 9998 (Packs, History+, 1066) draw on top of the "Landscape only" screen (screenshot `portrait-360x800-01-boot.png`). In portrait `#loc` also wraps to 108×118 and overlaps `#bars` (probe).

**Minimap**
- The map is hard-coded to Zone 1 / St Leonards. `drawMap()` uses fixed bounds (x −80..80, z −46..70) and fixed street lines, and always prints "ST LEONARDS" (lines 5987–6011). v62 `setHudDistrict` rewrites `#loc` and shows `#cb62-district-chip` for Hastings (lines 29145–29158 and 29177–29196), but `drawMap` does not read the stored minimap descriptor. I did not enter Hastings in the headless run, so this is from the code only.
- The minimap covers the top-right setting buttons (above).

**Captions**
- `#cb66-caption` is built on first use (lines 29774–29779). Its inline style is `top:8px; left:50%; z-index:9999`, 14px system-ui, shown for 3400 ms. It has no safe-area inset. It sits in the same top-centre slot as `#qtracker` (z 7), so it covers the objective (screenshots 03, 05 and 11). z-index 9999 also puts it above every panel, including the phone (`#bp` z 21) and the door cards (z 34).
- **v66 captions are not wired to gameplay.** `CB66` appears only where it is defined (line 29821). Nothing in the build calls `CB66.bark` or `CB66.bossIntro`, so in normal play the enemy-voice captions never appear unless something calls the API.
- There are three separate caption or bark channels, each with its own position, font and z-index:
  - `#cb24bark`: bottom, `bottom:calc(64px + safe-area)`, z 8, 13px Georgia (line 6523)
  - `#cb-short-caption`: `bottom:96px`, z 10001, 16px system-ui pill (lines 25375–25380). It is used for the phone-music caption "[God Save the King — Beacon Phone]" (line 25333).
  - `#cb66-caption`: top, z 9999
- The shortlist Captions setting only hides `.cb-short-caption` (`html.cb-short-captions-off .cb-short-caption`, line 25067). It does not affect `#cb66-caption` or `#cb24bark`.

**Pause**
- There is no separate pause sheet. Pause is a card inside the Beacon Phone handset (lines 6179–6180).
- **History+ covers the Resume button.** `#cbShortHistBtn` (z 9998) is missing from the v46 hide list (line 21675). With the phone open it stays visible on top of the handset (`#bp` z 21). On the Pause card it covers the right half of "▶ Resume", at both 800×360 and 740×360 (screenshots `*-07-pause.png`). On the phone home screen it covers app icons (screenshots `*-06-phone-home.png`).

**Shop UI**
- Three shop UIs coexist in the DOM:
  - the legacy full-screen `#cb26shop` (lines 8904–8922), force-hidden by v30
  - the 3D-interior panel `#cb28panel` (lines 15220–15233), moved to the top by v30
  - the threshold card `#cb30card`
- Tap targets are under the 44px floor in RULES: `#cb28panel button` has `min-height:38px` (line 15233) and `#cb30card button` has `min-height:40px` (line 19940).
- Headless, walking toward the shop door did not open the threshold card (screenshots 12–13). After entering through the API, `inside3d` was true, but `#cb28panel` stayed `display:none` because the hero was not at the counter. The trade card itself was therefore not screenshotted. Treat the shop visuals as unverified.

**Character creation**
- The menu offers class choice only: four `.classBtn` cards plus `#start` (lines 88–96). There is no male/female or body choice anywhere in the v66 DOM or scripts. `heroGender` appears only in the endearment dialogue data (lines 26685 and 26696). `GRAPHICS_SWARM_UI.md` §3 lists "Gender/body variants later", and `TEAM_BRIEF.md` records the one-body ruling as pending. So the male/female screen is not built in v66, not broken.
- The menu subtitle still reads "v24 · GRAFT · ZONE 1 — ST LEONARDS" (set at line 7173), although the build is v66.
- The gameplay HUD shows through and around the menu: `#loc`, `#bars`, `#stats`, the minimap, the dock, and the Old Town, Packs, History+ and 1066 buttons (screenshot `landscape-800x360-01-boot.png`).

**Loading screen**
- v66 has no separate loading screen. The strings "NoobsTech", "mantis" and "graffiti" do not appear anywhere in the v66 HTML. The first thing drawn is the title/menu (`#menu`, z 10), which includes the v22 SVG hero silhouette `#menuHero22` (lines 5951–5965). The 600 ms early capture already shows the menu (`landscape-800x360-00-early-600ms.png`). The "NoobsTech" graffiti loading screen in mantis green is **not present in this build**. It may belong to Neil's uploaded NoobsTech v15 lineage (`BUILD_LINEAGE.md`), which is not in the repo.

## 3. Top 3 concrete HUD improvements (recommendations only, nothing changed)

1. **Move `#cb66-caption` out of the objective slot and bring it into the caption system.**
   - Where: the `caption()` function, lines 29774–29779.
   - Change: anchor it below `#qtracker` instead of at `top:8px`. For example `top:calc(76px + env(safe-area-inset-top))`, since the tracker measured down to y≈69. Give it a max-width that clears `#loc` and `#map22`.
   - Also drop `z-index:9999` to about 8–9, in line with `#cb24bark` (8) and `#toast` (7), so it no longer paints over the phone, pause or door cards.
   - Make it honour the Captions setting by adding `#cb66-caption` to the `html.cb-short-captions-off` rule (line 25067), or give it the class `cb-short-caption`.
   - Optionally restyle it to Georgia and the paper/ink palette so it matches the rest of the HUD.
   - Separately, the lead or Neil needs to decide whether gameplay should call `CB66.bark`/`bossIntro` at all, because nothing calls them today.
   - Effect: the objective stays readable while an enemy speaks, and captions stop covering modal UI.
   - Cost: 0 draw calls (DOM/CSS only).

2. **Fix the right-edge button pile-up, starting with History+ over Pause/Resume.**
   - Add `#cbShortHistBtn` to the v46 rule `body:has(#bp.open) … {display:none!important}` (line 21675). This is a one-selector change that uncovers "▶ Resume" and the phone app grid.
   - Move `#cb31Btn` "Town Hall" (lines 20904–20908) off `#cbShortHistBtn` (lines 24810–24814), or fold Packs, History+, 1066 and Town Hall into Beacon Phone tiles, as Kent already is (lines 10643–10657).
   - Move or hide `#btnFs`, `#btnFx` and Day/night, which sit under `#map22`.
   - Effect: every floating button is visible and tappable, and pause can be resumed with one tap.
   - Cost: 0 draw calls.

3. **Tidy the left column and the joystick zone.**
   - Move `#cb28-launch` (top 232, line 15905) and `#cb29-launch` (top 286, lines 17275–17276) off the joystick [16,236 → 124,344]. Put them in the phone, or above the joystick and below `#cb26pill`, which ends at y≈210.
   - Close the 15px overlap between `#bars` (ends ≈167) and `#sandboxHud` (`top:calc(152px + safe-area)`, line 4717).
   - Remove the duplicate `#cbOsmCredit` (line 21443), since the credit is already in `#loc small`, or move it clear of the joystick.
   - Raise `#loc small` from 9.5px to at least 11px, or shorten the credit line.
   - Effect: the left thumb can use the stick without hitting a district button, and the left HUD reads as one column.
   - Cost: 0 draw calls.

Also worth doing, lower priority: add `#rotate` a z-index above 9998, or hide the launch buttons in portrait, so the "Landscape only" gate is clean. Update the menu subtitle from "v24 · GRAFT".

## 4. Caption/HUD overlap risks

| Risk | Elements (z-index) | Where / state | Evidence |
|---|---|---|---|
| v66 caption covers the objective | `#cb66-caption` (9999) over `#qtracker` (7) | Top centre, gameplay, 800×360 and 740×360 | Screenshots 03, 05, 11. Measured caption [267,8 → 533,39] for a one-line bark and [185,8 → 555,58] for the two-line boss intro. Tracker [299,6 → 501,69] at 800 and [269,6 → 471,69] at 740. The caption has no safe-area inset (line 29776), unlike the tracker (line 4573). |
| Boss intro caption is wider | same | Two-line boss intro | At 740×360 the caption [185,8 → 555,58] reaches toward `#loc` (ends x≈230) and `#stats`. It did not overlap them in the dump, but the margin is small. |
| Caption over modal UI | `#cb66-caption` (9999) vs `#bp` (21), `#cb30card` (34), `#cb28panel` (29), `#cb62-district-chip` (41) | Phone, pause, door cards, Hastings chip | From the z-index values. Not screenshotted together. The district chip is top centre (line 29182) and would share the slot. |
| Old and new bark channels at once | `#cb24bark` (8, bottom) and `#cb66-caption` (9999, top) | Gameplay | They do not overlap each other in space, but they can show at the same time in different places and styles. `#cb24bark` fired on its own during play ("Problematic!", line 6878; "Heckle dodged."), at [321,268 → 479,296]. Once v66 is wired, an enemy could speak in both. |
| Toast over the tracker | `#toast` (7, `top:calc(58px + safe-area)`, line 23) and `#qtracker` (7) | Gameplay | Overlap of 202×11 at 800×360 (states dump). At 740 the toast wraps to two lines, [185,58 → 555,104]. Toast timing is 3600 ms (line 4609) or 3400 ms (line 4711). The caption lasts 3400 ms (line 29779). |
| Phone music caption vs bottom bark | `#cb-short-caption` (10001, `bottom:96px`) and `#cb24bark` (8, bottom 64) | Phone open | `#cb-short-caption` was not created during the phone-open run (`shortCap null`), probably because audio had not started. Proximity only, from the CSS. |
| Captions setting is partial | `html.cb-short-captions-off` (line 25067) | Settings | Turns off only `.cb-short-caption`. `#cb66-caption` and `#cb24bark` ignore it. |
| History+ over Pause | `#cbShortHistBtn` (9998) over `#bp` (21) | Pause card and phone home | Screenshots 06 and 07, both landscape sizes. |
| Portrait gate leaks | `#rotate` (20) vs launch buttons (30, 9998) | 360×800 | Screenshot `portrait-360x800-01-boot.png`. |

Timing: `#cb66-caption` resets its own 3400 ms timer on each new caption (`clearTimeout(el._t)`, line 29779). `#cb24bark` uses its own `barkT` countdown (lines 6537–6540). Nothing coordinates the two, so there is no shared queue or priority.

## Screenshots (most useful)
- `screenshots/landscape-800x360-01-boot.png`: menu with HUD showing through, v24 subtitle, class cards only
- `screenshots/landscape-800x360-02-gameplay.png` and `landscape-740x360-02-gameplay.png`: HUD layout and the right and left button stacks
- `screenshots/landscape-800x360-03-cb66-bark-caption.png`, `landscape-740x360-03-cb66-bark-caption.png`: caption over the objective
- `screenshots/landscape-800x360-05-cb66-boss-intro-caption.png`, `landscape-740x360-05-cb66-boss-intro-caption.png`: two-line boss caption
- `screenshots/landscape-800x360-04-cb66-caption-plus-cb24bark-plus-toast.png`: toast over the tracker, bottom bark pill
- `screenshots/landscape-800x360-06-phone-home.png`, `screenshots/landscape-800x360-07-pause.png`, `screenshots/landscape-740x360-07-pause.png`: History+ over the phone and Resume
- `screenshots/portrait-360x800-01-boot.png`: rotate gate with buttons leaking through
- `screenshots/landscape-800x360-00-early-600ms.png`: no loading screen, menu drawn straight away
