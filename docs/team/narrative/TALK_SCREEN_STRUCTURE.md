# proposal, canon locked

# Talk Screen two-way scenes — proposed standard

For Neil. £0; text and existing systems only. Docs are in `docs/`; **v66** = `game/Crusade_Britain_v66_EnemyVoice.html`, which carries the v61 `CBDialogue` data. Separate v61 and boss-contract files were not present in the local repo.

**1. Tiers** (Neil 2026-12-30: `TODO.md:75–79`, `ENDEARMENT_DIALOGUE.md:98–105`, `STATE.md:19`)
| Tier | Use | Data |
|---|---|---|
| Ambient bark / bubble | Low-level enemies: bark only, never a cutscene. Minor NPCs, stations and reminders: one-line bubble. | `low-enemy`/`bark`; `minor`/`bubble` |
| Two-way Talk Screen | Player-initiated first meetings, recruitment, main-quest accept and turn-in (`Dot's Bell → Form 27B → The Queue`), consequential choices, named confrontations (`NPC_CUTSCENE.md:73–83`). | `ally` or `named-story`/`talk` |
| Boss pre-fight intro | Mini and big bosses only, before any action; 1–2 boss lines (validator max 3), one hero answer; **Skip to fight**, then 1 s grace. No quest gating or combat effects. | `mini-boss`/`big-boss`/`boss-intro`, `phase:'pre-fight'` |
| Serious beat | Not a separate tier: a register switch on any of the above, for Mags' death, two cups, The Queue, Dot's Bell and the other beats in `LOCAL_VOICE_LANDMARKS.md:53–55`. | `seriousPlain:true` |

**2. Grammar.** Open on the player's interaction: face each other (0.3 s), fade, place stamp, then the NPC opens with one line, or two if existing wording needs splitting. An exchange is NPC line → hero spoken choice → short NPC reaction. Target two exchanges, **maximum three** (boss: one); an optional ask loop is allowed once per scene. Offer **2–3 untimed replies**: normally warm, plain and dry, all with the same quest outcome. Quest offers use accept / ask / polite decline. No reply may be cruel to a helper; the hero's dry humour aims past neighbours at the Mandate (`CANON.md:59–60`). **Exit:** every non-boss scene keeps a persistent polite "Leave" control; declining keeps the quest and its marker. **Clue/evidence slot:** at most one, at the closing exit, showing the quest card or an item card. An offer only names where to find something; an artefact appears only after the player picked it up by hand and, where required, returned it. Never grant on zone entry.

**3. Line length — pending Neil decision** (`STATE.md:19`; `DIALOGUE_GRAFT.md:70–73`). Keep the built caps: **NPC lines, reactions and sound captions ≤90 characters; hero choices ≤64**, targeting ≤75 and ≤48 for new writing. Split existing canon wording at sentence or clause boundaries without changing words; do not adopt shorter rewritten prototype lines silently. The v66 dialogue text is 19 px (`v66:26957`): at 740×360, about 670 px is usable, and a 90-character sample fitted two lines at 100–150% in a desktop font estimate. The game is landscape-only, so 360×740 shows the rotate prompt (`L7_ONBOARDING_ACCESSIBILITY.md:18`); if rotated mid-scene, the same sample needs about 3–5 lines in the ~292 px width. Dialogue text is itself the caption, with the speaker's name above it (`NPC_CUTSCENE.md:338–345`); at larger text sizes, grow or scroll the dialogue box rather than clipping. Verify on Neil's reference phone.

**4. Serious-beat switch.** Set `seriousPlain:true` before the beat starts and clear it on exit. Suppress taunts, jokes, dry flavour choices and enemy barks for the whole beat. Remove dialect colour: standard spelling, plain words, accent never the joke. **Endearments off by default** for new lines, matching the v66 validator; keep existing canon lines verbatim unless Neil approves a change. Use existing dialogue music level, restore it on exit, and keep the phone march out (`AUDIO_DESIGN.md:160–162`). Never mask, duck or alter the host-owned Silence cue or its caption.

**5. Skip, replay, log and fairness.** Skip asks for confirmation once, then jumps to the next choice or to the end; it never chooses for the player and never loses earned rewards. Boss Skip to fight goes straight to an identical arena. Scenes are untimed, can always be left before completion (restoring the pre-scene state), and apply effects once on exit. Later re-talk gives a one-line reminder. Keep a read-only log in the phone Helpers/Codex app of lines the player actually saw; optional replays from there are read-only and never repeat rewards. No scene starts in active combat, within 3 s of damage, or during a live silence telegraph; `safeScene` may only waive the proximity of nearby enemies after they are made dormant. Defer the interaction with the existing warning. After exit, give 1 s grace. One pause owner. Silence rules stay unchanged; no scene or clue requires skills 2–3, and none adds silence casters indoors or in twittens.

**6. Schema** (extends existing `CBDialogue.SCENES`; **new** = proposed addition)
```js
{id, tier, presentation, npc, region, signature, place, questOffer, seriousPlain:false,
 lines:[{speaker:'npc'|'hero', text, addressMode}],          // addressMode: sincere|weaponised|echo|none
 choices:[{id, type, tone, hero, reaction, effects:{}}],     // 2–3; tone warm|plain|dry
 // boss only: phase:'pre-fight', skippable:true, graceMs:1000
 next:{'<choiceId>':'<sceneId>'},                            // new: chain up to 3 exchanges
 handoff:{kind:'quest'|'clue'|'artefact', ref, requiresStep}} // new: exit card, host-validated
// host binding unchanged: CBDialogue.HOOKS[id] = {kind, host, quest, step, advanceOn, neverAdvanceOn}
```
Keep type values `accept, ask, decline, direction, argument, flavour, warmth` and effect keys `quest, trust, warmth, info, exit, flavour, track, step`; the validator rejects unknown effect keys. `safeScene` already exists in `NPC_CUTSCENE.md:447`. The current renderer plays one choice per scene, so chaining and the log need host work. Store any log in a new validated, versioned save extension, preserving `cb61-dialogue-v1` fields `seen, lastChoice, warmth, settings`.

**7. Example — Dot's Bell turn-in** (Stade, after the hero has taken the bell by hand; `V25_HASTINGS_OLD_TOWN.md:153–168`). Two chained scenes, both `tier:'ally', presentation:'talk', npc:'Dot Dover', region:'sussex-coast', signature:'love', place:'HASTINGS OLD TOWN · GREY', questOffer:false, seriousPlain:true`. This uses the canon location and does not settle the promenade decision.
- **Exchange 1** — DOT: "That's his. He rang crews home in worse weather than this."
  - warm: "I'm glad we got it back." → "So am I."
  - plain: "I found it at the harbour." → "Thank you for bringing it back."
  - No dry reply in a serious beat.
- **Exchange 2** — DOT: "Ferry requisitioned, harbour closed — dated before the fog, love." / "Before. They'd already decided we'd stay put." (Existing wording preserved; the validator would need an exception for this canon line.)
  - plain, accept: "Then we ring it anyway." → Dot rings the bell. Caption: `[bell, across the harbour]`.
  - plain, ask: "Who signed it?" → "Stamp, no name. There's always a stamp and never a name." Then return to choices.
- **Exit and hand-off:** one item card for **Dot's Husband's Boat Bell**, shown only because the hero unhooked it by hand; Evidence card notes the pre-fog closure and the stamp with no name. Then Form 27B becomes available, followed later by The Queue.

**8. Questions for Neil**
1. Adopt this structure, with at most three exchanges and 2–3 hero replies?
2. Resolve the pending line-length decision by splitting existing wording into ≤90-character lines, preserving the words, with hero replies ≤64?
3. Turn endearments off by default in new serious lines, while keeping existing canon lines verbatim?
4. Add the proposed read-only conversation log and read-only replays?
5. Keep permanent polite exit and the single end-of-scene clue/evidence card?

**Conflicts**
- **Line caps:** hero choices ≤48 characters and one line (`NPC_CUTSCENE.md:220–221`) versus ≤64 (`ENDEARMENT_DIALOGUE.md:82`; v66:26862). Bubbles are ≤~75 characters (`V19_QUEST_SPEC.md:34–35`); Talk Screen lines ≤90 (`NPC_CUTSCENE.md:192`). The build's existing Dot dialogue exceeds 90 (`v66:4530`).
- **Button sizes:** ≥44 px (`RULES.md:41`), ≥48 px and ≥280 px wide (`NPC_CUTSCENE.md:219`), and ≥52 px (`DIALOGUE_GRAFT.md:22`).
- **Text scale:** 100/115/130% (`NPC_CUTSCENE.md:344`; `CAMERA_HUD_PHONE.md:227`) versus 85–150% (`L7_ONBOARDING_ACCESSIBILITY.md:55`).
- **Skip:** confirm first (`NPC_CUTSCENE.md:320–321`) versus immediate jump to choices (`DIALOGUE_GRAFT.md:21`; v66:26953); `ENDEARMENT_DIALOGUE.md:84` says skip replays a summary.
- **Save timing:** effects apply atomically on exit (`NPC_CUTSCENE.md:394–396`), but v66 saves the choice and warmth immediately (`v66:26966`).
- **Endearments:** serious beats allow an endearment only when it is the wound itself (`ENDEARMENT_DIALOGUE.md:51`), while the validator rejects serious endearments (`DIALOGUE_GRAFT.md:16–17`; v66:26852). Existing serious bell lines use "love" (`V25_HASTINGS_OLD_TOWN.md:140–141, 155–156`), as does the canon Mags-flame line (`ACT1_QUESTS.md:13`), which V25 marks serious-plain (130–131).
- **Trust:** existing and early Dot scenes use "love" or "sweetheart" (`v66:26754, 26757`), although trust gates reserve "sweetheart" for close trust (`ENDEARMENT_DIALOGUE.md:49`).
- **Combat:** a scripted-safe scene can start near hostiles (`NPC_CUTSCENE.md:371–376`), and the v61 demo API defaults to `safeScene:true` when no context is given (`v66:27454`). The validator-side entry check still blocks a live telegraph if the host reports it (`v66:26905`).
- **Status:** `TODO.md:77–79` still calls the graft an un-grafted prototype and quotes 50 tests; v61 grafted it, but the Dot/Queue-Warden quest internals remain unwired (`STATE.md:19`).
