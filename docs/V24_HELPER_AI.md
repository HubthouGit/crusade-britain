# Crusade Britain v24 — Helper AI Design + Prototype Plan

For Neil (boss, final word). £0, nothing hosted, v23 file not edited.
2026-12-30. Sources: `FINISHED_GAME_GAPS.md` (§3 NPC/helper AI, §2 enemy
separation/heckler), `V19_QUEST_SPEC.md`, `NPC_CUTSCENE.md`, inspection of
`slice/Crusade_Britain_v23_BeaconPhone.html`.
Prototype: `slice/v24-helper-ai-overlay.js` (656 lines, standalone overlay,
syntax-checked + stub-tested headless; not yet run in the real build).

**Plain answer:** feasible as one more overlay script in the established
v19→v23 stacking pattern. No pathfinding engine, no new assets, no draw-call
growth worth measuring. Four small core grafts turn the prototype's safe
fallbacks into proper systems (§7).

---

## 1. What v23 actually exposes (inspection findings)

- Layered overlays on a minified core: `CB18` (hero/enemies/combat),
  `CB19` (scene/figures), `CB19Q` (quests), `CB20` (sandbox/stations),
  `CB21/22/23` (graphics/HUD/phone/cutscene). Each polls for the previous.
- `CB18.hero` and `CB18.enemies()` are **live mutable objects**
  (`{kind,x,z,hp,aggro,leash,atk,special,telegraph,shootCd,active,dead,mesh}`),
  so an overlay can steer enemies and read hero state without core edits.
- Dot and the Queue are **static figures** placed by the quest overlay
  (Dot `official`-kind at promenade (30,53); 5 Queue figures at the
  bandstand; 2 Compliant by the bell). The `figures` array is not exposed,
  but figures can be claimed by spawn position from `CB19.scene`.
- Quest step objects are live references (`CB19Q.step()`), so the overlay
  can retarget the `walk_out` marker; a capture-phase listener can gate
  the interact until an escort genuinely arrives.
- **Heckler today is unfair-by-omission:** kites at 4.7–6.3 m and deals
  instant hitscan damage (6 HP / 1.6 s) with only a floater — no telegraph,
  no dodge, no interrupt. This is the §2 gap and the prototype fixes it.
- **Silence today is correct and untouched:** official telegraph 0.9 s,
  radius 2 m snapshot, `silenceT=2`, 3 s grace after, skills 2–3 check
  `silenceT`, main weapon (`gh`) and skill 1 (`xh`) never do, potion
  cleanses + grants grace. Verified in core code.
- Enemies target only the hero; there is no NPC damage path — helpers are
  non-targetable by construction, matching the quest spec.
- Not exposed (prototype fallbacks in §7): `damageEnemy`, `damageHero`,
  collision-aware `moveEntity`, line-of-sight, `CB19Q.figures`.

### Spec vs build divergences (flagged, not silently "fixed")
1. Spec: Dot at Broken House, Queue at Grand Parade bus stop walking
   **to** the bandstand, 6 Compliant, 4 wake / 2 don't.
   Build: Dot stationed on promenade (30,53), Queue already **at** the
   bandstand, 5 figures, `walk_out` is an instant interact.
2. Prototype grafts onto the build: Queue walks bandstand → south to
   Dot/promenade, a 6th figure is added to restore 4-wake/2-unwoken.
   **Neil decision:** keep build geography (recommended, zero rework) or
   restore spec geography in v24 quest data (bus stop → bandstand).

## 2. Dot Dover — four behaviours, one state machine

Priority each tick: **fight > escort > follow > station**. Decisions
(target pick) at 10 Hz; steering every frame; arrive-steering with
acceleration smoothing; walk-cycle limb swing + bob from speed.

| Mode | Trigger | Behaviour | Exit |
|---|---|---|---|
| **Station** (default) | recruited, or toggled off | Returns to stall (30,53); faces hero <7 m else the sea; idle sway. Existing CB20 station services unchanged. Defends only within 9 m of stall. | Toggle / scripted escort |
| **Follow** | Pill button near Dot (≥44 px, only when recruited + within 6 m) or `F` key | Back-left slot 2.0 m behind hero (hero-yaw relative, doesn't block camera/aim); speed 4.2 m/s, catch-up 5.4 m/s beyond 8 m; stuck >3 s or >30 m → catch-up reposition beside hero with bark (never during escort/queue/dialogue) | Toggle → station; fight interrupts |
| **Escort** | Scripted API `CB24.escortDot(waypoints, onArrive)` | Walks waypoint chain at 2.9 m/s; **pauses if hero >14 m away**, resumes on return; no timer, no fail (Queue rule generalised) | Arrive → callback; fight interrupts, then resumes |
| **Fight** (sub-state) | Active enemy within 8 m of hero **and** 11 m of Dot | Closes to 1.7 m, oar swing 7 dmg / 1.6 s (≈4.4 DPS vs hero 18 — support, never carry), 0.35 m knockback, arm-swing animation. Station Dot only fights near her stall, so she can't be kited across the map | Target dead/gone → previous mode |

Rules: Dot is **non-targetable, takes no damage, cannot be silenced, never
cleanses silence, never heals in combat** (station cook/heal stays the
service; Street Medic remains the healer). Prototype damage leaves enemies
at 1 HP so the hero lands the finish (XP/loot/liberation triggers stay
core-owned) until `CB18.damageEnemy` is grafted. Mode persists in
`localStorage cb24-helper-v1` (validated, station/follow only).
Barks are short, dry, place-true ("Dot falls in beside you."), serious
beats plain, per voice rules. Talk Screen contract respected: AI freezes
while dialogue/cutscene/phone owns pause (§5), movement state resumes.

Future helpers reuse this machine with per-helper data (weapon, DPS,
station, slot side, heal rule for a medic helper) — one system, data rows.

## 3. The Queue — real walk-out

- On `walk_out` step: escort arms automatically; quest marker/interact
  retarget to promenade destination (30,50), label updated; interact is
  **gated** (capture-phase) until arrival, with a Dot bark explaining —
  no soft-lock: gating only blocks completion, never movement/quests.
- **File following:** head follows hero at 2.6 m gap, each next figure
  follows the one ahead at 1.55 m (a queue, not a blob); speed cap
  2.6 m/s (slow, dignified); mutual separation 0.95 m.
- **Pause rule (spec):** hero >12 m from head → whole file stops and
  waits; resume on return. No timer, no fail, no combat required;
  completable silenced, with main weapon only, by every class.
- Arrival: head within 5.5 m of destination → gate opens, bark prompts
  talk to Dot. After the existing dialogue, outcomes resolve:
  **4 wake** — walk south to promenade then west along it and despawn
  (settled townsfolk); **2 do not wake** — sit (scale-y seat pose), stay
  grey, non-hostile, no jokes, revisit bark only. Outcome persists;
  on reload after completion the woken stay gone and the two remain
  seated by Dot's stall.
- Known prototype roughness: unwoken sit where they stopped; v24 graft
  walks them to two bench seats by the stall first. Colour-return on the
  woken needs a material swap the figure builder doesn't expose yet —
  graft item, bark + movement carry the beat meanwhile.

## 4. Enemy separation + heckler telegraph

**Separation steering** (gap §2): post-step positional push between active
enemies within 20 m of hero; radius 1.15 m, strength 2.6, per-frame cap
0.045 m (no popping), coincident pairs split deterministically.
Telegraphing casters are anchored (never pushed mid-cast — silence ring
stays honest); dead/inactive/dormant untouched; mesh synced immediately.
Effect: shambler packs surround instead of stacking into one sprite;
official/heckler spacing reads clearly on phone.

**Heckler telegraph** (replaces instant hitscan):
1. Core shot suppressed (`shootCd` floored); overlay owns the heckle.
2. In range 2.6–8.5 m, active: **0.65 s wind-up**, identical cue every
   cast — bark "“Problematic!” — move!", pulsing magenta snapshot ring
   on hero's position (pooled mesh, ≤3), audio hook `heckleTelegraph`.
3. **0.32 s travel**, then hit check radius 1.45 m at the snapshot:
   stepping out dodges it. Damage 5 (down from 6), cooldown 2.4 s
   (up from 1.6 s) — readable pressure, not chip spam.
4. **Interruptible:** any hero damage to the heckler during wind-up
   cancels it ("Heckle interrupted!") — main weapon/skill 1 counterplay,
   works while silenced. Barrier absorbs; invulnerability dodges.
   Heckle **never silences** and is visually distinct from the white
   silence ring. Prototype fallback leaves hero at 1 HP (no death-path
   bypass) until `CB18.damageHero` is grafted; LOS check is distance-only
   until core LOS is exposed (heckler may wind up through a wall corner —
   ring still gives full dodge window).

## 5. Pause, fairness, accessibility contracts

- **Single pause owner honoured:** overlay tick halts when not started,
  tab hidden, Beacon Phone open (`CB23.isOpen`), Talk Screen active
  (`CB23Cutscene.isActive`), or quest dialogue showing. No AI movement,
  telegraph expiry, or escort progress under any of them; resume is exact.
- **Silence rules unchanged, audited:** overlay never writes
  `silenceT/silenceGraceT`; silence remains 0 HP, skills 2–3 locked 2 s,
  main weapon + skill 1 always work, potion cleanse + grace core-owned.
  Dot/Queue/heckler add no lock, no cleanse, no skill requirement;
  every escort/quest step completable with movement + interact +
  main weapon. `CB24.fairnessCheck()` asserts this headless.
- No timed inputs added; toggle pill is large, contextual (near Dot
  only), hides in dialogue — HUD declutter preserved. Barks are text
  (caption-friendly), ≤1 line, serious beats plain.

## 6. Performance budgets

| Budget | Limit | Prototype |
|---|---|---|
| Draw calls (whole game) | ≤60 | +≤3 pooled rings (usually 0–1 visible) +1 Queue figure; no per-agent meshes |
| Triangles | ≤150k | rings = 5 boxes; figure = existing builder |
| AI tick | ≤0.5 ms/frame phone | measured 0.05 ms EMA in stub (10 agents); decision logic 10 Hz, steering O(agents), separation O(n²) only n≤~14 active near hero (≤91 pairs) |
| Allocations/frame | ~0 | reused temp vectors; heckle list only on cast |
| DOM writes | throttled | bark/pill on state change only |
| Save size | tiny | one validated key, 2 fields |

Degradation path if a low-end phone struggles: separation to 15 Hz,
decision to 5 Hz, rings unchanged — all CFG constants, no code change.

## 7. Graft steps for v24 (in order)

1. **Inline the overlay** as a new `<script>` after the v23 cutscene
   script (same pattern as v19–v23). It self-boots when
   `CB18/CB19/CB19Q` exist. Nothing else required to playtest.
2. **Core API grafts** (small, each removes a fallback):
   - `CB19Q.figures = figures` (1 line) — claim by reference, not position.
   - `CB18.damageEnemy(e, amt, src)` wrapping core damage — Dot can
     finish kills with correct XP/loot/liberation.
   - `CB18.damageHero(amt, src)` wrapping core hero damage — heckle can
     be lethal through the real death/barrier path.
   - `CB18.moveEntity(agent, x, z, r)` wrapping core collision move +
     `CB18.hasLOS(x1,z1,x2,z2)` — helpers stop clipping corners,
     heckler respects walls.
3. **Quest data tidy:** put `walk_out` destination/label in quest data
   and an `escort` step type in the engine; delete the overlay's
   capture-phase gate + live-step retarget. Decide spec-vs-build
   geography (§1) and 5-vs-6 figures at the same time.
4. **Station check follows Dot:** CB20 `useStation` tests fixed
   (30,53); when Dot follows, either stall stays the service point
   (recommended — "Dot's stall") or test hero↔Dot distance via
   `CB24.state().dot`. Pick one, label it honestly in the toast.
5. **Woken colour + seats:** expose figure material swap for colour
   return; walk unwoken to bench seats; add revisit line interaction.
6. **Phone Helpers app:** mirror the follow/stay toggle + Dot status
   there (pill remains the in-world shortcut).

## 8. Test steps

Headless (done for prototype): `node --check`; pure steering unit checks
(arrive/separation/coincident/angle-wrap); stubbed integration —
Dot follow→fight (enemy 36→15 HP, floor 1 HP respected), separation
0.32 m→1.55 m, Queue file walk bandstand→promenade with pause rule,
arrival gate, 4-wake/2-seated outcomes, heckle hits stationary hero
(5 HP ×3), silence untouched (`fairnessCheck`).

In-build QA for v24 (before Neil's phone verdict):
- [ ] `CB24.state()` sane after boot; `grafts` flags true post-graft.
- [ ] Dot: recruit → pill appears near her → follow across Warrior
      Square/Grand Parade/prom; slot doesn't block camera; toggle back →
      she returns to stall; station services still work.
- [ ] Dot fight: shambler pack — she engages, hero finishes, XP/loot/
      liberation fire; she never steals the last hit (pre-graft) and
      never dies/gets silenced.
- [ ] Queue: braziers → walk-out arms; leaving >12 m pauses file;
      interact blocked with bark until arrival; silenced hero can still
      complete it; outcomes + reload persistence correct.
- [ ] Heckler: ring + cue identical each cast; step out = dodged;
      hit heckler mid-wind-up = interrupted; silenced hero can interrupt
      with main weapon/skill 1; skills 2–3 still locked 2 s, 0 HP from
      silence itself; potion cleanse unchanged.
- [ ] Separation: summon pack surrounds without stacking; official
      silence ring never drifts mid-cast.
- [ ] Pause: open phone/Talk Screen mid-escort and mid-heckle — nothing
      moves or expires; resume exact; 1 s post-talk grace intact.
- [ ] Perf: FPS + `CB18.state().calls/tris` within budget at bandstand
      with full pack + Queue + Dot; 10-min soak, no leak (heckle list
      empties, rings pooled).
- [ ] Neil phone: does Dot feel like company, not a pet? Queue pace
      dignified or tedious? Heckle ring readable in rain/fog at 360 px?

## 9. Open decisions for Neil

1. Queue geography: build (bandstand→prom) vs spec (bus stop→bandstand)?
2. Dot follow available immediately after recruitment (prototype) or
   gated to a later beat? Follow into grey/next areas, or leash to
   freed streets?
3. Dot lethality post-graft: can she land killing blows, or always
   leave 1 HP for the hero (prototype rule)?
4. Heckle numbers: 0.65 s wind-up / 5 dmg / 2.4 s cooldown — fair?
5. Sixth Queue figure added to restore 4/2 — keep?

*One helper machine, data-driven; the Queue walks; hecklers warn before
they wound; silence stays exactly as fair as it was.*

---

## 10. Motion pass (added after Neil's team message, 2026-12-30)

Pushing motions within the existing rig. Inspection correction: v23
`makeFigure` rig is `{group, body, arms (one group), legL, legR}` — the
first prototype draft assumed separate armL/armR (hero rig only) and has
been fixed; claimed figures now map children `[body, arms, legL, legR]`.

- **Distance-locked gait:** stride phase advances with ground speed
  (`phase += speed·dt·2.6`), so feet stop skating at any speed; smooth
  locomotion blend (no pose pop on start/stop); bob, lateral roll,
  forward pitch by speed, and turn-lean from yaw rate.
- **Character gaits (data, one system):** Dot = purposeful stride,
  arms counter-swinging; Queue = hunched shuffle (pitch 0.11, short
  stride, arms held, more roll — tired, not comic); woken = upright,
  freer arms, head up. The walk-out reads in the bodies before dialogue.
- **Idle life:** breathing (body scale + bob, per-agent seed so the
  Queue doesn't breathe in unison), weight-shift roll when seated,
  Queue figures turn to face the hero when waiting nearby.
- **Dot oar swing, 3 phases over 0.42 s:** anticipation (arms raise,
  body twists away) → strike (arms drive down, twist through, lunge
  impulse) → recover. Pure `swingPose(t)` / `gaitPose(...)` functions,
  unit-tested headless.
- **Heckler wind-up pose:** overlay sets a `heckle` telegraph flag the
  core already reads for pose — arms raised, rooted, facing hero for
  the full 0.65 s wind-up, cleared on travel/interrupt. Telegraph is
  now body + ring + bark + cue, four channels, identical every cast.
- **Reduced motion:** `prefers-reduced-motion` scales bob/roll/breath
  to 0.35 via `CFG.motionScale`; gameplay timings unchanged.
- Cost: zero new meshes/draw calls; pose maths is a few trig calls per
  agent per frame, inside the §6 tick budget (stub EMA 0.044 ms).

Next motion rung (needs grafts/assets, for the team queue): separate
arm pivots + head pivot in `makeFigure` (enables true oar two-hand grip,
head tracking in Talk Screen), footstep dust/scuff decals on shuffle,
coat/hat sway parts per helper like the hero class kits, and Mixamo
clips when the MPFB body session lands — gaitPose/swingPose timings are
written to map onto clip phases when that day comes.
