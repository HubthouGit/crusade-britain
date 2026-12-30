# Crusade Britain — v25 Hastings Old Town & the Stade (Act I Prep)

For Neil (boss, final word). £0, spec only — **no game files edited**,
no conflict with the v25 build owner. Canon locked; story files win
where they differ. Companions: `V24_ACT1_ZONES.md` (Zone 2),
`ACT1_QUESTS.md` Q1, `PLACE_AUTHENTICITY.md`,
`LOCAL_VOICE_LANDMARKS.md`, `WORLD_SCALE.md`, `MODERN_VEHICLES.md`,
`MODERN_BEACONS.md`, `ARTEFACT_REVEAL_CHAIN.md`, `NPC_CUTSCENE.md`,
`CAMERA_HUD_PHONE.md`.

**Plain answer:** Zone 2 is the first Act I build and the proof the
data-driven zone bet works. Hastings Old Town must read as a fishing
quarter — tall black tarred net shops, boats hauled up on the Stade
shingle, weatherboard/flint cottages, narrow twittens, East Hill cliff
railway above, sea south — unmistakably *not* St Leonards stucco.
Canon Q1 *An Oar in the Old Town* rescues Dot Dover here, holding a
doorway with a boat oar (never the Pier; Pier is a distant western
"home" silhouette). Dot's Bell re-homes to the Stade/harbour edge.
Old Town/Stade liberate per sub-area; West Hill above stays grey.

**Head-developer conflict resolution:** layout draft proposed a first
silence official on Rock-a-Nore; lore/fairness design reserves the
first designed silence arena for the Binder on West Hill (Q2).
**Ruling for this spec: no silence caster anywhere in Zone 2.**
Twittens = shamblers only; open Stade = first Screecher/heckler elite.
Silence fairness invariants unchanged (0 HP, main weapon + skill 1
never locked, potion cleanses, ≥6m telegraph space validated in data).

---

## 1. Place authenticity — identity and landmarks

- **Screenshot test:** HUD hidden, someone who knows Hastings names
  **Old Town** — and does *not* name St Leonards. Net shops + Stade
  boats + cliff railway in one frame; sea south, beach reads before road.
- **Hero landmark:** tall black tarred **net shops in rows** — readable
  in black silhouette at iso distance.
- **Supporting:** East Hill cliff railway silhouette; fishing boats on
  Stade shingle; church tower over rooftops; Hastings Pier distant west.
- **Materials/palette:** tarred timber, weatherboard, flint,
  salt-weathered paint, wet shingle specular, groyne rhythm. One
  ≤1024² Sussex-coast atlas; identity from kit variants + palette +
  silhouette inside ≤60 draw calls / ≤150k tris.
- **True-metre scale:** 1 unit = 1 m; only distances between places
  compress (~3:1), never people/doors/cars/houses. Rulers: 1.98 m door,
  hero ~1.76 m, doorway clear width 0.76 m, kerb/step ≤0.15 m.
- **Modern layer (generic, no badges/logos):** parked crossover
  SUVs/hatchbacks (EV blank-grille noses), delivery scooters, seafront
  single-decker character — not London dressing. Working props: crates,
  nets, ropes, fish stalls. Street-name plates real (All Saints Street,
  George Street, High Street, Rock-a-Nore); shop signs generic.
  No Google imagery/tracing; OSM facts ODbL, credited in Settings.
- **Hybrid Signal Beacon dressing:** ancient Flame, modern housing —
  Hastings variant = harbour/lifeboat signal mast (solar panel, amber
  LED ring, mesh antenna, battery box, noticeboard, charging shelf,
  hand-painted sign). Zone 2 dressing only; relighting set-piece is
  Zone 3 West Hill. Grey = no signal/dead lamps; freed = colour +
  lamps + phone signal return together.

## 2. Layout — compressed, junction-true, sea south

Playable bounds approx. `x ∈ [-80, 80]`, `z ∈ [-55, 55]` (160×110 m).
Entry west seafront from Zone 1; West Hill gate north-west (grey,
locked until Q1 done, signposted); East Hill/cliff railway grey locked
landmark east. **Wide where Hastings is wide, narrow where it is
narrow** — that contrast is identity and combat design in one move.
Do not inherit Zone 1's wide-street template in the Old Town lanes.

| ID | Street / area | Width | Character | Combat rule |
|---|---|---|---|---|
| H1 | Seafront / East Parade (A259) | 11–12 m | Vista, sea south, Pier west | Shamblers, travel |
| H2 | George Street | 4.5–5.5 m | Weatherboard/flint, generic pub/shop fronts, **Dot's doorway** | Shamblers + heckler, no silence |
| H3 | High Street | 4–5 m | Parallel spine, church tower | Shamblers + heckler, no silence |
| H4 | Twittens (2–3, H2↔H3, one to All Saints) | 1.8–2.8 m | Stepped alleys, washing, bins | Shamblers only, single-file |
| H5 | All Saints Street | 5–6 m | Quieter residential, half-timbered | Heckler at wide end only |
| H6 | The Stade | Open ~45×30 m | Shingle, boats, net shops north wall, groynes south | Screecher elite arena |
| H7 | Rock-a-Nore Road | 8–10 m | East past net shops to cliff railway | Shamblers/heckler, grey gate |
| H8 | Net shops row | — | Tall tarred towers, boarded → lit | Backdrop/repair slots, not enterable v1 |

Loop: H1 → H2 (Dot) → twitten → H3 → H6 Stade (bell + elite) → H7
glimpse → back west / West Hill gate. No dead end >~20 m except one
twitten ambush spur with loot (a choice, not a trap).
Stade arena: inscribed clear circle **radius ≥6 m** around elite spawn;
boats/crates cover *outside* the ring; telegraph readable from entries.

## 3. Liberation — per sub-area, this area only

| Sub-area | Grey | Freed | On freed |
|---|---|---|---|
| `z2_george_high` | Boarded cottages, Mandate notices | Lit windows, bunting, stalls | Dot settles |
| `z2_stade` | Holed grey boats, boarded net shops, silent gulls, fog | Painted hulls, nets drying, fish stalls, Dot station lit, gulls + harbour ropes sound | Fishing/cooking station, boat-travel flag |
| `z2_all_saints` | Shuttered, overgrown | Gardens, lamps | Twitten shortcut opens |

GREY → CONTESTED (objective active) → FREED, 0..1 each, dressing swaps
variants/tints (never a second street copy). Freed sub-areas stop
respawning packs — safer, not just prettier. **West Hill and East Hill
stay grey** after Old Town frees; grey hill above freed colour is the
money shot and next objective, no cutscene needed.
Voice: Sussex fisher-dry, *love/mate*, *the Stade*, *net shop*,
*twitten* (once, glossed), *down the front*, *shingle* not sand.
Officials placeless (`region: null`); serious beats dialect-off.

## 4. Quests — Dot canon rescue

### Q1 An Oar in the Old Town (main)
Trigger: prologue house repaired → Dot shouting from Old Town;
auto-tracked, marker east along seafront. Goals, never rails —
fight/build/sneak/lure valid, solo all four classes, skills 2–3 never
required, no fail state/timer.

1. *Follow the shouting* — seafront shamblers, light travel combat.
2. *Reach the net shops* — first twitten, 2–3 shamblers, readable narrow.
3. *Help Dot hold the doorway* — Dot (71, fisher, ex-lifeboat) is
   fighting with a boat oar, winning slowly, pinned not dying; player
   clears the flank; **she finishes the last one herself**.
4. *Clear the Stade* — first Screecher among shamblers, wide space,
   target-priority lesson. No boss in Zone 2.
5. *Talk to Dot* — Talk Screen recruitment (below).
6. *Dot settles* — walks to station/home slot; fishing/cooking active;
   West Hill gate signposted grey; Q2 hook in dialogue, not forced.

Rewards: Dot recruited (helper + station); fishing; cooking;
**boat-travel flag dormant** ("Dot knows the water — later", pays off
Rye); Old Town/Stade liberation; Dot's Bell available.

Talk Screen beats (place stamp `HASTINGS OLD TOWN · GREY`):
- Bark: *"Mind the oar, love. It's older than you and better behaved."*
- *"Seventy-one years, lifeboat crew, and I'm holding a door with a
  paddle. Britain didn't fall, love. It was filed."*
- Serious-plain, verbatim: *"Mags Rye's flame. She kept that hidden
  eleven years. No pressure, love."*
- Choices: ◆ *"Come back to my street. There's a roof."* → *"I've seen
  your roof. I'll bring my own opinions."* (choice recorded, settles
  either way) / ? *"You knew Mags?"* ask-loop, consumed, returns /
  ↩ *"Give me a minute."* polite exit, `!` remains, no soft-lock.
- Accept card `DOT DOVER JOINED — fishing & cooking unlocked`, fade
  out, 1s grace. Class-flavour accept variants allowed, same effect.

### Side: Dot's Bell (harbour, serious)
Trigger: talk to Dot after Q1. Accept lines: *"Bell's been silent
since the fog, love."* / *"Ring it and the whole front remembers it's
a town."* Choices ◆ fetch / ? ask (*"Orders tell people to stay put.
Bells tell them to come."*) / ↩ later.

1. Bell chained at ferry muster point, Stade/harbour edge. Compliant
   queue faces water for a ferry that will never come — **non-hostile,
   no aggro/health bars, never a joke at their expense**.
2. Reach bell without breaking queue — all valid: walk slowly with
   flame lit, warmth parts them one by one; sneak boat line; build
   ramp/barricade over crates. Luring shamblers into queue forbidden.
3. Take bell by hand (unhook, never auto-granted); first soft knock
   draws shamblers at open harbour edge — fight or run, no caster.
4. Return to Dot; turn-in plain: *"That's his. He rang crews home in
   worse weather than this."* Then paperwork wired to muster post:
   *"Ferry requisitioned, harbour closed — dated before the fog, love.
   Before. They'd already decided we'd stay put."*
5. Choices straight only: ◆ *"Then we ring it anyway."* / ? *"Who
   signed it?"* → *"Stamp, no name. There's always a stamp and never
   a name."* She rings it; caption `[bell, across the harbour]`;
   gulls lift; **one queue head turns** — seed only, waking is The
   Queue's later beat.

Rewards: **Dot's Husband's Boat Bell** artefact + phone Evidence card;
station bell dressing; cooked-fish recipe tier; harbour dressing warms.
Artefact chain: answers *bells gather people; harbour closed before
fog — premeditation*, asks *who stamps orders with no name?* →
Form 27B redacted authoriser → Mayor's chain → harvest tags →
Pevensey signature (*"He didn't lose Britain, love. He sold it."*).

## 5. Spawns and fairness (validator-enforced)

| Pack | Where | Comp | Note |
|---|---|---|---|
| P1 | George St doorway | 3 shamblers | Dot holding door, player relieves |
| P2 | Twitten H2↔H3 | 2 shamblers | Ambush, single-file |
| P3 | High St north | 2 shamblers + heckler | Heckler kites street axis |
| P4 | All Saints wide end | 2 shamblers + heckler | Sub-area clear |
| P5 | Stade centre | Screecher elite + 2 shamblers ring edge | Bell quest, priority lesson |
| P6 | Stade east/Rock-a-Nore | Heckler + 2 shamblers | After P5; **no silence (head-dev ruling)** |
| P7 | Seafront west entry | 2 shamblers | Re-entry ambience, leashed, stops when freed |

Caps: ≤8 active enemies, ≤2 hecklers, **0 silence casters in Zone 2**.
Build validator fails on: spawn outside bounds/in collider; heckler in
width <4 m; quest target outside declared sub-area; building/prop
without `subArea`; chunk budget overrun. Fairness is data, not memory.

## 6. Data schema and systems reuse (no new engine)

One zone table on v19–v24 systems: `id/act/order/bounds`,
`identity{brief,heroLandmark,supporting,materials,palette,compass,
streets[]}`, `voice{region,addressTerms,lexicon,liberationSound}`,
`subAreas[]`, `chunks[]`, `buildings[{kit,pos,rot,tint,subArea,state}]`,
`props[]`, AABB `colliders[]`, `spawns[{enemy,pos,subArea,trigger,
leash,pack,clearance}]`, `npcs[]`, `quests[{steps talk/fetch/clear/
escort/light/return}]`, `gates[]`, `sandbox{}`, generated `minimap{}`,
`perf{60,150000,atlas}`.

- **Minimap/phone:** generated from street polylines, north-up,
  liberation tint, quest/helper/gate icons; phone quest log reads steps;
  location toast sub-area + GREY/FREED; OSM credit Settings footer.
- **Sandbox-lite:** barricade slots Stade mouths + George St ends only
  (never twittens — blocks path/helper routing); repair one net shop +
  one boat; fishing station with `z2_stade`; destructibles state flags.
- **Helper AI:** Dot v24 state machine (fight > escort > follow >
  station) + `old-town-nodes` waypoint graph at junctions; she routes
  via streets, never 1.8 m twittens — local knowledge, meets you far end.
- **Save:** extend versioned validated save
  `zones{"hastings-old-town":{subAreas,flags,destructibles,slots}}`;
  corrupt/old data ignore-and-continue, never wipe Zone 1 progress;
  Dot house/street choice, bell artefact/evidence, beat-seen flags persist.
- **Canon duplication flag:** Zone 1 plumbing Dot retires/becomes
  pre-meeting once Q1 lands — Neil's call, flagged not decided here.

## 7. Perf budget — aim ~42 calls / ~105k tris typical

| Bucket | Calls | Tris | How |
|---|---|---|---|
| Ground/streets/shingle/sea | 4 | 12k | Merged chunks, one atlas |
| Buildings | 6 | 38k | Instanced kit variants, per-instance tint |
| Boats/groynes/stalls/props | 6 | 18k | Instanced; destructibles individual |
| Lamps/bins/hedges/railings | 4 | 8k | Shared Zone 1 kit |
| Hero + Dot + enemies ≤10 | 10 | 45k | Hero 8–12k, shambler 4–6k |
| Telegraphs/particles/gulls/fog | 5 | 4k | Pooled; transparency <30% screen |
| Sky/cliff/Pier silhouette | 3 | 6k | Silhouette cards |
| HUD/minimap/phone | 0 DOM | 0 | Canvas minimap from data |
| **Total** | **~38–42** | **~105k typ / 131k worst** | Frozen/static shadows, DPR cap 1.25, dynamic resolution |

New identity kit only: net-shop, weatherboard cottage, flint cottage,
boat, fish stall — five instanced variants. Tarred black via tint on
shared timber texture, not a new texture.

## 8. Build sequence (Neil phone verdict between each)

1. Schema + validator (planted bad spawn must fail).
2. Greybox layout/colliders/minimap/gates — walk loop on phone,
   twitten narrow vs Stade wide, no camera wall-clip.
3. Identity kit + grey dressing — screenshot test vs St Leonards.
4. Spawns + Q1/Bell + Dot waypoint graph — recruited, elite fair.
5. Liberation + sandbox + fishing station — Stade freed, George grey,
   save/reload holds.
6. Perf + phone QA — budgets, dynamic resolution, landscape/portrait,
   install/fullscreen. Headless fps proves nothing; Neil verdict gates.

## 9. Risks and open decisions for Neil

Risks: twitten camera occlusion (fade south cottage row, colliders
inside visual walls); draw-call creep (instanced only, name budget
bucket); reskin failure (tarred/weatherboard/shingle dominate entry
view); save migration; Stade transparency fill-rate worst case.

Decisions (defaults in spec, Neil overrules): Dot house vs own station;
bell mechanical use (shambler-scatter/call-Dot vs story-only); queue
head-turn seed keep vs save for The Queue; Zone 1 Dot retirement timing.

**Bottom line:** Q1 rescues a woman holding her own door, teaches
priority on the open Stade, lands Mags' flame in one plain line;
Dot's Bell turns a silent queue and a pre-fog stamp into first evidence
Britain was filed on purpose. Fishing/cooking/boat flag open the
helper loop, West Hill stays grey overhead, next objective explains
itself. £0 throughout.
