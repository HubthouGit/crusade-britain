# Resistance Progression — Earning the Rota

**Status:** Proposal only. Canon locked; Neil decides. £0. No game files edited.
**Brief from Neil (2026-12-30):** the resistance should progress throughout the game. At the start not many people are in your favour — a little hostile until you earn it. There must be signals for people you can talk to who can help, and you can sway them into the gang — the British resistance.
**Builds on:** `RESISTANCE_IDENTITY.md` (Beacon Rota / Lampkeepers, lit-window glyph, chalk marks, armband), `NPC_CUTSCENE.md` (Talk Screen, 2–3 choices), `WORLD_ARCHITECTURE.md` (per-area grey → contested → freed), `LOCAL_VOICE_LANDMARKS.md`, `V19_QUEST_SPEC.md` (Dot's Bell → Form 27B → The Queue).

---

## 1. Head-developer verdict first

**Yes — and the key is that trust is local, earned in public, and never bought.**

The hero starts as a stranger with a flame in a town that has learned that strangers get people filed. Most neighbours are not villains and not waiting to be rescued; they are frightened, compliant, or protecting their own. The resistance is not a faction you join in a menu. It is a rota you are gradually trusted to take a turn on, street by street.

Three rules make Neil's idea work without breaking canon:

1. **Trust is per area, not global.** Freeing Grand Parade does not make Hastings Old Town love you. Reputation travels as rumour — a head start, never a pass. This matches liberation: colour returns to that area only; so does confidence.
2. **Hostile means human, not enemy.** Early hostility is doors closing, curtains twitching, a shopkeeper serving the official first, someone telling you to move on before you bring trouble. It is never random NPC combat, never a punishment stat, and it always has a readable reason the player can fix.
3. **Swaying is consent, not conversion.** You do not talk people into the gang with a charisma dice roll. You do a useful thing, you keep a promise, you respect a no — and then they choose a turn. That is the whole thesis of the game (nobody anointed them; they volunteered) turned into a system.

> **The Mandate files people. The resistance keeps a rota — and a rota is earned one turn at a time.**

---

## 2. The five stages (per person, per area)

Every named NPC and every area's crowd sits somewhere on one ladder. Individuals move at their own speed; the area average sets the street's mood.

| Stage | Name in data | How they behave | What the player sees |
|---|---|---|---|
| 0 | **Hostile** | Actively want you gone. Warn officials, close shutters, refuse trade, spread the word you're trouble. | Shuttered-window chalk, doors shut as you pass, no talk prompt except a warning line, prices refused (not raised — refused). |
| 1 | **Wary** | Watching. Will talk briefly, won't help, won't be seen with you. | Curtain twitch, one-line barks, talk prompt with short bubble dialogue, chalk marks ankle-height. |
| 2 | **Neutral** | Fair dealing. Trade, directions, small talk. Not risking anything for you yet. | Normal shop/station access, rumour lines, lit-window marks appear near their door. |
| 3 | **Helper** | Helps in small, deniable ways: a shortcut, a warning, a kettle, a stored potion, looking the other way. | Helper station or service unlocks, chalk arrow marks, phone contact added (greyed — "no signal yet" in grey areas). |
| 4 | **Lampkeeper** | On the rota. Wears the armband openly where it's safe, tends a node, recruits others, carries a Flame in the finale. | Armband on, name on the noticeboard rota, full helper AI (follow/escort/fight where designed), lit window at eye height. |

**Movement rules**

- Nobody jumps more than one stage from a single conversation. Words open doors; deeds walk through them.
- Stage is **sticky downward only for betrayal** (see §7) — ordinary mistakes, declining a quest, or leaving town never demote anyone. No reputation grind anxiety.
- Named helpers (Dot and the place-named cast) start at Wary or Neutral with a personal reason, never Hostile — canon people are heroes, and the player must always have someone to talk to. The *street around them* can be Hostile.
- Compliant people are not on this ladder. They are victims to walk out (The Queue), never swayed, never hostile, never targets.
- Officials and mayors are not on this ladder either. Defectors (Form 27B Binder) cross over by a scripted act, then enter at Helper with a debt to work off — taking a turn, not swearing an oath.

---

## 3. Area trust (the street's mood)

Each liberation area carries a **trust value 0–100** beside its liberation state (grey / contested / freed). Liberation is about the Mandate's grip; trust is about the neighbours' nerve. They rise together but are not the same number.

| Area trust | Street mood | Ambient behaviour |
|---|---|---|
| 0–19 | **Filed** | Shutters, silence, queue murmur. Chalk marks hidden or shuttered. No ambient talk prompts. |
| 20–39 | **Watching** | Curtains, barks, one brave shopkeeper. Marks ankle-height. |
| 40–59 | **Thawing** | Doors open, rumours, children (where appropriate) point at the hero. Marks at knee height. |
| 60–79 | **With you** | Helpers visible, noticeboard appears, lamps in windows count up. Marks at eye height, gaining colour. |
| 80–100 | **On the rota** | Armbands worn openly, rota board full, freed-area dressing complete, phone signal strong. |

**What moves area trust (all public, all readable)**

- Completing a local quest: **+15** (main) / **+6** (side favour).
- Liberating the area (grey → freed): **+20**, applied over the colour-return ripple so the street visibly thaws as colour lands.
- Recruiting a named helper who settles there: **+10**.
- Walking Compliant people out unharmed: **+8** (The Queue is a trust event, not just a quest).
- Repairing something visible (Broken House stage, barricade that held, node online): **+4** each, capped per area.
- Respecting a refusal in dialogue (choosing the polite exit): **+2** — small, deliberate, teaches the thesis.
- Rumour from a neighbouring freed area: starting trust in a new area = **10 + (highest adjacent freed area trust ÷ 5)**, capped at 30. Word travels; it never does the work for you.

**What never moves trust:** killing shamblers in private, grinding loot, paying gold, repeating the same favour, or any timed/real-world waiting. If the street didn't see it or hear of it from someone it trusts, it didn't happen.

**Starting position (Zone 1):** Norman Road starts Filed (~10) — the hero is a local, but a local who left the house with a flame is still trouble. Dot starts Wary personally; her recruitment is the first public proof. Grand Parade thaws through Dot's Bell, Warrior Square through The Queue. By Zone 1's end the player has *felt* the ladder once, so every later town can start colder and mean it.

---

## 4. Signals — reading who can be talked to

Neil's requirement: there must be signals for people you can talk to who can help. Signals must be diegetic first (the world tells you), UI second (the phone confirms), and never colour-only.

### 4.1 In-world signals (primary)

| Signal | Meaning | Stage it suggests |
|---|---|---|
| Lamp moved to the other side of a window | "Safe to knock" (recognition sign) | Helper+ |
| Lit-window chalk, ankle-height | Someone here helps, quietly | Wary–Helper (grey area) |
| Lit-window chalk, eye-height, coloured | Open helper station | Helper–Lampkeeper (freed area) |
| Kettle-steam chalk (three lines) | Supplies / charging / food | Neutral+ trader or host |
| Curtain held open a beat too long | Watching you, deciding | Wary — talk prompt available, short |
| Doorstep chalk line | This house has chosen | Lampkeeper household |
| Shuttered-window chalk | Watched / burned — do not knock | Hostile street or patrol route |
| Armband in hand, not worn | On the rota, not safe here yet | Lampkeeper in a grey area |
| Two taps on a pipe, answered by one | Recognition, come closer | Helper rendezvous |
| "Kettle's on" / "Kettle's cold" | Safe to talk / not here, not now | Helper / unavailable (never a lie in serious beats) |

### 4.2 UI signals (secondary, decluttered)

- **Talk prompt** appears only within interact range and only for people who will actually talk. Hostile NPCs get no prompt — their warning bark *is* the signal, and the absence teaches faster than a red icon.
- **Minimap:** lit-window pin = helper/safe, shuttered pin = watched danger (per Resistance Identity §9). Pins appear only for people/places the player has actually met or been told about — no omniscient map of friends.
- **Beacon Phone contacts:** a person appears when met; their entry shows stage in plain words ("Dot Dover — Lampkeeper, Grand Parade"), never a numeric score. Grey-area contacts show "No signal — Mandate interference" until the node is up, tying trust to the Hybrid Signal Beacon.
- **Noticeboard rota:** in freed areas, names appear on the board as people join. The board is the progress screen; the player reads it in the world, not in a menu.
- **Accessibility:** every signal has a shape/text equivalent; chalk marks have optional phone-map equivalents; captions for bell/knock/tap cues; stage is never conveyed by colour alone.

### 4.3 Teaching the signals

Dot teaches three marks in Zone 1 (lit window, shuttered window, kettle-steam) in dialogue, in the world, while they matter. The rest are learned by finding them, with a Beacon Phone codex page that fills in as marks are first understood. No tutorial pop-up wall; the street is the tutorial.

---

## 5. Swaying people — dialogue choices that earn it

Swaying uses the existing Talk Screen for named people (one face, one voice, 2–3 big choices) and in-world bubbles for street NPCs. Choices are data-driven effects on quest/trust plumbing; declining never deletes a quest; no timed choices ever; choices never make the hero cruel to a helper.

### 5.1 The three-beat sway pattern

Every swayable named NPC follows the same honest shape, written differently per person and place:

1. **The reason.** They tell you (or show you) why they're hostile/wary — a filed brother, a taxed node, a mayor's threat, a bell requisitioned. This is local voice and artefact-chain territory, not a generic "prove yourself."
2. **The turn.** A concrete, doable thing that addresses *that* reason: recover the bell, stamp the form VOID, walk the queue out, repair the node, stand lookout while they take their turn. Sometimes the turn is simply leaving when asked and coming back tomorrow (in story time, never real time).
3. **The choice.** They choose. The player picks how to receive it — accept the armband, ask what they need, or say "your light, your turn" and let them set terms. All three are valid; the world reacts in dressing and dialogue, not in a better/worse stat.

### 5.2 Choice types (extends NPC_CUTSCENE choice table)

| Choice kind | Example | Effect |
|---|---|---|
| `listen` | "Tell me what happened here." | Unlocks the reason; required before sway can progress. Listening is a mechanic. |
| `offer` | "I'll ring it myself. You watch the door." | Starts the turn (quest/favour) with terms the NPC set. |
| `respect_no` | "Fair enough. Kettle's cold, I get it." | Polite exit, +2 area trust, door stays open later. Never a fail state. |
| `ask` | "What would it take?" | Info loop; NPC names their turn plainly. No guessing games. |
| `vouch` | (A Lampkeeper present) Dot: "He's with me, love." | One-stage head start for this conversation only; vouching spends the voucher's standing, so it is scripted, never spammable. |
| `decline` | "Not yet." | Quest stays available, marker remains. |

**Hard rules**

- No charisma stat, no dice, no percentage chances, no "persuasion failed, reload" — if the player did the turn, the person can still say no for a story reason, and that no is respected and later revisitable.
- No bribery path. Gold buys potions and scrap, never people. (A quartermaster may refuse your gold until Neutral — the refusal is the lesson.)
- Swaying never requires skills 2–3, combat performance, or silence-caster survival. A player who walks every queue out and never fights well can still fill a rota.
- Serious beats stay plain and unswayable: grief, Mags, the two cups. Some people join because of what happened, not because of a choice menu.

### 5.3 Street-level swaying (unnamed NPCs)

Crowd NPCs move with area trust (§3) rather than individual quests: barks warm up, doors open, a lookout starts chalking patrol marks, a host puts chairs out. A few named-but-minor street NPCs per area (shopkeeper, lookout, fixer) have one favour each and a bubble-dialogue sway, so the ladder is visible between main quests.

---

## 6. Quests and progression arc across the game

The resistance grows in shape, not just numbers, act by act. Each act adds a new *kind* of trust problem so the system never becomes a repeated meter.

| Act | Resistance state | New trust problem | Payoff |
|---|---|---|---|
| **Prologue / Zone 1** | One local, one flame, Dot. Street Filed. | Earning the first street: Dot's Bell, Form 27B defector, The Queue. | Hero gets the armband (Dot ties it badly). Grand Parade thaws. |
| **Act I (South Coast)** | A rota of neighbours; Hastings Old Town starts colder than St Leonards ended. | Rumour vs reality: they have heard of you and half of it is wrong. Mayor's chain, harbour people, tide logic. | First Town Beacon lit by locals taking turns; Dot's canon rescue re-homed here. |
| **Act II (Shires/Midlands)** | Network: runners between towns, nodes relaying. | A mayor who *chose* the Mandate and a town that agrees with him — swaying means argument, playable, mayor wins facts ~70% and loses on consent. | First town that joins by vote/rota board, not rescue. Cancellers try to file the rota itself. |
| **Act III (Wales/North/Scotland)** | Oldest Beacon; Ken's history; places with their own older networks. | You are the outsider now. Local voice is the gate: listen first, marks differ, Edinburgh tenements keep their own counsel. | Resistance stops being "yours" — towns lend *you* Lampkeepers. |
| **Act IV (London)** | Survivors carry Flames to the Great Beacon. | The Prime Mandator offers the final sway in reverse: quiet, safety, everyone filed and calm. | The rota answers by turning up. Final signal is people, not infrastructure; two cups, lamp in window. |

**Recruitment cadence:** one named helper per liberation area as the anchor (canon place-named cast first), plus 2–4 street-level helpers, plus crowd thaw. A full rota board by Act II, a network by Act III, a procession by Act IV. The player should be able to point at any lit window in a freed street and know whose turn it is.

**Artefact tie:** each major artefact (redacted authoriser → Mayor's chain → harvest tags → Pevensey signature → ledger → Caseworker's file → oldest Beacon register → original order VOID) is also a trust key somewhere: evidence sways the sceptical in a way speeches cannot. Showing the right paper to the right person is a `listen`-gated choice, never an inventory-guessing puzzle.

---

## 7. Losing trust — betrayal, not friction

Trust only falls for acts the story names as betrayal, each scripted and warned:

- Handing a helper's name/mark to an official or mayor (a choice the game labels plainly before it is taken).
- Lighting a Beacon over a town's stated refusal — liberation without consent is the Mandate's move, and the rota will say so.
- Forged chalk marks: when a mayor/Caseworker forges a lit window, that is a story event the player investigates, not random punishment; area trust dips until the forgery is exposed, then rises past where it was.

Consequences are social, never statistical: doors close, a station goes quiet, Dot has words with you. Recovery is always possible through a named turn. There is no fail state, no locked ending, no permanently hostile town — the game is about earning people back, including after mistakes.

---

## 8. Fairness and accessibility

- **Silence fairness untouched:** trust never alters combat stats, telegraphs, or the silence rules (0 HP, main weapon/ability never locked, skills 2–3 only, dodgeable ring, potion cleanse). A hostile street never spawns extra casters; a friendly one never removes a designed encounter.
- **No soft-locks:** every sway has a `respect_no` exit and a later route back; main-quest helpers cannot be permanently refused; declining never deletes a quest.
- **No grind:** trust sources are finite, authored, and capped per area; repeatable favours give loot/rumours, not trust.
- **Readable:** stage shown in plain words on the phone, mood shown in the street; no hidden numbers the player must optimise.
- **Accessible:** signals never colour-only; captions for audio cues; choices ≤48 characters, big thumb buttons; hints free; assist/skip for any trust-gated puzzle (per PUZZLES fairness rules).
- **Performance:** trust is a handful of integers in zone/NPC data, evaluated on quest events, not per frame. Ambient crowd behaviour swaps bark/dressing sets by mood band. No new draw-call class; chalk/armband/noticeboard assets already specced in Resistance Identity §9.

---

## 9. Data and implementation sketch (£0)

```text
area:  { id, liberation: grey|contested|freed, trust: 0..100, mood_band derived }
npc:   { id, area, stage: hostile|wary|neutral|helper|lampkeeper,
         reason_id, turn_quest_id, rota_job, signal_set }
event: trust_delta(area, amount, source)  // authored sources only, capped
```

- Save: versioned, validated, beside existing liberation/quest state; stage and trust persist per area; re-entering a freed area keeps its warmth, entering a new area starts cold with rumour applied once.
- Talk Screen renders choices; quest/trust plumbing owns effects (per NPC_CUTSCENE architecture). Choice history stored for phone Codex recap.
- Phone contacts group "Beacon Rota" lists met people by stage in plain words; signal availability mirrors current-area liberation, not max across areas.
- QA gates: Zone 1 full ladder walk (Filed → On the rota) headless + Neil phone verdict; decline/respect-no paths never soft-lock; betrayal paths warned and recoverable; HUD-hidden screenshot of a thawing street reads as "these people are deciding about me" without UI.

**Implementation order:** (1) data + Zone 1 trust values wired to existing three quests; (2) signals pass (chalk heights, curtain/door states, talk-prompt gating); (3) Dot sway three-beat as proof; (4) street-level favours; (5) phone contacts/rota board; (6) Hastings Old Town colder start as the Act I proof that the system travels.

---

## 10. Decisions for Neil

1. **Ladder names:** Hostile → Wary → Neutral → Helper → Lampkeeper (recommended) — or plainer words for the phone?
2. **Hostile streets:** doors/shutters/refusals only (recommended), or should a hostile crowd ever physically block a route until swayed?
3. **Armband moment:** Dot ties the hero's on after Dot's Bell (recommended) — or earned later, at the first Town Beacon?
4. **Rumour head start:** new areas start slightly warmer as word spreads (recommended, capped) — or every town stone cold?
5. **Betrayal paths:** include the warned, recoverable betrayal choices (recommended) — or keep the hero incapable of betraying the rota?
6. **First proof:** Zone 1 trust pass wired to Dot's Bell / Form 27B / The Queue as the next build slice?

Until Neil rules, this document is proposal only. Canon — storyline, place-named helpers, grey→colour per area, Beacon Flame, Hybrid Signal Beacon, silence fairness — is untouched.
