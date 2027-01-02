# Crusade Britain — PUZZLES.md

**Status:** Research / pick-and-choose menu for Neil (boss, final word). No game files edited.
**Date:** 2026-12-30
**Constraint:** £0, original puzzles only, phone-first (reference phone landscape), canon locked.
**Tone:** Gritty dark, satirical teeth, cinematic, sharp jokes, some seriousness.

> Core idea: **Grey areas puzzle like forms. Freed areas puzzle like neighbours.**
> Mandate puzzles are about permission, queues, stamps and compliance.
> Beacon puzzles are about signal, light, sound, place and people helping each other.

---

## 1. Puzzle design rules (apply to every puzzle below)

### Fairness invariants — never break these
1. **No puzzle ever requires skills 2–3.** Silence locks only skills 2–3 for 2.0s; main weapon, main spell/skill 1, movement and potion always work. A puzzle that needs a locked skill is a bug, not a challenge.
2. **No timed failure that deletes progress.** Timers may reset a mechanism, never a quest. Declining / failing never deletes a quest.
3. **No soft-locks.** Every puzzle state is resettable in-world (lever, bell, phone “Reset mechanism”), and quest-critical items cannot be dropped, sold, barricaded in, or destroyed.
4. **Telegraphs stay honest.** Any hazard ring, beam, falling object or silence-style telegraph shows its true radius, with escape space ≥ the silence standard (walk out in 0.9s).
5. **Clues are in the world first, phone second.** Signage, NPC line, landmark, sound or light shows the answer; the Beacon Phone can repeat the clue, never be the only source.
6. **Three hint tiers, free:** (1) NPC/ambient hint after 60s stuck, (2) phone hint button, (3) “Show me” ghost marker. No hint costs gold, XP or dignity.
7. **Combat pauses or clears first.** Talk Screen / puzzle screen is single pause owner like the phone; enemies, telegraphs and silence countdown freeze. No puzzle input while a hostile has aggro/line of sight, except scripted-safe scenes.
8. **Difficulty scales help, not content.** Easy = more hints, slower mechanisms, wider timing windows. Same story, loot and liberation on every difficulty and every device tier (Potato → Ultra PC).

### Accessibility defaults
- Colour is never the only signal: pair colour with shape, icon, label, sound or position (colour-blind safe stamps already specced).
- Audio puzzles always have a visual equivalent (waveform, flashing ring, caption: `[bell: low–high–low]`).
- No rapid tapping, no multi-touch chords, no precise drag. Tap, hold, joystick-walk and one big interact button cover everything below.
- Text scaling, captions, reduced motion, left-handed mirror and “Puzzle assist” setting (auto-hint / skip after 3 attempts on non-story puzzles) in phone Settings.
- Reading load capped: puzzle text ≤ 48 characters per choice/button, plain English, local voice in flavour lines only — never phonetic spelling soup.

### Phone controls vocabulary (reuse, don't invent per puzzle)
| Input | Use |
|---|---|
| Joystick walk | Move hero / push object / stand on plate |
| Big interact (E) | Talk, pull, ring, stamp, light, open |
| Tap target | Select node, sign, letter, app, map pin |
| Hold interact | Charge Beacon, hold door, wind mechanism |
| Drag (slow, large targets only) | Slide barricade, rotate mirror/mast, sort forms |
| Phone apps | Evidence cards, map, quest log, settings, hint |

### Difficulty scale used below
- **★☆☆** Teach / story beat — 30–90 seconds, one idea.
- **★★☆** Standard — 2–5 minutes, two ideas combined.
- **★★★** Optional / late — 5–10 minutes, mastery, never blocks main quest without assist/skip.

### Ranking method
Ranked by: (1) fits canon/place, (2) phone-readable at 740×360, (3) reuses existing systems (quests, sandbox-lite, phone, liberation, helper AI, audio), (4) £0 implementation cost in sessions, (5) co-op potential without redesign.

---

## 2. Top 12 — recommended first picks for Neil

| Rank | Puzzle | Why first | Difficulty | Reuses |
|---|---|---|---|---|
| 1 | **Signal Relay** (§3.1) | The Hybrid Signal Beacon *is* the game; teaches liberation | ★☆☆ | Beacon, phone signal, liberation |
| 2 | **Form 27B Sorting Office** (§4.1) | Mandate satire in one screen; artefact evidence | ★☆☆ | Phone, artefacts, Form 27B |
| 3 | **Dot's Bell Echo** (§3.2) | Audio + visual, Dot, harbour identity | ★☆☆ | Audio module, Dot, Stade |
| 4 | **Queue Order** (§6.1) | The Queue, but playable and kind | ★☆☆ | Helper/queue AI, bandstand |
| 5 | **Lamp-to-Lamp** (§3.3) | Liberation spreading visibly down a wet street | ★★☆ | Mesh lampposts, liberation ripple |
| 6 | **Twitten Shortcut** (§5.1) | Hastings place-authenticity you solve by walking | ★★☆ | Old Town layout, minimap toggle |
| 7 | **Stamp the Mayor's Chain** (§4.2) | Artefact reveal chain as a puzzle | ★★☆ | Evidence cards, mayor arc |
| 8 | **Barricade Bridge** (§8.1) | Sandbox-lite becomes problem-solving | ★★☆ | Barricades, scrap, destructibles |
| 9 | **Tide Table** (§5.2) | Real seaside logic, day/night + real clock tie | ★★☆ | Day/night, beach, groynes |
| 10 | **Chalk Mark Trail** (§6.2) | Resistance identity, exploration without markers | ★☆☆ | Resistance marks, helpers |
| 11 | **Silence Bells** (§10.1) | Turns the fairest mechanic into a boss puzzle | ★★★ | Silence telegraphs, bells |
| 12 | **Great Beacon Circuit** (§3.6) | Finale: every helper, every signal, one circuit | ★★★ | All helpers, London, ending |

---

## 3. Beacon / Signal puzzles

### 3.1 Signal Relay — ★☆☆ — Rank 1
- **Hook:** Street Node is dead (dull red blink, phone: “No signal — Mandate interference”). Carry the Flame lantern from the Broken House, uncover it at the mast, then align three antenna panels so the signal rings reach the next lamp.
- **Mechanic:** Tap a panel to rotate it 45°; amber ring shows where signal lands. Correct alignment = LED ring fills, lamps answer street by street, phone buzzes Beacon 4G, FREED stamp.
- **Controls:** Walk + interact + tap panels. No timer.
- **Quest integration:** Zone 1 tutorial for Hybrid Signal Beacon; repeatable variant per town (harbour mast, bandstand array, tenement roof node).
- **Co-op:** One player holds lantern (light radius), other aligns panels. Solo: lantern sits in cradle.
- **Accessibility:** Alignment also shown by rising tone + ring shape closing; panels snap, never pixel-perfect.

### 3.2 Dot's Bell Echo — ★☆☆ — Rank 3
- **Hook:** Fog on the Stade. Dot rings her husband's boat bell; answer from the harbour mast in the same pattern so boats (and the Compliant ferry queue) find home.
- **Mechanic:** Listen/watch 3–5 bell notes (low/high shown as ring size + caption), tap bell / rope in same order. Wrong note = Dot, dry: “Again, love. Fog's not going anywhere.”
- **Controls:** Two big tap targets (small bell / big bell).
- **Quest integration:** Dot's Bell turn-in variant; later, bell motif (D–F–A–G–F–E–D) becomes a code elsewhere.
- **Co-op:** Call-and-response between two players' bells.
- **Accessibility:** Visual rings + captions mandatory; pattern length scales with difficulty, never speed.

### 3.3 Lamp-to-Lamp — ★★☆ — Rank 5
- **Hook:** A grey street's mesh lampposts are out of sequence. Light them in the order the old lamplighter's chalk numbers suggest — but the Mandate has renumbered half of them.
- **Mechanic:** Walk the street, interact to light; correct next lamp hums and glows faintly when near. Wrong lamp goes out and its neighbour flickers a hint. Liberation ripple stops exactly at the next grey street.
- **Controls:** Joystick + interact only.
- **Quest integration:** Liberation sub-area puzzle (Norman Road, George Street); teaches per-area colour.
- **Co-op:** Split the street; lamps lit by either player count, order shared.

### 3.4 Window Lamp Windows — ★☆☆
- **Hook:** Freed homes answer the Beacon with lit windows — except three houses where someone is signalling in an old pattern.
- **Mechanic:** Watch lit/unlit windows across a terrace; tap the three houses whose pattern matches Mags' lamp-in-the-window code from the phone evidence card.
- **Integration:** Broken House repair stages / helper recruitment; pays off ending image early.
- **Accessibility:** Patterns differ by shape/position, not colour alone; replay button unlimited.

### 3.5 Mast Shadow Sundial — ★★☆
- **Hook:** The Town Beacon mast shadow must fall on the bandstand marker at a specific real time of day.
- **Mechanic:** Rotate a reflector / open shutters; use phone clock + day/night override (never wait real hours — Settings time control counts, fairness rule: no real-time waiting gates).
- **Integration:** Warrior Square; teaches day/night system.
- **Co-op:** One reads phone clock/shadow, other turns reflector.

### 3.6 Great Beacon Circuit — ★★★ — Rank 12 (finale)
- **Hook:** London. Survivors carry Flames to the reclaimed signal tower; the circuit only closes when every helper's node is live in the right order — Dot, Sal, Priya, Ken, Jess, Tomos, Finn, Ruth.
- **Mechanic:** Multi-stage relay combining Signal Relay + Bell Echo + Lamp-to-Lamp, each stage owned by a helper with a line of local voice. Final signal is people, not infrastructure.
- **Integration:** Act IV finale, before Prime Mandator filed VOID. Assist mode auto-completes stages after hints; story never blocked.

### 3.7 Dead Zone Triangulation — ★★☆
- **Hook:** A Mandate jammer (corporate 5G-style mast — enemy tech, per Modern Beacons verdict) kills signal in a triangle of streets.
- **Mechanic:** Phone signal bars rise/fall as you walk; find the jammer by triangulation, then choose: smash it (Scrapper), rewire it (Boffin), defib-overcharge it (Medic), or hold the street while Dot rewires (Breakwater). Class-flavoured solutions, same outcome.
- **Integration:** Any grey area; teaches phone signal as a tool.
- **Accessibility:** Bars + tone + “warmer/colder” caption; no map marker until close.

---

## 4. Mandate bureaucracy puzzles (satire with teeth)

### 4.1 Form 27B Sorting Office — ★☆☆ — Rank 2
- **Hook:** A defecting official's desk: stamp each form VOID or FREED. The Mandate's own rules contradict themselves — find the rule that frees people.
- **Mechanic:** Drag/tap forms to two stamp trays. Clues on each form (name, street, authoriser redacted). Correct sorting reveals the redacted authoriser initial — first artefact-evidence link.
- **Controls:** Large drag targets or tap-form-then-tap-tray (drag never required).
- **Integration:** Form 27B quest; phone evidence card unlock.
- **Fairness:** No timer, no score shame; official comments dryly on mistakes.

### 4.2 Stamp the Mayor's Chain — ★★☆ — Rank 7
- **Hook:** The Mayor's chain of office has medallions for each town — one medallion is stamped in London, not locally.
- **Mechanic:** Rotate/inspect medallions in Talk Screen close-up; match hallmarks to phone evidence; pick the London-stamped one and confront the Mayor with it (choice, not combat).
- **Integration:** Artefact reveal chain step 2; mayor argument (wins facts ~70%, loses on consent — playable answer).

### 4.3 The Queue Ticket Machine — ★☆☆
- **Hook:** Take a ticket. Your number is 4,096. The display says “Now serving: 12.” It has said 12 since the fog.
- **Mechanic:** Fix the machine with scrap (sandbox) or ask the queue what number they *actually* need; discover tickets were issued by street, not order — reorder by street name to free the queue.
- **Integration:** The Queue quest variant; Compliant kindness beat.

### 4.4 Redacted File — ★★☆
- **Hook:** Caseworker's file on the hero's own street, black bars everywhere.
- **Mechanic:** Hold phone torch / Beacon light behind the page (hold interact); redacted words show through in order. Assemble the sentence that proves the order came from one London recipient.
- **Integration:** Artefact chain late Act II; phone evidence thread updates.
- **Accessibility:** Revealed text also read in captions; hold can be toggled.

### 4.5 Permit for a Barricade — ★☆☆ (comedy)
- **Hook:** An official demands a permit for your barricade. The permit office is behind your barricade.
- **Mechanic:** Dialogue choice puzzle: cite Form 27B, cite the official's own signage, or let Dot talk. All routes work; funniest route earns a stamp: “RETROSPECTIVELY APPROVED.”
- **Integration:** Sandbox-lite + official NPC; teaches choices never punish.

### 4.6 Harvest Tag Ledger — ★★★
- **Hook:** Chosen mayor's ledger: Flame harvest tags, crates addressed to one London recipient.
- **Mechanic:** Match tag numbers to crate labels across a depot (tap tag, tap crate); mismatched tags reveal which crates were diverted by a defecting War-Captain.
- **Integration:** Act II artefact chain; Armada ally reveal.

### 4.7 Duplicate Key Office — ★★☆
- **Hook:** Council key cabinet: 40 keys, labels in Mandate codes. One key opens the Beacon store.
- **Mechanic:** Codes are street-name initials + house numbers from real signage in the zone; use minimap/phone map to decode. Wrong key = official tuts, no penalty.
- **Integration:** Any town hall / mayor building; place-authenticity reward.

---

## 5. British place puzzles (the place is the clue)

### 5.1 Twitten Shortcut — ★★☆ — Rank 6
- **Hook:** Hastings Old Town twittens (narrow lanes) — the direct street is Mandate-blocked; the twitten route is known only to locals.
- **Mechanic:** Follow chalk marks, net-shop silhouettes and church tower sightlines; minimap deliberately vague in twittens (toggle still available). Dot's waypoint graph avoids twittens — she waits, you scout.
- **Integration:** Zone 2 layout; screenshot gate: nameable as Hastings.
- **Fairness:** No enemies in twittens except shamblers; silence casters banned (validator rule already specced).

### 5.2 Tide Table — ★★☆ — Rank 9
- **Hook:** The bell / crate / boat is only reachable at low tide among the groynes.
- **Mechanic:** Read the harbour tide board (or phone), open sluice / move groyne planks to drain a pool early — or use day/night override. Never real-world waiting.
- **Integration:** Stade, Pevensey, any seaside zone; beach must be real and reachable.
- **Accessibility:** Tide state shown by waterline + board + caption.

### 5.3 Net Shop Heights — ★★☆
- **Hook:** Tall black tarred net shops; a helper is trapped above, rope pulley jammed.
- **Mechanic:** Counterweight puzzle: load fish crates (push) vs hero weight; class variants (Breakwater heavier, Boffin gadget winch).
- **Integration:** Hastings Old Town rescue; true-metre scale showcase.

### 5.4 Cliff Railway Counterbalance — ★★★
- **Hook:** East Hill cliff railway: two cars counterbalance each other; one is full of Mandate forms.
- **Mechanic:** Load/unload crates and passengers to balance; ride up to West Hill Beacon. Physics-lite (mass table from HUMAN_PHYSICS.md).
- **Integration:** Zone 2 → West Hill; first designed silence arena (Binder) at top, puzzle before combat.

### 5.5 Edinburgh Close — ★★★ (Act III)
- **Hook:** Sandstone tenement closes, haar fog, castle rock above. A close that only exists when the haar lifts.
- **Mechanic:** Signal Beacon pulse clears fog in rings; memorise / mark the route with chalk before fog returns. Haar timing generous, assist extends it.
- **Integration:** Scotland identity; not red-brick terraces with a sign change.

### 5.6 Welsh Slate Roof — ★★☆ (Act III)
- **Hook:** Slate roof route over a flooded street; loose slates marked by moss.
- **Mechanic:** Step only on sound slates (tap to test — hollow sound + caption), lay planks (sandbox) for helper to follow.
- **Integration:** Wales; local voice in helper lines.

### 5.7 London Tube Map Logic — ★★★ (Act IV)
- **Hook:** Ruined London; Mandate has re-coloured the lines grey. Restore the map by freeing stations in an order that reconnects the network.
- **Mechanic:** Graph puzzle on phone map: each freed station lights its line segment; choose order to reach Great Beacon with fewest grey crossings. Original schematic, no copied TfL artwork/branding.
- **Integration:** Act IV route planning; liberation per-area at city scale.

### 5.8 Postbox Collection Times — ★☆☆
- **Hook:** Red postbox, collection plate shows times. A letter must be posted *before* the Mandate collection van arrives.
- **Mechanic:** Read plate, choose which letter (evidence vs decoy) — satire choice, both work, decoy route is funnier and reveals official route.
- **Integration:** Any street; modern Britain dressing (postbox 1.52m, true scale).

### 5.9 Bus Stop Diversion — ★★☆
- **Hook:** Bus shelter diversion notices contradict each other; the bus only stops where the *correct* notice is.
- **Mechanic:** Compare notices with phone map / roadworks you can see; move the temporary stop sign to the true diversion point.
- **Integration:** Modern vehicles, street furniture; helper travel unlock.

---

## 6. People / resistance puzzles

### 6.1 Queue Order — ★☆☆ — Rank 4
- **Hook:** The Compliant queue at the bandstand: they will only walk out in the order they arrived, but nobody remembers arriving.
- **Mechanic:** Talk to queue members; each remembers who was in front of them (“I was behind the lady with the shopping trolley”). Order the file, walk them out — no combat required.
- **Integration:** The Queue quest; queue AI walk-out already prototyped (4 wake / 2 grey).
- **Accessibility:** Phone quest log lists clues as collected; order can be rearranged freely.

### 6.2 Chalk Mark Trail — ★☆☆ — Rank 10
- **Hook:** Resistance chalk marks (arrow, circle, cross) on walls — but Mandate has chalked false trails.
- **Mechanic:** Real marks are at helper height / beside lit windows / with a small flame dot; false marks are too neat. Follow real trail to a cache or helper.
- **Integration:** Resistance identity; exploration without quest markers.
- **Accessibility:** Marks differ by shape, not colour; phone can photograph a mark for evidence.

### 6.3 Armband Colours — ★☆☆
- **Hook:** Helpers wear resistance armbands; a Mandate infiltrator's armband is wrong in one detail.
- **Mechanic:** Talk Screen close-up inspection; compare stitching/knot/flame dot with Dot's. Accuse, follow, or feed false info — choice with consequences, never game-over.
- **Integration:** Helper recruitment; mayor who chose the Mandate arc.

### 6.4 Kettle Diplomacy — ★☆☆ (heart)
- **Hook:** Two neighbours won't share the Street Node charging points. Both are right about different things.
- **Mechanic:** Dialogue puzzle: listen to both, find the shared need (kettle, phone, medicine fridge), propose rota. Ending image in miniature: two cups.
- **Integration:** Helper stations; serious beats stay plain, jokes dry/warm.

### 6.5 Helper Roster Rota — ★★☆
- **Hook:** Freed area needs night watch, stall, repair crew — helpers have skills and limits.
- **Mechanic:** Assign helpers to stations (Dot stall, workbench, watch) matching skill icons; wrong assignment = helper tells you why, kindly. Unlocks station bonuses.
- **Integration:** Sandbox-lite stations + helper AI; co-op: second player fills a roster slot.

### 6.6 Accent / Local Word Gate — ★☆☆
- **Hook:** A helper tests if you're local: “What's a twitten, love?” / shingle, prom, down the front.
- **Mechanic:** Multiple-choice dialogue; wrong answer = they teach you, then ask again. Never a hard gate; local voice as welcome, not exam.
- **Integration:** Each region's lexicon (LOCAL_VOICE_LANDMARKS.md); locals are heroes, accent never the joke.

---

## 7. Environmental / physics puzzles

### 7.1 Wet Street Reflection — ★★☆
- **Hook:** A sign's reflection in a puddle reads correctly only from one spot — it points to a cache.
- **Mechanic:** Walk to the marked-by-light spot; camera/hero position reveals arrow in wet asphalt. Rain/day-night variants.
- **Integration:** Graphics bible wet streets; exploration secret.

### 7.2 Groyne Planks — ★☆☆
- **Hook:** Shingle beach, groyne timbers missing; cross without sinking into deep shingle (slow, not deadly).
- **Mechanic:** Push/pull planks (sandbox objects) to bridge; physics friction table (shingle vs wood).
- **Integration:** Beach authenticity; HUMAN_PHYSICS friction.

### 7.3 Crate Counterweight / See-Saw — ★★☆
- **Hook:** Bandstand / depot see-saw lift.
- **Mechanic:** Smash crates for scrap weight vs place barricade; mass matters (class masses differ).
- **Integration:** Sandbox destructibles + physics.

### 7.4 Wind and Bunting — ★☆☆
- **Hook:** Bunting / washing lines show wind direction; Boffin Thermite Jam Jar / smoke must drift onto a Mandate sensor.
- **Mechanic:** Wait for / create gust (open alley gate), throw from upwind marker. No precision aiming: tap target, arc shown.
- **Integration:** Class gadget puzzle; weather system.

### 7.5 Flooded Underpass Pump — ★★★
- **Hook:** Bottle Alley / underpass flooded; pump needs power from Street Node, valves in order.
- **Mechanic:** Route cable (tap nodes), open valves by pressure gauge reading (shape + number, not colour only).
- **Integration:** Bottle Alley identity; Boffin/Medic variants.

### 7.6 Falling Sign / Scaffold — ★★☆
- **Hook:** Mandate sign scaffold blocking street; cut ropes in right order so it falls as a ramp, not on the queue.
- **Mechanic:** Telegraph shadows show fall zones honestly; order clues from frayed ropes.
- **Integration:** Destructibles with brains; fairness telegraphs.

---

## 8. Sandbox / building puzzles

### 8.1 Barricade Bridge — ★★☆ — Rank 8
- **Hook:** Gap / flooded dip / broken steps; build a crossing from barricades and planks.
- **Mechanic:** Grid-snapped placement (existing cap/cost/refund), placement blocked on quest steps/telegraphs as already specced. Helper crosses after you — width matters.
- **Integration:** Sandbox-lite core; Broken House repair.

### 8.2 Repair the Broken House in Order — ★★☆
- **Hook:** Roof before windows, boards before lamp — weather teaches order.
- **Mechanic:** Choose repair stage order with scrap budget; wrong order = rain gets in, Dot comments, no scrap lost.
- **Integration:** Repair stages 0–3 existing; narrative-gated 4–5 later.

### 8.3 Defence Layout — ★★★ (optional)
- **Hook:** Hold the Street Node for one night wave; place barricades where enemies *actually* path (street-graph A* shown as chalk arrows in assist mode).
- **Mechanic:** AI Director pacing, attack tokens; enemies damage/break barricades fairly.
- **Integration:** Sandbox + AI stack; never required for main quest.

### 8.4 Market Stall Pitch — ★☆☆
- **Hook:** Mercatoria market: stalls must fit pitches without blocking twitten / fire lane.
- **Mechanic:** Slide stalls on grid; locals react to good layout (more footfall = more scrap trades).
- **Integration:** Mercatoria identity; gentle optimisation puzzle.

---

## 9. Logic / code / phone puzzles

### 9.1 Evidence Board — ★★☆
- **Hook:** Beacon Phone evidence cards: connect authoriser → chain → tags → signature with string.
- **Mechanic:** Tap two cards to link; correct links stamp the thread amber. Wrong links just don't stick.
- **Integration:** Artefact reveal chain UI; Prime Mandator investigation.

### 9.2 Signal Bars Code — ★☆☆
- **Hook:** A locked cabinet opens with the signal pattern from a freed street (e.g. 4-1-4 bars).
- **Mechanic:** Read phone in two areas, enter pattern on big keypad. Code always discoverable in-world, never guessed.
- **Integration:** Phone + liberation; secrets.

### 9.3 Form Number Sequence — ★★☆
- **Hook:** Mandate forms numbered by a rule (27B, 27C… one is missing).
- **Mechanic:** Spot the missing form in a filing cabinet sequence; missing number = safe combination.
- **Integration:** Bureaucracy satire; optional loot.

### 9.4 Cryptic Clue (gentle) — ★★★ (optional)
- **Hook:** Old Ken leaves cryptic-crossword-style clues around the oldest Beacon.
- **Mechanic:** One clue at a time, letter tiles big on phone, unlimited hints. Original clues, no copied crossword content.
- **Integration:** Ken taught the Prime Mandator — wordplay as character.
- **Accessibility:** Optional only; assist reveals letters; never main-quest gate.

### 9.5 Map Pin Deduction — ★★☆
- **Hook:** Three helpers describe a cache: “south of the bandstand, not on the prom, where you can hear the bell.”
- **Mechanic:** Place pin on phone map; triangulation shading narrows as clues collected.
- **Integration:** Minimap/map app; place knowledge.

### 9.6 Photo Match — ★☆☆
- **Hook:** Old photo of the street before the fog; stand where the photographer stood.
- **Mechanic:** Phone photo overlay fades in as hero nears correct spot; align landmark silhouettes.
- **Integration:** Place authenticity; grey→colour emotional beat. Original in-game renders, no Google imagery.

---

## 10. Combat-adjacent / boss puzzles

### 10.1 Silence Bells — ★★★ — Rank 11
- **Hook:** Binder / Canceller casts Silence from a bell tower; ring counter-bells to break the cast — but only from outside the telegraph ring.
- **Mechanic:** Dodge ring (0.9s, honest radius), ring bell with main attack/skill 1 (always available), skills 2–3 locked as normal. Potion cleanse still works.
- **Integration:** West Hill Binder first silence arena; fairness showcase.

### 10.2 Mayor's Argument — ★★★
- **Hook:** Mayor wins facts ~70%, loses on consent. Answer is playable, not a speech.
- **Mechanic:** Present evidence cards in right order during Talk Screen; each correct card lights a Street Node outside the window. Wrong card = mayor scores a point, crowd murmurs, try another.
- **Integration:** Approved storyline recommendation; no fail state.

### 10.3 Heckler Echo — ★★☆
- **Hook:** Heckler shouts from rooftops; sound bounces off terraces.
- **Mechanic:** Follow echo direction (visual ripple + caption), throw / signal from correct street; heckler telegraph replaces hitscan (already prototyped).
- **Integration:** Enemy variety without unfair ranged hits.

### 10.4 Queue Shield — ★★☆
- **Hook:** Officials hide behind Compliant queue; you must not hurt the queue.
- **Mechanic:** Lure officials out with bell / stamp / kettle whistle; area attacks auto-warn near Compliant.
- **Integration:** Moral mechanics; hero never cruel to helpers/Compliant.

### 10.5 Prime Mandator Filing — ★★★ (finale)
- **Hook:** He cannot be punched into consent. File him.
- **Mechanic:** Three phases: present original order, stamp VOID with the Form 27B stamp, open the curtains / signal so he faces the people. Combat phases between puzzle phases; fate = filed away alive (approved).
- **Integration:** Ending; artefact chain payoff.

---

## 11. Audio / music puzzles

### 11.1 Folk Tune Order — ★★☆
- **Hook:** Bandstand waltz when freed; musicians play phrases out of order.
- **Mechanic:** Tap phrase cards in tune order; grey version is detuned (audio design: grey filed, freed lived-in).
- **Integration:** Warrior Square; AUDIO_DESIGN.md folk loop.

### 11.2 Seagull / Birdsong Compass — ★☆☆
- **Hook:** Birdsong only in freed areas at dawn/day; gulls on the prom; owl at night.
- **Mechanic:** Follow sound (visual ripple + caption) to a freed pocket / secret.
- **Integration:** Day/night + ambience; accessibility visual equivalent mandatory.

### 11.3 Lamp Hum Frequency — ★★☆
- **Hook:** One lamppost hums wrong — Mandate listening device inside.
- **Mechanic:** Walk the street, hum pitch/visual waveform changes near device; Boffin gadget or smash.
- **Integration:** Resistance paranoia beat; modern street furniture.

---

## 12. Co-op puzzle variants (designed-for, solo always works)

| Puzzle | Co-op twist | Solo fallback |
|---|---|---|
| Signal Relay | Holder + aligner | Lantern cradle |
| Dot's Bell Echo | Call-and-response | Dot calls |
| Lamp-to-Lamp | Split street, shared order | Sequential |
| Barricade Bridge | Two builders, shared scrap | Same, slower |
| Evidence Board | Each sees half the cards | All cards visible |
| Queue Order | Each interviews half the queue | All clues in log |
| Great Beacon Circuit | Each carries a Flame | Helpers carry |
| Dead Zone Triangulation | Two phones triangulate faster | Signal bars only |

Co-op rule: **second player makes puzzles warmer/faster, never possible-vs-impossible.** No puzzle requires two players, voice chat, or simultaneous precise timing.

---

## 13. Rejected puzzle types (head-developer verdict)

| Type | Why rejected |
|---|---|
| Precise platforming / jump puzzles | Phone joystick + iso camera; unfair, off-genre |
| Rapid QTE / mash buttons | Accessibility, thumb fatigue, silence-fairness spirit |
| Colour-only Simon | Colour-blind exclusion; use shape+sound+position instead |
| Real-time waiting (actual hours) | Fairness rule already locked; day/night override exists |
| Passwords from outside game / real-world trivia | Blocks players, dates badly, canon drift |
| Inventory pixel-hunting | 740×360 readability; clues must be world-first |
| Permadeath puzzle rooms | Breaks no-soft-lock / no-progress-loss rules |
| LLM-generated riddle NPCs | Cost, latency, canon/local-voice drift (AI research verdict) |
| Copied TV/format puzzles (branded) | IP risk at £0; original British-flavoured logic instead |

---

## 14. Implementation order (if Neil picks the Top 12)

1. **Puzzle framework once:** pause owner, hint tiers, reset, assist/skip, phone evidence/clue log, validator (no silence-caster / placement-block conflicts). ~1 session.
2. **Zone 1 proofs:** Signal Relay, Form 27B Sorting, Lamp-to-Lamp, Chalk Mark Trail. Reuses v24/v25 systems.
3. **Zone 2 (Hastings Old Town):** Dot's Bell Echo, Twitten Shortcut, Tide Table, Queue Order.
4. **Mid-game:** Evidence Board, Stamp the Mayor's Chain, Dead Zone Triangulation, Barricade Bridge.
5. **Boss/finale:** Silence Bells, Mayor's Argument, Great Beacon Circuit, Prime Mandator Filing.
6. **Optional secrets:** Cryptic Clue, Photo Match, Defence Layout, Edinburgh Close.

**Cost honesty:** framework + Top 12 ≈ 6–10 sessions at £0, mostly data/UI on existing systems. No new engine, no paid assets, no accounts.

---

## 15. Decisions for Neil (pick and choose)

1. Approve Top 12 as first puzzle set, or swap any in/out from the long list?
2. Puzzle density: one per liberation sub-area (recommended) vs one per quest only?
3. Optional hard puzzles (★★★) with assist/skip — yes/no?
4. Cryptic clues from Old Ken — charming or too much?
5. Co-op puzzle variants designed now, built later — confirm?
