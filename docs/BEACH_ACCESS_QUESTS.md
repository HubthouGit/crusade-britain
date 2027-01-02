# Crusade Britain — Accessible Beaches & Beach Quests

For Neil (boss, final word), 2026-12-30. £0, design/proposal only —
**no game files edited, nothing hosted, canon locked** (story files win
where they differ). Companions: `PLACE_AUTHENTICITY.md` (seaside must
have a beach), `PUZZLES.md` §5.2 Tide Table / §7.2 Groyne Planks,
`V25_HASTINGS_OLD_TOWN.md` (Stade), `HUMAN_PHYSICS.md` (friction/wading),
`RULES.md` (silence fairness), `UK_HISTORY_LANDMARKS.md` (1066 coast).

**Neil's directive (2026-12-30):** in seaside/beach towns the player can
actually *access* the beach, and the beach plays a part in some quests.

**Core idea:** *The promenade is where Britain looks at the sea. The
beach is where Britain works, waits, lands and remembers.* A beach you
can only look at is a postcard. A beach you can walk, wade, work and
liberate is a place.

---

## 1. The access standard (every seaside town, no exceptions)

Applies to St Leonards/Hastings, Dungeness, Dover, Rye/Pevensey,
Bexhill, Whitby, Oban, Swansea and every future coastal district.
Inland towns get the river/canal equivalent, never a fake beach.

1. **Walkable, not backdrop.** The beach band between promenade/harbour
   wall and waterline is real playable ground with collision, spawns,
   loot, NPC routes and quest markers — same status as a street.
2. **At least two ways down, one way along.** Two access points minimum
   per beach stretch (steps, ramp, slipway, harbour stair, groyne-end
   gap), plus a lateral route along the beach so it is a through-route,
   not a dead-end pit. No single-point soft-lock: tide, enemies or a
   barricade can never seal the only exit.
3. **Seamless like doors.** Same rule Neil set for enterable buildings:
   walk down the steps and you're on the beach — no prompt, no loading
   screen, no "enter beach?" popup. Geography does the signalling
   (steps, handrail, lifebuoy, tide board, change of surface underfoot
   + audio).
4. **True geography.** Sea in its true compass direction (south at
   St Leonards/Hastings/Dungeness, east at Whitby/Dover harbour mouth
   as surveyed); beach material true to place — Sussex/Kent **shingle**
   (never generic sand), sand only where the real town has sand,
   mud/rock where that's the truth. OSM facts attributed; no Google
   imagery traced.
5. **Liberation lives on the beach too.** Grey: boarded huts, holed
   boats, dead prom lamps, silent gulls, Mandate notices on the tide
   board. Freed (that sub-area only): huts repainted, boats launched,
   nets drying, lifeguard hut open, gulls + ropes + shingle audio,
   colour in the wet-shingle specular. Next town's beach stays grey.
6. **Screenshot gate:** from the promenade looking seaward it must read
   "beach I can walk on" before it reads "road" — steps, shingle band,
   groyne rhythm, waterline, huts/boats. HUD hidden, a local names
   the town from the beach alone.

## 2. Anatomy of a Crusade beach (reusable kit, local identity)

Kit underneath, identity on top (`PLACE_AUTHENTICITY.md` §2). Merged/
instanced into existing buckets; target **+0–3 draw calls** per beach.

| Element | Kit | Local dressing examples |
|---|---|---|
| Access | Steps (≤0.15 m risers), ramp, slipway, handrail | Bottle Alley arches (St Leonards), Stade open shingle (Hastings), harbour stairs (Dover/Whitby) |
| Surface | Dry shingle / wet shingle / sand / rock / mud, specular waterline | Dungeness shingle desert + tarred huts; Pevensey flat marsh-shingle |
| Groynes | Timber groyne rhythm (~12 m spacing), plank gaps | Sussex timber groynes; rock armour where real |
| Water edge | Foam line, wading band, tide pools | Rock pools (Whitby), harbour basin (Oban) |
| Furniture | Beach huts, lifebuoy post, tide board, benches, bins, lifeguard hut (generic, no logos) | Hastings net shops behind Stade; Dungeness lighthouses; Dover cliffs/castle above |
| Boats | Hauled hulls, props, masts, nets, crates, winch | Fishing fleet (Hastings/Whitby), lifeboat slipway (generic) |
| Life | Gulls (audio + silhouette), helpers, Compliant queue, fisher NPCs | Dot Dover on the Stade; Bet Deal at Dungeness |

True-metre scale throughout: groyne height ~0.8–1.2 m above shingle,
beach hut ~2.4 × 1.8 m, lifebuoy post ~1.5 m, steps honest.

## 3. Tide — real logic, never real waiting

- **Tide state is game state, not a clock gate.** Four states
  (low / rising / high / falling) shown by waterline position, wet
  band width, tide board, Beacon Phone map layer and caption — never
  colour alone. `RULES.md`: no real-time waiting gates, ever.
- **Player can always change it:** read the tide board → choose
  "wait with a tea" (short fade, in-fiction), work the sluice/winches,
  move groyne planks to drain a pool, or ask a helper who "knows the
  water". Day/night real-clock tie is flavour only; override always
  available (as `PUZZLES.md` Tide Table already specced).
- **What tide changes:** reachable groyne bays and pools, boat
  launchability, crate/bell/artefact exposure, enemy approach lanes,
  photo-quest framing. What it **never** changes: quest availability,
  helper availability, silence fairness, stats, loot quality.
- **Rising tide is pressure, not punishment:** water pushes the hero
  gently shoreward, audio + caption warn early, exits stay open,
  no drowning death, no progress loss. Worst case you get wet feet
  and a Dot line about it.

## 4. Movement, physics & safety

- **Shingle is slow, not deadly** (`HUMAN_PHYSICS.md` friction table):
  dry shingle drags, wet shingle grips, planks/duckboards are fast
  lanes — route choice, not a tax. Groyne Planks puzzle (§7.2) builds
  on this.
- **Wading:** ankle→knee depth slows and splashes, waist depth is the
  soft wall (current pushes back, hero turns). Swimming is a later,
  separately-gated system; v1 beach = wade, don't drown.
- **Groynes as cover and lanes:** groyne bays break enemy LOS and
  heckler lines; climbing a groyne is a step-up, never platforming.
  No precise jumps, no fall damage traps, no pixel edges.
- **Safety dressing is gameplay:** lifebuoy posts are interactable
  (rescue throw = helper/trust beat), tide board is the tutorial,
  flags on the lifeguard hut teach state (red = Mandate closure in
  grey, amber/green = Rota-open when freed — shape + word, not colour
  only). Generic kit only: no RNLI or other real logos/branding.
- **Accessibility:** step-free ramp route always exists beside steps;
  captions for gulls/waves/tide warnings; ≥44 px targets; assist/skip
  on every beach puzzle; colour never sole signal.

## 5. Silence fairness on beaches (invariant, validator-enforced)

`RULES.md` silence rules apply unchanged: 0 HP, main weapon + skill 1
+ movement + potion always work, only skills 2–3 lock 2.0 s, 0.9 s
honest telegraph ring (radius 2.0), potion cleanses, no stacking.

Beach-specific enforcement:

- **Traction floor:** wet shingle, slope and wading drag can never
  slow the hero below ring-escape speed during a telegraph. Physics
  yields to fairness, always.
- **Caster placement:** silence casters only on wide, flat, dry
  aprons (Stade, Dungeness shingle apron, Dover harbour apron —
  the v29 district validator already models these) with **≥6 m clear
  radius**, ring fully on readable ground. **Banned:** groyne bays,
  steps/ramps, wading band, tide pools, narrow beach under cliffs,
  anywhere the ring would clip water/groynes or leave the screen.
- **Telegraph readability:** ring gets a dark outline + icon + caption
  on pale shingle/foam; tested grey and freed, day and night.
- **Zone 2 ruling stands:** zero silence casters in Hastings Old
  Town/Stade (first designed silence arena = West Hill Binder, Q2).
  Beach access does not reopen that.

## 6. Beach quests — the beach earns its keep

Rule: at least **one main or helper quest per seaside district must
require the beach**, plus beach side content. No quest may require
skills 2–3, swimming, precise platforming or real-world tide times.

### 6.1 Template set (dress per town, never copy-paste the story)

1. **Tide Table** (puzzle, `PUZZLES.md` §5.2) — bell/crate/boat only
   reachable at low tide among groynes; drain a pool early or wait
   with tea. Stade / Pevensey / any shingle town.
2. **Groyne Planks** (puzzle §7.2) — bridge deep shingle with planks;
   sandbox objects, friction lesson, shortcut opens permanently.
3. **The Queue at the Water** — Compliant queue facing the sea for a
   ferry that never comes; walk them out along the beach (Dot's Bell
   re-homing already uses this at the Stade). Never targeted, never
   a joke at their expense.
4. **Launch Her** — repair + launch a hauled boat with helpers
   (winch, props, tide window you control); unlocks fishing/cooking
   or boat-travel flag (Dot → Rye payoff already specced).
5. **Shingle Line** — walk the waterline lighting/relighting beach
   lamps or chalk lit-window marks groyne to groyne; liberation
   ripple travels along the beach, stops at the next grey town.
6. **What the Tide Brought** — evidence washed up: harvest tag,
   redacted form in a sealed crate, crate addressed to one London
   recipient (`ARTEFACT_REVEAL_CHAIN.md`). Beach as investigation.
7. **Photo quests** (BeaconOS camera): Before/After grey→freed beach,
   Photo Match (net shops/Stade, pier, lighthouse), Witness (queue,
   launch). Verified by scene data, generous tolerance, assist/skip.
8. **Rescue on the Shingle** — helper/NPC cut off by rising tide or
   pinned by shamblers between groynes; lifebuoy throw, plank bridge
   or flank route. Trust beat, not a timer fail state.
9. **1066 Landing** (history, Pevensey/Hastings) — walk the landing
   beach, Codex card told by a neighbour, date-order beat; optional
   spine, never gates progress (`UK_HISTORY_LANDMARKS.md`).
10. **Harbour Papers / Manifest** (Dover, already in Kent pack) —
    beach/harbour apron as the working waterfront; papers, crates,
    port manifest evidence.

### 6.2 Per-town first picks

| Town | Beach identity | First beach quest |
|---|---|---|
| St Leonards (Zone 1) | Shingle, groynes, Bottle Alley, beach huts, Pier east | Shingle Line (lamps/chalk) + Groyne Planks shortcut |
| Hastings Old Town/Stade | Open shingle, hauled boats, net shops | Dot's Bell queue + Launch Her (fishing) — canon, specced |
| Dungeness (Kent) | Shingle desert, lighthouses, tarred huts | Lamps on the Shingle (Bet Deal, in Kent pack) + tide pools |
| Dover (Kent) | Harbour apron, cliffs/castle above | Harbour Papers on the apron; beach east as through-route |
| Pevensey/Rye (Act I) | Flat landing shingle / harbour marsh | 1066 Landing + Tide Table |
| Whitby/Oban (later) | Rock pools / harbour basin | Rescue on the Shingle dressed local; Sal/Finn voice |

### 6.3 Rewards & systems touched

Trust (public deeds on the beach), liberation sub-area dressing,
fishing/cooking, boat travel, Codex history cards, photo quests,
evidence artefacts, shortcuts (twitten↔beach), helper stations
(lifeguard hut / fish stall). Personal loot; no grind; finite authored
sources, as resistance progression requires.

## 7. Data shape (so every builder does it the same way)

```json
"beach": {
  "id": "z1_stleonards_beach",
  "material": "shingle| sand| rock| mud",
  "seaDirection": "S",
  "accessPoints": [{"kind":"steps|ramp|slipway|stair","pos":[x,z],"stepFree":true}],
  "walkableBand": {"alongM": 120, "depthM": 18},
  "groynes": {"spacingM": 12, "plankGaps": [2,5]},
  "tide": {"states":["low","rising","high","falling"],"playerControl":"board|sluice|helper"},
  "silenceAprons": [{"pos":[x,z],"clearRadiusM": 6}],
  "liberationSubArea": "z1_grand_parade",
  "quests": ["shingle_line","groyne_planks"]
}
```

Validator checks: ≥2 access points, ≥1 step-free, lateral route open
at all tide states, casters only inside declared aprons, telegraph
ring fits walkable band, quest markers reachable at every tide state
(or tide player-controllable before the step).

## 8. Budgets

Merged kit into ground/backdrop buckets; instanced groynes/huts;
foam/waterline in existing sea material; gulls audio-first.
Target: **≤60 draw calls / ≤150k tris** Medium (reference phone) unchanged,
beach adds ≤3 calls; Potato gets fewer huts/gulls, same walkable
band, same quests, same fairness. No new textures beyond the
Sussex-coast atlas family; CC0/procedural only, logged in LICENCES.

## 9. v30 send-note for the lead (feasible slice — do not delay doors)

> **Built in v30 (2026-12-30):** Zone 1 walkable shingle band,
> steps + step-free ramp, tide board (top card, wait-with-a-tea),
> Shingle Line quest, validator. Material per BEACH_MATERIALS.md
> ruling: **MIXED_TIDAL — flint shingle, sand at low tide only**
> (sand mesh hidden at rising/high/falling). `slice/v30-beach-overlay.js`,
> test-v30 beach checks green. Groyne collision/LOS and grey/freed
> beach dressing remain follow-ups.

Neil's seamless-door standard is the v30 headline; beach must not
delay it. Feasible v30 slice, in order, stop wherever capacity ends:

1. **Zone 1 beach access proof:** make the existing St Leonards
   shingle band walkable — two access points (prom steps + ramp),
   lateral route, wading soft-wall, groyne collision/LOS. Reuse
   v29 district/grey-freed dressing; no new silence casters.
2. **Tide board interact** (DOM/data): four states, "wait with a tea"
   fade, waterline/wet-band shift, caption. No real waiting.
3. **One beach quest:** *Shingle Line* — three lamps/chalk marks
   groyne to groyne, trust + liberation dressing payoff, assist/skip,
   save-flagged. (Groyne Planks if sandbox objects are cheaper.)
4. **Validator + tests:** access/step-free/caster-apron checks,
   silence regression on shingle (traction floor), quest reachable
   at all tide states, 740×360 + 915×412 + portrait, screenshots
   prom→steps→beach grey/freed.
5. If v30 is full: ship doors, beach slice becomes v31 headline —
   say so in SESSION_LOG, don't silently drop it.

## 10. Decisions for Neil (defaults if silent)

1. Swimming later or wade-only forever? (Default: wade-only v1,
   swimming gated decision.)
2. Tide player-control flavour: tea-wait + sluice (default) vs
   phone-only.
3. First Zone 1 beach quest: Shingle Line (default) vs Groyne Planks.
4. Lifeguard hut as helper station when freed? (Default: yes, generic
   kit, no real logos.)
5. Beach at night: lamps + Beacon glow column (default) — confirm
   no content locked to real-world hours.
