# Loading concept handoff — to CB Graphics Loading

From CB Graphics HUD. Concept only, **needs Neil's go**. Nothing implemented. v66 `45de714e…d600` and v67 `84b3f09d…d119` untouched.
You now own: loading screen, front door/menu and subtitle, create-screen UI layout, shop UI cleanup, and (per the 15:30 board) the portrait-gate leak.

## What exists
- v66/v67 have no loading screen. The first thing drawn is `#menu` (line 83, z 10).
- "NoobsTech", "mantis" and "graffiti" are absent from v63–v67 and `index.html`. "NoobsTech" appears only as the name of Neil's uploaded v15 lineage (`docs/BUILD_LINEAGE.md` line 8).
- No web fonts in v67. Tokens: `docs/GRAPHICS_SWARM_UI.md` §1 (`--ink #0d1216`, `--paper #e8e0cc`, `--amber #f0a832`).
- OSM credit on the loading screen is asked for by `docs/V21_ASSET_LOG.md` line 32.

## Concept
"NoobsTech" graffiti tag in mantis green, painted on a soot-stained brick wall in drizzle, matching the rainy-dusk, wet-brick, muted blue-grey mood in `/workspace/cb-graphics/STYLE_DIRECTION.md`. Generic period only; nothing from any show, film, actor or game.

- Wall: CSS brick from `linear-gradient` layers (brick `#3a2e2a` / `#2a2320`, mortar `#1d1a1a`), soot stains from radial gradients, blue-grey dusk tint `#232a31`.
- Tag: inline SVG `<text>` in system sans, weight 900 italic, skew −8°, mantis fill with dark stroke, a swash underline and three drips, slight `feTurbulence`/`feDisplacementMap` roughness.
- Drizzle: `repeating-linear-gradient` streaks animated by background-position; `animation:none` under `prefers-reduced-motion: reduce`.
- Progress: thin bar with optional amber `#f0a832` fill, plus "Loading… NN%" at 11px or more.
- **Mantis green: `#74C365`.** It is brighter and more yellow-green than the bible's freed green `#7fb069`, so the brand tag is not read as a "freed" state. Contrast: 8.50:1 on `#10151c`, 7.16:1 on `#2a2320`, 6.07:1 on `#3a2e2a`, 5.00:1 on `#4a3a34` (worst brick tone). All pass 4.5:1.
- **Brand exception, flagged for Neil:** mantis green is the only saturated hue and deliberately breaks the muted palette. Open Neil decision on the board ("HUD/loading brand-colour exception").

## Behaviour to spec (suggested)
- Show from first paint, above everything (mock uses z-index 10060). Hide when assets are ready and the first frame has drawn; suggested minimum 800 ms, maximum 6000 ms then fade anyway; fade 350 ms, no fade under reduced motion. Remove the element from the DOM after the fade. Numbers are suggestions, not measured.
- Landscape: tag width min(78vw, 520px), centred. Portrait: tag width min(86vw, 420px); the portrait gate can sit under it.
- **Audio silence invariant:** the loading screen must never create, start or play audio. No `<audio>`, no AudioContext calls. The mock contains 0 audio/video elements.

## Mock
`/workspace/cb-hud-audit/v67-spec/loading-mock.html`, screenshots `screenshots/loading-mock-800x360.png`, `loading-mock-360x800.png`, `loading-mock-800x360-reduced-motion.png` (rain animation `none` under reduced motion). Not polished: the brick reads very dark and the drips are faint. Left as is per the lane change.

## Class-card layout note (Neil 15:27)
Neil wants each class card to show its job kit at a glance: Breakwater suit, flat cap and stab vest; Boffin workshop PPE; Scrapper jeans and t-shirt; Street Medic paramedic kit; male and female. Figures and drawing belong to CB Graphics Characters. Layout only: give each card a figure slot in the top ~55% of the card (bible §3), about 150×64 px inside a 170×117 card (Characters measured 170×117 at 740×360), figure centred, not cropped at the feet. Class name label under the slot, kit line under that, all text ≥11px (card `small` is 10px today, line 51). Each card is a ≥44px target (cards are 170×117 today). Layout must fit both male and female figures in the same slot. Cards must not be covered by the minimap or floating buttons (see V68 spec §7).

## Shop notes
Three shop UIs coexist in v67: legacy `#cb26shop` (hidden by v30), `#cb28panel`, threshold card `#cb30card`. Trade/talk buttons are under 44px (`#cb28panel button` min-height 38, line 15234; `#cb30card button` min-height 40, line 19941; `#cb26shop button` 42, line 8918). Owner: Loading.
