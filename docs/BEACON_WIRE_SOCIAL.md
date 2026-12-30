# Crusade Britain — Beacon Wire: the in-game social feed

**Status:** design + standalone prototype overlay, £0, canon locked, no game
build edited, nothing hosted.
**Neil's direction (2026-12-30):** put a social-media-style app in the
in-game phone, like X, giving notifications with news of what's happening
because of the story of the game; research it, team to report back.
**Neil's follow-up (2026-12-30):** people followed on the fake social
account include world leaders with close-but-comical parody names —
his example: President Trump → **President Flump**.
**Neil's stance direction (2026-12-30):** conservative/capitalist
parody leaders support the British resistance; left-leaning/communist
parody leaders are negative about what the resistance is achieving.
They should pop up apparently randomly throughout the game, alongside
the storyline. §2A–§2B write that into the Wire as a **story-canon
proposal** (canon files untouched until Neil signs the wording into
canon; the direction itself is Neil's).
**Prototype:** `slice/v47-beacon-wire-overlay.js` (un-grafted; next FRONT
version candidate — Nox mints the version number at graft time).
**Builds on:** `BEACON_OS.md` (phone liberates, one pause owner, notification
batching), `RESISTANCE_IDENTITY.md` (lit window, chalk marks),
`RESISTANCE_PROGRESSION.md` (trust), `ARTEFACT_REVEAL_CHAIN.md` (evidence),
`LOCAL_VOICE_LANDMARKS.md` (dialect rules), `AUDIO_DESIGN.md` (captions).

> **Override note:** `BEACON_OS.md` §3 said "deliberately not apps: no social
> feed". Neil's 2026-12-30 direction supersedes that line. Everything else in
> BeaconOS stands — especially *no accounts, no ads, no filing*, no real
> network, no permissions. This is a story feed inside the fiction, not a
> real social network and not a copy of any real one.

---

## Head-developer verdict

**Yes — and it might be the best storytelling surface in the phone.**
Call it **Beacon Wire**: the rota's mesh noticeboard. When you free a
street, the Wire is where Britain hears about it — Dot posts, the mayor
denies it, a queue somewhere quietly passes it on, and the Mandate issues
an Official Notice explaining that nothing happened, in triplicate. The
player's deeds become *news*, which is exactly the fantasy of liberation:
colour returns to one street, and the whole country finds out.

Three rules govern it:

1. **Authored, never generated live.** Every post is written by us, fired
   by a game event, £0, offline. No LLM chatter, no real users, no network.
   The feed is a script the player's actions conduct.
2. **Finite, never doomscroll.** The Wire shows what happened; when you're
   caught up it says so ("That's the lot. Kettle's on.") and stops. No
   infinite scroll, no engagement bait, no FOMO timers, no streaks. The
   Mandate wants you scrolling. The rota wants you home for tea.
3. **News, not noise.** A post must do one of four jobs: report a story
   beat, spread a rumour (labelled), voice a character, or lie to you
   (Mandate propaganda, labelled as official). If it does none, cut it.

---

## 1. Identity — original, no borrowed branding

- **Name:** **Beacon Wire**. App tile: lit-window glyph with three short
  radiating arcs (mast + window, BeaconOS street-sign style, cream on
  muted teal, one amber accent). No letter logos, no bird, no blue tick,
  no real-platform names, handles, layouts or iconography anywhere.
- **Vocabulary (ours, teaches the fiction):**
  - A post is a **Notice**. Posting is **pinning a notice**.
  - Repost/share is **Pass it on** (chalk-arrow glyph).
  - Like is **Kettle's on** (lit-window glyph fills amber) — it means
    "heard, welcome, safe", not a popularity score. Counts are small,
    human and capped in display ("a streetful"), never viral numbers.
  - Follow is **On your rota**. You don't follow celebrities; neighbours
    join your rota as you meet/free them.
  - Verified is **Rota-confirmed**: a chalk lit-window mark meaning a
    named helper vouches this account is who it says. Mandate accounts
    carry a grey **Official stamp** instead — authority vs trust, the
    whole game in two badges.
  - Handles are place-names and jobs, not @-names: *Dot Dover — Stade*,
    *Grand Parade rota*, *Office of Public Quiet (Official)*. No @ symbol
    needed; if used for flavour it is generic punctuation, but the
    recommendation is **no @** — cleaner IP distance and better fiction.
- **Look:** noticeboard, not timeline clone — pinned cards on deep
  teal-charcoal, cream keylines, amber rationed to FREED stamps and
  kettle-on state, grey cards for Official Notices with a stamped border.
  Greyscale-legible; state never colour-only (stamps + words).

## 2. Who posts — the cast of the Wire

| Voice | Posts | Tone |
|---|---|---|
| **Helpers** (Dot, Sal, Priya, Ken…) | Liberations, quest aftermath, warnings, jokes | Local voice per `LOCAL_VOICE_LANDMARKS.md`; dry, warm, one or two local words |
| **Street rotas** (Grand Parade rota, Norman Road rota) | Practical news: lamps lit, shop open, queue dispersed, tide board | Neighbourly bulletin; these are the liberation readout |
| **Locals / Compliant** | Rumours, queue gossip, small courage ("didn't queue today. felt odd. felt good.") | Wary → braver as trust rises; never mocked |
| **Mayors** | Denials, ribbon-cuttings, blame | Performative; wins facts, loses consent — same rule as dialogue |
| **The Mandate** (*Office of Public Quiet*, *Filing & Calm*) | Official Notices: propaganda, euphemism, stamped corrections | Placeless passive officialese; always grey, always stamped |
| **The Prime Mandator** | Almost never. Three posts in the whole game, each a story beat | Reassuring, never shouts. The silence is the character |
| **The player** | Auto-pinned notices on big beats (liberation, artefact) + optional photo notices from Camera | Player chooses from 2–3 authored lines or stays silent; never free-text |
| **Parody world leaders** (§2A–§2B) | Finite authored pool surfacing apparently at random after eligible story beats, plus fixed reactions to the biggest beats | Two fictional camps: conservative/capitalist leaders cheer the resistance on; left-leaning/communist leaders condemn, tut and demand a ceasefire with the fog. Pompous, boastful, bureaucratic or baffled — satire of power and posting style, never factual claims about real people |

Trust gating: Wary districts post rumours *about* you; Helper districts
post *to* you; Lampkeeper districts pass your notices on first. The feed
is the trust system made readable.

## 2A. Parody world leaders — "the World Rota"

Neil's idea, adopted: the player can follow fictional parody world
leaders on the Wire. They make Britain's liberation feel *watched* —
the outside world reacting while the Mandate insists nothing is
happening. Fixed posts land on the biggest beats (first street,
county freed, artefact evidence, Stronghold boss filed VOID, London
gate, finale); between those, a finite authored pool pops up
apparently at random after eligible story beats (§2B), so the world
keeps reacting all game without turning into feed filler.

**The split (Neil's direction):** the fictional conservative /
capitalist / free-market / national-sovereignty leaders **support**
the British resistance — loudly, self-interestedly, and with offers
of trade, boats, tea and extremely confident advice. The fictional
left-leaning / socialist / communist / managerial-collectivist
leaders are **negative** about the resistance's achievements —
condemning "unlicensed liberation", praising the queue, demanding a
ceasefire with the fog, a summit, a framework, and recognition of
the Prime Mandator as the only legitimate filing authority. Neither
camp ever changes sides; what changes across the acts is volume,
desperation and how much of Britain is lit behind them. Stance is a
fictional Wire assignment for satire, written as opinion inside the
Mandate scenario — not a biography of, or factual claim about, any
real person or party (guardrails below).

**Presentation:** every leader card carries a **PARODY** stamp and the
badge *"fictional leader — not a real account"*, plus a plain-words
stance tag — **Backs the resistance** or **Against the resistance** —
never colour-only. No real photos, likenesses, flags, seals, logos
or verbatim slogans/catchphrases. Foreign broadcasts get through grey
areas like Official Notices (the Mandate cannot file another
country's satellite), but they batch as big-news only and never
interrupt combat/Talk/silence. Following is optional, in a "World
rota (parody)" list; muting them loses nothing.

### Roster (close-but-comical, one sound away)

#### Backs the resistance — conservative / capitalist camp

| Parody leader | Fictional post | Comic engine (public persona, not private life) |
|---|---|---|
| **President Donny Flump** | United States of Ammerica | Boastful dealmaker; claims he invented beacons, offers to buy the fog, puts tariffs on drizzle, tries to brand the Beacon and sell the rota a tower |
| **Chancellor Friedrich Muddle** | Germany | Answers liberation with a spreadsheet, a coalition meeting and a form in triplicate — then quietly approves the rota's filing and sends engineers |
| **PM Narendra Moti** | India | Announces a national day of yoga for queues; sends tea expertise, trade offers and extremely organised festivals |
| **President Recep Tayyip Erdo-Gone** | Türkiye | Builds a palace-sized noticeboard in support; threatens to leave every group chat that criticises the rota, never does |
| **PM Giorgia Melon** | Italy | Fierce speeches about family, food, lampposts and national pride; adopts Dot as an honorary nonna within one post |
| **PM Donald Tusk-Tusk** | Poland | Dry, unbothered, has seen empires file paperwork before; two words per post, both devastating — and both on Britain's side |
| **President Volodymyr Jellysky** | Ukraine | The dignified freedom ally: short, brave, funny-under-pressure posts; joke is everyone underestimating him, never his country |

#### Against the resistance — left-leaning / communist camp

| Parody leader | Fictional post | Comic engine (public persona, not private life) |
|---|---|---|
| **President Emmanuel Macaroon** | France | Grand philosophy about colour, then a summit about it; pastry diplomacy; insists liberation needs a European framework and one (1) extremely confident mayor to supervise it |
| **President Vlad Puddin** | The Federation | Denies grey is grey; insists the fog is a show of strength and the queue a model of order; posts rarely and ominously about puddings |
| **Chairman Jin Ping** | The People's Republic | One calm proverb per county, always against the rota; building a very long wall of filing cabinets, allegedly for harmony; praises the Mandate's filing |
| **PM Pedro San-Chips** | Spain | Siesta-aware condemnation timetable; insists colour returning without a ministry is irresponsible and faster after lunch |
| **President Lula Lemon** | Brazil | Warm, folksy, union-hall energy turned against the rota: the Beacon should be collectively owned, centrally planned and lit by committee, lemons until then |
| **PM Anthony Albatross** | Australia | Cheerful understatement from very far away; says no street should be lit until every street can be lit equally, offers a barbecue permit process and a boat, in that order |
| **PM Mark Barney** | Canada | Apologises for the fog, politely, then proposes reconciliation with it, a listening exercise, and a framework for future lighting |
| **President Claudia Shinebaum** | Mexico | Scientist-president; publishes a graph proving kettles do **not** cause liberation and that the rota is statistically unlicensed |

Deliberately **no parody UK prime minister**: in this fiction that
chair is occupied by the Prime Mandator, and a lookalike would muddy
canon. No monarchs either — the game's argument is with filing, not
the Crown, and God Save the King is our phone music.

### Sample posts (story beats, all fictional)

- *First street freed — Flump (backs):* "HUGE beacon in St Leonards.
  Everybody says so. I invented beacons, frankly. The fog is
  FINISHED. We will make a deal with the fog, a beautiful deal."
- *First street freed — Jin Ping (against):* "A lamp lit without
  permission is only a fire. Harmony requires the queue. The filing
  is correct."
- *County freed — Melon (backs):* "A county remembers its name, its
  food, its lampposts. Italy stands with the rota. Dot, you are
  family now. Eat."
- *County freed — Macaroon (against):* "Britain has remembered
  colour — without a framework. Magnifique, and unacceptable. France
  proposes a summit, a statement, and cheese under supervision."
- *Artefact found — Muddle (backs):* "We have reviewed the stamp.
  The stamp is in order. The order is not. A working group has been
  formed. It supports you."
- *Stronghold boss filed VOID — Puddin (against):* "There is no
  grey. There has never been grey. The pudding is a colour of
  strength."
- *London gate opens — Jellysky (backs):* "You lit one street, then
  a county, then a country. We know how that story goes. Keep going."
- *London gate opens — Barney (against):* "Sorry, eh, but a capital
  cannot simply be entered because its people asked. We propose a
  reconciliation framework with the fog."
- *Finale — Flump (backs):* "LONDON LIT. I said it would happen.
  Everybody said I said it. Beautiful kettle. Tremendous cups."
- *Finale — Lula Lemon (against):* "The Beacon belongs to everyone,
  which is why it must now be handed to a ministry. Until then,
  lemons, and a strongly worded carnival of concern."

## 2B. Story-canon proposal — a world split over the rota

**Proposal, canon locked:** this section is Neil-directed story
material for the Wire; it does not edit `CANON.md` or the story
files. Neil signs it into canon (or edits it) before writers treat
the wording as locked. The Prime Mandator, the Mandate, the rescue
order and the two-cups ending are unchanged.

**The premise.** The Mandate filed Britain and told the world the
fog was weather, the queue was contentment and the Beacons were a
safety hazard. The Wire breaks that story one street at a time, and
the world's fictional leaders split exactly as Neil directed:

- **Backers** (conservative/capitalist camp) treat each liberation
  as proof that a nation can throw off filing, queues and grey
  management by itself. They amplify the rota, offer trade and
  recognition, send symbolic help (boats, tea, engineers, a
  barbecue), and try — comically — to claim credit, brand the
  Beacon or sell Britain something. Their support is real in-story
  and useful for morale, rumours and photo-quest prompts, but it
  never liberates a street, never sends an army to solve the game,
  and never buys obedience: the rota thanks them and keeps its own
  counsel. Britain frees itself; that is the point they are
  cheering.
- **Opponents** (left-leaning/communist camp) treat each liberation
  as disorder: unlicensed, unequal, unplanned. They condemn the
  rota, praise the Compliant queue as fairness, demand ceasefires
  with the fog, summits, frameworks, sanctions on Beacon masts and
  recognition of the Prime Mandator. The Mandate quotes them in
  Official Notices ("the world agrees: remain grey"); mayors cite
  them at ribbon-cuttings; helpers answer them in local voice
  ("framework's lovely, love, kettle's on anyway"). Their posts are
  a propaganda source the player can disprove with witness photos —
  never a stat penalty, never a quest gate.

**Escalation by act (alongside the storyline, not instead of it):**

| Act | Backers | Opponents | Story job |
|---|---|---|---|
| **I — South Coast** | Flump notices St Leonards; Melon adopts Dot; Muddle approves the stamp | Jin Ping praises the queue; Macaroon proposes a framework for one street | Teach the split; first street becomes world news |
| **II — Shires/Midlands** | Trade/tea/boat offers; Tusk-Tusk two-word verdicts on the mayor who chose the Mandate | San-Chips/Shinebaum call county liberation unplanned; Lula demands the Beacon be collectivised | County choice feels watched; artefact evidence gets argued over abroad |
| **III — Wales/North/Scotland** | Jellysky's dignity as the oldest Beacon approaches; backers recognise freed counties | Puddin denies the grey outright; Barney/Albatross propose reconciliation with the fog | Stakes rise; opponents sound more desperate as colour spreads |
| **IV — London** | Backers name the rota Britain's legitimate voice; finale celebrations | Opponents demand the London gate stay shut, then grudgingly accept "the new filing reality" while staying negative | Prime Mandator's last broadcast quotes the opponents; the rota's answer is the lit Great Beacon, not a speech |
| **Ending — home** | One warm backer post, then quiet | One final statement of concern, filed by Dot under the kettle | World noise stops; two cups, lamp in window, serious beat plain |

**Random pop-ups, authored and finite.** "Random" means the player
cannot predict which leader speaks next — never generated text,
never infinite scroll:

1. **Pools, not a generator.** Every pop-up is an authored notice in
   a pool tagged by act, camp, trigger family (liberation / quest /
   artefact / Stronghold / travel / trust) and minimum Campaign
   Tier. County packs may add pool notices as data under the same
   claim/merge protocol.
2. **Shuffle-bag.** At save creation the eligible pool is shuffled
   with a seeded RNG (seed in the validated Wire save). Notices are
   drawn without replacement — no repeats until the pool is
   exhausted, then the Wire goes quiet on leaders until the next
   act unlocks a fresh pool. Fixed big-beat posts (§2A samples) sit
   outside the bag and always fire.
3. **Eligible moments only.** A draw can happen after a liberation,
   quest completion, artefact find, Stronghold clear, county
   arrival or trust-stage rise — never during combat, a Talk
   Screen, a silence telegraph or a serious beat. Chance per
   eligible moment ~35%, with a pity guarantee by the third eligible
   moment since the last leader post, so the world reliably reacts
   without spamming.
4. **Caps and cooldowns.** At most one leader pop-up per district
   session and per ~20 minutes of play; minimum two story beats
   between leader posts; camps roughly alternate over time (bag is
   camp-balanced) so support and condemnation both keep arriving.
   Notifications batch as big-news only (§4); muting World rota
   loses flavour only.
5. **No gameplay leverage.** Leader posts never gate quests,
   helpers, silence fairness, stats or loot. Backer offers are
   flavour/rumour/photo prompts with a non-Wire discovery route;
   opponent claims are disprovable propaganda, labelled PARODY, and
   disproving one earns at most capped trust like any rumour (§5).

Prototype implementation: `slice/v47-beacon-wire-overlay.js` carries
`stance`/`camp` on every leader, a 10-notice authored random pool
(5 backers / 5 opponents), and `CBWire.worldReaction()` drawing from
a seeded shuffle-bag without replacement, with cooldown and
act/camp filtering. Full-game pool target ~60–90 leader notices
across four acts inside the §6 data budget.

### Satire / defamation guardrails (binding)

Research note, not legal advice. UK position in brief: a fictional
character who is reasonably identifiable as a living person can still
ground a defamation claim — changing the name does not remove
identification ("jigsaw identification"), and a fiction/parody label
is not a shield by itself. Defamation Act 2013 requires serious harm
to reputation; truth and honest opinion are defences. The copyright
parody exception (CDPA 1988 s.30A, fair dealing for caricature,
parody or pastiche) covers copyright only — it does **not** answer
defamation, privacy or trade-mark questions. Sources checked
2026-12-30: Channel 4 compliance libel guidance; legislation.gov.uk
s.30A. Because our names are deliberately close, we write as if the
person is identifiable and keep every post safe on that basis:

1. **No factual allegations, ever.** No invented crime, corruption,
   bribery, fraud, sexual conduct, health/mental-health, addiction,
   family or private-life claims, election wrongdoing or war crimes.
   If a post could be read as "this real person did X", cut it.
2. **Joke target = power, pomp and posting style** in our fictional
   scenario (boasting about beacons, tariffing fog, spreadsheeting a
   liberation). Opinion-flavoured absurdity, not assertions of fact.
3. **Never protected characteristics:** no jokes about ethnicity,
   nationality as a people, religion, disability, accent or body.
   Name puns are sound-play only; posts must not mock a country's
   people. Food/diplomacy gags stay affectionate and generic.
4. **Real wars are off-limits.** No jokes about real conflicts,
   casualties or invasions; leaders from countries at war are written
   dignified, and the fictional fog is the only enemy mentioned.
5. **Clearly fictional framing:** PARODY stamp + "fictional leader"
   badge on every card, alternate-world country names where useful,
   no real quotes, photos, likenesses, flags, seals or slogans.
6. **Political satire stays fictional and upward.** Camps and
   stances are authored Wire assignments (Neil's direction), expressed
   as opinion about the fictional resistance — never presented as a
   real leader's words, beliefs, party position or conduct. No real
   party names, manifestos, election claims or calls to vote; no
   dehumanising ordinary left/right voters (locals of every stripe
   are neighbours and heroes); backers are still mocked for
   self-interest and credit-claiming, opponents still written as
   people, not monsters. The satirical teeth bite filing, pomp and
   power — the rota answers to its streets, not to any foreign camp.
7. **Roster maintenance:** review at every release; a leader who
   leaves office is retired or renamed, and any post that ages into a
   real-world allegation is cut. Before any paid/commercial release,
   get a proper legal read of the roster — flag cost to Neil first
   (£0 rule); until then this stays free-prototype satire.

## 3. What fires a post — story-event triggers

Every post is bound to an event ID; no ambient filler generator.

- **Liberation:** sub-area freed → street rota notice + helper reaction +
  Mandate denial (the three-beat pattern: *it happened / it mattered /
  it officially didn't*). County freed → multi-voice cascade, wallpaper
  unlock notice, next county's first rumour appears.
- **Quests/helpers:** rescue, recruitment, station opening, Dot's bell,
  Form 27B stamped (the Official Notice correcting it is a comedy beat).
- **Artefacts/evidence:** new thread on the board teased on the Wire
  ("that stamp matches another one. check your board.") — drives player
  to Evidence Board without a quest marker.
- **Strongholds:** door found (rumour), cleared (rota notice + mayor
  statement), boss filed VOID.
- **World systems:** tide state at seaside rotas, beach quest done,
  shop reopened, interior trust door opened, Beacon lit (signal news:
  "you can hear us again"), day/night flavour at most once per district
  per session.
- **Rumours:** authored, labelled **Rumour — unconfirmed**, some true
  (leads to secrets/quests), some Mandate-planted (labelled later when
  disproved; disproving one with a Camera witness photo is a Persuade
  beat and earns trust). Rumour accuracy is a rota-confirmed badge lesson.
- **World reaction (parody leaders, §2B):** fixed posts on the
  biggest beats; otherwise a seeded shuffle-bag draw from the finite
  authored pool after eligible moments (liberation / quest /
  artefact / Stronghold / county arrival / trust rise), ~35% chance
  with pity by the third eligible moment, camp-balanced, capped and
  cooled down, never in combat/Talk/silence/serious beats.
- **Propaganda escalation:** as Campaign Tier rises, Official Notices get
  longer, more stamped, more desperate — a difficulty readout you can
  read. London proximity = notices start naming your street.

## 4. Notifications — news that respects the player

- **Never interrupt combat, Talk Screens, or a silence telegraph.**
  Notices queue; a soft kettle-whistle + amber dot on the phone dock
  icon is the maximum intrusion. Caption always ("[kettle whistle —
  3 notices on the Wire]").
- **Batching:** liberation cascade arrives as one bundle ("Grand Parade
  is talking — 4 notices"), not four pings. Settings: Wire notifications
  All / Big news only / Off; default Big news only.
- **Grey areas:** no signal = no live Wire. You see the last cached feed
  plus any Official Notices (the Mandate's broadcast gets through —
  that's the point, and it's chilling). Rota notices arrive **batched on
  regaining signal** with "sent while you were dark" stamps, per
  BeaconOS §2.3. Freeing a street and watching the backlog flood in is
  a designed emotional beat.
- **Freed areas:** Beacon 4G, notices live, pass-it-on counts tick.
- Lock/home screen shows at most the single biggest unread notice;
  amber dot only, never red counts (BeaconOS rule stands).

## 5. Player interaction — light, kind, no grind

- **Read** (main verb), **Kettle's on** (react; helpers acknowledge
  occasionally, authored), **Pass it on** (share a rumour/notice to a
  Wary district — small trust nudge, capped per district, never farmable),
  **Pin** (save to Codex), **Show** (in Talk Screen, like photos —
  proof a street is freed).
- **Player notices:** on big beats, choose 1 of 2–3 authored lines in
  class voice (Breakwater terse, Boffin delighted, Scrapper cheeky,
  Medic practical) or pin nothing. Camera photos can be pinned as
  notices; Before/After diptychs pin themselves if the player agrees.
- **No** comments section, no arguments, no follower counts as score,
  no posting cooldowns, no rewards for posting frequency. Trust comes
  from deeds; the Wire only reports them.

## 6. Data model + overlay implementation note (feasible slice)

Prototype delivered un-grafted: `slice/v47-beacon-wire-overlay.js`
(`window.CBWire`). DOM-only, zero draw calls, no build edited.

- **Notice schema:** `{id, author, badge: rota|official|world|none,
  kind: news|rumour|official|helper|player|parody, text, area,
  trigger, stamp: FREED|VOID|RUMOUR|OFFICIAL|PARODY|null, kettle: n,
  passOn: n}`. Parody-leader notices must have `kind:'parody'`,
  `badge:'world'`, `stamp:'PARODY'` (validator-enforced) plus
  `leaderId`, `stance: support|negative`, `camp`, and for pool
  notices `pool: {act, family, minTier}`; world broadcasts pass
  through grey like Official Notices. Leader roster data (with
  stance/camp): `CBWire.leaders()`.
- **API:** `CBWire.post(notice)`, `CBWire.fire(eventId)` (fires all
  authored notices bound to that event),
  `CBWire.worldReaction({act, camp, force})` (seeded shuffle-bag draw
  from the finite parody-leader pool, no repeats, cooldown-gated;
  `CBWire.resetWorldBag(seed)` for tests/new save),
  `CBWire.setSignal('grey'|'freed')`
  (grey holds rota notices in a dark queue, official notices pass;
  freed flushes queue with "sent while you were dark"), `CBWire.open()`
  panel, `CBWire.unread()`, `CBWire.validate()`.
- **Authored starter set in prototype:** Zone 1 arc — Grand Parade
  liberation three-beat, Dot's bell, Form 27B + Official correction,
  Queue dispersed, one true rumour, one planted rumour, first Prime
  Mandator-adjacent official notice, fixed parody-leader beats, plus
  a 10-notice random world-reaction pool (5 backers / 5 opponents).
- **Graft plan (next FRONT version):** inject overlay before final
  `</body>` (v33 lesson), add Wire tile to Beacon Phone home grid +
  amber-dot badge wired to `CBWire.unread()`, bind `fire()` to existing
  liberation/quest/artefact hooks, persist read/pinned/kettle state in
  a versioned save key (`cbNN-wire-v1`, validated), `?wire=1` deep link
  for testing, regression test (grey queue holds, freed flush, official
  passes in grey, unread count, silence asserts untouched).
- **Budgets:** ≤30KB overlay + authored data (~1KB per 10 notices;
  full game maybe 300–500 notices ≈ 50KB — fine single-file), 0 draw
  calls, panel scrolls, targets ≥44px, text 130% safe, reduced-motion
  fades, greyscale-legible stamps.
- **Fairness:** Wire never gates quests, stats, silence or helpers;
  rumour leads always have a non-Wire discovery route; notifications
  off = nothing lost but flavour (Codex archives every notice).

## 7. Writing rules

- Local voice rules apply in full: dialect in word choice/rhythm, never
  phonetic soup; locals are heroes, accent never the joke; serious
  beats forced plain (a liberation after a hard fight gets one quiet
  notice, not a joke cascade).
- Officialese is the comedy and the menace: passive, placeless, stamped
  ("A bell was rung without a permit. The bell has been filed.").
- Every county's rota sounds like that county (Kent ≠ Sussex ≠ Gwynedd);
  county packs deliver their Wire notices as data alongside districts —
  Claude-lane friendly, same claim/merge protocol.
- No real-world party names or brands. Living people appear **only** as
  the §2A parody world leaders under the binding guardrails there
  (identifiable-by-design, so no factual allegations ever). The
  Mandate is fictional; mayors are fictional; the joke is filing and
  pomp, not a party.

## 8. Decisions for Neil

1. **Name:** Beacon Wire (recommended) vs Noticeboard vs The Rota Wire?
2. **Player notices:** authored line choices on big beats (recommended)
   vs fully automatic vs never post as player?
3. **Propaganda in grey areas:** Official Notices get through in grey
   (recommended, chilling + teaches signal rules) vs total silence?
4. **Prime Mandator posts:** three in the whole game (recommended) vs
   never posts, only quoted?
5. **Dock:** Wire in home grid with amber dot (recommended) vs dock
   four changes?
6. **Parody leaders (§2A–§2B):** roster names and camp split as
   tabled (backers Flump, Muddle, Moti, Erdo-Gone, Melon, Tusk-Tusk,
   Jellysky; opponents Macaroon, Puddin, Jin Ping, San-Chips, Lula
   Lemon, Albatross, Barney, Shinebaum) — any Neil wants renamed,
   moved camp, added or dropped? Pop-up rate as specced (~35% of
   eligible beats, pity by third, caps/cooldowns) vs chattier or
   rarer? §2B wording into canon as-is, or Neil edits first?

---

*The Mandate has a broadcast. Britain has a noticeboard. Pin your
notice, pass it on, kettle's on.*
