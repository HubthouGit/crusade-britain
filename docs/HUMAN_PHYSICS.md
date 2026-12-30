# Crusade Britain — Human Physics

**Status:** Design/specification for v26. No game files changed by this document.  
**Owner:** Head developer / mechanics + animation + QA.  
**Budget:** £0. **Canon:** locked. **Boss:** Neil, final word.

## 0. Head-developer verdict

Add the *laws* of human movement, not a general-purpose physics sandbox.

Crusade Britain should feel as if bodies have weight, feet grip or slip for a reason,
coats lag behind turns, thrown objects fall, water resists, and a car cannot be
stopped by standing in front of it looking determined. It should **not** become a
loose ragdoll toy in which the hero, quests, telegraphs and camera are at the mercy
of a solver.

The v26 approach is therefore:

1. **Kinematic character controller first** — capsule bodies, explicit velocity,
   acceleration, friction, slopes, steps and collision sliding.
2. **Animation follows physics state** — foot planting, pelvis motion, lean,
   balance recovery and secondary cloth make the laws visible.
3. **Impulses for combat** — knockback is calculated from mass and stance, then
   capped for fairness and readability.
4. **Ragdoll-lite only when control has already ended** — death, knockdown and
   selected enemy falls; never as the normal way a living person moves.
5. **Simple analytic systems for projectiles, water and vehicles** — equations and
   swept collision, not thousands of simulated particles or a full fluid solver.
6. **No physics engine dependency in v26** unless profiling proves the custom
   controller cannot meet the gates. A small deterministic solver is cheaper,
   easier to test, and cannot surprise quest or silence logic.

This extends, rather than replaces, `WORLD_SCALE.md` (true-metre bodies),
`V24_MOTION_ANIMATION_PREP.md` (speed-matched clips and foot-skate rules),
`AI_IN_GAME_RESEARCH.md` (cheap readable systems), and the v17/v18 silence rules.

---

## 1. Non-negotiable invariants

### 1.1 Scale and units

- **1 world unit = 1 metre. 1 second = 1 second. Mass is kilograms.**
- Gravity is **9.81 m/s²** downward.
- Heights and collision radii remain those in `WORLD_SCALE.md`:
  measuring man 1.76 m, measuring woman 1.62 m, hero collision radius
  0.30–0.35 m, ordinary step-up no more than 0.15 m.
- Distances between places may be compressed for the phone world; bodies,
  doors, vehicles, stride lengths and fall heights may not be silently rescaled.

### 1.2 Responsiveness beats simulation purity

A real person cannot instantly reverse direction. A phone action game also cannot
feel as if the joystick is connected by porridge. The compromise is:

- acceleration and turning are finite and visible;
- top speed and dodge capability are preserved;
- input begins changing velocity in the same physics step;
- no random slipping, tripping or balance failure during ordinary movement;
- animation sells weight without delaying the underlying capsule unfairly.

### 1.3 Silence fairness is locked

Physics must never weaken Neil's silence rule:

- Silence causes **0 HP loss**.
- Silence does **not** slow movement.
- Main weapon, skill 1, movement and potion always work while silenced.
- Only skills 2–3 lock, for 2.0 s, with no stacking/refresh and 3.0 s grace.
- The 0.9 s telegraph ring remains honestly dodgeable from its centre.
- Wet ground, shingle, slopes, coat drag, balance state, knockback recovery or
  vehicle/water state must not reduce the hero below the established escape
  envelope during a silence or slam telegraph.
- If a surface would physically reduce acceleration below that envelope, apply a
  **telegraph traction floor** to the hero for the telegraph duration. The visual
  can show effort and spray; the gameplay promise wins.
- Knockback must not push the hero into a silence ring after the player has
  already escaped it, unless that knockback was itself clearly telegraphed and
  the player still has a fair response window. Default: enemy knockback is
  suppressed or redirected while a silence telegraph is resolving.
- Physics pauses with dialogue, Beacon Phone, cutscenes and pause. Timers,
  projectiles, cloth and ragdolls freeze under the same single pause owner.

### 1.4 Determinism and testability

- Fixed physics step: **1/60 s**.
- Render interpolation between physics states.
- Maximum **3 physics steps per rendered frame**; excess accumulated time is
  dropped or time-dilated by the quality governor rather than causing a spiral.
- No `Math.random()` in gameplay physics. Seeded variation only, stored in state.
- Every constant lives in one data table so QA can assert it headlessly.
- Physics state that affects gameplay must be save-safe or reconstructable.
  Cosmetic cloth/ragdoll state need not be saved.

---

## 2. Bodies: mass, centre of mass and stance

Mass is a gameplay property, not a comment on a person's worth or health. Values
below are plausible adult masses including ordinary clothing/kit, chosen to make
momentum readable between classes.

| Body | Height anchor | Mass | Centre-of-mass height | Notes |
|---|---:|---:|---:|---|
| Breakwater | 1.80 m | 96 kg | 0.99 m | Broad, coat/shield; hardest to move when braced |
| Boffin | 1.71 m | 68 kg | 0.94 m | Slim, coil pack raises rear load |
| Scrapper | 1.76 m | 80 kg | 0.97 m | Athletic; quick recovery |
| Street Medic | 1.66 m | 66 kg | 0.91 m | Kit carried close to body |
| Dot Dover | per cast table | 62 kg | 0.55 × height | Fisher/ex-lifeboat stance; low, stubborn balance |
| Ordinary adult NPC | 1.55–1.88 m | 55–95 kg | 0.55 × height | Sample with height/build, not independently random |
| Shambler | 1.55–1.88 m | 60–90 kg | 0.52 × height | Slump lowers apparent COM |
| Official / heckler | 1.55–1.88 m | 65–90 kg | 0.55 × height | Upright, poor recovery when startled |
| Mayor | 1.68–1.84 m | 75–105 kg | 0.55 × height | Presence from staging, not giant size |
| Prime Mandator | 1.79 m | 76 kg | 0.98 m | Stillness, not bulk |

Rules:

- COM height defaults to **55% of standing height**.
- Carried kit may move COM by at most ±0.06 m horizontally in normal play.
- A shield, oar, bat, defib or gadget changes angular inertia and animation lag;
  it does not turn the capsule into a different collision shape.
- Seated and wheelchair-using NPCs use their own support base, turning radius,
  acceleration and slope rules. They are not standing capsules lowered into a chair.
- Children, if ever added, require separate proportions, mass, safeguarding and
  quest rules; do not scale an adult down and call it done.

---

## 3. Gravity, falling and landing

### 3.1 Gravity

```text
g = 9.81 m/s²
v_y(t + dt) = v_y(t) - g × dt
```

Use real gravity for falls, thrown objects and ragdoll-lite. Do not use the
common platformer trick of 2–3× gravity unless a specific gadget is explicitly
supernatural; Crusade Britain's world is modern and recognisable.

### 3.2 Grounding

Each character has one of these vertical states:

- `grounded`
- `stepping-up`
- `stepping-down`
- `airborne`
- `falling`
- `landing`
- `swimming` / `wading`
- `knocked-down`
- `ragdoll-lite`

Ground detection uses a short downward capsule/sphere sweep, not a single ray at
the centre. This prevents one foot on a kerb and the other over a drop from
producing flicker.

- Snap down to ground when falling slowly and the drop is ≤0.25 m.
- Step up automatically at ≤0.15 m if headroom is clear.
- Steps of 0.16–0.45 m use a step/climb animation and temporarily raise the
  capsule along a authored curve; collision remains swept.
- Above 0.45 m is a climb, vault, ladder or blocked obstacle — never a silent
  teleport.
- Coyote time: **0.10 s** after leaving a ledge, if jumping/vaulting is enabled.
- Input buffer for vault/land actions: **0.12 s**.

### 3.3 Falling

- Air control acceleration: **2.5 m/s²** maximum, so a fall keeps its momentum.
- Horizontal velocity is preserved when walking off a ledge.
- Terminal velocity cap for gameplay: **22 m/s**. A real human terminal velocity
  is much higher, but local falls are short; the cap prevents tunnelling and
  camera loss without changing ordinary drops.
- Landing is judged by downward impact speed, surface and whether the character
  rolls or braces.

| Impact speed | Approx. drop | Result |
|---:|---:|---|
| ≤3.5 m/s | ≤0.62 m | Normal landing, small knee bend |
| 3.5–6.0 m/s | 0.62–1.83 m | Hard landing, crouch/recovery 0.25 s |
| 6.0–8.5 m/s | 1.83–3.68 m | Roll if moving, otherwise stumble; small damage only if designed |
| 8.5–11.0 m/s | 3.68–6.17 m | Heavy fall, knockdown, meaningful damage |
| >11.0 m/s | >6.17 m | Severe fall; quest/scripted outcome or major damage |

Fall damage must be readable before commitment where possible: height cues,
camera framing, railings, beach steps and safe routes. Do not hide a lethal drop
behind the isometric camera.

### 3.4 Slopes and stairs

- Walkable slope: up to **35°** for ordinary ground.
- 35–45°: scramble/slide state, reduced acceleration, only where authored.
- Above 45°: wall for character-controller purposes.
- Uphill acceleration is reduced by `g × sin(slope)` in the physics model, then
  clamped so ordinary streets and ramps remain pleasant.
- Downhill speed is capped by gait; gravity must not turn Norman Road into a
  luge track.
- Stairs are ramps for collision, steps for feet/animation. The capsule glides;
  feet plant on treads.

---

## 4. Momentum, acceleration and turning

### 4.1 Velocity model

Characters store:

```text
position, velocity, facing, angularVelocity,
desiredVelocity, groundNormal, surfaceId, state
```

Each fixed step:

1. Read input/AI desired direction.
2. Convert desired speed by gait, class, slope, water and state.
3. Accelerate velocity toward desired velocity with a capped acceleration.
4. Apply friction when no input or when braking.
5. Integrate position.
6. Sweep capsule against static/dynamic collision.
7. Slide along surfaces; remove velocity into the surface.
8. Update facing, lean, foot planting and secondary motion from actual velocity.

This is deliberately not “position += joystick × speed”. The body has inertia,
but the player remains in charge.

### 4.2 Gait speeds

Human anchors:

- Comfortable adult walking is around **1.3–1.4 m/s**.
- Fast walking is around **1.8–1.9 m/s**.
- The existing walk clip is matched near **1.36 m/s**; the run clip near
  **3.39 m/s**.
- Existing gameplay effective hero speed has been treated as about **3.96 units/s**
  for telegraph fairness. If one unit is one metre, that is a purposeful run,
  not a stroll.

v26 must not quietly slow the hero and break dodge windows. Recommended mapping:

| Gait | Speed | Use |
|---|---:|---|
| Shuffle / queue | 0.35–0.70 m/s | Compliant, injured, crowded |
| NPC stroll | 0.9–1.25 m/s | Ordinary street life |
| Hero walk | 1.36 m/s | Exploration default if analogue input is partial |
| Brisk / helper follow | 1.8–2.4 m/s | Catch-up without teleporting |
| Hero run | 3.4–4.0 m/s | Full joystick / combat movement |
| Scrapper dash | existing skill distance/time | Skill, not ordinary gait |
| Shambler | 0.8–1.6 m/s by type | Menace from persistence |
| Official retreat | 1.6–2.6 m/s | Startled, poor turning |

If analogue magnitude is unavailable, use context: town exploration walk,
combat/quest urgency run. Do not make the player hold a button for basic speed
unless Neil approves that control scheme.

### 4.3 Acceleration and braking

| State | Acceleration cap | Braking cap | Feel |
|---|---:|---:|---|
| Hero, dry pavement | 14 m/s² | 16 m/s² | Responsive, slight weight |
| Hero, wet pavement | 10 m/s² | 11 m/s² | Longer stop, still fair |
| Hero, shingle | 8 m/s² | 9 m/s² | Feet dig in |
| Ordinary NPC | 5–8 m/s² | 6–10 m/s² | Less athletic |
| Shambler | 3–5 m/s² | 4–7 m/s² | Committed, clumsy |
| Helper following | 10 m/s² | 12 m/s² | Keeps up without rubber-banding |
| Swimming | 1.2 m/s² | drag-dominated | Water resists |

These are game-feel caps, not claims that every human accelerates identically.
The important law is finite acceleration and a stopping distance:

```text
stopping distance ≈ v² / (2 × braking acceleration)
```

At 4.0 m/s and 16 m/s² braking, the hero stops in about 0.50 m. At wet
11 m/s², about 0.73 m. That difference is visible without becoming ice skating.

### 4.4 Turning and lean

- Facing turns toward movement direction with angular acceleration, not instant
  snapping, except for attack facing assists already in combat.
- Maximum ordinary turn rate: **540°/s** at walk, **360°/s** at run.
- A 180° reversal at run takes a visible plant-and-turn step; it must not delay
  silence escape. During telegraphs, allow the faster turn profile.
- Body lean into acceleration:

```text
leanAngle = clamp(atan(horizontalAcceleration / g), -18°, +18°)
```

- Lateral lean in turns uses centripetal acceleration `v² / r`, capped at 15°.
- Head stabilises against torso lean; eyes and cap brim should not wobble like
  jelly. Humans stabilise gaze.
- Weapons and shields lag rotation by 30–60 ms according to mass.

---

## 5. Friction and surfaces

Friction is the maximum horizontal force the ground can provide:

```text
F_max = μ × m × g
a_max = μ × g
```

Real shoe/surface coefficients vary widely with material, water, contamination
and tread. Dry textured asphalt can be roughly 0.5–0.9; wet asphalt often falls
toward 0.4–0.65, while wet paint and metal covers can be far lower. The game
should use the *ordering* and visible consequences, not pretend one number is a
universal constant.

### 5.1 Surface table

`μ` below is the gameplay traction coefficient before class/state caps.

| Surface | Dry μ | Wet μ | Movement consequence |
|---|---:|---:|---|
| Textured asphalt | 0.75 | 0.55 | Reliable road grip |
| Concrete paving slabs | 0.70 | 0.48 | Slightly longer wet stop |
| Brick/block paving | 0.68 | 0.45 | Uneven foot plants |
| Cobbles/setts | 0.62 | 0.38 | Careful turns, ankle roll visual |
| Painted road marking | 0.55 | 0.28 | Brief slide only if authored/visible |
| Metal drain/manhole | 0.45 | 0.22 | Small hazard patch, never hidden |
| Wood decking / pier boards | 0.60 | 0.35 | Wet boards are treacherous |
| Short grass | 0.65 | 0.45 | Soft, slower acceleration |
| Mud | 0.45 | 0.30 | Foot sink, spray, stamina flavour |
| Dry shingle | 0.55 | 0.50 | Energy lost shifting stones |
| Wet shingle | 0.50 | 0.45 | Heavy steps, less slide than paint |
| Sand | 0.50 | 0.55 | Wet sand firms up |
| Indoor tile/lino | 0.55 | 0.30 | Only in authored interiors |
| Ice/frost | 0.18 | 0.12 | Future hazard; telegraph clearly |

Rules:

- Surface is sampled under the support foot/COM, blended over 0.15 m at borders
  so one toe on a drain cover does not spin the hero.
- Rain state changes wet values gradually; liberation does not magically dry a
  street unless the weather system says so.
- No random falls from ordinary wet pavement. Slipping is a designed state with
  visible cause, recovery animation and fair consequence.
- Enemies use the same surface table. Fairness is symmetrical unless a creature
  type explicitly has claws, studs or supernatural footing.
- Barricades, crates and signs have their own friction/restitution; see §10.

### 5.2 Static vs kinetic friction

- Standing characters resist small pushes until impulse exceeds a stance
  threshold.
- Once sliding, kinetic friction is **75%** of static friction.
- A character who is braced (Breakwater shield planted, Dot with oar grounded)
  gains a stance multiplier, not infinite mass.
- Pushing a crate uses static friction first; once moving, it is easier to keep
  moving and harder to stop precisely.

---

## 6. Balance, posture and recovery

Walking is controlled falling: the COM moves relative to the support foot, then
the next step catches it. The game does not need a full biomechanical solver to
show that.

### 6.1 Visual balance model

- Pelvis vertical bob: about **0.04–0.05 m** over a normal gait cycle.
- Pelvis lateral shift: about **0.03–0.04 m** toward the support foot.
- Torso counter-rotates against pelvis; arms swing opposite the same-side leg.
- Head remains comparatively stable.
- Shamblers exaggerate lateral shift and delay the catch step.
- Officials keep an upright, narrow-base posture; when startled, their recovery
  step is late and comic, but not random slapstick during serious beats.
- Dot's balance is low and wide: small steps, oar as a third contact when idle.
- The Prime Mandator barely sways. Stillness is characterisation.

### 6.2 Capture point and stumble

For knockback and pushes, estimate whether the COM can be caught by a step:

```text
capturePoint = comPosition + comVelocity / sqrt(g / comHeight)
```

- If the capture point remains within reachable step distance, play a recovery
  step and keep control.
- If it exceeds reachable distance, enter `stumble` for 0.35–0.70 s.
- If impact/impulse is severe, enter `knocked-down` or ragdoll-lite.
- Hero stumble must not lock main weapon/skill 1 or movement input beyond the
  authored recovery; it is not a second silence by another name.
- Repeated small hits cannot chain-stumble the hero forever. Add 1.0 s balance
  grace after a hero stumble, separate from silence grace.

### 6.3 Crowd contact

- Soft separation steering remains the first layer.
- Physical contact uses capsule-vs-capsule positional correction split by inverse
  mass, capped per step.
- Ordinary NPCs yield sideways; officials brace and complain; shamblers keep
  coming; helpers protect their space without shoving the hero.
- No character may be pushed through a wall, off a quest trigger, or into a
  telegraph ring by crowd correction.

---

## 7. Foot planting and gait

Foot planting is where human physics becomes visible. If feet slide, the whole
body looks weightless no matter how good the textures are.

### 7.1 Rules

1. **Code speed and clip speed must match.** Use stride length ÷ cycle time or
   scale playback within the existing 0.75–1.35 clamp. Beyond that, change gait.
2. During stance, the planted foot is locked in world space. It does not skate
   backward under the body.
3. Swing foot follows an arc with toe clearance:
   - pavement: 0.02–0.04 m;
   - shingle/grass: 0.05–0.08 m;
   - stairs: tread-aware clearance.
4. Heel strike, flat foot, heel rise and toe-off are separate poses/phases.
5. Foot yaw follows travel direction with small individual variation; feet do
   not point through each other on turns.
6. On slopes, ankle pitch aligns the sole to the ground normal within joint
   limits; pelvis height adjusts so knees do not hyperextend.
7. Turning uses step turns at low speed and curved running steps at high speed.
   No spinning on one planted foot like a ballerina unless the Scrapper is
   deliberately showing off.
8. Acceleration shortens the first step; braking lengthens the plant step and
   lowers the pelvis.
9. Wet surfaces add splash at heel strike/toe-off; shingle adds stone shift and
   a crunch; mud adds sink and delayed toe-off.

### 7.2 IK budget

- Hero and nearest helper: two-bone leg IK + pelvis height correction.
- Near NPCs/enemies: foot-height correction only.
- Far crowd: authored clips, no IK.
- Maximum full foot-IK characters: **4** on Low, **8** on High.
- IK is visual. Collision capsule and gameplay position remain authoritative.

### 7.3 Accessibility

- Reduced-motion setting lowers camera bob, lean exaggeration and cloth sway;
  it does not change speed, friction or dodge capability.
- Footstep audio/splash cues must not be the only signal for hazards.
- Balance/stumble states need clear silhouettes, not just small foot movement.

---

## 8. Knockback, impacts and momentum transfer

### 8.1 Impulse model

Combat effects specify impulse, not a fixed teleport distance:

```text
Δv = impulse / mass
```

Example: a 240 N·s shove gives:

- Breakwater (96 kg): 2.50 m/s;
- Scrapper (80 kg): 3.00 m/s;
- Boffin (68 kg): 3.53 m/s;
- Dot (62 kg): 3.87 m/s before stance/friction.

Then ground friction decelerates the slide. This naturally makes heavy/braced
characters harder to move and light characters more dramatic, without separate
magic distances per class.

### 8.2 Caps and stance

- Ordinary enemy knockback on hero: Δv cap **3.5 m/s**.
- Boss/telegraphed knockback on hero: Δv cap **5.0 m/s**, with clear warning.
- Hero knockback on ordinary enemies: Δv cap **6.0 m/s**.
- Breakwater braced: effective mass ×1.6 for horizontal impulses.
- Dot grounded with oar: effective mass ×1.35.
- Airborne characters receive full Δv; no ground friction until landing.
- Knockback direction is horizontal unless the effect is explicitly a launch.
  Launches use vertical velocity and gravity, not a scripted arc that ignores
  ceilings.
- Wall impact converts remaining velocity into a thud, camera-safe shake,
  damage only if the effect says so, and a recovery step. No bouncing off brick
  like a tennis ball: restitution for bodies is **0.05–0.12**.

### 8.3 Hit reaction

- Light hit: torso impulse, head lag, one recovery step.
- Heavy hit: capture-point check, stumble or knockdown.
- Shield block: impulse transfers to feet/ground; shield arm compresses,
  Breakwater slides less but still moves.
- Defib, Tesla Kettle, Arc Rivet and Thermite effects need distinct physical
  reads: jolt, chain arc, puncture snap and burning scatter are not the same
  generic push.
- Hit-stop, if used, is 30–60 ms and never extends silence/telegraph timers in
  a way that changes fairness. Pause rules remain explicit.

---

## 9. Ragdoll-lite

### 9.1 Purpose

Ragdoll-lite sells weight after death or knockdown. It is not a replacement for
animation, AI or character control.

Use it for:

- enemy death falls;
- heavy knockdown;
- being thrown by a telegraphed boss effect;
- falling from a ledge after control is lost;
- selected prop/body interactions in cutscenes.

Do not use it for:

- ordinary walking, talking or quest NPCs;
- the living hero under player control;
- Dot or named helpers in a way that can break quest state;
- every corpse in a crowd.

### 9.2 Model

A position-based dynamics (PBD/Verlet) chain of **10–12 segments**:

- pelvis, chest, head;
- upper/lower arm ×2;
- upper/lower leg ×2;
- optional coat skirt points are cloth, not body mass.

Each segment is a capsule/sphere with mass fraction. Constraints:

- distance constraints for bones;
- joint angle limits for neck, shoulders, elbows, hips and knees;
- ground/static collision for segment endpoints;
- no self-collision in v26;
- damping high enough to settle in 1.5–2.5 s;
- sleep when velocity stays below threshold for 0.4 s;
- fade, sink or convert to a static fallen pose after settle, according to
  content rating and quest needs.

Blend from animation pose over **0.08–0.15 s** so limbs do not snap. For
knockdown recovery, blend back to a get-up clip from the nearest authored pose
(back, front, side). If pose classification is ambiguous, use a scramble-up.

### 9.3 Caps

- Low quality: **1** active ragdoll-lite body.
- Medium: **2**.
- High: **3**, only within 18 m of camera.
- Additional deaths use authored fall clips.
- Ragdoll bodies do not block quest paths, doors, barricade placement or silence
  dodge space. They are visual after the gameplay event resolves.
- No gore, limb separation or comedy flailing. Tone is gritty, satirical and
  human; bodies settle with weight.

---

## 10. Props, destructibles and sandbox physics

Existing sandbox-lite objects should obey the same laws:

| Object | Mass | Friction | Restitution | Behaviour |
|---|---:|---:|---:|---|
| Wooden crate | 12–25 kg | 0.55 | 0.10 | Pushable, smashable, splinters fall |
| Mandate barrier | 35–60 kg | 0.65 | 0.05 | Hard to shove, enemies break through |
| Mandate sign | 8–15 kg | 0.50 | 0.08 | Topples around base hinge |
| Wheelie bin | 15 kg empty, 45 kg full | 0.45 + wheels | 0.15 | Rolls in facing direction, tips if hit high |
| Traffic cone | 3 kg | 0.60 | 0.25 | Skitters, settles on side/base |
| Bottle/can | 0.3–0.8 kg | 0.35 | 0.35 | Small projectile/debris only |
| Barricade placed by player | anchored | — | — | Gameplay object; enemies damage it, physics does not drift it |

Rules:

- Push force is limited by character traction: `F ≤ μ × m_character × g`.
- A heavy object accelerates slowly and keeps momentum; it cannot be flicked
  around corners.
- Toppling checks COM over base edge. Tall signs and bins fall when pushed high,
  slide when pushed low.
- Debris pieces are cosmetic, pooled and capped. Loot remains gameplay data, not
  a physics body that can roll under a house and soft-lock a quest.
- Placed barricades remain grid-snapped and placement-blocked from quest paths
  and silence dodge rings, as already designed.

---

## 11. Coat, cloth and secondary motion

No full cloth simulation in v26. Use bones/Verlet strips driven by body motion,
wind and rain.

### 11.1 Breakwater coat

- 4–6 coat-skirt points/bones.
- Each point has mass, gravity, damping and distance constraints to waist/hem.
- Coat lags acceleration and turning; it swings outward in a turn and settles
  after stopping.
- Wet coat: mass ×1.25, damping higher, swing amplitude lower, hem darker.
- Collision is a simple capsule around legs; coat must not clip through thighs
  in run, kneel, charge or get-up.
- Wind applies force by exposed area; gusts are seeded and shared with rain,
  banners and trees so the street agrees with itself.

### 11.2 Other secondary motion

- Boffin coil pack/cables: spring sway, limited angle, no cable through torso.
- Medic bag/straps: short pendulum motion.
- Scrapper shirt/hood: small lag only; jeans do not become jelly.
- Dot's scarf/oilskin: heavier, slower sway.
- Hair, caps and goggles stay attached; cap brim may flex in wind, not detach
  randomly.
- Banners, bunting, washing and Mandate posters use the same wind field.
- Secondary motion is cosmetic and first to degrade under quality governor.

Spring model:

```text
a = -k(x - rest) - c v + windForce / mass
```

Clamp displacement and angle. If a spring needs heroic tuning to avoid exploding,
it is too stiff for a phone game.

---

## 12. Projectiles and thrown objects

### 12.1 Ballistic model

Thrown jars, bottles, debris and lobbed gadgets use:

```text
v += gravity × dt
v *= exp(-drag × dt)
p += v × dt
```

- Gravity: 9.81 m/s².
- Drag coefficient by object: dense jar 0.02–0.05 /s; light debris 0.25–0.60 /s.
- Initial velocity comes from hand/shoulder position, not hero centre.
- Throw animation release point and projectile spawn must agree.
- Aim assist may adjust initial direction within a small cone; it must not bend
  the projectile after release.
- Swept sphere collision prevents tunnelling through people, signs and railings.
- Bounce uses surface restitution and friction; breakable objects break on first
  hard impact instead of bouncing forever.

Useful reference: a 12 m/s throw at 35° travels roughly 13–14 m before returning
to release height, ignoring drag. A 18 m/s throw at 30° travels roughly 28 m.
That is why Thermite Jam Jars need authored range caps and aim arcs in UI if
they are meant for street-scale combat.

### 12.2 Fast projectiles

- Arc Rivet: very fast, slight travel time, negligible drop at combat range.
  Show tracer/arc; do not pretend it is a thrown object.
- Heckler projectile: visible, dodgeable, telegraphed. It replaces instant
  hitscan in the helper-AI direction and must respect LOS and cover.
- Silence: remains a ground telegraph ring, not a projectile that can be
  blocked by a lamppost in a way the UI did not explain.
- Enemy projectiles have speed caps and spawn tells so phone players can react.
- Maximum live gameplay projectiles: **24**; cosmetic debris separate pool.

### 12.3 Arcs and fairness

- Lobbed enemy attacks show landing ring/shadow before impact.
- Player thrown-object preview, if added, shows the first part of the arc and
  landing marker; it must account for gravity honestly.
- Projectiles do not home after release unless the gadget fiction explicitly
  says so and the UI teaches it.

---

## 13. Vehicles and collision

Modern vehicles are heavy machines, not large NPCs.

### 13.1 Mass and motion

| Vehicle | Mass | Notes |
|---|---:|---|
| Bicycle/e-bike | 18–28 kg + rider | Rider balance matters |
| Delivery scooter | 110–150 kg + rider | Top box raises COM |
| Motorbike | 180–260 kg + rider | Lean in turns |
| Hatchback/EV | 1,200–1,800 kg | EV battery low COM |
| SUV/police estate | 1,700–2,400 kg | Long braking distance |
| Van | 2,000–3,500 kg | High COM, wide turns |
| Bus | 10,000–18,000 kg | Route vehicle only |

- Parked vehicles are static oriented boxes/capsules with rounded corners.
  Characters slide around them; they do not push a hatchback sideways.
- Moving vehicles follow authored lanes/paths with acceleration, braking and
  steering limits. They are kinematic threats, not free rigid bodies.
- Braking distance:

```text
d = v² / (2 × μ × g)
```

At 30 mph (13.4 m/s), wet μ=0.45 gives about 20 m braking distance before
reaction distance. Town traffic in gameplay should therefore be slow, sparse,
clearly signalled, or separated from combat arenas.

### 13.2 Character-vehicle contact

- Low-speed nudge (<2 m/s): character steps/stumbles aside, vehicle brakes.
- Moderate contact: knockdown/knockback away from vehicle path, damage by
  designed table, camera-safe.
- High-speed contact: severe outcome only in clearly authored danger areas.
  Do not spawn unavoidable traffic through a quest fight.
- Vehicle collision uses swept oriented box vs capsule. Wheels/arches are not
  separate traps for feet.
- Characters cannot stand inside a vehicle footprint, climb onto a bonnet by
  accident, or be pushed through a wall by a reversing van.
- Police vehicles follow the same physics. Battenburg livery does not repeal
  momentum.
- Bicycles/scooters can topple; cars do not flip from a baton hit.

### 13.3 Traffic fairness

- No moving vehicle crosses a silence telegraph arena during the cast.
- Headlights, engine/tyre audio and road markings warn before entry.
- AI Director may delay traffic during peak combat.
- Liberated streets can have calmer traffic; grey streets have official vehicles
  behaving with bureaucratic menace, but still obey braking physics.

---

## 14. Water: wading, swimming and the sea

St Leonards and Hastings require water to behave like water, not blue floor.

### 14.1 Buoyancy and drag

Archimedes:

```text
F_buoyancy = ρ_water × V_displaced × g
F_drag = ½ × ρ_water × C_d × A × v²
```

Human body density is close to water and changes with lung volume and clothing.
For gameplay:

- Seawater density: **1,025 kg/m³**.
- Character effective density: 960–1,010 kg/m³ depending on kit/lungs.
- Buoyancy rises with submerged fraction; equilibrium floats with head/shoulders
  clear when treading water.
- Vertical bob follows waves; COM and centre of buoyancy offset makes legs sink
  unless kicking.
- Drag is quadratic: doubling swim speed needs roughly four times the force.

### 14.2 Movement states

| Depth relative to character | State | Speed |
|---|---|---:|
| Ankle to knee | Splash/wade | 85% land speed |
| Knee to waist | Wade | 55% land speed |
| Waist to chest | Deep wade | 35% land speed, balance checks on shingle |
| Above chest | Swim/tread | 0.7–1.1 m/s clothed |
| Short swim burst | Swim sprint | up to 1.4 m/s, stamina-limited |

Elite swimmers can exceed these speeds; an ordinary local in coat, boots and kit
in the Channel cannot. Class differences are small: Scrapper fitter, Breakwater
stronger but heavier kit, Medic efficient, Boffin protects gadgets.

### 14.3 Rules

- Entering water preserves momentum, then drag kills speed quickly.
- Jumping/falling into deep water converts impact to splash and submersion;
  shallow water still injures.
- Currents add velocity field; groynes and harbour walls create shelter/eddy
  zones. Rip currents are authored hazards with visual/audio warning.
- Waves push toward shore and lift the body; they do not randomly drown the
  player.
- Breath/stamina only if submersion is a designed mechanic. Default surface
  swimming should not become a timer punishment.
- Cold water effects are narrative/status only if taught and fair; no sudden
  control loss.
- Exiting requires beach slope, steps, ladder or handhold. A vertical harbour
  wall is not climbable just because the capsule touches it.
- Main weapon/skill 1 and potion rules remain clear in water. If a gadget cannot
  work wet, UI says so before the player is committed; silence still does not
  lock movement or main tools.
- Enemies obey water states too. Shamblers wade badly; officials avoid ruining
  their shoes until forced.

### 14.4 v26 scope

Implement **wading + buoyancy proof** first: depth sampling, drag, splash,
foot planting on shingle, swim state at the beach edge. Full sea swimming,
currents and boat interaction are later Act I work.

---

## 15. Wind, rain and weather forces

- Wind is a shared vector field with gusts, sheltered by buildings.
- It affects coat, banners, rain angle, trees, smoke, thrown light objects and
  sea state. It does not push a standing adult around in ordinary weather.
- Strong coastal gusts may add lean and audio, but not random movement loss.
- Rain increases surface wetness over time; drying is slower.
- Wet clothing increases mass slightly and reduces cloth swing.
- Fog is visibility, not a physical force. Mandate fog may have narrative
  pressure, but silence/telegraph fairness still applies.

---

## 16. Solver architecture for phone

### 16.1 Recommended v26 architecture

Custom lightweight system, data-driven:

```text
PhysicsWorld
  fixedStep(dt)
  characters[]      capsule controllers
  dynamics[]        crates/bins/cones/debris
  projectiles[]     swept spheres
  vehicles[]        kinematic swept OBBs
  ragdolls[]        PBD-lite, capped
  clothStrips[]     cosmetic Verlet, capped
  staticColliders[] boxes/capsules/ramps, spatial hash
  surfaces[]        friction/depth/wetness sampling
```

- Broadphase: uniform spatial hash, 4 m cells, rebuilt/updated incrementally.
- Static collision: oriented boxes, capsules, ramps and heightfield patches.
  No triangle-mesh collision for ordinary streets.
- Character-character: capsule distance + soft separation.
- Dynamic props: sphere/box approximations; sleeping when settled.
- Projectiles: swept sphere vs capsule/box.
- Vehicles: swept OBB vs capsule; authored paths.
- Ragdoll/cloth: PBD constraints, few iterations, cosmetic priority.

### 16.2 Why not add a full physics engine now?

Rapier/Cannon-style engines are excellent tools, but v26 does not need general
rigid-body stacking, joints everywhere or vehicle suspension. Adding one would
cost bundle size, integration risk, deterministic test work and another set of
tuning surprises. Revisit if sandbox building becomes freeform structural
construction or if custom collision profiling fails.

### 16.3 Budgets

Target device class remains Neil's Samsung A07 / Mali-G57 class phone, with the
existing 30 fps floor and 60 fps stretch. Neil's v20 phone verdict of roughly
90–100 fps gives headroom, but headroom is for graphics/content, not waste.

| System | Budget |
|---|---:|
| All gameplay physics CPU | ≤2.0 ms/frame average, ≤3.0 ms p95 |
| Character controllers | ≤0.8 ms for hero + active near characters |
| Collision broad/narrow phase | ≤0.6 ms |
| Projectiles | ≤0.2 ms, max 24 live |
| Ragdoll-lite | ≤0.4 ms total, max 1–3 bodies by quality |
| Cloth/secondary | ≤0.3 ms total, cosmetic degradation first |
| Dynamic props | max 32 awake, rest sleeping/static |
| Allocations in fixed step | zero steady-state |
| Draw calls / triangles | unchanged: ≤60 calls, ≤150k visible tris |

Quality governor order when frame time rises:

1. reduce cloth points/iterations;
2. reduce ragdoll count/iterations;
3. far NPC foot IK off;
4. dynamic prop sleep radius smaller;
5. projectile trail/debris density down;
6. **never** reduce silence telegraph time, hero top speed, collision integrity
   or input responsiveness to save CPU.

### 16.4 LOD tiers

| Tier | Distance | Physics |
|---|---:|---|
| Hero/helper | always | Full controller, foot IK, cloth, balance |
| Near | ≤18 m | Controller, foot correction, knockback, ragdoll eligible |
| Mid | 18–35 m | Kinematic steering, capsule separation, authored falls |
| Far | >35 m | Path following, no ragdoll/cloth, simple avoidance |
| Off-screen quest-critical | any | State simulation only; no cosmetic physics |

---

## 17. Data tables to implement

Create one `PHYSICS` table (name illustrative) containing:

```js
{
  gravity: 9.81,
  fixedDt: 1/60,
  maxSteps: 3,
  gaits: { shuffle, stroll, walk, brisk, run },
  acceleration: { heroDry, heroWet, npc, shambler, swim },
  surfaces: { asphaltDry, asphaltWet, paving, cobbles, shingle, paint, metal, wood, grass, mud, sand },
  bodies: { breakwater, boffin, scrapper, medic, dot, npc, shambler, official, mayor, mandator },
  knockbackCaps: { heroOrdinary, heroBoss, enemy },
  fallThresholds: [...],
  water: { density, wadeFactors, swimSpeed, drag },
  budgets: { ragdollsByQuality, clothPoints, projectiles, awakeProps }
}
```

Every value needs a unit in its name or comment: `speedMps`, `massKg`,
`accelMps2`, `impulseNs`, `radiusM`. The v17 lesson stands: hidden unit
conversions create unfair mechanics.

---

## 18. Implementation order for v26

### Phase 0 — Instrumentation and regression locks

- Add physics debug overlay behind existing debug/QA route: velocity, gait,
  surface, friction, grounded state, COM/capture point, active ragdolls/cloth,
  physics ms.
- Lock current silence, quest, sandbox, phone and helper-AI regressions.
- Record hero escape distance from silence-ring centre in 0.9 s on dry/wet/
  shingle. This becomes a permanent test.

**Gate:** no gameplay change yet; measurements reproduce current behaviour.

### Phase 1 — Character controller velocity

- Replace direct position movement with velocity/acceleration/friction for hero,
  Dot/helper, near enemies and NPCs.
- Preserve top speeds, collision radius, wall sliding and quest triggers.
- Add slope/step/ground states.
- Add turning rate and lean.

**Gate:** silence escape, full quest chain and sandbox regression pass; hero
stopping distance matches table within ±10%.

### Phase 2 — Foot planting and balance visuals

- Stance-foot lock, stride/speed matching, pelvis bob/lateral shift.
- Slope ankle alignment and stair foot targets.
- Acceleration/braking step changes, recovery steps, crowd yield.
- Wet splash/shingle audio-visual hooks.

**Gate:** contact-sheet/video check at 740×360; no visible foot skate in walk/run
turns; phone motion verdict requested from Neil.

### Phase 3 — Impulse, knockback and props

- Mass/stance impulse model for combat.
- Crate/bin/cone/sign pushing, toppling and sleeping.
- Wall impact and balance grace.
- Barricade interaction unchanged in placement rules.

**Gate:** Breakwater moves less than Boffin under same impulse; no knockback into
silence ring; props cannot block quest paths permanently.

### Phase 4 — Falling, ledges and landing

- Step-down, ledge fall, landing states, roll/stumble/knockdown.
- Beach steps, bandstand platform, pier edge and Broken House thresholds tested.
- Fall damage table behind authored heights.

**Gate:** no falling through ground at 30/60/90 fps render rates; landing state
deterministic in headless tests.

### Phase 5 — Coat/cloth secondary motion

- Breakwater coat strip, Boffin cables, Medic bag, Dot scarf/oilskin.
- Shared wind field with banners/rain.
- Wet coat behaviour.

**Gate:** no leg clipping in run/kneel/charge/get-up; cloth CPU within budget;
reduced-motion setting works.

### Phase 6 — Projectiles

- Ballistic thrown objects with gravity/drag/swept collision.
- Heckler visible projectile with LOS/cover.
- Arc Rivet travel-time tracer; Thermite arc/range rules.
- Landing markers for lobbed hazards.

**Gate:** projectile cannot tunnel through hero/sign at max speed; arc preview
matches simulated landing within 0.25 m.

### Phase 7 — Ragdoll-lite

- PBD segment body, joint limits, ground collision, sleep/settle.
- Enemy death/knockdown only; quality caps; authored fall fallback.
- Get-up blend for knockdown survivors.

**Gate:** settles in ≤2.5 s, no limb explosion, no quest-path blocking, max CPU
budget respected with 3 bodies on High.

### Phase 8 — Vehicles and water proof

- Parked vehicle collision polish; one slow authored moving vehicle route with
  braking/yielding and swept collision.
- Wading depth/drag/splash and swim-state proof at beach edge.
- Traffic exclusion from silence/combat arenas.

**Gate:** vehicle cannot push hero through wall; wet braking distance matches
formula; wading speed factors measured; no drowning soft-lock.

### Phase 9 — Phone verdict and tuning

- Neil phone check: walk/run/stop/turn on Norman Road, wet Grand Parade,
  shingle beach, Dot follow, combat knockback, silence dodge, coat motion.
- Tune acceleration/lean/cloth from feel, not from spreadsheet pride.
- Only then consider hosting, on Neil's approval.

---

## 19. Acceptance tests

Headless tests should assert numbers; Neil's phone decides feel.

### Movement

- [ ] Hero reaches run top speed without exceeding it.
- [ ] Dry stopping distance from 4.0 m/s is 0.45–0.55 m.
- [ ] Wet stopping distance from 4.0 m/s is 0.65–0.85 m.
- [ ] 180° turn at run completes without capsule teleport or foot spin.
- [ ] Wall slide preserves tangential velocity and removes normal velocity.
- [ ] Step-up 0.15 m succeeds; 0.50 m obstacle does not silently climb.
- [ ] Slope 35° walkable; 50° treated as wall/slide as authored.

### Silence fairness

- [ ] From ring centre, hero exits r=2.0 m ring within 0.9 s on dry, wet and
      shingle, starting from rest and from run toward/away.
- [ ] Silence HP unchanged; attack/skill 1/movement/potion work; skills 2–3
      lock only.
- [ ] Knockback, crowd correction, vehicle and water cannot move hero into the
      resolving ring unfairly.
- [ ] Pause/phone/cutscene freezes physics and silence timers together.

### Combat/impulse

- [ ] Same impulse moves Boffin farther than Breakwater.
- [ ] Braced Breakwater moves less than unbraced Breakwater.
- [ ] Hero knockback caps respected.
- [ ] No chain-stumble lock; balance grace works.

### Falling/projectiles

- [ ] Drop heights produce expected landing states.
- [ ] Thrown jar arc matches ballistic prediction within tolerance.
- [ ] Fast projectile swept collision hits thin sign/hero capsule.
- [ ] Lobbed hazard landing marker matches impact point.

### Ragdoll/cloth/props

- [ ] Ragdoll settles ≤2.5 s, sleeps, does not block quest path.
- [ ] Coat does not clip legs in key clips; wet coat swings less.
- [ ] Crate push speed limited by traction; bin topples when pushed high.
- [ ] Sleeping props wake on impact and sleep again.

### Vehicles/water

- [ ] Parked car is immovable by character push.
- [ ] Moving vehicle brakes/yields and cannot push hero through wall.
- [ ] Wading speed factors match depth table.
- [ ] Swim buoyancy equilibrium keeps head clear; exit points work.

### Performance

- [ ] Physics CPU ≤2.0 ms average / ≤3.0 ms p95 on target phone profile.
- [ ] Zero steady-state allocations in fixed step.
- [ ] Draw calls ≤60 and visible triangles ≤150k remain intact.
- [ ] Quality governor degrades cloth/ragdoll before gameplay physics.

---

## 20. What not to do

- Do not add a full rigid-body engine just because it is available free.
- Do not simulate every brick, raindrop, shingle stone or coat vertex.
- Do not make wet streets randomly trip the hero.
- Do not use ragdolls for living quest characters.
- Do not let physics decide quest completion, dialogue availability or silence.
- Do not hide lethal falls, traffic or slippery hazards behind the camera.
- Do not use real-world injury simulation. Weight and consequence, not gore.
- Do not copy another game's character controller constants without testing them
  against Crusade Britain's scale, camera and silence rules.

---

## 21. Research notes and sources

Internal authorities:

- `WORLD_SCALE.md` — true-metre bodies, vehicles, doors, collision radius.
- `V18_MECHANICS_SPEC.md` — silence, telegraphs, effective hero speed, fairness.
- `V24_MOTION_ANIMATION_PREP.md` — stride/speed matching, foot skate, coat rules.
- `PERF_CHECKLIST.md` — A07 frame-time and draw-call/triangle budgets.
- `AI_IN_GAME_RESEARCH.md` — cheap readable systems over simulation theatre.

External grounding used for ranges, not copied design:

- Gait definitions and centre-of-mass displacement: normal step length about
  0.70 m, stride about 1.44 m, COM vertical change about 0.05 m and lateral
  shift about 0.04 m.  
  https://www.physio-pedia.com/w/index.php?title=Gait_Definitions&oldid=316394
- Walking trial values showing preferred speed around 1.33 m/s and fast walking
  around 1.88 m/s, with cadence/step length rising and step width falling as
  speed increases.  
  https://www.researchgate.net/profile/Chris-Hayot/publication/236229364_Biomechanical_modeling_of_the_3D_center_of_mass_trajectory_during_walking/links/00b7d51935977b7552000000/Biomechanical-modeling-of-the-3D-center-of-mass-trajectory-during-walking.pdf
- Friction ranges for rubber on asphalt/concrete and the drop under lubrication;
  wet paint/metal treated as low-grip hazards.  
  https://bramptonbrick.com/sites/default/files/resource_file/Tech%20Note%20L2%20-%20Coefficient%20of%20Friction%20Testing%20for%20Pavers%20and%20Slabs.pdf
- Swimming drag/buoyancy framing: drag rises with velocity squared, human body
  density is close to water, and recreational speeds are far below elite speeds.  
  https://www.mysimulator.uk/content/articles/swimming-hydrodynamics.html
- General game-physics practice: fixed timestep, simple collision shapes,
  capsule character controllers, ragdolls blended with animation, and control
  feel taking priority over physical purity.  
  https://www.softsapien.com/blog/game-physics-explained-collisions-rigid-bodies-stability/

---

## 22. Decisions for Neil, with defaults already chosen

No decision blocks v26 design. Defaults are implemented unless Neil overrules:

1. **Hero gait:** analogue/context walk-run, preserving current top speed.
2. **Slipping:** designed hazard patches only, no random wet-street falls.
3. **Ragdoll-lite:** enemy death/knockdown only; living hero stays controlled.
4. **Swimming:** wading/buoyancy proof in v26, full sea swimming later.
5. **Vehicles:** parked collision + one slow authored moving route proof; no
   free-driving system.
6. **Physics engine:** custom lightweight solver; revisit only on profiling
   evidence or freeform structural building.
