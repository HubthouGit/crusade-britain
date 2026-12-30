# proposal, canon locked

# The Queue — why v66 stops at `walk_out`

**Verdict: test artefact.** The stall is an intentional escort gate. No v67 change is required to fix it.

Extracted scripts below are in `/workspace/cb-qa-v66/`. The tester's v66 HTML is identical to `/workspace/cb-repo/game/Crusade_Britain_v66_EnemyVoice.html`. Count: 11 of 13 steps advanced (3 in Dot's Bell, 4 in Form 27B, 6 in The Queue). The tester recorded 12 attempts, the twelfth being `walk_out`; `return_queue` was never attempted (`runtime.json`, `quests`; `QA_ENEMY_VOICE_v66_TESTER.md:76`).

## 1. Completion condition

1. Starting `walk_out` automatically starts the escort. `watchQuestTransitions()` moves the step's target and marker from the base (30, 8.5) at Warrior Square to the promenade destination (30, 50), sets radius 6, and sets the label to "Walk the Queue out of the fog — lead them south to Dot" (`script-v66-9.js:452–457`; base data `script-v66-2.js:41–42`).
2. The six Compliant follow the hero in a line at up to 2.6 m/s. If the hero is more than 12 m from the head of the queue, the whole queue pauses without failing or timing out (`script-v66-9.js:32–35, 374–389`).
3. `queueArrived()` is true when the head is **less than 5.5 m** from (30, 50). `updateQueue()` then sets `queueState = "arrived"` (`script-v66-9.js:369–372, 390–393`).
4. Until `queueState` is `arrived` or `settled`, the capture-phase gate `installQueueGate().blocked()` cancels `#qinteract` clicks and the E key. A blocked click shows "Not yet, love — walk them to the promenade first. Stay within sight." (`script-v66-9.js:423–442`; build HTML line 6768.)
5. Once unblocked, the hero must be within 6 m of (30, 50), click interact, and dismiss the dialogue. `advance()` then moves to `return_queue`; talking to Dot completes the quest and awards Bandstand Lantern (`script-v66-2.js:35–46, 95–113`).

There is no Talk Screen choice, combat requirement, or skill requirement. The separate Queue Warden is the Bandstand Vaults mini-boss (`docs/STATE.md:30–31`) and is not part of this check. Leaving the gate intact preserves the canon treatment of the Compliant (`docs/CANON.md:40–41`) and the order Dot's Bell → Form 27B → The Queue (`docs/CANON.md:54`).

## 2. Could the tester's method satisfy it?

No. `/workspace/cb-qa-v66/runtime.cjs:191–216` teleports to each step's current target, waits 250 ms, teleports again and clicks. For `walk_out`, that target is the promenade, about 44–46 m from the queue at Warrior Square. The hero never leads the queue, so it stays paused beyond 12 m.

A real player sees the objective label and the world marker (`script-v66-2.js:124–137`), gets an automatic bark when the escort starts — "Walk them out slow, love. Stay close — they'll follow the light." — and gets another explanation if they click too early (`script-v66-9.js:362–368, 428–433`). The last brazier is at (30, 16), close to the queue, so a player walking from there is already near the people to escort. If the player walks away, returning within 12 m resumes the escort.

Minor clarity points, none blocking: the interaction button still reads "🕯 Walk them out" before arrival; the marker points to the destination rather than back to the queue if the player leaves it behind; and several escort barks use "love", although The Queue is a serious beat that should be plain (`docs/LOCAL_VOICE_LANDMARKS.md:53–55`).

## 3. Evidence and verdict

- The gate is documented intended behaviour: `docs/V24_HELPER_AI.md:80–93` and `docs/V25_QA_PLAN.md:298–300`.
- Extracted quest and helper scripts `script-v66-2.js` and `script-v66-9.js` are identical to their v65 counterparts, and `v65-v66.diff` contains no change to `walk_out` or the queue state. This is not a v66 regression. `analysis.json` and `manifest-check.txt` concern enemy-voice data and file checksums, not this step.
- Headless reproduction on a scratch copy at 740×360: repeating the direct teleport stalled at `walk_out`; after another 10 simulated seconds the queue head had not moved (hero 45.75 m away). Returning to the queue and walking it south in small increments reached `arrived` after 20.1 simulated seconds. The same click then advanced to `return_queue`, and the final talk completed all three quests with Bandstand Lantern. No skills were used; no page errors occurred. Files: `/workspace/cb-narrative/queue-walkout/repro.cjs` and `result.json`.

## 4. Proposed fix — change the test

CB Tester should replace only the `walk_out` part of the loop in `runtime.cjs`:

1. Start from a fresh page with saved quest data cleared only in the disposable browser context. Complete the first 11 steps as before. Wait until `CB19Q.step().id === "walk_out"` and its target is (30, 50). Close any dialogue or phone panel, because these pause the escort (`script-v66-9.js:125–133`).
2. **Negative check:** teleport to (30, 50) with `CB18.setHeroPos(30, 50)`, wait, click `#qinteract`, and assert that the step remains `walk_out` and `CB24.state().queueState === "escort"`.
3. Read the queue head from `CB24.state().queue[0]`. For the automated run only, place the hero about 1 m south of it, at `CB18.setHeroPos(head.x, head.z + 1)`.
4. Lead the head south toward (30, 50) in increments of about 0.2 m per 0.1 simulated seconds (2 m/s). After each increment, either poll real time or call `CB24.simulate(0.1)`. If the hero is more than 5 m from the head, stop moving and let the queue catch up. Continue until `CB24.state().queueState === "arrived"`, with a generous limit such as 90 simulated seconds. Never call `CB19Q.advance()` to bypass the gate; that internal function is not covered by the click gate.
5. Move within 6 m of (30, 50), click `#qinteract`, and click `#qnext` until the dialogue closes. Assert `return_queue`.
6. Go to Dot at (30, 53), interact and dismiss the dialogue. Assert 13 of 13 steps advanced, all three quests are done in order, and Bandstand Lantern is recorded once.
7. Add one played check using normal movement controls (WASD/arrows or the joystick), from the last brazier to the promenade, at 740×360. During it, move more than 12 m away once and confirm the queue pauses and resumes on return. Also confirm a silenced hero can complete the escort without skills 2–3, and that none of the Compliant is targeted. Poll state rather than relying on short fixed waits (`docs/V26_QA_PLAN.md:166, 234–238`).

**Optional later polish, not needed for this issue:** in a new v67 file, change the pre-arrival button to plain text such as "Lead the queue south to the promenade", and show a persistent tracker hint with the distance to the queue when the hero is too far away. Plain-register alternatives for the serious beat: "Walk them out slowly. Stay close; they will follow." Keep the arrival gate, distances, quest order and rewards unchanged. Do not add combat, targeting or silence casters.

## Documentation differences

- `docs/V19_QUEST_SPEC.md:145–149` has the escort start at the Grand Parade bus stop and end at the Warrior Square bandstand. The v66 build starts at Warrior Square and ends on the promenade; `docs/V24_HELPER_AI.md:44–50` records this divergence.
- `docs/V20_QA_PLAN.md:43`, which the tester's smoke test was based on, still lists `walk_out` at (30, 8.5). Update the test plan to use the live step target.
- `docs/ACT1_QUESTS.md:39` and `docs/V19_QUEST_SPEC.md:138–141` agree that The Queue is non-combat and serious.
- `docs/V24_HELPER_AI.md:175–178` already lists moving the runtime gate into quest data as a future tidy-up.

*Limits: headless reproduction used simulated movement and `CB24.simulate()`. Not tested on a phone or with manual controls.*
