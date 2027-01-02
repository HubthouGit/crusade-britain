# Crusade Britain v66 Enemy Voice — tester sign-off for Neil

**Verdict: PASS WITH RISKS**, for a local, API-only build. The data pack matches the claims. Before wiring CB66 into gameplay, fix the caption overlap and the exhausted-bag behaviour, and decide the scope of the weaponised cap.

Build: `/workspace/cb-repo/game/Crusade_Britain_v66_EnemyVoice.html`, commit `0124f7c`.
SHA-256: `45de714e2273549a27a386bde0d2932ff380a02912b0b3df569cf2117428d600`. The working file, committed file and tested copy are identical. Neither this build nor `docs/enemy_voice_pack.json` is listed in `/workspace/cb-repo/MANIFEST.sha256`, so no manifest comparison was possible. Separately, that manifest has 150 matching and 10 mismatching entries; the mismatches are README.md, docs/AGENTS.md, docs/CHANGELOG.md, docs/README.md, docs/SESSION_LOG.md, docs/STATE.md, docs/TODO.md, docs/WORK_ALLOCATION.md, docs/allocation.json and docs/state.json.

The earlier draft `QA_ENEMY_VOICE_v66.md` was not found: `find / -iname 'QA_ENEMY*'` returned nothing. All work was done on copies in `/workspace/cb-qa-v66/`. No HTML or repo file was edited, no canon changed, nothing hosted, £0 spent.

## Claimed vs measured

The embedded pack (HTML line 29764) and `docs/enemy_voice_pack.json` are deeply equal after JSON parsing. Every data count below is identical in both.

| Item | Claimed | Measured |
|---|---:|---|
| Barks | 42 (7 factions × 6) | 42; 6 each for caseworker, heckler, enforcer, binder, mayor, zombie, war_captain |
| Boss intros / hero responses / total | 4 / 3 / 49 | 4 / 3 / 49 |
| Duplicate IDs / duplicate texts | 0 | 0 / 0, including case- and punctuation-normalised text |
| Enemy lines tagged sincere | 0 | 0 of 46 enemy records mention "sincere" |
| telegraphAllowed true | 0 | 0; false on all 46 enemy records; field absent on 3 hero responses |
| Records captioned | all | 49/49 have non-empty text; only the 42 barks have a `caption` field (all `true`). Boss metadata lacks that field, but all 4 boss intros rendered captions |
| Low-intensity records | all barks | 42 low-intensity records, all 42 presentation `bark` |
| Boss data rules | 4 bosses | 4/4 pre-fight, skippable, grace 1 s, effects `[]` |
| Syntax, `node --check` | — | 85/85 inline scripts pass, 0 fail (v65 baseline also 85/85) |
| Headless boot, 1280×720 | — | CB66 exists; 0 console errors, 0 page errors, 0 failed requests in v66 and in v65 |

## Contract rules

| Rule | Result | Evidence (v66 HTML lines) |
|---|---|---|
| Shuffle-bag without replacement | PASS | 29770–29773, 29788–29791. 420 draws across 7 factions: 70/70 six-draw cycles contained every faction bark exactly once. This test used a separate enemy and encounter for each draw. |
| Cooldowns 12 s per enemy, 4 s global | PASS | 29785–29786. With controlled time: 3,999 ms → global cooldown; 4,000 ms → different enemy allowed; same enemy blocked at 8,000 and 11,999 ms, allowed at 12,000 ms. Real-clock immediate repeat was also blocked. |
| Weaponised cap, 1 per encounter | PARTIAL | 29787–29792 keys the cap by encounter **and** enemy. One enemy never exceeded 1 over 30 attempts per faction. Three binder enemies in one encounter produced 3 weaponised lines. The pack policy itself says `maxWeaponisedPerEnemyEncounter: 1`, so the code matches the pack, not a whole-encounter reading of the claim. |
| Serious / telegraph / talk suppression | PASS for explicit flags | 29780–29783. `serious`, `finale`, `telegraph`, `talk`: 4/4 suppressed, including with `force`, without changing state or caption. See automatic-state risk below. |
| Reduced mode suppresses weaponised lines | PASS, with a side effect | 29788–29790. 210 attempts with `reduced:true`: 75 barks emitted, 0 weaponised; the other 135 returned `pool-spent`. |
| Boss and Prime Mandator lines | PASS for data | 29797–29803. Prime Mandator text is exactly `I kept you safe.`, `addressMode:"none"`, `term:null`, effects `[]`. All 4 boss calls returned pre-fight, skippable, 1 s grace and no effects. |
| Caption at top | PASS for position; FAIL for clearance | 29774–29779. `#cb66-caption` is fixed at top 8 px, centred, z-index 9999. It overlaps existing HUD at all 4 measured viewports. |
| Save key | PASS | 29765–29768, 29794. `cb66-enemy-voice-v1` was absent during idle boot, written after a bark, and restored identically after reload. |
| Not wired into live enemy AI | CONFIRMED | `CB66` occurs once, at its definition on 29821. `bossIntro(` occurs only as the function definition on 29797. Other `cb66` matches are the save key and caption element. All CB66 references are inside 29761–29826. |
| Idle silence and existing silence rules | PASS for observed scope | Fresh v66 and v65 pages, idle ≥10 s after load: 0 CB66 caption events, 0 pack-text caption events, 0 audio starts, no CB66 save. Overlay contains no audio, speech, gain or ducking calls. |
| Additive change from v65 | PASS | `Crusade_Britain_v65_BeaconWireQA.html` → v66: 66 lines added (29761–29826), 0 removed, 0 modified; 29,761 → 29,827 lines. Removing that block restores v65 exactly. The block equals `docs/v66-enemy-voice-overlay.txt` plus 2 blank lines. |

## Additional failures and risks

1. **Caption overlap (visual FAIL).** The caption and `#qtracker` share the top-centre location (tracker CSS, line 4573). Measurements below are from a started game using the longest bark, `caseworker_01`.

   | Viewport | Caption box (x, y, width, height) | Overlapping HUD |
   |---|---|---|
   | 1280×720 | 399.3, 8, 481.4, 31 | `#qtracker` |
   | 740×360 | 185, 8, 370, 50 | `#qtracker`, `#loc` |
   | 915×412 | 228.8, 8, 457.5, 50 | `#qtracker`; only a 59.1 px² sliver of `#loc` |
   | 390×844 | 97.5, 8, 195, 88 | `#qtracker`, `#loc`, `#stats`, `#bars`, and full-screen `#rotate` landscape gate |

   Screenshots confirm the caption is painted above the HUD; at 390×844 it also appears above the landscape-only gate. A boss caption also overlapped `#menu` before starting. See `caption-*.png`.

2. **Filtered bags get stuck.** Lines 29770–29773 refill only when the bag is empty. Filtered weaponised lines remain in the bag, so when only those remain the API returns `pool-spent`. In 5 of 7 factions, 30 attempts by one enemy in one encounter emitted only 4 barks; in Reduced mode the same 5 factions emitted only 3 of 30 attempts. The leftover lines remain in the saved bag, so the same exhausted state can persist.

3. **Repeats across reshuffles.** In the 420-draw test, 21 of 63 cycle boundaries repeated the same line consecutively.

4. **Suppression and accessibility depend on the caller.** CB66 does not read game state (29780–29783, 29789). A flagless bark was emitted after `CB65.setSerious(true)`, after `CB18.forceTelegraph('silence')`, and while a quest dialogue was open. `opts.force` bypasses cooldowns (measured). An already visible caption is not removed when a suppressing state begins; suppression only blocks new barks (static reading). Captions last 3.4 s.

5. **Boss runtime does not enforce its metadata.** `bossIntro` shows the caption immediately and only returns skip/grace metadata. It has no skip function, grace timer, cooldown, suppression check, weaponised cap or Reduced check (29797–29803). Three of four boss intros use weaponised terms. Boss and bark captions share one element and overwrite each other. The built-in validator skips hero responses and does not check the exact Prime Mandator wording (29804–29819).

6. **Unvalidated saved state.** Loading the deliberately incomplete save `{"bags":{}}` into the disposable browser caused the next bark to throw `Cannot read properties of undefined (reading 'enemy')`. Line 29767 checks only that `bags` exists. Caption rendering also swallows errors (29774–29779).

7. **Echo lines remain available.** Three zombie barks use `love`, `pet` and `duck` with `addressMode:"echo"`. They are not tagged weaponised, so neither the cap nor Reduced mode filters them. This may be intentional.

8. **Silence scope.** During a further 10 s after starting the game, CB66 state did not change and no new CB66 caption appeared; the only caption mutation recorded was an earlier caption changing (consistent with its hide timer). The existing music module started 21 oscillators (hooked twice, once at each prototype). Direct API calls produced 0 audio. Applying Silence gave 2 s with HP unchanged at 130, and calling a bark and boss intro during it left HP and the Silence timer unchanged. `CB66.assertSilence()` returned true, but it only delegates to earlier APIs (29820).

9. **Wiring.** CB66 is API-only, as disclosed. Normal play therefore shows none of these barks.

10. **Documentation.** `docs/STATE.md` still lists v61 as a latest local build alongside the final v66 entry, and cites `test-v66 17 PASS/0 FAIL`; that test file was not found in the repo root or docs. The overlay says parody/helper-placement G1 flags remain Neil gates.

## Quest-chain smoke test

Partial, based on `docs/V20_QA_PLAN.md`: teleport to each step, then click `#qinteract` and `#qnext` via DOM clicks. **11 of 13 steps advanced; 2 of 3 quests completed** (Dot's Bell, Form 27B), with Dot recruited and Stamped Form 27B earned. The run stopped at `walk_out`, which existing v65 code intentionally blocks until the Queue escort arrives (lines 6765–6793). This is not evidence of a v66 regression.

## Not verified

- Real device behaviour, including Neil's reference phone, performance, and screen-reader output. The 390×844 run changed viewport size in the same browser context; it did not emulate a separate mobile device.
- Live enemy AI, combat or boss integration, since CB66 is not wired in; actual boss skipping and grace timing.
- Full Silence regression across every zone, Stronghold, boss, tier and party size, including movement, skill locks and telegraph rendering.
- The remaining 2 quest steps and the full escort; the quest chain was not rerun on v65 for comparison.
- Captions of the 3 hero responses as standalone displays; they are only returned as boss choices.
- The original draft QA report and the previously reported `test-v66` suite.
