# Crusade Britain — Open World + Dungeon Instances (WoW-style runs)

For Neil (boss, final word). £0, phone browser, Three.js, reference phone
reference (90–100fps v20 verdict), budgets ≤60 draw calls / ≤150k
visible tris Medium. Canon locked, no game files edited.
Builds on OPEN_WORLD_ROUTE.md (hybrid connected districts verdict),
ARTEFACT_REVEAL_CHAIN.md, INTERIORS.md, RESISTANCE_PROGRESSION.md,
PUZZLES.md, CROSS_DEVICE_SCALING.md.

## Head-developer verdict

**Yes — this is the right structure, and it makes the hybrid districts
stronger, not weaker. WoW in structure, not WoW in scale.**

The game becomes three layers that feed each other:

1. **Open districts (the world)** — handcrafted, recognisable, free-roam
   St Leonards/Hastings/etc. Grey→colour liberation, resistance trust,
   driving, Mandate Attention, helpers, shops/houses/churches you can
   enter, sandbox-lite. This is where Britain lives.
2. **Instances (the runs)** — separate, instanced interiors/strongholds
   entered through a real door in the world: Mandate offices, mayor
   halls, sewers, the Pier, the Castle, London ministries. A run is a
   designed route — trash packs, a puzzle or two, mini-boss, **boss at
   the end**, artefact/loot, exit back into the street you entered from.
3. **The Beacon Phone (the glue)** — queue, group finder, evidence,
   maps, rota contacts. WoW's dungeon finder, but it's Dot texting you.

Why this wins over pure open world: instances are where we can afford
density, set-pieces and boss mechanics on a phone budget, because only
one interior is alive at a time. The open district stays about place,
people and liberation; the instance is about pressure, teamwork and
the reveal. WoW proved this split works for 20 years; we steal the
structure, keep the British soul, reject the grind.

## Comparison: three structures

| | Pure open world (GTA-scale) | Districts only (current) | **Districts + instances (recommended)** |
|---|---|---|---|
| Place authenticity | Copy-paste filler, Edinburgh breaks | Strong, every street authored | Strong — districts authored, instances are interiors of real landmarks |
| Boss fights | Awkward in open streets, bystanders/pathing chaos | Possible but cramped, telegraph space fights traffic | **Designed arenas**: honest telegraphs, phases, adds, silence space guaranteed |
| Co-op | Sync kilometres, fragile £0 WebRTC | Shared zone, workable | **Best case**: bounded instance, shared objective, host-authoritative, join-by-code |
| Phone budget | Streaming country, thermal/tab-kill | Rich district fits ≤60 calls | One interior alive = richer rooms, more enemies, better light than street allows |
| Story pacing | Anywhere-anytime breaks reveals | Route preserved | Route preserved; each instance ends with an artefact reveal beat |
| Replay | Emergent incidents only | Quests one-and-done | **Repeatable runs**: difficulties, weekly rota challenge, loot chase without grind |
| Content cost | 120–250+ sessions rough imitation | 16–23 hybrid | +2–3 sessions per instance after framework; framework ~4–6 |
| Failure mode | Empty grey filler walks | World feels like levels | Door-loading if transitions are clumsy — mitigated below |

## What an instance is in Crusade terms

Not a fantasy cave. A **Mandate stronghold inside a real British
place**. You walk up to the actual building in the open district —
town hall, pier head, castle keep, ministry — the door is chained,
stamped, guarded. Talk Screen / phone prompt: *"Hastings Town Hall —
The Mayor's Filing. Solo or rota? Recommended: 1–4 Lampkeepers."*
Fade through the door (masking the load, INTERIORS.md pattern), and
you are inside a designed run. Clear it, and the building changes in
the open world: chains off, windows lit, colour returns to that
street, NPCs move in. **The instance is how liberation is earned;
the district is where liberation is seen.**

### Run anatomy (15–25 min phone session, checkpoints every ~5)

1. **Threshold** — entry room, safe, repair/potion station, lore card,
   party ready-check in co-op. No timer ever starts here.
2. **Wings (2–3)** — trash packs with roles (shamblers = melee,
   hecklers = ranged, officials = casters), one puzzle from PUZZLES.md
   (Form sorting, Signal Relay, Queue Order), optional side room with
   cache/secret/chalk mark.
3. **Mini-boss** — named elite teaching one boss mechanic early
   (e.g. a Canceller teaching silence dodge before the Mayor uses it).
4. **Boss arena** — phased fight, artefact on the plinth behind them.
5. **Exit** — artefact evidence card in Beacon Phone, loot, fade back
   to the street; district liberation/trust updates immediately.

Wipe = respawn at last checkpoint, boss resets, no loot loss, no
repair bill, no corpse run. Phone game, real life interrupts: pause
anywhere solo; co-op host pause freezes instance (single pause owner,
same rule as phone/cutscene).

## Instance catalogue (story-ordered, artefact-linked)

| # | Instance | District door | Boss | Artefact / reveal |
|---|---|---|---|---|
| 1 | **Warrior Square Bandstand Vaults** (tutorial run) | Bandstand steps, Zone 1 | Queue Warden (mini) | Bandstand Lantern upgrade; teaches run loop |
| 2 | **Hastings Town Hall — The Mayor's Filing** | Town hall, Hastings | Mayor of Hastings | Chain of Office, London clasp stamp |
| 3 | **The Pier Head** | Pier entrance, Hastings | Screecher Matriarch | Dot's bell echo chamber; harbour paperwork |
| 4 | **West Hill Castle Keep** | Castle, Hastings | Castle Binder (first silence boss) | Beacon relight; silence taught fairly |
| 5 | **Battle Abbey Harvest Depot** | Abbey gate | Depot Foreman + crate golem | Harvest Tag, crate logistics |
| 6 | **Pevensey Landing Stronghold** | Beachhead fort | War-Captain | Landing Agreement signature reveal |
| 7 | **The Sewers / Bottle Alley Undercroft** | Promenade hatch | Fog Sump horror | Whisper routing earpiece |
| 8 | **Chosen Mayor's Granary** (Act II) | Market town | Mayor who chose (argument boss) | Granary Ledger; consent playable |
| 9 | **Canceller Foundry** (Act II) | Industrial ruin | First Canceller Prime | Muted Clapper; silence is designed |
| 10 | **Oldest Beacon Vault** (Act III) | Scotland/Wales/North | Keeper's Shadow (mirror) | Keeper's Register; Ken taught him |
| 11 | **London Ministry of Quiet** (Act IV) | Whitehall door | Caseworker (your file) | Caseworker's File completed |
| 12 | **Beneath the Great Beacon** (finale) | Great Beacon, London | **Prime Mandator, 3 phases** | Original Order stamped VOID |

Repeatable "Rota Runs": cleared instances reopen as weekly-challenge
variants (fog thicker, extra patrols, puzzle shuffled) for cosmetics,
scrap, helper-station upgrades — never story-gating loot.

## Boss mechanics + silence fairness (non-negotiable)

Bosses are where silence fairness is proven, not broken:

- Silence: **0 HP loss, main weapon + main ability always work**,
  skills 2–3 locked 2.0s, 0.9s ground telegraph ring, walk out to
  dodge, potion cleanses, no stacking, grace immunity. Identical in
  instances, solo and co-op, every difficulty, every device tier.
- Every boss mechanic is telegraphed honestly: ring = true radius,
  cast bar + distinct audio cue + caption, never colour-only.
- Arena design guarantees escape space: minimum clear diameter,
  no silence casters in corridors/twittens, adds capped so the ring
  is never body-blocked (attack tokens from AI stack apply).
- Phases change the question, not the rules: e.g. Mayor of Hastings
  P1 summons Compliant queue (walk them out, don't kill), P2 stamps
  floor zones VOID/FREED, P3 silence casts from the balcony — dodge
  or interrupt with Medic Defib / Boffin Peer Review, never required.
- No enrage timers, no DPS checks that require skills 2–3, every
  class solo-clears every boss (fight/build/sneak/lure/non-combat
  route where canon allows). Difficulty scales HP/adds/patterns,
  never fairness.
- Mayor argument bosses: he wins facts, loses consent — the fight is
  playable proof (keep granary running under lit Beacon), not a
  speech check.

## Solo / co-op scaling

- **Solo first, always.** Every instance clearable alone with helper
  NPC option (Dot or recruited Lampkeeper fills a role: tank/heal/
  gadget). Solo is the design target; co-op is the bonus.
- **Co-op 2–4P**, host-authoritative WebRTC join-by-code via Beacon
  Phone (no server, £0; honest limits: host leaves = session ends,
  TURN relay unreliable — stated in Help, CROSS_DEVICE_SCALING.md).
- Scaling: enemy HP ×(1 + 0.6 per extra player), adds +1 pack per
  2 players, boss mechanics add a second simultaneous telegraph at
  3–4P — never new unfair mechanics. Loot is personal, no rolling,
  no ninja-ing, artefact granted to all.
- Roles emerge from classes, not forced trinity: Breakwater holds,
  Medic patches/defibs, Boffin gadgets/AoE, Scrapper interrupts.
  Any 4 classes can clear; matchmaking never blocks on composition.
- Drop-in at checkpoints only; disconnect = helper NPC takes over
  that slot so the run never collapses.

## Queue via Beacon Phone

WoW's dungeon finder, diegetic: **Rota app** on the Beacon Phone.

- List instances by district, story order, lock state ("Free Hastings
  first, love"), difficulty (Story / Rota / Fogbound), party size.
- Solo: tap → travel prompt or walk to the door (walking there first
  time is required — place matters; repeat runs can phone-queue).
- Co-op: create rota → 6-letter code → friends join; or open rota
  listing for anyone with the code. No accounts, no server, £0.
- Signal rules apply: grey area = no signal, queue from a freed
  street or the door itself. The phone liberates too.
- Weekly Rota Challenge card, evidence app shows artefact thread,
  contacts show which helpers can fill which instance role.

## Loot & artefacts

- **Artefacts are evidence, not stat sticks**: each boss drops the
  next reveal in ARTEFACT_REVEAL_CHAIN.md, earned never auto-granted,
  card in phone Evidence app (what it proves / what it asks next).
- Gear: side-grades and cosmetics (coat trims, armband repairs,
  shield paint, kettle skins), scrap, potions, station upgrades.
  No item-level treadmill, no loot boxes, no paid anything, £0.
- Personal loot, generous, duplicate = scrap conversion. First clear
  guarantees the artefact + a cosmetic; repeats chase variants.
- Resistance dressing: cleared instance = safehouse/shop/church
  reopening in the district (INTERIORS.md), rota noticeboard inside.

## Phone budgets & technical shape

- One instance alive at a time: interior kit ≤45 draw calls /
  ≤110k tris Medium, leaving headroom for boss + adds + VFX.
  Same atlas/kits as districts; interiors reuse house/shop/church
  kits from INTERIORS.md with Mandate dressing.
- Load masked by door fade + Talk Screen line; instance data is a
  zone table like districts (rooms, spawns, puzzle, boss script) —
  data-driven, validator-checked (silence space, checkpoint reach,
  solo-clear simulation with QA bots from AI stack).
- Save: instance progress checkpointed in IndexedDB delta; quit
  mid-run resumes at checkpoint. Settings device-local; fairness
  identical Potato→Ultra (fidelity scales, mechanics never).
- AI: behaviour trees/utility + AI Director pacing inside runs
  (calm/build/peak/relief), attack tokens cap simultaneous attackers,
  ≤1.5ms/frame AI budget holds.

## Storyline fit

Instances are the act structure made playable: each act ends in a
stronghold, each boss holds one artefact layer of the Prime Mandator
(redacted authoriser → London clasp → harvest tags → signature →
ledger → register → VOID). Districts earn trust and colour between
runs; runs earn truth. Finale is an instance the whole rota enters
together, survivors carrying Flames — rescue system becomes ending.

## Scope & sequence

| Step | Sessions | Gate |
|---|---:|---|
| Instance framework (door, load, checkpoints, boss script, loot) | 4–6 | Zone 1 vaults tutorial run, reference phone thermal |
| First real instance: Hastings Town Hall + Mayor boss | 2–3 | Solo-clear all 4 classes, silence audit |
| Rota app queue (solo) + repeatable variant | 1–2 | Phone UX thumb test |
| Co-op join-by-code inside instance | +4–7 | After single-player clean |
| Each further instance | 2–3 | Artefact + place-identity screenshot gate |

Kill criteria: if door transitions feel like loading screens, if boss
telegraphs read worse than open-street fights, or if reference phone thermal
fails in a 15-min run — pause, fix framework, do not ship more
instances on a broken base.

## Recommendation

**Adopt districts + instances as the core structure.** It is the
WoW lesson worth stealing — open world for belonging, instances for
bosses and belonging-together — scaled to a phone, £0, and a Britain
that must look like itself. Build framework + Bandstand Vaults proof,
then Town Hall. Neil decisions: instance name in-world ("Strongholds"
recommended over "dungeons"), run length 15–25 min, co-op priority
after Act I, weekly Rota Challenge yes/no.
