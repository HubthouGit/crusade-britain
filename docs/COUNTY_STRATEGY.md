# Crusade Britain — County Strategy: Player-Chosen Route, Rising Difficulty, London Endgame

For Neil (boss, final word). £0, phone browser, Three.js, reference phone
reference. Canon locked, proposal only, no game files edited.
Builds on COUNTY_ZONES.md (county = WoW-style chapter, one district
alive, masked swaps), OPEN_WORLD_ROUTE.md, DUNGEON_INSTANCES.md
(Strongholds), RESISTANCE_PROGRESSION.md (trust earned per area),
ARTEFACT_REVEAL_CHAIN.md, STORYLINE_BREAKDOWN.md (approved
recommendations), CROSS_DEVICE_SCALING.md (fidelity scales, content
and fairness never do).

Neil's idea (2026-12-30): *"The players have got to pick a strategy —
the starting county, then which other county they're going to move to
next to liberate, and move around the map. It should get harder as you
progress, or the further away you get, or the closer you get to
London. Doesn't matter which one you pick next, it just gets harder.
But the closer you get to London the harder it gets, and London's
obviously the hardest bit — hardest NPCs, hardest mini-bosses, and
the big bad end-game boss. Run that through, see what everybody
thinks."*

## Head-developer verdict

**Yes — adopt player-chosen county order, with difficulty driven by
two dials at once: how much of Britain you have freed, and how close
you are to London. One amendment to protect canon: the first
playthrough still starts in St Leonards, East Sussex — then the map
opens and every route decision after that is the player's.**

Neil has independently described the structure that makes a county
campaign replayable: a strategy layer. The Britain map stops being a
progress bar you watch and becomes a decision you make — push toward
London for danger and rich rewards, or swing wide, build the rota,
and come at the capital with half the country behind you. Both are
valid. Both get harder. That is exactly right, and the two-dial
difficulty model below is how we honour both halves of his sentence:
*"doesn't matter which one you pick next, it just gets harder"* AND
*"the closer you get to London the harder it gets."*

What we do **not** do: let a brand-new player pick any starting
county on first run. That breaks locked canon (ordinary St Leonards
local, Broken House, Mags Rye, Dot Dover first rescue — approved
recommendation: locked origin, town picker later as home-place/NG+),
and it would force us to author a bespoke opening per county instead
of one great opening. §2 gives the player the starting-county choice
where it costs nothing and means something: after the prologue, and
in full on New Game+.

---

## 1. The strategy layer in one picture

```
        [Britain map — Beacon Phone "Rota Map" app]
   grey counties · amber contested · colour freed · London fogged
        │  player taps an OPEN county (adjacent / route opened)
        ▼
   County briefing card: identity, recommended tier, known helpers,
   Strongholds, artefact rumour, trust forecast ("outsiders, wary"),
   Mandate density (London proximity), travel route
        │  player confirms — "Take the rota to Kent?"
        ▼
   Journey beat (train/coach/boat/coast road) → county chapter plays
   (districts → trust → Strongholds → capstone Beacon/mayor)
        │  county FREED: colour, rota grows, new counties open
        ▼
   Difficulty tier rises by one — wherever you go next is harder
```

Three rules make it strategy rather than a menu:

1. **Choice is real but bounded.** At any time 2–4 counties are
   *open* (adjacent to freed territory, or reached by an opened
   rail/boat route). The whole map is visible — grey, named, fogged
   toward London — so the player plans a campaign, but cannot
   teleport to Edinburgh at level 3 and skip the story's evidence
   chain. WoW did the same: continents visible, zones gated by level
   and travel.
2. **Every choice costs something.** Push London-ward: harder fights,
   better loot, earlier artefact layers, thinner rota support. Swing
   wide: easier counties, more helpers and systems unlocked, but the
   Mandate digs in near the capital (see §4.4 — delay has a price,
   never a timer).
3. **No wrong choice.** No county order can soft-lock the campaign,
   miss a helper permanently, or break the artefact chain (§5).
   Strategy changes *how* you win and *what it feels like*, never
   *whether* you can.

## 2. Starting county — canon conflict, resolved

**The conflict, plainly:** Neil asked for players to pick a starting
county. Locked canon says the hero is an ordinary St Leonards local
who volunteers at the Broken House; Mags Rye dies at that door; Dot
Dover is the first rescue; the approved storyline recommendation was
locked origin with a picker later (home-place / NG+ / co-op greeting).
A free starting-county pick on first run either rewrites that opening
per county (scope explosion, £0 phone build) or makes the opening a
lie ("you are a St Leonards local" — spawning in Yorkshire).

**Resolution — three layers, player choice grows with mastery:**

| Layer | What the player picks | Why |
|---|---|---|
| **First playthrough** | Nothing — Prologue + East Sussex Act I is the authored opening (St Leonards → Hastings → Bexhill/Pevensey) | Canon, tutorial, Dot, first artefact layers, the game teaching itself through story |
| **After Act I capstone** | **The campaign opens.** Player chooses route order among open counties for Acts II–III (§3). This is Neil's strategy layer, in full, for ~70% of the game | Choice where it matters: which Britain do you build before London? |
| **New Game+ / alt character** | **Pick your starting county** from any county freed in a previous run: new volunteer, local opening variant (Broken House equivalent dressing, county helper as first contact), rota veterans vouch for you (trust head-start) | Neil's starting-county pick, honoured where it's cheap and replayable; canon first run untouched |

NG+ starting counties reuse the county's districts/Strongholds with
re-greyed liberation and tier-shifted difficulty (§4) — no new
geometry, new order, new build. That is the WoW alt experience:
same world, different road through it.

*Decision for Neil:* accept locked first start + open route after
Act I + NG+ starting-county pick (recommended), or insist on
first-run starting pick knowing it rewrites canon and multiplies
opening scope?

## 3. Route choice — how the map opens

- **Adjacency + routes.** A county opens when it borders freed
  territory *or* a rota route reaches it (Jess's railways, Dot's
  boat, coach roads — travel systems are story systems,
  COUNTY_ZONES.md §6). Opening a route can itself be a quest:
  clearing a junction Stronghold opens two counties at once, which
  is a genuine strategic fork.
- **Typical forks (illustrative, identity briefs per county):**
  after East Sussex — **Kent** (London-ward, harder, Canterbury
  chosen-mayor foreshadow, rich artefact) vs **Hampshire/Dorset**
  (coast road west, gentler, Sal/Tomos systems, sea routes). Mid-
  campaign — **Gwynedd** (slate, chapels, valley that chose the
  Mandate) vs **Yorkshire** (mills, moors, Priya's ground) vs
  **Warwickshire/West Midlands** (canals, chosen mayor, Cancellers).
  Late — **Cumbria** (Ruth, fog-whisper) vs **Midlothian/Edinburgh**
  (oldest Beacon, Ken's truth) before the London convergence.
- **London is visible, fogged, and locked** until the rota is strong
  enough (§6): fog cordon + filed-shut Thames crossings, seen from
  Kent/Sussex hills from Act I. The destination on the horizon.
- **Backtracking is welcome, never required.** Freed counties stay
  freed, gain rota incidents/trade/secrets, and scale-capped (§4.3)
  so home feels safe and yours. Fast travel between freed
  Beacons/stations, free — travel is never the grind.

## 4. Difficulty — the two dials

### 4.1 Dial 1: Liberation count (Neil: "doesn't matter which one
you pick next, it just gets harder")

**Campaign Tier = number of counties freed.** Every county capstone
raises the tier by one, and the *next* county — whichever it is —
is authored/scaled to that tier. Pick Kent second or fifth: as your
second county it's a tier-2 fight, as your fifth it's tier-5. The
player chooses the *flavour* of the next challenge; the game
guarantees it *is* a challenge. This is the anti-trivialisation
rule that makes free order work (the Breath of the Wild / Elden Ring
lesson, and WoW's level bands made honest).

### 4.2 Dial 2: London proximity (Neil: "the closer you get to
London the harder it gets")

**Mandate Density** is a fixed property of geography: a county's
distance from London sets its density band — patrol frequency,
official/Canceller proportion in spawn tables, roadblock/Mandate
Attention speed, Stronghold add waves, mini-boss escort size.
Kent and the Home Counties are dense; Cornwall, Cumbria and
Edinburgh are thin but strange (fog, terrain, isolation instead of
numbers). Density is shown on the briefing card as plain language
("Mandate presence: heavy — London's shadow") so pushing capital-
ward is an informed gamble, not a trap.

**Combined difficulty = Campaign Tier (order) + Mandate Density
(geography).** Worked example: Kent as county #2 = tier 2 + heavy
density — a sharp early test with rich rewards. Kent as county #7 =
tier 7 + heavy — still the hardest non-London county on your route,
because geography never stops mattering. Edinburgh as #7 = tier 7 +
thin density — hard because you're deep in the campaign, eerie
rather than swarming. Both dials always audible; neither alone
decides.

### 4.3 What scales, what never scales (fairness lock)

Scales with tier/density: enemy HP/damage within clamped bands,
spawn composition (more officials/Cancellers/hecklers, fewer plain
shamblers), mini-boss adds and phase count, loot tier, Mandate
Attention escalation, Stronghold optional wings.

**Never scales, in any county, at any tier, on any device:**
silence rules (0 HP loss, main weapon + main ability always work,
skills 2–3 only, 0.9s dodgeable telegraph ring, potion cleanse,
grace immunity), telegraph timing/radius honesty, quest content or
availability, helper recruitability, trust earnability, puzzle
solvability (hints/assist always free), every class solo-clears
every county and Stronghold. Difficulty is *more and cleverer
opposition*, never *the rules turning against you*. No enrage/DPS
checks, no grind gates: main-path quests + Strongholds always level
the player for the next tier; side content is for love and loot.

### 4.4 Delay has a price — but never a timer

If the player liberates many counties before approaching London,
the capital's outer boroughs gain density (the Mandator notices the
rota) — capped, telegraphed on the map ("London is filing faster"),
and offset by the bigger rota the player brings (§6). No countdown,
no decaying liberation, no punishment for exploring: freed stays
freed, the player's work is respected. The price of the wide swing
is a harder London; the price of the early push is a thinner rota.
That trade *is* the strategy.

## 5. Story that survives any order

Free county order only works if the narrative is modular by design:

- **Artefact evidence layers are order-flexible.** Each county
  Stronghold boss holds one layer of the Prime Mandator reveal
  (ARTEFACT_REVEAL_CHAIN.md); layers are written as *facets*, not
  numbered chapters — any three facets indict him, all of them
  convict him. The Beacon Phone evidence board fills in whatever
  order the player earned; two layers are order-locked anchors
  (Pevensey landing agreement early — "He sold it"; oldest Beacon /
  Ken taught him late) and sit in counties gated accordingly.
- **Helpers live where they live.** Dot (Sussex), Sal, Priya, Ken,
  Jess, Tomos, Finn, Ruth keep canon homes; choosing a county later
  delays that helper and their system — so core systems (building,
  potions, travel) each have a *rota stand-in* (a named local who
  provides the basic version) until the canon helper is rescued.
  Choice changes who teaches you first, never whether you can play.
- **Trust resets per county** (outsider-wary, rumour head-start,
  vouching across borders — RESISTANCE_PROGRESSION.md): every new
  county is Neil's earn-the-resistance arc again, which is why
  order feels different even at equal tier. A county entered with
  Dot's name behind you plays differently from one entered cold.
- **Mayors are county capstones**, each a different argument
  (Hastings the brute, chosen mayor the fed-and-grey consent test,
  London the gatekeeper) — order-flexible because each argues with
  the player's *current* Britain, referencing counties already freed
  by name. The map the player made is the speech they answer with.

## 6. Endgame: London, the hardest bit

Neil: *"London's obviously the hardest bit — hardest NPCs, hardest
mini-bosses, and obviously the big bad end-game boss."* Agreed,
without dilution:

- **Unlock:** London opens when the rota can march — recommended
  gate: **8 counties freed** (of 12–16 curated) *including* at least
  one artefact anchor and Jess's London line reopened. Not 100%
  completion: the player chooses when their Britain is ready, and
  remaining grey counties become post-game / NG+ pressure. Going
  at 8 is the brave run; going at 12 is the people's crusade.
- **Borough districts as escalating sub-zones** (COUNTY_ZONES.md
  Act IV): outer compliance districts (queues, checkpoints, densest
  officials) → inner boroughs (Canceller elites, ministry
  Strongholds, Caseworker mini-boss with the hero's file) →
  Westminster/ministry core → **Beneath the Great Beacon**.
  Mandate Density maximum throughout; spawn tables official-heavy;
  silence casters only in honest wide arenas (station concourses,
  ministry courtyards) — fairness lock holds even here, *especially*
  here.
- **Mini-bosses:** Mayor of London (gatekeeper, performs authority),
  the Caseworker (personal, procedural, knows your street), ministry
  Stronghold bosses holding the final artefact layers. Each scales
  with Campaign Tier at entry, so a late, wide campaign meets a
  London that has prepared — and brings more helpers to answer it.
- **The Prime Mandator — end-game boss, three phases** (canon):
  horde → officials → harvested Flames, each Flame carried to the
  Great Beacon by a survivor the player rescued. **Route order is
  the ending's cast list:** helpers from counties you freed carry
  Flames; counties you skipped send nobody, and the march is
  thinner and harder for it. Colour floods back in the order *the
  player* freed Britain. He is filed away alive, order stamped
  VOID, faces the people (approved fate) — then home, kettle, two
  cups. Difficulty peaks here by composition and density, never by
  breaking a single fairness rule the game taught in St Leonards.

## 7. Map & briefing UX (Beacon Phone "Rota Map")

- Britain map: counties grey / amber-edged contested / full colour
  freed, London fogged with density shading deepening toward the
  capital — the two dials readable at a glance. Colour never the
  sole signal (labels, stamps, patterns — accessibility lock).
- Tapping an open county: briefing card (identity line, tier
  forecast in plain words — "a hard county at your current
  strength" — Mandate presence, known helpers/rumours, Strongholds,
  artefact rumour, trust forecast, travel route). Tapping a locked
  county: why it's locked and what opens it. No hidden numbers
  wall; strategy from readable information.
- Rota board / noticeboard in hub districts mirrors the map in-
  world; helpers comment on route choices ("Kent already? Bold,
  love." — Dot) so strategy is diegetic, not spreadsheet.
- Completion % per county optional display (open decision in
  COUNTY_ZONES.md §10); liberation colour is the primary language.

## 8. Scope, sequence, kill criteria

| Step | Sessions | Gate |
|---|---:|---|
| Campaign Tier + Mandate Density data model, briefing card on existing map work | 1–2 | Tier/density visible and honest in Zone 1↔Old Town proof |
| Route-opening graph (adjacency + rail/boat routes) in county schema | 1 | Sussex→Kent vs Hampshire fork playable as data |
| Modular artefact facets + helper stand-ins authoring rules | 1 (design) + per county | Any-order evidence board test with 3 counties |
| London gate + borough escalation design | 1–2 (design; build is Act IV) | 8-county gate, density cap, helper-cast finale spec |
| NG+ starting-county pick | 1–2, post-campaign | Re-greyed county, tier shift, vouching trust |

Kill criteria: if tier scaling ever makes a county feel like the
same fight with bigger numbers (composition must change, not just
HP), or if briefing forecasts mislead (a "hard" county playing easy
or vice versa) in Neil's phone tests, scaling tables get reworked
before new counties are authored on top of them. Content authoring
per county (6–12 sessions, COUNTY_ZONES.md §9) remains the long
pole; strategy structure organises it, doesn't multiply it.

## 9. Recommendation & decisions for Neil

**Recommendation: adopt Neil's strategy layer as designed here —
locked St Leonards opening, player-chosen county order after Act I,
two-dial difficulty (liberation count + London proximity), London
gated at rota strength and hardest in every respect, NG+ starting-
county pick.** It turns the county system from a corridor into a
campaign, makes every player's Britain map a different story, and
costs data and discipline rather than new engine.

Decisions for Neil:
1. Starting county: locked first run + NG+ pick (recommended) vs
   first-run pick (canon rewrite, scope multiplier)?
2. London gate: 8 counties freed (recommended) vs all curated
   counties vs artefact-complete?
3. Delay price: London density rises (capped) the longer you wait
   (recommended) vs London fixed regardless of route?
4. Open-county breadth: 2–4 open at once via adjacency/routes
   (recommended) vs whole map open after Act I?
5. Tier visibility: plain-language forecasts (recommended) vs
   explicit numbers/levels on the map?

Locked regardless: £0, canon, silence fairness, per-area colour,
place authenticity, trust earned per county, one district alive,
Neil approves each district on his phone before the next.
