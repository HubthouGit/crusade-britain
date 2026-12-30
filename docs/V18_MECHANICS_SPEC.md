# Crusade Britain v18 (Three.js) — Mechanics Spec

For the graphics implementer building
`~/workspace/restore-britain/slice/Crusade_Britain_v18_ThreeJS.html`
(that file did not exist when this spec was written; this spec does not
create or edit it).

- **Boss:** Neil, final word. **Budget:** £0. **Storyline:** untouched —
  no dialogue, names, quest order or canon changes in this port.
  **Publishing:** none. Nothing here authorises upload/share.
- **Source of truth:** `slice/Crusade_Britain_v17_Mechanics.html`
  (line refs below are to that file) + `TEAM_BRIEF.md` fix list.
- **Tags:** `[PORT]` = copy v17 exactly. `[FIX]` = v17 bug, do not
  reproduce. `[NEIL]` = needs Neil's ruling, do not decide silently.
- **Units:** all distances/speeds are v17 world tiles / tiles-per-second.
  If Three.js uses metres, pick one scale factor and multiply *every*
  range, radius and speed by it. Ratios are the spec, not the unit name.

---

## 1. Silence — Neil's rule (the headline mechanic) `[PORT]`

Source: v17 lines 544–549 (telegraph map), 1824–1876 (cast/resolve),
1070–1154 (skills/potion), 1725–1726 (timers), 1674–1690 (HUD).

### 1.1 What silence is and is not

| Rule | Exact behaviour |
|---|---|
| HP damage | **0 HP. Ever.** No direct damage, no DoT, no MP drain, no barrier loss. |
| Main weapon (⚔ attack) | **Always works** while silenced (only its own 0.38 s cooldown / pause blocks it). |
| Skill 1 (main spell) | **Always works** while silenced — no silence check in `skill1()` at all. Normal MP cost/cooldown still apply. |
| Skills 2 and 3 | **Locked** for the duration. Attempting one shows floater `SILENCED — skill locked`, consumes **no MP, no cooldown**. |
| Movement / joystick / keys | Unaffected. No slow, no root. |
| Potion | Unaffected — and cleanses (see 1.4). |
| Interact / loot pickup | Unaffected. |
| Duration | **2.0 s** exactly, HUD counts down to 0.1 s. |
| Stacking/refresh | **None.** A second silence landing while `silenceT > 0` or during grace is `SILENCE RESISTED`; the running timer is unchanged (never extended, never reset to 2.0). |
| Grace | **3.0 s** immunity (`silenceGraceT`) after silence ends naturally **or** is cleansed by potion. Grace only ticks while not silenced. |
| Cleared by | Zone change (`setDepth`) and death/respawn clear both `silenceT` and grace, with **no** grace granted. Pause freezes both timers. |

Check order in `skill2()`/`skill3()` (preserve): paused → own cooldown
(silent return, no floater) → silence (floater, no cost) → MP → target
checks. So a silenced skill still on cooldown gives no feedback; that is
v17 behaviour, keep it unless Neil says otherwise.

### 1.2 How silence is cast (telegraph, dodgeable)

- Only source: a non-summoned shambler/heckler rolling the taunt
  **"This is a safe space"** (`TELEGRAPH` map). Officials and bosses have
  different taunt lists and **cannot** cast silence in v17. Summoned adds
  can never initiate any telegraph (`!en.summoned` gate).
- Trigger roll (all telegraphs, §2): enemy `special <= 0`, not summoned,
  hero within **< 8.0** tiles, `Math.random() < dt * 0.5` per frame
  (~0.5 rolls/sec/enemy), then a uniformly random taunt from its list
  (8 zombie lines → 1/8 silence, 1/8 summon, 6/8 flavour only).
  Flavour taunts do **not** start the `special` cooldown, so re-rolls
  continue next frame — telegraphs arrive sooner than the raw odds
  suggest. `[PORT]` the probabilities, or flag any retune to Neil.
- On cast: floater `SILENCE — MOVE!`, purple ring radius **2.0** centred
  on the hero's position **at cast start** (target is locked, does not
  track), wind-up **0.9 s**, caster rooted (cannot move; can still melee
  if hero is in 1.15 range).
- On resolve: hero is silenced **iff all** of: distance from ring centre
  **≤ 2.0** (exactly 2.0 hits), `invuln <= 0`, not already silenced,
  grace expired. Otherwise floater `SILENCE DODGED` (outside ring) or
  `SILENCE RESISTED` (inside but immune). Caster's `special` cooldown
  becomes **8.0 s** regardless of hit/dodge/resist.
- **No line-of-sight check** on cast or resolve in v17 — silence lands
  through walls if the hero is inside the ring. `[PORT]` for now;
  `[NEIL]` if he wants walls to block it (would also affect slam, §2).
- Dodge feasibility: hero effective speed is ~3.96 tiles/s (§6), so in
  the 0.9 s wind-up the hero can move ~3.5 tiles — comfortably out of a
  2.0 ring if they react. If v18 movement is normalised to 2.8 tiles/s,
  the dodge window shrinks; preserve effective speed (§6) or retune
  with Neil's approval.

### 1.3 HUD feedback `[PORT]`

- Buff line: `🔇 SILENCED 1.7s · skills 2–3 locked` (live 0.1 s count).
- Skill 2/3 buttons get `.locked` style (greyed, purple ring, 🔇 badge);
  skill 1 and attack buttons never show locked. Cooldown number shown is
  `max(cooldown, silenceT)` on locked skills.
- In 3D the ring must read at phone size through fog/grade: purple,
  fixed radius (not expanding), visible for the full wind-up.

### 1.4 Potion cleanse `[PORT]`

- Potion usable iff `potions > 0` **and** (`hp < maxHp` **or** silenced).
  At full HP + silenced it **is** consumed (cleanse is a valid use);
  at full HP + not silenced it is **not** consumed.
- Effect: `potions--`, heal **+65 HP** (capped at maxHp), if silenced:
  `silenceT = 0`, grace **3.0 s**, floater `SILENCE CLEANSED`, plus the
  usual `+65` floater. No potion cooldown. Blocked while paused.
- Start: **3 potions**. Refills: 12% drop chance per kill, shop 40 gold,
  Fortune level-up +2, some interactable loot.

---

## 2. Other telegraphs: slam and summon `[PORT]`

Same trigger roll as §1.2. Target locked at cast start, caster rooted,
ring drawn at fixed radius for the whole wind-up, `special` cooldown set
on resolve whether it hits or not.

| | Silence | Slam | Summon ("Reported") |
|---|---|---|---|
| Taunt line | "This is a safe space" | "We mandate reality now" | "Reported" |
| Who can cast | shambler, heckler | boss only (5 boss lines → 1/5) | shambler, heckler |
| Wind-up | 0.9 s | 0.85 s (0.9 s for scripted, below) | 0.6 s |
| Ring radius | 2.0 (purple) | 3.4 (red) | 1.2 (yellow, at hero — cosmetic) |
| Resolve | §1.2 | hero dist **< 3.4** (exactly 3.4 is safe) and `invuln <= 0`: **12 + depth** damage (Mayor depth 3 = 15, Mandator depth 6 = 18), barrier absorbs first | spawn 1 shambler near caster (`freeNear` radius 2.5, collision-checked) if cap allows |
| `special` cooldown after | 8 s | 6 s | 10 s |
| Warning floater | `SILENCE — MOVE!` | `SLAM — MOVE!` | taunt line only |

- **Scripted slam:** Prime Mandator at 50% HP (phase 2) immediately
  telegraphs a slam at the hero (0.9 s wind-up) plus spawns adds (§5).
  No instant damage — dodgeable like the taunt slam.
- Slam has no LOS check and no knockback in v17. Invulnerable hero takes
  no damage and loses no barrier.
- **Summons cap: `enemies.length < 14`, checked at resolve time**, not
  cast time. At cap (or if no free spawn spot) nothing spawns, but the
  caster still pays the 10 s `special` cooldown. The cap counts every
  living enemy including bosses and phase adds; boss phase spawns check
  the same cap per add. Summoned shambler: **22 HP flat** (no depth
  scaling), aggro 12, leash 16, home = caster's position at spawn,
  `summoned = true` → cannot cast telegraphs (no chain summons/silence),
  normal melee. It must die before the zone counts as cleared.

---

## 3. Player combat: attack, skills, ranges, LOS `[PORT]`

Damage formula for every player hit: `floor((base + randInt(0..7)) ×
(crit ? 1.6 : 1))`, crit chance 0.08 (Scout 0.18). `[FIX]` v17's basic
attack rolls crit twice (once for the `CRIT` label, once inside
`doDmg`) and skills never label crits — v18: **one roll per hit**, label
matches multiplier. MP regen **+4/s**. Failed casts (out of range, no
LOS, full HP, barrier full, silenced) consume **no MP and no cooldown**.
Insufficient MP fails silently in v17 (no floater) — `[FIX]` add a
`NO MP` floater; flag to Neil if he prefers silent.

### 3.1 Basic attack (never silence-locked)

- Cooldown **0.38 / speed** s, swing anim 0.3 s, faces nearest enemy.
- Hits nearest living enemy iff within range: **Mage 3.2, others 2.4**
  (strict `<`). No LOS check. Base damage = class `dmg` (see §6).
- Swinging at air still starts the cooldown.

### 3.2 Skill table (cost MP / cooldown s / effect)

Skill 1 = main spell, **silence-immune**. Skills 2–3 = silence-locked.

| Class | Skill 1 | Skill 2 | Skill 3 |
|---|---|---|---|
| Crusader | Bash: 18 / 3.5 — AoE r **3.5** around hero, 28 dmg, sets each hit enemy's `atk = 1.2` (delays its melee; does not stop movement/telegraphs) | Taunt: 22 / 4.2 — AoE r **7**, 14 dmg, pulls each enemy 15% of the way toward hero (collision-checked) | Cleave: 20 / 3.8 — AoE r **3.2**, 24 dmg, no target needed |
| Beacon Mage | Nova: 25 / 3.5 — AoE r **5.5**, 32 dmg | Flare: 30 / 4.2 — AoE r **7**, 20 dmg | Bolt: 15 / 3.8 — nearest enemy ≤ **8**, **LOS required**, 48 dmg |
| Scout | Dash: 18 / 2.2 — requires enemy ≤ **6.5** (`OUT OF RANGE` otherwise, no cost); dash **3.5** toward it, axis-separated collision (cannot embed in walls `[FIX]` already in v17); if then within **2.8**, 22 dmg | Mark: 22 / 4.2 — crit chance **0.55 for 4 s**, then restores previous crit (re-marking while active does not overwrite the saved value) | Flurry: 20 / 2.8 — nearest ≤ **2.6**, 3 hits × 10 dmg, no LOS (melee range) |
| Warden | Mend: 18 / 3.5 — heal **+45**, blocked at full HP (`FULL HP`, no cost) | Barrier: 22 / 4.2 — barrier **set to 60** (not added), blocked if already ≥ 60; no duration — persists until absorbed; absorbs before HP on every damage source | Smite: 15 / 3.8 — nearest ≤ **7**, **LOS required**, 36 dmg |

### 3.3 Range / LOS rules (TEAM_BRIEF fix, already in v17 — keep)

- No unlimited-range skills: Bolt 8, Smite 7, Flurry 2.6, Dash-target
  6.5 are hard caps on the *nearest* enemy; beyond cap = `OUT OF RANGE`
  floater, no MP/cooldown spent. A boss can never be sniped from spawn.
- LOS = sampled every 0.25 tiles along the hero→target line against the
  solid-tile grid (buildings/walls); blocked = `NO LINE OF SIGHT`
  floater, no cost. In Three.js, raycast against the same collision
  volumes used for movement — one source of truth, not a second list.
- AoE skills (Bash/Nova/Taunt/Flare/Cleave) are centred on the hero,
  radius-checked per enemy, **no LOS** in v17 (they hit through walls
  within radius). `[PORT]`; `[NEIL]` only if he objects.
- Targeting is always nearest living enemy — no manual aim, no facing
  cone. Preserve for phone controls.

---

## 4. Enemy behaviour `[PORT]`

Types: shambler, official (same stats/behaviour as shambler, different
taunts/look), heckler (ranged), boss (Mayor depth 3, Prime Mandator
depth 6). Depth = zone index 0–7.

### 4.1 Spawn / stats

| | HP | Count | Aggro | Leash | Speed (tiles/s) |
|---|---|---|---|---|---|
| Shambler/official | 36 + 9·depth | per zone: 10, 14, 16, boss, 20, 20, boss, 0 | 9 + rand(0..3) | 15 | 1.35 + 0.04·depth |
| Heckler (22% of non-boss spawns) | 28 + 7·depth | — | 9 + rand(0..3) | 15 | 1.15 + 0.03·depth |
| Boss | 380 + 30·depth (Mayor 470, Mandator 560) | 1 | 22 + rand(0..3) | 28 | 1.15; **2.2 in phase 2** |
| Summoned (taunt) | 22 | cap §2 | 12 | 16 | as shambler |
| Mayor phase-2 adds ×2 | 28 + 4·depth (= 40) | cap §2 | 14 | 20 | as shambler |
| Mandator phase-2 adds ×3 officials | 36 + 3·depth (= 54) | cap §2 | 16 | 22 | as official |

Non-boss spawns cluster at (38..48, 38..48) in the 54×54 world with
bounded retries (≤30) to land on a free tile — bounded loops everywhere
(TEAM_BRIEF loot-freeze fix; zone loot spawn ≤60 tries then skip).
Hero spawns at safe-spawn candidates near (5,5); boss zones hero (15,27),
boss near centre (27,27) ± 3.

### 4.2 AI state rules

- **Chase:** only if hero within aggro **and** enemy within leash of its
  home point. Moves straight at hero, axis-separated collision radius
  0.35 (enemies cannot ghost through walls — TEAM_BRIEF fix, in v17).
  No pathfinding, no separation steering: enemies can stack and can get
  stuck on corners. `[PORT]` for v18 street; pathfinding is new scope,
  Neil's call.
- **Return home:** melee types walk home (0.85× speed) whenever > 0.6
  from home and not chasing. Hecklers only return if beyond leash.
- **Melee:** stops advancing at dist ≤ 1.2; attacks at dist **≤ 1.15**,
  cooldown **1.05 s**, damage **8 + depth** (boss **18**, phase-2 boss
  **26**), barrier absorbs first. While hero is invulnerable the attack
  does not fire and its cooldown is **not** consumed — it lands the
  frame invulnerability ends if hero is still in range.
- **Heckler:** keeps preferred range **5.5 ± 0.8** (retreats at full
  speed if closer, advances at 0.7× if farther, both only inside aggro).
  Shoots iff: shoot cooldown ready, not telegraphing, **2.2 < dist < 8**,
  dist ≤ aggro, hero not invulnerable, **LOS clear**. Cooldown **1.6 s**,
  damage **6 + depth**, instant hitscan (no projectile, no dodge after
  the shot), barrier absorbs. Rooted while telegraphing. Also melees
  for 8 + depth if hero closes to ≤ 1.15.
- **Telegraphing:** rooted, ring + floater per §1–2; melee still fires.
- **Taunts:** flavour lines as floaters (melee hits: 22% chance, 8% on
  Low FX); telegraph lines are never used as flavour.
- **Death:** kills counter +1, drops: always gold (55%) or gem (45%),
  amount 10–59 (gem pickup worth 2× amount); +12% potion, +8% scrap
  (grants a clue). Pickup radius **1.3**. Zone loot: 10 items,
  60% gold / 40% gem, amount 5–44.

### 4.3 Boss phases `[PORT]` (dialogue text itself: storyline, untouched)

- Phase dialogue at **75% / 50% / 25%** HP, each once, pauses combat
  (dialogue open = paused, §7). Crossing two thresholds at once queues
  both.
- At 50% both bosses enter phase 2: speed 2.2, melee 26, aggro/leash
  widened (Mayor 30/40, Mandator 34/45), adds spawn (§4.1, cap §2),
  Mandator also scripted slam (§2).

---

## 5. HP / potion / XP-lite numbers `[PORT]`

There is **no XP system** in v17 — no XP bar, no per-kill XP. "XP-lite"
is: level = depth + 1, and clearing a zone offers a level-up choice.
Do not invent an XP curve for v18 without Neil's ruling.

### 5.1 Classes (applied at character creation)

| Class | HP | MP | Dmg | Speed × | Crit | Skills |
|---|---|---|---|---|---|---|
| Crusader | 180 | 50 | 18 | 1.0 | 0.08 | bash / taunt / cleave |
| Beacon Mage | 110 | 120 | 12 | 0.95 | 0.08 | nova / flare / bolt |
| Scout | 130 | 70 | 15 | 1.25 | 0.18 | dash / mark / flurry |
| Warden | 150 | 90 | 13 | 1.0 | 0.08 | mend / barrier / smite |

Start: gold 0, potions 3. (v17 then applies any old save's gold/potions/
dmg/maxHp/maxMp/crit on top of a "new" character — TEAM_BRIEF flagged
this NG+ behaviour; `[NEIL]` keep or make new-game truly fresh. Do not
change silently either way.)

### 5.2 Progression

- Zone entry: heal **+50** (capped), silence/grace cleared,
  invulnerable **2.2 s**, `lvl = depth + 1`.
- Zone cleared (all enemies incl. summons dead, depth < 7): level-up
  panel, pick **1 of 3** random distinct options from: Vitality
  (+30 max HP, full heal), Power (+4 dmg), Spirit (+25 max MP, refill),
  Swiftness (+8% speed, cap 1.6), Fortune (+2 potions, +50 gold),
  Precision (+6% crit, cap 0.50). Then next zone. Offered **once** per
  zone clear (pending-flag guard).
- Shop (pauses combat): potion 40, +3 dmg 80, +25 max HP & heal 100,
  +20 max MP 90, +5% crit (cap 0.45) 120.
- Death: full heal, respawn at zone safe-spawn, invulnerable **2.5 s**,
  silence cleared, **no** gold/potion/XP loss, enemies keep current HP
  and positions (summons persist). 3rd death in a zone: gated
  interactables yield ("three falls is enough").

---

## 6. Movement, collision, timing `[PORT]` unless tagged

- World 54×54 tiles, border solid, buildings solid (tile grid in v17;
  Three.js collision volumes must match the visible buildings).
- Hero collision radius 0.35, axis-separated (slide along walls).
  Enemy radius 0.35, same. Safe-spawn checks radius 0.5.
- **Effective hero speed ≈ 3.96 × class-speed tiles/s.** v17 computes
  `2.8 × speed` then converts screen→world with a vector of magnitude
  √2, so the hero really moves ~3.96 tiles/s (Scout ~4.95, Mage ~3.76).
  Preserve the *effective* speed in v18 (telegraph dodge windows in
  §1–2 are tuned to it); do not copy the formula blindly into a
  normalised 3D controller and end up 30% slower.
- Input: virtual joystick (left) + skill buttons (right) + keyboard
  WASD/arrows, `1/2/3` skills, `Q` potion, attack button. Multi-touch:
  joystick held while tapping skills must work.
- Frame `dt` clamped to **0.05 s**; crit hit-pause 0.05 s (not on Low
  FX). All timers (silence, grace, cooldowns, telegraphs, MP regen)
  tick on game dt and freeze while paused. Particles/floaters/rings
  may tick during pause (visual only, v17 behaviour).
- Pause is a **stack**, not one boolean (TEAM_BRIEF fix, in v17):
  `paused = dialogue OR shop OR pause-menu OR level-up visible`.
  Closing one layer never unpauses combat under another. Dialogue
  queues instead of overwriting.

---

## 7. QA test checklist

Tolerances: timers ±0.1 s, HP/MP/gold exact, distances ±0.05 tiles.
v18 must expose a debug hook equivalent to v17's `window.CB17`
(lines 2752–2762): `state()`, `hero`, `enemies()`, `attack/skill1/
skill2/skill3/potion`, `silence(sec)`, `setDepth(i)` — plus, new for
testability, `forceTelegraph(kind)` and hero/enemy position setters so
tests don't depend on taunt RNG. Headless fps proves nothing about
Neil's phone GPU (PERF_CHECKLIST.md); phone verdict is separate below.

### 7.1 Headless (Chromium, 740×360 and 915×412 landscape + portrait gate)

- [ ] H1 Loads with **zero page errors**; portrait shows rotate gate;
  landscape HUD has no overlaps at 360 px height (Codex/joystick,
  gold/pause — TEAM_BRIEF P2s).
- [ ] H2 Silence hit: force silence telegraph, stand in ring →
  `silenceT = 2.0`, **HP unchanged**, skills 2–3 locked + HUD countdown,
  skill 1 and attack still deal damage, movement full speed.
- [ ] H3 Silence dodge: exit ring before resolve → no silence,
  `SILENCE DODGED`; at exactly 2.0 tiles → silenced; at 2.05 → dodged.
- [ ] H4 No stacking: second silence during silence and during 3 s grace
  → `SILENCE RESISTED`, timer not extended; after grace, silence lands.
- [ ] H5 Potion cleanse at full HP while silenced → potion consumed,
  silence cleared, grace 3 s; potion at full HP not silenced → not
  consumed; potion at low HP heals exactly +65 capped.
- [ ] H6 Locked-skill attempts consume no MP/cooldown; skill 1 while
  silenced consumes normal MP/cooldown.
- [ ] H7 Slam: inside 3.4 at resolve → exactly 12+depth dmg (barrier
  absorbs first); at 3.4 exactly → 0; dodged → 0; invulnerable → 0 and
  barrier untouched. Scripted Mandator 50% slam telegraphs, no instant dmg.
- [ ] H8 Summon cap: fill to 14 enemies, force summon → no spawn,
  caster `special = 10`; at 13 → one 22 HP summoned shambler that never
  telegraphs; zone does not clear until summons die.
- [ ] H9 Ranges/LOS: Bolt at 8.0 hits, 8.05 `OUT OF RANGE` no MP spent;
  Smite 7 / Flurry 2.6 / Dash 6.5 same pattern; Bolt/Smite through a
  building → `NO LINE OF SIGHT`, no MP/cooldown spent; boss not
  hittable by any skill from hero spawn.
- [ ] H10 Dash into/through a wall → hero never inside solid geometry,
  never stuck; enemies chase around/against walls without ghosting;
  heckler cannot shoot through a wall.
- [ ] H11 Heckler: holds ~5.5 range, shoots only 2.2 < dist < 8 with
  LOS, 1.6 s cadence, 6+depth dmg; melee enemy leashes home when hero
  retreats beyond aggro; no enemy damages hero during spawn invuln.
- [ ] H12 Boss phases fire once each at 75/50/25%; phase-2 speed/dmg/
  adds correct; adds respect 14 cap.
- [ ] H13 Death → full heal at safe spawn, 2.5 s invuln, silence
  cleared, enemy HP preserved; 3rd death yields gates.
- [ ] H14 Zone clear → level-up offered exactly once, choice applies,
  next zone `lvl = depth+1`, +50 heal, 2.2 s invuln; final zone no
  level-up offer. 100 zone entries: no freeze (bounded loot/enemy spawn).
- [ ] H15 Pause stack: open shop over dialogue / close pause over
  codex → combat, silence timer and telegraphs stay frozen until all
  layers closed; dialogue queues, never overwritten.
- [ ] H16 Crit label matches multiplier on attack and skills (single
  roll); MP regen 4/s; cooldowns match §3 table for all 4 classes.
- [ ] H17 Save/export/import round-trips; malformed import rejected
  without crashing draw (validate types **and** ranges `[FIX]`).

### 7.2 Neil's phone (the real test bench — pass = Neil's verdict)

- [ ] P1 Landscape play: joystick + attack/skills/potion multi-touch
  works; no HUD element blocks joystick or skill buttons; fullscreen
  and orientation behave; hero size correct at phone DPR (not half-size).
- [ ] P2 Silence readability: purple ring + `SILENCE — MOVE!` readable
  in fog/grade at arm's length; walking out feels fair; being silenced
  reads clearly (HUD + locked buttons) and attack/skill 1 obviously
  still work — Neil confirms it never feels like a full lockout.
- [ ] P3 Slam ring (red, 3.4) and summon moment read clearly; boss
  phase-2 speed feels threatening but dodgeable.
- [ ] P4 Performance: stable **≥30 fps** (frame time ≤33.3 ms) in
  combat with several enemies + telegraph rings, 60 stretch; note FPS
  counter + any heat after 10 min (PERF_CHECKLIST protocol).
- [ ] P5 Full zone clear on phone: loot, potion cleanse under silence,
  level-up choice, next zone — no freeze, no soft-lock, no stuck hero.
- [ ] P6 Neil's overall verdict recorded before any publishing talk;
  graphics A/B vs v17 in the same spot, gap reported honestly.

---

## 8. Open rulings for Neil (not decided here)

1. Silence/slam through walls: keep v17 (no LOS) or block with LOS?
2. New game applying old save stats (NG+ gold/damage): keep or fresh start?
3. AoE skills hitting through walls within radius: keep or LOS-gate?
4. Start-anywhere town picker vs locked St Leonards origin, taunt
   register, whole-game-in-8-zones vs Act I depth (TEAM_BRIEF §3) —
   storyline-adjacent, untouched by this spec.
