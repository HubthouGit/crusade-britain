# Crusade Britain — Interiors: houses, shops, churches, safehouses

For Neil (boss, final word) and the build team. £0, canon locked, proposal
only — no game files edited by this document. 2026-12-30.

Neil's directive: the British resistance people need houses, and there must
be shops, malls and other places you can go in and out of — churches, that
sort of thing.

Serves: `WORLD_ARCHITECTURE.md` (data-driven zones, chunk culling, budgets),
`PLACE_AUTHENTICITY.md` (every place recognisably itself),
`WORLD_SCALE.md` (1 unit = 1 metre, true-metre doors/rooms),
`RESISTANCE_IDENTITY.md` / `RESISTANCE_PROGRESSION.md` (Beacon Rota,
chalk marks, trust earned street by street), `PUZZLES.md`,
`CAMERA_HUD_PHONE.md`, `PERF_CHECKLIST.md` (A07 budgets),
`GRAPHICS_BIBLE.md` (amber sacred, grey→colour liberation).

---

## 1. Head-developer verdict

**Yes — enterable interiors, but tiered, not every door in Britain.**

A street where no door opens feels like a film set. A street where *every*
door opens is a scope and performance trap that eats the rest of the game:
hundreds of empty rooms, each needing furniture, collision, NPC logic and
QA, on a phone. Studios solve this with tiers, and so do we:

| Tier | What it is | Examples | Per zone |
|---|---|---|---|
| **A — Hero interior** | Full room(s), NPCs, quests, save/heal, story beats | Broken House, Dot's home, helper safehouses, Mayor's office, church nave | 2–4 |
| **B — Functional interior** | One room, one job: buy, heal, pray/rest, travel, workbench | Corner shop, café, pub, chip shop, station booking hall, pharmacy | 3–6 |
| **C — Threshold** | Door opens to a porch/hallway vignette; talk, loot or peek without a full room load | Neighbour's hallway, shop doorway in grey areas, net-shop store | 6–12 |
| **D — Facade** | No entry; lit/boarded windows, curtains, chalk marks, sounds | Most terraces | The rest |

Rules that keep this honest:

- **Every Tier A/B door is signposted in-world** — lit window, chalk mark,
  shop sign, church door ajar — never pixel-hunt a blank facade.
- **Tier D is not fake:** windows light up when freed, curtains twitch,
  kettle-steam marks appear, muffled radio/TV audio. The street reads
  lived-in without modelling 200 front rooms.
- **Interiors are where the resistance lives.** The Mandate owns the
  street (forms, barriers, patrols); the Rota owns the kettle, the front
  room and the church hall. Going indoors should *feel* like crossing
  from their Britain into ours.
- British word for "mall": **precinct / arcade / market hall**. A
  covered Victorian arcade or a tired 1960s precinct with generic
  unbranded units is place-true; an American mall is not.

## 2. How entering works (no loading screens)

> **SUPERSEDED 2026-12-30 by `SEAMLESS_DOORS.md`** (Neil, after phone-
> testing the shop): no interact prompt, no 0.4 s fade — the door
> opens on approach and you walk in/out. Pocket-room architecture,
> camera, trust door states below all stand; entry mechanics are
> the seamless standard, built in v30.

### 2.1 Pocket interiors in the same scene

No separate level load. Each Tier A/B interior is a **pocket room** built
from the shared interior kit, placed in the same scene offset away from
the street geometry (e.g. 200m below/outside the zone bounds), exactly
like theatre sets behind a stage.

- Walk to the door → interact prompt ("Knock" / "Enter" / "Shop") →
  **0.4s fade through the doorway** (door sound, light change) → hero
  stands inside, camera reframed. Exit reverses it. Total perceived
  transition under a second; no progress bar, ever.
- While inside, **exterior chunks are culled** and interior chunks shown;
  while outside, interiors are culled. The frame budget is spent on one
  or the other, never both (see §7).
- Preload: interior kit geometry/materials are shared and already in
  memory; the specific room's instanced furniture is built when the hero
  comes within ~15m of the door (approach trigger), so the fade never
  waits on construction.
- Save stores `interiorId` + position, so quitting indoors reloads
  indoors. Zone gates and interior doors use the same transition system.

Why not seamless walk-through doors with real building shells? Because
true-metre terraces have real walls, stairs and roofs; a fixed iso camera
cannot see inside them without cutting the building apart, and modelling
every house as a hollow shell doubles geometry for rooms the player may
never enter. Pocket rooms give bigger, better-lit, more readable
interiors for a fraction of the cost — the same trick as the compressed
street lengths in `MODELLING_STREETS.md`: compress the journey, never
the object.

### 2.2 Camera indoors

- Fixed iso direction kept (sea still south when you come out; no
  disorientation), but **closer and lower** indoors — hero larger on
  screen, NPC faces readable for Talk Screen beats.
- **Dollhouse cutaway:** the two walls facing the camera are low
  (waist-height stub walls with skirting/trim) or fade to 15% opacity
  when they would occlude the hero. Roof/ceiling never rendered indoors;
  hanging lamps and beams suggest it.
- Camera bounds clamp to the room; small rooms get a gentle push-in
  rather than showing void. Minimap swaps to a simple room plan with
  door/exit marker; the phone Map app shows "inside: Dot's front room".

### 2.3 Doors, locks and trust

Door state is data, driven by trust/liberation (`RESISTANCE_PROGRESSION.md`):

| State | Signal | Behaviour |
|---|---|---|
| **Hostile / watched** | Shuttered-window chalk, curtains still, no light | Knock → refusal bark through door ("Not today. Move on, love."), +2 trust for respecting it. Never random combat. |
| **Wary** | Lamp in window, kettle-steam mark faint | Threshold talk (Tier C): conversation at the door, small quest/deed offered. |
| **Helper** | Lit-window glyph at eye height, armband on hook by door | Enter freely; NPC home, services, rota board. |
| **Lampkeeper safehouse** | Chalk line across doorstep, amber glow | Rest/heal/save, stash, workbench, fast-travel node once area freed. |
| **Mandate-sealed** | Printed notice, barrier tape, form box stencil | Story-locked; opening it is a quest beat (evidence inside), never a lockpick minigame. |
| **Shop open/closed** | Sign, lit window, hours card | Open = enter and trade; closed = window display + hours; grey areas may be "closed by order" until freed. |

No lockpicking, no key-hunting pixel hunts. Keys exist only as quest
items handed over by people ("Dot's spare key"), because this game's
locks are social, not mechanical.

## 3. The interior kit (modelling owns shapes, graphics dresses)

One modular kit, place-authentic variants — same rule as streets:
*kit is the grammar, place is the accent.*

### 3.1 Shell kit

- Floor plans as data: rectangle/L/T rooms in 1m grid, wall height
  true-metre (Victorian terrace 2.7–3.0m ceilings per `WORLD_SCALE.md`;
  cottage 2.2m; church nave 6–9m; precinct unit 3.2m).
- Wall segments with skirting, dado/picture rail where period-true,
  door/window openings from the scale bible (door 1.981×0.762m).
- Floor variants: floorboards, lino, carpet tiles, quarry tile, stone
  flags (church), polished concrete (precinct), shingle-dusted boards
  (net shop).
- Window dressing: net curtains, heavy curtains, blinds, boarded
  (grey), lamp in window (resistance signal), condensation at night.

### 3.2 Furniture/prop kit (instanced, shared atlas)

Sofa, armchairs, kitchen table + chairs, kettle + hob, fridge, sink,
bed, wardrobe, bookshelf, TV (off/static/news loop), radio, fireplace/
stove, lamps, rug, rota noticeboard, charging shelf, workbench, shop
counter + shelving + till, café tables, pub bar + stools + dartboard,
church pews + font + noticeboard + candles, station benches + ticket
machine + departure board, market stalls, crates, barricade materials.

- Every prop: rounded/bevelled, true-metre, one atlas, instanced.
  A front room should cost a handful of draw calls, not forty (§7).
- **Personal dressing per NPC** is a data list, not new models: Dot =
  oilskins on hook, boat photos (generic shapes, no real faces), bell
  rope, cat basket; Boffin = coil parts, kettle on a hotplate, notebooks;
  Mayor = labelled crates, lanyards, framed form. Personality through
  arrangement and two or three hero props.

### 3.3 Place-authentic variants

| Place | Interior accent |
|---|---|
| St Leonards terrace | Bay window, high ceiling, picture rail, sea light, damp patch (grey) → mended (freed) |
| Hastings Old Town net shop | Tall black tarred boards, nets, buoys, steep stair, smell-of-tar dressing, Stade light |
| Hastings café/chip shop | Formica, generic menu board, steam, queue etiquette dialogue |
| Edinburgh tenement flat | Tall sash windows, stone stair, close door, haar-grey light, 2.04m Scottish door |
| Welsh cottage | Low beams, slate floor, stove, Welsh dresser, slate roof light |
| Shires coaching inn/pub | Low beams, inglenook, yard door, local ale generic pump clips |
| London precinct/arcade | Tiled units, shuttered units (grey) → reopening one by one (freed), echoing audio |
| Church (anywhere) | Stone flags, pews, font, candles, rota noticeboard in porch, bell rope; denomination-neutral dressing, respectful tone |
| Station booking hall | Departure board (all trains "CANCELLED — FORM 27B" in grey), ticket machine, benches, lost-property cage |

Generic unbranded signage everywhere; no real shop brands, no real
church names on interiors (real place names for streets/towns only,
per `PLACE_AUTHENTICITY.md`).

## 4. What each interior type does (gameplay)

### 4.1 Resistance houses & safehouses (Tier A)

The heart of Neil's request. Each recruited helper gets a **home**, and
freed areas gain a **safehouse** (may be the same building).

- **Rest/heal/save** at the kettle/sofa; **stash** for scrap/artefacts;
  **rota board** showing who is on turn (in-world progress screen);
  **charging shelf** (phone signal/battery flavour, Beacon 4G indoors).
- **Talk Screen beats** staged indoors: closer camera, faces readable,
  serious beats plain. Dot tying the armband badly happens in her front
  room, not on the pavement.
- **Trust made visible:** as area trust rises, more windows light, more
  doors move Hostile → Wary → Helper; the street literally warms up.
- Safehouse defence is a story beat, not tower defence: a patrol
  chalking doors, a lookout's warning, lights-out hush moment — tension
  through people, per `RESISTANCE_IDENTITY.md`.
- Broken House remains the first safehouse and the repair-stage showcase
  (boards off → lamp lit → Beacon House); other safehouses echo it at
  smaller scale.

### 4.2 Shops, cafés, pubs, chip shops (Tier B)

- **Trade** through the counter: buy potions/food/scrap, sell loot,
  class-flavoured stock (Medic: bandages; Boffin: components; Scrapper:
  tape and gloves; Breakwater: tea, obviously).
- **Rumours and local voice:** shopkeepers are information hubs —
  colloquialisms, patrol warnings, who is wary and why. "Kettle's on"
  in a café means safe to talk.
- **Grey vs freed:** grey shop = shuttered or "closed by order", queue
  of Compliant outside, Mandate notices; freed = open, bunting, rota
  noticeboard, stock improves with trust. Reopening a shop is a
  liberation *consequence* the player can walk into.
- Pub: helper recruitment, darts/bell-ring flavour interactions,
  folk-tune puzzle venue (`PUZZLES.md`), evening NPC schedules.
- No gambling mechanics, no real brands, prices in gold/scrap only.

### 4.3 Churches (Tier A/B)

- **Sanctuary:** no combat inside, ever — enemies stop at the door.
  Rest, save, talk, candle-lighting interaction (names of the missing,
  serious beat, plain register).
- **Bell tower:** Dot's Bell Echo and Silence Bells puzzles; ringing a
  freed church bell is an area-liberation sound moment.
- **Church hall** as rota HQ variant: folding chairs, tea urn, rota
  board, jumble-sale crates (loot with permission, not theft).
- Respectful, denomination-neutral; satire targets the Mandate sealing
  a church with forms, never faith or worshippers.

### 4.4 Stations, precincts/arcades, market halls (Tier B, larger)

- **Station:** fast-travel hub once freed (trains as liberation reward),
  departure-board storytelling, lost-property quest chain, Compliant
  queue set-piece.
- **Precinct/arcade:** a street *indoors* — 6–10 units, some shuttered,
  one Tier B shop open, others Tier C thresholds; reopening units one
  by one is a visible trust/liberation ladder. Echoing audio, tiled
  light, pigeons in the roof void.
- **Market hall:** stalls as mini-shops, market-stall pitch puzzle,
  crowd NPCs with local voice, produce colour returning when freed.

### 4.5 Mandate interiors (Tier A, hostile)

- Mayor's office, officials' form office, harvest-tag store: labelled
  crates, lanyards, stamp desks, evidence artefacts
  (`ARTEFACT_REVEAL_CHAIN.md`). Infiltration by quest/choice, not
  stealth-meter gameplay; confrontation Talk Screens; the Mayor's
  argument staged across his own desk.
- Combat indoors only in large authored spaces (precinct, station hall,
  church hall *never*); small rooms are talk/evidence spaces. **Zero
  silence casters indoors** — rooms cannot guarantee the ≥6m telegraph
  space fairness rule, so the rule wins.

## 5. Loot, quests and puzzles indoors

- **Loot with manners:** resistance houses give, Mandate stores are
  taken, abandoned houses are searched with a line acknowledging whose
  home it was. No ransacking neighbours for fun — trust system would
  notice, and so would Dot.
- **Evidence artefacts** live indoors: redacted authoriser in the form
  office, harvest tags in the store, Caseworker's file in a sealed flat.
  Beacon Phone evidence cards update on pickup.
- **Puzzles** from `PUZZLES.md` homed indoors: Form 27B Sorting Office,
  Signal Relay (mast cabinet in a back room), Queue Ticket Machine
  (station), Duplicate Key Office, Kettle Diplomacy, Evidence Board
  (safehouse wall), Folk Tune Order (pub), Window Lamp code.
- **NPC schedules:** helpers home in evening/night (day/night system),
  at stations by day; interior presence follows the clock, services
  remain available 24h via threshold talk so real-time never gates
  progress (fairness rule from `DAY_NIGHT.md`).
- **Co-op readiness:** interior id + door state in save/zone data;
  host owns door/trust state; second player entering triggers same
  pocket room, no separate instance.

## 6. Grey → freed dressing (interiors liberate too)

One `liberation` value per area drives interiors exactly as streets:

- **Grey interior:** desaturated grade, curtains closed, one bulb,
  damp/cold dressing, Mandate notice on door, radio static, kettle cold.
- **Contested:** lamp in window appears, chalk mark rises, neighbour
  scrubbing shuttered mark outside.
- **Freed interior:** warm practicals, curtains open, colour in rug/
  cushions/plants, rota board filled in pencil, kettle on, birdsong
  through window at dawn, phone signal full.
- The before/after screenshot pair (same room, grey vs freed) joins the
  street pair as a selling shot and a QA gate.

## 7. Loading, streaming and phone budgets

Budgets inherit `PERF_CHECKLIST.md` / `WORLD_ARCHITECTURE.md` §2.10:
≤60 draw calls, ≤150k visible tris, A07 30fps floor / 60 stretch,
dynamic resolution, one atlas family. Interiors must fit *inside* those
numbers by replacing the exterior, not adding to it.

| Budget | Tier A room | Tier B room | Precinct/station |
|---|---|---|---|
| Draw calls (interior total) | ≤25 | ≤18 | ≤40 |
| Triangles | ≤60k | ≤40k | ≤100k |
| NPCs inside | ≤6 | ≤4 | ≤10 |
| Dynamic lights | 1 warm point + emissive fakes | same | 2 max |
| Build-on-approach cost | <50ms, hidden by fade | same | split by unit |

- **Streaming:** approach trigger (~15m) builds/instances the room;
  exit disposes room-specific instances, kit geometry stays cached.
  Only one interior resident at a time (precinct counts as one).
- **Textures:** interior cells join the existing atlas contract
  (wallpaper, floorboards, lino, tile) — no new texture binds beyond
  the ≤8 budget; CC0 cell-swap route per `V25_CC0_TEXTURES.md`.
- **Audio:** interior ambience swap (room tone, kettle, clock, muffled
  street) crossfaded in the door fade; no new audio system.
- **Worst frame is the metric:** door transition frame time measured in
  QA; if it spikes, build earlier (approach radius up), never hitch.
- Cross-device tiers (`CROSS_DEVICE_SCALING.md`) scale dressing density
  and shadows only — door states, quests and fairness never scale.

## 8. Accessibility

- Interact prompts large, labelled, thumb-safe; entering/exiting is one
  tap, never a precise doorway alignment minigame. Hero auto-steps
  through the door centre.
- Step-free routes in fiction and fact: ramps/lifts where place-true
  (station, precinct, church hall), dropped thresholds; no stairs as
  gameplay gates. Upper floors are pocket rooms via stair fade, optional
  content only.
- Captions for door sounds, bell, kettle, muffled dialogue; colour never
  the sole signal for door state (icon + text + chalk shape).
- Lamp flicker capped (photosensitivity), no strobe; reduced-motion
  setting replaces fade with cut; text scaling applies to signs/boards.
- No timed interior events; leaving mid-conversation always allowed;
  pause ownership identical to phone/Talk Screen (single owner, no
  unpause-under-dialogue regression).

## 9. Data model (zone table extension)

```js
interiors[] {
  id, tier:'A|B|C', kind:'home|safehouse|shop|cafe|pub|church|station|
        precinct|office|store',
  door:{pos, facing, state:'hostile|wary|helper|safehouse|sealed|open|
        closed', trustGate, questGate},
  plan:'terrace_front|netshop|cafe|pub|nave|hall|unit|office|...',
  variant:'stleonards|hastings|edinburgh|wales|shires|london',
  ownerNpcId, services:['rest','trade','stash','workbench','travel'],
  dressing:{grey:[...], freed:[...]},   // prop id lists, liberation swap
  npcs:[{id, schedule}], loot:[...], questHooks:[...], puzzleId
}
```

Save extension: `interiors:{id:{visited, doorState, lootTaken[]}}`,
validated/migratable like all save data. Adding a town's interiors =
writing rows + variant picks, not new engine code — same promise as zones.

## 10. Implementation order

1. **Door + pocket-room proof:** one Tier B corner shop on Norman Road;
   fade transition, camera cutaway, exterior culling, budget measured.
2. **Broken House interior (Tier A):** repair stages visible inside,
   rest/stash/rota board; the template every safehouse echoes.
3. **Dot's home + trust doors:** Hostile/Wary/Helper door states wired to
   Zone 1 trust pass; threshold talk; armband beat indoors.
4. **Shop/café/pub set:** trade UI through counter, rumours, grey→freed
   reopening; Hastings Old Town variants (net shop, chip shop).
5. **Church + hall:** sanctuary rule, candle interaction, bell puzzle
   hook, rota HQ dressing.
6. **Station + precinct:** fast-travel unlock, unit-reopening ladder,
   larger-space budget proof.
7. **Mandate interiors:** form office evidence chain, Mayor's office
   confrontation staging.
8. **Polish pass:** NPC schedules, interior audio, minimap room plans,
   before/after grey/freed screenshot gates, Neil phone verdict each stage.

## 11. Acceptance tests

- [ ] Enter/exit every Tier A/B door at 740×360: no hitch >100ms,
      no camera void, hero never occluded by near walls.
- [ ] Draw calls/tris inside budget indoors *and* on transition frame.
- [ ] Door states match trust/liberation; respecting a refusal grants
      trust; no door soft-locks a quest.
- [ ] Silence/combat fairness: zero silence casters indoors; sanctuary
      rule holds; exit always available mid-event.
- [ ] Save/reload indoors restores room, position, door and loot state;
      validated import cannot corrupt interior state.
- [ ] Grey/freed screenshot pair per Tier A room; HUD-hidden interior
      shot nameable as its place (net shop ≠ terrace ≠ tenement).
- [ ] Accessibility: one-tap entry, captions, reduced-motion cut,
      colour-independent door signals.
- [ ] Neil phone verdict: door feel, room readability, FPS vs street.

## 12. Decisions for Neil

1. Tier ratio per zone (2–4 hero / 3–6 functional) — enough doors, or
   push more Tier C thresholds?
2. Precinct vs arcade as the big indoor space for Act I (Hastings has
   both flavours; team recommends arcade for Old Town, precinct later).
3. Church sanctuary absolute (no combat ever) — team recommends yes.
4. Safehouse rest fully heals, or heal-over-time with kettle flavour?
5. Shop stock/trade depth now vs after progression system lands.
