# Crusade Britain — Real Day & Night (Neil directive, 2026-12-30)

> "Add actual day and night to the game according to wherever the player's logged in from."
> Design + spec only. £0. No game files edited. For Three.js v19+.

## 1. Core rule

The game's sky follows the **player's real local time**. If Neil plays at
2am in St Leonards, Norman Road is a 2am street: lamps on, windows mostly
dark, Beacon flame carrying the scene. If he plays at noon, it's a grey
British noon — overcast, wet, but daylight. Dawn and dusk are the money
shots: the blue-hour/amber look from his reference images is literally
what the game becomes twice a day, for real.

**Fairness rule (non-negotiable):** real time changes *mood and flavour*,
never difficulty, rewards, or access. Nobody is punished for playing at
night, nobody must wait for a real-world hour to finish a quest, and no
content is time-locked to the clock. (See §6.)

## 2. Privacy-first location model

Three tiers, in order of preference. Default needs **zero permissions**.

| Tier | Source | Permission | Accuracy |
|---|---|---|---|
| **0 — Default** | Device clock + IANA timezone (`Date`, `Intl.DateTimeFormat().resolvedOptions().timeZone`) | None | Correct local time; sunrise/sunset approximated from timezone's rough latitude band + date |
| **1 — Optional** | Coarse geolocation (`navigator.geolocation`, `enableHighAccuracy:false`, cached `maximumAge`) | Browser prompt, explicit opt-in in Settings ("Use my location for accurate sunrise/sunset") | True sunrise/sunset/solar noon for player's latitude/longitude |
| **2 — Manual** | Player picks a town/region from a short list, or drags a latitude slider | None | As accurate as they care to make it |

Rules:
- **Nothing leaves the device.** Single-file game, no server: coordinates
  are used in-memory to compute sun position, then discarded. Never stored
  in save data, never in analytics (there is none), never in URLs.
- Tier 1 is **opt-in only**, requested from Settings — never on first
  launch, never blocking play. Denial silently falls back to Tier 0.
- Stored setting is only the *mode* (`real` / `dusk` / `cycle`, §7) and,
  for Tier 2, the chosen town name. No coordinates persisted.
- UI copy, plain English: *"Day and night follow your device clock. Your
  location is never sent anywhere — the game has no server."*
- Tier 0 latitude estimate: map timezone → representative latitude
  (Europe/London ≈ 51.5°, covers Neil exactly; a small table for major
  zones, default 51.5°). Season still correct; sunrise within ~30–60 min
  for most players — plenty for mood. Tier 1/2 tighten it.

## 3. Sun model (cheap, £0, no library)

Standard solar approximation (NOAA simplified), ~40 lines of JS, computed
once per minute — not per frame:

- Inputs: date, local time, latitude φ, longitude λ (Tier 1/2) or
  timezone offset (Tier 0).
- Outputs: **solar elevation** (degrees above horizon), azimuth,
  sunrise/sunset/solar-noon times, day length.
- Season falls out automatically: December in Sussex = sunrise ~08:00,
  sunset ~16:00, low pale sun; June = 04:50–21:20, long twilight.
  Winter noon looks like dusk's cousin — correct, and very Crusade Britain.
- Polar/edge cases clamp gracefully (elevation floor/ceiling); southern
  hemisphere seasons invert correctly via latitude sign.
- Debug readout (hidden dev panel): elevation, phase, sunrise/sunset —
  so Neil can verify against his window.

**Phase from solar elevation** (continuous, not stepped):

| Phase | Elevation | Feel |
|---|---|---|
| Night | < −12° | Deep blue-black, lamps + Beacon rule |
| Astronomical/nautical twilight | −12° to −6° | First/last light, horizon glow |
| Civil twilight (dawn/dusk) | −6° to 0° | **The reference-image look**: amber horizon, teal shadows, rain lit gold |
| Golden hour | 0° to +8° | Long shadows, warm raking light on wet brick |
| Day | > +8° | Overcast British daylight (never tropical noon — see §4) |

All lighting values are **continuous functions of elevation** (smoothstep
between keyframes), so the sky genuinely creeps while you play. A session
spanning sunset watches the street lamps come on. That's the feature.

## 4. Lighting tables (gritty cinematic, always)

Even "day" stays in Neil's tone: Britain under the Mandate is overcast,
wet, desaturated. Sun is a pale disc behind cloud, never a holiday postcard.
Values plug into the existing rig (1 directional + hemisphere + ≤2 point
lights, ACES, teal/amber — see GRAPHICS_SWARM_LIGHTING.md). **Values only,
never add/remove lights at runtime** (recompile hitch).

| Parameter | Night (−18°) | Dusk/Dawn (−3°) | Golden (+4°) | Overcast day (+25°) |
|---|---|---|---|---|
| Directional (sun/moon) intensity | 0.08 (moon, cool) | 0.35 | 0.9 | 1.1 |
| Directional colour | #7a8fc0 moon-blue | #ff9a4d amber | #ffb066 | #cfd6dd pale grey |
| Hemisphere sky/ground | #1a2438 / #0c0f14 | #35506b / #2a2018 | #5a7a96 / #3a3128 | #8fa3b5 / #4a4d4a |
| Hemisphere intensity | 0.25 | 0.45 | 0.6 | 0.85 |
| Fog colour | #0d1420 | #2c3e52 horizon-amber blend | #4a5d6e | #7d8b96 |
| Fog density (exp²) | 0.028 | 0.022 | 0.018 | 0.014 |
| Exposure (ACES) | 1.05 | 1.20 | 1.22 | 1.12 |
| Lamp glow/decals | Full | Full | Fading | Off (grey areas: one flickers) |
| Window lit fraction | ~35% freed / 5% grey | ~50% / 8% | ~20% / 5% | 0% / 0% (glass reflects sky) |
| Beacon flame prominence | **Hero light of the scene** | Strong | Modest | Visible, humble |
| Rain | Lit by lamps, silver | Gold streaks | Bright | Grey sheets |
| Sky/horizon | Stars faint through cloud gaps (High only) | Amber band, teal above | Pale gold | Flat pearl-grey |

Dawn vs dusk asymmetry (cheap storytelling): dawn fog thinner, birdsong
in freed areas, lamps switch off street by street; dusk fog thickens,
windows come on house by house, grey-area flicker lamp starts up.

### Interaction with grey → colour liberation
- Liberation `lib` (0..1 per area) and time-of-day are **orthogonal
  multipliers**: grade = f(lib) × g(elevation). A freed street at night
  is warm windows + steady lamps + banners; a grey street at noon is
  still washed-out and dead. Colour return reads at every hour.
- Night makes liberation *more* visible, not less: freed = lit windows
  and steady lamps; grey = dark windows, one flickering lamp. The
  screenshot gate: hide HUD, freed-vs-grey must read at noon AND 2am.
- **Telegraphs exempt from everything**: silence ring, slam ring, quest
  markers render at constant brightness/contrast at all elevations and
  lib values (fairness, per v17/v18 rules). Hero rim light likewise
  floored so the player never loses their character in the dark.
- Minimum readability floor: night exposure/hemisphere never below the
  table values; Low FX raises night floor slightly (accessibility).

## 5. Gameplay & flavour effects (no punishment)

- **Lamps/windows:** as table. Freed areas: lamps steady, windows warm,
  curtains. Grey: lamps dead or flickering, windows boarded/dark.
- **Beacon:** at night the flame is a landmark — visible glow column over
  rooftops, embers (freed) vs ash (grey). By day it's smoke + heat shimmer.
  Dot's Bell quest: bell audible/visible marker unchanged; at night the
  bell tower gets a lit window — Dot's awake, kettle on. Flavour only.
- **Enemies:** shamblers slightly more numerous *visually* at night
  (extra ambient wanderers outside combat areas, capped, no extra
  aggro/XP/loot difference); officials patrol with torches at night
  (torch cone = readable telegraph bonus, same stats); hecklers indoors
  at night (fewer heckles, same encounters). **Stats, damage, XP, loot:
  identical at all hours.**
- **NPCs/helpers:** recruited helpers in freed areas keep hours — market
  stall open by day, pub-window glow and indoor silhouettes at night —
  but every service (shop/heal/quest turn-in) remains available 24h via
  knock-on-door interaction. No waiting, ever.
- **Quests:** objectives never require a real-world time. Optional
  flavour variants only (e.g. The Queue at night = queue under lamps,
  same mechanics). Quest tracker text may nod to time ("Ring it before
  dark, love" is dialogue colour, not a timer).
- **Weather:** rain probability slightly higher at dawn/dusk (mood),
  haar/fog thicker at night in coastal zones; weather never affects
  combat stats.
- **Sound (when audio lands):** dawn birdsong in freed areas only,
  night = distant sea, gulls settle; grey areas silent at all hours
  except forms-office hum. Liberation you can hear.

## 6. Fairness & accessibility guarantees

1. No stat, reward, spawn-danger, or content difference by real time.
2. No real-time waiting gates. Ever. (Anti-mobile-game-dark-pattern rule.)
3. Telegraphs/markers/hero readability floored at night (§4).
4. Settings override (§7) always available, no penalty, no "cheating" label.
5. Photosensitivity: transitions are minutes-slow; lamp flicker is the
   only fast element and already has reduce-flash toggle.

## 7. Settings override

Settings → **Time of day**:
- **Real time** (default) — follows device clock (§2 tiers).
- **Always dusk** — locks elevation at −3°: the reference-image look,
  for Neil testing, screenshots, and players who just love it.
- **Always day / Always night** — accessibility + preference.
- **Cycle** — full day in 20 minutes (adjustable 10/20/40), for players
  who want to see dawn without setting an alarm. Starts at current real
  phase so it never jars.
- Location row (only relevant in Real time): *Approximate (timezone)*
  default / *Accurate (use my location)* opt-in / *Pick a town*.
- Persist mode + town choice in save settings (validated like other
  settings); coordinates never persisted.

## 8. Implementation sketch (Three.js v19+)

- `sunState(now, lat, lon)` pure function → `{elevation, azimuth, phase}`;
  recompute every 60s and on visibility regain (tab sleep = clock jump;
  lerp over 3s so returning players don't get a lighting snap).
- One uniform block shared by grade/sky/fog materials:
  `uSunElev, uSunDir, uTimeOfDay` (0..1); per-area `lib` already exists.
- Keyframe table (§4) as data; `sampleLighting(elevation)` smoothsteps
  between keyframes → write into existing light rig values, fog, exposure,
  lamp/window instance colours. **No new lights, no new passes, ~0 draw
  calls added.** Sky = existing gradient dome shader driven by uniforms;
  stars = points layer, High tier only, opacity by elevation.
- Window/lamp lit-fraction: per-instance threshold attribute; lit if
  `threshold < litFraction(elevation, lib)` — house-by-house transitions
  for free, seeded per street (anti-clone rule).
- Directional light position from azimuth/elevation (shadow camera
  follows; shadows frozen/baked per perf spec — at night directional is
  moonlight, shadow intensity fades with elevation to avoid re-bakes).
- Perf: sun maths negligible; uniform writes per minute; per-frame cost
  is one lerp. Budgets untouched (≤60 draw calls / ≤150k tris).
- QA gates: screenshot matrix {noon, dusk, midnight} × {grey, freed} ×
  {740×360} — liberation and telegraphs must read in all six; clock-jump
  test (set device +6h mid-session); timezone test (UTC, UTC+12, UTC−8);
  December vs June Sussex sunrise sanity vs real almanac.

## 9. Rollout order

1. Sun maths + debug readout + Always-dusk lock (proves grade).
2. Real-time mode Tier 0 (timezone) + lighting keyframes.
3. Lamp/window thresholds + Beacon night prominence.
4. Settings UI + Cycle mode + Tier 1/2 location options.
5. Flavour layer (torch officials, helper hours, birdsong hooks).

Each step shippable alone; step 2 is the moment Neil's window and his
phone agree, which is the whole point.
