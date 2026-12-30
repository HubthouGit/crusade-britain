# Crusade Britain — Dialogue Graft Instructions (lane D prep, 2026-12-30)

**Status:** graft-ready prototype, £0. **No version minted, v59 untouched
(md5 `ab72e3e43fcf18eab37496660b06e342` before and after), nothing hosted.**
FRONT owns the next version number; this is the exact injection for that build.
Design canon: `ENDEARMENT_DIALOGUE.md` + `NPC_CUTSCENE.md`. Neil boss, final word.

## What was hardened (`slice/endearment-dialogue-overlay.js`, `CBDialogue.VERSION='graft-ready-1'`)

- **Validator** (`validateScene/validateAll/registerScene`): tier gate (low-enemy/minor
  rejected), presentation↔tier match, boss pre-fight/skippable/1000–3000ms grace/
  ≤3 lines/argument-or-flavour-only/no buff-debuff-damage-quest-trust-warmth-silence-exit
  effects; choice id/type/tone enums, duplicate ids, effect allowlist + bounds,
  ask may not start a quest, decline on a quest offer must `effects.exit`;
  region/signature coherence; addressMode rules — enemy sincere rejected, enemy
  endearment must be tagged `weaponised` (zombie `echo`), ally weaponised needs
  authored `betrayal:true`, Mandator/seriousPlain endearment rejected, banned
  terms checked in lines **and** hero lines **and** reactions.
- **Renderer:** all scene text HTML-escaped (county-pack data cannot inject markup);
  single pause owner (second `play()` refused, `isActive()`); `onEnter/onExit`
  fire exactly once even on double-tap; ally **Skip jumps to choices** (never
  auto-accept/decline); boss **Skip to fight**; **ask loops** back to remaining
  choices (consumed); Escape mirrors Skip; `role=dialog aria-modal`, ≥52px choices.
- **Hooks:** `HOOKS`/`hookFor(id)`, `bind(host)` → `{playDot, playBossIntro,
  playScene, shouldPlay}`, `configure({saveKey:'cbNN-dialogue-v1', familiar})`
  (bad key refused), `shouldPlay(entity,ctx)` gate, `registerScene()` for county
  packs (validated, duplicates refused), enemy taunt cap 1 per enemy per
  encounter (`encounterId` + `resetEncounter(id)`), save-state caps.
- **Tiers unchanged (Neil):** ally/named-story = Talk Screen; mini/big boss =
  pre-fight intro; low-level enemy = bark only, never a cutscene; minor = bubble.
  Regional ally endearments sincere/trust-gated; enemy endearments sarcastic/
  weaponised; hero always has spoken lines with NPC reactions.

Tests: `slice/test-endearment-dialogue.mjs` **88 PASS / 0 FAIL**;
`slice/test-endearment-dialogue-dom.mjs` (fake DOM) **14 PASS / 0 FAIL**.
Headless only — no browser/phone verdict claimed.

## Exact injection (next FRONT build only)

1. Copy `slice/Crusade_Britain_v59_ShortlistComplete.html` to the new
   `slice/Crusade_Britain_vNN_<Name>.html`. Never edit v59.
2. Paste the whole overlay in a new `<script>…</script>` immediately before the
   **final** `</body></html>` (after the CB59 script). ⚠ The file contains 5
   `</body>` strings — anchor on the file tail, not the first match.
3. Immediately after it, configure + bind (replace NN):
   ```js
   CBDialogue.configure({saveKey:'cbNN-dialogue-v1'});
   CBDialogue.bind({canStart:function(){return !(window.CB23Cutscene&&CB23Cutscene.isActive())
     && !(window.CB23&&CB23.isOpen&&CB23.isOpen());}});
   ```
   ⚠ `CB23Cutscene` polls `#qdlg` every 160ms and wraps quest dialogue. A
   CBDialogue scene must **not** also call `showDlg()` or both screens stack.
   v59 has **no global pause owner** — the bindings below are the pause contract.

### Dot (ally Talk Screen) — inside the quest IIFE, replace `advance()` body
Current v59: `dots_bell/talk_dot` → `advance()` → `showDlg(st.dlg,finish)`.
Graft (accept advances the quest; ask/decline/skip never do):
```js
function advance(){
  var q=quest(),st=step();if(!q||!st)return;
  var finish=function(){S.si++;if(S.si>=q.steps.length)completeQuest(q);else{save();render()}};
  if(st.id==="talk_dot"&&window.CBDialogue){
    var r=CBDialogue.play("dot-bell-talk",{ctx:{safeScene:true},
      onExit:function(sc,choice){if(choice&&choice.type==="accept")finish();else render();}});
    if(r.ok)return; /* fall through to legacy dlg if refused */
  }
  if(st.dlg)showDlg(st.dlg,finish);else finish();
}
```
⚠ **Canon decision for Neil/lore before graft:** prototype Dot lines are shorter
than v59's canon `talk_dot` dialogue (which exceeds the 90-char line cap).
Either split the canon wording into ≤90-char lines preserving the words, or
approve the prototype lines. Do not silently replace canon text.
Form 27B (`form_27b/meet_official`) binds the same way to
`form27b-official-talk`, advancing on `argument` choices only — second, after Dot.

### Queue Warden (mini-boss intro) — inside CB26Stronghold, replace `enterStage()`
Current v59: `enterStage()` calls `startEncounter(stage)` immediately, which
schedules foe/silence timers. The intro must **gate** that call, not overlay it:
```js
function enterStage(stage, isRespawn) {
  run.stage = stage;
  if (!isRespawn) setCheckpoint(stage);
  if (stage === "mini-boss" && window.CBDialogue) {
    var r = CBDialogue.play("queue-warden-intro", {ctx:{phase:"pre-fight"},
      onExit:function(){ setTimeout(function(){ /* 1s grace, nothing spawned yet */
        if (run && run.stage === "mini-boss") { startEncounter(stage); render(); } }, 1000); }});
    if (r.ok) { render(); return; } /* fall through if refused */
  }
  if (ENCOUNTERS[stage]) startEncounter(stage);
  render();
}
```
Verify `render()` tolerates pre-spawn `run.foes` in the graft build (headless
gate below); if not, set `run.foes=[]` before `play()`. Silence invariant:
intro never casts/pre-telegraphs; first cast is scheduled ≥3.5s after
`startEncounter`, i.e. after scene + grace. Wipe/retry replays the intro with
Skip-to-fight visible (seen-flag in dialogue save).
- `trash` stage: low-level enemies — **no intro, straight to action** (Neil rule).
- `boss` stage (Vault Registrar): **no authored intro exists yet** — pass
  through unchanged; do not reuse the Warden scene. Author a Registrar intro
  (mini/big-boss rules) as its own beat if Neil wants one.
- Castle Binder / Prime Mandator intros: data-only, no live v59 encounter to
  bind; bind identically when West Hill / finale encounters exist.

## Graft test gates (before Neil's A07 verdict)
- [ ] `node slice/test-endearment-dialogue.mjs` + `-dom.mjs` still green.
- [ ] Headless boot 740×360 + 915×412 + portrait gate, zero page errors;
      `CBDialogue.validateAll().ok`, `CB59.validate().ok`, silence assert green.
- [ ] Dot: accept advances to `fetch_bell`; ask loops; decline/skip leaves
      quest on `talk_dot`, re-talk works; CB23 screen never double-stacks.
- [ ] Warden: intro before any foe timer/damage/telegraph; Skip-to-fight and
      watched paths reach identical arena state after 1s grace; trash has no intro.
- [ ] Phone/shop cannot open over a scene; Escape = Skip semantics.
- [ ] Neil phone check: Dot feels like a person, hero lines land, boss intro
      pace right. Hosting only with Neil's approval for the exact build.
