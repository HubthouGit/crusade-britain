# Enemy Faction Playable Character Role Assignments

**Status:** Authoritative — for Wave 2 CP22–40 swarm integration.
**Version:** 1.0.0 · **Created:** 2027-01-01 · **Project:** Crusade Britain
**Faction:** Enemy (alternate playable characters, separate from the Ally/good-guy classes)

## Summary

Four alternate enemy-faction playable characters. Each is assigned a combat role
mirroring the Ally role quartet (Tank / Support-Controller / Gadget DPS / Melee
Striker) so the Enemy faction offers **equivalent role coverage** to the Ally
faction. Role assignments were researched against standard RPG combat role
conventions (Tank / Healer / DPS / Striker / Controller) and the existing
in-game Ally class stats in `crusade-britain-v92-frontend.html`.

## Allied Reference Classes

The four Ally classes already define the game's role quartet:

| Code | Name | Role | HP | MP | DMG | Speed | Crit | Resource | Weapon | Blurb |
|------|------|------|----|----|-----|-------|------|----------|--------|-------|
| `crusader` | The Breakwater | Tank | 180 | 50 | 18 | 1.0 | 8% | BEACON | SHIELD | Tank. Holds the line. Shield, baton, no nonsense. |
| `mage` | The Boffin | Gadget DPS | 110 | 120 | 12 | 0.95 | 8% | CHARGE | RIVET GUN | Gadget DPS. Rivet gun, Tesla kettle, thermite jam jars. |
| `scout` | The Scrapper | Melee Striker | 130 | 70 | 15 | 1.25 | 18% | BEACON | CRICKET BAT | Melee striker. Cricket bat, crits, alley speed. |
| `warden` | The Street Medic | Healer | 150 | 90 | 13 | 1.0 | 8% | BEACON | DEFIB | Healer. Patch up, barrier, defib overcharge. |

## Role Assignment Methodology

1. **In-game Ally classes** (`CB18.classes` in v92) define the role quartet: Tank,
   Gadget DPS, Melee Striker, Healer. Stats (HP/MP/DMG/Speed/Crit/Resource) per class.
2. **Standard RPG combat roles:** a balanced party needs damage output (DPS/Striker),
   healing/sustain (Healer), and lockdown/control (Tank/Controller). Tank absorbs
   hits + controls positioning; Healer maintains HP + removes conditions; Striker
   maximises damage to end encounters; Controller shapes battlefield + debuffs.
3. **Character descriptions** from `uploads/enemy-faction-concept-art.html` (4-card
   enemy-faction concept page): Protest Organiser (stern collective organiser,
   workers' rights/mutual aid/blank-placard), Disillusioned Student Radical (tired
   but engaged, education/public services), Rigid Union Official (institutional
   organiser, collective bargaining), Weary Agitator (exhausted but determined,
   anti-authoritarian/direct action).

**Principle:** Each Enemy character is assigned the role that best fits their
archetype and description, while ensuring the Enemy faction collectively covers all
four combat roles. The Enemy faction uses a **Support/Controller** in place of a
direct Healer to add tactical variety and differentiate from the Allies.

## Characters

### 1. The Protest Organiser — Tank

| Field | Value |
|-------|-------|
| **Code** | `enemy_organiser` |
| **Role** | Tank |
| **Mirrors Ally** | The Breakwater (`crusader`) |
| **Concept art** | `uploads/enemy-protest-organiser.jpg` |
| **Stats** | HP 180 · MP 50 · DMG 18 · Speed 1.0 · Crit 8% · BEACON |

**Description:** Stern collective organiser. Workers' rights, mutual aid, blank-placard protest styling. Leads the front line, holds the collective together, absorbs incoming pressure.

**Role rationale:** The 'stern collective organiser' archetype and front-line protest
styling (blank placard, workers' rights) map directly to a Tank — they lead the
collective, hold the line against incoming pressure, and absorb hits for the group.
The protest-front position is the natural Tank position: the first to take hits,
the one who controls engagement.

**Weapon:** Placard Shield + Baton (🪧) — a blank protest placard used as a shield
(laminated board + Beacon flame stencil) paired with a baton.

**Skills:**
- **Skill 1 — Shoulder Check** (silence-immune): AoE ring r3.5, dmg 28, interrupts
  enemy attacks (atk timer +1.2s). Cost 18 MP, CD 3.5s.
- **Skill 2 — NOT TONIGHT**: Taunt pulse r7, dmg 14, pulls enemies 15% toward him,
  threat +200% for 4s. Cost 22, CD 4.2s.
- **Skill 3 — Seawall Sweep**: Cleave r3.2, dmg 24, knockback. Cost 20, CD 3.8s.

**Passive — Collective Front:** −15% damage taken while stationary 1s+; ally barrier
on the Organiser gains +50% effectiveness.

**Weakness:** Slow, low ranged answer; hecklers/officials must be walked down.
**Coop synergy:** Taunt groups enemies for the Student Radical's AoE; Union
Official's collective buffs on the Organiser are the party's anchor.

---

### 2. The Rigid Union Official — Support / Controller

| Field | Value |
|-------|-------|
| **Code** | `enemy_official` |
| **Role** | Support / Controller |
| **Mirrors Ally** | The Street Medic (`warden`, role-variant) |
| **Concept art** | `uploads/enemy-rigid-union-official.jpg` |
| **Stats** | HP 150 · MP 90 · DMG 13 · Speed 1.0 · Crit 8% · BEACON |

**Description:** Institutional organiser. Collective bargaining, workers'
representation. Uses bureaucratic and institutional authority to manage the group.

**Role rationale:** The 'institutional organiser' archetype and collective-bargaining
approach map to Support/Controller — instead of direct healing, the Official provides
collective buffs, debuffs, and battlefield control through 'collective bargaining'
mechanics. This is the Enemy faction's **unique role**: it adds tactical variety and
differentiates the Enemy faction from the Allies' direct Healer (Street Medic). The
institutional/bureaucratic nature suits buffs/debuffs and control rather than raw
damage or healing.

**Weapon:** Clipboard + March Whistle (📋) — a clipboard (parry/ward tool) and a
march whistle that issues collective commands.

**Skills:**
- **Skill 1 — Collective Bargain** (silence-immune): Buff all nearby allies +15%
  damage for 5s. Cost 18 MP, CD 3.5s.
- **Skill 2 — Red Flag**: Debuff a single target −20% damage dealt for 4s, mark as
  'bargained'. Cost 22, CD 4.2s.
- **Skill 3 — Strike Notice**: Control pulse r4: interrupts enemy attacks, knocks
  back 20%. Cost 20, CD 3.8s.

**Passive — Institutional Buffer:** Allies within 5m gain +10% damage reduction; the
Official's debuffs last +1s.

**Weakness:** Low direct damage; relies on the collective to deal damage. Vulnerable
when isolated from allies.
**Coop synergy:** Buffs the Organiser's taunt effectiveness and the Agitator's crit;
Red Flag softens big bosses for the Radical's burst.

---

### 3. The Disillusioned Student Radical — Gadget DPS

| Field | Value |
|-------|-------|
| **Code** | `enemy_radical` |
| **Role** | Gadget DPS |
| **Mirrors Ally** | The Boffin (`mage`) |
| **Concept art** | `uploads/enemy-disillusioned-student-radical.jpg` |
| **Stats** | HP 110 · MP 120 · DMG 12 · Speed 0.95 · Crit 8% · CHARGE |

**Description:** Tired but engaged. Education, public services, collective
opportunity. The intellectual radical weaponises knowledge and tools.

**Role rationale:** The 'education, public services, collective opportunity' archetype
maps to Gadget DPS — the intellectual radical weaponises knowledge and tools,
mirroring the Boffin's approach of using tech as a weapon. Education → gadget/tech
ranged damage; the 'tired but engaged' temperament suits a high-MP ranged DPS that
relies on gadget abilities rather than physical prowess.

**Weapon:** Ink Siphon + Makeshift Rifle (🖋) — a modified ink siphon (ranged
projectile weapon) and a makeshift bolt-action rifle.

**Skills:**
- **Skill 1 — Tesla Kettle** (silence-immune): Chain lightning r4, dmg 20, chains
  to 2 nearby enemies. Cost 18 MP, CD 3.5s.
- **Skill 2 — Thermite Jam Jars**: Thrown thermite jar, AoE r2.5, dmg 24, burn DoT
  4s. Cost 22, CD 4.2s.
- **Skill 3 — Peer Review**: Burst shot r6, dmg 30, pierces 2 targets. Cost 20,
  CD 3.8s.

**Passive — Critical Reading:** +8% crit chance on targets marked 'bargained' by
the Union Official; ranged damage +10%.

**Weakness:** Squishy, low HP; must stay at range. Vulnerable to melee rush.
**Coop synergy:** Bursts down 'bargained' targets flagged by the Union Official; the
Organiser taunts enemies into the Radical's AoE chains.

---

### 4. The Weary Agitator — Melee Striker

| Field | Value |
|-------|-------|
| **Code** | `enemy_agitator` |
| **Role** | Melee Striker |
| **Mirrors Ally** | The Scrapper (`scout`) |
| **Concept art** | `uploads/enemy-weary-agitator.jpg` |
| **Stats** | HP 130 · MP 70 · DMG 15 · Speed 1.25 · Crit 18% · BEACON |

**Description:** Exhausted but determined. Anti-authoritarian, direct action.
Close-quarters, fast, aggressive.

**Role rationale:** The 'direct action' and 'anti-authoritarian' archetype maps to
Melee Striker — a fast, high-crit, close-quarters fighter who ends fights quickly
through aggressive combat. 'Exhausted but determined' fits a high-crit, high-speed
melee role that relies on burst and mobility rather than durability — the
close-quarters counterpart to the Scrapper.

**Weapon:** Leather Wrapped Bat + Chain (🏏) — a leather-wrapped bat (cricket-bat
style) with a length of chain.

**Skills:**
- **Skill 1 — Slip In** (silence-immune): Dash 5m forward, dmg 18 on hit, crit
  chance doubled. Cost 18 MP, CD 3.5s.
- **Skill 2 — Read Him**: Mark target: next 2 attacks gain +30% crit. Cost 22,
  CD 4.2s.
- **Skill 3 — Three-Piece**: Triple combo r2.5, dmg 12/12/18, final hit knockback.
  Cost 20, CD 3.8s.

**Passive — Direct Action:** +10% movement speed when no enemy is within 3m; crit
damage +15%.

**Weakness:** Low HP, relies on speed and crit; must avoid being surrounded.
**Coop synergy:** Finishes 'bargained' targets flagged by the Union Official; the
Organiser holds enemies while the Agitator bursts them down.

---

## Role Coverage

| Role | Enemy Character |
|------|-----------------|
| Tank | The Protest Organiser |
| Support / Controller | The Rigid Union Official |
| Gadget DPS | The Disillusioned Student Radical |
| Melee Striker | The Weary Agitator |

## Faction Role Matrix

| Role | Ally Faction | Enemy Faction |
|------|--------------|---------------|
| Tank | The Breakwater (`crusader`) | The Protest Organiser |
| Gadget DPS | The Boffin (`mage`) | The Disillusioned Student Radical |
| Melee Striker | The Scrapper (`scout`) | The Weary Agitator |
| Healer / Support | The Street Medic (`warden`) | The Rigid Union Official (Support/Controller) |

## Visual Direction

- **Style:** Rounded stylised-real British characters, exaggerated head/hands,
  softened jaw.
- **Clothing:** Modern work clothes + props (**never medieval armour**). Protest
  Organiser: workwear + placard shield. Union Official: institutional attire +
  clipboard. Student Radical: student/gadget attire + ink siphon. Weary Agitator:
  workwear + wrapped bat.
- **Environment:** Rainy blue-hour British locations.
- **Lighting:** Teal-charcoal shadows, restrained amber Beacon light.
- **Reference assets:**
  - `uploads/enemy-protest-organiser.jpg`
  - `uploads/enemy-disillusioned-student-radical.jpg`
  - `uploads/enemy-rigid-union-official.jpg`
  - `uploads/enemy-weary-agitator.jpg`

## Integration Notes

1. Enemy faction classes are **separate** from the Ally (good guy) classes. Both
   factions cover all four combat roles so players can form a balanced party on
   either side.
2. **Silence rule** applies to every Enemy class (same as Ally classes): main
   weapon + skill 1 are **NEVER** locked; only skills 2 and 3 lock for 2.0s,
   telegraphed/dodgeable, potion cleanses, 3s grace after.
3. The Enemy faction uses **Support/Controller** instead of a direct Healer — this
   adds tactical variety and differentiates from the Allies. The Union Official's
   collective buffs/debuffs provide sustain indirectly.
4. **Stats mirror the Ally classes exactly** (Tank=Breakwater, Gadget
   DPS=Boffin, Melee Striker=Scrapper, Support/Controller=Medic stats) for faction
   parity.
5. Concept art for all 4 Enemy characters extracted from
   `uploads/enemy-faction-concept-art.html` and saved as JPEGs in `uploads/`. For
   Wave 2 CP22–40 integration, re-export as PNGs into the
   `concept-art/socialist-enemies/` directory per the HTML footer note.
6. **Status:** Concept art complete (4/4 on disk). Role assignments researched and
   documented. Ready for Wave 2 swarm to build Enemy faction class definitions.

## Sources

- `uploads/enemy-faction-concept-art.html` (4-card enemy-faction concept page)
- `uploads/roster.json` (54-entry roster, 6 tiers)
- `crusade-britain-v92-frontend.html` (`CB18.classes` — Ally class stats and roles)
- `docs/CLASS_DESIGN.md` (Ally class design: Tank/Gadget DPS/Melee Striker/Healer
  structure, Silence rule)
- Standard RPG combat role conventions: Tank / Healer / DPS / Striker / Controller
  (balanced party needs damage output, healing/sustain, lockdown/control)
