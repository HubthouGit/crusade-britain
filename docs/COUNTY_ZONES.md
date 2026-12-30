# Crusade Britain — County Zones (WoW-style zone structure)

For Neil (boss, final word). £0, phone browser, Three.js, Samsung A07
reference, budgets ≤60 draw calls / ≤150k visible tris Medium
(CROSS_DEVICE_SCALING.md tiers Potato→Ultra). Canon locked, no game
files edited. Builds on OPEN_WORLD_ROUTE.md (GTA in spirit, hybrid
connected districts), DUNGEON_INSTANCES.md (Strongholds), INTERIORS.md,
RESISTANCE_PROGRESSION.md, PLACE_AUTHENTICITY.md,
LOCAL_VOICE_LANDMARKS.md, STORYLINE_BREAKDOWN.md, V24_ACT1_ZONES.md.

Neil's idea (2026-12-30): *"a bit like World of Warcraft — each county
you go into, liberate it, that's a totally different bit in the game;
each area swaps basically. Would that help the game build?"*

## Head-developer verdict

**Yes — adopt it. This is the missing top layer, and it helps the
build more than almost any other structural choice available to us.**

WoW's real secret was never size; it was that a zone is a *chapter
with a border*. You cross into somewhere new, the banner names it, the
music/palette/enemies/quests all change together, you finish its story,
and you move on carrying what you earned. Counties give Crusade that
for free, because Britain already did the world-building: every county
has its own architecture, landscape, accent, food, weather and pride.
Neil's place-authenticity rule ("Edinburgh must look like Edinburgh")
stops being a burden and becomes the zone system itself.

The structure, top to bottom:

```
BRITAIN (the campaign map — counties grey out / colour in)
└─ ACT / REGION (South Coast → Shires & Midlands → Wales, North &
│                Scotland → London)
│   └─ COUNTY ZONE (the WoW zone: one chapter, one identity,
│   │               one capstone liberation)
│   │   └─ DISTRICT / SUBAREA (the playable bit alive in memory:
│   │   │                      St Leonards, Hastings Old Town…)
│   │   │   ├─ INTERIORS (houses, shops, churches — INTERIORS.md)
│   │   │   └─ STRONGHOLD (instanced run + boss — DUNGEON_INSTANCES.md)
```

Only **one district is ever alive** on the phone. The county is data,
identity and progress; the district is geometry. Crossing a border
swaps the district — that swap is the whole trick, and §4 is how it
stays invisible.

### Why this helps the build (direct answer to Neil)

1. **Scope becomes countable.** "Build Britain" is infinite; "build
   East Sussex: 5 districts, 3 Strongholds, 1 capstone" is a schedule.
   Each county is a shippable chapter — finish one, the game is
   bigger; stop anywhere, the game is still whole.
2. **Memory/perf solved by design.** A county swap disposes the old
   district and loads the new one into the same ≤60-call/≤150k-tri
   budget. The phone never holds Britain; it holds one street at a
   time, dressed to county standard. This is how a browser game on an
   A07 gets a country.
3. **Place authenticity gets a checklist.** County identity brief
   (§3) is written once per county — materials, roofline, landscape,
   voice, landmarks — and every district/kit/palette in that county
   obeys it. Anti-clone by construction: Kent cannot accidentally
   reuse Sussex net shops, because the brief forbids it.
4. **Liberation/trust get a progress bar players feel.** District
   colour → county colour → Britain map colouring in on the Beacon
   Phone. WoW players chase zone completion; ours is visible from
   the map screen, and it *is* the story (colour returns per freed
   area only — Neil's locked rule, now with a county aggregate).
5. **Team parallelism.** Counties are independent data packs on one
   engine (WORLD_ARCHITECTURE.md: data-driven zones, no per-zone
   code). Different agents can author different counties against the
   same schema without file conflicts — the swarm model Neil ordered.
6. **Co-op and Strongholds bound cleanly.** A party shares a district
   or a Stronghold instance; nobody syncs a country. County borders
   are natural session/checkpoint seams.
7. **Post-launch growth is £0-shaped.** A new county is a new data
   pack cached by the PWA (§4.3), not a new engine or a store update.

What it does **not** do: make a seamless GTA-scale Britain. Borders
are real (masked, §4), districts are compressed-true (junction order
and compass true, lengths compressed ~3:1, object sizes 1:1 metres —
WORLD_SCALE.md). That trade was already approved in
OPEN_WORLD_ROUTE.md; county zones are how we cash it in.

## 1. Anatomy of a county zone

Every county ships the same skeleton, dressed differently — the kit
is the grammar, the county is the accent (PLACE_AUTHENTICITY.md).

| Element | Rule |
|---|---|
| Districts | 3–6 playable subareas, each a handcrafted real place (town, quarter, village cluster, landmark site) |
| Hub | 1 district is the county hub: rota board, shops, station/boat, helper stations, noticeboard quests |
| Strongholds | 1–3 instanced runs entered through real doors; the last is the county capstone |
| Capstone | County Beacon relighting and/or mayor confrontation; county flips to FREED on the Britain map |
| Helpers | 1–2 place-named rescues per county, mapped to canon roster where they belong |
| Artefact | ≥1 evidence layer toward the Prime Mandator (ARTEFACT_REVEAL_CHAIN.md) |
| Identity brief | §3 checklist, signed off before any district is built |
| Level band | Recommended level range shown on the map/phone (§6) |
| Completion | District liberation + trust + Strongholds + secrets → county % on Beacon Phone map |

**Curated, not complete.** Britain has ~48 ceremonial counties in
England alone; building all of them is the GTA-scale trap in a tweed
jacket. Campaign uses **12–16 county zones** on the story route (§7);
the rest exist as codex entries, radio/phone flavour, rumour
head-starts and post-game/expansion candidates. The Britain map shows
them grey with names — a promise, not a lie, because the map never
claims they're playable yet. (WoW launched with zones it filled in
for 20 years; same honesty, smaller island.)

## 2. Districts / subareas inside a county

Districts are what we already build: Zone 1 St Leonards is a district;
Hastings Old Town, West Hill, Bexhill, Pevensey are districts. Under
county zones they stop being "Zone 1…8" and become **East Sussex:
St Leonards / Hastings Old Town / West Hill & Castle / Hastings
Districts / Bexhill / Pevensey**, with Rye as the set-piece branch
district and Battle Abbey a micro-district (V24_ACT1_ZONES.md maps
1:1 — no rework, just a county wrapper and a map screen).

District rules (unchanged from current architecture):

- Compressed-true geography: junction order, street names, compass
  (sea south on the south coast), landmarks recognisable; lengths
  compressed, object sizes true-metre.
- Own liberation value 0..1 (GREY → CONTESTED → FREED), own trust
  0–100, own spawn/quest/helper tables, own sandbox-lite slots.
- Silence casters only where ≥6m clear telegraph space exists;
  narrow lanes/twittens are shambler/heckler space. Fairness shapes
  spawn tables in every county, no exceptions for theme.
- Screenshot gate: HUD hidden, can someone who knows the place name
  the district *and* its county? Both must pass.
- District completion feeds county %; no district is one-and-done —
  freed districts gain rota incidents, trade, repairs, secrets.

## 3. Place authenticity per county

One **county identity brief** (half a page, written before building)
locks: building materials + roofline, landscape/terrain, water/coast
character, landmark silhouettes, street furniture/signage, vegetation
+ weather bias, palette shift within the Graphics Bible grade, local
voice (lexicon, address terms, humour — LOCAL_VOICE_LANDMARKS.md),
food/shop dressing, enemy/mayor flavour, liberation dressing (what
colour returns *to*), and the county's Stronghold doors.

Worked contrasts (proof the kit bends without cloning):

| County | Identity in one line | Kit changes |
|---|---|---|
| East Sussex | Chalk, shingle, stucco seafronts, black net shops | Bay terraces, groynes, pier, twittens |
| Kent | Oast houses, orchards, white cliffs, cathedral city | Flint, hop gardens, port cranes, chalk |
| Hampshire / Dorset | New Forest ponies, harbours, thatch, Jurassic coast | Thatch, forest edge, marina masts |
| Warwickshire (Ken) | Canals, half-timber, market towns | Narrowboats, locks, timber frames |
| Yorkshire | Stone terraces, mills, moors, dry-stone walls | Mill chimneys, slate, steep streets |
| Gwynedd / Snowdonia | Slate, chapels, mountains, bilingual signs | Slate roofs, chapel, Welsh-first signage |
| Midlothian (Edinburgh) | Sandstone tenements, closes, Castle rock, haar | Tenement kit, closes, fog bias |
| Greater London | Boroughs, Tube logic, ministries, river | Brick mansion blocks, precincts, Thames |

Voice rule carries over: dialect in word choice/rhythm, never
phonetic spelling soup; locals are heroes, accent is never the joke;
officials stay placeless in every county (`region: null`) — the
Mandate sounds the same everywhere, Britain doesn't. That contrast is
the satire engine and it scales county by county for free.

## 4. Loading swaps — how borders disappear

### 4.1 The swap

One district alive; swap = dispose old district geometry/textures,
instantiate new district from its data table into shared kits/atlases.
Targets (Medium/A07): swap completes inside a **0.6–1.2s masked
transition**, no loading screen with a progress bar, no pop-in after
arrival. Masks, in-fiction first:

- **District border (same county):** drive/walk through a gate,
  promenade pinch, railway arch, hill crest, fog bank — WoW's
  "Entering…" banner + county/district name card as the fade peaks.
  Adjacent district pre-instantiated in silhouette form while the
  player is in the border third of the current district (§8).
- **County border:** a journey beat — train ride (Jess's railways),
  coach/boat, coast road drive — 3–6s of window view, phone map
  animating the route, rota messages arriving. The longer mask hides
  the bigger swap (new palette, kit variants, voice pack) and sells
  the WoW feeling: *you have travelled somewhere*.
- **Stronghold/interior door:** existing 0.4s door fade
  (INTERIORS.md); instance replaces the frame budget, never adds.

Hard rules: never swap mid-combat or during a silence telegraph;
autosave at every border; arrival point is a safe threshold (station
platform, harbour steps, Beacon) with 1s grace; if a swap ever fails,
fall back to the previous district intact — a border must never eat
a save.

### 4.2 Why not seamless streaming?

Chunk streaming *within* a district (48–64m chunks, 3×3 ring) stays
for driving (OPEN_WORLD_ROUTE.md). Streaming *between* counties is
rejected: it spends the whole phone budget on roads between places
instead of the places, forces filler countryside, and breaks the
chapter structure. WoW itself swaps continents/instances behind
loading screens; we swap counties behind a train window. Same trick,
better view.

### 4.3 County packs (£0 distribution)

Today: one self-contained HTML file, district data in code. Growth
path, staged so nothing breaks:

1. **Now:** county/district tables in the single file; shared atlas +
   kits; county identity = palette/kit-variant/voice data.
2. **When file size bites:** county packs (district JSON + WebP atlas
   cells + voice/text) as static files on GitHub Pages, fetched on
   first travel, cached by the service worker for offline play.
   £0, no server, no account. First visit to a county may need
   signal; the Beacon Phone says so in-fiction ("downloading the
   rota map for Kent") and the game warns before travel, never
   mid-journey.
3. **Never:** paid hosting, account-gated content, or a pack that
   changes fairness/content by device tier (CROSS_DEVICE_SCALING.md:
   fidelity scales, content never does).

## 5. Liberation & trust per county

Two nested progress systems, both already designed, now aggregated:

- **District liberation** 0..1 (grey→colour, lamps, windows, signal)
  — the moment-to-moment reward, unchanged.
- **County liberation** = weighted mean of districts (hub + capstone
  weighted double). Thresholds: 33% CONTESTED (Mandate Attention
  rises, roadblocks appear), 66% TURNING (rota incidents, trade
  routes open), 100% FREED only via capstone Beacon/mayor — a county
  is finished by its story beat, not by mopping up percentages.
- **Trust** stays per-district (0–100, Hostile→Lampkeeper,
  RESISTANCE_PROGRESSION.md) with a **county reputation** derived
  from it: entering a new district in a county where you're known
  grants a capped rumour head-start; entering a *new county* resets
  you to outsider-wary regardless of fame — each county must be
  earned, which is Neil's resistance progression at national scale.
  Helpers vouch across borders (Dot's name opens doors in Kent;
  nobody in Yorkshire has heard of either of you).
- **Britain map** on the Beacon Phone: counties grey → amber-edged
  contested → full colour freed, in the order *the player* freed
  them. This map is the campaign progress bar and the Act IV payoff
  (colour floods back in liberation order — STORYLINE_BREAKDOWN.md).

Losing ground: only scripted, warned setbacks (a county can be
re-contested by story events, never by a timer or grind decay).
Freed stays freed; the player's work is respected.

## 6. Travel & level scaling

**Travel.**
- Within county: walk/drive between districts through masked borders;
  freed districts unlock Beacon/station fast travel between their
  thresholds (free, no currency — travel is never the grind).
- Between counties: station/boat/coach from a freed hub once the
  route is opened by story (Jess reopening railways is a system, not
  a cutscene). First journey is played (window beat, §4.1); repeats
  are a map tap + short fade.
- London is geographically close to Sussex and story-locked far:
  the Mandate fog cordon + filed-shut bridges/Thames crossings are
  visible from Kent/Sussex hills early — the destination on the
  horizon you cannot yet reach. Diegetic, honest, WoW-like (the
  capital you grow toward).

**Level scaling (WoW lesson, fairness-locked).**
- Each county shows a recommended level band (e.g. East Sussex 1–10,
  Kent 8–16 — bands overlap so order within an act is flexible).
- Enemies scale to player level **clamped inside the county band**:
  returning to Sussex at level 30 meets level-10-capped enemies —
  home feels safe and yours; pushing into a high county early is
  dangerous but never stat-walled impossible.
- Scaling touches HP/damage/loot tier only. **Never** silence rules
  (0 HP, main weapon/ability always work, skills 2–3 only, dodgeable
  ring, potion cleanse), telegraph timing, quest content, or helper
  availability. Every class solo-clears every county; co-op scales
  HP/adds, never fairness (DUNGEON_INSTANCES.md).
- No XP grind gates: main-path quests + Strongholds always level you
  enough for the next county. Side content is for love, loot and
  secrets — WoW's grind is the part we reject.

## 7. Act route: Sussex → London

Story order is a crusade that loops outward and converges — London
last because the rota must exist before it can march. Counties below
are the curated campaign set; helper/artefact placement follows
approved storyline recommendations, canon files win any conflict.

| Act | County zones (in unlock order) | Story job |
|---|---|---|
| Prologue + I — South Coast | **East Sussex** (St Leonards, Hastings, Bexhill, Pevensey, Rye) → **Kent** edge (Dungeness expedition; Canterbury bridge) | Volunteer, Dot/Sal/Priya/Ken, Mayor of Hastings, landing-agreement reveal: "He sold it." |
| II — Shires & Midlands | **Hampshire/Dorset** coast road *or* straight inland per route ruling → **Warwickshire** (Ken's home ground, canals) → **West Midlands** (chosen-Mandate mayor, Cancellers, Tomos/Finn) | The argument of the game: a fed, grey, orderly county won on consent, not just liberated |
| III — Wales, North & Scotland | **Gwynedd** (slate, chapels, valley that chose the Mandate) → **Yorkshire** (Priya's ground, mills/moors) → **Cumbria** (Ruth, fog-whisper) → **Midlothian/Edinburgh** (oldest Beacon, Ken taught him) | Scale, wonder, national mobilisation; Jess's railways stitch counties together |
| IV — London | **Greater London** as a county zone of borough districts (compliance districts → ministry Strongholds → Beneath the Great Beacon) | Every freed county sends its people; Prime Mandator filed away alive, order VOID; then home, kettle, two cups |

Notes: Act III is the scope risk (three nations) — county structure
contains it: each nation is 1–2 county zones, buildable and shippable
independently, and the act can release county by county without
breaking the campaign. Belfast/Northern Ireland remains a codex/
post-game question for Neil, not silently built. Optional counties
(Cornwall, Norfolk, Northumberland…) are post-game/expansion packs
under §4.3 — the map already has their names in grey.

**Strongholds per county** (1–3, capstone last): East Sussex —
Bandstand Vaults (tutorial), Town Hall/Mayor's Filing, Pier Head,
Castle Keep, Pevensey Landing (catalogue in DUNGEON_INSTANCES.md
already maps onto this); Kent — Canterbury filing office (chosen-
mayor foreshadow); Warwickshire — canal harvest depot; West Midlands
— Canceller Foundry; Gwynedd — slate quarry Beacon vault; Yorkshire
— mill stronghold; Edinburgh — oldest Beacon vault; London —
ministry/Caseworker, Beneath the Great Beacon finale. Each boss
holds one artefact layer; each clear visibly changes its district.

## 8. Phone streaming budgets

Per-frame budgets unchanged (Medium ≤60 calls/≤150k tris; tiers in
CROSS_DEVICE_SCALING.md). County structure adds *swap* budgets:

| Budget | Target (Medium/A07) |
|---|---|
| Live districts | 1 full + 1 neighbour silhouette/preload |
| District swap (masked) | ≤1.2s total, ≤2ms/frame incremental instantiation |
| County swap (journey mask) | ≤6s window beat, pack fetch excluded & warned |
| County pack size (stage 2) | ≤8MB compressed per county, cached offline |
| Memory | Dispose-on-swap verified: no growth over 10 border crossings |
| Save | County/district state deltas in IndexedDB, ~100–300KB total |
| Thermal | 15-min session incl. 3 swaps + 1 Stronghold holds tier FPS |

Techniques: shared kits/atlases with per-county palette cells,
instanced terrace/tenement variants, geometry disposal on swap,
silhouette neighbour (landmark shapes only, fog-culled), async
instantiation sliced per frame, dynamic resolution during masks.
Kill criteria: if district swap cannot hold the mask on the A07
thermal test, borders become explicit station/door transitions
(still county structure, less seamless theatre) — the chapter system
survives even if the magic trick simplifies.

## 9. Scope & sequence

| Step | Sessions (build+test) | Gate |
|---|---:|---|
| County wrapper: data schema, Britain map on Beacon Phone, district swap manager | 2–3 | Swap Zone 1 ↔ Hastings Old Town behind promenade mask, A07 verdict |
| East Sussex completed as first county (districts per V24_ACT1_ZONES) | Per existing zone plan | County % + capstone flow end-to-end |
| Journey travel + county pack stage-1 (in-file) | 1–2 | Sussex→Kent beat playable |
| Each further county | 6–12 (3–6 districts, 1–3 Strongholds) | Identity brief → districts → capstone, Neil phone gate per district |
| County packs stage-2 (fetch/cache) | 2–3, only when file size forces it | Offline replay of a fetched county |

Content authoring (recognisable places) remains the long pole, not
code — county structure doesn't reduce that work, it *organises* it
so every session lands somewhere shippable.

## 10. Recommendation & decisions for Neil

**Recommendation: adopt county zones as the campaign structure.**
Districts stay the playable unit, Strongholds stay the runs, counties
become the chapters, Britain map becomes the progress bar. It answers
Neil's question directly: yes, area swaps help the build — they are
what let a £0 phone-browser game contain a country, county by
earned county, without copy-paste streets or grey filler.

Decisions for Neil:
1. County list: curated 12–16 on route (recommended) vs fewer/bigger
   regions vs attempt all counties eventually?
2. Act II route: coast road west (Hampshire/Dorset) then inland, or
   Sussex→Kent→Midlands direct? (Chosen-Mandate mayor: Canterbury vs
   Midlands — open canon ruling, county structure works either way.)
3. Fast travel: freed-Beacon/station only (recommended) vs anywhere
   on map once visited?
4. County completion % shown (WoW-style) vs liberation colour only?
5. First proof: county wrapper + Zone 1↔Old Town swap (recommended)
   as part of v26 framework, before Hastings districts multiply?

Locked regardless: £0, canon, silence fairness, per-area colour,
place authenticity, one district alive, Neil approves each district
on his phone before the next.
