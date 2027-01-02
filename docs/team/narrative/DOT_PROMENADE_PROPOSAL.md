# proposal, canon locked

# Crusade Britain — Dot's early promenade spot

**For:** Neil  
**Status:** proposal, canon locked. Nothing here is new canon. All new scene, clue and quest details below are proposals.  
**Read against:** local repo at `0124f7c`, latest local build v66; live build v59. Paths are relative to `docs/` unless stated. Conflict order: Neil's latest instruction > STATE.md > RULES/CANON > topic docs > PROJECT.md (`AGENTS.md:28–30`).

## 1. The decision

Neil needs to decide what happens to the early Zone 1 version of Dot Dover once her canon rescue in Hastings Old Town is playable, and, as the same TODO item asks, where she settles afterwards (`TODO.md` § "Blocked on Neil", line 18). The promenade encounter is a plumbing adaptation, while the canon rescue is Hastings Old Town (`CANON.md` § "Adaptations already made", lines 64–66; `V25_HASTINGS_OLD_TOWN.md` lines 16–18 and §4): Dot holds a doorway with a boat oar on George Street, and her late husband's bell is at the Stade/harbour edge. Neil's 30 December decision settles that Dot is alive for the final two cups; only her early promenade spot is in question, so none of the options removes Dot from the story or changes the ending (`NEIL_DECISIONS_2026-12-30.md:3`; `CANON.md:74`). Every option keeps **Dot's Bell → Form 27B → The Queue** intact (`CANON.md:54`). Separately, v61 left the Dot/Queue-Warden quest internals unwired pending a canon dialogue line-length decision (`STATE.md` § "Builds", line 19; `DIALOGUE_GRAFT.md:70–73`).

## 2. Options

### What is built now

- In `game/Crusade_Britain_v66_EnemyVoice.html`, the quest overlay `CB19Q` places `DOT` on the promenade at (30,53) (line 4523). Quest data `QUESTS` runs `dots_bell`, then `form_27b`, then `the_queue` (lines 4526–4562). The bell is taken by hand at (62,55). Dot appears in seven talk steps across all three quests, including the start and end of Form 27B. Completing Dot's Bell recruits her with `station:"promenade"`; completing each quest frees a Zone 1 area (`completeQuest()`, lines 4610–4618).
- The same figure and station are created in `buildWorld()` (line 4592) and CB20 `drawStation()`/`useStation()` (lines 4830–4839, fixed at (30,53)). `CB24AI` handles helper following and the Queue escort (`V24_HELPER_AI.md:25–26, 44–50, 179`).
- Hastings already has a separate staged system, `CB28`, with `CB28.q1`, `CB28.bell`, `advanceQ1()` and `advanceBell()` (`V28_HASTINGS.md:39–62`; v66 lines 15663, 15695, 16165–16172). It has its own save, `cb28-hastings-v1`, separate from `cb19-quests-v1` (v66 line 4564).
- The v61 dialogue scene `dot-bell-talk` in `CBDialogue.SCENES` is stamped `GRAND PARADE · GREY` (v66 lines 26753–26759). Its hook targets `CB19Q` / `dots_bell` / `talk_dot` (line 26894). In v66, `advance()` still uses the legacy `showDlg()` path (lines 4619–4623), consistent with the unwired state recorded for v61.
- Hastings is still incomplete: `STATE.md:144–146` says the authored west-gate landing, full-pocket doors and P1–P7 spawn actors remain unbuilt or unwired. Any change should be a new version based on v66, leaving earlier builds untouched.

### Option A — Retire promenade Dot; open on her absence and a clue trail to the Stade

After repairing the house, the hero hears Dot's canon call from the Old Town direction (`OPENING_SCENE.md` Scene 6, lines 58–60). Dot never appears in Zone 1 before the rescue. An inspectable trail on the promenade points east through the seafront to Hastings Old Town.

**Quest chain:** Proposed lead-in (not an extra step inside the three quests) → Q1 *An Oar in the Old Town* at George Street, where Dot is rescued and recruited once → **Dot's Bell** at the Stade → return to St Leonards for **Form 27B** → **The Queue**. Form 27B can stay at the London Road junction, and The Queue can stay in St Leonards, with Dot travelling back after her rescue to give and receive those conversations. The V25 order already has Dot's Bell after Q1. Two versions of Dot's Bell must become one quest.

**Build code/data:** Remove the starting promenade figure from `DOT`/`buildWorld()`; move `DOT.x/z` and all seven Dot talk coordinates, labels and dialogue in `QUESTS`; make the Stade fetch step the single manual bell pickup; bridge `CB19Q` to `CB28.q1`/`CB28.bell`; move CB20 `drawStation()` and `useStation()`; retarget CB24AI escort and follow; add district-aware steps to CB62; migrate `cb19-quests-v1` and `cb28-hastings-v1`; change the end tracker text (v66 lines 4636–4638). Move `dot-bell-talk` to the Stade and wire it through `CB19Q` `advance()` after Neil settles line length. Reassign or remove the Zone 1 `parade` liberation currently attached to Dot's Bell.

**Risks:** The biggest rework. The first Talk Screen with a helper comes later, and the player travels to Hastings and back before finishing the chain. Zone 1 loses the helper presence that some docs use for chalk-mark teaching and armbands (`RESISTANCE_PROGRESSION.md:104, 150`; `V26_WORLD.md:31, 47`). If switched before Hastings is complete, the player could be left without a first quest. Absence must not be staged as if Dot were dead.

**Canon impact:** Closest to the opening and to Q1. Requires the east route from St Leonards to open after the prologue; `V19_QUEST_SPEC.md:46–47` currently keeps the east Pier gate locked.

### Option B — Keep a brief promenade sighting that becomes a clue rather than the rescue

After the prologue, Dot is briefly on the St Leonards promenade on her way back to Hastings. The hero can have one short Talk Screen conversation. She then leaves east. She does not offer Dot's Bell, join the hero or open a station here. This is the "pre-meeting" already listed as a possibility in `V25_HASTINGS_OLD_TOWN.md` §6, lines 211–212.

**Quest chain:** Same order as Option A: promenade pre-meeting (optional) → manual clue → Q1 rescue and single recruitment on George Street → **Dot's Bell** at the Stade → **Form 27B** → **The Queue**. Form 27B and The Queue remain in their existing St Leonards locations, and Dot returns there for her existing conversations after the rescue. The Mags flame recognition stays at the Old Town recruitment and is not used early. A player who misses or declines the pre-meeting still gets the captioned canon shout and the manual clue.

**Build code/data:** Keep the existing promenade coordinates only for the pre-meeting, hide that figure once Dot leaves, and ensure only one Dot is active per district. Add a new `CBDialogue` scene with its own id, such as `dot-promenade-premeet`, through the existing dialogue data; `registerScene()` refuses duplicate ids (v66 lines 26881–26884). Add a manual inspect step for the clue, stored as a seen/taken flag outside the indexed `QUESTS` steps. Move the Bell steps to Hastings and bridge them to `CB28`, as in A. Move Dot's later appearance in Zone 1 and the CB20 station according to the settlement decision. Update CB24AI, CB62 district checks, tracker and map text, and saves. Wire `DIALOGUE_GRAFT.md`'s `advance()` only after the line-length decision, and use a single pause owner so CB23 and CBDialogue do not stack.

**Risks:** Invents a small new beat: why Dot is in St Leonards at dawn. A player may think the first meeting was the rescue unless the scene clearly gives no recruitment or reward. Duplicate figures are possible if visibility is wrong. Same travel and Hastings-readiness risks as A.

**Canon impact:** Adds a proposed pre-meeting, so it needs Neil's approval, but leaves the rescue, first recruitment, bell and ending where canon puts them.

### Option C — Keep the promenade as a playable tutorial stand-in

Retain the current Zone 1 chain as a tutorial, either permanently or until Hastings is finished. Afterwards, the Hastings encounter would have to be rewritten.

**Quest chain:** **Dot's Bell** (promenade, bell at Bottle Alley, Dot recruited) → **Form 27B** → **The Queue**, all unchanged. At the end, Dot points east, as in `V19_QUEST_SPEC.md` §3, lines 181–182. This preserves the playable tutorial. The later Q1 would either repeat the rescue or become a second, non-recruiting visit, and the Stade bell would duplicate a bell already recovered.

**Build code/data:** Minimal change: keep `CB19Q` `QUESTS`, `DOT`, CB20 station and CB24AI as they are. Only the pending dialogue graft is needed: split the long canon lines or approve shorter ones, then wire `advance()` to `dot-bell-talk` (`DIALOGUE_GRAFT.md:55–75`). If Hastings is later connected, add a legacy branch to `CB28` Q1 and Bell so recruitment, artefacts and rewards are not granted twice.

**Risks:** Lowest technical risk and keeps the current tutorial self-contained. It leaves two Dot introductions, two possible bells and a weakened first rescue. A "temporary" stand-in can become permanent, and changing it later means migrating more saves.

**Canon impact:** Conflicts with the canon rescue if kept permanently. `CANON.md:64–66` already marks it as an adaptation. Making it permanent would require Neil to change canon.

### Settlement, separate from the early spot

Proposed for A or B: Dot's **home** is her own house on George Street, behind the doorway she defends, and her **fishing and cooking station** is on the Stade. She can still visit the hero's street in St Leonards for Form 27B and The Queue, preserving a version of the existing invitation (`ACT1_QUESTS.md` Q1, line 12; `V25_HASTINGS_OLD_TOWN.md:119–120, 132–135`). This treats home and workplace as different places. The final two cups remain at the hero's home in St Leonards.

## 3. Recommended option

**Option B.** It keeps the first human conversation early and reuses the existing promenade figure and Talk Screen, while moving the only rescue, recruitment and bell recovery to Hastings Old Town. It also matches the pre-meeting route already anticipated by `V25_HASTINGS_OLD_TOWN.md:211–212`.

Switch only when the Hastings rescue, the Stade bell and travel between the two districts are playable and Neil has passed that stage on his reference phone. Until then, leave existing builds, including live v59, as they are. If Neil would rather add no new story beat at all, Option A is the fallback and uses the same quest restructuring.

Proposed handling of the details:

- **Travel:** Open the east seafront route after the prologue for the Q1 lead-in. The Pier remains a distant landmark and never the rescue site. Hastings and West Hill stay grey until each is freed. Returning to St Leonards must be possible without a timer or penalty.
- **Zone 1 liberation:** Dot's Bell currently frees Zone 1 `parade` (v66 line 4536). Propose that completing the moved bell frees the Hastings side only, and that the `parade` area of St Leonards is freed when the player finishes **The Queue**, alongside the existing `square` liberation. Form 27B still frees `junction`. No colour returns anywhere except through a completed quest. This is a proposed change to the Zone 1 pacing; see question 5.
- **Rewards:** Recruit Dot once, at Q1. Keep Dot's Bell rewards once. Remove the duplicate recruitment from the Bell completion for new saves.
- **Existing saves:** Keep every existing reward, artefact, liberation and recruitment. Let saves already in progress finish the legacy chain, or preserve them if complete; on reaching Hastings, give those players a reunion that does not recruit Dot or award the bell again. New saves use the new sequence. `CB19Q` stores progress as numeric `qi`/`si` indices, so existing step positions should not be shifted under old saves.
- **Dialogue line length:** Split the existing wording into lines of 90 characters or fewer, preserving the words, as `DIALOGUE_GRAFT.md:70–73` offers. Where a line places the bell or Dot's settlement on the promenade, ask Neil to approve the location-specific replacement. Leave the Queue-Warden intro itself unchanged by this location decision; its separate wiring remains as described in `DIALOGUE_GRAFT.md:77–100`.

## 4. Sample Talk Screen and clue hook (proposed)

**Place stamp:** `ST LEONARDS PROMENADE · GREY`. Morning after the house is repaired. Dot is standing on the promenade with her oar, facing east. Four exchanges; hero choices are spoken in full.

**Exchange 1 — normal**
- **DOT:** "Saw your lamp from the prom, love. Name's Dot Dover."
- **YOU** (choose one):
  - "There's a kettle at mine, if you want one."
  - "Where are you heading?"
- **DOT** (to first): "Kind of you. Another time, mate."
- **DOT** (to second): "Home to the Old Town, mate."

**Exchange 2 — normal**
- **DOT:** "There's a notice by Bottle Alley, love. Have a look."
- **YOU** (choose one):
  - "What's the notice about?"
  - "I'll go and read it."
- **DOT** (either choice): "George Street. They want my door opened to them."

**Exchange 3 — serious beat (`seriousPlain: true`)**
- **DOT** *(serious)*: "There are people waiting at the harbour. The ferry isn't coming."
- **YOU** (choose one, both serious):
  - "I'll come and help you."
  - "Where will I find you?"
- **DOT** *(serious)*: "At my door on George Street. I'll be waiting."

**Exchange 4 — normal**
- **DOT:** "Follow the seafront east, love. The black net shops show you're there."
- **YOU** (choose one):
  - ◆ "I'll follow you to the Old Town."
  - ↩ "Give me a minute first."
- **DOT** (to accept): "See you there, mate."
- **DOT** (to decline): "Take your time. I'll be holding the door."

Only exchange 3 is a serious beat: plain words, no dialect colour, no jokes, no taunts. Dot leaves east after the scene; she is not recruited, and no item or artefact is granted by the conversation. Declining leaves the clue and the route available. The later Old Town recruitment keeps its existing Mags line verbatim: "Mags Rye's flame. She kept that hidden eleven years. No pressure, love." (`ACT1_QUESTS.md:13`; `V25_HASTINGS_OLD_TOWN.md:130–131`).

### Clue and evidence hook

1. **Direction:** After the prologue, the hero hears Dot calling from the Old Town direction, with a caption, as in `OPENING_SCENE.md:58`. This works whether or not the player talks to her on the promenade.
2. **Manual clue (proposed):** At the east promenade, reuse the current bell position (62,55) near the Bottle Alley arches for a posted Mandate notice. Action: **"Take the notice."** Proposed text, in the officials' placeless voice: **"Notice. Harbour closed. George Street, Hastings Old Town: occupant Dot Dover has refused to comply."**
3. **What it records:** A quest-log clue only, not a new artefact and not a new layer of the artefact chain. Nothing is granted on approaching or entering a zone.
4. **Objective:** **"Find Dot Dover on George Street, Hastings Old Town."** The marker points east along the seafront to the west entrance of Zone 2, then H1 → H2 George Street (`V25_HASTINGS_OLD_TOWN.md` §2). If the player goes straight to Hastings without the notice, Q1 still plays; the notice remains there until taken by hand.
5. **First artefact:** After the rescue, Dot's Bell at the Stade/harbour edge is the real evidence. The hero unhooks the bell by hand past the non-hostile Compliant queue. At turn-in, Dot shows the harbour paperwork dated before the fog, which asks who stamps orders with no name and leads to **Form 27B** (`V25_HASTINGS_OLD_TOWN.md` §4, "Side: Dot's Bell", lines 139–168).
6. **Fairness and cost:** Every step above uses movement and interaction only; no step requires skills 2–3. Add no enemies and no silence casters; Zone 2 remains free of silence casters, and none may be placed indoors or in twittens. Reuse existing figures, props and text UI: **£0**.

## 5. Conflicting and stale doc statements about Dot's location

File:line refers to the current local repo. Lines that only describe the canon Old Town rescue are not listed.

### Early meeting, rescue and bell

| Location | Statement and conflict |
|---|---|
| `docs/ACT1_QUESTS.md:12` | Minor ambiguity within canon: the hero fights through shamblers "on the seafront to Dot". Read with `OPENING_SCENE.md:58` and the Q1 title, the seafront is the route and the Old Town is the rescue site. |
| `docs/V18_ZONE1_LAYOUT.md:153` | East Pier gate C19 is labelled "Future Dot/Pier zone." |
| `docs/V18_ZONE1_LAYOUT.md:177` | East gate sign is marked "Dot route later." |
| `docs/V19_QUEST_SPEC.md:9–11` | Runs the whole plumbing chain in Zone 1 "before Act I Q1–Q6", which puts Dot's Bell before her canon rescue. |
| `docs/V19_QUEST_SPEC.md:17–22` | Describes the Warrior Square meeting and promenade bell as a flagged adaptation. |
| `docs/V19_QUEST_SPEC.md:62–63` | Dot is met at Warrior Square bandstand steps (30,8.5); the bell is on the promenade (64,55). Differs from both canon and the actual build, where Dot stands at (30,53) and the bell is at (62,55). |
| `docs/V19_QUEST_SPEC.md:72, 74` | Dialogue sends the hero to the promenade / Bottle Alley for the bell. |
| `docs/V19_QUEST_SPEC.md:180–182` | After The Queue, Dot points east to "Old Town, the oar, West Hill", implying Q1 happens after she is already recruited. |
| `docs/V19_QUEST_SPEC.md:210–211` | Leaves Zone 1 meeting versus Old Town/harbour open. |
| `docs/NPC_CUTSCENE.md:302` | Quest card: recover the bell from the promenade. |
| `docs/NPC_CUTSCENE.md:448` | Dot's Bell accept scene is set at Warrior Square. |
| `docs/STREET_LAYOUT.md:6` | Places "Dot at the Pier" as an existing beat. |
| `docs/STREET_LAYOUT.md:74, 97` | Promenade is the "Dot route"; the Pier is a later zone for Dot. |
| `docs/STREET_LAYOUT.md:113–117` | Section "Dot's Pier route"; Dot's bell is to be heard faintly at the Pier gate. |
| `docs/STREET_LAYOUT.md:143–144` | East route: promenade → Hastings Pier (Dot) → Old Town. |
| `docs/V22_STREET_MODELLING.md:329–330` | Refers to the combat lane as Dot's route, following `STREET_LAYOUT.md`. |
| `docs/MODELLING_STREETS.md:311` | Refers to Dot's route in `STREET_LAYOUT.md`. |
| `docs/PLACE_AUTHENTICITY.md:139` | Uses "Dot at the Pier" as a geography check. |
| `docs/WORLD_ARCHITECTURE.md:52` | Story route: Broken House → Mags → Dot at the Pier → Mayor. |
| `docs/TEAM_BRIEF.md:109` | Calls "Dot Dover at Pier" part of the canon spine. |
| `docs/TEAM_BRIEF.md:121` | Dot's Bell build description: "Pier + Dot exist". |
| `docs/STORYLINE_BREAKDOWN.md:41` | Route includes "Pier/Dot". |
| `docs/STORYLINE_BREAKDOWN.md:76, 99` | Records Old Town versus Pier as an open ruling. |
| `docs/STORYLINE_BREAKDOWN.md:113` | Act I completion says "Pier/Old Town Dot". |
| `docs/V20_LORE_HELPERS.md:298–299` | Old Town versus Pier; says the station follows the rescue site. |
| `docs/V20_UI_GRAPHICS.md:238` | UI line: "Dot's on the pier." |
| `docs/GRAPHICS_SWARM_UI.md:170` | Mock objective: "Ring the bell at the pier end". |
| `docs/DUNGEON_INSTANCES.md:87` | Places "Dot's bell echo chamber; harbour paperwork" at The Pier Head. Not necessarily a rescue, but it separates the bell's paperwork from the Stade. |
| `docs/ARTEFACT_REVEAL_CHAIN.md:118` | Lists Dot's location as unresolved. Accurate today; becomes stale after Neil decides. |
| `docs/RESISTANCE_PROGRESSION.md:150–151` | Says Dot is present in the Zone 1 prologue for all three quests, and that Dot's canon rescue is re-homed in Act I. |
| `docs/RESISTANCE_PROGRESSION.md:104`, `docs/RESISTANCE_IDENTITY.md:186` | Dot teaches chalk marks in Zone 1. |
| `docs/BEACON_OS.md:238` | Photo handwriting: Dot's bell behind the hero at Grand Parade. |
| `docs/v47-beacon-wire-overlay.txt:51, 57` | Zone 1 bell/liberation notices are authored by "Dot Dover — Stade"; line 57 announces the bell is home at Bottle Alley. |
| `docs/PROJECT.md:151, 158` | Historical record of the promenade implementation and the deferred decision. |
| `docs/V20_QA_PLAN.md:44, 204` | Tests expect Dot at promenade (30,53) and bell at (62,55). |
| `docs/V21_GRAPHICS_QA.md:316–317, 350` | Tests expect the promenade chain and the promenade stall. |
| `docs/V22_GRAPHICS_QA.md:292–293` | Tests expect the promenade chain. |
| `docs/V24_HELPER_AI.md:25–27, 44–50` | Records the spec/build split; the Queue prototype walks to Dot on the promenade. |
| `docs/V24_HELPER_AI.md:179` | CB20 `useStation` tests fixed (30,53). |
| `docs/CANON.md:64–66`, `docs/TODO.md:18`, `docs/SESSION_LOG.md:300`, `docs/GEMINI_START_HERE.txt:642–644`, `docs/GEMINI_UPDATED_WORK.txt:802–804` | Correctly record the decision as open. Update only after Neil rules. |

### Where Dot settles

| Location | Statement and conflict |
|---|---|
| `docs/ACT1_QUESTS.md:12` | Dot moves into the hero's street, or the hero's house if offered. |
| `docs/V19_QUEST_SPEC.md:64, 76` | Dot goes to secure the Broken House and settles there. |
| `docs/V19_QUEST_SPEC.md:80–82` | Dot is stationed permanently in the Broken House front garden. |
| `docs/V19_QUEST_SPEC.md:87–89` | The bell hangs by the Broken House door; V25 and V20 put the Stade bell/station in Hastings. |
| `docs/V19_QUEST_SPEC.md:143–147, 176–177` | The Queue starts with Dot at the Broken House; her station anchors the St Leonards street. |
| `docs/NPC_CUTSCENE.md:310` | Recruitment card: "station: promenade". |
| `docs/V20_LORE_HELPERS.md:95–96, 155, 168` | Dot says the net shop is hers again and is listed at Net shop / Stade, but her station data is `zoneId: "zone1"`. |
| `docs/V20_SANDBOX_SPEC.md:194` | Calls it canon that "Dot settles at the house/promenade"; that choice is still open. |
| `docs/V20_SANDBOX_SPEC.md:213` | Dot's kitchen at promenade (30,53) plus house garden. |
| `docs/V24_ACT1_ZONES.md:94–96` | Old Town rescue, but Dot settles in a Zone 1 home slot. |
| `docs/V25_HASTINGS_OLD_TOWN.md:90–91, 119–120` | Dot settles in George/High Street; the Stade holds her lit fishing station. |
| `docs/V25_HASTINGS_OLD_TOWN.md:251–253`, `docs/V28_HASTINGS.md:136–139` | Leave house/street versus station open. The two docs word the choice differently. |
| `docs/INTERIORS.md:182–184, 352–353` | Dot has her own front room; her home's trust doors are wired to the Zone 1 trust pass. |
| `docs/TODO.md:87–88` | Plans the interior swap to "Dot's home" without fixing its district. |
| `docs/PROJECT.md:163` | Historical: Dot promenade stall after recruitment. |

### Ending — open PR #1, flagged and not adopted

| Location | Statement and conflict |
|---|---|
| PR #1, branch `musical-carnival`, `docs/COUNTY_EAST_SUSSEX_ACT1.md:8–10` | Describes Rye as "a canon home for Dot's final two-cups ending." The PR file itself is labelled a proposal. |
| PR #1, same file, lines 20 and 49–50 | Leaves Dot's rehousing vague ("west or Hastings canon location") and says her exact canon home is pending. Its route on lines 9–10 goes from St Leonards to West Hill, skipping Hastings Old Town as the next story step. |
| `docs/CANON.md:20–23, 35–37, 46–51` | The hero is from St Leonards and goes home for two cups with Dot. Rye is an Act I late set-piece. |
| `docs/STORY_COMPLETE.md:43–46, 152–153` | The ending returns the hero home to St Leonards, to the repaired seafront house. |
| `docs/ENDGAME_LONDON.md:8` | Two cups with Dot, alive, at the hero's repaired Broken House. |

The build itself also contains the promenade placement: v66 lines 4523, 4528–4537, 4614 and 4636–4638; the dialogue prototype at line 26753. Those are build data, listed here only to separate them from the docs.

## 6. Questions for Neil

1. Do you approve **Option B**: a brief, optional promenade conversation with Dot that leads to her only rescue in Hastings Old Town? (If no, answer question 2.)
2. If you do not approve Option B, do you want **Option A**, removing Dot from the early promenade entirely? (If no to both, the choice left is Option C, the tutorial stand-in.)
3. Should the switch happen only once the Hastings rescue, Stade bell and travel between districts are playable, leaving existing builds unchanged until then?
4. Should Dot's Bell move to the Stade after Q1, with Form 27B and The Queue staying in St Leonards and Dot returning there, keeping **Dot's Bell → Form 27B → The Queue**?
5. Should St Leonards' Grand Parade area then gain its colour at the end of The Queue, instead of at the end of Dot's Bell?
6. Should Dot live in her own George Street house and run her fishing and cooking station on the Stade, while still visiting the hero's street?
7. Should existing saves keep all their progress and receive a non-recruiting reunion in Hastings, with only new saves using the new sequence?
8. For the pending v61 line-length decision, should existing dialogue be split into lines of 90 characters or fewer with the words preserved, apart from location-specific replacements that you approve separately?
9. Do you approve the sample promenade scene and the proposed manual notice as the clue to George Street?
10. Should PR #1 be corrected so that the final two cups with Dot take place at the hero's home in St Leonards, not in Rye?

---

*Limits: desk review of the docs and read-only inspection of v66. No repo files or builds were changed, and no game tests were run.*
