# Crusade Britain — Local Voice & Landmarks

For Neil (boss, final word), 2026-12-30. £0, canon untouched, nothing
published, no game files edited by this document.

**Neil's directive:** research the areas more, add local landmarks, and
research local colloquialisms — the way people speak, with the different
accents throughout the countries — and add that in as well.

Companions: `PLACE_AUTHENTICITY.md` (kit is the grammar, place is the
accent — this document is the literal accent), `STORYLINE_BREAKDOWN.md`,
`TEAM_BRIEF.md`, `STREET_LAYOUT.md`, `WORLD_ARCHITECTURE.md`.

**The one-line rule:** a place is not liberated until it *sounds* like
itself again. Grey areas speak in forms. Freed areas speak in neighbours.

---

## 1. Voice rules for every agent writing dialogue

1. **Dialect lives in word choice, rhythm and address — never in
   phonetic spelling soup.** Write "Ey up, love, kettle's on" — never
   "Ey oop, luv, t'kettle's on, reet." One or two local words per line,
   standard spelling otherwise. If a line needs a glossary, cut it.
2. **Locals are heroes; accent is never the joke.** Satirical teeth bite
   power — mayors, officials, the Mandate — never the way a fisher, a
   carer or a valley farmer talks. The joke is what the official *does*,
   not how the neighbour *sounds*.
3. **Faction voice contrast is the system** (from canon):
   - **Officials administer:** passive voice, nouns instead of verbs,
     no person in the sentence. "Compliance will be facilitated."
     "Your resistance has been noted and filed." Never shout; stamp.
   - **Mayors perform:** speeches, slogans, ribbon-cutting grammar.
     "One town. One vision. One approved future." Interruptible —
     and the player interrupts.
   - **Woke Zombies whisper:** fragments, borrowed official phrases,
     half-remembered neighbour words. "…sign here… sign here, love…"
     Never taunt in full sentences; the horror is the echo.
   - **Compliant queue:** polite, patient, devastatingly ordinary.
     "I was here first." "They said Tuesday." They do not taunt, ever.
   - **Prime Mandator reassures:** calm, reasonable, administrative,
     warm even. He never shouts. "I kept you safe. You're welcome."
   - **Survivors joke because they're still human:** dry, warm, local.
     Humour is proof of life; each survivor's humour has their
     hometown's flavour (see §3).
   - **Hero volunteers:** plain, short, chooses. "I'll do it."
     "Nobody anointed me." The hero's accent is St Leonards Sussex —
     understated, dry, allergic to speeches.
4. **Taunts are tiered by faction** (approved recommendation): hecklers
   and officials sharp-procedural, mayors performative, War-Captains
   honourable-contemptuous, zombies whisper-only, Mandator never.
   Taunts telegraph attacks and reveal faction — never only edgy.
5. **Serious beats are plain.** Taunts and dialect colour switch OFF
   for: Mags' death, two cups, The Queue, Dot's Bell, Sal's camp,
   Priya's Canceller, Ken's guilt, Ruth's whisper, the mayor's
   argument, Beacon relightings. Plain words, no jokes on the wound.
6. **Address terms carry place:** *love* (Sussex, Yorkshire, Lancashire),
   *duck* (East Midlands/Stoke), *pet* (North East), *hen* (Glasgow),
   *bach* (Welsh, "little one"), *mate* (London/South East),
   *flower* (Yorkshire), *cock* (old Lancashire — use sparingly or not
   at all; it reads as caricature now). One address term per character,
   used consistently — it becomes their signature.
7. **Accent notes are for writing rhythm, not mockery.** If voice
   acting/TTS ever happens, cast or direct respectfully; in text, the
   reader should hear the place from the words, not from mangled
   spelling. No character is defined by accent alone — job, humour and
   choice come first, accent is the seasoning.
8. **Welsh and Scots words:** use real, common words correctly
   (*bore da*, *diolch*, *cwtch*; *ken*, *wee*, *outwith*), glossed by
   context, never as decoration. Bilingual signage character in Wales
   is respectful and generic. When unsure of a word, leave it out —
   a wrong local word is worse than none.
9. **Every region gets one "colour returns" sound:** bell, gulls,
   market noise, chapel singing, mill whistle, harbour ropes, buskers,
   river traffic. Liberation is heard before it's explained.

---

## 2. How the dialogue system stores region voice (v19+ quest plumbing)

Data-driven, matching `WORLD_ARCHITECTURE.md` (zones are tables,
systems are code written once). No voice logic hardcoded in quest code.

**Zone table gains:**
```js
voice: {
  region: "sussex-coast",          // voice profile id
  addressTerms: ["love", "mate"],  // local terms of address
  lexicon: ["shingle","prom","groyne","net shop"], // words locals use
  liberationSound: "pier-bell-and-gulls",
  signage: { bilingual: false }
}
```

**NPC table gains:**
```js
voice: {
  region: "sussex-coast",   // where they're FROM (place-named survivors
                            // keep their home voice wherever they settle)
  address: "love",          // their signature term, or null
  register: "dry-warm",     // dry-warm | plain | performative |
                            // procedural | whisper | reassuring
  dialectDensity: 0.2,      // 0 = plain, 1 = heavy; locals 0.1–0.3,
                            // officials 0 (placeless on purpose),
                            // serious beats forced to 0
  seriousPlain: true        // this NPC's serious lines ignore dialect
}
```

**Rules the system enforces:**
- Officials/mayors/Mandate lines carry `region: null` — the Mandate
  sounds the same everywhere, which is exactly what's wrong with it.
  A freed town's first local line after liberation should be
  unmistakably local; that's the payoff beat.
- Survivors keep home-region voice when they settle elsewhere (Dot
  sounds like the coast in London; Finn sounds like Oban in the
  Shires). Britain gathering in one settlement should *sound* like
  Britain gathering.
- Dialogue lines are tagged `{ beat: "serious" | "normal" | "taunt" }`;
  the renderer/writer pipeline forces plain register on serious beats
  and faction-tier rules on taunts. Taunts also carry the attack
  telegraph id they announce (silence/slam/summon), per v17 fairness.
- Quest data references NPC ids only; voice comes from the NPC table,
  so Dot's Bell → Form 27B → The Queue plumbing never rewrites lines
  when a character moves zones.
- Save stores liberation + recruited state only; voice is static data,
  versioned with the zone tables.

---

## 3. Route areas — landmarks, local words, speech, example lines

### 3.1 St Leonards / Hastings (Zone 1, Prologue–Act I) — home

**Landmarks to model/silhouette:** Hastings Pier (east, goal marker),
Bottle Alley arches, Warrior Square gardens + bandstand, Grand Parade
stucco seafront, Norman Road indie shops, Mercatoria market quarter,
Old Town net shops (tall black tarred huts), West Hill + castle ruins,
East Hill cliff railway, shingle beach + groynes, fishing boats on
the Stade. Sea south, always.
**Liberation sound:** pier bell, gulls, prom lamps buzzing on.
**Local words:** *shingle* (not sand — locals correct you), *the prom*,
*groyne*, *net shop*, *the Stade*, *twitten* (Sussex alley — real word,
use once, glossed by context), *down the front* (to the seafront).
**Speech pattern:** Sussex coast — understated, dry, weather-first
small talk, humour underplayed to the point of invisibility. Address:
*love*, *mate*. Sentences trail off; meaning lands anyway.
**Example lines (canon voice):**
- Dot Dover: "Bell's been silent since the fog, love. Ring it and the
  whole front remembers it's a town."
- Neighbour, freed street: "Shingle's still shingle. But look —
  colour. Someone's put the colour back."
- Official (placeless, contrast): "Seafront congregation is not an
  approved activity. Please disperse in an orderly manner."
- Zombie whisper: "…down the front… down the front, love…"

### 3.2 Rye / Pevensey / Dungeness (Act I)

**Landmarks:** Rye — cobbled hilltop, church tower, timber-framed
Mermaid Street character, harbour below, Romney Marsh flatness.
Pevensey — castle walls, shingle bay, big sky, 1066 landing beach.
Dungeness — shingle desert, old + new lighthouses, power-station
silhouette, beached boats, tarred huts, miniature railway character.
Three coasts, do not blend.
**Liberation sound:** Rye church bell; Pevensey wind dropping;
Dungeness foghorn, once, then silence that feels earned.
**Local words:** *marsh* (the Romney Marsh), *looker* (marsh shepherd —
heritage word, one NPC), *shingle* again but emptier, *the Ness*.
**Speech pattern:** marsh/coast plainness, longer silences, dry
understatement squared. Mags Rye's voice: truth told plainly, no
decoration — she is the register anchor for the whole game.
**Example lines:**
- Mags Rye (remembered, per Beacon): "One who still leaves a lamp in
  the window. That's all a Beacon ever was."
- Pevensey fisher: "They landed here in 1066, love. Took the country
  in a day. This lot took it with paperwork. Slower. Worse."
- Dungeness keeper: "Foghorn's for the ships. Fog's for them. You'll
  learn the difference."

### 3.3 South Coast & Downs (Act I connective)

**Landmarks:** Seven Sisters white cliffs, chalk Downs ridge, flint
walls, oast houses (conical roofs), Martello towers, beach huts,
coast road, dew ponds, wind-bent hawthorn.
**Liberation sound:** skylarks over the Downs — the first birdsong
that isn't gulls; player should notice.
**Local words:** *down* (the hill itself), *combe* (dry valley),
*twitten* again, *flint*, *oast*. Address: *love*.
**Speech pattern:** rural Sussex/Kent — unhurried, land-and-weather
vocabulary, humour in the understatement. Old Ken Kenilworth is
Shires, not coast — keep his voice inland (see 3.4) even when met
at Bexhill.
**Example lines:**
- Downland farmer: "Chalk's white, sky's grey, sheep don't care.
  People care. That's the difference the fog's after."
- Martello tower lookout: "Tower's seen Frenchmen, smugglers and
  now forms in triplicate. Forms are winning."

### 3.4 Shires & Midlands (Act II)

**Landmarks:** market square + market cross, canal with locks and
narrowboats, brick-and-tile high street, church spire, coaching-inn
yard, canal-side warehouses, Kenilworth castle red sandstone
character, farming edges. The chosen-Mandate mayor's town: same
identity, orderly, fed, grey — wrongness that is local and tidy.
**Liberation sound:** market day noise returning — stalls, chatter,
a narrowboat engine puttering.
**Local words:** *duck* (East Midlands address), *duck* is affection,
not poultry; *cut* (the canal, boaters' word), *towpath*, *lock*,
*me duck* sparingly. Kenilworth/Warwickshire: plainer, *mate*.
**Speech pattern:** Midlands warmth, practical, food-and-work first.
Priya York is Yorkshire (see 3.6) — her carer's voice travels with her.
Tomos is Welsh (3.5). Act II locals: unshowy, generous, dry.
**Example lines:**
- Canal boater: "Cut's quiet since the fog, duck. Locks still work.
  People just stopped believing the other end existed."
- Chosen-Mandate mayor (performative, wins facts): "My town eats.
  My town sleeps safe. Show me your colour, volunteer — can you
  eat it?"
- Townsfolk, after choosing: "We were fed and filed. I'd rather be
  hungry and *ours*. Pass the bread anyway."

### 3.5 Wales (Act III — Swansea, valleys)

**Landmarks:** Swansea bay curve + docks, slate roofs, stone terraces
climbing hillsides in rows, chapels (tall windows, Welsh names on
generic signs), valley walls closing the sky, pithead/industrial
heritage silhouettes, Tomos's farming valley, bilingual signage
character.
**Liberation sound:** chapel singing — one voice first, then the
street. The strongest liberation sound in the game; save it.
**Local words:** *bore da* (good morning), *diolch* (thank you),
*cwtch* (a hug / safe place — Tomos's word for a freed valley),
*bach* (address, affectionate), *hwyl* (spirit/energy — use once,
explained by context). Welsh words correct, few, and warm.
**Speech pattern:** Welsh English — musical rhythm, sentences that
rise and settle, storytelling cadence, humour with a long fuse.
Tomos Swansea: farmer's patience, valley chose the Mandate, win it
back with harvest — his lines carry grief under warmth.
**Example lines:**
- Tomos Swansea: "Valley chose the grey, bach. Chose it. So we don't
  fight them back — we feed them back. Harvest first. Pride after."
- Chapel keeper: "They took the singing first. Said it was
  unapproved gathering. Imagine. In *Wales*."
- Freed valley, first line: "Bore da. Colour's back. Kettle's on —
  cwtch first, questions after."

### 3.6 North (Act III — Whitby, Carlisle, Kendal, mill towns, York)

**Landmarks:** Whitby harbour + abbey silhouette on the cliff, 199
steps character, jet-black harbour stone; Carlisle castle red
sandstone, border character; Kendal limestone grey, castle hill;
mill towns — chimney landmark, canal, cobbled back alleys, stone
lintels; York walls/minster silhouette for Priya's home echo; moor
horizon, horizontal weather.
**Liberation sound:** Whitby harbour ropes and gulls (different from
Sussex — colder), mill whistle reclaimed, market bells.
**Local words:** *ey up* (greeting, Yorkshire/Lancashire), *love*,
*flower* (Yorkshire address), *nowt* (nothing), *owt* (anything) —
one per line maximum; *fell* (Cumbria hill), *beck* (stream),
*pet* is North East — only if a Geordie NPC appears; don't scatter.
**Speech pattern:** Northern directness — short sentences, warmth
without ceremony, humour blunt and kind. Sal Whitby: builder's
plainness, guilt under it. Jess Carlisle: railway practicality.
Ruth Kendal: hunter's quiet, few words, fog-whisper arc — her
serious lines are the plainest in the game. Priya York: carer's
gentleness, Yorkshire *love*.
**Example lines:**
- Sal Whitby: "Ey up. Wall's sound, roof's honest, fog's still
  lying. Two out of three. We'll take it."
- Priya York: "He was Compliant, love. Queued for a year. Then he
  asked for tea by name. They can come back. I've seen it."
- Ruth Kendal (serious, plain): "It still whispers. I just don't
  answer in its voice any more."
- Jess Carlisle: "Line's clear to the junction. Fog hates a
  timetable. Always did."

### 3.7 Scotland / Edinburgh (Act III — Edinburgh, Oban)

**Landmarks:** Edinburgh — Castle on its rock, Royal Mile ridge,
closes/wynds cutting down, sandstone tenements 4–6 storeys,
crow-stepped gables, Princes Street gardens drop, Arthur's Seat
silhouette, haar. Oban — harbour curve, McCaig's Tower colosseum
silhouette, ferries, island horizon. Finn's song country.
**Liberation sound:** Edinburgh — a piper somewhere below the Mile,
unapproved and unbothered; Oban — harbour, ropes, Finn's song
arriving before Finn does.
**Local words:** *wee* (small — genuine, everyday), *ken* (know —
"ye ken" sparingly, one character), *outwith* (outside of — real
Scots legal word, delicious against officials), *haar* (sea fog —
the Mandate's fog has a local name and locals resent the confusion),
*hen* is Glasgow address — Edinburgh is plainer; Finn Oban uses
*warmth without address term*, song does the work.
**Speech pattern:** Edinburgh — dry, precise, unimpressed; humour
like a raised eyebrow. Highland/Oban — softer, storytelling, music
in the cadence. Finn Oban: bard, buffs, songs mayors fear — his
dialogue should scan almost like verse without rhyming.
**Example lines:**
- Edinburgh close-dweller: "Castle's still there, haar's still
  haar. It's the *other* fog we object to. Outwith the law, that."
- Finn Oban: "I sang in a grey town once. Nobody clapped. But a
  woman at the back mouthed the words. That's a Beacon, that."
- Official, Edinburgh (placeless, losing): "Busking is an
  unapproved gathering." / Piper, continuing: *(plays louder)*

### 3.8 London (Act IV — ruined London, Great Beacon)

**Landmarks:** Thames + bridges as spine, stucco squares, stock-brick
terraces, Portland stone civic buildings, market streets, Underground
roundel-style generic signage (no copied branding), red bus shapes,
river mist, Great Beacon, Mayor's gate, march route. Districts each
with identity; colour returns district by district in liberation
order — survivors' home voices fill the march.
**Liberation sound:** river traffic, market noise, then every
region's sound at once as the Flames arrive — bell, singing, song,
whistle. The finale is the voice system paying off.
**Local words:** *mate*, *innit* (real, but one young NPC maximum or
it curdles into caricature), *the Smoke* (old name for London —
Ken's generation), *river* as direction ("south of the river").
**Speech pattern:** London — fast, funny under pressure, gallows
humour, many Londons in one street; keep it warm, never mockney.
Mayor of London performs; Prime Mandator reassures; the march
answers in every accent Britain has.
**Example lines:**
- London market trader: "Fog took the colour, mate, not the
  patter. Two for a pound, resistance included."
- Dot, arriving (coast voice in London): "Rang the Hastings bell
  at dawn, love. Heard it in my bones all the way up the river."
- Prime Mandator (reassuring, never shouting): "I kept you safe.
  All of you. Put the fire down, and I'll keep you safe again."
- Hero (plain, final): "Nobody anointed me. I volunteered. So did
  they. That's the whole army, and it's enough."

---

## 4. Checklist before any zone's dialogue ships

- [ ] Region voice profile written (address terms, lexicon, rhythm)
- [ ] Landmark silhouettes + liberation sound chosen with graphics
- [ ] Every local NPC: job/humour/choice first, accent as seasoning
- [ ] Dialect density ≤0.3 for locals, 0 for officials/Mandate
- [ ] No phonetic spelling soup; one/two local words per line max
- [ ] Serious beats tagged plain; taunts tiered by faction + telegraph
- [ ] Welsh/Scots words checked correct, glossed by context, few
- [ ] First freed-area line is unmistakably local (the payoff beat)
- [ ] Screenshot test (place) + read-aloud test (voice): cover the
      names — can you tell where this line is from, and who is power?
- [ ] Neil reads a sample page per region before bulk dialogue

**Bottom line:** kit is the grammar, place is the accent — in stone
and in speech. The Mandate sounds the same everywhere because it
wants everywhere the same. Every freed street answers in its own
voice, and by London the whole country is talking at once. £0,
licence-clean, locals are heroes, and Neil has the final word on
every line that sounds wrong in his ear.
