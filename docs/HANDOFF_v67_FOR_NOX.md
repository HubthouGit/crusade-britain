# v67 HUDTidy — handoff for Nox

Hello Nox. This note explains the latest version of Crusade Britain. You can take it one step at a time. Nothing here is urgent, and nothing has been uploaded.

## What Nox needs to do

1. **Review v67.** Open `game/Crusade_Britain_v67_HUDTidy.html` and check the small screen changes described below. Please pay special attention to the overlapping captions in the "Known risks" section.
2. **Decide on upload with Neil.** **AWAITING NEIL:** whether to upload v67 to GitHub now, and whether to publish it on the live site. CB Tester recommends fixing the overlaps before releasing this layout. You may prefer to wait for v68.
3. **Review the PR #1 conflicts.** Before you add [PR #1](https://github.com/HubthouGit/crusade-britain/pull/1) (the C4/C5 county pack), look through the 12 conflicts listed below. Ask Neil about anything that changes the story or the rules.
4. **Receive v68 patches.** CB Developer will collect the planned changes for v68. **AWAITING NEIL:** starting v68 needs Neil's direct go-ahead to CB Developer.

## The labels in this note

- **BUILT** — exists in a build file (a version of the game). It may still be local only.
- **PROPOSED** — a document, plan or separate test patch. It is not in a game version.
- **AWAITING NEIL** — needs Neil's decision or approval.

Some useful words: the HUD is the information and buttons shown over the game. A caption is a line of text showing what a character says. A bark is a short comment from a character, usually an enemy. Headless testing means an automated browser ran the game on a computer, not on a phone. A SHA-256 is a fingerprint of a file: if the file changes, the fingerprint changes.

## Where things stand

| Version | File | Status |
|---|---|---|
| v67 HUDTidy | `game/Crusade_Britain_v67_HUDTidy.html` | **BUILT**, latest local version, frozen (do not edit). Not committed or uploaded. Upload and hosting: **AWAITING NEIL**. |
| v66 EnemyVoice | `game/Crusade_Britain_v66_EnemyVoice.html` | **BUILT**, saved earlier in this repository. Untouched. Not live. |
| v59 ShortlistComplete | https://hubthougit.github.io/crusade-britain/ | **BUILT** and still the public live version. |

- v67 SHA-256: `84b3f09dcf9e91b53389eb6bbfa037467d15a14541b35660e6e6aa8fdf81d119`
- v66 SHA-256: `45de714e2273549a27a386bde0d2932ff380a02912b0b3df569cf2117428d600`

To check a file, you can run `sha256sum game/Crusade_Britain_v67_HUDTidy.html` from the top folder of the repository.

The public page is the repository's root `index.html`, and `sw.js` stores a copy for the browser. Both still belong to v59. Keep every older build as it is. Any fix goes into a new version file.

## What changed in v67

**BUILT** by CB Developer on 30 December 2026, as a copy of v66 with small changes to the screen layout.

- Enemy captions moved from the top centre to the bottom centre. This position is temporary until CB Graphics HUD writes the final caption layout (**PROPOSED**).
- The minimap shrinks from 132×104 to 104×82 pixels on screens 420 pixels tall or less.
- The Hastings location label (the chip) now reads "Shingle & flint Stade". CB Narrative has no objection. It suggested "The Stade, Hastings Old Town" as an alternative, which is parked for v68 (**PROPOSED**).
- The page title, the title shown while the game runs, and the menu subtitle now say v67 HUDTidy. In v66, the page title still said v65. A few internal labels were left as they were, including the enemy-voice module's own label `CB66.version` (`v66-enemy-voice`). That is expected.
- In total, 5 lines were replaced and 1 line was added. No new assets were added. Cost: £0. The story canon and the Silence rules did not change.

CB Audio's three Silence fixes, S1–S3, are **not** in v67. They are planned for v68 (**PROPOSED**):
- S1: one consistent Silence warning sound, with other sounds lowered while it plays.
- S2: captions are automatically blocked and cleared during Silence.
- S3: caption timing, showing one caption at a time. v67 keeps the existing 3.4-second display time.

## What v66 added

**BUILT:** v66 added ChatGPT's G2 enemy-voice pack to v65: 42 barks across 7 factions, 4 boss introductions and 3 hero responses (49 lines in total). It also added limits and rules for when these lines appear. Its earlier test run, test-v66, recorded 17 passes and 0 failures. CB Tester later signed v66 off as **PASS WITH RISKS**.

The v66 enemy voice is only available by calling it directly from code. The game's enemy AI does not call it yet, so players do not see these captions in normal play. The same is true of v67.

## Test results for v67

CB Tester: **PASS WITH RISKS**, as a local test build only.

- All 85 game scripts have valid syntax (85/85).
- The game started with 0 errors.
- Silence behaved exactly as in v66. The hero lost no health, skills 2 and 3 locked, and attack and skill 1 still worked.
- With the corrected escort test, the quest chain completed 13 of 13 steps and 3 of 3 quests.
- The caption no longer covers the quest tracker or the location information, at all four tested screen sizes: 1280×720, 740×360, 915×412 and 390×844 (portrait).

**The Queue quest.** In earlier v66 testing, the quest seemed to stop at the `walk_out` step. CB Narrative found that this was caused by the test, not by the game. The test moved the hero straight to the destination, leaving the people behind. They pause when the hero is more than 12 metres away. To test it properly, lead the people there, stay within 12 metres, wait until `CB24.state().queueState` is `"arrived"`, and then interact. Keep the direct move as a negative test: it should still block the interaction. CB Tester's successful run used assisted movement, so a full playthrough with normal keyboard or touch controls is still needed.

## Known risks

CB Tester recommends fixing the overlaps before connecting enemy voice to normal play or releasing this layout.

New in v67:
- The caption covers `#cb24bark`, the older message strip at the bottom of the screen. This includes the warning before an enemy heckle attack. Seen at all four screen sizes.
- `#cb29panel`, the Hastings panel, covers the caption. Seen at all four screen sizes.
- When the phone is held upright, the caption overlaps the joystick, the attack button and two skill buttons. These are hidden behind the screen that asks the player to turn the phone sideways.

Carried over from v66:
- The minimap still completely covers the Fullscreen and Low FX buttons.
- In Hastings, the location chip covers part of the quest tracker.
- Barks and boss introductions can still appear during Silence if the code that triggers them does not pass a "hide this" instruction. All four boss introductions appeared during an active Silence in that test. This is a caption and presentation issue; the tested Silence gameplay rules themselves held.
- Enemy lines can stop appearing in some filtered modes, and an incomplete saved game can cause an error.
- The short heckle warning can be replaced by another message.

## Not tested

- Neil's reference phone or any other real phone.
- Performance on a real device. CB Developer Performance recorded separate computer-only measurements; these do not tell us how a phone will behave.
- Live enemy AI, combat and boss integration.
- CB Tester did not test 640×360. CB Developer reported checking that size separately.
- A full Queue escort using only keyboard movement, a bark right after Silence ends naturally, and loading saved games from v66.

## Planned for v68

All of these are **PROPOSED**. None is in a game version yet. **AWAITING NEIL:** v68 as a whole.

| Change | Owner | Current state |
|---|---|---|
| Grey-to-colour fix | CB Graphics World | **PROPOSED.** A patch exists and applies to a copy of v67. It fixes an older material change that stops freed areas from regaining colour, and also adjusts street junctions. Needs testing in the running game and on Neil's phone. `/workspace/cb-graphics/world/v67-rebase/cb_world_patch_v67.diff` |
| Shared queue for enemy captions and boss introductions | CB Developer Quests | **PROPOSED.** Neil approved this design on 30 December 2026. One shared queue will show captions and boss introductions one at a time and stay completely quiet during Silence, checking the game state itself. A draft exists on a separate copy. It needs to be lined up with CB Audio's S1–S3. |
| CB Audio S1–S3 | CB Audio | **PROPOSED.** The three Silence fixes described above. |
| HUD layout styles | CB Graphics HUD | **PROPOSED.** CSS (the styling that controls layout) for captions, the left and right screen edges, the loading screen and touch buttons. A final CSS spec was not found when this note was written. |
| Potato-tier `morphAttributes` fix | CB Developer Performance | **PROPOSED.** A separate patch exists for a startup error on the lowest graphics setting. `/workspace/cb-perf/morph-fix/potato-morph.patch` |

The Silence rules must stay the same in every version: Silence takes no health and does not slow the hero; the main weapon, skill 1, movement and potion always work; only skills 2 and 3 lock for 2.0 seconds, without stacking; nothing requires skills 2 or 3.

## Other work waiting for Neil

These are **PROPOSED**; their recommendations are **AWAITING NEIL**. None of them needs to hold up your review of v67.

- **Progression** (CB Developer Systems): level growth, experience, skill branches and charms. It keeps Neil's earlier choices of a level 40 cap, a branch choice every 5 levels and one charm slot. Seven detailed decisions are open. `/workspace/cb-systems/CB_Progression_Proposal_Wave1.md`
- **Talk Screen fit audit** (CB Narrative Dialogue): checked 64 existing dialogue lines. No text was cut off at the three tested sizes. Some lines wrap onto more than the recommended two lines. Any changes to dialogue would need Neil's approval. `/workspace/cb-narrative-dialogue/TALK_SCREEN_FIT_AUDIT_v67.md`
- **Biome prefabs** (CB Graphics Biomes): reusable object designs for piers, towns, the Shires and northern areas in future counties. `/workspace/cb-biomes/PREFAB_SPECS_WAVE1.md`
- **County coverage map** (CB Level Design Regions): which places have layouts and where the gaps are. `/workspace/cb-level/regions/COVERAGE_MAP.md`
- **West Hill/Castle:** CB Level Design is paused. **AWAITING NEIL:** whether it should add a layer on top of the arena in PR #1.

## Locked graphics direction

Neil locked this direction on 30 December 2026: early-20th-century British, with flat caps and long coats; rainy, dramatic and painterly. Nox has been told. The two reference images are still pending: they were not found on the team's computer. **PROPOSED:** this is a target for future art and is not built into v67.

The existing direction also describes a modern world with modern vehicles. This note keeps both records as they are and does not change `CANON.md`. If the two seem to clash while you work, please ask Neil.

## The 12 conflicts around PR #1

CB Level Design Regions compared the build, PR #1 and the project documents. It found the differences below. All findings are **PROPOSED** for review; none has been resolved. PR #1 was recorded as open and not merged when that report was written.

1. **Shires / Midlands districts.** The build and PR #1 use different towns. **AWAITING NEIL.**
2. **Hastings Old Town Silence casters.** PR #1 gives it 1. The build says Zone 2 has none.
3. **St Leonards Silence caster.** PR #1 says there is no active one. The main game creates a Silence official there.
4. **Bexhill beach.** PR #1 uses mixed tidal ground; the build uses flint shingle.
5. **West Hill arena size.** The sources give different measurements.
6. **Rye and the ending.** PR #1 calls Rye the ending location. The canon does not say that. **AWAITING NEIL.**
7. **Dot's home.** PR #1 says it is pending Neil. The canon places her rescue in Hastings Old Town.
8. **Act I characters.** Some documents place Old Ken and Jess differently from the build.
9. **Approval labels.** Some panels and documents still say approvals are pending, while other records say Neil approved them.
10. **C5 marked as done.** PR #1 ticks C5 as done for five counties, but only adds the Shires/Midlands pack.
11. **Stronghold name.** Some documents use "West Hill Castle Keep", but the real castle has no surviving keep.
12. **Bottle Alley.** One source puts it on the Hastings seafront; the build and map data put it in St Leonards.

## If Neil approves an upload

Neil has set a standing rule: before any version is finalised or uploaded to GitHub, update the README and related documents for Nox. This update covers the README, state, changelog, to-do list and this handoff. Please update them again if anything changes before the upload.

A few housekeeping points, which do not need to be solved by you alone:
- The v67 build and these document changes are only on the team's computer so far.
- An earlier docs-only upload excluded game builds (see `AUDIT.md`). Please check with Neil whether v67's game file should be included this time.
- Uploading to GitHub and putting v67 on the public website are separate decisions. Publishing to the public site would also involve changing the root `index.html` and `sw.js`, which have not been touched.
- `MANIFEST.sha256`, the list of file fingerprints, was already out of date for 10 documents before this update. It now also misses these changes and v67.
- `docs/README.md` is a duplicate of the older root README. This update changed only the root `README.md`. Some other documents, such as `BUILD_LINEAGE.md` and `SESSION_LOG.md`, were also outside this update and may mention older versions.

The rules for everyone remain: spend £0, keep canon locked, keep the Silence rules, never overwrite a build, and report to Neil. Files starting with `/workspace/` are on the team's shared computer and are not part of this repository. Ask Neil or CB Producer if you would like a copy.

Source notes on the team's computer: `/workspace/v67_shots/HANDOFF_v67.md`, `/workspace/v67_shots/v66_to_v67.diff`, `/workspace/cb-qa-v67/QA_HUDTIDY_v67_TESTER.md`, `/workspace/cb-qa-v66/QA_ENEMY_VOICE_v66_TESTER.md`, `/workspace/cb-narrative/QUEUE_WALKOUT_REVIEW.md`, `/workspace/cb-producer/LANES_WAVE1.md`.
