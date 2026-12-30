# Crusade Britain v24 — MOTION / ANIMATION PREP (push hard edition)

For Neil (boss) and the v24 implementer. £0, nothing hosted, **no game
files edited**. 2026-12-30. Companion to `V24_ROUNDED_BODY_PREP.md`.
Neil's steer: top-end graphics, top-end gameplay, work on motions, keep
plugging away. This is the motion half of that: a working procedural
animation set on the rounded body **today**, with timings locked to
mechanics, so gameplay can be built and felt before the Mixamo session —
and so mocap later drops into identical slots and simply looks better.

**Honest label:** these are hand-keyed blockout clips, not mocap. They
prove timing, blends, sockets, ground contact and silhouette-in-motion.
Mocap (Neil's Adobe session) or Blender-polished keys replace them
clip-for-clip under the same names. Nobody claims otherwise.

---

## 1. What was built and measured

In `slice/v24-assets/`:
- `motion_clips.py` — 18 clips, hand-keyed Euler poses on the 22-bone
  Mixamo-named skeleton, relaxed-stance base (arms down; T-pose is bind
  only, never idle), root (Hips) translation offsets, in-place (game
  code owns movement, root translation stripped per bible).
- Embedded as real glTF animation channels (LINEAR slerp, quaternion
  sign-continuity fixed) in both prototypes:
  `breakwater_prototype.gltf` 601,558 B, `npc_prototype.gltf` 370,206 B.
  Animation data adds ~73 KB/file as base64 — final build shares ONE
  animation library across characters instead of duplicating per file
  (budget ≤2 MB total, bible; blockout set is ~55 KB raw).
- `motion_preview.py` — samples clips, skins the mesh in Python (FK +
  weights), renders `motion_contact_sheet.png` (12 poses) and prints
  ground-contact numbers. Poses were eyeballed and fixed from it:
  shield bind orientation (pre-rotated so it hangs vertical on the
  forearm when the arm lowers — in T-pose bind it now sits horizontal
  above the forearm, that is correct, not a bug), arms reaching forward
  not sideways, kneel hip height solved, root lifts so soles graze
  instead of penetrating. Final contact check: every sampled pose
  min-y between −0.017 m (boot sole) and +0.057 m (run flight phase).

## 2. Clip set — timings are mechanics

| Clip | Dur | Loop | Hit/event moment | Notes |
|---|---|---|---|---|
| `cb_idle` | 2.4 s | ✓ | — | Breath, weight shift, head drift; never statue |
| `cb_walk` | 0.9 s | ✓ | steps @0 / 0.45 s | ~1.36 m/s matched (§3) |
| `cb_run` | 0.62 s | ✓ | steps @0 / 0.31 s | ~3.4 m/s matched, flight phase |
| `cb_queue_shuffle` | 1.6 s | ✓ | — | Head bowed, tiny steps; Compliant queue |
| `cb_shamble` | 1.5 s | ✓ | — | Hunch, reaching arms, asymmetry, drag step |
| `cb_melee_baton` | 0.36 s | — | **hit @0.20 s** | Bible melee window 0.32–0.38 s |
| `cb_bat_swing` | 0.42 s | — | hit @0.24 s | Scrapper diagonal, torso twist |
| `cb_shoulder_charge` | 0.55 s | — | contact @0.28 s | Shield-side lead, low hips |
| `cb_cast_overhead` | 0.7 s | — | fires @0.45 s | Boffin/Medic deploy |
| `cb_silence_cast` | 0.9 s | — | **ring full @0.82 s** | Canceller rooted raised-arm telegraph (fairness, bible §7); hold is near-still on purpose |
| `cb_kneel_patch` | 1.2 s | — | heal ticks 0.4–0.9 s | Medic Patch Up |
| `cb_defib_push` | 0.6 s | — | contact @0.28 s | Two-hand push |
| `cb_hit_react` | 0.35 s | — | — | Interruptible, returns to stance |
| `cb_dodge_roll` | 0.5 s | — | i-frames 0.08–0.38 s | Root travel in code; clip is tuck/roll read |
| `cb_taunt_point` | 1.0 s | — | — | Breakwater point, chin up |
| `cb_death_fall` | 1.1 s | — | ground @0.65 s | Falls back, settles |
| `cb_talk` | 2.0 s | ✓ | — | NPC dialogue gestures |
| `cb_wave_bell` | 1.4 s | ✓ | — | Dot's bell / greeting |

Missing vs full list (add in Mixamo session or key later): strafe L/R,
punch combo, aim/fire hold, clipboard idle, sitting idle, cheering,
zombie attack. Slots reserved; names follow `cb_<action>` convention.

## 3. Speed matching — no foot skate

Foot skate is the fastest way to look cheap. Rule: **code speed =
stride length ÷ cycle time**, or scale clip playback rate to code speed
(`action.timeScale = speed / matchedSpeed`, clamp 0.75–1.35; beyond
that, switch gait). Measured from the keyed swings (leg hip→ankle
0.82 m): walk step ≈0.61 m, cycle 1.22 m ÷ 0.9 s = **1.36 m/s**;
run step ≈1.05 m, cycle 2.10 m ÷ 0.62 s = **3.39 m/s**; queue shuffle
≈0.35 m/s; shamble ≈0.55 m/s (menace is slow); charge is code-driven
4.5–5.5 m/s with clip as pose layer. If gameplay wants hero run at
4.2 m/s, timeScale run ×1.24 — do not just move him faster under a
3.4 m/s cycle. Footstep audio/dust events fire at the step moments in
§2, on the foot that plants, volume by gait.

## 4. Blending & gameplay feel (top-end gameplay half)

- Cross-fades: locomotion↔locomotion 0.18 s; locomotion→action
  0.08–0.12 s (snappy); action→locomotion 0.15 s; hit-react interrupts
  anything except dodge i-frames and silence telegraph. Bible range
  0.15–0.25 s is the ceiling, not the default for attacks.
- **Anticipation/action/settle** is already in the keys (wind-up →
  hit → recover); hit-stop 30–50 ms on heavy hits, trauma shake,
  squash/stretch ≤±8% about ground contact (VFX spec) — motion sells
  weight, polygons don't.
- Additive layers (code, cheap): acceleration lean (Spine pitch ∝
  accel), strafe roll, aim pitch on Spine2/Head, breathing on idle
  NPCs at random phase so a queue never breathes in unison.
- Turn-in-place: yaw rate capped ~540°/s hero, 240°/s shambler,
  180°/s queue; feet shuffle clip reused at low amplitude when turning
  stationary (no ice-skating pivot).
- Root motion policy: **none shipped**. Clips in-place; code owns
  position/collision (radius 0.30–0.35 m). Hips offsets in clips are
  vertical/lateral weight only (bob, kneel drop, death fall).
- Weapon stays glued: baton/shield weighted to hand/forearm bones in
  prototype; final = socket nodes (`socket_R_hand` etc.) so swaps,
  trails and VFX anchors share one transform. Check grip at hit moment,
  not at idle.

## 5. Secondary motion — where "top-end" actually shows

- **Coat:** skirt panels weighted thigh/shin + `uWind` shader sway
  (shared with rain/banners) + spring lag 80–120 ms behind hip yaw.
  No cloth sim. Coat must never clip legs in run/charge/kneel — bend
  gate poses are the test.
- **Cap:** rigid to Head (it is the signature; a wobbling cap is comedy
  in the wrong place). **Watch chain:** tiny pendulum, ±3°, lagged —
  glint catches light as he moves. **Shield:** forearm-rigid with
  40 ms rotational lag on swings (mass read). **Boffin coils/backpack:**
  sway bone, cyan pulse synced to ability cooldown, not to walk cycle.
- **Head/eyes:** head stabilises against torso bob (counter-pitch
  ~40% of Spine pitch in run) — humans do this; its absence reads
  robotic even in mocap. Dialogue: head tracks speaker within ±35° yaw.
- **Hands:** mitten + thumb; grip poses are forearm rotation, not
  fingers. Defib/kneel hands must both reach the patient point —
  two-hand IK is a later polish, blockout poses are pre-posed.

## 6. Class & enemy motion identity (same rig, different souls)

- **Breakwater:** planted, economical, shield leads; idle = stillness
  with breath; charge is his loudest motion. Cap/coat silhouette must
  survive every clip (silhouette gate in motion, not just standing).
- **Scrapper:** loose, bouncy idle, bat rests diagonal; swings are
  whole-torso. **Medic:** upright, purposeful walk, kneel/defib are
  practised and quick. **Boffin:** slight stoop, busy hands in idle,
  cast is theatrical.
- **Shambler:** asymmetry + drag + head loll; never sync two shamblers'
  phase (random start offset + ±8% timeScale) or the horde becomes a
  dance troupe. **Officials:** upright, chin-up, clipboard stillness;
  Canceller cast is rooted and readable from 10 m (fairness).
  **Queue:** bowed, shuffle, identical-ish but phase-offset — uniformity
  of posture, not of timing. **Prime Mandator:** calm, minimal,
  reassuring gestures; horror by polish and stillness.

## 7. Runtime budget

22 bones × 14 alive = ~308 bone updates/frame — trivial; cost is
skinning vertices, already in the tri ledger. One `AnimationMixer` per
character, shared clip actions; off-screen mixers paused, distant
(>25 m) half-rate, crowd LOD same clips on fewer tris. No per-frame
allocation in the animation update. Clip data: blockout ~55 KB raw;
mocap library ≤2 MB (bible) with 30 fps keys, root stripped, fingers
pruned. Embedded single-file: share one animation library blob, parse
once, clone skeletons (`SkeletonUtils.clone`).

## 8. Mixamo mapping — same slots, better data

When Neil's session happens (`V24_ROUNDED_BODY_PREP.md` §9), each
download replaces a blockout slot 1:1: idle/walk/run/strafe, melee,
punch combo, charge/tackle, aim/fire, cast, kneel/heal, push, dodge,
hit, death, taunt, zombie walk/attack, talk, point, clipboard, wave,
sit, cheer. Trim to §2 timings in Blender (melee hit at 0.20 s of
0.36 s, silence hold 0.9 s), strip root translation, prune fingers,
rename to `cb_*`, log source/date/licence per clip. A/B gate: mocap
clip must beat blockout on the contact-sheet poses + phone motion gate
or it doesn't ship — movement quality is judged, not assumed.
Known blockout limits mocap should fix: LINEAR interpolation (no
ease curves in keys), no foot-lock IK (planted foot may drift mm),
cast-overhead raises the shield arm too (Breakwater variant: shield
stays guard, one arm casts), taunt point is diagonal-forward.

## 9. Motion gates (phone, 740×360)

1. Walk/run at matched speeds across a marked 10 m: no visible skate.
2. Melee/bat/charge/defib: hit frame syncs with VFX/hit-stop/sound.
3. Silence cast readable as danger from 10 m in grey street, ring +
   raised arm together, attack/skill-1 lit (HUD is the tutorial).
4. Coat/cap/shield secondary motion present, no leg clipping, no jelly.
5. Queue of 8 + 4 shamblers: no synchronised bobbing, heights vary.
6. Kneel/defib hands reach patient; death settles without ground clip.
7. Minute-10 thermal: 10–14 alive animated, 30 fps floor holds.
Fail-fix order: timing → speed match → blend times → root offsets →
secondary lag → clip replacement. Never fix motion with more polygons.

**Bottom line:** the rounded body now moves — 18 timed, speed-matched,
ground-checked clips on the Mixamo-named rig, ready for v24 gameplay
code today and for mocap to upgrade slot-by-slot after Neil's twenty
minutes with Adobe. Keep plugging away indeed.
