# Crusade Britain — v20 Lore / Helpers Spec (Sandbox-Lite)

For Neil (boss, final word), 2026-12-30. £0. **Spec/proposals only — no game
edits, no canon changes, nothing published.** Neil's edited files are canon
where they differ.

Companions: `STORYLINE_BREAKDOWN.md`, `LOCAL_VOICE_LANDMARKS.md`.
Locked core honoured: tone "Gritty Dark, satirical teeth, cinematic, sharp
jokes, some seriousness"; The Mandate; ordinary St Leonards local, Broken
House, Beacon Flame, nobody anointed them — they volunteered; Woke Zombies
serve the Prime Mandator in ruined London; place-named helpers; grey/decaying
world, colour returns per freed area only; classes Breakwater / Boffin /
Scrapper / Street Medic; silence fairness untouched by anything here.

**One-line rule for v20:** sandbox-lite is not decorating. Every repair,
station and smashed sign must say *someone volunteered here* — and the area
must sound more like itself afterwards, or it isn't finished.

**Scope guard (v20):** Broken House repair stages, Dot's station + dialogue,
helper-station template, Mandate sign destructibles, liberation ties.
No terraforming, no free-build anywhere, no new helpers recruited in v20
beyond Dot, no story beats rewritten. Later helpers are table rows, not
builds, until Neil approves their act.

---

## 1. Broken House repair — narrative stages

Repair is the hero arc made playable: hiding survivor → volunteer → home
repairer. Stages are **narrative gates, not a health bar**: each stage needs
(1) its story trigger, (2) materials, (3) a short interaction at the house,
and pays out (4) a visible change, (5) one plain line, (6) one system.
No stage may be bought past its story trigger with materials alone.

| Stage | Name | Story trigger | Materials (sandbox-lite) | Visible change | System unlocked | Plain line on completion |
|---|---|---|---|---|---|---|
| 0 | **Broken** | Prologue start (canon) | — | Leaking roof, bucket, grey stucco, cold hearth, one chair, kettle | Rest point (unsafe: no heal bonus), save | — (Mags' night; no repair UI during serious beat) |
| 1 | **Weather-Tight** | Dawn after home defended; "One house restored" begins | 6 Timber, 2 Tarpaulin/Canvas | Roof patched, bucket retired to doorstep (kept, not deleted — it was there), drip audio stops | Safe rest: full heal on rest; rain no longer debuffs indoors | Hero: "Roof holds. That's a start. That's… actually a start." |
| 2 | **Hearth Lit** | Dot rescued (any route — see §6 decision) | 4 Timber, 2 Kindling (sign paper counts, §4) | Hearth fire, warm light in one window, kettle usable | Cooking (Dot's station synergy, §2); potion-adjacent teas later via Priya, not v20 | Dot: "Kettle's on, love. House sounds like a house again." |
| 3 | **Lamp in the Window** | First street FREED (liberation, §5) | 1 Lamp Oil / Beacon Candle, 2 Timber (shutter repair) | Lamp lit in front window, shutters open, colour grade warms house exterior only | Night safe radius on home street; neighbours' idle lines unlock; Beacon-fragment lore prompt | Hero: "One who still leaves a lamp in the window." *(Mags remembered, plain, no joke)* |
| 4 | **Street-Facing** | Dot's Bell complete + station active (§2) | 8 Timber, 4 Scrap | Porch repaired, bench + second chair, noticeboard (quest/lore board), barricade slots ×2 on home street | Noticeboard (repeatable local jobs/lore), barricade placement at fixed slots, storage chest | Dot: "Bench, board, bell. Folk'll find us now, love. That's the point, mind." |
| 5 | **Home** | Act I town liberation ("One town restored") — **not reachable in v20**, table row only | Later-act materials | Painted door (player-chosen colour from 3 muted options), curtains, two cups on table | Settlement-founder flag; ending-image setup (two cups, both drunk — not spent early) | *Reserved. Do not write the ending line in v20.* |

**Rules**
- Repair interactions are hold-to-repair at fixed points (roof ladder,
  hearth, window, porch) — sandbox-lite, no free placement, phone-friendly
  single button, interruptible by combat with progress kept.
- Materials come from destructibles (§4), salvage in grey areas, and Dot's
  station trades — never from freed neighbours' homes. Looting a freed home
  is not a system this game has.
- Visual language: each stage adds **warmth inside the house first, colour
  outside only when the street is FREED** (§5). A repaired house in a grey
  street is a lit window in fog — hope, not liberation. That contrast is
  the screenshot.
- The bucket, the second cup and the lamp are persistent props across all
  stages. They are never consumed, sold or "upgraded away." Motifs are not
  inventory.
- No repair stage gates a main quest behind grinding: Stage 1 materials
  must be obtainable on the prologue street; Stage 2–4 materials must be
  obtainable within Zone 1 without repeat farming (one-time salvage +
  capped sign drops, §4, must suffice — QA checks the count, §7).

**Data shape**
```js
house: {
  stage: 0,                 // 0..5, persisted
  stageProgress: {},        // partial material deposits per stage
  props: { bucket: true, lampLit: false, cups: 2 },
  slots: { barricades: [null, null], storage: false, noticeboard: false }
}
```
Dialogue/quest code reads `house.stage`; it never writes it. Only the
repair interaction advances it, after trigger + materials both check true.

---

## 2. Dot Dover — station dialogue

Dot: fisher, first rescue, oar, fishing/cooking/boat, Dot's Bell, rings the
Hastings bell in Act IV. Voice: Sussex coast, address **"love"**, dry-warm,
weather-first, dialect density ≤0.2, standard spelling. **Dot's Bell is a
serious beat: plain register, no jokes, no taunts, dialect colour off.**
Survivors keep home voice wherever they settle — Dot sounds like the coast
in London, later; in v20 she sounds like home because she is home.

### 2.1 Dialogue sets (append to queue, never overwrite — v19 rule)

**A. Arrival / settling (once, after rescue; plain-warm)**
- Dot: "You came down the front for me. Nobody sent you."
- Hero: "Nobody anointed me either. I volunteered."
- Dot: "Then I'll volunteer back, love. Nets, kettle, boat — pick your
  order. Bell first, though. Bell's been silent since the fog."

**B. Station first activation (once)**
- Dot: "Net shop's mine again. Fish while it's light, cook while it's
  not, and mind the shingle — it's shingle, not sand, whatever the fog
  told you."
- *(System line, not Dot: "Dot's Station — Fishing / Cooking / Boat
  (boat locked until Act I route opens).")*

**C. Idle rotation (station, normal beat, one per visit, no repeats back-to-back)**
1. "Gulls are back over the prom. Noisy little officials, but ours."
2. "Tide doesn't queue, love. Remember that when they hand you a form."
3. "Oar's by the door. Everything's an oar if you're stubborn enough."
4. "Weather's turning. It does that. So do we."
5. "Shingle in my boots, colour in the street. Fair trade."
6. "You eat yet? Heroics on an empty stomach is just fainting with flags."

**D. Contextual (priority over idle; each with cooldown, §3 rules)**
| Context | Line |
|---|---|
| House Stage 1 done | "Roof holds? Then rain's just weather again. Good." |
| House Stage 3 (lamp) | "Saw your lamp from the Stade, love. Steered by it. Don't tell the fog." |
| Player HP low | "Sit. Eat. The Mandate can wait — it's waited this long filing itself." |
| Adjacent area still GREY | "Next street's still grey. It'll keep till you're ready. It won't keep forever." |
| Area newly FREED (first local line = payoff) | "Hear that? Bell, gulls, prom lamps. Town remembering it's a town." |
| Night | "Dark's just dark now, love. Used to be theirs. Progress." |
| Player broke a Mandate sign recently (≤1/day) | "Heard a sign come down. Timber's timber, whatever it said." |

**E. Dot's Bell (serious, plain — verbatim register, no variants)**
- Dot: "The bell rang for boats coming home. Then it rang for nobody."
- Dot: "Ring it, and the whole front remembers it's a town."
- *(On completion: bell + gulls + prom lamps — liberation sound. No quip
  for 10s. Then, quietly:)* Dot: "There she is."

**F. Repeat / shop-close (functional, short)**
- "Fish, food or boat, love?" · "Mind how you go down the front." ·
  "Kettle's on at yours or mine. Either way, on."

### 2.2 Station functions (v20)
- **Fishing:** fixed spot at station (pier/Stade side per §6 decision);
  timing mini-interaction, 3 fish tiers, feeds cooking. No fail state that
  wastes bait — sandbox-lite kindness, ordinary competence.
- **Cooking:** fish + hearth (House Stage 2) or station fire → meals =
  timed buffs (stamina/warmth), never required for main quests, never a
  silence counter (potion cleanse stays Priya's system).
- **Boat:** present, moored, **locked in v20** with Dot line: "Boat's
  ready when the route is, love. Fog's still got the water." Unlock is an
  Act I decision, not a v20 grind gate.
- **Trade:** surplus fish ↔ Timber/Kindling at fixed fair rates. No
  currency inflation, no haggling mini-game; Dot is a neighbour, not a shop UI
  with a face.

---

## 3. Helper stations — template for all, build for Dot

One system, table-driven. A station is **a person at work in a freed place**,
not a vending machine: it only exists where liberation is FREED (§5), the
helper must have chosen to join (rescue → offer → they choose → settle),
and the station's first line after activation is unmistakably local.

```js
station: {
  id: "dot-station", helperId: "dot-dover", zoneId: "zone1",
  requires: { liberation: "FREED", helperRecruited: true, houseStageMin: 2 },
  functions: ["fishing", "cooking", "boat-locked", "trade"],
  voice: { region: "sussex-coast", address: "love", register: "dry-warm",
           dialectDensity: 0.2, seriousPlain: true },
  liberationSound: "pier-bell-and-gulls",
  idleLines: [...], contextualLines: [...], // tagged beat: serious|normal
  cooldowns: { idlePerVisit: 1, contextualPerDay: 1 }
}
```

| Helper (place-named, home voice travels) | Station | Unlocks | Act | v20 status |
|---|---|---|---|---|
| **Dot Dover** — fisher, Sussex "love" | Net shop / Stade | Fishing, cooking, boat (later), trade | Prologue/I | **Build** |
| Sal Whitby — builder, Northern plain | Yard / workshop | Advanced building, barricade tiers, demolish (camp quest) | I | Table row only |
| Priya York — carer/alchemist, Yorkshire "love" | Remedy room | Potions, remedies, silence-cleanse supply | I | Table row only |
| Old Ken Kenilworth — lore/maps, Shires "mate" | Map table / archive corner | Lore codex, route maps, Mandator history | I | Table row only |
| Jess Carlisle — rail engineer, Northern practical | Junction / signal box | Traversal, supply line, London line (Act III/IV) | II/III | Table row only |
| Tomos Swansea — farmer, Welsh "bach", *cwtch* | Farm / valley store | Food, harvest, win-back-by-feeding | II | Table row only |
| Finn Oban — bard, warmth, song | Hearth / market pitch | Buffs, songs mayors fear, liberation sound layer | II (earlier per breakdown rec.) | Table row only |
| Ruth Kendal — hunter/scout, plainest serious lines | Lookout / bothy | Scout routes, fog warnings, whisper arc | III | Table row only |

**Station rules (all helpers)**
- Station inactive in GREY/CONTESTED areas: helper waits at Broken House
  street or their rescue site with one plain line ("Not settling in fog,
  love. Free it first — I'll bring the kettle."). Never a grey-area shop.
- If an area is re-contested (post-game incursions, later), station pauses,
  helper shelters at house — helpers are never hostages to a timer in v20.
- Idle/contextual lines: max 1 idle per visit, contextual beats idle,
  serious beats suppress all idle/taunt lines in earshot. Lines append to
  dialogue queue; station UI never overwrites a quest line.
- Class synergy is flavour, never a lock: Street Medic at Priya's station,
  Boffin at Sal/Jess, etc. get one acknowledgement line. No quest may
  require a class, a station function, or skills 2–3.
- Each station adds its region's liberation sound as a quiet ambient layer
  in its freed area (Dot: bell/gulls; Finn later: song; Tomos: valley
  birdsong/chapel distance). Britain gathering should *sound* like Britain
  gathering — one layer per station, volume-capped, off in serious beats.

---

## 4. Mandate sign destructibles — voice

Signs are the Mandate's voice at street level: **placeless, procedural,
no person in the sentence, region: null.** Breaking one is satire with
teeth aimed at power — never at the Compliant who queued under it.
Target the procedure, not the victims; no joke on the wound.

### 4.1 Sign types (Zone 1 set; reskin by zone, same voice everywhere)

| Sign | Text on sign (officialese) | On break: sound/whisper | Material |
|---|---|---|---|
| Compliance Notice | "COMPLIANCE WILL BE FACILITATED" | Stamp thud; whisper fragment: "…facilitated… facilitated…" | 1 Timber, 1 Kindling (paper) |
| Queue Point | "QUEUE HERE. TUESDAY." | No whisper (Compliant-adjacent — serious-adjacent, plain). Paper tear only. | 1 Kindling |
| Dispersal Order | "SEAFRONT CONGREGATION IS NOT AN APPROVED ACTIVITY" | Whisper: "…not approved… not approved, love…" *(borrowed neighbour word = horror echo)* | 1 Timber |
| Approved Future | "ONE TOWN. ONE VISION. ONE APPROVED FUTURE." *(mayor-performative variant)* | Distant tannoy squeal, cut off mid-slogan | 1 Timber, 1 Scrap |
| Form Direction | "FORM 27B →" *(arrow to nowhere; canon spelling, no hyphen)* | Stamp thud ×2; whisper: "…sign here… sign here…" | 1 Kindling |
| Silence Notice *(near Canceller areas only, later acts)* | "UNAPPROVED VOICES WILL BE CANCELLED" | **No whisper. Silence.** Then gulls, if freed nearby. | 1 Scrap |

### 4.2 Rules
- **Voice tiering:** sign text = officials administer; break-whisper = Woke
  Zombie fragment tier (borrowed phrases, never full-sentence taunts);
  survivor quip = dry-warm, **cooldown-gated** (max 1 per area per visit,
  never in serious beats, never about Compliant/zombies as people).
  Example quips (Dot/hero, rotating): Hero: "Filed under: firewood."
  Dot: "Timber's timber, whatever it said." Hero: "Noted. And binned."
- **Mechanics:** 2–3 hits any class/main weapon (main weapon never locked,
  silence fairness irrelevant — signs don't cast); Boffin gadget one-shots
  as flavour; Scrapper reach, Breakwater slam, Street Medic Defib-spark
  all valid. No sign requires skills 2–3. Signs never damage, summon or
  silence the player — they are destructibles, not traps wearing lore.
- **Placement:** grey/contested streets, junctions, queue points, mayor
  sightlines. **Never** in freed areas (freed streets have neighbours'
  hand-painted signs instead — same prop slot, local words: "KETTLE'S ON",
  "MIND THE SHINGLE", "BELL RINGS AT DUSK"). The prop swap *is* liberation
  made visible at eye level.
- **Respawn/anti-farm:** signs respawn only while their area is GREY
  (overnight re-posting by officials — one distant stamp sound at dawn,
  no cutscene); CONTESTED = half respawn; FREED = never. Materials from
  signs are capped per area per day so repair stages (§1) can't be farmed
  from one street, and sign-breaking alone can never liberate (§5 cap).
- **Accessibility/readability:** sign text is real readable text (not
  texture-only), high-contrast, ≤6 words, no phonetic spelling. Read-aloud
  test: cover the names — official line could be anywhere in Britain;
  neighbour line could only be here. That's the system working.

```js
sign: {
  id, zoneId, type: "compliance|queue|dispersal|future|form|silence",
  text, whisper: "…facilitated…" | null, beat: "normal|serious-adjacent",
  hp: 2, drops: { timber: 1, kindling: 1 },
  respawn: "grey-only", liberationMicro: 0.01 // capped, see §5
}
```

---

## 5. Liberation ties — how sandbox-lite feeds GREY → CONTESTED → FREED

Per-area only, never global. One 0..1 liberation value per area drives
grade/lamps/variants, persisted in save. Next area stays grey until freed.
Sandbox-lite actions **contribute and confirm** liberation; they never
replace the story act of freeing a place (rescue, Beacon, mayor, queue
walk-out, townsfolk choosing).

| Action | Liberation effect | Gate / cap |
|---|---|---|
| Break Mandate signs | +0.01 each | **Capped at 0.15 total per area.** Smashing paperwork is defiance, not liberation. Cannot cross CONTESTED threshold alone. |
| Clear area threat / story beat (rescue, Beacon, boss, Queue) | Sets CONTESTED → FREED threshold crossing | The only way across. Story frees; sandbox confirms. |
| Dot rescued + settles | Enables station (§2/§3) in freed area | Station requires FREED; settling itself doesn't free the area. |
| Dot's Bell rung | Liberation sound + first-local-line payoff; +0.05 "remembered" | Once only; serious beat; cannot be farmed or repeated for value. |
| House repair Stages 1–2 | No area liberation change | Home first ≠ street freed. Lit window in grey street (§1). |
| House Stage 3 (lamp) | Requires first street FREED; then night safe radius | Repair *follows* liberation here — sequence teaches the loop. |
| House Stage 4 + barricade slots | Barricades only placeable in FREED areas; +0.02 each, capped 0.06 | Defence of what's freed, never a grey-area turret crawl. |
| Neighbour signs replace Mandate signs | Visual only (prop swap on FREED) | The eye-level proof; no number attached. |
| Helper station active | Ambient liberation-sound layer; idle lines local | Pauses if re-contested (post-game, later); helper shelters, never lost. |

**Thresholds (proposal, tune on phone):** GREY 0–0.34 · CONTESTED 0.35–0.84
(colour bleeds at edges, lamps flicker, half sign respawn) · FREED ≥0.85
(full colour that area only, lamps/windows/banners, safe spawns, station
allowed, no sign respawn). Story beat must supply the final crossing —
if sandbox caps leave an area at 0.84, the game says so plainly through a
neighbour line ("Nearly ours, love. One more push — the real one."), never
a silent grind wall.

**Save fields (additive, versioned):**
```js
save.v20 = {
  house: { stage, stageProgress, props, slots },
  stations: { "dot-station": { active, idleIndex, lastContextualDay } },
  signs: { [signId]: { brokenDay, respawned } },
  liberation: { [zoneId]: 0..1, signMicroCapped: { [zoneId]: 0..0.15 } },
  materials: { timber, kindling, scrap, canvas, lampOil }
}
```
Old saves load with v20 defaults (house Stage 0/1 by prologue flag, signs
unbroken, liberation from existing flags). No save may lose a recruited
helper, a freed area or a house stage to a version bump.

---

## 6. Open decisions for Neil (not resolved here)

1. **Dot rescue/station site:** Old Town (canon) vs Pier (current build) —
   station follows the rescue site; spec works either way, dialogue
   references ("down the front", Stade) fit both. **Recommend:** keep build
   site for v20, note canon divergence for Act I ruling.
2. **Boat unlock timing:** Act I route (Pevensey/Rye) vs earlier harbour
   loop. **Recommend:** Act I — boat as route reward, not v20 taxi.
3. **Painted-door colour choice (Stage 5):** 3 muted options vs free
   picker. **Recommend:** 3 options, Act I, keeps grade art-directed.
4. **Sign quip frequency:** 1/area/visit (spec) vs 1/day. **Recommend:**
   spec — satire teeth, cooldown prevents curdling.
5. **Finn earlier (Act II)** so songs mark liberations — already in
   breakdown recommendations; station table assumes it, build doesn't
   depend on it.

---

## 7. Acceptance checks (phone, before v20 is called done)

- [ ] Prologue → Stage 1 completable with Zone 1 materials, no farming,
      no sign-cap shortfall (count the timber).
- [ ] Dot rescue → settle → station active only in FREED area; grey-area
      attempt gives plain line, not a shop.
- [ ] Dot's Bell: serious/plain, no quip/taunt/dialect colour, bell+gulls
      payoff, first freed line unmistakably Sussex.
- [ ] Signs: readable text, whisper tier correct, Queue/Silence signs
      plain/silent, respawn grey-only, freed streets show neighbour signs.
- [ ] Liberation: sign cap 0.15 verified — area cannot free by smashing
      alone; colour returns that area only, next street stays grey.
- [ ] House Stages 1–4 visuals + lines fire once, props persist, save/
      reload mid-stage keeps deposits; old save loads with defaults.
- [ ] Dialogue queue appends (station/idle never overwrites quest line);
      idle ≤1/visit; contextual cooldowns hold.
- [ ] Every class solo-completes all v20 content with main weapon +
      main ability only; silence fairness untouched.
- [ ] Read-aloud test (§4.2) + screenshot test: lit window in grey street
      reads instantly; freed street sounds like St Leonards.
- [ ] Neil reads Dot's lines aloud — any line that sounds wrong in his
      ear gets cut, no argument. Boss has final word.

**Bottom line:** v20 sandbox-lite = repair one house in stages that mean
something, settle Dot where the bell can be heard, smash the paperwork
that filed Britain — and let colour, sound and neighbours' handwriting
prove, street by street, that volunteering works. £0, canon untouched,
nothing built until Neil approves.
