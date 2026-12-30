# Crusade Britain — UK History & Landmarks

**Neil's directive (2026-12-30):** put a bit of United Kingdom history into
the game — research it, use landmarks: 1066 / Battle of Hastings, castles,
cathedrals, city walls, dockyards and places like that.

**Status:** research + integration design, £0, canon locked, no game files
edited by this document. Companion to `PLACE_AUTHENTICITY.md` (every place
recognisably itself), `LOCAL_VOICE_LANDMARKS.md` (landmarks + local words),
`BEACON_OS.md` (Codex / Camera / Evidence Board), `ARTEFACT_REVEAL_CHAIN.md`
(evidence toward the Prime Mandator), `DUNGEON_INSTANCES.md` (Strongholds),
`INTERIORS.md` (churches = sanctuary), `COUNTY_ZONES.md` /
`COUNTY_STRATEGY.md` (county order, London hardest).

---

## 1. The idea in one line

> **The Mandate files Britain. History is how Britain remembers itself.**
> Every freed place gives back a true story about itself, told by a
> neighbour, pinned in the Beacon Phone — and the Prime Mandator's whole
> project is making people forget there was ever anything before his forms.

That is the thematic lock. History is not a museum bolted onto the game and
not a quiz. It is the resistance's memory, and it plugs straight into the
existing loop: **grey = filed and forgotten; freed = colour, lamps, signal —
and the place's own story back.** A landmark in a grey area is a silhouette
behind fog with a shuttered plaque. Freed, the plaque is readable, a local
tells you the one story that matters, and the Codex card lands in your phone.

Three rules keep it honest and playable:

1. **True, sourced, short.** Every history claim in-game is a real fact,
   checked against a named source at build time (see §9), told in ≤3 short
   lines on the card. No invented dates, no "legend says" dressed as fact —
   where historians argue (Harold's arrow), the game says they argue.
2. **Local voice, not textbook.** The fact comes from a person: Dot on the
   Stade, Bet Deal in Kent, a dockyard rigger, a cathedral verger. Dialect
   rules from `LOCAL_VOICE_LANDMARKS.md` apply — word choice and rhythm,
   never phonetic soup, accent never the joke.
3. **History never gates progress.** Codex cards, photo quests and history
   trails are optional depth. No quest, boss, silence dodge or liberation
   ever requires knowing a date. Assist/skip rules from `PUZZLES.md` apply
   to anything puzzle-shaped.

## 2. The 1066 spine — Act I's history trail

Neil specifically remembered 1066, and he is right to: the game *starts* in
1066 Country. The hero's home coast is where the last successful invasion
of England landed, and the Mandate is, in story terms, another filing
conquest arriving by paperwork instead of ships. Nobody needs to say that
out loud more than once — one Dot line does it.

### Verified facts to build on

- William of Normandy's invasion fleet **landed at Pevensey on
  28 September 1066**, inside/against the old Roman Saxon Shore fort whose
  walls still stand; the Norman castle was later built inside those Roman
  walls. [1][3]
- William moved east to **Hastings** and raised a castle on the West Hill —
  the Bayeux Tapestry shows a castle being built at Hastings. The ruins
  above the Old Town are that castle's descendants. [3]
- Harold Godwinson had just beaten Harald Hardrada at **Stamford Bridge
  (25 September 1066)**, marched south, and met William on a ridge
  (Senlac Hill) about six miles inland from Hastings, near the modern town
  of **Battle** — the battle was *not* fought in Hastings itself. [1][3]
- **14 October 1066**, fought most of the day: English shield wall on the
  ridge, Norman archers and cavalry attacking uphill, feigned-retreat
  episodes in the traditional account, Harold killed by dusk. Whether the
  famous arrow-in-the-eye is Harold is genuinely disputed — the Tapestry
  is ambiguous. [1][3]
- William founded **Battle Abbey** (from c.1070, largely complete by
  c.1100) on the ridge as penance, tradition says with the high altar on
  the spot Harold fell. The town of Battle grew up around the abbey; the
  gatehouse still stands on the High Street. [1][3]
- The **1066 Country Walk** is a real waymarked path linking Pevensey,
  Battle and Rye — a ready-made, real-world trail shape for the game. [3]

### How it plays: "The 1066 Trail" (Act I, optional)

A Beacon Phone trail card (Map app layer + Codex), five stops, each a
place the player is already going in Act I — no new districts required:

| Stop | Place (existing/planned) | Beat | Card fact (short form) |
|---|---|---|---|
| 1 | Pevensey shingle + castle walls (Act I capstone area) | Photo quest: frame Roman wall + Norman keep in one shot | "Landed here 28 Sept 1066, inside a Roman fort. Invaders reuse good walls." |
| 2 | Hastings West Hill castle ruins (Zone 2 / West Hill) | Talk Screen with a local; chalk mark found | "William built a castle here first. The Tapestry even shows the digging." |
| 3 | Battle Abbey gatehouse (new small district or panel stop) | Evidence: photograph the gatehouse; plaque puzzle-lite (order 3 dates, free hints) | "Abbey built where Harold fell — penance, or PR. Bit of both, probably." |
| 4 | Senlac ridge / battlefield slope | Quiet beat, no combat: walk the ridge, bell audio, serious-plain register | "Shield wall held most of the day. 14 October 1066. They were tired before they started." |
| 5 | Rye (optional Act I) | Trail complete stamp; helper vouch | "End of the 1066 Country Walk. Still standing. So are we." |

Design notes:

- Stop 4 is deliberately combat-free and taunt-free (serious-beats rule).
  The Mandate fog is thin there and nobody explains why. Dot's one line,
  if she is present: *"They landed here in 1066, love. Took the country
  with paperwork after. Sound familiar?"* — then no more. The parallel is
  the player's to make.
- The date-order puzzle reuses the Form 27B Sorting grammar (trays, free
  retry, hint/skip) with three dates: 1066 landing, 1066 battle, c.1070
  abbey. Never skills 2–3, never a timer.
- Trail completion reward: Codex set complete + trust in East Sussex +
  a rota chalk variant (shield-wall mark). No stats, no power — memory
  is the reward, consistent with artefacts-as-evidence.

## 3. Castles

Castles are the game's easiest hero silhouettes (`PLACE_AUTHENTICITY.md`
already demands one unmistakable silhouette per zone) and natural
Stronghold doors. But they must not all be the same grey keep with a sign
change. Each castle gets: **one true story, one silhouette trait, one
gameplay job.**

| Castle | True hook | Silhouette trait | Gameplay job |
|---|---|---|---|
| Hastings (West Hill) | Built straight after the 1066 landing; Tapestry shows it rising | Ruined walls on a cliff-edge hill over net shops | Zone 2 landmark; first silence arena is West Hill (already planned) |
| Pevensey | Roman Saxon Shore fort, Norman keep inside Roman walls, 1066 landing | Two wall-rings, flat marsh, big sky | Act I capstone approach; landing-beach photo quest |
| Dover | "Key to England", great keep above the Channel; besieged 1216 and held | White cliffs + keep + harbour below | Kent district hero silhouette (Claude's pack, v27); Stronghold candidate |
| Canterbury (Westgate + castle mound) | Westgate is a late-medieval gatehouse, not Roman | Twin drum towers on the High Street line | Kent already models Westgate; Codex card corrects the "Roman gate" myth gently |
| Edinburgh | Castle on its volcanic rock above the Royal Mile | Rock + castle = the whole skyline | Scotland capstone silhouette; haar/fog liberation dressing |
| Cardiff | Norman keep inside Roman fort walls, Victorian Gothic fantasy towers added later | Keep on mound + ornate clock tower | Wales: "two histories in one wall" card; trust beat about who built what |
| Conwy / Caernarfon | Edward I's castles + walled towns, UNESCO-listed; built to hold Wales down | Conwy: bridge + towers over estuary. Caernarfon: polygonal towers, banded stone | **Handle straight:** these are conquest castles. Welsh locals tell that story; the Mandate loves them for the wrong reasons. Stronghold with a conscience |
| Kenilworth | Red sandstone, slighted after the Civil War; Old Ken's namesake town | Broken great tower, mere/lake setting | Helper-home landmark; "they knocked it down so no one could hold it again" |
| Carlisle | Red sandstone border castle, changed hands between England/Scotland | Keep over river Eden, border-flat horizon | North: border identity, Jess Carlisle's home turf |
| Tower of London | Norman White Tower, royal fortress/prison/mint; last-Act London | White keep on the Thames bend | London endgame: Mandate ministry Stronghold neighbour; **not** a jokey dungeon — prisoners were real |

Rules:

- **No castle is a generic dungeon skin.** Stronghold interiors follow
  `DUNGEON_INSTANCES.md` (trash → puzzle → mini-boss → boss → artefact),
  but the artefact/evidence is castle-specific (a muster roll, a gate
  key register, a siege account) and feeds the reveal chain.
- **Conquest is not celebrated or mocked.** Norman, Edwardian and border
  castles were instruments of power over neighbours. Locals can be proud
  of the building and clear-eyed about why it was built — that tension is
  exactly the game's theme (who holds power, by what consent — the mayor
  argument). Serious register where it counts.
- Modelling: merged low-poly silhouette + one modelled approach street;
  true-metre scale for anything walkable; budgets per `PERF_CHECKLIST.md`.
  A castle you can see from three districts is worth more than a castle
  interior you visit once.

## 4. Cathedrals & great churches

Cathedrals are the opposite pole to castles: not power over, but memory,
sanctuary and the bell. `INTERIORS.md` already locks **churches as
absolute sanctuary — no combat, no silence casters indoors**. History
deepens that:

| Place | True hook | Gameplay job |
|---|---|---|
| Canterbury Cathedral | Murder of Thomas Becket 1170; pilgrims made the city; Bell Harry tower | Kent: sanctuary interior, bell puzzle (Silence Bells from `PUZZLES.md`), pilgrim-road Codex trail toward London |
| York Minster | Huge Gothic cathedral; city walls + Minster in one view | Priya York's home; photo quest framing Minster through a wall bar (gate) |
| Durham Cathedral | Norman masterpiece on a river bend, castle opposite | North: paired silhouette (cathedral vs castle = prayer vs power in one screenshot) |
| St Davids | Smallest city in Britain, cathedral hidden in a hollow so raiders missed it | Wales: "hidden on purpose" — resistance safehouse logic, chalk-mark teaching |
| Glasgow Cathedral | Survived the Reformation largely intact, rare in Scotland | Scotland: continuity card; local voice distinct from Edinburgh |
| Westminster Abbey / St Paul's | Coronations since 1066 (William crowned Christmas Day 1066 at Westminster); St Paul's dome over the Blitz skyline | London finale dressing: the Mandator files from a city that has crowned and buried everyone; Great Beacon sightline |

Rules:

- **Sanctuary is absolute.** No combat, no silence, no taunts inside;
  Compliant who reach a cathedral door wake up (Queue grammar). Verger/
  warden NPCs are helpers or wary neutrals, never enemies.
- Bells are gameplay: bell-ringing puzzles, liberation sound (each freed
  county's bell joins the rota soundscape — see `AUDIO_DESIGN.md`),
  Dot's Bell is the tutorial for all of it.
- Stained glass = liberation dressing: grey areas, glass is dull;
  freed, colour returns *through* the windows first. Cheap, beautiful,
  one material change.
- Real faith handled plainly and respectfully: these are living places
  of worship, not loot caves. No artefact is stolen from an altar;
  evidence is *given* by wardens who have decided to trust you
  (trust progression, not burglary).

## 5. City walls

Walls are the most game-shaped history there is: a walkable ring, gates
that open/close, a route you can patrol, defend, sneak along, and read a
town from. Verified anchors:

- **York** has more intact medieval wall than any other English city
  (about 2.11 miles / 3.4 km of it), generally ~4 m high, with four main
  gatehouses ("bars": Bootham, Monk, Walmgate, Micklegate) and Roman
  remains including the Multangular Tower. [5]
- **Chester's** walls form an almost complete circuit (~2.95 km walkway),
  begun by the Romans (Deva Victrix, c.70–80 CE), rebuilt in sandstone
  from c.100 CE, circuit probably complete by the mid-12th century;
  described as the most complete Roman-and-medieval town walls in
  Britain. [6]
- **Conwy and Caernarfon** retain Edward I's town walls virtually intact;
  **Berwick-upon-Tweed** has Elizabethan bastioned ramparts (from 1558)
  among the best preserved in Britain; **Canterbury, Southampton,
  Portsmouth** and 70+ other towns keep substantial stretches. [4]

How walls play:

1. **Wall-walk route:** a raised path district edge — free-roam vantage,
   photo quests, chalk-mark trail at ankle height becomes eye height as
   trust rises (existing resistance grammar, literally elevated).
2. **Gates as trust doors:** each bar/gate is a threshold interior
   (`INTERIORS.md` Tier C): hostile = portcullis paperwork, wary = talk
   through the gate, helper = gate opens and the wall-walk unlocks.
   Liberating a walled town = opening its gates from inside, by consent —
   the mayor argument made physical. The Mandate locks gates; the rota
   opens them.
3. **Wall defence set-piece (once per walled county, optional):**
   Mandate Attention pursuit along the wall-walk, barricade slots at
   towers (sandbox-lite), silence casters only where the walkway widens
   to ≥6 m clear (tower platforms) — fairness validator applies.
4. **Codex "Walls" set:** York, Chester, Conwy, Berwick, Canterbury,
   Southampton — one card each, collected by walking a stretch, not by
   reading a menu.

## 6. Dockyards & working waterfronts

Neil called out dockyards specifically, and they are gold for this game:
skilled neighbours, ropewalks and dry docks, ships as freedom, and a
ready-made Stronghold/industry kit that is *not* another castle. Verified
anchors:

- In the 17th–18th centuries England had six Royal Navy dockyards:
  **Deptford, Woolwich, Chatham, Sheerness, Portsmouth, Plymouth**. [7]
- **Portsmouth** dockyard was established in **1495** under Henry VII and
  is still in operation; its historic dockyard holds HMS Victory in dry
  dock. [7][8]
- **Chatham**, established as a royal dockyard by Elizabeth I in **1567**
  on the Medway, built HMS Victory (launched 1765), closed as a naval
  dockyard in 1984, and survives as the Chatham Historic Dockyard — an
  exceptionally complete Georgian dockyard, ropery included. [7][8]
- **Plymouth/Devonport** was founded in **1690** for the Western
  Approaches and remains a naval base. [7]
- **Pembroke Dock** (1815) was built purely for shipbuilding — the Welsh
  dockyard town. [8]

How dockyards play:

| Yard | District job | History beat | Systems |
|---|---|---|---|
| Chatham (Kent) | Kent's industry district; ropery = long interior | "Victory was built here. Ropes, timber, and people who knew things." | Crafting/Boffin station, ropewalk puzzle (Signal Relay variant), Stronghold: the Ropery |
| Portsmouth | South-coast capstone approach | Oldest yard, still working; Victory in dry dock | Boat travel unlock, harbour liberation, photo quest: masts over rooftops |
| Devonport/Plymouth | West-country district | Western Approaches, Atlantic convoys | Sea-route county link, storm/wading physics showcase |
| Pembroke Dock | Welsh district | Town built for the yard | Trust story: a place invented by work, deciding what it is now |
| Deptford/Woolwich (London) | London borough dressing | Thames yards where the navy began | Endgame: Mandate ministry over the old yard; evidence crates (reveal chain) |

Rules:

- **Working, not theme-park.** Dockyard NPCs are riggers, shipwrights,
  ropemakers, crane drivers — modern jobs in historic sheds, hi-vis next
  to Georgian brick (modern-world rule). Helpers recruited here unlock
  boat travel / repair / barricade upgrades: history that *does* something.
- Dry docks, slipways, cranes, ropewalks, storehouses = a reusable kit
  (modelling swarm) dressed per yard: Medway mud ≠ Portsmouth harbour ≠
  Tamar. Place authenticity gate applies (hide HUD, name the yard).
- Water safety/fairness: wading/buoyancy per `HUMAN_PHYSICS.md`; no
  drowning timers, exits always reachable, silence rings never placed
  where the only dodge is into a dock.

## 7. Beacon Phone integration — Codex, Camera, Evidence

This is where history lives day-to-day, using systems already designed in
`BEACON_OS.md` (Codex app, Camera, Photos, Evidence Board, Map):

### Codex: "Britain, remembered"

- New Codex section with sets: **1066 Trail, Castles, Cathedrals, Walls,
  Dockyards, County Stories**. Each card: place name, county, one true
  story in ≤3 lines, who told you ("— Dot, on the Stade"), date/era tag,
  photo thumbnail if the player took one, grey/freed stamp.
- Cards unlock by *being there and listening* (Talk Screen, plaque,
  photo), never by menu purchase. Locked cards show a shuttered-window
  glyph and the county, so the map of what you don't know yet is visible.
- Offline in grey areas (Codex is local); live features (rota pins)
  follow existing signal rules. Reading a card never unpauses danger —
  phone is single pause owner as designed.

### Camera / photo quests (history set)

Reuses the eight photo-quest archetypes; history adds framing targets:
castle-through-gate (York), Roman+Norman walls in one frame (Pevensey),
masts over rooftops (Portsmouth), glass colour before/after liberation
(any cathedral — the Before/After archetype with real payoff), wall-walk
panorama. Verified by scene data, generous tolerances, hints/assist/skip,
never standing in a telegraph ring (`BEACON_OS.md` rules unchanged).

### Evidence Board

History cards are **context, not evidence** — they do not accuse the Prime
Mandator and must not dilute the artefact reveal chain. One exception,
deliberate and late: the oldest Beacon register (Act III) sits beside a
history card for the oldest cathedral/castle on the route, and the player
notices the register's first entry predates the building. The Mandate is
older than the paperwork. That is a story beat for Neil/lore to approve,
flagged here, not canon by this document.

### Map

Landscape map (`MAP_PHONE.md`) gains a **History layer**: landmark glyphs
(castle tower, cathedral spire, wall ring, anchor) with grey/freed stamps
and words, never colour-only; trail lines for 1066 Trail and pilgrim
roads; list-view twin for accessibility.

## 8. Data model & build order

History content is data, like quests and counties — one table, systems
written once (`WORLD_ARCHITECTURE.md`):

```json
{
  "id": "hist_pevensey_landing",
  "set": "trail_1066",
  "county": "east_sussex",
  "district": "pevensey",
  "place": "Pevensey Castle",
  "era": "1066",
  "fact": "William landed here 28 September 1066, inside a Roman fort.",
  "toldBy": "npc_dot_dover",
  "unlock": {"type": "photo", "target": "pevensey_two_walls"},
  "source": "Historic England battlefield report; see UK_HISTORY_LANDMARKS.md §9",
  "register": "warm",
  "silenceCasterAllowed": false
}
```

Build order (each step phone-gated, £0, no hosting without Neil):

1. **v29-feasible slice (see §10):** Codex history cards as data +
   1066 Trail panel stops in existing Hastings/Kent surfaces; Union Jack
   title colours already requested by Neil sit naturally beside this.
2. Battle Abbey gatehouse stop + Senlac quiet beat (small district/panel).
3. Chatham ropery Stronghold (Kent industry; Claude's lane to claim).
4. York walls + Minster district (Priya's home; wall-walk + gates).
5. Portsmouth dockyard + boat travel unlock.
6. Per-county history sets as each county pack is claimed — the county
   identity brief (`COUNTY_ZONES.md`) gains a mandatory "one true story"
   field, sourced, with the teller named.

## 9. Sources & accuracy protocol

Facts above were checked 2026-12-30 against:

1. Historic England, *English Heritage Battlefield Report: Hastings 1066*
   — landing at Pevensey 28 Sept 1066; battle 14 Oct 1066; Battle Abbey
   founded c.1070, largely complete by c.1100; Senlac ridge.
   https://historicengland.org.uk/content/docs/listing/battlefields/hastings
2. (Background) Battle of Hastings summary — dates, Stamford Bridge
   sequence, shield wall. https://dlab.epfl.ch/wikispeedia/wpcd/wp/b/Battle_of_Hastings.htm
3. Battle Abbey / 1066 Country guide — battle inland at Battle, Hastings
   Castle after landing, Pevensey Roman fort, 1066 Country Walk.
   https://thehastingsguide.co.uk/blog/battle-abbey-and-1066/
4. British Heritage, *Walling in or Walling Out* — York/Chester/Conwy/
   Caernarfon/Berwick walls, 70+ walled towns.
   https://britishheritage.com/walling-in-or-walling-out/
5. York city walls — length, bars, Multangular Tower, Roman origins.
   https://en.wikipedia.org/wiki/York_city_walls?oldid=748116559
6. Chester city walls — Deva Victrix, circuit length, completeness.
   https://en.wikipedia.org/wiki/Chester_city_walls
7. Royal Museums Greenwich, *Royal Naval Dockyards* — six yards;
   Portsmouth 1495; Chatham 1567; Plymouth/Devonport 1690.
   https://www.rmg.co.uk/stories/maritime-history/royal-naval-dockyards
8. Naval Dockyards Society / Royal Dockyards summaries — Pembroke 1815,
   Chatham closure 1984, Victory built at Chatham.
   https://navaldockyards.org/dockyard-history/ ·
   https://www.gracesguide.co.uk/Royal_Dockyards

Protocol for every future card: **one named source in the data, checked
at build time; disputed = labelled disputed; local legend = labelled
legend and told as legend by the NPC.** No copying text or imagery from
heritage sites — facts and silhouettes only, our own words, our own
models (licence rules in `LICENCES.md`; OSM attribution where geometry
is used). Dates for castles/cathedrals not sourced above (Dover 1216,
Becket 1170, Edwardian Wales, etc.) are well-established but must be
source-checked when their county pack is built, before shipping in-game.

## 10. Note for the v29 lead (fold in if feasible)

v29 graphics swarm is in flight (CC0 look, skinned hero, interiors camera,
3D district, lighting/materials, Union Jack title colours per Neil).
History slice that fits without touching those lanes:

- Add a **History/Codex data table** (schema §8) with the five 1066 Trail
  cards + Hastings Castle + Canterbury Cathedral/Westgate cards, surfaced
  as a Codex section / trail panel reusing existing panel grammar
  (Kent/Hastings overlays) — DOM/data only, zero new draw calls.
- Grey card = shuttered plaque; freed card = readable + teller line.
  No new 3D, no new silence casters, no quest gating.
- If v29 is already full, this lands cleanly in v30 — nothing here blocks
  graphics. Do not delay v29 for it.

## 11. Decisions for Neil

1. 1066 Trail as Act I's optional history spine — yes/no/change stops?
2. Conquest castles (Conwy/Caernarfon, Tower) told straight with local
   voices — confirm tone.
3. Chatham ropery as Kent's next Stronghold (Claude lane) vs Portsmouth
   dockyard first (boat travel sooner)?
4. The Act III "register predates the building" beat — lore approval
   needed before anyone builds it.
