# Crusade Britain v19 — Quest Spec: Dot's Bell → Form 27B → The Queue

For the v19 implementer. Neil is boss, final word; £0; canon locked;
nothing published; this spec edits no game files. Sources:
`STORYLINE_BREAKDOWN.md`, `ACT1_QUESTS.md`, `OPENING_SCENE.md`,
`TEAM_BRIEF.md`; coordinates from `V18_ZONE1_LAYOUT.md` (metres,
x east, z south, origin Warrior Square west street at bandstand height).

**Purpose:** prove quest/helper plumbing in Zone 1 St Leonards, in this
locked order, before Act I Q1–Q6. Talk → fetch → return; an official
defects; a non-combat walk-out. **No step requires skills 2–3** (or
skill 1): every step is completable with movement, interact, main
weapon and potion only, by every class, solo. Silence fairness holds
throughout: 0 HP, main weapon + skill 1 never locked, skills 2–3 only,
dodgeable telegraph, potion cleanse.

**Canon note (flagged, not decided):** canon rescues Dot in the Old
Town (Q1) and puts Dot's Bell at the harbour. For the Zone 1 plumbing
proof Dot is met at Warrior Square and the bell is on the promenade.
This is a build adaptation for Neil to approve or move later — it does
not rewrite canon, and the chain still ends pointing east to the Old
Town / West Hill.

## 0. Shared plumbing (build once, all three quests use it)

- **Quest state:** `locked → available → active(step n) → complete`.
  One active main quest at a time; chain order is hard-gated by
  prerequisite. Save persists `{questId, step, flags}`; death/respawn
  at Broken House (-61,-20.5) keeps step and quest items.
- **Markers:** one gold diamond + distance over the current objective;
  `!` over quest giver when available, `?` when turn-in ready. Marker
  always points at the *step* target below, never at a kill count.
- **Dialogue:** lines queue and append, never overwrite; dialogue
  pauses combat (pause stack). Max 3 lines per beat, each ≤ ~75 chars,
  phone-readable. Skippable, re-talkable for a one-line reminder.
- **NPCs:** Dot, the Binder and the Compliant are non-targetable and
  take no damage. Quest items are flagged: cannot drop, sell or lose.
- **Artefacts are earned** at the named step only — never auto-granted
  on zone entry.
- **Liberation:** Zone 1 has three sub-areas, each GREY → CONTESTED →
  FREED independently, colour/lamps/lit windows returning to that
  sub-area only (0..1 value each, persisted):
  `z1_home` (Norman Rd west + Mercatoria + Broken House),
  `z1_junction` (Grand Parade × London Road + promenade east),
  `z1_square` (Warrior Square + Grand Parade west/centre).
  The next area always stays grey: London Road north gate and the
  east Pier gate remain locked and grey after this chain.
- **Rewards** use existing economy only (gold/potions/heal); no XP
  system is invented here.

---

## 1. `z1_q01_dots_bell` — Dot's Bell

Teaches: talk → fetch → return; first helper recruited and settled.

**Prerequisite:** prologue done (Broken House hearth lit / Beacon
brazier at (-58.5,-20.8) active). **Giver:** Dot Dover.

| Step | Objective (HUD text) | Marker / location | Completion |
|---|---|---|---|
| 1 | Talk to Dot Dover | Dot at Warrior Square bandstand steps (30, 8.5), oar in hand; square shamblers E6–E9 dormant at lawn corners until talked to, then scatter to railings (no kill required) | Dialogue beat A |
| 2 | Recover Dot's bell from the promenade | Bell interactable (64, 55) on promenade by Bottle Alley arches (z=57 line); 2 quest shamblers (60,53), (68,53); 3 non-hostile Compliant queuing facing the sea at (56–59, 54) — foreshadow, not targetable; hecklers E13/E14 disabled during this step | Interact bell → item `dots_bell` |
| 3 | Return the bell to Dot | Dot has gone ahead to secure the Broken House: marker at front gate (-61,-20.5), Norman Road. Mercatoria stall blockage C16 opens on bell pickup, arming ambush E4/E5 (-47,6), (-47,16) — fight, lure or run past; shortcut is the intended return (Grand Parade → Mercatoria → Norman Rd) | Dialogue beat B at gate |

**Dialogue — Dot** (dry, warm, fisher; bell beat is serious, no joke
on the wound):

- A1: "Oi. Whoever lit that lamp — lend a hand, then!"
- A2: "Mags Rye's flame. She kept that hidden eleven years."
- A3: "No pressure, love. Name's Dot Dover. Mind the oar."
- A4: "My husband's boat bell's on the promenade. Bottle Alley end."
- A5: "Fetch it back and I'll see your roof doesn't leak on you."
- Reminder: "Promenade, love. East end. Mind the queue — they mind you."
- B1: "That's his bell. Still sounds like weather coming."
- B2: "Right. I'll settle here, keep the hearth, cook what you catch."
- B3: "One house, one street. Then we talk about that hill."

**Rewards / unlocks on complete:**
- **Helper recruited: Dot Dover** settles at the Broken House front
  garden (-56,-20.5), stationed there permanently. Services (interact,
  no skill needed): *Cook* — 1 raw fish/scrap ration → 1 potion
  (stub until fishing lands; flag `unlock_fishing_cooking=true`,
  boat travel flagged for later, per canon); *Ring the bell* —
  reveals loot markers in FREED sub-areas for 60 s; small heal on a
  60 s cooldown. She chose to join; she is never "collected".
- Bell hung by the Broken House door (visible prop, rings softly when
  a sub-area is freed; she rings it again in Act IV — set flag
  `dot_bell_hung=true`).
- 30 gold, +1 potion.
- **Liberation:** `z1_home` → FREED. Colour returns to Norman Road
  west, Mercatoria and the Broken House only. Warrior Square and the
  junction stay grey.

## 2. `z1_q02_form_27b` — Form 27B

Teaches: officials can turn; silence counterplay; artefact earned.
Spelling is canon **Form 27B** (no hyphen).

**Prerequisite:** `z1_q01_dots_bell` complete. **Giver:** the Binder
from the opening scene ("Form 27B. Unregistered combustion…"),
returned — now defecting from his own paperwork. He is non-hostile;
the v18 silence official E12 does not spawn while this quest is
available/active (the Binder replaces him at the same spot).

| Step | Objective (HUD text) | Marker / location | Completion |
|---|---|---|---|
| 1 | Talk to the official at the junction | Binder at Grand Parade × London Road wide junction (58, 42), inside the prop-free 12×12 m dodge ring; escort shamblers E10/E11 at (54,32), (62,32) hostile — fight, lure or run past, no kill required | Dialogue beat A |
| 2 | Survive the stamp (silence tutorial) | Scripted once: Binder panics and stamps — silence telegraph ring on hero's position, 0.9 s wind-up, wide junction, fully dodgeable. Objective completes by **any** of: leaving the ring (`SILENCE DODGED`), potion cleanse, or enduring it and hitting the training postbox L7 (50.5,37.5) with main weapon/skill 1 while silenced. No fail state; re-triggers after 8 s if ignored | Any path; floater confirms main weapon still works |
| 3 | Fetch his stamped copy from the postbox | Postbox L7 (50.5, 37.5), NW corner of junction, outside dodge ring | Interact → item `form_27b_copy` |
| 4 | Return the copy to the Binder | Binder (58,42); he stamps it VOID, defects, walks to Grand Parade bus stop save point L6 (0,37.5) and stays there as informant (one-line hints, future checkpoint contact). Not a recruited helper | Dialogue beat B |

**Dialogue:**

- Binder A1: "Form 27B. Unregistered combustion. Sign here, here, and—"
- Binder A2: "Wait. You're the house. The lamp. Please don't—"
- Binder A3: "I've filed myself. Three copies. They'll process me."
- Binder A4: "My stamped copy's in the postbox. Get it, and I'm out."
- Dot (on accept, at Broken House): "An official begging? Hear him out, love."
- Dot: "Paperwork's only scary till someone stamps it VOID."
- Binder B1: "VOID. There. First honest stamp of my career."
- Binder B2: "Take it. Show it to my lot. They'll hesitate. I would."
- Dot (on complete): "One of theirs, turned. That's new, that is."

**Rewards / unlocks on complete:**
- **Artefact earned: Form 27B (Stamped VOID)** — granted at step 4
  only. Passive, no skill slot: officials/hecklers aggro radius
  halved unless attacked first; silence telegraph wind-up +0.3 s
  (more dodgeable, never less fair); counts as the compliance-pass
  key for future official gates. Codex entry: "Application to Resist."
- 40 gold, +1 potion (cleanse lesson refunded).
- **Liberation:** `z1_junction` → FREED. Colour returns to the
  junction, London Road south and promenade east only. London Road
  north gate stays grey and locked.

## 3. `z1_q03_the_queue` — The Queue

Teaches: non-combat completion; brazier chain; the seriousness beat.
Some wake up. Some don't. No taunts, no jokes on the taken; the
Compliant never taunt and are never mocked.

**Prerequisite:** `z1_q02_form_27b` complete. **Giver:** Dot Dover
(at Broken House, or re-talk anywhere she is stationed).

| Step | Objective (HUD text) | Marker / location | Completion |
|---|---|---|---|
| 1 | Talk to Dot | Dot, Broken House gate (-61,-20.5) | Dialogue beat A |
| 2 | Light the brazier chain to Warrior Square | 3 braziers, in order, interact each (carried fragment): B-a Grand Parade north pavement (0,38) by bus stop L6; B-b Warrior Square south entrance (30,36); B-c bandstand steps (30,8.5), beside heal point L5. Lighting B-c scatters any remaining square shamblers E6–E9 to the railings, dormant | All 3 lit; each stays lit, warm light radius ~6 m |
| 3 | Walk the queue out of the fog | 6 Compliant (`compliant_1..6`) queuing at the Grand Parade bus stop / shuttered frontage, x -4…4, z 38, facing north. Interact queue head: group follows hero as one escort unit (breadcrumb waypoints (15,38) → (30,38) → (30,24) → bandstand (30,10)); pauses if hero >12 m away, resumes on return; no timer, no fail, no combat required — nearby enemies stay leashed/dormant during escort | All 6 reach bandstand |
| 4 | Talk to Dot at the bandstand | Dot walks up during step 3 (fade-in at south entrance when escort starts, waits at (27,10)) | Dialogue beat B; outcomes resolve |

**Outcomes (scripted, predetermined):** 4 of the 6 wake at the
bandstand — colour returns to them, they thank Dot by name and walk
west toward the Broken House (despawn at Mercatoria mouth; counted as
settled townsfolk, `townsfolk_settled += 4`). 2 do not wake: they sit
on the bandstand steps, still grey, non-hostile, revisit line only:
"…next bus. Next bus…" They are not punished, farmed or joked about;
a later Priya York beat may revisit them (flag
`queue_unwoken=2`).

**Dialogue — Dot:**

- A1: "There's a queue at the bus stop, love. Been there since the fog."
- A2: "No fighting. Light the braziers, walk them out slow."
- A3: "Some wake up. Some don't. We walk them out anyway."
- Reminder: "Braziers first, then the queue. Slow and steady."
- B1 (waking): "There you are. Kettle's on at mine. Follow the lamps."
- B2 (unwoken, quiet): "Not today, then. We'll leave the light on."
- B3: "One street restored. Hear that? That's us, that is."

**Rewards / unlocks on complete:**
- 50 gold, +2 potions, bandstand heal point L5 permanently active.
- **Liberation:** `z1_square` → FREED; with all three sub-areas freed,
  Zone 1 reads **"One street restored."** Colour/lamps/lit windows
  across Norman Road, Mercatoria, Warrior Square, Grand Parade and
  promenade; safe spawns off in freed areas; Dot's station and the
  Binder's bus stop become the street's two anchor NPCs. East Pier
  gate and London Road north stay grey — the next grey area is
  visible, per the core loop.
- **Next-quest hook:** Dot points east: Old Town, the oar, West Hill
  Beacon (canon Act I Q1/Q2) — unlock flag only, not built in v19
  unless Neil orders it.

---

## 4. Implementation checklist

- [ ] Quest data table with IDs above; step targets as coordinates;
      single active marker; `!`/`?` giver icons.
- [ ] Dialogue queue appends, never overwrites; pause stack holds
      combat/timers under dialogue.
- [ ] Dot/Binder/Compliant non-targetable; escort unit pathing via
      waypoints only (no full pathfinding needed in Zone 1).
- [ ] E12 suppressed during Form 27B; E13/E14 disabled during bell
      fetch; E6–E9 dormant/scatter rules per quest; alive cap ~8 kept.
- [ ] Silence tutorial: all three completion paths tested; 0 HP loss;
      main weapon + skill 1 work silenced; potion cleanse works;
      **no step in any quest checks skills 2–3**.
- [ ] Artefact `form_27b_void` granted only at Q02 step 4; effects
      passive; codex entry added.
- [ ] Liberation sub-areas free independently, colour only where
      freed, persisted in save; gates east/north stay grey/locked.
- [ ] Save/load mid-step for each quest; death keeps step + items;
      re-talk reminders work; quest items cannot be dropped/sold.
- [ ] Phone pass: dialogue readable at 360 px landscape, marker
      legible in fog, escort pause/resume forgiving with joystick.

## 5. Open for Neil (not decided here)

1. Dot met at Warrior Square / bell on promenade (Zone 1 proof) vs
   holding both for canon Old Town/harbour in Q1.
2. Binder as the defecting official (opening-scene callback) vs a new
   named official later.
3. Form 27B artefact effects (aggro halved, +0.3 s wind-up, gate key)
   — keep, retune, or make it gate-key only.
4. The 2 unwoken staying at the bandstand until Priya — keep as the
   standing reminder, or resolve sooner.
