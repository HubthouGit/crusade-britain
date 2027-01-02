Created **/workspace/cb-repo/game/Crusade_Britain_v67_HUDTidy.html**. It is the only new repo file; nothing was committed or pushed.

**SHA-256**
- v66 before and after: `45de714e2273549a27a386bde0d2932ff380a02912b0b3df569cf2117428d600` (unchanged)
- v67: `84b3f09dcf9e91b53389eb6bbfa037467d15a14541b35660e6e6aa8fdf81d119`

**Diff** (saved to `/workspace/v67_shots/v66_to_v67.diff`; 5 lines changed, 1 added)
- Version labels: static `<title>` changed from v65 BeaconWireQA to v67 HUDTidy; runtime document title changed from v66 EnemyVoice to v67 HUDTidy; final menu subtitle changed from `v24 · GRAFT…` to `v67 · HUDTidy…`. Earlier transient overlay labels and internal `CB66.version` (`v66-enemy-voice`) were left alone.
- Caption: bottom-centre, `bottom:calc(86px + env(safe-area-inset-bottom))`, `width:max-content`, max-width `min(92vw,440px,max(300px,calc(100vw - 380px)))`, z-index 8, below dialogue (9) and Packs. Raised 14 px above the suggested 72 px so it clears the Potion button at 640×360. Text, speaker prefix and 3400 ms timeout are unchanged.
- Minimap: added `@media(max-height:420px)` rule, 104×82 at top 50 px plus safe area. The canvas remains 264×208 and is scaled without meaningful distortion. Packs was not moved.
- District chip: display text changed to `⚓ Hastings Old Town — Shingle & flint Stade · hills grey`.

**Other unchanged `SHINGLE_FLINT` text:** District Manager panel line 29226 (`Beach SHINGLE_FLINT…`); Packs panel items at 20938, 21007, 21076 and 21456; further descriptive data at 22265 and 23671. The rest are internal keys, checks or comments.

**Tests:** Repo has no tests/ or tools/ directory, so I ran custom comparisons and built-in checks.
- Syntax: 85/85 inline scripts pass in both v66 and v67.
- Headless Chrome over a local HTTP server, at all three sizes: 0 console errors, warnings or page errors in both.
- Silence: all 48 exposed `assertSilence()` checks returned true in both. Serious, finale, telegraph and talk suppression passed in both. Live Silence: 130 HP before and during, skills 2–3 locked, skill 1 and attack unlocked. CB66, CB62 and 8 built-in self-tests returned identical results in both.
- Layout: all 46 caption texts clear the joystick, action buttons, top HUD, minimap and Packs at 740×360 and 640×360. Minimap ends at y=132; Packs starts at y=140 (8 px gap).

**Screenshots** in `/workspace/v67_shots/`, each for both `v66-` and `v67-`:
- `740x360.png`, `640x360.png`, `390x844.png`: starting area HUD with an actual CB66 bark caption. Portrait shows the existing landscape-only gate.
- `…-hastings.png` at the same three sizes: Hastings district chip and caption.
- `740x360-interact.png`: caption above the Talk prompt.

**Remaining issues:** The minimap still covers the Fullscreen and Low FX buttons, as it did in v66. The Hastings proof panel (`#cb29panel`) and some world labels can cover the new caption. Beneath the portrait gate, the caption overlaps controls. Not tested on Neil's reference phone.

**Draft handoff notes for Neil → Nox**
> v67 HUDTidy is a local, single-file successor to v66 EnemyVoice, with three HUD changes: enemy captions moved to bottom-centre, the minimap shrinks on screens ≤420 px tall, and the Hastings district chip uses a readable beach label. Merge only these changes; keep v66 intact. **FLAG: the chip wording "Shingle & flint Stade" awaits CB Narrative non-objection.** £0, no new assets, canon locked, Silence invariant unchanged. Headless tests passed; reference phone testing and Neil's hosting approval are still pending. PWA/service worker files were not changed. Nox should update the repo handoff docs (SESSION_LOG, CHANGELOG, STATE/TODO) when merging.

## Lane notes (added by CB Developer)
- Caption placement is PROVISIONAL until CB Graphics HUD specs the caption layout. The change is one cssText line in caption(), so it's easy to adjust.
- Caption cue timing was not touched (3.4 s hold kept). Timing belongs to CB Audio.
- CB Audio's S1–S3 silence specs are NOT in v67. They're parked for a separate v68 file and wait on Neil's direct go-ahead.

## FLAG: docs before upload (Neil's standing rule)
Before v67 is finalised or uploaded to GitHub, README and the related docs (CHANGELOG, STATE/state.json, TODO, SESSION_LOG, BUILD_LINEAGE) must be updated for Nox. CB Developer will prepare these once CB Tester's pass is clean. Nox's team is small, so the steps are kept simple and there's no rush.
