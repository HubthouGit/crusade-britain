# Crusade Britain — v24 Act I Zones Plan

For Neil (boss, final word). £0, nothing hosted, no game files edited by
this document. Canon locked: story files in this folder are canon where
they differ. Companions: `STORYLINE_BREAKDOWN.md` (approved
recommendations), `PLACE_AUTHENTICITY.md`, `LOCAL_VOICE_LANDMARKS.md`,
`WORLD_ARCHITECTURE.md`, `FINISHED_GAME_GAPS.md`, `ACT1_QUESTS.md`.

**Plain answer:** after Zone 1 St Leonards, Act I is seven buildable
zones in one route — Hastings Old Town (Dot, canon) → West Hill/Castle
(Beacon) → Hastings districts (Sal, Mayor, Priya) → Bexhill (Old Ken) →
Pevensey (War-Captain, the reveal, Act I climax), with Rye as the late
Act I set-piece branch (unlocked once Hastings is freed, best played
before Pevensey) and Dungeness as a small optional expedition off Rye
(Jess). Every zone is a data table on the v19–v23 systems — quest
plumbing, liberation grey→colour, sandbox-lite, classes/silence
fairness, day/night, instanced kit/perf budgets. No new engine per zone.
**Build first: Hastings Old Town & the Stade** (reasons in §6).

Effort unit: 1 session ≈ one focused agent build+test cycle. Estimates
are order-of-magnitude, not promises. Neil approves each zone on phone
before the next starts (sequential, per his working method).

---

## 1. Route map — geography true, story order deliberate

Real coast, west to east (sea south throughout):

```
Pevensey ── Bexhill ── ST LEONARDS (Zone 1) ── Hastings Old Town ── Rye ── Dungeness
(castle,     (Ken)       (Broken House)          (Dot)  │             (set-piece) (Jess, opt.)
 marsh)                                                  West Hill/Castle (Beacon, Mayor)
                                                         Hastings districts (Sal/Priya)
                              Battle Abbey harvest depot — inland micro-zone, stretch only (§5)
```

Story order is **east first, then west**: Dot and the Beacon are in
Hastings, so the player frees home ground before the coast road west
opens. That means crossing freed, coloured St Leonards/Hastings to reach
grey Bexhill/Pevensey — the liberation contrast does the storytelling,
no cutscene needed. Rye/Dungeness sit east as the optional hard branch;
Pevensey stays the Act I ending beat ("He didn't lose Britain, love.
He *sold* it.") so Rye must not be sequenced after it as a bigger
finale. Unlock Rye after the Mayor falls; signpost it as dangerous;
let the player choose Rye-then-Pevensey or Pevensey straight.

Rescue order (approved recommendation): **Dot → Sal → Priya → Old Ken**
→ Jess optional at Dungeness. Building and potions arrive early; Ken's
1066 line lands before Pevensey, where it pays off.

Prologue boundary (approved): prologue ends at West Hill Beacon,
"One street restored." Hastings districts/Mayor onward is Act I proper.
Zones 2–3 below therefore finish the prologue *and* open Act I — they
are the highest-value builds in the game after Zone 1.

---

## 2. The zones

Each zone: identity (screenshot test), landmarks, local voice,
liberation dressing (grey state → what colour returns *to*), quests,
helpers, bosses/elites, systems reused. Silence casters only in wide
spaces (≥6m, telegraph readable) in every zone — narrow lanes,
twittens and cobbled alleys are heckler/shambler space, never silence
space. That fairness rule shapes spawn tables, not the other way round.

### Zone 2 — Hastings Old Town & the Stade ★ BUILD FIRST

- **Identity:** fishing quarter, not seafront stucco. Tall black tarred
  net shops in rows, fishing boats hauled up on the shingle of the
  Stade, narrow twittens between weatherboarded cottages, East Hill
  cliff railway silhouette above, Hastings Pier visible back west as
  the "home" marker. Compressed junction-true loop: seafront/All
  Saints Street character → net shops → Stade → twitten climb toward
  West Hill gate. Sea south, beach reachable, groynes rhythm continues
  from Zone 1 but the *buildings* change completely — that is the test.
- **Landmarks:** net shops (hero silhouette), cliff railway on East
  Hill, boats on shingle, church tower over the rooftops.
- **Voice:** Sussex coast, fisher-dry. *Love*, *the Stade*, *net shop*,
  *twitten* (once, glossed by context), *down the front*. Dot is the
  register anchor: "Bell's been silent since the fog, love. Ring it
  and the whole front remembers it's a town."
- **Grey → freed:** grey = boats holed and grey-tarred, net shops
  boarded, gulls silent, Mandate notices on the Stade. Freed = boat
  hulls repainted in working colours, nets hung to dry, fish-market
  stalls (generic signs), Dot's station lit, gulls + harbour ropes as
  the liberation sound. Next gate (West Hill) stays grey above.
- **Quests:** Q1 *An Oar in the Old Town* (canon: Dot rescued here,
  holding a doorway with a boat oar — **not** the Pier; Pier stays a
  silhouette/landmark, resolving the canon-vs-build conflict in
  canon's favour). Dot's Bell side quest re-homes here naturally
  (bell at the Stade/harbour edge, Compliant queuing for a ferry that
  never comes — serious beat, plain register). Unlocks: Dot settles
  (Zone 1 home slot), fishing/cooking station, boat travel flag for
  later zones.
- **Boss/elite:** no boss. First Screecher/heckler elite on the open
  Stade teaches target priority in wide space. Shamblers in twittens.
- **Reuses:** Zone 1 seafront kit (prom, groynes, lamps) + new net-shop/
  boat/weatherboard variants; quest step types talk/fetch/clear/return;
  helper home-slot system; liberation 0..1.

### Zone 3 — West Hill & Castle (first Beacon)

- **Identity:** vertical zone — the climb is the level. Steep lanes and
  steps from Old Town, castle ruins on the hilltop, sea below south,
  whole of Hastings/St Leonards visible as a grey diorama the player
  is about to change. Elevation sells it: first zone where the camera
  looks *down* on freed colour next to grey.
- **Landmarks:** castle ruins silhouette, Beacon platform, cliff-edge
  views, smugglers'-cave character at the hill foot (generic).
- **Voice:** quieter; wind and distance. Mags Rye remembered line at
  the Beacon (serious, plain, dialect off). Officials placeless.
- **Grey → freed:** grey = fog banked on the hill, dead Beacon, castle
  draped in Mandate banners. Freed = Beacon relit, fog burns off the
  seafront below, colour floods Zone 2/1 sightlines, shamblers in open
  street flinch and scatter (scripted once). "One street restored."
  Liberation sound: wind dropping, then the pier bell far below.
- **Quests:** Q2 *The West Hill Beacon* — clear the Compliant queue at
  shuttered shops on the climb (non-combat brazier option, echoing
  The Queue), defeat the platform officials, relight with the fragment.
- **Boss/elite:** Binder official elite on the wide Beacon platform —
  first *designed* silence-caster arena (wide, telegraph readable,
  potion cleanse taught by Priya's absence being felt — foreshadow).
- **Canon knot, solved by sub-areas:** the Mayor rules from the castle
  (Q3/Q4) yet the Beacon is relit in Q2. Keep both: Beacon platform
  frees; the castle inner ward remains a **grey contested enclave**
  inside a freed zone (per-sub-area liberation, §4), gate locked until
  the districts draw the Mayor out. Grey pocket inside colour is a
  feature — it teaches liberation is per-area, never global.
- **Reuses:** liberation transition at largest scale yet; gate unlock
  conditions; scripted scatter event; day/night (Beacon reads at dusk).

### Zone 4 — Hastings Districts & the Mayor

- **Identity:** the town proper — shopping streets, requisitioned
  seafront hotels as compliance camps, town hall character, station,
  statue square. Three district sub-areas, freed in any order (goals,
  never rails): checkpoint street, forms depot, camp/prisoners. Each
  sub-area its own liberation value; the zone frees when all three do.
- **Landmarks:** statue of the Mayor (unveiled weekly, toppleable —
  destructible system, satire beat), hotel-camp facades, station
  canopy, town hall steps for speeches.
- **Voice:** townsfolk Sussex-dry under official placelessness; Mayor
  performs ("One town. One vision. One approved future.") and the
  player interrupts — taunts tiered, speech interruptible by design.
- **Grey → freed:** grey = shuttered shops, camp fences, statue
  spotlit in fog, queues. Freed per district = shopfronts lit (generic
  signs), fences down, market stalls back, statue toppled or
  re-purposed by townsfolk (player's choice recorded in save),
  banners local not Mandate. Liberation sound: market noise returning.
- **Quests:** Q3 *A Town That Files Itself* (free three districts your
  way: sabotage / burn forms depot / rescue prisoners; Sal Whitby
  rescued from a camp — advanced building unlock). Q4 *The Mayor of
  Hastings* in the castle courtyard (Zone 3 enclave, now open):
  statue artillery (dodge the falling Mayors), bell-summoned shambler
  waves that turn toward London when fog thickens — who really
  commands them, shown not told. Reclaim the Beacon Flame, relight
  castle Beacon. "One town restored." Priya York arrives with
  refugees after — potions/remedies unlock, Compliant-can-return seed.
- **Boss:** Mayor of Hastings, first mayor-boss. Phases: speech/
  statue artillery → bell summons → desperate officials (silence only
  in the wide courtyard). Dying line kept, serious, no taunt over it:
  "I kept them safe. I kept them *quiet*."
- **Reuses:** sub-area liberation; destructibles (statue, depot);
  barricade slots in freed districts; helper stations (Sal's bench,
  Priya's medic corner); boss telegraph set from v19–v23 fairness.

### Zone 5 — Bexhill-on-Sea (Old Ken)

- **Identity:** genteel Edwardian resort, deliberately *different*
  seaside: wide promenade, colonnade character, the De La Warr
  Pavilion modernist curve as hero silhouette (shape only, generic
  signage), Egerton Park green, big lawns, low skyline. After
  Hastings' density, Bexhill is space and quiet — wrongness is
  tidiness: requisitioned library-depot, orderly grey.
- **Landmarks:** pavilion curve, colonnade, park bandstand, beach
  huts row, coast road west toward Pevensey.
- **Voice:** Sussex coast but politer, retired-resort dry. Ken keeps
  his inland Shires voice (place-named survivors keep home voice):
  plainer, *mate*, maps and history. "Invaders landed there in 1066,
  and Britain was never the same. They've a sense of occasion, I'll
  give them that."
- **Grey → freed:** grey = pavilion dark, lawns fenced for forms
  storage, library-depot stamped and shuttered. Freed = pavilion
  windows warm, park reopened, library books back on public shelves
  (Ken's station), beach huts repainted. Liberation sound: prom
  lamps + a distant bandstand tune, slightly out of practice.
- **Quests:** Q5 *West Along the Shingle* (coast-road travel zone
  attached: invader raiding parties, harpooner ambush at a wrecked
  landing craft — first invader faction contact), rescue Old Ken from
  the library-depot (lore/maps unlock, codex opens), optional
  traversal beat across a collapsed cliff path (grapple/glide flag —
  only if the mechanic exists; otherwise barricade/ramp sandbox-lite
  solution, no new traversal system for one quest).
- **Boss/elite:** no mayor (Bexhill's authority is absent/filed — a
  quiet beat). Harpooner elite on the open shingle: ranged telegraph,
  wide space, teaches invader honour-code voice (contemptuous of
  officials, not of the hero).
- **Reuses:** seafront kit re-accented (colonnade/lawns/pavilion
  silhouette are the identity layer); codex/journal data hooks;
  faction-vs-faction lure (officials vs invaders) first taught small.

### Zone 6 — Pevensey Bay & Castle (Act I climax)

- **Identity:** flat marsh, enormous sky, castle walls on shingle —
  the anti-Hastings. No streets to speak of: causeway, marsh pools,
  shingle bay, Roman/Norman wall mass. 1066 landing beach as an
  Armada beachhead fort inside the walls: siege engines, shieldmen at
  chokepoints, supply boats on the shingle. Emptiness is the identity;
  do not fill it with town kit.
- **Landmarks:** castle gatehouse/walls (hero silhouette), marsh
  windmill character distant, supply-boat line, big-sky horizon.
- **Voice:** marsh plainness, longer silences. Fisher: "They landed
  here in 1066, love. Took the country in a day. This lot took it
  with paperwork. Slower. Worse." War-Captain honourable-contemptuous,
  never procedural. Dot's reveal line is serious-plain.
- **Grey → freed:** grey = fog over marsh, fort banners, boats chained.
  Freed = wind drops (liberation sound: wind dropping, then marsh
  birds), fort dismantled into barricade/repair stock for the coast,
  boats unchained, castle floodlit warm. Colour here is sky and
  marsh-green, not shopfronts — liberation dressing stays local.
- **Quests:** Q6 *1066 Again* — approaches all valid: frontal assault,
  burn supply boats at night (day/night system earns its keep),
  lure an official convoy into the fort and let factions fight,
  sandbox-lite breach (barricades/destructibles, no terraforming).
  Strongbox reveal: landing agreement signed in London, Prime
  Mandator's signature. Act I ends; coast road gates east (Rye) and
  west (Seven Sisters/Act II) open as promises.
- **Boss:** War-Captain of the beachhead — honourable duel grammar:
  shieldmen phases, telegraphed charges on open ground, no silence
  (invaders don't file forms; faction voice = mechanic). Best metal
  gear tier unlock per canon outline.
- **Reuses:** faction targeting/lure, night approach, destructible
  boats, boss arena on open ground, artefact-earned-never-granted
  (the agreement is looted from the strongbox, not auto-granted).

### Zone 7 — Rye (late Act I set-piece branch)

- **Identity:** cobbled hilltop town above Romney Marsh — church tower
  hero silhouette, timber-framed lanes (Mermaid Street character),
  harbour below, marsh flatness to the horizon. Set-piece twist per
  approved storyline: **flooded lower streets** — rooftop/boat
  movement in the flooded quarter, dry cobbled hill above. Two
  vertical layers, one zone. Mags Rye's home ground: her remembered
  line here is the emotional centre, plain register.
- **Landmarks:** church tower, timber-framed lane, harbour/quay,
  marsh windmill, floodline marks on walls (storytelling prop).
- **Voice:** marsh/coast plainness squared; *looker* (marsh shepherd,
  one heritage NPC), *the Marsh*. Rye's mayor performs; townsfolk
  answer dry. Liberation sound: church bell over water.
- **Grey → freed:** grey = floodwater black and still, boats sunk at
  moorings, hilltop shuttered. Freed = water clears and drops a
  stage (authored level swap, not simulation), boats refloated,
  harbour market back, church bell rung by townsfolk. Next area
  (Dungeness) stays grey across the shingle.
- **Quests:** hard optional mayor chain: reach the hilltop through
  flooded streets (Dot's boat flag pays off — helper unlocks as
  traversal), free the harbour sub-area, confront the Mayor of Rye.
  Reward: harbour/boat fast-travel node, marsh codex, Mags beat.
  Signposted hard; solo-clearable by every class (fight/build/sneak/
  lure/non-combat routes all authored, per canon rule).
- **Boss:** Mayor of Rye — hard optional boss. Flood arena phases:
  bell summons across water, statue/figurehead artillery variant,
  officials only on the wide quay (silence fairness holds on water:
  boat deck counts as wide only if telegraph ring fits — validate).
- **Reuses:** sub-area liberation (harbour/hill), boat flag, water
  plane + authored flood levels, boss kit re-accented. **Risk:**
  rooftop/boat movement is the one genuinely new traversal cost in
  Act I — scope it as authored paths/ramps/boat nodes, not free
  climbing or swimming, or it eats the act.

### Zone 8 — Dungeness (optional expedition, small)

- **Identity:** shingle desert — old and new lighthouse silhouettes,
  power-station mass on the horizon (shape only), beached boats,
  tarred huts, miniature-railway character, the Ness. Strangest
  landscape in Act I; smallest zone. Emptiness + silhouettes, cheap
  to build, screenshot-test gold.
- **Voice:** keeper plainness. "Foghorn's for the ships. Fog's for
  them. You'll learn the difference." Jess Carlisle: railway
  practicality, border-country directness carried south.
- **Grey → freed:** grey = foghorn silent, signal box switched off by
  the Mandate, lighthouse dark. Freed = lighthouse relit (mini-Beacon
  beat), foghorn once, then earned silence. Liberation sound is the
  foghorn — the only zone where liberation is *loud*.
- **Quests:** signal-box defence/repair chain; Jess rescued/recruited
  (rail traversal/supply teased for Acts II–III, south-coast line
  only for now — do not promise the London line in Act I).
- **Boss/elite:** no boss; official signal-keeper elite in the wide
  shingle yard. Defence waves vs shamblers in fog.
- **Reuses:** defence objective type, repair slots, helper station
  (Jess's signal box), day/night + fog grade at maximum.

### Stretch micro-zone — Battle Abbey harvest depot (only if sessions allow)

Inland flint-and-stone abbey character, crated Flames shipped inland,
harvest mystery beat from the breakdown. One courtyard, one convoy
ambush, codex payoff. Build only after Zones 2–6 ship; it is a
side-expedition, never a gate on Act I completion. Seven Sisters/
Downs connective zone likewise deferred to Act II opening.

---

## 3. What each zone unlocks (progression spine)

| Zone | Helper | System unlock | Story beat |
|---|---|---|---|
| 2 Old Town | Dot Dover | Fishing/cooking, boat flag | Mags' flame recognised |
| 3 West Hill | — | Beacon relighting, fog pushback | "One street restored" |
| 4 Districts | Sal Whitby, then Priya York | Advanced building, potions | "One town restored", Compliant can return |
| 5 Bexhill | Old Ken Kenilworth | Maps/codex, faction lure | 1066 warning |
| 6 Pevensey | — | Metal gear tier, coast gates | The agreement: "He *sold* it" |
| 7 Rye (opt.) | — | Harbour fast-travel | Mags' home, mayor hard mode |
| 8 Dungeness (opt.) | Jess Carlisle | Rail supply (teased) | Signal kept |

Every main quest solo-clearable by Breakwater/Boffin/Scrapper/Street
Medic; no quest may require skills 2–3 (silence fairness invariant).

---

## 4. Data-driven zone table (extends v19–v23, no per-zone code)

Zones are tables; systems are code written once (`WORLD_ARCHITECTURE.md`
§2.1). v24 work is generalising the Zone 1 build into this schema so
Zone 2 is a table, not a fork. Sketch (field names illustrative —
match existing v19–v23 code where it already has names):

```js
ZONE = {
  id: "hastings-old-town", act: 1, order: 2,
  identity: {                       // PLACE_AUTHENTICITY gate, in data
    brief: "net shops, Stade, twittens, cliff railway; sea south",
    heroLandmark: "net-shops", supporting: ["cliff-railway","stade-boats"],
    materials: "tarred-timber/weatherboard/flint", palette: "sussex-coast",
    terrain: "shingle-beach+hill-lanes", compass: { sea: "S" },
    streets: [ /* name, polyline, width, surface — OSM facts, credited */ ],
    signage: { bilingual: false, genericShops: true }
  },
  voice: {                          // LOCAL_VOICE_LANDMARKS §2, verbatim shape
    region: "sussex-coast", addressTerms: ["love","mate"],
    lexicon: ["Stade","net shop","twitten","down the front"],
    liberationSound: "harbour-ropes-and-gulls"
  },
  chunks: [ /* 20–30m street chunks: instanced kit, merged statics */ ],
  buildings: [ { kit:"net-shop", pos, rot, tint, state:"boarded|lit|repaired" } ],
  props:     [ { type:"boat|stall|crate|statue", pos, destructible:true, loot } ],
  subAreas: [ { id:"stade", liberation:0, objective:"clear|light|rescue|boss",
                greyDressing:[...], freedDressing:[...], onFreed:[events] } ],
  spawns:   [ { enemy:"shambler|heckler|official|invader", pos, trigger,
                telegraphSpace: 6.0 } ],   // silence casters: validated ≥6m
  npcs:     [ { helperId:"dot-dover", homeSlot, dialogue:[ids], questHooks:[ids] } ],
  quests:   [ { id:"q1-oar", giver, steps:[{type:"talk|fetch|clear|escort|light|return",
                targetId, zone}], rewards, unlocks } ],
  boss:     { id:"mayor-hastings", arena, phases:[telegraphIds], seriousBeats:[...] },
  gates:    [ { to:"west-hill", unlock:"quest:q1-oar", label:"West Hill" } ],
  sandbox:  { barricadeSlots:[...], repairSlots:[...], stations:["fishing"] },
  perf:     { drawCallBudget:60, triBudget:150000, atlas:"sussex-coast-1024" }
}
```

Rules the schema enforces (all inherited, none new):

- **Liberation per sub-area**, one 0..1 value each, persisted; freed
  dressing swaps variants, never a second copy of the street. Next
  zone/sub-area stays grey. Castle enclave (Zone 3/4) is just a
  sub-area whose objective unlocks later.
- **Save** gains only `zones:{zoneId:{subAreas:{id:liberation},
  propsDestroyed[], barricades[], choices:{statue:"toppled"}}}` inside
  the existing versioned/validated schema; migration tested, new
  character still means new.
- **Voice in NPC/zone tables**, officials `region:null`, serious beats
  tagged plain, taunts carry telegraph ids. Quest data references ids
  only — Dot sounds like Dot wherever she settles.
- **Fairness validated in data**: spawn tables carry `telegraphSpace`;
  a silence caster in a twitten fails the build check, not Neil's
  phone session.
- **Perf budgets per zone** (≤60 draw calls, ≤150k tris, one atlas
  ≤1024², instanced kit, chunk culling, dynamic resolution). Identity
  comes from kit variants + palette + silhouettes, not poly count.
- **Licence log per zone**: OSM credit, CC0 textures, no Google
  imagery, no real logos; landmark shapes are facts, signage generic.

---

## 5. Build order & sessions (sequential, Neil approves each)

| Step | Build | Sessions | Gate to pass |
|---|---|---|---|
| v24a | Zone-table generalisation: extract Zone 1 into schema, gate transitions, sub-area liberation, save migration | 1–2 | Zone 1 plays identically from table; save/load/new-character tests green |
| v24b | **Zone 2 Old Town & Stade** + Q1 Dot + Dot's Bell re-home | 1–2 | Screenshot test (net shops ≠ St Leonards), Dot recruited, phone verdict |
| v25 | Zone 3 West Hill/Castle + Q2 Beacon + castle enclave locked | 1–2 | Colour-flood moment lands; Binder arena fairness; prologue complete |
| v26 | Zone 4 Districts (3 sub-areas) + Q3 Sal + Q4 Mayor boss + Priya | 2–3 | Mayor boss solo-clearable all classes; statue choice saved |
| v27 | Zone 5 Bexhill + coast road + Ken + harpooner | 1–2 | Pavilion screenshot test; codex opens; lure taught |
| v28 | Zone 6 Pevensey + War-Captain + reveal | 1–2 | Night-approach route works; Act I ending beat lands |
| v29 | Zone 7 Rye set-piece (flood/rooftop-boat authored paths) | 2 | Traversal scope held; hard boss fair on water/quay |
| v30 | Zone 8 Dungeness + Jess (small) | 1 | Foghorn beat; rail tease only |
| stretch | Battle Abbey micro-zone | 1 | Only if Zones 2–6 shipped and approved |

Total Act I completion: **~11–16 sessions** including the schema
generalisation — inside the 6–10 content estimate in
`FINISHED_GAME_GAPS.md` once Rye/Dungeness optionals are counted
separately (core Zones 2–6 ≈ 7–11). Each zone ships with: identity
brief checked against `PLACE_AUTHENTICITY.md` §4, voice sample page
Neil can read, grey/freed screenshot pair, headless QA (zero errors,
silence invariant, budgets), and Neil's phone verdict before the next
zone starts. Idle agents help the busy layer; one owner per layer
(layout tables / graphics kit / lore data / QA) per architecture doc.

**Scope guards:** no terraforming, no free climbing/swimming, no
seamless Britain, no new traversal system for a single quest, no
co-op build (design-ready only), Rye/Dungeness/Battle never gate
Act I completion. If sessions squeeze, cut in this order: Battle →
Dungeness → Rye flood layer (keep dry Rye) — never Dot, Beacon,
Mayor, Ken or Pevensey; those five *are* Act I.

---

## 6. Recommended first zone: Hastings Old Town & the Stade

Build Zone 2 first, immediately after the v24a schema pass, because:

1. **Canon demands it** — Dot is rescued in the Old Town; every later
   beat (Beacon, Mayor, Pevensey line) hangs off her.
2. **It proves the architecture** — adjacent to Zone 1, reuses the
   seafront kit underneath, but the identity layer (net shops, Stade
   boats, twittens) is unmistakably a different place. If Zone 2 is
   cheap, Zones 3–8 are routine; if it isn't, we learn that at the
   smallest possible cost. This is Neil's screenshot test applied to
   the whole data-driven bet.
3. **It completes the first helper loop properly** — Dot recruited,
   stationed, fishing/cooking unlocked, Dot's Bell in its canon home.
4. **It sets up the money shot** — Old Town freed below, grey West
   Hill above, Beacon waiting. The next gate being visibly grey is
   the game's whole thesis in one frame.

**Bottom line:** Act I is five core zones (Old Town → West Hill →
Districts/Mayor → Bexhill → Pevensey) plus two optional branches
(Rye set-piece, Dungeness), all data tables on existing systems,
each place recognisably itself in stone and speech, grey until freed
and colour only where earned. £0 throughout, canon untouched, Neil
approves each zone on his phone before the next begins.
