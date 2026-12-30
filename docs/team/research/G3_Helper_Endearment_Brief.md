# G3 helper endearments: research for Neil

Proposal, canon locked. Research only; no G3 dialogue. Main 0124f7c, latest v66; £0. Paths are under `docs/`, except **v66** = `game/Crusade_Britain_v66_EnemyVoice.html`. **ED** = `ENDEARMENT_DIALOGUE.md`.

All nine helpers are in canon: `STORY.md:33` says every helpful NPC "is named after a place in the United Kingdom". No birthplaces are stated; the regions are homes or home voices, which travel with each helper (`ED:24`).

| Helper | Region (canon/flagged) | Term | Trust stage |
|---|---|---|---|
| Dot | Sussex coast home/voice; namesake Dover is Kent | love [1] | Neutral service |
| Sal | Whitby, Yorkshire (supporting doc) | flower [4] | Helper |
| Priya | York, Yorkshire | love [1,4] | Neutral service |
| Ken | Kenilworth, Warwickshire | mate [1] | Neutral service |
| Jess | Carlisle, Cumbria (supporting doc) | love [1] — flagged | Helper |
| Tomos | Swansea; canon confirms Welsh | lovely [2] | Neutral service |
| Finn | Oban, Scotland | pal [2,3] | Neutral service |
| Ruth | Kendal, Cumbria | marra [2,5] — flagged | Lampkeeper |
| Mags | Rye, East Sussex (supporting doc) | love [1] — existing only | No new use |

The documented regions leave few distinct terms: Yorkshire offers *love* and *flower* for either gender; Cumbria offers *love* and *marra* (`ED:32,35`). Dot and Priya already use *love* in existing dialogue. Mags retains only her existing usage.

Evidence:
- `V20_LORE_HELPERS.md:168–175`: Dot "Sussex "love"", Priya "Yorkshire "love"", Ken "Shires "mate"", Jess "Northern practical", Tomos "Welsh "bach"".
- `L8_ENDGAME_COOP.md:125–131` labels homes "canon home" for Dot (Sussex), Ken (Shires), Tomos (Swansea), Priya (York), Ruth (Kendal), Finn (Oban).
- `BEACH_MATERIALS.md:111`: "Whitby (Sal's home)". `UK_HISTORY_LANDMARKS.md:124`: "Jess Carlisle's home turf". `V24_ACT1_ZONES.md:245`: "Mags Rye's home ground". `WORLD_DEEP_DIVE.md:91`: Tomos is "Quiet, Welsh, immovable."

## Shared rules
No endearments at Hostile/Wary. Neutral permits polite service terms; Helper permits the signature term; Lampkeeper unlocks only non-romantic close terms (`ED:43–49`). Use standard spelling, sparingly, independent of hero gender, and honour Reduced settings. **Grey:** every helper withholds the term. **First freed:** once that area is freed, one plain practical line carries the signature term if trust allows; otherwise convey place without an endearment. Keep all serious beats free of endearments and jokes: Mags, both two-cups scenes, the Queue, Dot's Bell and the mayor argument, plus the additional beats in `LOCAL_VOICE_LANDMARKS.md:53–55` (Sal's camp, Priya's Canceller, Ken's guilt, Ruth's whisper, relightings).

## Cautions and grey → freed
- **Dot** (fisher, 71): Don't repeat *love* every line or make it romantic; *sweetheart* once, at Lampkeeper. Grey: wary directions. Freed: reopens her station in welcome.
- **Sal** (builder, guilt over a camp): *Flower* is dated [4]; no flower jokes or patronising *lass/lad*. Grey: safety instructions only. Freed: declares a repaired space usable.
- **Priya** (carer, 30s): Avoid carer's condescension; don't infer speech from her name. Grey: brief care instructions. Freed: welcomes a neighbour back to care.
- **Ken** (teacher, 80): Avoid *son*, old-age jokes and East Midlands *duck*. Grey: shares little history. Freed: offers a local historical detail.
- **Jess** (rail engineer, 20s): Railway practicality; use rarely. Grey: route status only. Freed: announces the line is open.
- **Tomos**: No *boyo*, mining clichés or phonetic accents; keep *cariad* for close ties. *Lovely* is widespread, not Wales-specific [2]. Grey: mentions the lost harvest. Freed: offers shared food.
- **Finn** (bard): Avoid gendered *hen* and stage-Scottish spelling; keep *pal* warm. Grey: says little. Freed: notes that music has returned.
- **Ruth** (distrustful hunter): *Marra* is mainly West Cumbrian [5]; use it only as earned friendship, never *pet*. Grey: short warning. Freed: notes a safe path, adding *marra* only at Lampkeeper.
- **Mags**: Dies in the prologue and returns in memory. Her existing line uses *love* (`OPENING_SCENE.md:24`); add none. Grey and freed: keep her memories plain and let a living Rye local mark liberation.

Recommend **none** of doll/queen/treacle; this meets both your limit and ED's "one authored character each max" (`ED:40`). No cock/cocker or boyo; no babe/baby/honey to strangers.

## Canon conflicts
1. **Ruth:** `ED:34` assigns her *pet* under North East, and v66:26767 tags her `north-east`. `LOCAL_VOICE_LANDMARKS.md:261` reserves *pet* for Geordie NPCs. v66's Cumbria list has only *love*, from Helper (v66:26669), which conflicts with Neutral use and excludes *marra*.
2. **Trust gates:** `ED:49` puts Tomos's *bach* and Priya's *flower* at Lampkeeper; v66 unlocks both at Helper. v66:26756 has Dot say *sweetheart* when the bell quest is accepted. If a signature is locked, v66 `addressFor` (26688) can return a different term.
3. **Grey/serious lines:** v66 grey scenes already use endearments (26753–26772). The serious Bell quest contains *love* (15697–15712), as does a grey-area refusal in `V20_LORE_HELPERS.md:179–180`. `TEAM_BRIEF.md:110–111` records an ending phrase with *love* at two cups. `ED:47` allows Neutral service terms in a queue, while `ED:51` makes the Queue serious; lines 51 and 70 allow narrow exceptions. Follow your stricter rule for new lines.
4. **Finn:** `LOCAL_VOICE_LANDMARKS.md:292–293` says Finn uses "warmth without address term"; `ED:36` allows *pal/name*. Prefer no term by default, with *pal* only if a signature is required. Those docs also differ on *hen*: Glasgow versus Scotland/Northumberland.
5. **Continuity:** Sal's pronouns differ: he (`ACT1_QUESTS.md:19`) and she (`STORY_COMPLETE.md:68`). Older names remain (D Tomos/D Tomo, Mags Vale; `STORYLINE_BREAKDOWN.md:64–65`). v66:23043 places Mags on a Canterbury rota. `LOCAL_VOICE_LANDMARKS.md:60–61` allows rare *cock*, later banned. `ED:50` wants the first freed line to carry the place's term, but trust and liberation are separate (`RESISTANCE_PROGRESSION.md:49`).
6. **Enemy overlap:** G2/v66 enemies weaponise *love*, *mate*, *pal*, *pet* and *duck*; zombies echo *love*, *pet*, *duck* (`enemy_voice_pack.json`). Shared words are intentional contrast (`ED:73`); tag helper lines *sincere*.

Silence invariant unchanged (`RULES.md`): no HP loss or movement slow; main weapon, skill 1, movement and potion always work; only skills 2–3 lock for 2.0 s; honest 0.9 s telegraph; no indoor silence casters. No endearments during the silence telegraph cue.

## Sources
1. [Leeds: Winning words](https://dialectandheritage.org.uk/the-great-big-dialect-hunt-the-results-are-in/making-friends-and-enemies/winning-words/)
2. [Leeds: North and South](https://dialectandheritage.org.uk/the-great-big-dialect-hunt-the-results-are-in/making-friends-and-enemies/north-and-south/)
3. [Daily Record: Scottish pet names](https://www.dailyrecord.co.uk/scotland-now/classic-scottish-nicknames-people-outside-37586245)
4. [Yorkshire Post: Ian McMillan](https://www.yorkshirepost.co.uk/news/opinion/columnists/i-call-men-love-because-im-from-yorkshire-and-its-just-what-we-do-ian-mcmillan-4285664)
5. [The Mail: Cumbria dictionary](https://www.nwemail.co.uk/news/barrow/16432943.can-you-have-a-craic-in-cumbrian-banter-in-barrovian-we-attempt-to-draw-up-a-definitive-cumbria-dictionary/)
6. [Omniglot: Welsh endearments](https://www.omniglot.com/language/endearment/welsh.htm) (bach, cariad)

## Cross-check with Grok Bot's notes (same commit 0124f7c)
Grok Bot independently flagged the same conflicts: Ruth (Kendal, Cumbria) assigned North East *pet*, which LOCAL_VOICE_LANDMARKS §3.7 reserves for Geordie NPCs; Finn has *pal* in ED but no address term in LVL §3.7; Sal's pronouns differ between canon files; Priya's *flower* unlocks at Lampkeeper in ED §3 but at Helper in v66; Tomos's name varies (Tomos / D Tomos / D Tomo).
Still unknown in canon: birthplaces for all nine helpers (only homes/home voices are stated), and personal signature terms for Sal, Jess and Mags (terms above for Sal and Jess are regional recommendations, flagged).
Grok Bot's notes: /workspace/cb-research/helper-endearments-assist.md
