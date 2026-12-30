# Crusade Britain v19 — Quest System Hook Map + QA Plan

Mechanics/QA helper deliverable. £0. No game files edited.
Inspected: `slice/Crusade_Britain_v18_ThreeJS.html` (613 KB, 4,515 lines —
HTML/CSS head + bundled minified Three.js + minified game tail),
`CLASS_DESIGN.md`, `WORLD_ARCHITECTURE.md` (§2.4–2.8, §4 standing QA gates).

**Headline:** v18 has **no quest system, no NPCs, no dialogue, no interact
button** (`quest`/`dialogue`/`interact`/`Mags`/`Dot Dover` occur 0 times in
game code). What exists is a hard-coded 3-stage objective chain (`il` 0→1→2)
driven by enemy-array index slices. v19 quest work is therefore *new plumbing
hooked into existing kill/trigger/HUD/save points*, not an extension of a
quest engine. The good news: there is exactly one kill path, one objective
setter, one toast, one HUD refresher, and an existing headless test surface
(`window.CB18`) to extend.

---

## 1. Verified v18 structure (minified names → meaning)

Game code is minified; these are the actual identifiers in the shipped file.
**v19 must either keep a name map like this in the source or de-minify the
game tail before adding quest code** — editing quest logic into minified
single-letter soup is the top maintainability risk (see §7).

| Minified | Meaning | Notes |
|---|---|---|
| `M` | Hero state object | `{x:-57.5,z:-24,yaw,hp,maxHp,mp,maxMp,dmg,speed,crit,potions:3,gold,kills,xp,level,atkCd,swing,skCd:[0,0,0],silenceT,silenceGraceT,invuln,walkPhase,moving,cls:"scout",barrier,markT,markPrevCrit}` |
| `hl` | Class table | Keys `crusader/mage/scout/warden` = Breakwater/Boffin/Scrapper/Street Medic (internal IDs stable per WORLD_ARCH §2.7) |
| `dh(cls)` | `setClass` | Resets hp/mp to full, `barrier=0, markT=0, skCd=[0,0,0], silenceT=0`; rewrites `#className/#resName/#btnAtk/#btnSk1-3` labels; calls `t_()` (weapon overlay) + `an()` |
| `jn` / `hs` | started / paused flags | `hs` is **never set true anywhere** — pause is a dead flag. Dialogue pause must be built (stack, §3.3) |
| `il` | Objective stage 0/1/2 | The entire "quest state" of v18 |
| `Js` / `ul` | shortcutOpen / squareArmed | Mercatoria gate opened / Warrior Square trigger fired |
| `Ce` | Enemy array | Spawned by `on(kind,x,z,opts)`; kinds `shambler/heckler/official`; fields incl. `homeX/homeZ,aggro,leash,telegraph,special,shootCd,summoned,active,dead,deathT,mesh`. **No stable id** — identity is array index |
| `on(...)` | Enemy spawner | 12 scripted spawns (see §2) + summoned shamblers appended at runtime |
| `as(enemy,dmg)` | **The only enemy-damage/kill path** | Crit roll `n_()`, `hp-=`, on death: `dead=true, M.kills++, xp += official 40/heckler 16/shambler 12`, gold 10–59, 12% potion drop, `i_()` level check, `s_()` progression check, `an()` |
| `sf(dmg)` | Hero damage | Barrier absorbs first; death → respawn at checkpoint `nh`, full HP, `invuln=2.5`, silence cleared, no gold loss |
| `s_()` | **Hard-coded progression** | `Ce.slice(0,3)` all dead → liberate `norman`+`mercatoria`, open shortcut `rf()`, `il=1`, objective text. `Ce.slice(5,9)` all dead → liberate `square`. Official dead → `il=2`, liberate `junction`+`parade`, "ZONE 1 RESTORED" |
| `rf()` | Open Mercatoria shortcut | Hides gate mesh `eh`, splices collider `tf` out of `Zs`, activates `Ce[3]`,`Ce[4]` |
| `vn` | Liberation areas | `{norman,mercatoria,square,junction,parade}` each `{x,z,r,amount,target,label}`; shader uniform `qd` (`uLibAreas[5]`, fixed size 5) via `Zx()` onBeforeCompile, `customProgramCacheKey="liberation"` |
| `Hs(area,announce?)` | Liberate area | Sets `target=1`, persists (see §3.2), toast "COLOUR RETURNS — …", chime. Idempotent (`target>=1` no-op) |
| `ml(text)` | Set objective | Writes `#objective` textContent. Single line, overwrites |
| `xi(text,secs)` | Toast | Writes `#toast`, timer `rl` counted down in HUD update. Overwrites — no queue |
| `an()` | HUD refresh | hp/mp/xp fills, `#hpText/#potN/#goldText/#killText/#lvlText`, `#buffs` (silence/barrier/grace), skill button `.locked/.cooling` + cooldown text, `#btnPot.empty`. Called on actions **and** every ~300 ms from main loop |
| `gh/xh/_h/vh/yh` | attack / skill1 / skill2 / skill3 / potion | Bound via `jr(id,fn)` pointerdown + keys Space/1/2/3/Q. All guard `!jn||hs` |
| `ah(enemy,kind)` / `r_(enemy)` | Telegraph start / resolve | Kinds `silence` (0.9 s, ring r2 at hero pos), `slam` (0.85 s), `summon` (0.6 s). Silence resolve: in r2 + not invuln/silenced/grace → `silenceT=2`; else "SILENCE DODGED/RESISTED". Summon cap: alive <14 |
| `a_(enemy,dt)` | Enemy update/AI | Activation rules reference `Ce[1]`, `Ce[3]`, `Ce[4]`, `ul`, `Js` by index; telegraph ticking; melee `sf(8)` at range ≤1.15 |
| `Gd(dt)` | Main update | Joystick `Ln` + keys `Kn` (WASD/arrows), camera-relative move `3.96*M.speed`, collision `Ws/$s` vs colliders `Zs`; cooldown/silence/grace/invuln/mark timers; MP regen 4/s; **zone triggers** (square `ul`, shortcut `Js` at z>36, pier toast); **pickup proximity loop** over `e_`; enemy updates; floaters |
| `e_` | Pickups/interactables | 7 entries `{x,z,kind:potion/gold/heal/save/beacon,label,taken,repeat?}`; auto-trigger at dist <1.3 in `Gd`; `save` sets checkpoint `nh`; repeatables re-arm via `setTimeout` |
| `nh` | Checkpoint | Default `{-57.5,-24}` (spawn); bus-stop pickup moves it |
| `cf()` | Start game | `jn=true`, hides `#menu`, creates/resumes AudioContext, requests fullscreen + landscape lock, intro toast |
| `hf()` | rAF loop | dt clamp 0.05, `jn&&!hs ? Gd(dt) : Gd(1e-4)` (menu attract), render, FPS/p95/calls/tris into `#fps` every 300 ms, `an()` |
| `Ut/Qc/Ys/Xx` | Quality/settings | Dynamic resolution steps `[.7,.85,1,1.15,1.25]`, Low FX; persisted (see §3.2) |
| `Kt(x,z,text,…)` | Floating combat text | Pool; also used for "SILENCED — skill locked", "OUT OF RANGE", "NO LINE OF SIGHT", "FULL HP" feedback |
| `gl(range)/xl(range)/ki(e)/mh(...)` | Targeting | Nearest living active enemy / face target / distance / LOS ray vs colliders |
| `window.CB18` | **Existing test hooks** | See §4 |

Scripted spawns (`on(...)` order = index): 0 shambler (-38,-26),
1 shambler (-14,-27.5, inactive), 2 heckler (-43,-20.5),
3–4 shambler Mercatoria (-47,6/16, inactive), 5–8 shambler Warrior Square
(20/40, -6/14, inactive), 9–10 shambler (54/62,32), 11 official (58,42).
`Ce.slice(0,3)` = Norman Rd trio; `Ce.slice(5,9)` = square four. Summoned
shamblers append at index ≥12 and don't disturb the slices — but any v19
spawn inserted earlier, or an NPC pushed into `Ce`, **silently breaks
progression and activation rules**. This is the single most fragile seam.

DOM/HUD ids: `#c` canvas, `#rotate` (portrait gate, CSS
`@media(orientation:portrait)`), `#loc`, `#objective`, `#stats/#fps/#qual/
#lvlText/#killText/#goldText`, `#bars/#className/#hpText/#hpFill/#resName/
#mpFill/#xpFill`, `#buffs`, `#toast`, `#floaters`, `#joy/#nub`,
`#btnAtk/#btnSk1/#btnSk2/#btnSk3/#btnPot/#potN`, `#btnFs`, `#btnFx`,
`#menu` + `.classBtn[data-cls]` + `#start`. No dialogue element, no interact
button, no quest tracker beyond `#objective`.

---

## 2. Where to hook the quest system

Design target per WORLD_ARCH §2.6: quest = data table
`{id, giver, steps:[{type:talk|fetch|clear|escort|light|return, targetId,
zone}], rewards, unlocks}`; order Dot's Bell → Form 27B → The Queue once
plumbing is proven. Artefacts granted by step completion only; dialogue
queue appends, never overwrites; pause is a stack.

### 2.1 Quest state
- New plain-data object alongside `M`, e.g.
  `Q = {active:{questId:stepIndex}, done:[questId], flags:{}, artefacts:[]}`
  (shape mirrors WORLD_ARCH §2.7 `quests:{id:step}` so save is a direct dump).
- Replace `il` as source of truth: keep `il` only as a derived/legacy mirror
  during transition, or delete it and have `s_()` become
  `questOnKill(enemy)` + step evaluation. **Do not run both** — dual
  progression (il chain + quest chain both calling `ml/Hs/rf`) will double-
  fire toasts, liberation and objective text.
- Enemy identity: add stable `id` + optional `questTag` in `on()` opts
  (e.g. `on("shambler",…,{id:"norman_1",questTag:"norman_clear"})`).
  Step type `clear` = all enemies with tag dead; `kill` = specific id dead.
  Rewrite `s_()` slices and `a_()` index checks (`Ce[1]`, `Ce[3]`, `Ce[4]`)
  to id/tag lookups in the same change, or the next spawn edit breaks v18
  behaviour silently.
- NPCs/helpers: **separate array** (e.g. `NPCs`), never `Ce` — `Ce` feeds
  kills, targeting (`gl`), AoE (`Jr`), enemy HP bars and the slices.
  Helper state `{recruited, homeZone, jobLevel}` per §2.5; dialogue/quest
  hooks by NPC id so lore data doesn't touch engine code.

### 2.2 Save (localStorage)
Existing keys — note progress is already split and **incomplete**:
- `cb18-settings-v1` = `{lowFx, idx}` (read at boot into `Ut`, written by `Qc()`).
- `cb18-liberation-v1` = `{norman:1, mercatoria:1, …}` targets only
  (read at boot into `vn`, written by `Hs()`).
- **Not saved at all:** hero (class/level/xp/gold/potions/hp), `il`, `Js`,
  `ul`, enemy deaths, checkpoint `nh`, pickups `e_.taken`. Reloading today
  gives freed colour with a full enemy reset and stage-0 objective — an
  existing inconsistency v19 save must fix, not inherit.

v19 plan:
- New single progress key, e.g. **`cb19-save-v1`**:
  `{version:1, hero:{cls,level,xp,gold,potions,hp,mp,x,z}, quests:{id:step},
  questsDone:[], flags:{}, artefacts:[], helpers:{id:{recruited,home}},
  zones:{area:{liberation}}, checkpoint:{x,z}, shortcutOpen, squareArmed}`.
  Keep `cb18-settings-v1` separate (settings ≠ progress, §2.7).
- Migration: on first v19 boot, if no `cb19-save-v1` but
  `cb18-liberation-v1` exists, import liberation targets and mark the
  corresponding clear-steps done (or explicitly start fresh — Neil's call;
  either way, test it, §5). Never silently NG+ (§2.7 v15 bug).
- Write points: quest step advance/complete, `Hs()` liberation, checkpoint
  set (`e_` save kind), level-up `i_()`, class select `dh()` (menu only),
  and a throttled autosave (e.g. on `visibilitychange` hidden). **Not** every
  frame/`an()` — `an()` runs every 300 ms.
- Load point: before first `an()`/`ml()` and before `cf()` start; validate
  schema (types, known quest/class ids, clamp numbers) with try/catch
  fallback to new game — unvalidated save crashing draw is a named v15 bug.
  Corrupt/foreign JSON must boot to menu, not a black screen.
- "New character" must clear `cb19-save-v1` (and decide liberation key) —
  no carry-over of quests/artefacts/gold.

### 2.3 Dialogue
- New DOM: `#dialogue` (speaker, line, advance hint) above HUD, below
  `#rotate` (z-index between `#menu` 10 and `#rotate` 20); must not cover
  `#joy`/skill buttons at 740×360 (see §6 layout checks).
- Queue, not overwrite (contrast `xi()` toast and `ml()` objective, both
  overwrite): `say(lines[])` appends; advance on tap/click/Space/E.
- Pause stack: implement real pause — push/pop reasons
  (`dialogue`, `menu`, …); `hs = stack.length>0`. Today `hs` gates movement
  in `Gd`, all five action fns, and switches `hf` to `Gd(1e-4)`. Verify
  timers (silence, telegraphs, cooldowns) freeze under dialogue: they tick
  inside `Gd`, so `Gd(1e-4)` effectively freezes them — but `setTimeout`
  re-arms (pickup `repeat`, liberation chime) do **not** freeze; quest
  timers must not use raw `setTimeout` if pause-correctness matters.
- Input conflict: Space currently = attack (`gh`), 1/2/3 skills, Q potion.
  While dialogue open, Space/E/tap must advance dialogue and **not** attack;
  joystick input must not move hero (movement already gated by `hs`, but
  `Ln` state persists — clear `Ln.x/y` on dialogue open/close or hero
  lurches on close).
- Dialogue completion is a quest event: `talk` step completes on queue
  drain, not on open.

### 2.4 HUD / objective
- `ml(text)` remains the one objective writer; quest engine calls it on
  step change with `"<Quest>: <step text> (n/m)"` for count steps.
  `#objective` is `max-width:33vw` (38vw under 400px height) — long quest
  text will wrap/clip; keep step text short or widen deliberately and
  re-check overlap with `#loc` (left) and `#stats` (right) at 740×360.
- `xi()` toast for quest accepted/complete + rewards; beware toast
  collisions with liberation toast in `Hs()` (same channel, overwrites) —
  sequence them (quest toast after liberation, or merge into one line).
- `an()` is the HUD refresh: if quest tracker shows counts/gold/potions,
  update it there or in step-advance; don't add a second per-frame DOM
  writer (perf budget, §2.10).
- Interact prompt: new `#interact` button (touch) + `E` key, shown/hidden
  by proximity scan; label from target (`Talk: Dot Dover`, `Light beacon`).
  Placement must not collide with `#btnPot` (right:186px) / skill cluster —
  candidate: above joystick or centre-bottom; verify at both landscape sizes.

### 2.5 Liberation
- `Hs(area)` is already idempotent, persisted, announced — quest step
  completion should call `Hs()` rather than touching `vn` directly.
  `vn` areas are fixed 5 and the shader uniform array is `uLibAreas[5]` —
  a 6th area needs shader + uniform change, not just data.
- Per-area only (§2.4): completing a quest in Norman Rd must not free
  Warrior Square; assert neighbouring area `target` unchanged in tests.
- On load, `vn.amount` snaps to `target` (no transition replay) — quest
  state and liberation must agree after reload (see save gap above).

### 2.6 Enemy kills
- Hook **inside `as()` death branch** (after `M.kills++`, before/after
  `s_()` replacement): `questOnKill(enemy)` — the only place death is
  certain and counted once (`dead` guard at `as()` entry prevents
  double-count; AoE `Jr`, flurry triple-hit, DoT-less design all funnel here).
- Count steps read `enemy.questTag/kind`; summoned shamblers
  (`summoned:true`, appended by `r_`) must not inflate `clear` counts unless
  the step says so — tag scripted spawns, leave summons untagged.
- Kill credit during dialogue/pause: enemies can't die while `hs` (timers
  frozen) except via test hooks — decide and test.

### 2.7 Interact / triggers / pickups
- Reuse the `e_` proximity pattern in `Gd` (dist check each frame) but
  **prompt-then-press**, not auto-trigger: scan `NPCs` + quest interactables
  (beacon, bell, gate) within ~2.2 units, show `#interact`, on press run
  `questOnInteract(targetId)`. Keep auto-pickups (`e_`) as-is; a quest item
  pickup (fetch step) should be an interactable or a tagged `e_` entry with
  `questTag` so it can't be consumed before the step is active (artefacts
  earned, never auto-granted — §2.6).
- Zone triggers in `Gd` (square `ul`, shortcut `Js` at z>36, pier toast at
  x>68,z>48) are the model for `enter`-type steps; convert to data
  `{zone, rect, questTag}` if more than one or two are added, and persist
  fired-state in save (today `ul/Js` reset on reload while liberation
  doesn't — bug class to close).
- `rf()` shortcut + gate collider `tf`/`Zs`: quest unlocks that open gates
  must remove the collider and hide the mesh together, and restore both on
  new game / save without the unlock.

---

## 3. Test hooks needed for headless full-chain driving

Existing `window.CB18` (keep, alias as `CB19` — do not break old scripts):
`hero` (live `M`), `enemies()`, `state()` → `{started,heroX,heroZ,heroHp,
heroMp,silenceT,silenceGraceT,kills,gold,potions,level,xp,enemiesAlive,
shortcutOpen,squareArmed,cls,barrier,calls,tris,quality,lowFx}`,
`attack/skill1/skill2/skill3/potion` (= `gh/xh/_h/vh/yh`), `start` (=`cf`),
`setClass` (=`dh`), `classes` (=`hl`), `silence(secs)`, `setHeroPos(x,z)`,
`forceTelegraph(kind)`, `liberate(area)`, `liberation()`, `setDepth()` (stub).

Add for v19 (all must be safe no-ops / return values, never throw):
1. `questState()` → deep copy `{active:{id:step},done:[],flags,artefacts,objectiveText}`.
2. `npcs()` → `[{id,name,x,z,recruited}]`; `interact()` → presses interact
   if prompt active, returns target id or `null`; `interactTarget()` → id|null.
3. `dialogueState()` → `{open,speaker,line,queued}`; `advanceDialogue()`.
4. `killEnemy(idOrTag)` / `damageEnemy(id,amt)` — drive `clear` steps
   without aiming; must route through `as()` so kills/xp/quest hooks fire
   identically to real combat (not set `dead=true` directly).
5. `setQuestStep(id,step)` / `completeStep(id)` — debug jump for isolating
   late-chain steps; guard behind same hook object (not reachable from UI).
6. `save()` / `load()` / `resetSave()` + `saveKey` constant; `state()` gains
   `questStep, dialogueOpen, paused, checkpoint, objective`.
7. `setHeroPos` already exists — keep; add `teleportTo(id)` for NPC/zone
   targets so tests don't hard-code coordinates that layout changes break.
8. Determinism: `seed(n)` for RNG (crit `n_()`, gold 10–59, potion 12%,
   aggro jitter, summon placement all use `Math.random`) **or** tests assert
   ranges/deltas, never exact gold. Seeding is strongly preferred.
9. `step(dt)` / freeze: advance simulation by fixed dt without rAF so
   silence 2.0 s / grace 3 s / telegraph 0.9 s assertions aren't wall-clock
   flaky in headless. If not feasible, tests poll `state()` with timeouts —
   never fixed sleeps.
10. `errors` capture is harness-side: fail on any `pageerror`/console error.

Headless full-chain script outline (740×360, fresh profile):
clear localStorage → load → assert menu, 0 errors → `setClass` each class
(smoke) → pick one → `start()` → assert objective = quest 1 step 1 →
`teleportTo(giver)` → assert `interactTarget()` → `interact()` → assert
dialogue open + paused + hero can't move/attack → advance to drain →
assert step advanced + objective updated → drive clear step via real
`attack/skill` on at least one enemy and `killEnemy(tag)` for the rest →
assert count in objective, liberation target for that area only, toast →
return/talk step → quest done, reward applied once (gold/artefact delta),
next quest offered → **reload page** → assert quest step, liberation,
hero class/level/gold, checkpoint all restored, enemies for done steps not
required again → repeat chain to final quest → assert end state.
Negative paths in same harness: interact with nothing in range (null, no
error), advance dialogue when closed, kill untagged/summoned enemy (no
quest progress), corrupt `cb19-save-v1` → boots to menu, new character →
quest state empty.

---

## 4. Regression checklist

### 4.1 Classes (CLASS_DESIGN; internal ids crusader/mage/scout/warden)
For **each** class, via menu click and `setClass`:
- [ ] Stats: Breakwater HP180/MP50/dmg18/spd1.0/crit8%; Boffin HP110/
  Charge120/dmg12/spd0.95/crit8%; Scrapper HP130/MP70/dmg15/spd1.25/crit18%;
  Street Medic HP150/MP90/dmg13/spd1.0/crit8%. `#className/#resName`
  (Boffin resource reads CHARGE), weapon + 3 skill labels/icons on buttons.
- [ ] Main weapon: melee range 2.4 (Breakwater/Scrapper/Medic); Boffin
  Arc Rivet Gun range 8, dmg 16, 0.5 s, LOS required ("NO LINE OF SIGHT",
  no damage through buildings), no MP cost.
- [ ] Skill 1 (cost/CD): Shoulder Check 18/3.5 s AoE r3.5 dmg28 + interrupt;
  Tesla Kettle 25/3.5 s r5.5 dmg32; Slip In 18/2.2 s dash 3.5 (cap 6.5)
  dmg22, collision-safe (no dash through walls), out-of-range = no cost/CD;
  Patch Up 18/3.5 s heal 45, no cost at full HP ("FULL HP").
- [ ] Skill 2 (22, Boffin 30 / CD 4.2 s): NOT TONIGHT taunt-pull r7 dmg14;
  Thermite Jam Jars r7 dmg20; Read Him crit 55% 4 s then crit restores;
  Beacon Barrier 60 absorbs before HP, no cost if already full.
- [ ] Skill 3 (20, Boffin 15 / CD 3.8 s, Scrapper 2.8 s): Seawall Sweep
  r3.2 dmg24; Peer Review range 8 LOS dmg48, whiff/out-of-range = no MP/CD;
  Three-Piece 3×10 range 2.6; Defib Overcharge range 7 LOS dmg36 and
  **interrupts silence telegraph** (caster `telegraph=null`).
- [ ] No MP/CD consumed on any whiff/out-of-range/no-LOS/full-HP/full-barrier
  refusal; refusal feedback text shows (`Kt` floater).
- [ ] Solo viability: each class can clear Norman Rd trio unaided.
- [ ] Known v18 gaps vs CLASS_DESIGN — confirm still true or now fixed,
  don't silently regress further: passives (Improvised/Alleywise/Steady
  Hands), Boffin burn, taunt threat, Medic ally-targeting are **not
  implemented** in v18 (names occur 0 times); skill behaviour is hard-coded
  per class in `xh/_h/vh`, not data-driven skill ids.

### 4.2 Silence invariants (every class; CLASS_DESIGN §Silence, WORLD_ARCH §2.8)
Use `forceTelegraph("silence")` + `silence(2)` hook; assert via `state()`:
- [ ] Telegraph: 0.9 s, ring r2.0 at hero position, "SILENCE — MOVE!",
      caster rooted, 8 s caster cooldown after resolve.
- [ ] **0 HP damage**: hero HP identical before/after silence applies;
      movement speed unchanged while silenced.
- [ ] **Main weapon immune**: `attack()` fires and damages while silenced.
- [ ] **Main ability (skill 1) immune**: `skill1()` fires (incl. Patch Up
      heal, Slip In dash) while silenced.
- [ ] **Skills 2–3 locked 2.0 s**: `skill2()/skill3()` refused with
      "SILENCED — skill locked", no MP/CD consumed; buttons show `.locked`
      + 🔇 + countdown; `#buffs` shows "🔇 SILENCED n.n s · skills 2–3 locked".
- [ ] Expiry: after 2.0 s, "SILENCE ENDED", skills usable, **3 s grace**
      (re-telegraph in grace → "SILENCE RESISTED", no re-lock).
- [ ] **Dodge**: move out of r2 ring before resolve → "SILENCE DODGED",
      no lock. (v18 has **no dodge button/roll** — dodge = movement only;
      if v19 adds a dodge move, it needs its own button, cooldown, i-frame
      spec and tests; do not assume it exists.)
- [ ] **Potion cleanse**: while silenced (even at full HP), `potion()`
      consumes 1, heals 65, clears silence immediately, grants 3 s grace,
      "SILENCE CLEANSED"; skills 2–3 usable straight after.
- [ ] Potion edges: 0 potions → no-op + `#btnPot.empty`; full HP + not
      silenced → not consumed.
- [ ] Silence during dialogue/pause: timer frozen, no unfair expiry/lock
      on dialogue close. Silence + hero death: cleared on respawn.

### 4.3 Progression / world (v18 behaviour quest system must not break)
- [ ] Norman trio dead → norman+mercatoria liberate, shortcut opens
      (gate mesh gone, collider gone, Mercatoria pair activate), objective
      updates. Square four dead → square liberates. Official dead →
      junction+parade, Zone 1 restored objective/toast.
- [ ] Liberation is per-area: freeing one area leaves others grey
      (screenshot before/after; `liberation()` targets).
- [ ] Activation: square/Mercatoria enemies stay inactive until triggers;
      heckler/official telegraphs (silence/summon) fire; summon cap 14.
- [ ] Pickups `e_`: potion/gold/heal/beacon/save checkpoint; repeatables
      re-arm; checkpoint respawn after death, no gold loss, `invuln` 2.5 s.
- [ ] Level-up `i_()`: xp threshold level×60, +12 max HP, +2 dmg, heal 60.
- [ ] Save/load: settings (`cb18-settings-v1`) and liberation survive
      reload; v19 progress save per §2.2 incl. corrupt-save boot and
      new-character wipe; class id in save is internal id, not display name.

### 4.4 Layout / device (standing QA gates, WORLD_ARCH §4)
Zero page errors + screenshot at each; dialogue + interact prompt open in
at least one shot per size:
- [ ] **Portrait** (e.g. 360×740): `#rotate` gate covers screen, game not
      playable behind it; rotating to landscape recovers without reload,
      state intact.
- [ ] **740×360**: menu (story text hidden ≤400 px height), HUD bars,
      objective (≤38vw) not overlapping `#loc/#stats`, joystick + 5 buttons
      + interact prompt + dialogue box all reachable, no clipped labels
      (skill labels truncated to 12 chars by `dh()` — check quest/NPC names
      aren't similarly mangled).
- [ ] **915×412**: same checks; objective ≤33vw; safe-area insets respected.
- [ ] Touch: joystick drag, multi-touch (move + attack), button
      `pointerdown` (not click) responsiveness; keyboard Space/1/2/3/Q/E.
- [ ] Perf smoke: `#fps` line present; calls/tris within §2.10 budgets
      (≤60 calls, ≤150k tris); Low FX toggle persists; quality auto-step
      doesn't oscillate. Headless = smoke only; Neil's phone = verdict.

---

## 5. Risks

1. **Index-based progression** (`Ce.slice(0,3)/(5,9)`, `Ce[1]/[3]/[4]`):
   any inserted spawn/NPC-in-`Ce`/reorder silently breaks quest gates.
   Mitigate with stable ids/tags in the same change as quest plumbing.
2. **Minified single file**: quest code added into minified tail without a
   name map (or de-minified game section) will be unreviewable and
   untestable; Three.js bundle must stay untouched. Keep £0 single-file
   delivery, but source-of-truth should be readable game code minified at
   build, or at minimum the §1 map maintained.
3. **Split/incomplete save**: liberation persists, everything else resets.
   Bolting quest state onto `cb18-liberation-v1` perpetuates reload
   inconsistency (freed colour, reset quest, respawned "cleared" enemies
   re-blocking a done step). One versioned progress save + migration test.
4. **Pause is a dead flag** (`hs` never set): dialogue pause, input
   swallowing (Space=attack), joystick state leak, `setTimeout` timers
   ignoring pause — all new behaviour, all fairness-critical if a silence
   telegraph resolves during dialogue.
5. **Overwrite channels**: toast `xi()` and objective `ml()` clobber each
   other; quest/liberation/reward messages need sequencing or a queue, or
   players will miss quest-complete feedback.
6. **Randomness**: crit/gold/potion-drop/aggro/summon placement unseeded —
   headless assertions must use deltas/ranges or a seed hook, else flaky QA
   and false regressions.
7. **Fixed shader areas**: `uLibAreas[5]` — new liberatable area = shader
   change + recompile (`customProgramCacheKey`), not data-only.
8. **HUD crowding at 740×360**: dialogue + interact + objective + toast +
   5 buttons + joystick is a lot; layout check with everything open is a
   gate, not polish. Objective 33vw will clip long quest text.
9. **Class logic hard-coded** in `xh/_h/vh` by class id, passives absent:
   quest rewards that grant skills/artefacts (per §2.6) have nowhere to
   plug in until skills are data-driven; don't fake artefact grants.
10. **Scope/canon**: quest order/content (Dot's Bell → Form 27B → The Queue)
    and helper roster are lore/Neil decisions (WORLD_ARCH §2.6, CLASS_DESIGN
    open decisions incl. optional Postie). Plumbing + one proof quest first;
    don't hard-code unapproved story beats into engine code.

## 6. Definition of done for v19 quest plumbing

- [ ] Data-driven quest table; `il`/slices replaced by id/tag step checks.
- [ ] NPC + dialogue queue + pause stack + interact prompt working touch+keys.
- [ ] `cb19-save-v1` versioned/validated/migrated; reload mid-quest exact.
- [ ] `CB19` hooks (§3) drive full chain headless, 0 errors, all 3 sizes.
- [ ] Silence + class regression (§4.1–4.2) green for all four classes.
- [ ] Liberation per-area, artefacts only via step completion, new = new.
