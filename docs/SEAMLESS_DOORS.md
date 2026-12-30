# Crusade Britain — Seamless Doors Standard (every enterable building)

Neil (boss, final word), 2026-12-30, after phone-testing the shop:

> "When you get near the door of the shop the door should just open and
> you should be able to just transition from the street into the shop
> without anything coming up at the bottom of the screen, any prompts
> like that — you should be able to just walk in and out of the door.
> Get that implemented." … "Seamless door across board, every
> enterable building."

This is the **builder standard**. It supersedes the prompt + 0.4 s
fade entry in `INTERIORS.md` §2.1. Reference implementation:
`slice/v30-seamless-doors-overlay.js` (`window.CB30Doors`), built and
headless-tested in v30 (`slice/test-v30.mjs`). £0, canon locked,
silence fairness untouched.

## 1. The rule in one line

**Walk at a door and you are through it.** The door opens as you
approach, you cross the threshold under your own movement, and you
walk back out the same way. No button, no bottom-of-screen prompt,
no fade, no loading screen — for every enterable building, shop,
house, church, Stronghold door and district gate, in every county.

## 2. Numbers (data, not vibes — `CB30Doors.STANDARD`)

| Constant | Value | Why |
|---|---|---|
| Approach radius | 3.2 m | Leaf is visibly opening before you arrive |
| Swing time | ~0.55 s eased | Reads as a real door, never snaps |
| Open angle | 1.85 rad inward | Clears the doorway lane |
| Ajar angle (wary) | 0.38 rad | Threshold talk, keeper in control |
| Threshold lane half-width | 0.95 m | Forgiving; guidance centres you |
| Cooldown after crossing | 900 ms | Anti-bounce; turning straight back out still works |
| Re-arm distance (instance doors) | 1.6 m | No re-enter loop on exit |
| Bottom prompts | **never** | Bottom is thumbs/joystick territory |
| Fade | **none** | Pocket swap hides behind the swing |

Door leaf true-metre (`WORLD_SCALE.md`): 1.981 × 0.762 m, handle
0.95 m. One merged draw call per leaf. Interior leaf closes behind
you and swings out as you approach to leave.

## 3. How a builder adds a door (registry, not prompts)

Doors are **data + two callbacks**. Never write a new prompt, fade or
proximity button for a building — register the door:

```js
CB30Doors.register({
  id: "dot-front-door", label: "Dot's front room", kind: "interior",
  ext: { x, z, planeZ, hingeX, leafW, leafH, colour, trim },
  int: { pocketX, pocketZ, doorX, exitZ, hingeLocalX, leafW, leafH },
  state: () => "open" | "helper" | "wary" | "hostile" | "sealed",
  inside: () => bool,
  enter: () => bool,   // trust/save/pocket swap, instant
  exit:  () => bool    // land on the step, clear of the plane
});
```

The engine owns: approach swing, threshold-plane crossing, door-
centre guidance (gentle pull inside the lane — never a doorway
alignment minigame), cooldown, legacy-prompt suppression, and the
top-of-screen threshold talk card. Instance/Stronghold doors use
`kind: "instance"` with a walk-onto trigger radius; their exit stays
the instance panel Leave (a dungeon exit is a menu beat, §6).

## 4. Trust still owns the lock (locks are social)

Seamless does not mean unlocked. Door state is data from trust /
liberation (`RESISTANCE_PROGRESSION.md`, `INTERIORS.md` §2.3):

| State | Leaf | Walking at it |
|---|---|---|
| Open / Helper / Safehouse | Swings wide on approach | Walk straight in and out |
| Wary | Cracks ajar | Threshold talk at the door — **top card**, choices; sway → keeper opens it, you walk in |
| Hostile / watched | Stays shut | Refusal bark on the top card; respecting it earns trust; never combat |
| Mandate-sealed | Shut, notice/tape | Story beat opens it; never a lockpick minigame |
| Shop closed (hours/order) | Shut, lit window | Hours card on the top card; grey areas may reopen when freed |

Conversation/trade UI lives at the **top** of the screen or in-world,
only while it is relevant (threshold talk; trade only at the
counter). Nothing door-related ever appears at the bottom.

## 5. Transition mechanics (pocket rooms stay)

Pocket interiors (`INTERIORS.md` §2.1) remain the architecture —
true-metre terraces are not hollow shells. What changed is the
crossing: hero crosses the exterior threshold plane inside the lane →
enter callback swaps to just inside the interior door, same heading,
mid-swing, no fade element. Exit reverses it, landing on the step
clear of the plane. Exterior/interior culling, camera dollhouse,
save (`interiorId` + position, reload indoors) unchanged. Enemies
stop at the door; zero silence casters indoors; sanctuary rules
unchanged. Co-op: host owns door/trust state; second player crossing
triggers the same swap (designed, not built).

## 6. Exceptions (named, not loopholes)

- **Stronghold/instance exit** = panel Leave (checkpoint/wipe beats
  need a menu). Entry is still walk-onto, prompt-free.
- **County/district travel** = journey beat (train/boat/coach) per
  `COUNTY_ZONES.md`; the gate door itself is seamless.
- **Talk Screen cutscenes** for main NPCs remain, triggered by
  talking, never by a door prompt.

## 7. Acceptance gate (every new enterable building)

- [ ] Walk in and back out at 740×360 with joystick only — no tap,
      no bottom UI, no fade, door visibly swings both sides.
- [ ] Turn straight back out immediately after entering — works.
- [ ] Wary/hostile/sealed states behave per §4; trust not bypassed.
- [ ] No soft-lock: exit always reachable; reload indoors restores.
- [ ] Silence regression green; zero casters indoors; enemies stop
      at the door.
- [ ] Screenshots approach / inside / back-out in `slice/shot-vNN-*`.
- [ ] Neil A07 phone verdict on feel (headless ≠ phone).

## 8. v30 proof (built)

- Norman Road corner shop: full seamless walk in/out, swinging leaves
  street + interior, wary threshold top card → sway → walk in, trade
  card top-only at counter, legacy `#cb26door`/`#cb26shop` bottom UI
  suppressed, fade elements removed.
- Bandstand Vaults steps: walk onto steps → instance, bottom door
  button suppressed.
- `slice/test-v30.mjs`: 20 PASS / 0 FAIL / 0 errors (740×360 walk
  in/out + wary + beach + vaults; 915×412 + 360×740 boot).
- Honest limits: only two enterable doors exist in Zone 1 today;
  every future interior/Stronghold/county door registers here.
  Headless movement is slow-motion (SwiftShader); swing/crossing
  feel needs Neil's A07 verdict. Not hosted — Neil approves hosting.
