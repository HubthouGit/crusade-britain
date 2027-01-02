# Crusade Britain — Systems Audit of v67 HUDTidy (combat, upgrades, progression, silence, performance)

**From:** CB Developer Systems → CB Developer / Neil
**Date:** 2026-12-30 (Europe/London)
**Build audited:** `/workspace/cb-repo/game/Crusade_Britain_v67_HUDTidy.html` (SHA-256 `84b3f09d…d119`, 29,828 lines, 85 inline scripts)
**Compared with:** v66 EnemyVoice (`45de714e…d600`) and v65 BeaconWireQA (`430ca8bc…c268`)
**Rules applied:** £0, canon locked, silence invariant, no build file modified. This is an audit only: **no new game build was created, and no version numbers are proposed** (CB Developer integrates).

> **Silence invariant used for judging every proposal (producer definition):** during silence the player takes **0 HP loss**; **main weapon, skill 1, movement and potion always work**; **only skills 2–3 lock, for 2.0 s**; and **no progression or encounter may require skills 2–3**. RULES.md adds: no movement slow, 0.9 s ground telegraph ring (radius 2.0) you can walk out of, no stacking/refresh, 3 s grace afterwards, potion cleanses, caster rooted while casting, 8 s caster cooldown, zero silence casters indoors.

---

## 0. Method and evidence

- Static reading of the v67 file. The core engine (v18 lineage) is **minified onto one line, HTML line 4512**, so core citations give the function name plus "core, L4512". I pretty-printed a copy to `/workspace/cb-systems/work/core_pretty.js` for reading. Everything after L4515 is readable overlay code, cited by HTML line.
- Diffs: v65→v66 only appends the CB66 EnemyVoice overlay (L29761–29826). v66→v67 changes 6 places, all cosmetic or HUD: title (L4), a minimap media query (L5946), menu heading (L7175), Hastings chip text (L29196), CB66 caption position/z-index (L29777), runtime title (L29825). **Combat, progression and silence code are identical in v65, v66 and v67.**
- Syntax: `node --check` on all 85 inline scripts of v67: **85 pass, 0 fail**.
- Headless boot (Chrome + SwiftShader, Playwright, file://, network blocked): 0 page errors, 0 console errors. Boot state: Scrapper, HP 130/130, level 1, 12 enemies alive, 49 draw calls / 124.9k tris on the menu.
- Runtime silence probe (headless, using `CB18.forceTelegraph('silence')`):
  - Telegraph starts at t = 0.9. When it lands on a standing hero, `silenceT` = 2.0 and HP stays 130 (0 HP loss).
  - `silenceT` counts 2.0 → 0, then `silenceGraceT` = 3.0 counts down to 0.
  - While silenced, skill 2 and skill 3 do nothing (their cooldowns stay 0). The main attack starts its cooldown (0.30) and skill 1 starts its cooldown (2.2), so both still fire.
  - A potion drunk at full HP while silenced clears it and sets grace to 3. It uses 1 potion.
  - Moving the hero 5.5 m out of the ring gives "SILENCE DODGED", and silence is not applied.
  - The official stays rooted at (63, 30) for the whole telegraph, then walks again.
- `CB26Stronghold.test()` passes 9/9. All 44 overlay `assertSilence()` hooks that exist return true. **Caveat:** these hooks check frozen constants, not live core behaviour, so they would not catch a core regression.
- Headless frame rate was about 1 fps (median frame 733 ms) because the box was heavily loaded (load average 30–50, other agents running). **Headless timing is not phone performance.** Neil's reference phone remains the gate.
- Not verified: real phone feel, co-op (not built), audio cue audibility, and the Stronghold DOM flow by hand.

---

## 1. Combat

### 1.1 Where combat lives

| Layer | Location | Role |
|---|---|---|
| Core street combat (real-time 3D) | core, L4512 | Hero, 4 classes, 3 enemy kinds, damage, XP, silence, main loop |
| v20 sandbox | L4703–4876 | Destructibles, scrap, barricades, house repair, workbench upgrade |
| v24 helper AI | L6347–7010 | Dot fights with an oar, heckler telegraph replaces the core heckle, enemy separation |
| v24 AI stack | L7223–7375 | AI Director: attack tokens pace enemy melee, 10 Hz |
| v26 Bandstand Vaults Stronghold | L9283–9921 | DOM turn-like instance: trash → puzzles → Queue Warden → Vault Registrar |
| v27 Kent / Canterbury Filing Office | L9958–9988 and the Kent script before it | DOM Stronghold; Deputy Registrar boss with no silence |
| Later Stronghold/county packs (v31–v55) | L20611 onward | DOM/data proofs, mostly not playable combat |

### 1.2 Player: classes and stats (core `hl`, L4512; `dh()` applies them)

| Class (id) | HP | MP | DMG | Speed | Crit | Main weapon | Skill 1 (never locked) | Skill 2 (lockable) | Skill 3 (lockable) |
|---|---|---|---|---|---|---|---|---|---|
| Breakwater (`crusader`) | 180 | 50 | 18 | 1.00 | 8% | Shield | Shoulder Check | NOT TONIGHT | Seawall Sweep |
| Boffin (`mage`) | 110 | 120 | 12 | 0.95 | 8% | Rivet gun | Tesla Kettle | Thermite Jam Jars | Peer Review |
| Scrapper (`scout`, default) | 130 | 70 | 15 | 1.25 | 18% | Cricket bat | Slip In | Read Him | Three-Piece |
| Street Medic (`warden`) | 150 | 90 | 13 | 1.00 | 8% | Defib | Patch Up | Beacon Barrier | Defib Overcharge |

Hero state `M` (core, L4512): `hp, maxHp, mp, maxMp, dmg, speed, crit, potions:3, gold, kills, xp, level:1, atkCd, skCd[3], silenceT, silenceGraceT, invuln, barrier, markT`.
Move speed is `3.96 × speed` m/s (core `Gd()`). MP regenerates at 4/s (`Gd()`).

### 1.3 Player attacks (core, L4512)

| Action | Function | Effect | Cost / cooldown |
|---|---|---|---|
| Main attack | `gh()` | Melee: auto-faces the nearest enemy within 6 m, hits if under 2.4 m, damage `M.dmg`. Boffin: nearest within 8 m, needs line of sight (`mh()`), **fixed 16 damage** | Melee 0.38/speed s (Scrapper 0.30 s); Boffin 0.5 s. No MP |
| Skill 1 | `xh()` | Breakwater: AoE r3.5, 28 damage, pushes enemy `atk` timer to ≥1.2 s. Boffin: AoE r5.5, 32. Scrapper: dash 3.5 m toward target, 22 if within 2.8 m. Medic: heal 45 | 18 MP (Boffin 25). CD 3.5 s (Scrapper 2.2 s) |
| Skill 2 | `_h()` | **Blocked while `silenceT>0`**. Breakwater: r7, 14 damage, pulls enemies 15%. Boffin: r7, 20. Scrapper: crit set to 55% for 4 s. Medic: barrier 60 | 22 MP (Boffin 30). CD 4.2 s |
| Skill 3 | `vh()` | **Blocked while `silenceT>0`**. Breakwater: r3.2, 24. Boffin: single target, 48, range 8, LOS. Scrapper: 3 hits of 10, range 2.6. Medic: 36, range 7, LOS, **cancels the target's telegraph** ("INTERRUPTED") | 20 MP (Boffin 15). CD 3.8 s (Scrapper 2.8 s) |
| Potion | `yh()` | +65 HP. Also usable at full HP if silenced; clears silence and sets grace 3 | 1 potion |

Damage roll `n_()`: `floor((base + rand(0..7)) × (crit ? 1.6 : 1))`.
Damage to enemies `as()`: subtracts HP, sets hit flash 0.18 s, shows a floating number ("CRIT n"), particles and a sound. On kill it adds XP (shambler 12, heckler 16, official 40), gold `10 + rand(0..49)`, a 12% chance of +1 potion, then calls level-up `i_()` and progression `s_()`.
Damage to hero `sf()`: ignored while `invuln>0`. Barrier absorbs first. Otherwise HP drops, the camera shakes, and a red number shows. At HP ≤ 0 the hero respawns at the checkpoint `nh` with full HP, silence and grace cleared, 2.5 s invulnerability, and "No gold lost".
Inputs: Space/attack button, keys 1/2/3, Q = potion (core keydown). Touch buttons are bound in `jr()`.

### 1.4 Enemies (core `on()`, `a_()`, L4512)

Zone 1 spawns 12 enemies: 10 shamblers, 1 heckler, 1 official. Six start inactive and wake by position triggers or proximity.

| Kind | HP | Behaviour | Attack |
|---|---|---|---|
| Shambler | 36 (summoned: 22) | Walks at the hero when active, within aggro, and within leash+6 of home; otherwise walks home | Contact: 8 damage every 1.05 s within 1.15 m. Sometimes starts a "summon" telegraph (0.6 s) and adds 1 shambler if fewer than 14 are alive |
| Heckler | 28 | Keeps 4.7–6.3 m away (kites) | Core fires a projectile for 6 damage. The **v24 overlay suppresses this** by holding `shootCd ≥ 0.55` (L6861–6900) and runs a telegraphed heckle instead: 0.65 s wind-up + 0.32 s travel, 2.4 s cooldown, hit radius 1.45, **5 damage**, interrupted if the heckler takes damage |
| Official | 84 | Melee chaser; the only street silence caster | Contact 8. Silence cast when 2.2–13 m away and `special ≤ 0`; 8 s cooldown after resolving |

- Aggro: default 9–12 m (some authored at 12/13), heckler 20, official 16. Leash: 15 (summons 16). Wake-up also happens within `aggro × 0.7`.
- The dead-level scaling term is broken: `let s=0, r=i.hp||(…36+9*s)` in `on()`. `s` is always 0, so enemy HP never scales with anything.
- Enemy separation (v24 `updateSeparation`, L6815) pushes overlapping enemies apart and skips telegraphing casters.
- AI Director (v24 `decide()`, L7290): sets 1–3 attack tokens by pacing state (calm/build/peak/relief), with a mercy rule of 1 token below 30% HP. Non-token enemies get `atk = max(atk, 0.35)`, which only delays melee. It reads `silenceT` to raise intensity but never writes silence.
- Dot (v24 `dotSwing`, L6623): deals `CFG.dotSwingDmg` but **cannot kill**. `CB18.damageEnemy` is not defined (checked at runtime), so the fallback leaves enemies at ≥1 HP.
- Barricades (v20 `collide`, L4801): block hero and enemies. Enemies break them with a 2% chance per 220 ms tick.

### 1.5 Hit feedback
Floating damage numbers (pool of 16 DOM divs, `Kt()`), enemy HP bars (pool of 14, `Yr[]`), hit flash via emissive, particle bursts (`os()`, 360-particle pool), ground rings (pool of 8, `gi()`), camera shake `fi`, WebAudio blips (`pe()`), and the buff line `#buffs` showing "SILENCED x.xs · skills 2–3 locked" or the grace countdown (`an()`). Skill buttons get the `locked` class and a 🔇 badge.

### 1.6 Bosses and Stronghold flow
- **Street "boss":** the Zone 1 official (84 HP) is the only elite. `s_()` handles liberation: Norman Road + Mercatoria clear → `Hs("norman")`; Warrior Square shamblers → `Hs("square")`; official dead → junction/parade freed, "ZONE 1 RESTORED".
- **Bandstand Vaults (v26, DOM):** stages threshold → trash → signal-relay → form-27b → mini-boss → boss → evidence → exit (L9306).
  - Trash: Shambler 42, Heckler 34, Shambler 42.
  - Queue Warden: 150 HP, 9 damage every 2.4 s, silence every 9 s.
  - Vault Registrar: 230 HP, 11 damage every 2.2 s, silence every 7 s, plus a Filing Shambler (38 HP).
  - Actions (`ACTIONS`, L9516): main 16 (no CD), skill 1 24 (4 s), skill 2 34 (8 s), skill 3 48 (14 s). **These are generic and ignore class, level and weapon.**
  - Hero HP is fixed at 120 with 3 potions (+45). Dot heals +14 every 9 s when HP is below 55%.
  - Difficulty: Story 0.8/0.7, Rota 1.0, Fogbound 1.35/1.25. Party HP ×(1 + 0.6 per extra player).
  - Wipe returns to the checkpoint with no penalty. Completion stores the evidence card and liberates `square`.
  - Silence here is a **tap-Dodge** within 0.9 s (`dodge()`, L9447), not walking out of a ring.
- **Canterbury Filing Office (v27):** Deputy Registrar, 90 HP, strike 15, **no silence**. Stamp Slam and Paper Drift are telegraphed for 1.2 s and deal 12 damage if not dodged (L10113, L10346–10374).
- Later Strongholds (Hastings Town Hall, West Hill/Castle Binder arena) are data or panel proofs. The Binder arena is designed in `/workspace/cb-level/WEST_HILL_CASTLE_SILENCE_ARENA.md` but not built as playable combat.

---

## 2. Upgrades and progression

| System | Status | Where |
|---|---|---|
| XP / levels | **Built, session-only.** Level-up at `level × 60` XP: +12 max HP, +2 `dmg`, heal 60. No level cap in code | core `i_()`, L4512 |
| Quest rewards | Built: Dot's Bell 40g/30xp/1 potion; Form 27B 60g/45xp/1; The Queue 80g/60xp/2 | L4529–4561, `completeQuest()` L4610 |
| Gold | Earned from kills (10–59), bins (35, 45), smashed props (+2), quests. **Spent only** at the corner shop: potion 15, tea 5 (+20 HP), supplies 10 (stored heal +30) | `as()`, L470; v26 world `buy()` L8729, `ITEMS` L8265 |
| Scrap | Built: start 24. Barricade 6, refund 3. House repair 10/18/28. Potion 10 | v20 L4707–4845 |
| Workbench upgrade | **One upgrade exists:** "honed edge" +3 damage for 12 scrap, once (`S.upgrades.edge`) | v20 `useStation()` L4835–4846 |
| Artefacts | Evidence only, as canon requires (Bandstand Lantern, Stamped Form 27B, boat bell, filing ledger) | quest and Stronghold saves |
| Resistance trust | Built per area, 0–100, five stages; gates shop trade | v26 world L8276–8460 |
| Bag | Display only: gold, potions, scrap, barricades, repair, artefacts. **No inventory or equipment** | L5977, L6155 |
| Level cap 40, branch pick every 5 levels, charm slot | **Approved by Neil** (L3_SAVES_PROGRESSION.md L102) but **data only** in CB50 | L22919–22928 |
| Equipment slots weapon/armour/charm, free respec, XP curve `round(100·level^1.35)` | Proposal, not built | same |
| Pub "Rested +5 all stats" | Timer and buff values exist (`damageMul 1.025`, `tempHp 5`…), but **nothing reads them**, so no stat changes | L27283, L25595, L26098 |
| Balance table (enemy bands, difficulty) | Validator/data only, not applied to core enemies | L26120–26168 |
| Class passives in CLASS_DESIGN.md (Sea Wall, Improvised…) | Not implemented | — |
| Hero persistence | **Level, XP, gold, potions, class and the honed edge are not saved.** Only quests, liberation, scrap, repairs, Stronghold and trust persist | save keys listed in L3 doc |

**Pacing curve (Zone 1, estimated from the numbers):**
- 12 authored enemies give about 10×12 + 16 + 40 = 176 XP, plus 12 per summoned shambler. The three quests add 135 XP.
- Thresholds are 60, 120, 180, 240… so a full Zone 1 clear reaches roughly level 3–4.
- Gold income is roughly 400–600 per clear, against shop prices of 5–15. Gold piles up with little to buy.
- Level damage only helps melee basic attacks (see bug B3), so levelling feels weak for the Boffin and for skills.

---

## 3. Silence: how it works in code

**Core street implementation (all in L4512):**
1. **Cast start**, `ah(n, "silence")`, called from `a_()` when an active, non-summoned official has `special ≤ 0` and is 2.2–13 m from the hero. It stores `telegraph = {kind:"silence", t:0.9, tx:M.x, tz:M.z}`, shows "SILENCE — MOVE!", draws a ring of radius 2 at the hero's position when the cast began, and plays a tone.
2. **During the telegraph**, `a_()` roots the caster (movement only runs when `!n.telegraph`), faces the hero, counts `telegraph.t` down, and redraws the ring every frame (`gi(..., 0.09)`).
3. **Resolve**, `r_(n)`: sets `special = 8` (caster cooldown). Distance from the hero to the stored ring centre ≤ 2, and `invuln ≤ 0`, `silenceT ≤ 0`, `silenceGraceT ≤ 0` → `silenceT = 2`. Otherwise "SILENCE DODGED" or "SILENCE RESISTED". **No HP change.**
4. **Timers**, `Gd()`: `silenceT` counts down; at 0 it sets `silenceGraceT = 3` and shows "SILENCE ENDED". Grace then counts down.
5. **Locks**, `_h()` (skill 2) and `vh()` (skill 3) return early with "SILENCED — skill locked". `gh()` (attack), `xh()` (skill 1) and movement have no silence check. `yh()` (potion) works and cleanses.
6. **HUD**, `an()`: buff text, `locked` class on skills 2–3 only, cooldown text shows the silence time.
7. **Death** clears `silenceT` and grace.

**Systems that touch silence (read or mirror unless noted):**

| System | Line | Interaction |
|---|---|---|
| v21 audio | L5764–5766 | Plays `silenceHit` / `silenceExpired` on state edges (read only) |
| v20 audio module | L5073 | `silenceTelegraph` shimmer cue |
| v23 phone pause | L6190–6194 | **Writes** `silenceT`: snapshots it on open and restores it every frame while open, so silence is frozen during pause. It does not snapshot `silenceGraceT` or telegraph timers |
| v24 HUD icons | L7148–7151 | Mirrors lock/cooldown on skill buttons |
| v24 helper AI / heckler | L6361, L6861–6900 | Never writes silence; heckle never silences |
| v24 AI Director | L7297 | Reads `silenceT` for intensity only |
| v26 physics | L7845, L7691 | Traction floor; reads only |
| v26 Stronghold | L9300–9456 | Separate silence state machine (`castSilence`, `applySilence`, `dodge`, `canUse`) with its own hero |
| v27 Kent | L10024–10040 | Constants plus `assertSilence()` |
| v31+ packs | many | `assertSilence()` constant checks chained down to CB31 |
| CB66 enemy voice | L29781–29783 | `bark()` returns `suppressed-telegraph` when `opts.telegraph` is set. **Not called by gameplay**: no caller exists in the file, so it is an API only |
| v67 caption move | L29777 | CB66 caption moved to the bottom, z-index 8. Harmless today because nothing triggers it |

**Verdict:** the core street silence matches the invariant in code and in the runtime probe: 0 HP loss, 2.0 s lock on skills 2–3 only, 0.9 s telegraph, dodge by walking out, potion cleanse, 3 s grace, caster rooted, 8 s cooldown. Movement speed is never modified by silence.

---

## 4. Performance

- **Main loop** `hf()` (core, L4512): one `requestAnimationFrame`. Variable dt clamped to 0.05 s, so below 20 fps the simulation runs in slow motion instead of spiralling. **It is not a fixed timestep**, although RULES.md asks for one. `Gd(dt)` updates the hero, cooldowns, silence, pickups, every enemy (`a_`), projectiles, hero animation, rain, 360 particles, rings, blob shadows, liberation lerp, camera and DOM overlays. Then it renders.
- **Other loops:** 39 `requestAnimationFrame` calls, 22 `setInterval` calls and 11 MutationObservers across overlays. Examples: v19 render every 180 ms (L4693), v20 sandbox every 220 ms (L4867), Stronghold door watch via setTimeout every 700 ms (L9830), CB62 watch every 150 ms (L29666), phone poll every 350 ms (L25474). Each overlay runs its own rAF, and each costs a callback per frame even when idle.
- **Per-frame allocations in the core hot path:**
  - `M.skCd = M.skCd.map(...)` makes a new array every frame (`Gd`).
  - `n.mesh.mat.emissive = new Rt(...)` for every enemy every frame (`a_`).
  - `new ee` (Matrix4) every frame for blob shadows.
  - `new Rt(...)` per trim mesh in the liberation colour lerp.
  - Every 300 ms, `Array.from(Xd.subarray()).sort()` for the p95 display.
  - `pe()` creates an oscillator and gain node per sound.
- **Entity counts:** 12 authored enemies. Summons are capped at 14 alive, but **dead enemies are never removed from `Ce`**, so the array grows over a long session. The blob-shadow loop stops at 20 instances. Enemy logic is cheap at this size. Separation is O(n²) but n is small.
- **Measured (headless, contended box):** in play, 56 draw calls / 134k tris, within the Medium budget of 60 / 150k. The governor dropped to "Low FX". About 1 fps here says nothing about the phone.
- **Likely hotspots on the reference phone:** DOM writes every frame (floaters, enemy bars, `style.left/top`), many overlay rAF/interval callbacks, and shader/material churn from per-frame allocations causing GC spikes.

---

## 5. Bugs and risks

| # | Severity | Finding | Evidence |
|---|---|---|---|
| B1 | Medium | **Heckle damage can never kill.** `CB18.damageHero` is not defined (runtime check), so the v24 fallback does `h.hp = Math.max(1, h.hp - dmg)`. A hero on 1 HP cannot die to heckles, and the fallback skips `sf()` feedback paths (no shake, no death check) | L6855–6857; runtime `hooks.damageHero = "undefined"` |
| B2 | Medium | **Dot can never kill.** `CB18.damageEnemy` is missing, so enemies are left at ≥1 HP | L6623–6630 |
| B3 | Medium | **Level-ups and honed edge barely matter for some attacks.** `M.dmg` is only used by melee basic attacks. The Boffin basic attack is fixed at 16, and every skill uses fixed numbers | `gh()`, `xh()`, `_h()`, `vh()` |
| B4 | Medium | **Quest XP does not trigger level-ups.** `completeQuest()` adds `h.xp` but never calls `i_()`, so the level only updates on the next kill | L4610–4613 |
| B5 | Medium | **Honed edge is lost on reload.** `S.upgrades.edge` is saved, but nothing reapplies `+3 dmg` at boot, and hero `dmg` is not saved | v20 L4843, boot L4862 |
| B6 | Medium | **Combat progression is not saved:** level, XP, gold, potions and class reset on reload | no save writes for these fields |
| B7 | Low–Medium | **Keyboard conflict:** Q drinks a potion (core) and also opens the quest log phone (v23 L6212). B toggles the Build panel (v20 L4851) and opens the Bag phone (v23 L6211) | as cited |
| B8 | Low | Phone pause does not snapshot `silenceGraceT` or enemy telegraph timers, so telegraphs keep counting down while paused. The hero is frozen and cannot walk out, so a telegraph could resolve while the phone is open. The restored `silenceT` may then mask the result. Needs a focused test | L6190–6194 |
| B9 | Low | Dead enemies and summons stay in `Ce` forever, so memory and iteration grow in long sessions | `a_()` dead branch |
| B10 | Low | Enemy HP scaling term is dead code (`s=0`) | `on()` |
| B11 | Low | Ring pool of 8 and floater pool of 16 reuse the oldest item when full (`dl[0]`, `pl[0]`). A busy fight could recycle the silence ring early. Unverified visually | `gi()`, `Kt()` |
| B12 | Design | Stronghold combat ignores class, level and upgrades (fixed 120 HP, generic actions), so street progression does not carry in | L9396, L9516 |
| B13 | Design | Gold has almost no sinks; the approved level cap 40 / branches / charm exist only as data | §2 |
| B14 | Process | `assertSilence()` hooks check constants only, not live core values | §0 |

No serious crash or boot failure was found. v67 introduces no systems change relative to v66.

---

## 6. Proposals (prioritised)

All proposals are **silence-safe** under the definition above and **canon-safe** (no story, lore or name changes). Each would be delivered as an overlay or patch for CB Developer to integrate. No version numbers are proposed.

| Priority | Proposal | What it does | Size | Where in code | Silence safety |
|---|---|---|---|---|---|
| 1 | **Fix progression plumbing** | Make quest XP call level-up (loop while over threshold). Reapply honed edge at boot. Save and restore level, XP, gold, potions, class in a new validated key. Fix Q/B key conflicts by not opening the phone when the key is a combat binding | S | `completeQuest()` L4610 via a wrapper that watches XP; v20 boot L4862; v23 key handler L6211–6212 | No silence code touched |
| 2 | **Damage hooks for helpers and heckles** | Provide `CB18.damageHero`/`damageEnemy` equivalents in an overlay that routes through the core rules: barrier, invulnerability, death/respawn, XP/gold on kill. Heckles can then kill at 0 HP legitimately and Dot can finish enemies | S | v24 L6855, L6623; wrap through hero state | Heckles are damage, not silence. Silence still deals 0 HP |
| 3 | **Make levels and upgrades count for every class** | Scale skill and Boffin basic damage with `M.dmg` relative to class base (for example ×(1 + (dmg − base)/base × k)), so +2 per level and +3 honed edge apply everywhere | S | Wrap `as()` damage input or post-scale in overlay reading `M.cls`/`M.dmg` | Pure damage numbers; silence unchanged |
| 4 | **Stronghold inherits the street hero** | Bandstand Vaults uses the chosen class's HP and main/skill damage instead of fixed 120 HP and generic actions. Keep skill 2–3 as optional damage | M | `newRun()` L9396, `ACTIONS` L9516, `act()` L9522 | Stronghold silence machine untouched; main and skill 1 remain enough to clear |
| 5 | **Gold and scrap sinks: workbench upgrade lines** | Add 2–3 scrap/gold upgrades that only affect main weapon, skill 1, max HP or potion capacity (for example weapon tier, skill 1 cooldown −10%, +1 potion slot). Persist them | M | v20 `useStation()` L4835; shop `buy()` L8729 | Upgrades never touch skills 2–3, silence timers or movement below the traction floor |
| 6 | **Approved branch picks (cap 40, every 5 levels, charm)** | Implement the approved skeleton: branch choice at levels 5, 10 … Each branch modifies attack, skill 1 or passives. Branches on skills 2–3 may add power but must never be needed. Charm slot with utility effects | L | New overlay reading `M.level`; CB50 data L22919 as spec; rota station/workbench UI | Rule: every branch is usable while silenced, and no branch or charm requires skills 2–3 |
| 7 | **Combat depth: telegraphed enemy variety without new casters** | Give shamblers a telegraphed heavy swing (slam kind already exists in `ah()`/`r_()` but is never triggered with damage) and let the main weapon interrupt shambler summons, as it already interrupts heckles. Adds dodge/interrupt decisions using attack + movement only | M | core `a_()`/`r_()` via overlay watching `telegraph`; v24 interrupt pattern L6883 | Slam is telegraphed damage, not silence. No new silence casters, none indoors |
| 8 | **Performance hygiene** | Replace `skCd.map` with an indexed loop, reuse `Rt`/`Matrix4` objects, compact dead enemies out of `Ce` after the death animation, and reserve one ring slot for silence telegraphs | S–M | core `Gd()`, `a_()`, `gi()` | Keeps the silence ring from being recycled (helps cue visibility) |

**Top 3:** (1) fix progression plumbing: quest XP level-up, honed edge on reload, save combat progression, key conflicts; (2) add damage hooks so heckles and Dot use real damage and death rules; (3) make level and honed-edge damage apply to Boffin basics and all skills.

---

## 7. Honest limits
- Core line citations point to L4512 because the core is minified. Function names are the reliable locator.
- The runtime probe ran headless under heavy box load. Timings are stretched in wall-clock terms but the simulation uses clamped dt, and the silence values observed (0.9 / 2.0 / 3.0) are in simulation seconds.
- B8 (pause during telegraph) is a code-reading risk, not reproduced.
- No files in `/workspace/cb-repo` were modified. v67 SHA-256 re-checked after the audit: `84b3f09d…d119`.
