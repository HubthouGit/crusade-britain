# Crusade Britain — Modern Class Design

**Status:** Proposal for Neil's approval. £0, storyline canon untouched, no game files edited.
**For:** v18 Three.js team drop-in. Neil has final word on names.
**Tone:** Gritty dark, satirical teeth, cinematic, sharp jokes, some seriousness. Ordinary St Leonards locals, nobody anointed, Beacon Flame volunteered for.

## Research in one paragraph

Modern ARPGs keep the tank / healer / DPS / support combination but dress it in the world: Diablo/PoE classes are defined by weapon + resource + fantasy, not generic job titles; gadget/engineer classes (turrets, grenades, deployables) replace the mage in modern settings; melee is split into tank (control space, threat, mitigation) and striker (mobility, crit, burst). Solo viability rule: every class must kill, survive and escape alone — healer/tank get real damage buttons, DPS gets one defensive tool. That is the structure below, re-skinned as modern British locals instead of medieval fantasy.

## Recommended roster (4 classes, same structure as v17)

| Old (v17) | New | Role | One-line fantasy |
|---|---|---|---|
| Crusader | **The Breakwater** | Tank / melee control | Ex-door supervisor who holds the seafront line like the sea wall holds the tide. |
| Beacon Mage | **The Boffin** | Ranged DPS, gadgets | Science boffin who weaponised the shed: rivets, Tesla coils and thermite kettles. |
| Scout | **The Scrapper** | Melee striker | Ex-boxer / grafter, taped fists and a weighted cricket bat, too fast to paperwork. |
| Warden | **The Street Medic** | Healer / support | Night-shift medic with defib paddles; patches people up and restarts hearts — and shamblers, backwards. |

Name options for Neil if any don't land:
- Tank: Breakwater (recommended, seafront identity) / The Bouncer (funnier, clearer) / The Lifeguard
- Boffin: The Boffin (recommended, Neil's word) / The Tinkerer / Dr Gadget (avoid, IP-adjacent)
- Melee: The Scrapper (recommended) / The Boxer / The Grafter
- Healer: Street Medic (recommended) / The Night Nurse / The Carer

Optional 5th class (only if Neil wants it): **The Postie** — ranged support, thrown parcels/letters, route knowledge = party speed buff, "signed-for" marked targets. Not required; 4 keeps co-op roles clean.

## Silence rule (applies to every class, v17 fairness)

- Silence deals **no HP damage**, does not slow movement.
- **Main weapon (attack button) and main ability (skill 1) are NEVER locked.**
- Only **skill 2 and skill 3** lock, for 2.0s, telegraphed/dodgeable, potion cleanses, 3s grace after.
- Design consequence: every class's core loop lives on attack + skill 1; skills 2–3 are power/utility, never survival-critical.

---

## 1. THE BREAKWATER — Tank

- **Fantasy:** The sea wall in human form. Enemies break on him; the street behind him stays standing.
- **Main weapon:** Harbour shield + baton. Attack: shield-edge strike, range 2.4, dmg 18, 0.38s.
- **Main ability (skill 1, silence-immune): Shoulder Check** — AoE ring r3.5, dmg 28, interrupts enemy attacks (their atk timer +1.2s). Cost 18 MP, CD 3.5s.
- **Skill 2 (lockable): "NOT TONIGHT"** — taunt pulse r7, dmg 14, pulls enemies 15% toward him, threat +200% for 4s. Cost 22, CD 4.2s. (The bouncer line writes itself; satire stays dry.)
- **Skill 3 (lockable): Seawall Sweep** — cleave r3.2, dmg 24, knockback. Cost 20, CD 3.8s.
- **Passive: Sea Wall** — −15% damage taken while stationary 1s+; barrier gains +50% effectiveness.
- **Weakness:** Slow, low ranged answer; hecklers/officials must be walked down.
- **Co-op synergy:** Taunt groups enemies for Boffin AoE; Medic barrier on Breakwater is the party's anchor.
- **Stats (unchanged from Crusader):** HP 180, MP 50, DMG 18, Speed 1.0, Crit 8%. Colour #c44 → keep, or hi-vis orange #e86a17 (modern, reads at distance). Icon 🛡.
- **Look:** Long coat, flat cap, shield like a harbour sign / riot shield with Beacon flame stencilled. No armour, no knight.

## 2. THE BOFFIN — Science gadget DPS (replaces Mage)

- **Fantasy:** "I have a shed, a soldering iron, and no respect for the Mandate's health and safety form."
- **Resource:** MP renamed **Charge** in UI for this class only (same pool mechanically). Regen +20% vs others; gadgets are hungry.
- **Main weapon (silence-immune): Arc Rivet Gun** — single-shot precision gadget. Range 8, LOS required, dmg 16, 0.5s, small arc crackle. This is the amazing single-shot: one rivet, one shambler, satisfying thunk. Never locked, no MP cost.
- **Main ability (skill 1, silence-immune): Tesla Kettle** — deploy/throw AoE gadget: r5.5 electric nova, dmg 32, brief stagger. Cost 25 Charge, CD 3.5s. The AoE half of Neil's brief, always available.
- **Skill 2 (lockable): Thermite Jam Jars** — lobbed AoE r7, dmg 20 + burn 4/s for 3s, lights wet ground. Cost 30, CD 4.2s.
- **Skill 3 (lockable): Rail Rivet — "Peer Review"** — single-target rail shot, range 8, LOS, dmg 48, pierces first target to hit one behind for 50%. Cost 15, CD 3.8s. No MP/CD consumed on whiff/out-of-range (v17 rule).
- **Passive: Improvised** — +10% gadget damage when below 50% Charge ("running on fumes and spite"); skill kills refund 5 Charge.
- **Weakness:** Lowest HP, slow; silence hurts most (locks both big gadgets) — but rivet gun + Tesla Kettle keep him fighting, per Neil's rule.
- **Co-op synergy:** Breakwater taunt → Tesla Kettle/Thermite; Scrapper mark → Rail Rivet crits; Medic barrier covers his reload windows.
- **Stats (unchanged from Mage):** HP 110, MP/Charge 120, DMG 12 base (weapon dmg 16 as above), Speed 0.95, Crit 8%. Colour #a6f → electric cyan #35d3ff. Icon 🔧 or ⚡ (recommend ⚡ HUD, 🔧 class card).
- **Look:** Goggles up on forehead, tool belt, coat with too many pockets, backpack coil that sparks when skills ready. British humour in item names (Tesla Kettle, Thermite Jam Jars, Peer Review), never clownish in delivery.
- **Audio identity:** Coil whine rising on Tesla Kettle, rivet thunk + arc snap, kettle whistle on Thermite throw (one dry joke, then business).

## 3. THE SCRAPPER — Modern melee striker

- **Fantasy:** Not a knight. A local who boxed, grafted, and learned every alley in St Leonards the hard way.
- **Main weapon:** Weighted cricket bat (or taped fists + bat finisher). Attack range 2.4, dmg 15, fast 0.32s, crit 18%.
- **Main ability (skill 1, silence-immune): Slip In** — collision-safe dash 3.5 toward target (range cap 6.5), dmg 22 on arrival. Cost 18, CD 2.2s. Mobility is identity, so silence never takes it.
- **Skill 2 (lockable): Read Him** — mark: crit chance 55% for 4s. Cost 22, CD 4.2s.
- **Skill 3 (lockable): Three-Piece** — flurry 3×10 dmg, range 2.6. Cost 20, CD 2.8s. (Boxing combination, not a spell.)
- **Passive: Alleywise** — +15% speed within 2s of dodging/dashing; crits refund 4 MP.
- **Weakness:** Fragile if surrounded; no AoE worth mentioning; silence locks his burst window (mark+flurry), leaving dash-and-bat.
- **Co-op synergy:** Marks targets for Boffin Rail Rivet; dashes to hecklers/officials the Breakwater can't reach; Medic keeps him in the fight.
- **Stats (unchanged from Scout):** HP 130, MP 70, DMG 15, Speed 1.25, Crit 18%. Colour #4c8 keep. Icon 🥊 (class card) / 🗡→🏏 HUD skill 3.
- **Look:** Flat cap, long coat open, taped hands, bat over shoulder. Fits Neil's reference mood (gritty coat/cap) without copying any likeness.

## 4. THE STREET MEDIC — Healer / support

- **Fantasy:** Night-shift medic who decided the correct response to the Mandate was triage and defiance.
- **Main weapon:** Defib paddles. Attack range 2.4, dmg 13, zap + stagger chance. Funny once, then it's just her/his tool.
- **Main ability (skill 1, silence-immune): Patch Up** — heal 45 (self solo; lowest-HP ally in co-op range 7). Cost 18, CD 3.5s. Healing is the core loop, so silence never locks it. No cost at full HP.
- **Skill 2 (lockable): Beacon Barrier** — barrier 60 on self/ally, absorbs before HP. Cost 22, CD 4.2s. No cost if barrier already full.
- **Skill 3 (lockable): Defib Overcharge** — ranged zap, range 7, LOS, dmg 36, interrupts casters (cancels silence telegraph — healer as counterplay). Cost 20, CD 3.8s.
- **Passive: Steady Hands** — healing +15% on targets below 35% HP; potion cleanses also grant 2s speed +10%.
- **Weakness:** Lowest burst; solo clear speed slowest (but never helpless: paddles + overcharge).
- **Co-op synergy:** Barrier on Breakwater, Patch Up on Scrapper, Overcharge interrupts silence casters protecting Boffin.
- **Stats (unchanged from Warden):** HP 150, MP 90, DMG 13, Speed 1.0, Crit 8%. Colour #4af keep, or NHS-blue accent. Icon 💚 / class card 🚑.
- **Look:** Hi-vis vest over coat, medic bag, head torch. Modern, readable, British.

---

## Implementation spec for v18 team (drop-in)

Keep internal IDs for save compatibility; change display names/labels only:

```js
const CLASSES={
  crusader:{name:"The Breakwater", hp:180,mp:50, dmg:18,speed:1,   crit:.08,color:"#e86a17",icon:"🛡",
    skills:["shoulderCheck","notTonight","seawallSweep"],
    skillLabels:["Shoulder Check","NOT TONIGHT","Seawall Sweep"], skillIcons:["🛡","💢","🌊"]},
  mage:{name:"The Boffin", hp:110,mp:120,dmg:12,speed:.95,crit:.08,color:"#35d3ff",icon:"🔧",
    resource:"Charge",
    skills:["teslaKettle","thermiteJars","railRivet"],
    skillLabels:["Tesla Kettle","Thermite Jam Jars","Peer Review"], skillIcons:["⚡","🫙","🎯"]},
  scout:{name:"The Scrapper", hp:130,mp:70, dmg:15,speed:1.25,crit:.18,color:"#4c8",icon:"🥊",
    skills:["slipIn","readHim","threePiece"],
    skillLabels:["Slip In","Read Him","Three-Piece"], skillIcons:["💨","👁","🏏"]},
  warden:{name:"The Street Medic", hp:150,mp:90, dmg:13,speed:1, crit:.08,color:"#4af",icon:"🚑",
    skills:["patchUp","beaconBarrier","defibOvercharge"],
    skillLabels:["Patch Up","Beacon Barrier","Defib Overcharge"], skillIcons:["💚","🔵","⚡"]}
};
```

Numbers = v17 numbers (balance already tested): skill1 cost 18 (Boffin 25) CD 3.5 (Scrapper 2.2); skill2 cost 22 (Boffin 30) CD 4.2; skill3 cost 20 (Boffin 15) CD 3.8 (Scrapper 2.8); ranges/LOS as v17 (Boffin 8, Medic 7, Scrapper dash 6.5/flurry 2.6, melee 2.4). Only new mechanics: Boffin main weapon becomes ranged single-shot (range 8, LOS, dmg 16, 0.5s, no MP) instead of mage 3.2 melee-ish attack; Medic Overcharge interrupts telegraphs; passives as listed (all simple multipliers/timers).

Class-select card text:
- 🛡 The Breakwater — "Tank. Holds the line. Shield, baton, no nonsense."
- 🔧 The Boffin — "Gadget DPS. Rivet gun, Tesla kettle, thermite jam jars."
- 🥊 The Scrapper — "Melee striker. Cricket bat, crits, alley speed."
- 🚑 The Street Medic — "Healer. Patch up, barrier, defib overcharge."

## Decisions for Neil

1. Names: Breakwater / Boffin / Scrapper / Street Medic — or swap any for the options above?
2. Boffin main weapon: Arc Rivet Gun single-shot (recommended) — or AoE-first with single-shot as skill 3 only?
3. Scrapper weapon: weighted cricket bat (recommended, British, readable) vs taped fists only vs crowbar?
4. Optional 5th class The Postie — now, later, or never?
