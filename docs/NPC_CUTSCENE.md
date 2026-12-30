# Crusade Britain — NPC Cutscene Screen ("Talk Screen")

**Status:** Design spec, £0. No game files edited by this document.
**Origin:** Neil's idea (2026-12-30): interacting with good/main NPCs —
especially quest characters — should go into a cut screen for the duration
of the interaction, the player chooses the direction of the conversation,
then it fades back into the world. Follow-ups from Neil: the mechanics
must work properly, the screen must be decluttered, there must be answer
choices, lore team input required, and all of it must also work with the
real world (entering/exiting cleanly, no broken states).

**Companion docs:** `CAMERA_HUD_PHONE.md` (HUD ≤15%, phone, pause owner),
`V19_QUEST_SPEC.md` (quest plumbing, dialogue queue), `LOCAL_VOICE_LANDMARKS.md`
(voice rules), `GRAPHICS_BIBLE.md` (grade/palette), `WORLD_SCALE.md`
(true-metre people), `AUDIO_DESIGN.md` (captions, ducking).

---

## 0. Verdicts first (mechanics / QA / lore)

### Mechanics verdict — YES, with a hard boundary
A dedicated Talk Screen is the right call for main NPCs. It solves real
problems we already have: dialogue boxes fighting the joystick, quest text
competing with combat HUD, and main characters reading as tiny figures with
a speech bubble. **But it must be a presentation layer over the existing
quest/dialogue data, not a second dialogue system.** One data format, two
renderers (in-world bubble for minor NPCs, Talk Screen for main ones).
If we build two systems, every quest gets written twice and they will drift.

### QA verdict — YES, if pause ownership is absolute
The v15/v17 pause-stack bug (closing shop/codex unpausing combat under
dialogue) is the exact failure this feature could reintroduce. The Talk
Screen must be a **single pause owner** in the same stack as the phone:
one owner at a time, entering freezes enemies/timers/silence countdown,
exiting restores exactly the state that was frozen. No enemy may damage,
move, cast, or expire a telegraph while the Talk Screen is up. If that
contract holds, QA signs off. Test gates in §11.

### Lore verdict — YES, this is where the game’s heart lives
The storyline’s thesis is volunteering, neighbours, and colour returning
place by place. That lands in faces and voices, not in floating text.
Main helpers (Dot, Sal, Priya, Ken, Finn, Ruth, Jess, Tomos, Mags in
flashback/recording beats) deserve a screen where their local voice,
their place, and the choice the player makes are the whole frame.
Lore conditions: serious beats stay plain (no jokes, no taunts), dialect
stays in word choice not phonetic spelling, and choices must never make
the hero cruel to a helper — the hero volunteered; the fantasy is decency
with teeth, aimed at the Mandate, not at neighbours.

### Recommendation (the short version for Neil)
**Build it. Four tiers of conversation, one system** (boss tier added by
Neil 2026-12-30: low-level enemies get no cutscenes; mini/big bosses get a
cutscene before any action starts):
1. **Talk Screen** (full cutscene) — main helpers, quest accept/turn-in,
   recruitment, story beats, named story confrontations (mayor argument,
   Form 27B caseworker), choices that matter.
2. **Boss intro** (full cutscene, pre-fight) — mini-bosses and big bosses
   only, before any action: face-off, boss lines, hero answers, Skip to
   fight, 1s grace, then combat (§1.5). Never mid-fight.
3. **In-world bubble** — minor NPCs, reminders, shop/station flavour,
   one-liners. No fade, no pause beyond the existing dialogue pause.
4. **Bark** — floating one-liner, no interaction (queue murmur, freed
   neighbours, combat taunts per approved tiering). **All low-level enemy
   NPCs live here and only here — no cutscene, ever.**

v23/v24: Talk Screen shell + Dot's Bell converted as the proof. Everything
else follows the same template.

---

## 1. When it triggers — main vs minor

### 1.1 Talk Screen triggers (full cutscene)
- First meeting / recruitment of a named helper.
- Quest accept and quest turn-in for main-chain quests
  (Dot's Bell → Form 27B → The Queue and successors).
- Any dialogue node containing a **choice with a consequence**
  (direction, order, who to help first, artefact use, mayor arguments).
- Story beats: liberation aftermath with the helper, act transitions,
  Prime Mandator / mayor confrontations (villains get the screen too —
  same system, colder grade; see §4.4).
- Returning to a helper after a major world change (their area freed,
  new helper recruited) — one short scene, then back to reminders.

### 1.2 In-world bubble (no cutscene)
- Re-talk reminders ("Bell's by Bottle Alley, love. Mind the steps.").
- Minor NPCs: freed neighbours, market stallholders, queue members.
- Station/shop interactions (Dot's stall, workbench) — these are menus,
  not conversations; keep them fast. Optional one-line greeting bubble.
- Repeatable flavour after a Talk Screen has played.

### 1.3 Never triggers
- **For low-level enemy NPCs** (shambler, heckler, generic official/
  enforcer, zombie trash): bark only, straight to action (Neil 2026-12-30).
  Validator rejects any scene whose tier is `low-enemy`/`minor`.
- **Mid-fight for bosses:** boss cutscene is pre-fight intro only (§1.5);
  phase changes use in-world barks, never a scene interrupting combat or
  a live silence telegraph.
- During active combat with a live telegraph (see §8.2 — interact is
  blocked or deferred, never a death sentence).
- For pickups, signs, doors, barricades, destructibles.
- Twice for the same beat: every Talk Screen beat has an ID and a
  `seen` flag in the save. Replays only via phone Codex/Helpers
  ("Reminisce") if we add it later — never forced.

### 1.4 Trigger mechanics (real-world side)
- Player walks into interact range (existing interact pill appears:
  `💬 Talk to Dot Dover`), taps interact / presses `E`.
- Hero and NPC **stop and face each other** in the world first (0.3s),
  *then* fade. The world moment sells the transition; skipping it makes
  the fade feel like a loading screen.
- If the NPC is moving (escort, walking to station), they stop, turn,
  and their movement state is stored and resumed on exit.
- Trigger is data-driven: dialogue node carries
  `presentation: "talk" | "boss-intro" | "bubble" | "bark"` plus `tier: "ally" | "named-story" | "mini-boss" | "big-boss" | "low-enemy" | "minor"` (tier decides presentation; validator-enforced). Default by NPC tier,
  overridable per beat. No hardcoded NPC checks in quest code.

### 1.5 Boss intro cutscene — mini/big bosses, before any action (Neil 2026-12-30)
- **Who:** mini-bosses (Queue Warden, Castle Binder, Deputy Registrar,
  Stronghold bosses) and big bosses (mayor-as-boss, Prime Mandator finale).
  Nobody else on the enemy side. Low-level enemies: §1.3, bark only.
- **When:** arena entry / aggro threshold, *before* boss, adds, projectiles
  or telegraphs act. Face-off in world, fade/letterbox, boss 2 lines
  (weaponised endearment allowed per ENDEARMENT_DIALOGUE §3A; Mandator
  none), hero spoken answer choices (argument/flavour only), reaction,
  fade back, **1s grace**, boss bar/tracker appear, fight starts.
- **Skip to fight** always visible, zero disadvantage: identical arena
  state/positions/HP/cooldowns watched or skipped. Seen-flag per boss;
  wipe/retry repeats offer instant skip.
- **Fairness:** single pause owner; no damage/summons/silence countdown or
  telegraph runs during intro; intro never casts Silence or pre-telegraphs
  it. After exit the silence invariant is exactly as always (0 HP loss,
  main weapon + skill 1 + movement + potion always work, skills 2–3 lock
  2.0s, 0.9s honest dodgeable ring). Choices never buff/debuff/gate.
- **Data:** `tier:'mini-boss'|'big-boss', presentation:'boss-intro',
  phase:'pre-fight', skippable:true, graceMs>=1000` — validator-enforced in
  prototype `CBDialogue.validateScene`; proof scenes Queue Warden / Castle
  Binder / Prime Mandator in `slice/endearment-dialogue-overlay.js`.

---

## 2. The screen — layout (phone landscape, decluttered)

Design target: 740×360 and 915×412 landscape. The Talk Screen replaces
the HUD entirely — joystick, dock, minimap, bars all hide. Declutter is
the point: **one face, one voice, one choice at a time.**

```
┌────────────────────────────────────────────────────────────┐
│  [place stamp: WARRIOR SQUARE · GREY]            [Skip ⏭] │
│                                                            │
│        NPC portrait/figure        Hero figure              │
│        (left, large, lit)         (right, smaller,         │
│                                    back-three-quarter)     │
│                                                            │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ DOT DOVER                                            │  │
│  │ "Bell's been silent since the fog, love."            │  │
│  │                                            [Tap ▸]   │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────┘
```

### 2.1 Composition rules
- **Background:** the actual place, not a void. Two implementation
  options (§10): (a) live 3D camera move in-world — preferred, cheapest,
  keeps day/night/liberation state true; (b) painted/procedural backdrop
  per zone. Either way the landmark must be recognisable behind them
  (bandstand, Bottle Alley arch, pier) — place authenticity applies
  double here because the player is staring at it.
- **NPC left, hero right.** NPC is the speaker and gets the light.
  Hero seen back-three-quarter over the shoulder so the player's class
  kit reads (cap/coat, goggles, hi-vis, bat) without needing a face
  performance we can't afford yet. When the hero "speaks" (choice made),
  light shifts subtly to hero side.
- **Figures at true scale** (WORLD_SCALE: Dot shorter than Breakwater,
  etc.), rounded models, idle breathing/sway only — no lip-sync
  promises. A gentle 2–3% camera drift (disabled by Reduced Motion).
- **Grade:** same ACES teal/amber as world. Grey area = grey scene,
  freed area = warm scene. The Talk Screen must never look more
  liberated than the street outside it.
- **Place stamp** top-left, small, street-sign style:
  `WARRIOR SQUARE · GREY` / `GRAND PARADE · FREED`. Teaches the
  liberation geography without a tutorial.
- **Nothing else on screen.** No HP bars, no counters, no minimap,
  no dock. Skip button top-right is the only chrome besides the
  dialogue box. That is the declutter Neil asked for.

### 2.2 Dialogue box
- Bottom, full-width minus margins, dark translucent panel, amber
  name plate (street-sign style per Graphics Bible UI).
- **One line at a time**, max ~90 characters, max 2 lines wrapped.
  (Slightly roomier than the 75-char bubble limit because the box is
  bigger; lore still writes short.)
- Tap anywhere on box / `E` / `Space` advances. If text is still
  typing, first tap completes the line, second tap advances —
  standard, never skip content by accident.
- Small `▸` prompt pulses when line is complete. No auto-advance
  by default (accessibility §7); optional auto-play in settings.

---

## 3. Answer choices — the decluttered choice UI

Neil's requirement: the player chooses the direction. Choices are the
heart of the screen and must be effortless on a phone.

### 3.1 When choices appear
- After the NPC line that asks something. The dialogue box stays,
  choices **replace the tap prompt** — they rise as 2–3 large buttons
  stacked above the dialogue box, right-aligned toward the hero side
  (they are the hero's words).
- The NPC figure dims very slightly; hero side lightens. The player
  always knows whose turn it is without reading a label.

### 3.2 Choice button design
- **2–3 options max.** Four is a menu, not a conversation. If lore
  needs four, split into two beats.
- Each button: ≥48px tall, full thumb width (min 280px at 740 wide),
  left-aligned text, one line, ≤48 characters. Written as the hero
  would say it, in plain British voice:
  - "I'll fetch your bell, Dot."
  - "Tell me about the fog first."
  - "Not yet — I need supplies." *(always a polite exit option on
    quest offers; never trap the player in accepting)*
- **Icons only where they carry meaning:** ◆ quest accept, ? ask more,
  ↩ leave/come back, ⚖ consequence/argument. No icon soup.
- Selected state: amber fill, dark text, brief 120ms press feedback,
  soft UI tick (audio module). No hover dependency — touch first,
  keyboard `1/2/3` and arrows+Enter as parity.
- Choices never time out. No countdown, no QTE. This is a conversation,
  not a boss fight. (Sole exception: none. Even mayor arguments are
  untimed — the approved design says the answer is playable, not rushed.)

### 3.3 Choice types (data model)
| Type | Effect | Example |
|---|---|---|
| `accept` | Starts/tracks quest, sets flags | "I'll fetch your bell." |
| `ask` | Loops to info nodes, returns to same choice | "What happened here?" |
| `decline` | Exits politely, quest stays available, `!` remains | "Not yet." |
| `direction` | Order/route choice, both valid, world reacts | "Square first, then the prom." |
| `argument` | Mayor/Mandate debates; tracked, not fail-state | Consent answers |
| `flavour` | Tone only, NPC reacts, no flags | Dry joke vs straight |

- Every choice node declares its effects as data
  (`{quest, step, flags, track, exit}`) — same quest plumbing as v19.
  The Talk Screen renders; it does not own quest logic.
- **No wrong answers that soft-lock.** Declining never deletes a quest.
  Argument choices can be weaker/stronger (mayor wins facts ~70%,
  loses on consent — approved) but the story always proceeds.
- Choice history: last choice per beat stored in save for Codex recap
  and for NPCs to reference later ("You said square first. You were
  right, love.") — cheap, high warmth.

### 3.4 Worked example — Dot's Bell accept (proof scene)
1. Dot: "Bell's been silent since the fog, love."
2. Dot: "Ring it and the whole front remembers it's a town."
3. **Choices:** ◆ "I'll fetch it. Where is it?" / ? "What does the
   bell do?" / ↩ "Give me a minute first."
4. Ask → Dot explains → back to choices (ask option now greyed/removed).
5. Accept → quest card (§5) → fade out → tracker one-liner + ◆ live.

---

## 4. Portraits, figures and place

### 4.1 Interim (v23/v24, procedural figures)
- Reuse in-world rounded figures, camera moved close. This is honest
  to our current fidelity (~35% of reference look) and costs no new
  assets. Lighting does the acting: key light on speaker, amber rim,
  background slightly defocused by fog/grade (no expensive DoF pass).
- Name plate + place stamp carry identity while faces are simple.

### 4.2 Target (post MPFB body + Mixamo session)
- Same screen, better bodies: sculpted class kits, helper outfits,
  idle/talk/gesture clips (nod, head shake, point, arms folded).
- Optional painted portrait inset beside name plate for main helpers
  only, generated/painted once per helper, licence-checked — only if
  it matches the 3D figure well enough not to jar. Decide after the
  body session; do not block v24 on portraits.

### 4.3 Background place rules
- Landmark visible, sea in true direction where relevant, liberation
  state true, day/night true (real clock), weather continues
  (rain streaks, sea audio ducked under dialogue).
- Background NPCs/queue: frozen or gentle idle only; nobody walks
  through the shot. Enemies never enter frame — if one was near,
  §8 safety already handled it.

### 4.4 Villain variant
- Mayors/officials/Prime Mandator: same layout, colder grade, NPC
  centred slightly higher, hero lower in frame, form-stamp UI accents
  (VOID/FREED language). Officials' placeless voice (`region: null`)
  reads colder against helpers' local warmth — by design.

---

## 5. Quest accept / track flow inside the screen

- On `accept`: dialogue finishes its beat, then a **quest card**
  slides over the lower third (not a separate screen):
  `◆ NEW QUEST — Dot's Bell · Recover the bell from the promenade`
  with rewards if any, and two buttons: **Track** (default) / **Later**.
- Tracking sets HUD one-liner + ◆ marker + minimap objective on exit.
  "Later" still accepts the quest into the phone Quest Log untracked.
- Turn-in: reward lines in dialogue, card shows
  `✓ QUEST COMPLETE — rewards`, artefact earned shown as an item card
  (Stamped Form 27B, Bandstand Lantern) — artefacts are earned in
  conversation, never auto-granted (standing rule).
- Recruitment: helper card `DOT DOVER JOINED — station: promenade`,
  then fade out to world where Dot is already walking to her station.
- All cards dismiss with one tap; nothing requires opening the phone
  mid-scene. Phone remains the place for detail, Talk Screen for moment.

---

## 6. Skip, replay, and respecting the player's time

- **Skip ⏭** top-right, always visible, ≥44px target.
  - First tap: "Skip conversation?" inline confirm (two small buttons)
    — prevents fat-thumb story loss.
  - Skipping jumps to the **next choice** if one exists, else to the
    end of the beat. Choices are never skipped for the player.
  - If skipped past quest accept dialogue, the quest card still shows
    with Track/Later. Skipping never auto-accepts or auto-declines.
- Hold-to-fast-forward (press-and-hold dialogue box) speeds text 4×
  for replays/NG+ without full skip.
- Seen beats re-talk as one-line bubble reminders (§1.2). Full replay
  optional later via phone Helpers → Reminisce; not v24 scope.
- Settings: "Talk Screen: Full / Short / Bubbles only" — players who
  prefer speed can demote all but recruitment/story beats to bubbles.
  Default Full. Neil's feature, player's choice.

---

## 7. Accessibility

- **Captions:** dialogue text *is* the caption (no voice acting to
  caption yet); sound cues in scene get bracketed captions when
  captions on: `[bell, distant]`, `[fog horn]`. Same setting as
  AUDIO_DESIGN captions.
- **Text speed:** Instant / Normal / Slow in phone Settings;
  typewriter effect never gates a fast reader (tap completes line).
- **Text size:** inherits phone text scale 100/115/130%; dialogue box
  grows, choices stay ≥48px, tested at 740×360 at 130%.
- **Reduced motion:** no camera drift, fades become cuts or 120ms
  crossfade, no figure sway beyond breathing.
- **Colour-blind safe:** speaker indicated by name plate + light +
  position, never colour alone; GREY/FREED stamp is text, not hue.
- **One-handed:** advance tap zone is the whole dialogue box;
  choices are large and stacked on the hero side; left-handed mirror
  setting flips NPC/hero sides and choice alignment.
- **No timed input anywhere in the screen.** Ever.

---

## 8. Pause & combat safety (the mechanics contract)

### 8.1 Entering
1. Interact accepted → hero/NPC face each other (0.3s, input locked,
   joystick cleared so no stuck movement on exit).
2. Fade to black 250ms (or camera push-in §10) while HUD hides.
3. **Pause owner = Talk Screen.** Enemies, projectiles, telegraphs,
   silence countdown, summon timers, day/night clock display, escort
   movement: all frozen. Ambient audio ducks −55% (same as silence
   cue rule), music drops to dialogue level or helper motif.
4. Any active silence on hero: countdown frozen, not expired, not
   cleansed by talking. Skills state preserved exactly.

### 8.2 Combat adjacency rules
- If a hostile is within aggro range **and** has line of sight, the
  interact pill shows `⚠ Too dangerous to talk` and Talk Screen will
  not start — *unless* the beat is scripted-safe (quest design flags
  `safeScene: true`, nearby enemies leashed/dormant as in v19 Queue
  escort rules). Player is never punished for wanting to talk, and
  never gets a free pause-button to escape a fight they started:
  if hero dealt/took damage in last 3s, talk is blocked with the
  same warning. Boss arenas: no Talk Screen mid-fight; boss intro pre-fight (§1.5) and post-fight Talk Screen only.
- Scripted ambushes trigger **after** fade-out completes and control
  returns, with 1s grace — never during the scene, never on the
  first frame back.

### 8.3 Exiting (back into the real world)
1. Final line / card dismissed → fade 250ms, HUD restores.
2. Camera returns to central-hero follow at the exact pre-scene
   position/facing. Hero and NPC remain where they stood; NPC resumes
   stored movement/station behaviour.
3. **1 second of grace:** enemies do not aggro, telegraphs do not
   start, hero cannot be damaged. Input unlocks immediately so the
   player can move during grace.
4. Quest state, tracking, markers, minimap, phone badges all updated
   *before* control returns — the world the player re-enters already
   reflects the conversation.
5. Save written on exit (beat seen, choices, quest step) — closing
   the game mid-scene reloads to pre-scene state, beat unseen,
   no half-applied quest. Atomic: apply effects on exit, not per line.

### 8.4 Stacking rules (regression-proofing)
- Talk Screen, phone, shop, build panel, pause: **one owner**.
  Opening phone inside Talk Screen is impossible (dock hidden);
  Esc during Talk Screen = skip-confirm, not pause menu.
- Dialogue queue appends, never overwrites (v19 rule) — a bark or
  toast arriving during a scene queues until after exit.
- Death cannot occur during a scene (no damage sources active);
  respawn logic never sees Talk Screen state.

---

## 9. Local voice in the Talk Screen

Per LOCAL_VOICE_LANDMARKS, unchanged, but the close-up raises the bar:
- One/two local words per line max, dialect in word choice/rhythm,
  never phonetic spelling. Address terms carry region (`love`, `mate`,
  `duck`, `hen`…) — in close-up these do the accent work.
- Helpers keep home-region voice wherever they settle.
- Officials placeless/passive; mayors perform; Prime Mandator
  reassures, never shouts. Villain scenes feel colder because of it.
- Serious beats plain: `seriousPlain: true` on the node kills taunts,
  jokes, and choice flavour options — choices become straight.
- Choice text is hero voice: plain, dry, warm. Class flavour variants
  allowed sparingly (Boffin asks how it works, Scrapper asks who to
  hit, Medic asks who's hurt, Breakwater asks where to stand) —
  same effect, different line. Data: `choice.textByClass` optional.
- Every region's first Talk Screen gets a Neil read-through sample
  before bulk dialogue ships (existing checklist rule).

---

## 10. Implementation — v23/v24, £0

### 10.1 Approach: in-world camera move (recommended)
No separate scene, no loading, no new assets. On trigger:
- Tween gameplay camera from follow position to a framed two-shot
  (computed from hero/NPC positions, landmark-aware offset per zone
  data), FOV narrows slightly, HUD fades out, dialogue DOM fades in.
- World keeps rendering behind (rain, sea, lamps, liberation grade
  all true), simulation paused per §8.
- Exit reverses the tween. Total added code: camera rig + DOM overlay
  + choice renderer. Fits single-file, zero external loads, draw-call
  budget unchanged (same scene, fewer HUD elements).
- Fade option: 250ms fade-to-black at both ends if camera path would
  clip geometry; push-in without fade where the street allows.
  Neil asked for fade — default fade, push-in as polish toggle.

### 10.2 Data format (extends v19 dialogue, does not replace it)
```js
{ id:"dots_bell_accept", presentation:"talk", safeScene:true,
  place:"Warrior Square", npc:"dot_dover",
  lines:[
    {who:"npc", text:"Bell's been silent since the fog, love."},
    {who:"npc", text:"Ring it and the whole front remembers it's a town."}
  ],
  choices:[
    {id:"accept", icon:"◆", text:"I'll fetch it. Where is it?",
     effects:{quest:"z1_q01_dots_bell", step:2, track:true}},
    {id:"ask", icon:"?", text:"What does the bell do?",
     goto:"dots_bell_ask", returnToChoices:true},
    {id:"decline", icon:"↩", text:"Give me a minute first.",
     effects:{exit:true}}
  ] }
```

### 10.3 Build order
- **v23 (with Beacon Phone):** Talk Screen shell — camera two-shot,
  dialogue box, choices, skip, pause owner, fade in/out, settings
  (text speed, Talk Screen Full/Short/Bubbles). Convert **Dot's Bell
  accept + turn-in** as proof. Bubble system untouched for minor NPCs.
- **v24:** Form 27B (Binder — first official/villain-variant scene) and
  The Queue turn-in converted; quest/recruitment/artefact cards;
  class-flavour choice lines; choice-history references.
- **Later:** helper gesture clips with MPFB/Mixamo bodies, painted
  portraits decision, Reminisce replay in phone, mayor argument scenes
  (Act I finale), co-op rule (scene is per-player, world does not
  pause for others; partner sees hero in conversation pose).

### 10.4 Performance
- DOM overlay, transform/opacity only, no backdrop-filter (phone rule).
- Same 3D scene; pause stops simulation, rendering continues for
  rain/sea/idle — or render at reduced rate if battery matters.
  Budgets unchanged: ≤60 draw calls / ≤150k tris.
- No new textures required for v23/v24. £0 maintained.

---

## 11. Test gates (before Neil's phone verdict)

- [ ] Dot's Bell accept: fade in, two-shot framing, landmark visible,
      choices work, quest card, fade out, tracker ◆ live, 1s grace.
- [ ] Decline → exit clean, `!` remains, re-talk offers again.
- [ ] Ask loop returns to choices, ask option consumed.
- [ ] Skip → lands on choice, never auto-accepts; skip-confirm works.
- [ ] Talk blocked when hostile aggro/LoS or recent damage; warning
      pill shows; scripted-safe scene still starts.
- [ ] Low-level enemy encounter: bark only, no fade/pause/letterbox, action
      starts immediately; validator rejects a low-enemy scene.
- [ ] Mini/big boss: intro before any action, Skip to fight = identical
      arena state, 1s grace, no telegraph/silence during scene, retry skip.
- [ ] Silence active → talk (scripted) → countdown frozen, resumes
      exactly; main weapon/skill 1 rule untouched after exit.
- [ ] Phone/shop/build cannot open during scene; Esc = skip-confirm;
      pause-stack regression suite passes (v15/v17 bug stays dead).
- [ ] Mid-scene close/reload → pre-scene state, no half quest.
- [ ] 740×360 + 915×412 screenshots: HUD fully hidden, choices ≥48px,
      text 130% readable, left-handed mirror, reduced motion.
- [ ] Grey vs freed grade, day vs night scene, rain continues,
      audio ducked, captions show sound cues.
- [ ] Full quest/sandbox/silence regression, zero page errors.
- [ ] Neil phone check: does Dot feel like a person now? Choice thumb
      reach? Fade timing? Would he skip it on second playthrough?

---

## 12. Open decisions for Neil (defaults recommended)

1. **Fade or push-in?** Recommend fade 250ms (as Neil described),
   push-in later as polish.
2. **Hero visible or pure over-shoulder?** Recommend over-shoulder
   three-quarter — class kit shows, no face acting needed.
3. **Villains get Talk Screen?** Recommend yes, colder variant —
   mayor arguments need it.
4. **Talk Screen setting default Full** with Short/Bubbles options —
   recommend yes, player choice respected.
5. **Painted portraits later?** Defer until MPFB body session;
   decide with screenshots side by side.

---

*One system, four tiers. Main people and bosses get a screen, a face, and a
choice. Everyone else keeps the street moving. The world pauses,
the conversation matters, then the fade gives the street back.*
