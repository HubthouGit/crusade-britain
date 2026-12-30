# Crusade Britain — v24 HUD icons pass

Neil approved. £0, nothing hosted, **v23 untouched**
(`slice/Crusade_Britain_v23_BeaconPhone.html` not edited — verification in
progress elsewhere). Standalone overlay for v24 graft:

- `slice/v24-hud-icons-overlay.js` — 50,530 bytes total file
- `slice/v24-hud-icons-test.html` — test page (mock 740×360 HUD + icon grid)
- `slice/shot-v24-hud-icons-740.png`, `slice/shot-v24-hud-icons-grid.png`

## Size (measured)

- **Inline SVG path data: 38,447 bytes** (41 icons) — inside the ≤75KB budget
  with room to spare. Whole overlay JS incl. CSS/API: 50,530 bytes.
- Method: upstream SVG path only, black background square stripped,
  coordinates rounded to 1 decimal place, recoloured via `currentColor`.
  No PNG/base64, no external requests, gzip-friendly text.

## Sources & licence (only Kenney CC0 + game-icons CC BY)

- **game-icons.net — CC BY 3.0.** Icons made by **Lorc** and **Delapouite**.
  Commercial use + modification (recolour) allowed; attribution required.
  Fetched from the upstream `game-icons/icons` repository.
- **Kenney Input Prompts — CC0 1.0** (kenney.nl). No attribution required;
  credited anyway as courtesy. Help key glyphs only.

**Settings credit line (ship verbatim, overlay auto-injects into `#phone22`
and exposes `CB24HUD.credit`):**

> Icons made by Lorc and Delapouite. Available on game-icons.net (CC BY 3.0). Key glyphs: Kenney Input Prompts (kenney.nl), CC0.

Re-check licences at ship time and log in the asset log, per
`HUD_ASSETS_REVIEW.md` rules. Both licences are redistribution-safe in the
public single-file build.

## Icon set (41)

Dock (48×48, ≥44px targets, bottom-centre, thumb-safe):
`phone` delapouite/smartphone · `bag` delapouite/backpack ·
`quests` delapouite/scroll-quill (amber — quest) ·
`minimap` lorc/compass (dock MAP = v23 minimap toggle) ·
`build` lorc/hammer-nails · plus `map` lorc/treasure-map for the phone Map app.

Skills 1–3 per class (`CB24HUD.setClass(cls)` swaps icon+label+colour):

| Class | Attack | Skill 1 | Skill 2 | Skill 3 |
|---|---|---|---|---|
| Breakwater | atk_bw lorc/bordered-shield | bw1 delapouite/shield-impact (Shoulder Check) | bw2 lorc/shield-reflect (NOT TONIGHT) | bw3 lorc/wave-crest (Seawall Sweep) |
| Boffin (cyan) | atk_bo lorc/mighty-spanner (Rivet) | bo1 lorc/lightning-arc (Tesla Kettle) | bo2 lorc/fire-bomb (Thermite Jam Jars, red) | bo3 lorc/on-target (Peer Review) |
| Scrapper | atk_sc delapouite/cricket-bat | sc1 lorc/dodging (Slip In) | sc2 lorc/behold (Read Him, gold) | sc3 lorc/fist (Three-Piece, red tape) |
| Street Medic (green) | me3 lorc/defibrilate | me1 lorc/bandage-roll (Patch Up) | me2 delapouite/healing-shield (Beacon Barrier) | me3 lorc/defibrilate (Defib Overcharge, gold) |

Resources/status: `hp` delapouite/heart-beats (red) ·
`charge` lorc/power-lightning (amber Beacon / cyan for Boffin) ·
`potion` delapouite/health-potion (green) · `scrap` lorc/gears (grey-form) ·
`gold` delapouite/two-coins (liberation gold) · `beacon` lorc/lantern (amber) ·
`interact` lorc/ringing-bell (amber, text label always alongside) ·
`lock` lorc/padlock + `silence` lorc/silence (violet).

Help (Kenney CC0 key glyphs): `key_w/a/s/d` Move · `key_e` Interact ·
`key_m` Minimap · `key_1/2/3` Skills · `key_p` + `key_escape` Pause/phone.
Rendered by `CB24HUD.helpHTML()`.

Palette per GRAPHICS_BIBLE §1: amber sacred (Beacon/quest/liberation only),
violet = silence, cyan = Boffin gadgets, green = Medic heal/freed,
red = damage/HP, gold = liberation. Paper-on-ink elsewhere; never
colour-only (every button keeps a text label + `aria-label`).

## CSS states (in overlay)

- **Ghost HP bar** — `.cb24-bar > .cb24-ghost + .cb24-fill`. Fill drops
  instantly (0.12s), pale ghost holds 0.35s then drains over 0.9s showing
  recent damage. Heal snaps ghost up. HP ≤30% fill turns amber.
  `CB24HUD.setHP(bar,cur,max)` / `makeBar()`; on graft it also wraps v23's
  existing `#hpFill` with a ghost driven by MutationObserver.
- **Cooldown sweep** — conic-gradient overlay via `--cd` fraction remaining
  + big countdown number: `CB24HUD.setCooldown(el,frac,secs)`.
- **Silence lock** — `CB24HUD.setSilenced(on,secs)` greys skills 2–3,
  violet padlock badge, disables them; **attack + skill 1 are force-enabled
  and marked `.cb24-never-lock`** (Bible fairness rule: HUD is the tutorial).
- **Pressed/disabled/focus** — `:active` scale .93 + amber border within one
  frame, disabled = grey 45%, `:focus-visible` amber outline,
  `prefers-reduced-motion` respected.
- **Targets** — dock 48px, skills/potion 52px, attack 60px, interact 48px
  tall. All ≥44px. Skills use a 2-row arc at 740px wide so the 5-button
  dock never collides with the skill cluster (see test screenshot).

## Graft steps for v24 (in order)

1. Inline `v24-hud-icons-overlay.js` after the v22/v23 phone overlay script
   in the v24 copy (never edit v23). It self-applies on DOMContentLoaded:
   repaints `#dPhone/#dBag/#dQuest/#dMap`, adds `#dBuild` (fires
   `cb24:build` CustomEvent — wire to the v20 sandbox/build panel),
   wraps `#hpFill` with the ghost, appends the credit line to `#phone22`.
2. On class select/start call `CB24HUD.setClass(cls)`
   (`crusader|mage|scout|warden`) — repaints `#btnAtk/#btnSk1-3/#btnPot`,
   preserving `.cd` spans and `#potN`.
3. In the skill-cooldown HUD update, call
   `CB24HUD.setCooldown(btn, cdLeft/cdTotal, cdLeft)`; on silence
   start/end call `CB24HUD.setSilenced(true,secs)` / `(false)`.
   Delete/retire the old emoji skill labels + any old grey-out code so
   states don't fight.
4. Help app: `phoneBody.innerHTML = CB24HUD.helpHTML()` (or equivalent);
   Settings app: append `CB24HUD.creditHTML()` — attribution must ship in
   the same build as the icons.
5. Resource readouts: `CB24HUD.svg("scrap"|"gold"|"hp"|"charge", colourClass)`
   beside the tabular numbers; interact pill prepends
   `CB24HUD.svg("interact","cb24-c-amber")` keeping its text label.
6. Verify at 740×360 + 915×412 on Neil's phone: dock/skills no overlap,
   silence locks 2–3 only with attack+skill 1 lit, ghost drains after a
   hit, credit visible in Settings. Headless proof already done on the
   test page (0 console errors; silenced state atk/sk1 enabled,
   sk2/sk3 disabled; dock buttons 48×48).

## Notes / honest limits

- Boffin attack uses mighty-spanner (no rivet-gun glyph in the set);
  Tesla Kettle uses lightning-arc (no kettle). Swap candidates if Neil
  wants literal objects — any replacement must stay Kenney CC0 /
  game-icons CC BY and be re-measured against the 75KB budget.
- Icons are single-colour silhouettes by design (Bible §8 drawn SVG over
  emoji); they will read as street-sign glyphs, not painted art.
- Not yet grafted into a playable build — that's the v24 step above,
  after v23 verification clears.
