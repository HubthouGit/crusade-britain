# Crusade Britain — Beacon Phone Map (Landscape Full Map)

**Status:** design proposal, £0, canon locked, no game files edited.
**Neil's direction (2026-12-30):** "with the map builds if you go on the phone you
can if you choose the map option the phone goes to its side and it goes into an
actual map of the whole area. I think that's a good idea."

**Builds on:** `CAMERA_HUD_PHONE.md` §4–§5.5 (minimap, phone shell, Map app),
`COUNTY_ZONES.md` (Britain → County → District → Interiors/Strongholds),
`COUNTY_STRATEGY.md` §7 (Rota Map, briefing cards, two difficulty dials),
`RESISTANCE_PROGRESSION.md` (trust stages), `DUNGEON_INSTANCES.md`
(Strongholds), `INTERIORS.md` (enterable places), `CROSS_DEVICE_SCALING.md`
(input parity), `PLACE_AUTHENTICITY.md` (recognisable geography).

---

## Head-developer verdict

**Yes — adopt exactly as Neil described.** Choosing **Map** turns the Beacon
Phone on its side and the handset becomes a landscape full-screen map of the
whole area. It is the one app that breaks the portrait phone frame, because a
map wants width the way a street wants a pavement.

Three zoom levels, one continuous gesture:

1. **Britain** — every county grey, contested or coloured in, in the order
   *the player* freed them. The campaign progress bar and the story in one
   picture.
2. **County** — districts, routes, Strongholds, trust and liberation per
   district; the strategy screen for "where next?"
3. **District** — the whole playable area: named streets, landmarks,
   interiors, helpers, objective. The street map Neil asked for.

The minimap stays the glance; this is the sit-down-and-plan map. Colour is
never the only signal — every state also has a label, stamp, pattern or icon,
so the map reads in greyscale, in sunlight, and for colour-blind players.

---

## 1. The turn: how the phone goes sideways

The game is landscape-only; the Beacon Phone handset inside it is portrait
(v23). The Map app is the deliberate exception:

- **Open Map** (phone home Map app, tapping the minimap, dock long-press on
  🗺, or `M` held / `Tab` on keyboard): the handset rotates 90° and expands
  to fill the screen edge-to-edge inside its bezel — notch to the left,
  status bar along the top long edge, home bar along the bottom. The world
  dims behind it. Animation ~0.35s, transform/opacity only.
- **Close** (✕, swipe down, `Esc`, back gesture): handset rotates back to
  portrait and returns to wherever it came from — phone home if opened from
  the phone, straight to game if opened from minimap/dock. One back step,
  never a maze.
- **Reduced motion:** rotation becomes a 0.15s cross-fade, no spin.
- **Pause:** single pause owner as ruled — map open = world frozen in
  single-player (enemies, timers, silence countdown). Co-op later: map does
  not pause, hero vulnerable, flagged in UI (same rule as phone).
- **Signal honesty:** in a grey area the map still works — it is stored
  offline rota data, not live signal — but the status bar keeps showing
  "No signal — Mandate interference" and *live* pins (helper positions,
  incidents) freeze at last-known with a "last heard" stamp. Freed area:
  Beacon 4G, pins live. The map itself liberates: grey paper, then colour.

The turn is diegetic and teachable: first open, Dot barks once — "Turn it
sideways, love. Whole country fits better that way." — then never again.

## 2. Three zoom levels, one map

Zoom is continuous (pinch / buttons / wheel) with three labelled stops.
Pinching past a stop crosses into the next level; a breadcrumb top-left
always reads **Britain › East Sussex › St Leonards** and each crumb is a tap
target back up. Double-tap zooms in one stop centred on the tap; two-finger
tap (or `−` button) zooms out. Pan by drag; inertia with friction, hard
clamp at map edges, no rubber-band into the sea void.

### 2.1 Britain level — the campaign picture

- Whole island, north-up, simplified true coastline. Curated campaign
  counties (12–16, `COUNTY_ZONES.md`) drawn as named regions; the rest of
  Britain present in pale grey with names — a promise, not a lie, and the
  map never pretends an unbuilt county is playable.
- **Liberation state per county:** GREY (flat desaturated, shuttered-window
  hatch), CONTESTED (amber edge, partial colour bleeding from freed
  districts), FREED (full local colour + FREED stamp + lit-window glyph).
  Colour returns in the player's liberation order — this screen *is* the
  Act IV payoff preview.
- **Mandate Density shading** deepening toward London (dial 2,
  `COUNTY_STRATEGY.md`): fog density + labelled rings ("outer compliance /
  inner filing / the capital") so geography-difficulty reads at a glance.
  London visible from the start, fog-cordoned, labelled "filed shut" until
  the rota can march.
- **Open counties** (2–4 at once via adjacency/rota routes) pulse gently
  with a route line from the nearest freed hub; locked counties show *why*
  and what opens them on tap — never a silent grey wall.
- Hero marker on current county; helper home-county dots; artefact rumour
  ◆ on counties where word has reached you.
- Tap an open county → **briefing card** (below). Tap a freed county →
  its county level. Tap current county → zoom in.

### 2.2 County level — the strategy screen

- County outline filled with its districts as named shapes (East Sussex:
  St Leonards, Hastings Old Town, West Hill, Bexhill, Pevensey, Rye…),
  each district coloured by its own liberation state — a county half-won
  looks half-won.
- Per district, small stacked readouts (icons + words, never colour-only):
  liberation stamp, **trust stage** (Hostile / Wary / Neutral / Helper /
  Lampkeeper, `RESISTANCE_PROGRESSION.md`), Strongholds (cleared / known /
  rumoured), helper rescued or still waiting.
- **Routes drawn as the rota actually travels:** rail lines (Jess), boat
  crossings (Dot), coach/coast roads; each route labelled open, blocked
  (and by what), or not-yet-known. Fast travel only between freed
  thresholds, free, per `COUNTY_ZONES.md` §6 — tap a freed district,
  "Travel" appears; first journey to a county is always played.
- **Difficulty forecast in plain words** on the county header, from the two
  dials: "A hard county at your current strength — close to London, and
  every county you free makes the next one sharper." No numbers wall
  (open decision in `COUNTY_STRATEGY.md` §9; plain words recommended).
- County completion shown as colour first; % only if Neil rules it in
  (open decision, `COUNTY_ZONES.md` §10) — default: stamps and counts
  ("3 of 5 districts freed · 1 Stronghold standing"), not a percentage.

### 2.3 District level — the whole area

Neil's "actual map of the whole area": the full playable district, north-up,
streets named (Norman Road, Grand Parade, Warrior Square, Mercatoria,
Bottle Alley…), sea band true to compass, landmarks as small silhouettes
(Pier, bandstand, net shops, castle) per `PLACE_AUTHENTICITY.md`.

- **Liberation per sub-area** grey → colour with FREED stamps, matching the
  world exactly — if the street earned colour, the map shows colour.
- **Pins (legend §4):** hero arrow, tracked objective ◆ with distance,
  helpers (amber lit-window; shuttered if not yet met/wary), Stronghold
  doors, enterable interiors (shop/café/pub/church/safehouse icons,
  `INTERIORS.md` tiers — Tier A/B only, facades unpinned), Beacon nodes
  (Street Node / Town Beacon state), barricade/sandbox plots, station/boat
  travel points, chalk-mark hints the player has been taught.
- **Trust doors:** known safehouses show kettle-on; hostile doors show
  shuttered window — the map teaches the signal language
  (`RESISTANCE_IDENTITY.md`) without a tutorial box.
- Tap any pin → bottom card: name, one line in local voice, state in plain
  words, actions where legal (**Track**, **Travel** if freed threshold,
  **Queue** for a Stronghold via Rota app hand-off). Tracking drives the
  HUD one-liner + ◆, same as Quests app.
- Interior/Stronghold entry: when inside, district map swaps to a simple
  room plan (per `INTERIORS.md`) with exit marked; Britain/county crumbs
  still work. Zero silence-caster pins indoors, ever — fairness data is
  not map content.

## 3. Briefing card (county tap)

Slides up over the bottom third; map stays visible above it.

- County name + identity line ("Kent — orchards, oast houses, and a filing
  office that chose this"), local-voice flavour, never a wiki paragraph.
- Forecast: tier in plain words, Mandate Density, trust forecast
  ("outsiders — wary; Dot's name carries this far"), known helpers/rumours,
  Strongholds known, artefact rumour, route in and what blocks it.
- Actions: **Plan route** (draws route, sets tracked objective to the
  border/station), **Travel** (only if route open and first journey played
  or county already entered), **Not yet** (close, no penalty, no nag).
- Locked county card states the lock plainly: "The fog cordon holds.
  Free 8 counties and the rota marches." (gate size = Neil decision,
  `COUNTY_STRATEGY.md` §9).

## 4. Layers and legend

Layer toggles top-right, persisted, all on by default except Secrets:

| Layer | Shows |
|---|---|
| Liberation | grey/contested/freed fills, stamps |
| Trust | stage icons per district/door |
| Strongholds | instance doors, cleared ticks |
| Routes | rail/boat/road, open/blocked |
| Helpers | contacts, last-known if no signal |
| Places | interiors, shops, churches, stations |
| Secrets | off default; only marks the player has found |

Legend button opens a one-screen key using the same glyphs as the world
(lit window, shuttered window, kettle-steam, bell, torn form box) — the
map is where chalk language is learned safely. Every colour state paired
with pattern/label/stamp; layer state survives reload.

## 5. Controls, all devices

One action layer (`CROSS_DEVICE_SCALING.md`); prompts follow last-used input.

- **Touch:** pinch zoom, drag pan, tap pin/county, double-tap zoom-in,
  two-finger tap zoom-out, on-screen `+` / `−` and ◎ (centre on hero)
  buttons ≥44px, clear of thumbs' resting spots, left-handed mirror.
- **Keyboard/mouse:** `M`/`Tab` open-close, wheel zoom to cursor, drag pan,
  arrows/WASD pan, `+`/`−` zoom, `Enter` activate focused pin, `Esc` back.
- **Gamepad:** right stick pan, triggers zoom, A select, B back, Y centre.
- **List view (accessibility twin):** a "List" toggle replaces the map with
  the same data as a scrollable, screen-reader-friendly list —
  Britain › counties › districts › pins, each row state + actions. Nothing
  is map-only; strategy must be playable without seeing the map at all.
- Search box at county/district level ("bell", "Dot", "station") filters
  pins and list rows; voice input not required, ever.

## 6. Accessibility

- Colour never sole signal: stamps (GREY / CONTESTED / FREED), hatching,
  icons and words on every state; greyscale screenshot gate in QA.
- Text scale 100/115/130% applies to labels/cards; labels declutter by
  zoom (county names → district names → street names) instead of shrinking.
- Reduced motion: no handset spin, no pulse on open counties (static ring),
  no pan inertia.
- Contrast: amber-on-charcoal labels with halo; map paper tones tested
  against both grey and freed fills; sunlight mode = higher-contrast fills.
- No time pressure, no precision gestures required: buttons mirror every
  pinch/drag; pin tap targets ≥44px with nearest-pin snap.
- Captions for Dot's one teaching bark and any audio cue; map has no
  audio-only information.

## 7. Data and rendering (phone-honest)

- **Geometry:** hand-simplified county/district/street polygons stored as
  compact path data in zone tables — derived from OpenStreetMap facts with
  attribution in Settings footer (ODbL, per `ASSET_PIPELINE.md`); no Google
  tiles, no tracing, no network fetch. Coastline simplified once, shared
  by all levels. District street plans generated from the same zone data
  that builds the 3D streets, so map and world cannot disagree.
- **Renderer:** one inline SVG (crisp at every zoom, styles = liberation
  state) inside the phone DOM; pan/zoom via a single CSS transform on the
  SVG group — compositor-only, no per-frame JS, no 3D draw calls, zero
  cost while closed. Labels as SVG text with zoom-band visibility classes.
  Canvas fallback only if a future county's path count breaks the budget.
- **Budgets (A07):** Britain SVG ≤120KB path data, county ≤60KB, district
  ≤80KB, all in-file £0; open animation 60fps transform-only; pin count
  per district ≤120 with clustering at low zoom; memory freed on close
  (DOM built once, shown/hidden, per `CAMERA_HUD_PHONE.md` §7).
- **State source:** map reads the same save objects as the world —
  liberation 0..1 per area, trust per district, Stronghold cleared flags,
  helper states, route open flags, Campaign Tier + Mandate Density. No
  map-only copy of truth; if it isn't in the save, it isn't on the map.
- **Unknowns:** unvisited districts show outline + name + "word hasn't
  reached you" for pins; secrets never pre-drawn. Rumour pins are labelled
  rumour. The map never lies and never spoils.

## 8. Implementation order

Each step gated by regression + Neil phone verdict, £0, nothing hosted
without Neil.

1. **Turn proof:** Map app rotates handset to landscape full-screen with
   static district map (Zone 1 streets, grey/freed, hero/objective pins),
   close returns cleanly, pause owner intact. *(v26 framework candidate.)*
2. **Zoom/pan + crumbs:** pinch/buttons/wheel, three stops stubbed
   (district live; county/Britain as named outlines), ◎ centre, layers
   skeleton, legend.
3. **County level:** East Sussex districts, trust/Stronghold/route readouts,
   briefing card, travel actions wired to swap manager
   (`COUNTY_ZONES.md` §8 proof: Zone 1 ↔ Hastings Old Town).
4. **Britain level:** all campaign counties grey/named, density shading,
   open-county routes, London cordon, liberation colouring from save.
5. **Pins complete:** interiors, safehouses, Beacon nodes, helpers
   live/last-known by signal, search + list view, tracking hand-off.
6. **Polish:** Dot teaching bark, sunlight contrast, reduced-motion paths,
   gamepad, greyscale/130% text QA pass, A07 thermal with map open/close
   cycling.

Scope: steps 1–2 ≈ 1 session; 3–4 ride the county-wrapper sessions already
estimated (2–3); 5–6 ≈ 1–2. No new systems — this is presentation of data
the game already owns.

## 9. Acceptance tests

- [ ] Map opens sideways full-screen from phone app, minimap tap and dock;
      close returns to the exact prior screen; world frozen throughout,
      silence countdown frozen, no unpause under dialogue/shop.
- [ ] Zoom Britain → county → district and back by pinch, buttons, wheel
      and gamepad; crumbs always correct; pan clamps; ◎ centres hero.
- [ ] Liberation/trust/Stronghold states on map match world and save after
      freeing an area, recruiting a helper and clearing a Stronghold;
      reload keeps them.
- [ ] Grey-area open: "No signal" shown, helper pins last-known stamped;
      freed-area open: Beacon 4G, pins live.
- [ ] Briefing card forecast matches actual county tier/density; locked
      county explains its lock; Plan route sets tracked objective.
- [ ] Greyscale + 130% text + reduced motion: every state still readable,
      every action reachable by buttons/list view alone.
- [ ] A07: open/close ×20, pinch-zoom sustained — no jank, no memory
      growth, FPS counter unaffected in world after close.
- [ ] Neil phone verdict: one-thumb reach, labels legible at arm's length,
      the turn feels like turning a real phone.

## 10. Decisions for Neil

1. **Open gesture:** dock 🗺 currently toggles minimap (ruled). Long-press
   dock = full map (recommended), or dock tap = full map and minimap
   toggle moves to Settings only?
2. **Completion display:** stamps/counts (recommended) vs % per county —
   same open decision as `COUNTY_ZONES.md` §10, settled once for both.
3. **Forecast style:** plain words (recommended) vs explicit tier numbers —
   same open decision as `COUNTY_STRATEGY.md` §9.
4. **First-proof scope:** district-only turn proof in v26 (recommended),
   or wait and ship all three levels together with the county wrapper?
5. **Secrets layer:** found-only marks (recommended) vs hint pins for
   completionists after county freed?

---

*The minimap tells you where you are. The sideways phone tells you what
Britain is becoming — grey, contested, or coloured in by your own route.
That is why it earns the turn.*
