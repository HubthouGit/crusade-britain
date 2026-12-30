# Crusade Britain — English Terms of Endearment & Cutscene Dialogue

**Status:** Research + graft-ready prototype (lane D hardening 2026-12-30), £0, canon locked, no build edited (v59 untouched), nothing hosted. Exact injection: `DIALOGUE_GRAFT.md`.
**Origin:** Neil, 2026-12-30: calling Nox “love / darling / sweetheart” is “just how us English are”; research it and whack it in the game for NPCs; good NPCs and the player need cutscene dialogue, and the player must have their own dialogue too. Follow-up same day: **low-level enemy NPCs don't have cutscenes; mini-bosses and big bosses do get cutscenes before any action starts, i.e. when they're fighting** (pre-fight intro, §4A).
**Companions:** `LOCAL_VOICE_LANDMARKS.md`, `NPC_CUTSCENE.md`, `RESISTANCE_PROGRESSION.md`, `BEACON_WIRE_SOCIAL.md`.

## 1. The finding, plainly

Neil is right, with one important split the game must model:

1. **Regional stranger-endearments** — *love, duck, pet, hen, bab, flower, chuck, my lover* (West Country) — are often ordinary friendly address to strangers, customers and neighbours. They soften a request, mark “we're all right here”, and carry no romantic claim by themselves.
2. **Intimate endearments** — *darling, sweetheart, my love, cariad, mo chridhe* — can be tender between partners/family, warm from an older person to a younger one, theatrical among colleagues, or patronising/creepy from the wrong stranger in the wrong tone. Context is the meaning.

So the game rule is not “sprinkle love everywhere”. It is: **the right word, from the right person, in the right place, at the right trust stage — and never as a joke at the local's expense.**

Research notes checked 2026-12-30: University of Leeds Great Big Dialect Hunt reporting found *mate* and *love/my love* the commonest endearments including to strangers, with a large minority using none; regional reporting consistently places *duck* in Stoke/Derby/Leicester, *pet/hinny* in the North East, *hen* in Scotland/Northumberland, *bab* in Birmingham, *my lover* in the West Country, *chuck* in Lancashire/Manchester, *flower/petal* in northern England. Welsh *cariad* means love/darling/sweetheart and *bach* (literally little) is added to names or used as dear; *cariad bach* is little darling. Corpus research on *love* warns its use is changing and can also do joking/performative or other-deprecating work — tone and relationship decide.

Sources (facts only, no text copied): Leeds dialect-hunt reporting via search summary; Cambridge Dictionary usage labels as reported there; Dictionary of the Scots Language *hen* as reported there; Omniglot/We Learn Welsh on *cariad/bach*; Baumgarten, “Love as a Term of Address in British English” (Contrastive Pragmatics, corpus study). Re-verify per county at build time, same as beach material.

## 2. Regional address table (game data)

One signature term per NPC, from where they're **from**, kept when they settle elsewhere. Officials/Mandate: no *sincere* endearment — placeless is their tell. Enemy NPCs may weaponise one (see §3A): the warmth is fake, and the player should hear the filing cabinet inside it.

| Region | Signature terms | Use | Avoid / caution |
|---|---|---|---|
| Sussex coast (home) | love, mate | Dot: “love”. Hero: mostly name/mate, sparing. | Don't make every southerner say love; south uses mate/name more. |
| Kent / London / South East | mate, darlin' (older/working, sparing), treacle (dated Cockney, one character max) | Market warmth, cab/shop voices. | Treacle can read caricature; never hero default. |
| Hampshire/Dorset/Cornwall/West Country | my lover, me handsome (Cornwall), babber (Bristol) | Shop/pub greeting; explain by context once. | “My lover” is not romance; don't play it for cheap laughs repeatedly. |
| East Midlands / Stoke | duck, me duck | Canal/market NPCs. | Not poultry jokes. |
| West Midlands / Birmingham | bab | Warm, all-gender local address. | Not “babe” (different, flirtier). |
| Shires / Warwickshire | mate, love (older), duck only if East Mids origin | Ken plain; locals practical. | Don't import duck into Kenilworth without origin. |
| Yorkshire | love, flower, lass/lad (age/relationship gated) | Priya: love/flower sparingly. | Lass/lad can patronise adults; gate by age/familiarity. |
| Lancashire / Manchester | chuck, love, our kid (family/close), kidda (Liverpool) | Chuck warm; our kid only close. | Queen/kidda character-specific, not generic. |
| North East | pet, hinny, petal, marra (close friend) | Ruth/Kendal route voices; pet signature. | Pet to a stranger is local politeness there, not ownership. |
| Cumbria | love, marra (some areas), name | Plain, sparing. | Don't over-dialect. |
| Scotland / Edinburgh | hen (to women/girls, familiar), pal, love (some), doll (dated, character-specific) | Finn Oban: pal/name; Edinburgh locals hen only where natural. | Hen is gendered; never to hero unless hero presentation/context fits and character would. No “och aye” soup. |
| Wales / Gwynedd | cariad (close/family/partner), bach after name, lovely (English-speaking Wales), butty (South Wales male acquaintance, dated/mining) | Tomos: bach/lovely; cariad reserved close. | Cariad to a stranger overclaims intimacy. Bach pronunciation/mutation: fy mach i only if writer sure. |
| General intimate | darling, sweetheart, dear/dearie, hun | Older NPC to younger, family, partners, theatre/media colleague darling. | Stranger darling/sweetheart can condescend; villain using it = chilling control, deliberate. |

**Banned/rationed:** *cock/cocker* (reads caricature/double meaning now), *boyo* (dated, can belittle), *doll/queen/treacle* (one authored character each max), *babe/baby/honey* as stranger address (flirt/condescension risk), any term used to mock accent, age, gender or class.

## 3. Trust progression — endearment is earned address

Tie to resistance trust (Hostile → Wary → Neutral → Helper → Lampkeeper):

- **Hostile/Wary:** name, no term, or formal distance. “You're not from round here.” A wary local withholding *love* tells the player more than a trust bar.
- **Neutral:** regional stranger term may appear in service contexts (shop, pub, queue) — politeness, not friendship.
- **Helper:** signature term + name (“Dot's bell, love — you did that.”); hero may answer in kind if player chooses warm line.
- **Lampkeeper / close:** intimate terms unlocked where character-true: Dot *sweetheart* once, Tomos *bach*, Priya *flower*, Finn *pal* becoming *marra*-equivalent only if story earns it. Never romance-locked; this is neighbour-love.
- **Grey vs freed:** grey areas — officials use no endearment, Compliant queue uses remembered fragments (“…love… sign here, love…” zombie echo is horror because the word survived the person). Freed areas — address terms return with colour, lamps and signal. First freed local line should carry the place's term.
- **Serious beats plain:** Mags' death, two cups, Queue, Dot's Bell core, mayor argument — endearment only if it is the wound itself (“Kettle's on, love” at two cups), never decoration.
- **Player choice:** hero lines offer warm / plain / dry variants; choosing plain never punishes, choosing warm never flirts by accident. Settings: “Familiar address: Full / Reduced” reduces stranger endearments for players who dislike them; story-critical terms remain.

## 3A. Enemy endearments — sarcastic, condescending, weaponised (Neil, 2026-12-30)

Enemy NPCs use terms of endearment **negatively toward the British resistance**: not affection, but belittling. The horror/comedy is a warm word with cold intent — the Mandate has learned the *word* for neighbourliness and none of the meaning.

### How each faction does it
- **Officials / Caseworkers:** procedural syrup. “Sweetheart, your resistance has been noted and filed.” “Darling, the queue is that way.” Term first, form second; never raise voice. Wrong-region term is a tell: a placeless official saying “duck” in Sussex proves they read it in a briefing.
- **Hecklers:** sharp-procedural mockery, telegraphs attacks. “Aw, love. Brought a bell to a filing fight?” Short, public, aimed at making the hero look small in front of the queue.
- **Mayors:** performative pity. “My dear volunteer, colour doesn't feed a town.” Endearment as stagecraft; loses on consent when hero answers plainly.
- **Binders / Cancellers (silence casters):** hushed, intimate, wrong. “Hush now, sweetheart.” — but the silence telegraph caption/cue stays identical and unmasked; taunt never replaces the fairness signal.
- **Enforcers:** matey threat. “Mate. Walk away while walking's approved.” *Mate* with no mate in it.
- **Woke Zombies:** whisper echo only, never sarcasm of their own: “…love… sign here, love…” The stolen word is the wound.
- **Prime Mandator:** no sarcastic endearment, ever. False reassurance only (“I kept you safe”), which is colder. If he ever says “my dear” it is one authored finale beat, Neil-approved, not a bark pool.

### Rules
1. **Sincere vs weaponised is data:** every line tagged `addressMode: sincere|weaponised|echo|none`; validator rejects enemy sincere and ally weaponised (except authored betrayal).
2. **Frequency cap:** max 1 weaponised term per enemy per encounter bark pool draw; cooldown, shuffle-bag, never every line — sarcasm repeated becomes pantomime.
3. **Serious beats plain:** off in Mags/two cups/Queue core/mayor argument climax; the mayor may start syrupy and must drop it when losing.
4. **Never** gendered/age/class/accent mockery, never slurs, never sexualised “sweetheart” to a minor-presenting character, never during silence telegraph audio cue.
5. **Hero answers:** player choices can call it out plainly (“Don't sweetheart me. Stamp the form.”), dry (“Love's earned round here. You're not.”), or ignore and act — all equal outcome, NPC reaction differs. Resistance locals may answer for hero once freed: “He's not your love, darling. He's ours.”
6. **Trust payoff:** as area frees, enemy terms lose audience — queue stops laughing, locals use the real term back. Same word, opposite meaning, is the liberation in miniature.

## 4. Cutscene dialogue — player has a voice

Extends `NPC_CUTSCENE.md` Talk Screen. Good NPC scenes are **two-way**: NPC line → hero spoken line (not just a menu label) → NPC reaction → choice. The hero is an ordinary St Leonards volunteer: plain, short, dry, allergic to speeches; class flavours the same line, never rewrites character.

### Scene grammar
1. Face each other in world (0.3s), fade/letterbox, HUD hides, place stamp shows.
2. NPC speaks one line (≤90 chars). Tap completes, tap advances.
3. Hero answers aloud in dialogue box with name plate **YOU** (or hero name if set): the chosen line is *spoken in full*, light shifts hero-side. Choices are full lines ≤64 chars, 2–3 options, ≥48px, untimed, polite exit always on quest offers.
4. NPC reacts to tone (warm/plain/dry) with a short authored reaction; flags/trust/quest effects are data.
5. Quest card / item / trust change shown once, fade back, 1s grace, tracker live. Single pause owner; no combat/telegraph/silence timer runs under scene; skip replays summary, never skips rewards.
6. Seen-flag per beat; re-talk becomes bubble reminder with signature term.

### Hero voice by class (same intent, different mouth)
- **Breakwater:** door-supervisor calm. “Not tonight. Talk first.” / “I'll fetch it. Mind the steps for me.”
- **Boffin:** precise, delighted by systems. “Signal's dead because someone filed it. Interesting.” 
- **Scrapper:** direct, warm underneath. “Say the word. I'll sort the bell.”
- **Street Medic:** triage-kind. “Sit. Breathe. Then tell me who needs what.”
- All classes share core lines for canon beats so story never forks by class; class line is flavour choice, equal outcome.

### Choice types
`accept`, `ask`, `decline`, `direction`, `argument`, `flavour` (existing) + `warmth` (tone only, NPC reaction + address-term unlock check). No cruel-to-helper option. Argument choices vs mayors/Mandate can be sharp; neighbours get decency with teeth aimed past them.

## 4A. Cutscene tiers — who stops the game (Neil, 2026-12-30)

| Tier | Presentation | Rule |
|---|---|---|
| Ally / named helper | Talk Screen | Full two-way cutscene (§4). |
| Named story confrontation (mayor argument, Form 27B caseworker) | Talk Screen | Conversation, not a combat encounter — colder grade. |
| **Mini-boss / big boss** | **Boss intro cutscene** | **Before any action starts**: face-off, 2 lines, hero answers (argument/flavour choices), then fight. Queue Warden, Castle Binder, Deputy Registrar, mayors-as-bosses, Prime Mandator finale. |
| **Low-level enemy NPC** (shambler, heckler, generic official/enforcer, zombie trash) | **Bark only — no cutscene, ever** | Weaponised-endearment bark (§3A) in-world, straight to action. No fade, no pause, no letterbox. |
| Minor NPC | Bubble | One-liners, reminders, shop flavour. |

### Boss intro fairness contract (validator-enforced)
1. **Pre-fight only** (`phase:'pre-fight'`): triggers on arena entry/aggro threshold, before boss or adds act. Never mid-fight, never on phase change (phase barks in-world instead), never interrupting a live silence telegraph.
2. **Skip to fight** always visible; skipping costs nothing — same arena state, positions, HP, cooldowns as watching. Seen-flag: repeats (wipe/retry) default to instant skip prompt.
3. **Nothing runs during the scene:** no damage, projectiles, summons, silence countdown or telegraph; single pause owner as Talk Screen. Intro never casts Silence or pre-telegraphs it — Binder intro ends, 1s grace, *then* honest 0.9s ring rules as always (0 HP, main weapon/skill 1/potion work, skills 2–3 lock 2.0s).
4. **Choices are voice, not stats:** argument/flavour only; no buff/debuff/damage/quest/trust/silence effects in boss choices. Hero can call out weaponised endearment (“Don't sweetheart me”); outcome identical, reaction differs.
5. **Exit clean:** arena positions reset to authored starts, 1s grace, input live immediately, tracker/boss bar appear after fade — never a first-frame hit.
6. Serious finale plain: Prime Mandator intro has no sarcastic endearment; false reassurance only.

## 5. Prototype

`slice/endearment-dialogue-overlay.js` (`window.CBDialogue`, un-grafted, DOM/data only, 0 draw calls):
- `TERMS` regional table with region/trust/intimacy gates; `addressFor(npc, trust, context)` returns term or null (officials always null, serious beats plain unless flagged).
- `ENEMY_TAUNTS` faction pools + `enemyAddress()`; `SCENES` four authored proof scenes (incl. Form 27B official weaponised-sweetheart confrontation): Dot Dover (Sussex love → sweetheart earned), Tomos Swansea (bach/lovely, cariad reserved), Ruth Kendal (pet/hinny) — each NPC line, hero spoken choices (warm/plain/dry + accept/ask/decline), NPC reactions, effects data.
- **Cutscene tiers (§4A):** `CUTSCENE_TIERS` + `presentationFor(entity)` / `canCutscene(entity)`; every scene carries `tier` + `presentation`. `BOSS_SCENES` three pre-fight intros (Queue Warden mini, Castle Binder mini, Prime Mandator big) with Skip-to-fight renderer label.
- Validator: line lengths, 2–3 choices, polite exit on quest offer, no banned terms, officials no endearment, serious-plain, hero line present before reaction; **tier gate** (low-enemy/minor scene rejected, presentation must match tier), **boss fairness** (pre-fight, skippable, ≥1s grace, no quest gate, argument/flavour choices only, no buff/debuff/damage/quest/trust/silence effects), Mandator no sarcastic endearment. `play()` refuses invalid/non-cutscene-tier scenes.
- Renderer: letterbox panel, place stamp, name plates, choice buttons ≥48px, tap advance, skip summary; pause-owner hooks are callbacks for graft (`onEnter/onExit`), no quest logic owned.
- Save shape `cb-dialogue-prototype-v1`: seen beats, last choice, warmth count, familiar-address setting; validated.

Tests: `slice/test-endearment-dialogue.mjs` 88 PASS/0 FAIL + `slice/test-endearment-dialogue-dom.mjs` 14 PASS/0 FAIL (fake DOM: skip-to-choices, ask loop, single-owner, onExit-once, escaping). Hardened: validator (addressMode/effects/region/serious-plain/banned-in-reactions), `bind()/configure()/shouldPlay()/registerScene()/HOOKS`, enemy cap 1/encounter.

## 6. Graft note (next FRONT build) — superseded in detail by `DIALOGUE_GRAFT.md`
Inject overlay before final `</body>` (anchor file tail: v59 has 5 `</body>` strings; CB23Cutscene double-screen and no-global-pause warnings there); rename save `cbNN-dialogue-v1`; bind Talk Screen trigger to main NPC interact (face-each-other + fade), pause stack single owner with phone; convert Dot's Bell first, then Form 27B official (weaponised sweetheart — contrast), then Queue; county packs deliver NPC voice + scenes as data validated by `CBDialogue.validateScene`; Wire notices may quote one freed line with term. Regression: silence invariant untouched, no scene during live telegraph, skip/replay, portrait/landscape, Reduced setting.

## 7. Neil decisions flagged
1. Hero name plate: “YOU” vs chosen name. 2. Familiar-address Reduced setting default Full. 3. Dot sweetheart moment placement. 4. Treacle/doll/queen single-character use or cut. 5. Class flavour lines on every scene vs key scenes only (recommend key scenes + barks).
