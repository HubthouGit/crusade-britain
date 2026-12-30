# Crusade Britain — Interior Instances Research

For Neil (boss, final word) and the build team. £0, canon locked,
research/design only — no game files edited by this document.
2026-12-30.

Neil's directive:

> "With the pubs, houses and buildings that we can enter, there needs
> to be — it's like an instance basically, it's kind of separated from
> the massive 3D world we're walking in, a bit like how the dungeons
> are gonna work. It'll take you into a new part of the game, sort of
> fade to black or come back out. Research that, see what other games
> have done."

Serves: `SEAMLESS_DOORS.md` (Neil's walk-in/walk-out standard, built
v30), `INTERIORS.md` (tiered interiors, pocket rooms), 
`DUNGEON_INSTANCES.md` (Strongholds), `WORLD_ARCHITECTURE.md`,
`PERF_CHECKLIST.md` (A07 budgets), `RESISTANCE_PROGRESSION.md`
(trust owns the lock), `AUDIO_DESIGN.md`.

---

## 1. Head-developer verdict

**Neil is right, and this is already how the game is built — it just
needs naming, formalising and one small reconciliation.**

Every enterable pub, house, shop and church in Crusade Britain should
be an **interior instance**: a separate little world, cut off from the
street, loaded and culled on its own, with its own NPCs, lighting,
audio and save state — exactly like a Stronghold dungeon, just
smaller and friendlier. The street outside stops being simulated
while you are inside; the inside stops existing (visually) while you
are outside. That separation is what lets a phone browser afford a
rich pub interior *and* a rich street: never both at once.

The reconciliation with Neil's earlier seamless-door order
("walk in and out, no prompts, no fade") is this:

> **Separated underneath, seamless on the surface.**
> The instance swap happens behind the swinging door. Small
> interiors (shop, front room, café) swap instantly with **no fade**
> — proven in v30. Larger interiors (pub with upstairs, church,
> precinct, Stronghold) may use a **short fade to black
> (250–400 ms)** while the door is swinging / the threshold is
> crossed, because there is genuinely more to build and the fade
> reads as stepping from bright street into a dim interior. No
> prompts, no buttons, no loading screens either way. You walk at
> the door and you are through it — Neil's rule stands; the fade,
> where used, is lighting, not a menu.

If Neil wants fade-to-black on *every* building, that is a one-line
data change per door (`transition: "fade"`), not a rebuild. The
recommendation is fade only where the interior is big enough to need
it, because v30 proved the instant swap feels better on the shop.

---

## 2. What other games do (research)

Three families exist. Every big open-world game picks one, or mixes
them by building size — which is exactly the mix recommended here.

### 2.1 Interior cells behind load doors — Bethesda

*Skyrim, Fallout 3/4, Starfield.* The world is divided into cells.
Exterior cells stream as you walk; **interior cells are fully
enclosed, self-contained spaces** (houses, shops, dungeons, ships)
entered through "load doors", which show a loading screen / fade.
Starfield's own Creation Kit docs define interior cells exactly this
way: self-contained environments for dungeons, caves, buildings and
houses, entered through load doors, each with its own lighting,
gravity and fog because no sky exists around them.

- **Why they do it:** density. Inside a cell every object can persist
  (the cheese wheel stays where you dropped it), NPCs run schedules,
  and the interior need not fit inside the exterior shell — a cottage
  can contain a hall. The cost is the loading transition.
- **Lesson for us:** the cell/instance separation is the right
  architecture for rich interiors on limited hardware. The loading
  *screen* is the part players dislike, and we don't need it: our
  interiors are kit-built from shared geometry already in memory, so
  the swap is instant and the door swing masks it.

### 2.2 Separate interior spaces behind a fade — GTA V / GTA Online

Many GTA Online interiors (apartments, offices, clubs, bases) are
**built as separate spaces, often underground and nowhere near their
building**; the street building is an empty shell and the game moves
you to the interior behind a fade. Story-mode interiors that sit in
their real buildings are locked outside missions. Mods that relocate
those interiors into their real buildings and open the doors are
popular precisely because players prefer walk-in entry.

- **Why they do it:** one interior template serves many addresses;
  the exterior shell stays cheap; online instancing per player.
- **Lesson for us:** this is *literally* our pocket-room system
  (interior built offset from the street, swap on threshold). GTA
  proves it scales to a whole city. It also proves the fade is
  acceptable to players when entry is otherwise effortless — and
  that prompts/teleport markers are the part players mod away.

### 2.3 True seamless interiors in the world — RDR2, Cyberpunk 2077

*Red Dead Redemption 2* saloons, hotels, stores and cabins are
continuous extensions of the exterior: walk in, no transition, NPCs
living inside, drawers you can open. *Cyberpunk 2077* streams dense
urban interiors with no loading screens after the initial load;
elevators are real elevators, not disguised loads, per CD Projekt
Red. Both rely on heavy background streaming, LOD and culling on
console/PC hardware, with interiors physically inside their shells.

- **Why they do it:** immersion — no boundary between street and
  room at all.
- **Lesson for us:** this is the *feel* Neil asked for with seamless
  doors, and the feel we keep. The *method* (hollow shells, streaming
  everything, interior+exterior simulated together) is not affordable
  in a £0 phone-browser game with a fixed iso camera that cannot see
  inside a true-metre terrace without cutting it apart. We fake the
  feel with the instance swap; the player cannot tell, and the frame
  budget survives.

### 2.4 Instanced dungeons — World of Warcraft

WoW pairs a seamless streamed overworld with **instanced dungeons**:
walking through the portal creates a private copy of the dungeon for
your party, separated from the open world, designed for a set group
size, scripted bosses, no interference from other players. Our
Strongholds already adopt this (`DUNGEON_INSTANCES.md`).

- **Lesson for us:** Neil's instinct — "like how the dungeons are
  gonna work" — is the industry-standard structure. The proposal
  here simply extends the same structure down in size: a pub is a
  friendly instance, a Stronghold is a hostile one, a house is a
  private one. One system, three moods.

### 2.5 Summary table

| Game | Interior model | Transition | What we take |
|---|---|---|---|
| Skyrim / Fallout / Starfield | Separate interior cells | Load door + loading screen | Cell separation, persistence, interior bigger than shell |
| GTA V / Online | Separate spaces, shell buildings | Fade / teleport marker | Pocket placement, template reuse; reject markers |
| RDR2 | In-world seamless shells | None | The feel; NPCs living indoors |
| Cyberpunk 2077 | Streamed in-world interiors | None after initial load | Streaming discipline, culling |
| WoW | Private instanced copies | Portal + load | One instance system for dungeons *and* buildings |

---

## 3. The Crusade Britain model: Interior Instances

### 3.1 One system, four instance kinds

| Kind | Examples | Size | Transition | Combat |
|---|---|---|---|---|
| **Room instance** | Corner shop, café, front room, chip shop | 1 room | Instant swap, no fade (v30 proof) | None; enemies stop at door |
| **Building instance** | Pub (bar + upstairs), Dot's home, safehouse, station hall, precinct unit row | 2–6 rooms, maybe 2 floors | Short fade 250–400 ms behind door swing | None (sanctuary) or scripted only |
| **Sacred instance** | Church nave, chapel, cathedral | 1 large volume | Short fade; bell/audio swell masks it | **Never** — absolute sanctuary |
| **Stronghold instance** | Bandstand Vaults, Town Hall, Filing Office | Dungeon | Fade + title card beat; exit panel Leave | Yes; silence rules per `RULES.md` |

All four register through the same door registry
(`CB30Doors.register`, `SEAMLESS_DOORS.md` §3). A builder never
writes a new prompt, fade or proximity button; they declare data.

### 3.2 What "separated" means in practice

While the hero is inside an interior instance:

- **Rendering:** exterior district chunks culled; only the interior
  kit instance draws. Interior budget ≤45 draw calls / ≤60k tris
  (inside the ≤60 / ≤150k frame budget with headroom), dollhouse
  camera, roof never rendered (`INTERIORS.md` §2.2).
- **Simulation:** street enemies, traffic and ambient NPCs pause or
  despawn at the door; interior NPCs (landlord, regulars, keeper)
  run their routines. Enemies never follow you in — the door is a
  hard boundary, which is also what makes pubs/houses safe rest
  places. Zero silence casters indoors, unchanged.
- **Lighting/audio:** interior has its own grade (warm amber vs grey
  street), its own ambience (pub murmur, fire, rain on roof muffled;
  church hush; shop fridge hum). Street audio ducks out across the
  threshold, interior audio ducks in — the audio crossfade sells the
  separation more than any visual fade.
- **Time:** real day/night continues; windows show the correct light.
  Sleeping in a pub/house advances to morning by fade (a deliberate,
  player-chosen fade — different from a loading fade).
- **Save:** `interiorInstanceId` + room + position saved; quitting
  indoors reloads indoors. Instance state (trust, stock, rested
  buff, drunk level, quest flags) persists per building.
- **Liberation/trust:** interior dressing follows the area state —
  grey area pub = cold, boarded snug, landlord wary; freed = fire
  lit, regulars in, rota board full. Same instance, two dressings,
  data-driven.

### 3.3 The threshold crossing (reconciling both Neil orders)

1. Hero approaches within 3.2 m → door leaf swings open
   (`SEAMLESS_DOORS.md` §2 numbers unchanged).
2. Hero crosses the threshold plane inside the lane under their own
   movement. **No prompt ever appears. Bottom of screen never used.**
3. At the crossing instant the instance swap fires:
   - Room instance: instant, mid-swing, no fade (v30 behaviour).
   - Building/sacred instance: 250–400 ms fade to black and back,
     timed to the darkest point of the swing / step inside, with
     interior audio swelling. Total perceived transition < 1 s.
   - Stronghold: fade + instance title (existing design).
4. Hero stands just inside the interior door, same heading, door
   closes behind them. Walking back out reverses everything;
   turning straight back out immediately always works (900 ms
   anti-bounce, re-arm 1.6 m).
5. Trust states still own the lock: wary = ajar + threshold talk
   (top card), hostile = shut + bark, sealed = notice/tape. The
   instance never bypasses trust.

Why not fade everywhere? Because Neil phone-tested the shop and
asked for walk-in/walk-out with nothing coming up — and v30 delivered
exactly that. Fading a one-room shop would be a step backwards in
feel for zero technical gain. Why fade the big ones? Because a pub
with upstairs rooms, a dozen regulars and a fire is a genuine scene
change; a blink of black as you step from bright street to dim bar
is what real eyes do, and it hides the one frame where the whole
world swaps. Both of Neil's instructions are honoured where each
works best. **Neil can overrule to fade-everywhere or fade-nowhere
with one word; it is data, not architecture.**

### 3.4 Pubs as the worked example

The old pub is the flagship building instance, tying into Neil's
pub direction (rested buff, sleep, drink):

- **Exterior:** recognisable pub frontage on the street — hanging
  sign (generic, no brand), frosted windows glowing amber when open,
  chalk lit-window mark if Rota-friendly.
- **Instance:** bar room (counter, stools, dartboard, fire, regulars
  as NPCs with local voice), snug, stairs to landing + bedrooms.
  Landlord is a helper candidate; regulars are the trust/rumour
  engine of the street.
- **Services inside the instance:** buy a drink (drunk stages),
  eat, sleep upstairs (rested buff +5, wake to morning fade),
  hear rumours (Beacon Wire hooks), rota board (quests), safe
  save point. All of it only exists inside the instance — the
  street never pays for it.
- **Grey vs freed:** grey pub = shuttered snug, landlord serving
  through a hatch, no music, Mandate notice on the dartboard;
  freed pub = fire, music, regulars, colour. Liberating the street
  visibly reopens its pub — the instance dressing swap is the
  reward shot.

### 3.5 Houses

Helper houses (Dot's, safehouses, Broken House) are building
instances with personal dressing (`INTERIORS.md` §3.2). Non-helper
terraces stay Tier C threshold vignettes or Tier D facades — the
instance system makes hero houses affordable precisely because we
don't instance every door in Britain.

---

## 4. Technical spec (for builders)

### 4.1 Data schema (per enterable building)

```json
{
  "id": "pub-norman-road",
  "kind": "building",
  "label": "The [pub name]",
  "district": "z1_norman",
  "door": { "ext": {}, "state": "trust|open|sealed" },
  "transition": "instant|fade|title",
  "fadeMs": 320,
  "rooms": ["bar", "snug", "landing", "bedroom1"],
  "kit": "pub",
  "dressing": { "grey": {}, "freed": {} },
  "npcs": ["landlord", "regular-1"],
  "services": ["drink", "food", "sleep", "rumours", "save"],
  "sanctuary": true,
  "silenceCasters": 0,
  "saveKey": "cbNN-interior-pub-norman-road"
}
```

Validator rules: `transition` must match kind defaults unless
overridden with a reason; `silenceCasters` must be 0 for
room/building/sacred; every instance needs an exit door reachable
from every room (no soft-lock); sanctuary instances reject combat
spawns.

### 4.2 Lifecycle

`approach (≤15 m)` → build/preload instance from shared kit
(instanced furniture, shared atlas — nothing fetched, single file)
→ `threshold cross` → swap + cull exterior + audio crossfade →
`inside` → `exit cross` → swap back, land on step, cull interior,
instance state persisted, geometry kept warm in a small cache
(last 2 instances) so re-entry is instant.

### 4.3 Budgets (A07, unchanged ceilings)

- Frame: ≤60 draw calls / ≤150k tris total; interior instance
  ≤45 calls / ≤60k tris; door leaf 1 merged call.
- Swap cost: one frame; fade (where used) hides it entirely.
- Memory: shared kit + per-instance dressing data; no per-building
  texture sets. Potato tier: same instances, fewer props/NPCs,
  same services and fairness.

### 4.4 Co-op (designed, not built)

Host owns instance + trust state; party members crossing the
threshold join the same instance copy (WoW lesson); a player
outside sees the door swing and the hero step in. Stronghold
instancing rules in `DUNGEON_INSTANCES.md` apply unchanged.

---

## 5. What this changes / doesn't change

- **Changes:** interiors are formally *instances* in data, docs and
  builder language; building/sacred instances gain the short
  threshold fade; pub/house services live inside the instance
  lifecycle; `DUNGEON_INSTANCES.md` fade language and
  `SEAMLESS_DOORS.md` no-fade language are reconciled by kind
  (§3.1 table is the single source of truth).
- **Doesn't change:** no prompts, no bottom UI, walk in/out under
  own movement, trust owns locks, zero silence casters indoors,
  sanctuary rules, silence fairness, £0, canon, budgets, hosting
  gate. v30 shop behaviour is untouched.

## 6. Acceptance gate (every interior instance)

- [ ] Walk in/out joystick-only at 740×360; no tap, no bottom UI.
- [ ] Transition matches kind (instant / ≤400 ms fade / title);
      total perceived crossing < 1 s.
- [ ] Exterior culled inside, interior culled outside (draw-call
      ledger screenshot both sides).
- [ ] Turn straight back out works; reload indoors restores;
      exit reachable from every room.
- [ ] Grey vs freed dressing both shown; trust states per
      `SEAMLESS_DOORS.md` §4.
- [ ] Silence regression green; zero casters indoors; enemies
      stop at the door.
- [ ] Neil A07 phone verdict on crossing feel.

## 7. Decisions for Neil

1. **Fade policy:** recommended fade only on building/sacred/
   Stronghold instances, instant for one-room interiors — or fade
   on every building, or fade nowhere? (One word; data change.)
2. **Pub first:** build the Norman Road pub as the first building
   instance (bar + upstairs + sleep/drink/rested), or Dot's house
   first?
3. **Instance naming in-game:** players never see the word
   "instance" for buildings (it just feels like going indoors);
   Strongholds keep their name. Confirm.

## Sources (checked 2026-12-30)

- Starfield Creation Kit, "Cell" — interior cells as fully enclosed,
  self-contained environments entered through load doors:
  https://starfield.creationkit.bethesda.net/Cell
- Creation Engine cell architecture (exterior/interior cells,
  loading transitions): https://gamearchiveproject.org/article/creation-engine
- GTA Online interiors as separate spaces behind a fade, shell
  buildings: https://www.gta5-mods.com/scripts/open-san-andreas-v-interiors-from-gta-online-and-story-missions
- RDR2 interiors as seamless continuous spaces, NPCs inside:
  https://wccftech.com/rockstar-talks-about-rdr2-evolved-npcs/amp/
- Cyberpunk 2077 seamless streamed interiors, no loading screens
  after initial load: https://www.pcgamesn.com/cyberpunk-2077/cyberpunk-2077-loading-screens
- WoW instanced dungeons as private copies separated from the open
  world: https://www.gamemall.org/en/games/wiki-library/world-of-warcraft/instance-ebcff9ee276d
- Interior discontinuity design notes (cell vs instance vs seamless):
  https://www.blog.radiator.debacle.us/2014/05/notes-on-discontinuity-and-interiors-in.html
