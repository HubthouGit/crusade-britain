# CB66 Enemy Voice: retest checklist for live-AI wiring
For Neil, from CB Tester. Baseline is v66 (commit 0124f7c), signed off PASS WITH RISKS as API-only. Rerun all of this on the first build that calls CB66 from enemy AI, combat or boss code. Rules: £0, canon locked, silence invariant holds, v66 not overwritten.

## 1. Gate (must pass before anything else)
- [ ] Syntax passes on every inline script (v66 had 85/85).
- [ ] Headless boot logs 0 console errors and 0 page errors, and the CB66 object exists.
- [ ] Pack is unchanged: 42 barks (7 × 6), 4 boss intros, 3 hero responses, 49 total, 0 duplicates, 0 sincere enemy lines, 0 telegraphAllowed. Embedded pack still matches docs/enemy_voice_pack.json.
- [ ] Diff against v66 shows only the wiring changes. List every new CB66 call site.

## 2. Silence invariant (highest priority)
- [ ] With 10 s or more idle in a zone, 0 captions and 0 audio starts.
- [ ] During a live Silence cue, 0 barks and 0 boss intros start. Test this with real enemy AI calling, not caller flags.
- [ ] A caption that is already on screen when Silence starts is cleared or hidden. (In v66 it stays up.)
- [ ] Captions don't cover the "SILENCE — MOVE!" text or ring.
- [ ] Run across every zone and party size. (This wasn't verified for v66.)
- [ ] Note only, since it predates v66: CBAudio.silenceTelegraph (line 5073) is still never called.

## 3. Suppression without caller flags
- [ ] Barks are blocked during a telegraph, a serious moment and an open dialogue even when the AI passes no flags. (In v66 flagless barks still played in all three.)
- [ ] Reduced mode blocks weaponised lines and the 3 zombie echo lines that use endearments.
- [ ] Boss intros respect suppression, Reduced mode and the weaponised cap.

## 4. Cap, cooldowns and shuffle bags under real combat
- [ ] Weaponised lines are capped at 1 per encounter, or Neil confirms per enemy is intended. (In v66 three enemies in one fight gave 3.)
- [ ] Cooldowns hold at 4 s global and 12 s per enemy in a fight with 5 or more enemies.
- [ ] Every faction plays all eligible lines before a bag reports pool-spent, including in Reduced mode. (5 of 7 factions got stuck in v66.)
- [ ] No line repeats across a reshuffle. (21 of 63 did in v66.)

## 5. Bosses
- [ ] All 4 intros play pre-fight only, never mid-fight.
- [ ] Skip actually works in play, and grace of at least 1 s is enforced before combat starts.
- [ ] Intros have no effects, and the Prime Mandator line is exactly "I kept you safe."

## 6. Captions and HUD
- [ ] Every line that plays has a caption, including the 3 hero responses on their own.
- [ ] No overlap with the quest tracker, location HUD or landscape gate at 1280×720, 740×360, 915×412 and 390×844.
- [ ] #cb24bark at the bottom and CB66 at the top don't show conflicting lines at once, and the 1.1 s heckle warning isn't replaced.

## 7. Save and robustness
- [ ] The cb66-enemy-voice-v1 save survives a reload, and a missing or partial save doesn't throw. (A partial save threw in v66.)
- [ ] There are no errors when an enemy dies, despawns or leaves the leash mid-line.

## 8. Regression
- [ ] Quest-chain smoke passes at least as far as v66 (11 of 13 steps, 2 of 3 quests), and the Queue escort gate behaves as in v65.
- [ ] Do one real-phone pass covering performance, caption readability and touch.

## Sign-off output
Give a verdict (PASS, PASS WITH RISKS or FAIL), exact counts against v66, every item above marked pass, fail or not verified, and the build SHA-256.
