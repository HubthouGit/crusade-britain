# Crusade Britain — Old Pubs: Rest, Rested Buff, Drink

For Neil (boss, final word) and the build team. £0, canon locked,
proposal + standalone prototype overlay — **no game build edited, nothing
hosted**. 2026-12-30.

Neil's directive:

> Old pubs: when you visit, it gives you a buff, like +5 on all your
> stats, and you feel rested. You can sleep there, and you can also
> drink alcohol and get drunk.

Prototype: `slice/pub-rest-drink-overlay.js` (`window.CBPubs`, DOM/data
only, 0 draw calls). Logic tests: `slice/test-pub-rest-drink.mjs`.
Rename the overlay to the graft version (`vNN-pubs-overlay.js`) when the
next FRONT build takes it; do not mint a version from this doc alone —
parallel L1–L8 work owns the current version sequence.

---

## 1. Head-developer verdict

**Yes. The old pub is Britain's original safehouse: fire, food, gossip,
a bed upstairs, and a landlord who knows when you've had enough.**

Three separate systems, never tangled:

1. **Visit → Rested.** Walk in through the seamless door, take a seat /
   speak to the landlord, and you are **Rested: +5 to all five core
   stats** for 30 minutes of active play. Refreshes on a later visit;
   never stacks, from any number of pubs.
2. **Sleep → restored.** A room upstairs (or the snug settle in a small
   pub) fully restores HP and MP/Charge, clears drunkenness, saves, and
   refreshes Rested. Short fade, wake-up line, no real-time waiting —
   the player's real clock and the day/night sky are untouched.
3. **Drink → merry, then drunk, then cut off.** Generic unbranded
   drinks with UK units shown. Drunkenness changes dialogue, NPC
   reactions and driving — **never** HP, movement, aim, input, skills
   or Silence fairness. The landlord stops serving at the cap and
   offers water, food and a bed instead.

The pub must never become the optimal combat strategy, a grind, or a
punishment. It is a warm room in a grey country. That is the reward;
the +5 is the receipt.

## 2. Where pubs live (place authenticity)

- **One hero pub per district at most** (Tier B functional interior,
  Tier A if it has rooms/quests — `INTERIORS.md` §1). Not every street,
  not a clone: a coaching inn in the Shires, a seaside pub with a
  bottle-glass front in St Leonards, a miners' welfare in Gwynedd, a
  tenement local in Edinburgh. Kit underneath, identity on top
  (`PLACE_AUTHENTICITY.md`).
- **Old, specifically:** low beams, inglenook or stove, snug, dartboard,
  dominoes, generic pump clips (no real brands, ever), framed generic
  photos, rota noticeboard by the door, landlord/lady who is a person
  with a name and local voice — not a vending machine.
- **Seamless door** per `SEAMLESS_DOORS.md`: walk in, walk out, no
  bottom prompt. Bar/landlord/fire/bed interactions are top-card only,
  only while relevant. Sanctuary: no combat inside, enemies stop at
  the door, **zero silence casters indoors** (`RULES.md`).
- **Grey vs freed:** grey pub = shuttered front, Mandate temperance
  notice, side door ajar, landlord quietly running a rota kitchen —
  basic rest, food, soft drinks and a bed are **always available**
  (services are never gated by liberation, trust or the real clock).
  Freed pub = windows lit, music, regulars back, noticeboard full,
  colour in the brass and the firelight. The next town's pub stays
  grey until freed.
- Trust changes welcome, price and gossip — never access to rest.
  A hostile-trust area still gets you a bed; the landlord just watches
  you drink your tea.

## 3. Rested: +5 to all stats

### 3.1 The five core stats

"All stats" needs a definition the current build can honour without
breaking balance. Current hero fields are HP / MP(Charge) / DMG / speed
/ crit (`CLASS_DESIGN.md`); +5 flat damage would be +28–42% at level 1
and +5 flat speed/crit is nonsense. So Rested is **+5 to five core
attributes**, with modest, explicit derived effects in the current
build. When progression attributes land (L3), the +5 applies there
directly and the derived table becomes the conversion.

| Core stat | Rested | Derived effect in current build |
|---|---|---|
| **Might** | +5 | +2.5% damage (main weapon + all skills) |
| **Vitality** | +5 | +5 temporary HP pool (absorbs first; expiry never damages you) |
| **Focus** | +5 | +5 temporary MP/Charge pool; +1 percentage point crit |
| **Agility** | +5 | +2.5% movement speed (positive only — see §6) |
| **Presence** | +5 | +5 dialogue/trust checks; −2.5% pub/shop prices (capped) |

HUD chip (buff row, icon + words + countdown, never colour alone):
**"Rested — +5 all stats · 24:10"**. Character/phone Class screen
lists the five +5s and derived effects in plain words.

### 3.2 Rules

- **Grant:** first seat/landlord interaction on a visit. Walking
  through the doorway alone does not grant it (no drive-by buffing);
  sitting by the fire for a moment does. Same grant from a meal or a
  sleep (§4).
- **Duration:** 30 minutes of *active play*. Timer pauses in the
  Beacon Phone, Talk Screen, menus and cutscenes; runs in combat
  (it is a combat buff, honestly labelled). Never uses the real
  clock; logging off does not drain it.
- **No stacking, ever.** One Rested state. Re-visiting refreshes the
  timer to full; a second pub, a meal and a sleep cannot make it +10
  or +15. Food may extend the timer once by +10 minutes (§5.3) —
  time, not power.
- **Expiry is gentle:** temporary HP/MP pools simply stop absorbing;
  current HP/MP are never reduced below what they were, and expiry
  can never kill you. No withdrawal, no "tired" debuff afterwards —
  absence of a buff is not a punishment.
- **Co-op:** personal state. Each player rests/sleeps/drinks for
  themselves; nobody can force a drink or a buff on a partner. A
  shared toast emote is flavour only.
- **Balance guardrail:** Rested is a comfort buff, not a requirement.
  No boss, Stronghold, puzzle or quest is tuned assuming it; every
  class solo-clears without it (`RULES.md` fairness).

## 4. Sleep

- **Where:** room upstairs where the pub has one; otherwise the snug
  settle / landlord's spare bed. Broken House and safehouses keep
  their own rest (`INTERIORS.md` §4.1) — pubs are the public option,
  available before you have a home worth the name.
- **Effect:** full HP, full MP/Charge, drunkenness cleared, Rested
  refreshed, game saved, wake at the pub door side of the room with a
  landlord line ("Kettle's on. Mind the step."). Silence/grace state
  cleared like any safe rest.
- **Cost:** 15 gold a room; free at Helper trust or in a freed area
  (rota covers it); **if you cannot pay, you still sleep** — landlord
  puts it on the tab / you wash pots in a fade. Rest is never
  soft-locked by money.
- **Time:** ~2-second fade. Does **not** advance or change the real
  day/night sky (`DAY_NIGHT.md` fairness: real time is mood, never a
  gate), does not respawn cleared enemies, does not fail timers —
  there are no progress-deleting timers to fail.
- **Limits:** cannot sleep in combat or inside a Stronghold (the
  landlord is not in there with you). Sleeping repeatedly is allowed
  and pointless beyond healing — Rested does not stack (§3.2).

## 5. Drink and drunkenness

### 5.1 The menu (generic, unbranded, units shown)

Prices in gold only. No real brands, no happy hour, no bulk discount,
no "buy one get one free", no rounds pressure — an NPC may offer, and
"No thanks" is always a complete sentence that costs nothing.

| Drink | Price | UK units | Notes |
|---|---|---|---|
| Water | free | 0 | Always offered; landlord's first suggestion |
| Tea / coffee / soft drink / low-no-alcohol | 2 | 0 | Same social outcomes as alcohol (§7) |
| Half of local ale or cider (284 ml) | 3 | 1.1 | The sensible default size |
| Pint of local ale or cider (568 ml) | 5 | 2.2 | |
| Small glass of wine (125 ml) | 5 | 1.5 | |
| Single spirit (25 ml) | 5 | 1.0 | No doubles on the menu |
| Pub meal | 8 | — | §5.3 |

Units use the UK definition (10 ml pure alcohol; units = ABV% ×
volume ml ÷ 1000) and are shown on the menu card in plain words.
Hero and every drinking NPC are adults; no under-18 character is
served, ever, in any county (England/Wales sale age is 18; Scotland
and Northern Ireland have their own licensing detail — the game rule
is simply 18+, everywhere, no exceptions to model).

### 5.2 Intoxication stages

State is one number: units currently "in the body". It decays at
1 unit per 5 minutes of active play (compressed game time, labelled
as such — not medical advice and not a real-world guide). Sleep
clears it. Food before drinking blunts the next drink (§5.3); water
does not magically sober you, in game or out.

| Units | Stage | What changes |
|---|---|---|
| 0 | Sober | — |
| >0–1.9 | Warm | A dialogue line or two; +1 Presence, social only |
| 2.0–3.9 | Merry | +2 Presence social only; regulars gossip; optional gentle sway animation |
| 4.0–5.9 | Drunk | Presence bonus gone (overfamiliar); NPCs comment; landlord suggests food/water/bed; **cannot drive** (§5.4) |
| 6.0 | Very drunk | **Landlord cuts you off** — no more alcohol served; water, food and bed offered by name |

- **Hard cap 6 units.** A drink that would take you past 6 is refused
  before payment ("You've had enough, love. Water's free."). Pub-
  hopping does not reset it; the state is global, not per-pub.
- **No combat effect at any stage:** no damage change, no aim error,
  no random misses, no input lag or inversion, no stumble physics,
  no skill locks, no HP loss, no hangover penalty next morning.
  Drunk is a social state with jokes, not a difficulty setting the
  player inflicted on themselves.
- **No addiction system.** No tolerance, withdrawal, craving meter,
  blackout, item loss, vomiting scene or "drink X units" achievement/
  quest/leaderboard. Ever. The comedy is in the landlord and the
  regulars, not in harm.
- **Potion/Medic:** a potion cleanses Silence (invariant) and does
  **not** sober you; Patch Up heals and does not sober you. Only
  time, food-first blunting and sleep touch the number.

### 5.3 Food and water

- A **meal** (8 gold, free if broke — tab rule as §4) extends Rested
  by +10 minutes once per Rested period and blunts the next alcoholic
  drink's units by 25% (eat first, like a grown-up). It does not
  remove units already drunk.
- **Water is free, unlimited, and offered proactively** at Drunk and
  Very Drunk. Drinking it is a dialogue beat and landlord goodwill,
  not a sobriety cheat.

### 5.4 Driving and Strongholds

- **Any alcohol in the body (>0 units) = no driving.** The vehicle
  interaction becomes "Not after a drink. Walk, or let [helper]
  drive." Helper/taxi/walk alternatives always exist, so this never
  soft-locks travel. This is the one hard mechanical consequence,
  and it is the responsible one.
- Strongholds/quests are **not** blocked while drunk (fairness: no
  content gates), but the landlord warns you, and the Rota finder
  card shows "Merry — landlord suggests bed first" in plain words.

## 6. Fairness invariants (non-negotiable)

Rested and drunkenness sit **under** `RULES.md`, never over it:

- **Silence unchanged in every state:** 0 HP loss, no movement slow,
  main weapon + skill 1 + movement + potion always work, only skills
  2–3 lock for 2.0 s, 0.9 s honest telegraph ring, traction floor
  intact. Rested's +2.5% speed only ever helps escape; drunkenness
  never slows, stumbles or delays input, so the ring is exactly as
  dodgeable drunk as sober. Prototype asserts these constants.
- **No HP damage from alcohol, rest expiry or hangover.** Temporary
  pools expire without touching current HP.
- **No stat, loot, XP or content difference** by real time of day,
  pub opening hours, trust, liberation or hardware tier. Pubs serve
  rest/food/soft drinks 24 hours via the side door if need be
  (`DAY_NIGHT.md` §5: services remain available, no waiting).
- **Accessibility:** drunk screen effects are **off by default**;
  Settings offers Gentle (slight vignette/sway) for those who want
  it, respecting reduced-motion. No camera shake, blur, flashing or
  colour-only signalling at any setting. Stage is always shown in
  words ("Merry") with a caption, targets ≥44 px, top-card UI only.
- **Settings:** Alcohol depiction — **Full** / **Soft drinks only**.
  Soft-only replaces the alcohol menu with teas, softs and low-no
  options and identical rest/social outcomes; nothing is locked
  behind drinking. Effects setting is separate.

## 7. Responsible-design guardrails

- The best mechanical outcome in a pub is **sleep + food + tea**.
  Alcohol gives no combat advantage at any stage; its only bonuses
  are small, social and temporary, and they vanish when drunk.
- Landlord cut-off, free water, food-first blunting, no-driving rule
  and refusal-respecting NPCs are modelled as normal British pub
  care, played warm and straight — satire targets the Mandate's
  temperance forms, never drinkers or non-drinkers.
- No real brands, promotions, drinking games, dares, or "one for the
  road". Darts/dominoes/quiz are skill/flavour, never stakes
  (no gambling mechanics, `INTERIORS.md` §4.2).
- **Age-rating flag for Neil:** PEGI's Drugs descriptor covers
  references/depictions of alcohol and such games are PEGI 16 or 18.
  Keeping drinkable alcohol likely sets a floor around PEGI 16
  regardless of the rest of the game. That is Neil's call before any
  rated release; the Soft-drinks-only setting does not change a
  rating if Full mode ships. No rating is claimed here.
- UK context checked 2026-12-30: low-risk guidance is no more than
  14 units a week spread over 3+ days, with no completely safe level;
  sale of alcohol to under-18s is an offence in England/Wales. The
  game's 6-unit session cap and cut-off are game design, deliberately
  stricter than a binge, and are not presented as health guidance.

Sources (checked 2026-12-30):
- PEGI, "What do the labels mean?" — Drugs descriptor (alcohol/tobacco/
  illegal drugs), always PEGI 16 or 18:
  https://pegi.info/what-do-the-labels-mean
- Northumbria Healthcare NHS Foundation Trust, Alcohol — 14 units/week
  low-risk guidance, unit calculation:
  https://www.northumbria.nhs.uk/our-services/your-health-and-wellbeing/alcohol
- Dover District Council, Children and Alcohol — Licensing Act 2003,
  sale to under-18s an offence:
  https://www.dover.gov.uk/Business/Licensing/Alcohol,-Entertainment--Late-Night-Food/Premises-Licences/Children-and-Alcohol.aspx

## 8. Data schema (county packs deliver pubs as data)

```json
{
  "id": "st-leonards-old-pub",
  "name": "The [fictional] Arms",
  "districtId": "zone1-norman-road",
  "tier": "B",
  "door": { "seamless": true, "state": "open" },
  "landlord": { "name": "…", "voice": "local" },
  "services": ["rested", "sleep", "food", "drink", "gossip", "noticeboard"],
  "roomPrice": 15,
  "menu": ["water", "tea", "half-ale", "pint-ale", "wine-small", "spirit-single", "meal"],
  "identity": "seaside bottle-glass front, snug, dartboard"
}
```

Validator (prototype `CBPubs.validatePub`): id/name/district present,
seamless door true, services subset of the known list, menu items all
known and unbranded, room price ≥0, no gambling service. County packs
that invent a branded pump clip or a bottom-prompt door fail review.

## 9. Prototype overlay (built, un-grafted)

`slice/pub-rest-drink-overlay.js` — standalone, £0, DOM/data only,
0 draw calls, no build edited:

- `CBPubs.registerPub(pub)` / `validatePub(pub)` — §8 schema.
- `CBPubs.visit(pubId)` — grants/refreshes Rested (+5 all core stats,
  30 min), returns plain-words summary. Non-stacking asserted.
- `CBPubs.sleep(pubId, opts)` — full restore flags, drunk cleared,
  Rested refreshed, room cost/tab logic; mutates a passed hero object
  (`hp/mp` to max) if the adapter provides one.
- `CBPubs.drink(itemId)` / `eat()` / `water()` — menu, units, stages,
  6-unit cap with landlord refusal, food blunting, soft-only setting.
- `CBPubs.tick(activeSeconds)` — Rested countdown, unit decay.
- `CBPubs.state()` / `modifiers()` / `stage()` / `canDrive()` —
  HUD/adapter readouts; modifiers carry the five +5s and derived
  table (§3.1) plus social Presence by stage.
- `CBPubs.setSettings({alcohol:'full'|'soft', effects:'off'|'gentle'})`.
- Save: validated `cb-pub-prototype-v1` in localStorage where
  available (rename `cbNN-pub-v1` at graft); corrupt save falls back
  to sober/unrested defaults, never crashes.
- Panel: `CBPubs.open(pubId)` renders a top card (≥44 px buttons:
  Sit by the fire / Sleep / menu / Water / Meal / Leave) — prototype
  proof of layout only; graft binds it to bar/fire/bed proximity.
- Silence constants exported and asserted unchanged in every state.

Tests: `slice/test-pub-rest-drink.mjs` (Node, no browser) — visit
buff/non-stack/refresh/expiry, sleep restore/sober/tab, drink stages/
cap refusal/food blunting/soft-only, driving rule, tick decay,
validator, save round-trip + corrupt fallback, silence invariant.

## 10. Next-build graft note (for the FRONT integrator)

1. Copy overlay to `slice/vNN-pubs-overlay.js`, inject before the
   final `</body>` of the new version (base untouched), rename save
   key `cbNN-pub-v1`, expose `?pub=1` test link.
2. Place **one** proof pub interior (Zone 1, Mercatoria pub corner per
   `STREET_LAYOUT.md`): pocket room from the interior kit, seamless
   door registered in `CB30Doors`, landlord NPC, fire/bar/bed top-card
   interactions. Grey side-door state + freed state dressing.
3. Adapter, not mutation: apply `modifiers()` at damage/speed/crit/
   price/dialogue calculation points; temporary HP/MP pools in the
   combat adapter; never write buffed values into base hero stats or
   saves. Buff chip in the existing buff row; Class screen lists +5s.
4. Bind `tick()` to active-play seconds (pause in phone/Talk/menus);
   bind driving check when vehicles land; Rota finder drunk warning.
5. Regression: silence asserts sober/merry/drunk/very-drunk, quest
   chain, seamless door walk in/out, 740×360 + 915×412 + portrait,
   screenshots approach/inside/panel. Neil A07 verdict gates feel.
6. Do not delay the L1–L8 sequence for this; pubs ride the next
   interiors build. County pub data then arrives via district packs.

## 11. Decisions for Neil

1. **Rested definition:** +5 core attributes with derived table (§3.1)
   — or flat +5 to visible HP/MP/DMG/speed/crit despite balance?
2. **Duration:** 30 active minutes (recommended) vs until next sleep?
3. **Age rating:** accept likely PEGI 16 floor for drinkable alcohol,
   or ship soft-drinks only?
4. **First pub:** Mercatoria corner proof (recommended) or wait for a
   named Hastings Old Town inn?
5. **Room price:** 15 gold / free when freed (recommended) or always
   free rota hospitality?
