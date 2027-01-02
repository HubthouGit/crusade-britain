# Crusade Britain — Class Weapons & Modern Armour

**Status:** Design proposal for Neil, 2026-12-30. £0, canon locked, no game
files edited, nothing hosted.
**Inputs:** `CLASS_DESIGN.md` (approved roster/numbers), `MODELLING_WEAPONS.md`
(mesh budgets/sockets), `GRAPHICS_BIBLE.md` (palette), `RULES.md` (silence
fairness, phone budgets), Neil's locked class looks.
**Neil's brief:** work out what each class uses as weapons and as modern-day
armour; it must match what they are — paramedic kits for the medic, suit and
cap for the tank/bouncer, and so on.

> **One-line verdict:** nobody wears plate armour. "Armour" in Crusade
> Britain is modern British work kit that protects you because it is your
> job: a door supervisor's stab vest under his suit, a paramedic's hi-vis
> and trauma kit, a boffin's workshop PPE, a scrapper's wraps and trainers.
> Every weapon is a recognisable modern object first and a game weapon
> second. If a stranger at phone size cannot name the job from the
> silhouette, the design has failed.

---

## 1. Rules every class obeys

1. **Identity before stats.** Kit must be explainable in one sentence:
   "he holds doors", "she patches people up", "he built it in a shed",
   "he boxed and grafted". No military cosplay, no knight plate, no
   sci-fi exosuits, no brand logos (no NHS, SIA, police or product marks —
   generic shapes and invented labels only).
2. **Silence fairness is untouched.** Main weapon + skill 1 are never
   locked; only skills 2–3 lock for 2.0s, dodgeable, potion cleanses.
   Armour passives are never disabled by silence. No set bonus, upgrade
   or progression step may require skills 2–3, and no armour may slow
   the hero below the silence traction/dodge floor (wet street, shingle,
   heavy vest — the 0.9s telegraph ring stays escapable, always).
3. **Armour is protection you can see, not a second health bar.**
   Armour tiers grant small, capped mitigation/barrier (§6) and mostly
   change the silhouette. Heavy-looking kit must not make the hero feel
   heavy: top speed, dash and dodge are class identity, not gear taxes.
4. **Rounded, true-metre, phone-readable.** 1 unit = 1 metre, bevelled
   forms only (`MODELLING_WEAPONS.md` §3), one accent colour per class
   (amber is Beacon-only; cyan Boffin; green Medic; thin orange shield
   stripe Breakwater; red tape Scrapper). Grey-zone grade desaturates
   kit with the street; freed colour returns to kit with the area.
5. **Solo-clearable, co-op readable.** Every class kills, survives and
   escapes alone. In co-op, weapon + torso kit identify the role at a
   glance across a grey street: shield wall, coil pack, bat diagonal,
   hi-vis + paddles.

## 2. The four kits at a glance

| Class | Job in one line | Main weapon (never locked) | Skill 1 (never locked) | "Armour" (modern kit) | Silhouette tell |
|---|---|---|---|---|---|
| **Breakwater** (tank) | Ex-door supervisor, suit/flat cap/long coat | Harbour shield + baton | Shoulder Check | Stab-resistant vest under suit, bodycam, radio, cut-resistant gloves | Flat cap + long coat + shield wall |
| **Boffin** (gadget DPS) | Science boffin, shed inventor | Arc Rivet Gun (tool, not rifle) | Tesla Kettle (AoE) | Workshop PPE: goggles, ear defenders, canvas apron, tool belt, coil backpack | Goggles up + sparking coil pack |
| **Scrapper** (melee) | Ex-boxer/grafter, jeans + t-shirt | Weighted cricket bat, taped fists | Slip In (dash) | Hand wraps, gumshield case, trainers, knee/ankle supports, taped joints | Bat diagonal + taped fists |
| **Street Medic** (healer) | Night-shift paramedic | Defib paddles + trauma kit | Patch Up (heal) | Hi-vis softshell, cargo trousers, boots, nitrile gloves, medic backpack, head torch | Hi-vis + paddles + green cross-free kit bag |

Numbers stay as approved in `CLASS_DESIGN.md` (v17-tested). This doc adds
*what the kit is, how it looks, and how it upgrades* — it does not rebalance.

---

## 3. The Breakwater — tank / door supervisor

**Locked look (Neil):** the guy in the suit, flat cap and long coat from
his reference pictures. Bouncer energy, played straight: calm, immovable,
"NOT TONIGHT."

### Weapons
- **Main: harbour shield + baton.** Shield 0.62×0.95 m curved harbour-sign
  panel, Beacon flame stencil, thin hi-vis orange edge stripe (the one
  orange exception, for tank readability in grey). Baton 0.55 m tapered —
  dark wood (warm, British) or black composite (door-supervisor); Neil's
  pick, default wood (`MODELLING_WEAPONS.md` §10).
- **Skill 1: Shoulder Check** — body as weapon; shield stays up, coat
  swings. No prop needed, which is why silence can never take it.
- **Skills 2–3 (lockable):** "NOT TONIGHT" taunt (voice + shield plant +
  bodycam light blink — the camera *is* the threat: "you're being
  recorded, mate"), Seawall Sweep (shield cleave).
- **Not for him:** firearms, swords, riot-police kit. He is licensed-door
  staff, not the state. The Mandate has uniforms; the Rota has a suit.

### Armour = door kit
- **Torso:** stab-resistant vest worn *under* the suit jacket/waistcoat —
  visible only as a slightly squared chest and a vest edge at the collar
  when the coat opens. Protection you discover, not plate you display.
  Watch-chain and waistcoat stay (reference look).
- **Head:** flat cap, always. No helmet — the cap is the helmet, socially.
- **Hands:** cut-resistant gloves (dark, close-fitting) for grabbing
  barriers, broken glass, shambler wrists.
- **Belt/back:** radio on shoulder strap, bodycam chest unit (small dark
  box, one amber-free recording dot — use dull red, rationed), torch,
  keys on a retractable reel. Earpiece wire in close-up only.
- **Legs/feet:** suit trousers, polished boots with tread. Long coat is
  weather armour: rain sheds off it, liberation dries it.
- **Passive read:** Sea Wall (−15% damage stationary) = planted stance,
  shield grounded, coat still. The armour *is* the stance.

## 4. The Boffin — gadget DPS / shed inventor

**Locked look:** goggles, gadget gear, too many pockets.

### Weapons (all shed-built, none military)
- **Main: Arc Rivet Gun** — a rivet tool that grew ambitions: chunky
  receiver, rivet drum, teal coil cell, brass and leather. Single-shot,
  range 8, LOS, satisfying thunk. Must read as *tool* in silhouette,
  never as a rifle (no stock, no magazine, short barrel).
- **Skill 1: Tesla Kettle** — thrown/deployed AoE. A kettle. That is
  also a Tesla coil. Played straight.
- **Skills 2–3 (lockable):** Thermite Jam Jars (gingham lid, invented
  label "MIXED FRUIT — DO NOT SHAKE"), Peer Review rails deploying on
  the same rivet gun (not a second gun).
- **Not for him:** laser rifles, drones-as-weapons, military grenades.
  His explosives come in jam jars because that is what the shed had.

### Armour = workshop PPE
- **Head/eyes:** goggles (up on forehead idle, down when skills ready —
  a readable state change), ear defenders around neck, singed flat cap
  optional. Hair/eyebrows: eyebrows are a renewable resource.
- **Torso:** heavy canvas workshop apron over coat, burn marks and
  solder spots in texture; pockets with pens, calipers, spare fuses.
- **Back:** coil backpack — the Charge battery. Cyan cell glow = skills
  ready; cable to rivet gun with a proper sag, never straight.
- **Hands/belt:** one heat glove (kettle hand), tool belt with jam jars
  ×3 visibly depleting, multimeter, tape, cable ties. Trousers tucked
  into boots; knee pads from crawling under things.
- **Passive read:** Improvised (+10% gadget damage below 50% Charge) =
  pack sparks, goggles down, apron smoking slightly. Danger looks fun.

## 5. The Scrapper — melee striker / ex-boxer

**Locked look (Neil):** jeans and t-shirt, modern, hooligan energy kept
likeable — local lad, not a thug caricature.

### Weapons
- **Main: weighted cricket bat + taped fists.** Bat 0.85 m, red tape band
  at the shoulder (his accent), toe cap, ball marks. Fists are the
  finisher and the idle threat: wraps always on.
- **Skill 1: Slip In** — boxing footwork dash. Trainers squeak on wet
  paving; silence never takes his feet.
- **Skills 2–3 (lockable):** Read Him (mark — he has seen the tell),
  Three-Piece (jab-cross-hook with bat/fist mix).
- **Not for him:** knives, knuckledusters, crowbars. He wins fair and
  fast; the Mandate cheats, he doesn't.

### Armour = a fighter's maintenance kit
- **Hands/wrists:** hand wraps (red/white tape), knuckle padding —
  protection for *his* hands, which is the honest armour of boxing.
- **Head:** gumshield in a case on his belt (visible detail, close-up),
  short hair or cap backwards only if Neil approves — default no cap,
  Breakwater owns the cap silhouette.
- **Torso:** t-shirt under open overshirt/hoodie; ribs taped after big
  fights (texture state, not a separate mesh). No vest — his armour is
  not being there when it lands.
- **Legs/feet:** jeans, trainers (grippy, worn), ankle supports, one
  knee brace with a story. Shin tape where the bat rests.
- **Passive read:** Alleywise (speed after dodge/dash) = bounce in the
  idle, wraps tightened animation. He looks warmed up, always.

## 6. The Street Medic — healer / paramedic

**Locked look (Neil):** modern, like someone who does healing.

### Weapons = medical kit, used backwards on shamblers
- **Main: defib paddles + trauma kit.** Paddles oversized enough to read
  at phone size (modern sticky pads are realistic but unreadable —
  paddles stay, `MODELLING_WEAPONS.md` §10). Cable sags to the pack;
  charge dot green. Funny once, then it's just her tool.
- **Skill 1: Patch Up** — dressings, tourniquet, calm voice. Healing is
  the core loop, so silence never locks it. Kit bag opens; green VFX.
- **Skills 2–3 (lockable):** Beacon Barrier (triage screen / thermal
  blanket sheen — protection as care), Defib Overcharge (ranged zap
  that interrupts silence casters: the healer as counterplay).
- **Belt kit (visible):** trauma shears, tourniquet, gloves pouch,
  pen torch, marker for triage tags. Every item says "paramedic"
  without a single logo.
- **Not for her:** syringes-as-weapons, poison, "combat drugs". She
  restarts hearts. Shamblers object. That is the whole joke, told dry.

### Armour = paramedic uniform, Rota-issued
- **Torso:** muted hi-vis softshell jacket (reflective bands dimmed for
  the grey grade — she is visible, not a traffic cone), green-accent
  panels, no NHS branding, invented "ROTA MEDIC" back print at hero
  detail only.
- **Legs/feet:** cargo trousers with knee pockets, safety boots,
  knee pads for kneeling on wet shingle next to people.
- **Hands/head:** nitrile gloves (blue, rationed colour), head torch
  (practical light fake, no extra real light), hair tied back, radio
  on shoulder, bodycam optional shared with Breakwater kit language.
- **Back:** medic backpack — the defib unit, dressings, oxygen-green
  cylinder silhouette (small, capped, never a bomb). Paddles clip to
  its sides when holstered.
- **Passive read:** Steady Hands = kneeling heal pose, gloves snapped
  on. Care is the armour; the hi-vis just gets her there alive.

---

## 7. Progression — kit improves like a life, not a loot ladder

Four tiers per class, earned from people and places (helpers, counties,
Strongholds), never ground from random drops. Each tier changes the
silhouette by **one readable layer** and grants a small capped benefit.
Sidegrades, not power creep: a tier-4 hero is recognisable, not
invincible, and early areas stay fair.

| Tier | Name pattern | Earned from | Visual change | Benefit cap |
|---|---|---|---|---|
| 1 | **Found kit** (start) | Opening / Broken House | As §3–6 base looks; worn, personal | Class base stats |
| 2 | **Rota-issued** | First helper recruited + trust | Armband + one issued piece (vest refit, new apron, fresh wraps, new softshell) | +barrier/mitigation small (see below) |
| 3 | **County kit** | County liberated (Kent, etc.) | Local material/detail: harbour brass, oast-canvas, Stade net-mending twine, dockyard leather | Sidegrade choice A/B per class |
| 4 | **Beacon kit** | Stronghold capstone / late Act | Amber thread/stitch detail (Beacon colour earned, rationed), kit repaired to best self | Capstone passive tweak, still capped |

**Benefit guardrails:**
- Total armour mitigation across all tiers ≤ ~12% equivalent, or
  barrier +≤25 — inside existing balance, tested against v17 numbers.
- No tier changes speed, dash distance, dodge, or silence behaviour.
- Tier 3 sidegrades are choices with trade-offs (e.g. Breakwater:
  heavier shield face vs lighter coat for Shoulder Check cooldown;
  Medic: bigger pack heal vs faster Patch Up) — never both, respec at
  a helper station for scrap, no premium anything. £0 forever.
- Weapons upgrade the same way: baton re-gripped, rivet drum enlarged,
  bat re-taped with county colours, paddles re-cabled. Damage stays in
  the approved bands; upgrades buy feel (hit-stop, sound, VFX) and
  small utility, not a new balance curve.
- Cosmetics earned in freed areas (county colours on wraps/apron/
  armband) are the reward players show off in co-op. No shop.

**Worked examples (one per class, tier 3 county kit):**
- Breakwater (Kent): shield face re-skinned with Dover harbour plate,
  stencil updated; vest refitted by Bet Deal's people.
- Boffin (Kent): apron of oast-house canvas, hop-pocket for fuses,
  kettle terminal in Canterbury brass.
- Scrapper (Hastings): bat re-taped in Stade net twine, trainers
  resoled for shingle — grip story, same stats.
- Street Medic (Kent): softshell with Dungeness lifeboat-station
  reflective pattern, pack reorganised by a retired coxswain.

## 8. Visual & performance budgets

Inherited, not negotiable: **≤60 draw calls, ≤150k visible tris** (Medium/
reference phone), hero 8–12k tris aim 9k including kit + weapon, ≤60 bones, one
1024² character atlas, dynamic resolution. Weapons ledger and sockets:
`MODELLING_WEAPONS.md` §2/§4/§5.

| Item | Aim (LOD0) | Hard cap | Draws |
|---|---:|---:|---|
| Breakwater shield + baton | 1,050 tris | 1,400 | 2 (shield merged to body) |
| Boffin rivet gun (+rails) | 800 (950) | 1,100 | 1 (+pooled kettle/jars) |
| Scrapper bat | 450 | 600 | 1 |
| Medic paddles + cable | 750 | 950 | 2 (paddles merged, cable dynamic) |
| Armour/kit overlay per class (all tiers) | ≤900 tris | 1,200 | **0 extra** — merged into body geometry, tier = swapped merged group |
| Hero total body + kit + weapon | ≤9,000 | 12,000 | ≤3 |

- **Tier swaps are pre-merged groups**, toggled, never per-piece meshes.
  A vest, apron, wraps and hi-vis jacket are texture + silhouette shell,
  not ten draw calls looking for a ledger to blow.
- **LOD1/far:** kit detail collapses to silhouette + accent (cap, coil,
  bat diagonal, hi-vis torso). Potato tier forces LOD1 early; identity
  must survive it — test at Potato, not just Medium.
- **Materials:** shared character atlas; emissive via atlas/vertex
  colour (cyan cell, green charge dot, bodycam dot). No transparency
  in gameplay kit; goggle lenses opaque tinted.
- **Animation:** kit follows existing mocap/procedural clips; coat,
  apron, cable and bat-slung poses checked in idle/run/attack/hurt.
  Grip test per `MODELLING_WEAPONS.md` §4.2. No new bones for kit.
- **Close-up (Talk Screen/class select):** hero-prop versions carry the
  detail (bodycam, triage tags, gauge, watch-chain). Gameplay mesh
  never pays for close-up detail.

## 9. Silence & fairness checklist (every kit change)

- [ ] Main weapon + skill 1 work while silenced, on every tier.
- [ ] Armour passive active while silenced; nothing "turns off".
- [ ] Dodge out of the 0.9s ring still possible in heaviest kit, wet
      street and shingle, every hardware tier.
- [ ] No quest/puzzle/boss requires a tier, sidegrade or skills 2–3.
- [ ] Telegraphs readable against every kit accent (violet silence ring
      vs cyan/green/orange/red kit — screenshot gate, grey + freed).
- [ ] Solo clear with tier-1 kit remains possible in every district.

## 10. Build order

1. **P0:** base kits as merged overlays on rounded bodies (vest-under-suit
   read, apron+coil, wraps+bat, hi-vis+pack) + existing weapon LOD0 set.
   Screenshot gate: four silhouettes named correctly at 740×360, grey.
2. **P1:** tier-2 Rota-issued layer + armband integration; hero props for
   class select/Talk Screen (bodycam, triage tags, gauge, gumshield case).
3. **P2:** county kit variants (Kent first, matching Claude's pack),
   sidegrade choices at helper stations, Beacon-tier amber stitch.
4. **P3:** co-op readability pass at distance/Potato; cosmetics from
   freed areas.

## 11. Decisions for Neil

1. Baton: dark wood (default) vs black composite.
2. Breakwater bodycam/radio: yes (default, modern door kit) or keep him
   purely suit-and-cap?
3. Scrapper head: no cap (default, Breakwater owns cap) vs backwards cap.
4. Medic hi-vis: muted softshell (default) vs brighter classic hi-vis.
5. Boffin apron: canvas workshop apron (default) vs long coat only.
6. Armour benefit style: small mitigation (default) vs barrier-only.
7. County kit colours as co-op cosmetics: yes/no.

*Defaults apply if silent. Nothing here changes canon, balance numbers,
or the silence invariant. Next step if approved: P0 overlay spec into the
next FRONT build; county variants ride the county packs.*
