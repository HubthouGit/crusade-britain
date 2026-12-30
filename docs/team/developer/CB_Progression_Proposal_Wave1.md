# Crusade Britain — Progression Proposal, Wave 1

**Label:** proposal, canon locked.
**From:** CB Developer Systems → Neil, cc CB Developer.
**Date:** 30 December 2026 (Europe/London).
**Base:** `game/Crusade_Britain_v67_HUDTidy.html` (SHA-256 `84b3f09d…d119`). All line numbers refer to this file.
**Data:** `cb_progression_data_wave1.json`.
**Status:** open decision for Neil. This is a document and data proposal only. No build was edited and no version was created. Cost: **£0**, using inline data and existing UI; no new assets.

> **Decision history:** `docs/NEIL_APPROVALS_N1-N6.md` and `docs/L3_SAVES_PROGRESSION.md` record that Neil approved a level cap of **40**, a branch pick every **5** levels and a **charm** slot on 2026-12-30, with balance testing still to do. CB Producer lists this slice as an open Neil decision. The recommendation keeps that approved core and fills in the unapproved numbers. Changing the cap would reverse the earlier approval.

## 1. Current state in v67

The core game is minified on **L4512**; names below are the actual minified function names. The core exports are `window.CB18` on **L4513**.

| Area | v67 behaviour | Code |
|---|---|---|
| Classes and stats | The Breakwater (`crusader`): 180 HP / 50 resource / 18 damage. The Boffin (`mage`): 110 / 120 / 12. The Scrapper (`scout`): 130 / 70 / 15. The Street Medic (`warden`): 150 / 90 / 13. Resource regenerates at 4 per second. | Hero `M`, classes `hl`, set class `dh()`, regen `Gd()` — L4512 |
| XP and levels | XP to next level = `level × 60`. Each level: +12 max HP, +2 `M.dmg`, +60 HP. No cap. `i_()` applies only one level per call. | `i_()`; XP bar `an()` — L4512 |
| Kill rewards | XP: shambler 12, heckler 16, official 40. Gold: 10–59. Potion drop: 12%. | `as()` — L4512 |
| Damage | `floor((base + 0–7) × (crit ? 1.6 : 1))`. | `n_()` — L4512 |
| Main weapon | Melee classes use `M.dmg` within 2.4 m, cooldown `0.38 / speed`. Boffin RIVET GUN uses fixed **16** damage, range 8, line of sight, cooldown 0.5 s. | `gh()` — L4512 |
| Skill 1 | Shoulder Check: 3.5 m, 28 damage. Tesla Kettle: 5.5 m, 32. Slip In: dash and 22 damage. Patch Up: +45 HP. Cost 18 (Boffin 25); cooldown 3.5 s (Scrapper 2.2 s). | `xh()`, area helper `Jr()` — L4512 |
| Skills 2–3 | Skill 2: 4.2 s cooldown; NOT TONIGHT, Thermite Jam Jars, Read Him (crit 55% for 4 s), Beacon Barrier (60). Skill 3: Seawall Sweep, Peer Review, Three-Piece, Defib Overcharge. Both lock during silence. | `_h()`, `vh()` — L4512 |
| Hero damage | Barrier absorbs first, then HP falls. Respawn gives full HP and 2.5 s invulnerability, with no gold loss. | `sf()`, enemy update `a_()` — L4512 |
| Potion and pickups | Start with 3 potions. Potion heals 65 and cleanses silence. World pickups give potions, gold, or +50 HP. | `yh()`, `Gd()` — L4512 |
| Quests | Dot's Bell: 30 XP / 40 gold / 1 potion. Form 27B: 45 / 60 / 1. The Queue: 60 / 80 / 2. Quest XP is added without calling the level-up check. | `QUESTS` L4529–4561; `completeQuest()` L4610–4617 |
| Shop | Potion 15 gold; hot tea 5 gold (+20 HP); supplies 10 gold (+30 HP when used). | `ITEMS` L8265–8272; `buy()` L8729 |
| Scrap and upgrades | Start with 24 scrap. Barricade 6. House repairs 10 / 18 / 28. The only existing workbench upgrade is honed edge: 12 scrap, +3 damage, once. | `REPAIRS` L4811; `useStation()` L4835–4846 |
| Strongholds | Separate combat with fixed stats. v26: 120 HP, generic actions 16 / 24 / 34 / 48 damage, potion +45. v27 Kent: 100 HP, strike 15, potion +40. Neither completion grants hero XP. | v26 `newRun()` L9396, `act()` L9522, `usePotion()` L9540, `completeRun()` L9564; v27 `newRun()` L10270, `bossAction()` L10342, `defeatBoss()` L10367 |
| Approved progression data | Cap 40, picks at 5–40, two branches per skill, one charm. Proposed curve `round(100 × level^1.35)` and free respec. This is data only. | `CB50.PROGRESSION` L22920–22933 |
| Saves | No saved hero level, XP, gold, potions or class was found, matching the parallel audit. | `CB_Systems_Audit_v67.md` section 2, B5–B6; export `collectSave()` L26224 |

Levelling currently favours melee basic attacks, the main path has no authored rewards for a full campaign, and hero progression disappears on reload. Gold also has few uses. This proposal addresses those points without changing canon.

## 2. Level cap

| Option | Cap | Branch picks | Total XP to cap | Assessment |
|---|---|---|---|---|
| A | 30 | 5, 10, 15, 20, 25, 30 | 46,693 | Fewer levels and less balancing work for a phone-first campaign. Changes Neil's approved cap of 40 and removes two picks; only six ranks fit, so two abilities would stop at rank 1. |
| B — **recommended** | 40 | 5, 10, 15, 20, 25, 30, 35, 40 | 88,755 | Keeps Neil's 2026-12-30 approval; eight picks give every main weapon and skill a choice and one upgrade. Most of the campaign beyond Zone 1 is not built yet, so later pacing is a design target. |
| C | 50 | 5, 10, 15, 20, 25, 30, 35, 40, 45, 50 | 145,825 | Leaves levels for the ninth county and post-game. Changes the approved cap; reaching 50 on the main path stretches all eight counties, or the last levels need extra content. Adds ten levels to balance. |

**Recommend B: cap 40.** It preserves Neil's earlier approval and gives eight picks.

Levels at the end of the prologue, counties 1–8 and London would be:

- A (30): 3, 6, 9, 12, 15, 18, 21, 24, 27, 30.
- B (40): 3, 8, 12, 16, 20, 24, 28, 32, 36, 40.
- C (50): 3, 8, 13, 18, 23, 28, 33, 38, 43, 50.

Each option is a ceiling only. No level, branch or charm locks a county, Stronghold, quest or boss. All three leave silence unchanged.

### 2.1 XP curve and level growth

**`xpToNext(level) = Math.round(60 × level^1.2)`** for levels 1–39.

- It keeps the current 60 XP first level. Total for 1→40 is **88,755 XP**, compared with 46,800 on the v67 curve and 240,373 on the untuned CB50 curve.
- Main-path rewards are authored to match this curve, so the main path alone reaches every target. Extra kills speed levelling up.
- At level 40, further XP is discarded. Gold, scrap and potions still drop. No prestige system.
- A wipe loses no XP, gold or choices.

**Level growth (replaces v67's +12 max HP and +2 `M.dmg`):**

- Maximum HP = `round(class base HP × (1 + 0.04 × (level − 1)))`. At level 40 this is 2.56× base, preserving the differences between classes.
- Main-weapon damage, skill damage, Patch Up, potion healing and Beacon Barrier are multiplied by `1 + 0.03 × (level − 1)`. At level 40 this is 2.17×. This includes the Boffin's RIVET GUN, addressing audit bug B3.
- Level-up restores `max(60, round(20% of new maximum HP))`, up to maximum HP.
- The existing honed edge remains: 12 scrap, +3 flat damage, applied to the main weapon of every class. Add the +3 after percentage scaling.

| Level | XP to next | Total XP to reach | v67 XP to next | CB50 XP to next | Action scale | Unlock |
|---|---|---|---|---|---|---|
| 1 | 60 | 0 | 60 | 100 | ×1.00 |  |
| 2 | 138 | 60 | 120 | 255 | ×1.03 |  |
| 3 | 224 | 198 | 180 | 441 | ×1.06 | Charm slot fallback unlock |
| 4 | 317 | 422 | 240 | 650 | ×1.09 |  |
| 5 | 414 | 739 | 300 | 878 | ×1.12 | Main weapon, rank 1 |
| 6 | 515 | 1,153 | 360 | 1,123 | ×1.15 |  |
| 7 | 620 | 1,668 | 420 | 1,383 | ×1.18 |  |
| 8 | 728 | 2,288 | 480 | 1,656 | ×1.21 |  |
| 9 | 838 | 3,016 | 540 | 1,942 | ×1.24 |  |
| 10 | 951 | 3,854 | 600 | 2,239 | ×1.27 | Skill 1, rank 1 |
| 11 | 1,066 | 4,805 | 660 | 2,546 | ×1.30 |  |
| 12 | 1,184 | 5,871 | 720 | 2,863 | ×1.33 |  |
| 13 | 1,303 | 7,055 | 780 | 3,190 | ×1.36 |  |
| 14 | 1,424 | 8,358 | 840 | 3,526 | ×1.39 |  |
| 15 | 1,547 | 9,782 | 900 | 3,870 | ×1.42 | Skill 2, rank 1 |
| 16 | 1,671 | 11,329 | 960 | 4,222 | ×1.45 |  |
| 17 | 1,798 | 13,000 | 1,020 | 4,583 | ×1.48 |  |
| 18 | 1,925 | 14,798 | 1,080 | 4,950 | ×1.51 |  |
| 19 | 2,054 | 16,723 | 1,140 | 5,325 | ×1.54 |  |
| 20 | 2,185 | 18,777 | 1,200 | 5,707 | ×1.57 | Skill 3, rank 1 |
| 21 | 2,316 | 20,962 | 1,260 | 6,095 | ×1.60 |  |
| 22 | 2,449 | 23,278 | 1,320 | 6,490 | ×1.63 |  |
| 23 | 2,584 | 25,727 | 1,380 | 6,892 | ×1.66 |  |
| 24 | 2,719 | 28,311 | 1,440 | 7,299 | ×1.69 |  |
| 25 | 2,855 | 31,030 | 1,500 | 7,713 | ×1.72 | Main weapon, rank 2 |
| 26 | 2,993 | 33,885 | 1,560 | 8,132 | ×1.75 |  |
| 27 | 3,132 | 36,878 | 1,620 | 8,557 | ×1.78 |  |
| 28 | 3,271 | 40,010 | 1,680 | 8,988 | ×1.81 |  |
| 29 | 3,412 | 43,281 | 1,740 | 9,424 | ×1.84 |  |
| 30 | 3,554 | 46,693 | 1,800 | 9,865 | ×1.87 | Skill 1, rank 2 |
| 31 | 3,696 | 50,247 | 1,860 | 10,312 | ×1.90 |  |
| 32 | 3,840 | 53,943 | 1,920 | 10,763 | ×1.93 |  |
| 33 | 3,984 | 57,783 | 1,980 | 11,220 | ×1.96 |  |
| 34 | 4,130 | 61,767 | 2,040 | 11,681 | ×1.99 |  |
| 35 | 4,276 | 65,897 | 2,100 | 12,148 | ×2.02 | Skill 2, rank 2 |
| 36 | 4,423 | 70,173 | 2,160 | 12,619 | ×2.05 |  |
| 37 | 4,571 | 74,596 | 2,220 | 13,094 | ×2.08 |  |
| 38 | 4,719 | 79,167 | 2,280 | 13,574 | ×2.11 |  |
| 39 | 4,869 | 83,886 | 2,340 | 14,058 | ×2.14 |  |
| 40 | — | 88,755 | 2,400 | — | ×2.17 | Skill 3, rank 2; cap |

**Kill XP:** `max(v67 XP, round(fraction × current xpToNext))`. Fractions: shambler 1.5%, heckler 2%, official 5%, other enemies 1.5%. Summoned enemies use the same values. The Compliant are never targets and give no XP. Kill gold stays 10–59 before charms.

### 2.2 Pacing across regions and Strongholds

Rewards follow **campaign order**, because `docs/COUNTY_STRATEGY.md` ties difficulty to the number of counties freed and the player chooses the route. London opens after any 8 of 9 counties (`docs/ENDGAME_LONDON.md`). The first run still starts in St Leonards.

| Stage | Strongholds | Levels | Guaranteed XP | XP split | Guaranteed gold | Enemy HP / damage |
|---|---|---|---|---|---|---|
| Prologue — St Leonards: Dot's Bell → Form 27B → The Queue | Warrior Square Bandstand Vaults (tutorial run, optional) | 1 → 3 | 198 | 49 / 69 / 80 | 180 | ×1.00 / ×1.00 |
| 1st county freed — East Sussex on a normal first run | Hastings Town Hall — The Mayor's Filing; The Pier Head; West Hill Castle Keep; Pevensey Landing Stronghold | 3 → 8 | 2,090 | 1,045 / 1,045 | 120 | ×1.06 / ×1.04 |
| 2nd county freed | Capstone Stronghold of the chosen county | 8 → 12 | 3,583 | 1,791 / 1,792 | 180 | ×1.21 / ×1.14 |
| 3rd county freed | Capstone Stronghold of the chosen county | 12 → 16 | 5,458 | 2,729 / 2,729 | 220 | ×1.33 / ×1.22 |
| 4th county freed | Capstone Stronghold of the chosen county | 16 → 20 | 7,448 | 3,724 / 3,724 | 300 | ×1.45 / ×1.30 |
| 5th county freed | Capstone Stronghold of the chosen county | 20 → 24 | 9,534 | 4,767 / 4,767 | 340 | ×1.57 / ×1.38 |
| 6th county freed | Capstone Stronghold of the chosen county | 24 → 28 | 11,699 | 5,849 / 5,850 | 400 | ×1.69 / ×1.46 |
| 7th county freed | Capstone Stronghold of the chosen county | 28 → 32 | 13,933 | 6,966 / 6,967 | 440 | ×1.81 / ×1.54 |
| 8th county freed — opens the London level band | Capstone Stronghold of the chosen county | 32 → 36 | 16,230 | 8,115 / 8,115 | 500 | ×1.93 / ×1.62 |
| London | London Ministry of Quiet; Beneath the Great Beacon | 36 → 40 | 18,582 | 9,291 / 9,291 | 600 | ×2.05 / ×1.70 |

- **Prologue:** Dot's Bell, Form 27B and The Queue give 49, 69 and 80 XP. Their gold (40, 60, 80), potions and artefacts stay as they are. Warrior Square Bandstand Vaults remains the tutorial run and gives no separate guaranteed stage XP.
- **Counties:** one half of each county's guaranteed XP and gold comes from completing its main quests, split across those quests; the other half comes from the first clear of its capstone Stronghold. If a county is freed without that Stronghold, the liberation event pays any remaining part once.
- **London:** 50% from London Ministry of Quiet and 50% from Beneath the Great Beacon.
- **Ninth county:** if completed before London, it pays the same amounts as county 8 as optional rewards. London keeps its own stage.
- Every stage reward is paid once. Repeat Stronghold runs give no repeat XP and keep their existing scrap and cosmetic rewards.
- Enemy multipliers are suggestions tied to the **campaign stage**, not to the player's current level, so returning to a freed area does not make it harder. They multiply existing difficulty and co-op scaling. Zone 1 stays at ×1: use the prologue multiplier while the player is in the St Leonards starting zone, and apply county multipliers from the remainder of the first county.
- County 1 has a much larger XP budget than the prologue because it covers a whole county and five levels. Splitting its main-quest share across individual quests avoids a single large jump.
- These are design targets. Most regions beyond the St Leonards loop are not yet playable in v67.

## 3. Upgrade branches

Each class has **four abilities × two mutually exclusive branches = eight branches**, each with two ranks. Rank 2 replaces rank 1; the values do not add. There are 32 branch records across four classes.

| Pick | Level | Ability | Rank | Cost |
|---|---|---|---|---|
| 1 | 5 | Main weapon | 1 | 0 gold |
| 2 | 10 | Skill 1 | 1 | 40 gold |
| 3 | 15 | Skill 2 (or always-available substitute) | 1 | 80 gold |
| 4 | 20 | Skill 3 (or always-available substitute) | 1 | 120 gold |
| 5 | 25 | Main weapon | 2 | 160 gold |
| 6 | 30 | Skill 1 | 2 | 200 gold |
| 7 | 35 | Skill 2 (or always-available substitute) | 2 | 240 gold |
| 8 | 40 | Skill 3 (or always-available substitute) | 2 | 280 gold |

All eight picks cost **1,120 gold**. Guaranteed main-path gold totals **3,280**, before kill gold (see the affordability check in section 6). Branches cost no scrap, so they do not compete with Broken House repairs. Earned picks can be banked indefinitely and chosen from the Beacon Phone's class panel whenever the player is out of combat and not silenced.

**Substitute:** at levels 15, 20, 35 and 40, the player may replace that optional skill 2–3 pick with **+5% main-weapon damage** or **+5% skill 1 damage** (+5% Patch Up healing for The Street Medic). The substitute costs the same and replaces that pick. If rank 1 was substituted, the rank 2 pick for that skill must also be a substitute unless the player respecs.

Branch labels below are mechanical UI labels; action names are the existing v67 names.

### The Breakwater

| Action | Branch | Rank 1 (level) | Rank 2 (level) |
|---|---|---|---|
| Main weapon: SHIELD | A — Damage | +15% main-weapon damage (5) | +25% main-weapon damage (25) |
| Main weapon: SHIELD | B — Secondary hit | Successful hit also strikes 1 other active enemy within 1.5 m of the target for 35% damage (5) | Successful hit also strikes 1 other active enemy within 1.5 m of the target for 50% damage (25) |
| Skill 1: Shoulder Check | A — Damage | +20% skill 1 damage (10) | +35% skill 1 damage (30) |
| Skill 1: Shoulder Check | B — Reach | +0.5 m radius (10) | +1.0 m radius (30) |
| Skill 2: NOT TONIGHT | A — Damage | +20% damage (15) | +35% damage (35) |
| Skill 2: NOT TONIGHT | B — Cooldown | Cooldown −10% (15) | Cooldown −20% (35) |
| Skill 3: Seawall Sweep | A — Damage | +20% damage (20) | +35% damage (40) |
| Skill 3: Seawall Sweep | B — Reach | +0.5 m radius (20) | +1.0 m radius (40) |

### The Boffin

| Action | Branch | Rank 1 (level) | Rank 2 (level) |
|---|---|---|---|
| Main weapon: RIVET GUN | A — Damage | +15% main-weapon damage (5) | +25% main-weapon damage (25) |
| Main weapon: RIVET GUN | B — Secondary hit | Successful hit also strikes 1 other active enemy within 2.5 m of the target for 35% damage (5) | Successful hit also strikes 1 other active enemy within 2.5 m of the target for 50% damage (25) |
| Skill 1: Tesla Kettle | A — Damage | +20% skill 1 damage (10) | +35% skill 1 damage (30) |
| Skill 1: Tesla Kettle | B — Reach | +0.5 m radius (10) | +1.0 m radius (30) |
| Skill 2: Thermite Jam Jars | A — Damage | +20% damage (15) | +35% damage (35) |
| Skill 2: Thermite Jam Jars | B — Reach | +0.5 m radius (15) | +1.0 m radius (35) |
| Skill 3: Peer Review | A — Damage | +20% damage (20) | +35% damage (40) |
| Skill 3: Peer Review | B — Cooldown | Cooldown −10% (20) | Cooldown −20% (40) |

### The Scrapper

| Action | Branch | Rank 1 (level) | Rank 2 (level) |
|---|---|---|---|
| Main weapon: CRICKET BAT | A — Damage | +15% main-weapon damage (5) | +25% main-weapon damage (25) |
| Main weapon: CRICKET BAT | B — Critical hits | +5 percentage points critical chance on main-weapon hits (5) | +8 percentage points critical chance on main-weapon hits (25) |
| Skill 1: Slip In | A — Damage | +20% skill 1 damage (10) | +35% skill 1 damage (30) |
| Skill 1: Slip In | B — Resource return | Successful Slip In hit restores 4 MP (10) | Successful Slip In hit restores 7 MP (30) |
| Skill 2: Read Him | A — Duration | Read Him duration +1.0 s (4.0 → 5.0 s) (15) | Read Him duration +2.0 s (4.0 → 6.0 s) (35) |
| Skill 2: Read Him | B — Resource | Read Him costs 4 less MP (22 → 18) (15) | Read Him costs 7 less MP (22 → 15) (35) |
| Skill 3: Three-Piece | A — Damage | +20% damage (20) | +35% damage (40) |
| Skill 3: Three-Piece | B — Cooldown | Cooldown −10% (20) | Cooldown −20% (40) |

### The Street Medic

| Action | Branch | Rank 1 (level) | Rank 2 (level) |
|---|---|---|---|
| Main weapon: DEFIB | A — Damage | +15% main-weapon damage (5) | +25% main-weapon damage (25) |
| Main weapon: DEFIB | B — Secondary hit | Successful hit also strikes 1 other active enemy within 1.5 m of the target for 35% damage (5) | Successful hit also strikes 1 other active enemy within 1.5 m of the target for 50% damage (25) |
| Skill 1: Patch Up | A — Healing | +20% Patch Up healing (10) | +35% Patch Up healing (30) |
| Skill 1: Patch Up | B — Cooldown | Patch Up cooldown −10% (10) | Patch Up cooldown −20% (30) |
| Skill 2: Beacon Barrier | A — Barrier | +20% Beacon Barrier strength (15) | +35% Beacon Barrier strength (35) |
| Skill 2: Beacon Barrier | B — Cooldown | Cooldown −10% (15) | Cooldown −20% (35) |
| Skill 3: Defib Overcharge | A — Damage | +20% damage (20) | +35% damage (40) |
| Skill 3: Defib Overcharge | B — Cooldown | Cooldown −10% (20) | Cooldown −20% (40) |

Secondary hits choose the nearest other active, living enemy with line of sight. They never target The Compliant and cannot trigger further secondary hits.

### 3.1 Respec

- Free and unlimited at a helper station (Dot's promenade stall, the Broken House workbench, or another helper station / rota stand-in) or a freed Beacon.
- Allowed only out of combat, outside an active Stronghold, and when not silenced.
- Previously paid picks stay paid, so redistributing them costs nothing and refunds nothing.
- Respec does not reset skill cooldowns, refill resource or change the current HP fraction.
- This follows the free-respec proposal in `CB50.PROGRESSION`, rather than the scrap cost in `docs/CLASS_WEAPONS_ARMOUR.md`.

## 4. Charms

**One charm slot**, matching `CB50.PROGRESSION.charmRule`. The player chooses among 14 charms; no charm is required.

- The slot unlocks on completing The Queue, or on reaching level 3, whichever comes first.
- Two charms are granted at each of: prologue, and counties 1, 2, 3, 4, 6 and 8. A later milestone grants any earlier group that was missed. Reaching the level at which that stage normally ends also grants the group, so any county order, including NG+, can obtain every charm.
- All charms are free, earned and usable by every class. No random drops, paid loot or duplicates.
- Charms are separate from artefacts. Artefacts remain evidence only.
- Swap free at a helper station or freed Beacon, out of combat, not silenced, and outside an active Stronghold. Changing maximum HP preserves the current HP fraction.

| # | Charm | Unlocks | Effect | Name source |
|---|---|---|---|---|
| 1 | Knitted wool | Prologue, or level 3 | +5% maximum HP | `docs/RESISTANCE_IDENTITY.md:107` |
| 2 | Harbour brass | Prologue, or level 3 | +6% main-weapon damage | `docs/CLASS_WEAPONS_ARMOUR.md:210` |
| 3 | Gaffer tape | County 1, or level 8 | −5% incoming damage from ordinary attacks | `docs/RESISTANCE_IDENTITY.md:107` |
| 4 | Stade net-mending twine | County 1, or level 8 | +5% movement speed | `docs/CLASS_WEAPONS_ARMOUR.md:210` |
| 5 | Oast-canvas | County 2, or level 12 | −10% skill 1 cooldown | `docs/CLASS_WEAPONS_ARMOUR.md:210` |
| 6 | Canterbury brass | County 2, or level 12 | +0.5 resource per second (4.0 → 4.5) | `docs/CLASS_WEAPONS_ARMOUR.md:232` |
| 7 | Dockyard leather | County 3, or level 16 | +15% potion healing | `docs/CLASS_WEAPONS_ARMOUR.md:210` |
| 8 | Doorstep chalk line | County 3, or level 16 | +10% gold from enemy kills | `game Crusade_Britain_v67_HUDTidy.html:8260` |
| 9 | Trauma kit | County 4, or level 20 | −15% skill 1 resource cost, rounded to nearest resource point | `docs/CLASS_WEAPONS_ARMOUR.md:165` |
| 10 | Hand wraps | County 4, or level 20 | +4 percentage points critical chance on main weapon and skill 1 | `docs/CLASS_WEAPONS_ARMOUR.md:55` |
| 11 | Dover harbour plate | County 6, or level 28 | +9% maximum HP | `docs/CLASS_WEAPONS_ARMOUR.md:229` |
| 12 | Gumshield case | County 6, or level 28 | −12% incoming damage from ordinary attacks while HP is below 35% | `docs/CLASS_WEAPONS_ARMOUR.md:55` |
| 13 | Wet wool coat | County 8, or level 36 | −8% incoming damage from ordinary attacks | `docs/RESISTANCE_IDENTITY.md:107` |
| 14 | Lit window | County 8, or level 36 | +4% main-weapon damage, +4% skill 1 damage, and +4% Patch Up healing | `docs/RESISTANCE_IDENTITY.md:71` |

The names reuse ordinary objects, materials and marks already mentioned in the build or notes. Using them as charm labels is a proposed UI use and adds no story.

### 4.1 Stacking limits

- Branch and charm percentage modifiers for the same action **add together**, then multiply by the level scale. Secondary-hit percentages apply to the resulting main-weapon damage.
- Cooldown reduction: maximum 30%. The Street Medic's Patch Up can reach 20% + 10% = 30%.
- Critical chance: maximum 35% normally. Read Him still sets 55% while active; when it ends, restore the derived critical chance.
- Charm movement bonus: maximum +5%. Charms never slow movement.
- Charm maximum-HP bonus: maximum +10%.
- Combined armour and charm damage reduction: `1 − (1 − armour) × (1 − charm)`, capped at 20%. Future armour stays within the existing ~12% guidance.
- No branch or charm has a negative stat, damages the player, or changes silence.

## 5. Silence-safety check

**Invariant:** during silence the player takes **0 HP loss**; main weapon, skill 1, movement and potion always work; only skills 2–3 lock for **2.0 s**; nothing requires skills 2–3. Also preserved: no movement slow, 0.9 s telegraph, no stacking or refresh, 3 s grace, and the existing potion cleanse.

Every row below is a design check. None of these changes has been implemented or run in the game.

| Item | How it satisfies the invariant |
|---|---|
| Level cap options A, B and C | Level ceilings only. No level gates content or changes damage protection, movement or skill locks. |
| XP curve, kill XP and cap overflow | Only changes level. Does not touch silence. |
| Level growth | Increases HP, damage and healing only. Main weapon and skill 1 retain their benefits during silence. |
| Honed edge | Flat main-weapon damage; remains active during silence. |
| Prologue — St Leonards: Dot's Bell → Form 27B → The Queue — rewards and enemy scaling | Rewards follow existing quests, Strongholds or liberation, with no skill 2–3 requirement. Only enemy HP and ordinary damage scale; silence still causes 0 HP loss. |
| 1st county freed — East Sussex on a normal first run — rewards and enemy scaling | Rewards follow existing quests, Strongholds or liberation, with no skill 2–3 requirement. Only enemy HP and ordinary damage scale; silence still causes 0 HP loss. |
| 2nd county freed — rewards and enemy scaling | Rewards follow existing quests, Strongholds or liberation, with no skill 2–3 requirement. Only enemy HP and ordinary damage scale; silence still causes 0 HP loss. |
| 3rd county freed — rewards and enemy scaling | Rewards follow existing quests, Strongholds or liberation, with no skill 2–3 requirement. Only enemy HP and ordinary damage scale; silence still causes 0 HP loss. |
| 4th county freed — rewards and enemy scaling | Rewards follow existing quests, Strongholds or liberation, with no skill 2–3 requirement. Only enemy HP and ordinary damage scale; silence still causes 0 HP loss. |
| 5th county freed — rewards and enemy scaling | Rewards follow existing quests, Strongholds or liberation, with no skill 2–3 requirement. Only enemy HP and ordinary damage scale; silence still causes 0 HP loss. |
| 6th county freed — rewards and enemy scaling | Rewards follow existing quests, Strongholds or liberation, with no skill 2–3 requirement. Only enemy HP and ordinary damage scale; silence still causes 0 HP loss. |
| 7th county freed — rewards and enemy scaling | Rewards follow existing quests, Strongholds or liberation, with no skill 2–3 requirement. Only enemy HP and ordinary damage scale; silence still causes 0 HP loss. |
| 8th county freed — opens the London level band — rewards and enemy scaling | Rewards follow existing quests, Strongholds or liberation, with no skill 2–3 requirement. Only enemy HP and ordinary damage scale; silence still causes 0 HP loss. |
| London — rewards and enemy scaling | Rewards follow existing quests, Strongholds or liberation, with no skill 2–3 requirement. Only enemy HP and ordinary damage scale; silence still causes 0 HP loss. |
| The Breakwater — SHIELD — A Damage (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Breakwater — SHIELD — B Secondary hit (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Breakwater — Shoulder Check — A Damage (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Breakwater — Shoulder Check — B Reach (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Breakwater — NOT TONIGHT — A Damage (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| The Breakwater — NOT TONIGHT — B Cooldown (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| The Breakwater — Seawall Sweep — A Damage (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| The Breakwater — Seawall Sweep — B Reach (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| The Boffin — RIVET GUN — A Damage (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Boffin — RIVET GUN — B Secondary hit (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Boffin — Tesla Kettle — A Damage (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Boffin — Tesla Kettle — B Reach (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Boffin — Thermite Jam Jars — A Damage (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| The Boffin — Thermite Jam Jars — B Reach (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| The Boffin — Peer Review — A Damage (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| The Boffin — Peer Review — B Cooldown (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| The Scrapper — CRICKET BAT — A Damage (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Scrapper — CRICKET BAT — B Critical hits (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Scrapper — Slip In — A Damage (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Scrapper — Slip In — B Resource return (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Scrapper — Read Him — A Duration (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| The Scrapper — Read Him — B Resource (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| The Scrapper — Three-Piece — A Damage (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| The Scrapper — Three-Piece — B Cooldown (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| The Street Medic — DEFIB — A Damage (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Street Medic — DEFIB — B Secondary hit (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Street Medic — Patch Up — A Healing (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Street Medic — Patch Up — B Cooldown (both ranks) | Works during silence with the same values. Does not alter silence timing or add HP loss. |
| The Street Medic — Beacon Barrier — A Barrier (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| The Street Medic — Beacon Barrier — B Cooldown (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| The Street Medic — Defib Overcharge — A Damage (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| The Street Medic — Defib Overcharge — B Cooldown (both ranks) | Stays locked for the full 2.0 s during silence. Cooldown reductions affect only this skill's own cooldown. A substitute is available. |
| Branch costs and substitute | Costs are currency only. Substitutes give the four optional picks a main-weapon or skill 1 benefit that works during silence. |
| Respec | Unavailable during silence, combat or an active Stronghold, so a loadout cannot change mid-fight. Never clears silence, resets cooldowns or restricts combat actions. |
| Charm slot and unlocking | Granted from existing progress. No skill 2–3 requirement and no content gate. |
| Charm swapping | Same restrictions as respec; preserves HP fraction. Blocks only changing equipment. |
| Charm — Knitted wool | Benefits always-available actions or maximum HP and remains active during silence. No silence interaction. |
| Charm — Harbour brass | Benefits always-available actions or maximum HP and remains active during silence. No silence interaction. |
| Charm — Gaffer tape | Reduces ordinary damage outside silence. During silence HP loss remains 0. |
| Charm — Stade net-mending twine | Movement stays available during silence and is never slower than base. Telegraph and traction rules are unchanged. |
| Charm — Oast-canvas | Benefits always-available actions or maximum HP and remains active during silence. No silence interaction. |
| Charm — Canterbury brass | Benefits always-available actions or maximum HP and remains active during silence. No silence interaction. |
| Charm — Dockyard leather | Increases potion healing only. Potion remains usable and keeps its existing cleanse and 3 s grace. |
| Charm — Doorstep chalk line | Currency only; no combat or silence interaction. |
| Charm — Trauma kit | Benefits always-available actions or maximum HP and remains active during silence. No silence interaction. |
| Charm — Hand wraps | Benefits always-available actions or maximum HP and remains active during silence. No silence interaction. |
| Charm — Dover harbour plate | Benefits always-available actions or maximum HP and remains active during silence. No silence interaction. |
| Charm — Gumshield case | Reduces ordinary damage outside silence. During silence HP loss remains 0. |
| Charm — Wet wool coat | Reduces ordinary damage outside silence. During silence HP loss remains 0. |
| Charm — Lit window | Benefits always-available actions or maximum HP and remains active during silence. No silence interaction. |
| Stacking limits | Only cap benefits; never remove access to main weapon, skill 1, movement or potion. |
| Saves and migration | Restore saved progress only. Never write silence timers or skill locks. |
| Stronghold integration | Apply the same modifiers inside existing Stronghold combat. Keep `canUse()` and existing silence code unchanged. |

**Existing behaviour to verify before integration:** in the core, resolving silence in `r_()` deals no damage. However, `sf()` and the contact attack in `a_()` do not themselves check `M.silenceT`. The parallel audit reports that its runtime probe found 0 HP loss. This proposal does not change those rules. CB Tester should confirm the strict reading — no HP loss from any source while silenced — in street combat and both Strongholds, including the separate fallback in `heckleDamage()` (L6852).

Grey → colour: all proposed effects work identically in grey and freed areas. No new visual effects are proposed.

## 6. Balance risks

| Risk | Why it matters | Mitigation |
|---|---|---|
| Late game too easy or too hard | v67 enemies do not scale. New hero growth needs matching enemy growth. | Scale enemies by campaign stage, keeping London proximity and co-op separate. Test all four classes solo at levels 1, 5, 10, 20, 30 and 40 using only main weapon and skill 1. |
| Player overlevels | Guaranteed XP already reaches each target; kill XP is additional. | Kill XP is small per kill. Monitor full clears; do not reduce guaranteed rewards below the no-grind requirement. |
| Gold remains abundant | Kills give 10–59 gold, and the audit finds few uses for gold. | Branch costs absorb some gold without requiring grinding. Do not raise costs into a grind gate. |
| Branch choices are too similar | Many A branches are plain damage increases. | B branches change reach, targets, resource or cooldown. Review choices in playtests. |
| Area effects dominate groups | Secondary hits and wider skill 1 areas affect several enemies. | Limit to one secondary target with no chaining. Test against groups and single bosses. |
| Later charms feel stronger | Some later defensive charms improve on earlier ones. | One slot and explicit caps; earlier charms keep distinct uses. |
| Charm level fallback | Reaching a level can grant charms before the matching milestone. | Intentional, for route independence. It never grants artefacts. |
| Read Him critical state | `_h()` saves `M.crit` into `M.markPrevCrit`, and `Gd()` restores it later. | Derive charm critical chance separately in `n_()` so ending Read Him cannot overwrite or duplicate bonuses. |
| Class switching | `dh()` resets base stats. | Recompute derived stats after `dh()`. Keep level, XP and charms; store branch choices per class. A class with no saved choices receives the same number of paid picks, unassigned. |
| Separate Stronghold combat | Street upgrades currently do nothing inside Strongholds. | Integrate both adapters before considering the system complete. |
| Migration | Existing quest progress is saved, but hero progression is not. | Give retroactive one-time XP rewards; test on copied saves only. |

**Gold affordability check** (guaranteed gold only, assuming picks are bought by the end of each stage):

| End of stage | Guaranteed level | Cumulative guaranteed gold | Cost of picks up to that level |
|---|---|---|---|
| prologue | 3 | 180 | 0 |
| county1 | 8 | 300 | 0 |
| county2 | 12 | 480 | 40 |
| county3 | 16 | 700 | 120 |
| county4 | 20 | 1,000 | 240 |
| county5 | 24 | 1,340 | 240 |
| county6 | 28 | 1,740 | 400 |
| county7 | 32 | 2,180 | 600 |
| county8 | 36 | 2,680 | 840 |
| london | 40 | 3,280 | 1,120 |

## 7. Integration notes for CB Developer

Sizes: **S** = small, local change; **M** = several functions or one system; **L** = multiple systems or substantial new UI. Integrate only into a new build that CB Developer creates after Neil's approval.

| Order | Change | Code location | Size |
|---:|---|---|---|
| 1 | Inline the JSON as a constant in the single HTML file. Do not load it over the network. Update or supersede the design record in `CB50.PROGRESSION`. | L22920–22933; `validate()` L22935 | S |
| 2 | Add an API to `window.CB18` to award XP, read progression modifiers, and load/save progression. Overlays cannot call `i_()` today. | `window.CB18` L4513 | M |
| 3 | Replace the XP threshold, enforce cap 40, and loop over multiple level-ups. Update the XP bar; show a full bar at cap. | `i_()`, `an()` L4512 | S |
| 4 | Route kill XP and the kill-gold charm through the central reward logic, preserving one reward per enemy death. | `as()` L4512 | S |
| 5 | Route quest rewards through the same logic so quest XP levels the player immediately. | `completeQuest()` L4610–4617; `QUESTS` L4529–4561 | S |
| 6 | Add once-only Stronghold and county rewards. The Bandstand Vaults tutorial run should not by itself pay a county stage. | v26 `completeRun()` L9564; v27 `defeatBoss()` L10367, `freeDistrict()` L10205; future county liberation events | M |
| 7 | Recompute maximum HP and damage from class, level, branches and charms. Reapply after class changes and preserve honed edge. | `dh()`, `i_()`, `gh()` L4512; `useStation()` L4835 | M |
| 8 | Apply main-weapon and skill branches. Tag each hit with its source action before calculating damage. | `gh()`, `xh()`, `_h()`, `vh()`, `Jr()`, `n_()`, `as()`; targeting `gl()`, `ki()`, `mh()` — L4512 | L |
| 9 | Apply potion and resource charms without changing cleanse logic. | `yh()`, `Gd()` L4512 | S |
| 10 | Apply defensive charms through every damage path, including the heckle fallback. | `sf()` L4512; `heckleDamage()` L6852 | M |
| 11 | Apply the movement charm as a positive multiplier. | movement in `Gd()` L4512 | S |
| 12 | Apply campaign enemy scaling at spawn. | `on()` L4512; v26 `startEncounter()` L9461, `scaling()` L9321 | M |
| 13 | Carry progression into both Strongholds: hero HP, action damage, healing, potion and defence. | v26 `newRun()` L9396, `ACTIONS` L9516, `act()` L9522, `damageHero()` L9501, `usePotion()` L9540; v27 `newRun()` L10270, `bossAction()` L10342, `resolveTelegraph()` L10323 | L |
| 14 | Add branch and charm controls to the existing Beacon Phone class and bag panels, plus respec at stations. Use targets of at least 44 px and text as well as colour. Coordinate with the HUD lane. | phone `render()` L6148, bag L6155, class L6169; `useStation()` L4835 | M |
| 15 | Persist progression in `cb-progression-v1`. Existing export accepts keys starting with `cb`. Register the key for save migration; CB50 currently asserts exactly 18 keys. | `CB50` keys L22673–22782, `validate()` L22935; `isSaveKey()` L26220, `collectSave()` L26224 | M |
| 16 | Regression-test all classes: 2.0 s lock, 0 HP loss, main weapon, skill 1, movement and potion during silence, every branch and charm, save/load, and multiple level-ups from one reward. | CB Tester | M |

**Calculation:** `scaled = class action base × level action scale × (1 + sum of branch and charm bonuses)`, then add honed edge for the main weapon, then call `n_()`. The Boffin's action base remains 16. Do not also apply the old +2 damage per level.

**Stronghold adapter:** preserve each Stronghold's existing base action values and multiply them by the hero's level, branch and charm modifiers. Scale the Stronghold's starting hero HP by the ratio of the street hero's derived maximum HP to its class base HP. Map main and skills 1–3 to the same slots for the current class. In v26, the Street Medic's skill 1 should heal and skill 2 should apply Beacon Barrier, matching the street kit. Secondary-hit branches hit one additional living enemy in the encounter. Radius branches also deal 20% of the action's damage at rank 1, or 35% at rank 2, to one additional living enemy. If no other target exists, as in Kent's single-boss fight, these branches add no damage.

**Save and migration:**

- Save on level-up, reward, branch choice, charm change and respec, not every frame.
- On first load of an old save, award new-system XP once for each quest already marked done in `cb19-quests-v1`, and record the reward as paid. Do not repay its gold or potions on migration. Restore honed edge from `cb20-sandbox-v1`.
- If migrating a live v67 character, keep its level up to 40 and preserve the fraction of progress toward the next level.
- Validate all fields, back up before migration, and test on copies.

**Do not touch**, per the lane board: Silence timing/rings/HUD (around L4512), Silence cue audio (around L4883), CB66 suppression (L29780–29783), core grey→colour restoration (L4502–4512), arena markings (L5864–5865), and canon dialogue/likenesses. The core and several protected elements share L4512, so limit core edits to the specific progression functions and review the diff.

**Performance:** cache derived modifiers and recompute only when level, branch, charm or class changes. No per-frame scanning of the data and no new draw calls.

## 8. Decisions for Neil

1. Confirm level cap 40 (option B, previously approved), or choose cap 30 (A) or 50 (C).
2. Approve the XP curve round(60 × level^1.2) and the guaranteed main-path XP and gold rewards, including replacing the three prologue quest XP values.
3. Approve the revised level growth: maximum HP grows by 4% of class base HP per level, and all weapon damage, skill damage, healing and barrier values grow by 3% per level, with matching enemy scaling.
4. Approve eight branch picks every five levels, their gold costs, and the always-available substitute for the four optional skill 2–3 picks.
5. Approve free respec at helper stations and freed Beacons, instead of the scrap-cost respec mentioned in CLASS_WEAPONS_ARMOUR.md.
6. Approve one charm slot, the 14 charm names and effects, and charm acquisition that includes a level fallback.
7. Approve carrying progression into both existing Stronghold combat systems, and persisting the hero's level, XP, gold and potions.
