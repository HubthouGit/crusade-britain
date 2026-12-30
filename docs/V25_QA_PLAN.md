# Crusade Britain v25 — QA / Phone Motion Gate Plan

For Neil (boss) and the v25 implementer/tester. 2026-12-30.
**Planning only — no game files edited by this document.**

**Base:** `slice/Crusade_Britain_v24_Graft.html` (single self-contained,
~858 KB, £0, not hosted; live remains v20). v24 must stay byte-untouched;
v25 is a new file in the same lineage. (Not the old Dec-29 "3D v25" —
this is v24 Graft + 1.)

**Assumed v25 scope** (from `PROJECT.md` "Next" + bake-off verdict):
bake the Mesh2Motion batch + 100STYLE gaits into a shared animation
library on the 22-bone rig and graft it onto v24, judged at the phone
motion gate. If Neil widens v25 scope, this plan's regression half still
applies unchanged; add a section per new system before building it.

**Companions:** `V24_MOTION_ANIMATION_PREP.md` (18 procedural clips,
timings, speed-matching, motion gates §9),
`slice/mocap-bakeoff/BAKEOFF_VERDICT.md` (Mesh2Motion + 100STYLE
winners, licence rules), `slice/mocap-bakeoff/PROCEDURAL_BASELINE.md`
§5 (scoring rubric — this plan operationalises it),
`PERF_CHECKLIST.md` (device budgets), `CAMERA_HUD_PHONE.md`,
`V24_HELPER_AI.md`, `V24_HUD_ICONS.md`.

**Honest label rule:** headless Chromium proves logic, layout and
zero-errors. It proves nothing about phone FPS or motion feel
(SwiftShader smoke only, as v18–v24). Motion quality and FPS are only
"passed" when Neil's phone says so. Never report headless fps as a
phone promise.

---

## 1. Gate summary — what "v25 done" means

v25 ships to Neil for a phone verdict only when **all** of these hold:

1. **Motion gate (§3)** passed clip-by-clip at 740×360: every replaced
   clip passes the pass/fail gates and beats its procedural baseline
   by ≥8/100 under the baseline rubric; clips that don't, stay
   procedural. A tie keeps procedural.
2. **Regression (§5)** green: quests, silence fairness, sandbox,
   Beacon Phone, HUD, helper AI + AI stack, liberation, vehicles,
   cutscene — driven end-to-end, zero page errors.
3. **Perf budgets (§6)** held or improved vs v24 measured numbers,
   including the flagged first-frame spawn spike.
4. **Licence/credit gate (§2.3)** clean: only shippable clips in the
   build, credits present in Settings, no raw `bvh/` published.
5. **Screenshot pack (§4)** captured at 740×360 (+ 915×412 + portrait
   gate) and eyeballed by a human/agent, not just generated.
6. Neil's phone verdict requested with the file/link in the same
   message. Nothing hosted/published without his approval.

**Stop-ship (any one blocks the handoff):** a page error; silence
deducting HP, slowing, or locking attack/skill-1; a quest step that
cannot complete by playing (teleport-only completion counts as fail);
phone-open world not frozen; a clip with visible foot skate, ground
penetration, or loop pop at 740×360; draw calls >60 sustained;
an unlicensed/Quaternius-tagged clip in the shipped set.

---

## 2. Entry criteria — before QA starts

### 2.1 Build hygiene
- [ ] v25 file is a copy-forward of v24; v24 md5 recorded before and
      after the session and unchanged.
- [ ] Single self-contained HTML, no external requests (no CDN, no
      font/image fetches); boots from `file://` and from a static host.
- [ ] Version string/title updated to v25 everywhere it appears
      (title, menu, phone Settings/About if present).
- [ ] £0: no paid asset, account, or tool introduced.

### 2.2 Clip inventory frozen for the test
Record a table in the test report (one row per shipped clip):

| Field | Example |
|---|---|
| Slot | `cb_walk` |
| Source | Mesh2Motion (non-Quaternius-tagged) / 100STYLE Neutral / procedural (kept) |
| Licence | CC0 / CC BY 4.0 (+ credit line) |
| Duration / event moment | 0.90 s / steps @0, 0.45 s |
| Matched code speed | 1.36 m/s |
| Bytes in build | … |
| Gate result / score vs procedural | pass / +11 |

- [ ] Every `cb_*` slot from the 18-clip set is accounted for:
      replaced, kept procedural, or explicitly deferred. Silence cast,
      defib, kneel-patch and Dot's bell are expected to **stay
      procedural** (authored fairness timings) unless a challenger
      passes §3 in full.
- [ ] Retarget hygiene per clip: 66→22 bone map (Mesh2Motion) or
      23→22 chest-merge (100STYLE), root XZ stripped, pelvis-Y
      transferred (the zombie-float fix: bake-off float was
      +0.065..+0.182 m without it), fingers pruned, facing +Z,
      in-place, trimmed to baseline duration/event frames, resampled
      to 30 fps keys.
- [ ] One shared animation library parsed once; skeletons cloned per
      character. No per-character duplicate clip data.

### 2.3 Licence gate
- [ ] Only non-Quaternius-tagged Mesh2Motion clips ship until that
      licence conflict is re-verified; tagged clips = comparison only.
- [ ] 100STYLE credited (CC BY 4.0, Ian Mason et al.); ACCAD CC BY 3.0
      and CMU acknowledgement included **iff** those clips ship.
- [ ] Credits reachable in-game (Beacon Phone Settings, beside the
      existing HUD-icon credits: Lorc/Delapouite CC BY, Kenney CC0).
- [ ] Raw `slice/mocap-bakeoff/bvh/` not published or copied into any
      hosted folder (CMU forbids raw redistribution).

### 2.4 Test hooks (additive, never throw)
Follow the v19–v24 pattern (`CB19Q`, `CB20`, `CB23`, `CB24`,
`CB24AI`, `CB21.perf()`). v25 adds e.g. `window.CB25` exposing:
- [ ] `clips()` — slot → {source, duration, eventTime, matchedSpeed,
      bytes}; `play(slot, phase)` / `freeze(slot, t)` to pose any
      character at an exact clip time for screenshots.
- [ ] `setGait(char, gait)` / scenario poses: hero walk/run lanes,
      queue of 8, 4 shamblers, Dot follow, silence caster at 10 m.
- [ ] `metrics(slot)` — sampled @30 fps: min foot-y, max penetration,
      planted-foot horizontal speed, hips range/net drift, loop-seam
      joint delta, hand/weapon pos at event moment.
- [ ] Hooks must not change gameplay when unused, and must survive
      pause/phone-open (frozen world = frozen pose).

---

## 3. Phone motion gate (the point of v25)

Judged at **740×360 actual pixels**, gameplay camera, in-scene scale —
not upscaled contact sheets. Contact sheets are diagnostics only.
Fair-test conditions from the baseline rubric apply throughout: same
mesh/costume/props/rig/slots/durations/event moments, same blend
times and code speeds on both sides, grey (unfreed) **and**
colour-returned lighting, HUD on for telegraph clips, blind A/B with
randomised order where practical, each clip looped ≥3× at full speed
(slow-mo only as a secondary diagnostic), locomotion judged moving
across a marked 10 m at matched speed — never on the spot.

### 3.1 Pass/fail gates (any failure = clip does not ship)
- [ ] **Licence/source** logged per §2.3.
- [ ] **Timing:** duration within ±1 frame @30 fps (±33 ms) of the
      procedural baseline; event moment (hit/fire/contact/ring-full)
      within ±33 ms. Reference timings: melee 0.36 s hit @0.20 s;
      bat 0.42 s hit @0.24 s; charge 0.55 s contact @0.28 s; cast
      0.70 s fires @0.45 s; silence 0.90 s ring full @0.82 s; kneel
      1.2 s heal 0.4–0.9 s; defib 0.6 s contact @0.28 s; dodge 0.5 s
      i-frames 0.08–0.38 s; death 1.1 s ground @0.65 s.
- [ ] **Root policy:** no net root travel baked in (authored hips
      bob/kneel/death offsets excepted); no facing or scale drift;
      code owns position/collision (radius 0.30–0.35 m).
- [ ] **Ground contact:** sole penetration ≤20 mm at any sampled
      frame @30 fps; no floating >20 mm in stance clips (run flight
      phase exempt). Zombie/shamble clips specifically re-checked
      after pelvis-Y transfer.
- [ ] **Foot skate:** planted-foot horizontal speed ≤0.15 m/s at
      matched code speed. Speeds: walk 1.36 m/s (0.9 s cycle),
      run 3.39 m/s (0.62 s), queue shuffle ~0.35 m/s, shamble
      ~0.55 m/s; `timeScale = speed/matchedSpeed` clamped 0.75–1.35,
      beyond that switch gait — never just move faster under a cycle.
- [ ] **Loop seam:** no visible pop at 740×360; seam joint delta
      ≤ baseline. Idle/walk/run/shuffle/shamble/talk/wave all looped
      ≥3× in the test.
- [ ] **Weapon/prop:** grip maintained at the event moment (check at
      hit frame, not idle); shield/coat no leg/body clipping in
      run/charge/kneel; cap rigid to head; coat sway present, no
      jelly.
- [ ] **Telegraph fairness:** silence cast readable as danger at 10 m
      in a grey street (raised arm + ring together, attack/skill-1
      lit in HUD); melee wind-up distinguishable from idle at
      gameplay distance; heckler ring never smaller than true hit
      radius (v24 honest-ring fix must survive).
- [ ] **Cost:** shared library ≤2 MB total (blockout set was ~55 KB
      raw; expect far under), no per-frame allocation in the anim
      update, 10–14 alive animated at the 30 fps floor (§6).

### 3.2 Scored comparison (≥8/100 to replace procedural)
Score per clip, locomotion/combat weighted double, categories per
baseline rubric: silhouette & readability 20, timing/weight/
anticipation 15, locomotion & contact 15, naturalism 15, character
identity & telegraph 10, transitions & interruptibility 10,
secondary motion & props 5, technical cost & editability 10.
Anchors 0–5 (3 = baseline-equivalent).
- [ ] Challenger beats procedural by **≥8 points overall** and loses
      no single category by more than 1 anchor step, else procedural
      ships. Record scores in the §2.2 table — "looks better" without
      numbers is not a pass.
- [ ] Identity check per population, not generic-human: Breakwater
      planted/economical, shield leads, cap/coat silhouette survives
      every clip; Scrapper loose/bouncy; Medic upright/purposeful;
      Boffin stoop/busy hands; shambler asymmetric drag + head loll;
      officials upright chin-up swagger; queue bowed shuffle,
      uniform posture, phase-offset timing; Dot bell/wave readable.

### 3.3 Motion scenarios (drive these, don't just pose them)
- [ ] **10 m lanes:** hero walk and run across a marked 10 m at
      matched speed, side-on and gameplay camera; no skate, footstep
      audio/dust on the planting foot at step moments
      (walk @0/0.45 s, run @0/0.31 s).
- [ ] **Blend ladder:** idle→walk→run→idle; locomotion→attack→
      locomotion (fades 0.18 s / 0.08–0.12 s / 0.15 s); hit-react
      interrupts everything except dodge i-frames and silence
      telegraph; dodge-roll out of walk and out of attack recovery.
- [ ] **Combat sync:** melee/bat/charge/defib hit frame aligns with
      VFX, hit-stop (30–50 ms heavy), sound and damage number —
      screenshot at the event frame, not near it.
- [ ] **Crowd:** queue of 8 + 4 shamblers, phase-offset, ±8%
      timeScale variance; no synchronised bobbing, heights vary,
      nobody breathing in unison.
- [ ] **Helper motion:** Dot station idle → follow (catch-up gait
      switch, no skate when speeding) → escort walk-out → fight with
      oar; turn-in-place yaw caps respected (hero ~540°/s, shambler
      ~240°/s, queue ~180°/s), no ice-skating pivot.
- [ ] **Kneel/defib/death:** both hands reach the patient point;
      death falls, ground @0.65 s, settles without ground clip or
      corpse sliding; corpse doesn't block quest interact.
- [ ] **Secondary motion:** coat panels + wind sway, shield 40 ms
      lag on swings, head counter-pitch in run (~40% of spine pitch),
      dialogue head-track within ±35° yaw. Present but never jelly.
- [ ] **Class swap:** all 4 classes (Breakwater/Boffin/Scrapper/
      Street Medic) idle/walk/attack in their kit — motion identity
      and weapon grip correct per class, no T-pose flash on swap.
- [ ] **Pause/phone freeze:** opening the Beacon Phone mid-swing
      freezes pose and timers; closing resumes the same swing (no
      restart, no skip to hit frame).

### 3.4 Fail-fix order
Timing → speed match → blend times → root offsets → secondary lag →
clip replacement. Never fix motion with more polygons. If a clip
fails twice, procedural ships and the failure is logged — v25 is not
blocked by one stubborn gait.

---

## 4. Screenshot pack (740×360 primary)

All shots `slice/shot-v25-740-<name>.png` at exactly 740×360, plus
`shot-v25-915-phone.png` (915×412) and `shot-v25-portrait.png`
(portrait gate). Motion needs **strips**, not single frames: for each
strip, capture the listed phases via `CB25.freeze()` (or timed
captures) and also save one full-frame gameplay shot per scenario.
Every shot eyeballed; a shot nobody looked at doesn't count.

### 4.1 Motion strips (phases as fraction of clip)
- [ ] `motion-walk-strip` — 0 / 0.25 / 0.5 / 0.75, side-on, 10 m lane
- [ ] `motion-run-strip` — 0 / 0.25 / 0.5 / 0.75 incl. flight phase
- [ ] `motion-melee-strip` — wind-up / hit @0.20 s / recover, HUD on
- [ ] `motion-silence-strip` — cast start / mid / ring-full @0.82 s,
      caster at 10 m, grey street, HUD showing sk2/sk3 locked only
- [ ] `motion-shamble-strip` + `motion-queue-strip` — crowd framing,
      phase variance visible
- [ ] `motion-kneel-defib` — contact frames, hands on patient
- [ ] `motion-death` — fall mid / settled, no ground clip
- [ ] `motion-dot-follow` — Dot escort mid-walk-out, hero + Dot +
      queue file in frame
- [ ] `class-breakwater/boffin/scrapper/medic` — idle + attack pose
      each (8 shots or 4 paired strips)

### 4.2 World / regression shots (mirror the v24 pack for diffing)
- [ ] `menu`, `hud` (dock + skills + ghost HP), `grey-street`,
      `freed-world` (colour returned, next area still grey)
- [ ] `phone-home` (grey / No signal), `phone-freed` (Beacon 4G,
      area · FREED, bars), `phone-quests`, `phone-bag`,
      `phone-settings` (incl. new motion credits + icon credits),
      `phone-pause`
- [ ] `beacon-node` (Street Node flame/mast, Norman Road),
      `vehicles`, `vehicles-police`, `vehicles-ebikes`
- [ ] `cutscene` (Dot letterbox, 3 choices), `combat` (≥3 enemies,
      attack tokens visible in behaviour), `sandbox-buildpanel`,
      `sandbox-barricade`
- [ ] Side-by-side v24 vs v25 for `hud`, `grey-street`, `phone-home`:
      any unintended visual drift called out in the report.

### 4.3 Capture rules
- [ ] DPR and render scale recorded with the pack; shots at CSS
      740×360, not upscaled.
- [ ] No debug overlay/FPS meter in judgement shots (perf shots may
      show it, labelled as such).
- [ ] Deterministic seed/state per shot (seeded dressing seed
      20261230 in v24) so v24↔v25 diffs are meaningful.

---

## 5. Regression checklist (v24 behaviour, condensed)

Automate as `slice/test-v25.mjs` (extend `test-v24.mjs`, keep its
assertions) + `slice/test-v25-proof.mjs` for motion-specific proofs,
mirroring the v24 pair. Exit non-zero on any failure; print
`ERRORS none` only when truly none. Headless run at 740×360, plus
915×412 and portrait gate boots.

### 5.1 Quests
- [ ] Full chain by playing (interact/dialogue driven, no teleport
      completion): Dot's Bell → Form 27B → The Queue; 13 steps,
      both artefacts (Stamped Form 27B, Bandstand Lantern), Dot
      recruited, gold/XP as v24, liberation targets parade/junction/
      square = 1.
- [ ] Tracker HUD + world marker + distance/compass update per step;
      dialogue queue appends, never overwrites; interact pill/E key.
- [ ] Queue walk-out is a real escort: file walks bandstand →
      promenade, 4 wake / 2 seated grey, gate blocks completion
      until arrival (v24 arrived head z≈44.51 — same or better).
- [ ] No quest step requires skills 2–3 (silence-safe by design).
- [ ] Save round-trip: quest state, artefacts, helper recruitment
      persist across reload; corrupt/hostile save boots to menu with
      zero errors (validated keys, as v19–v24).

### 5.2 Silence fairness (Neil's rule — highest priority regression)
- [ ] Silence deals **0 HP** (assert HP before = after, e.g.
      180→180), **no speed slow**, main weapon + skill-1 + potion +
      movement always work while silenced.
- [ ] Only skills 2–3 locked, 2.0 s; HUD lock/grey on sk2/sk3 only,
      attack/skill-1 force-enabled and lit; 🔇 timer shown.
- [ ] 0.9 s ground telegraph ring (r2.0) — walk out to dodge; no
      stack/refresh, 3 s grace after, potion cleanses, caster rooted,
      cooldown 8 s. New cast animation must not shrink the readable
      telegraph or the ring (ring ≥ true radius always).
- [ ] Heckler telegraph (not hitscan) intact; heckle suppression held
      while dialogue/phone paused; F key Dot-toggle doesn't
      double-fire smash (v24 head-dev fixes).
- [ ] Fairness neighbours still hold: slam telegraph honest ring +
      rooted caster; summon cap + no chain-cast; bolt/smite range +
      LOS, no MP/CD consumed on whiff/out-of-range; dash
      collision-safe; enemy collision (no ghosting); death/respawn
      via centralised path for ranged and slam deaths.

### 5.3 Sandbox
- [ ] Smash destructibles (crates/barriers/signs) with attack/F:
      loot scrap/gold/potion chance, respawn timers (90 s / 180 s
      signs).
- [ ] Place barricades: grid-snapped 2 m, cap 12, cost 6 scrap,
      remove refund 3; collision for hero + enemies; enemies damage
      and break through.
- [ ] Blocked placements refused: on quest step, Dot's station,
      silence dodge ring, doorway. Build panel costs/undo/remove;
      scrap/barricade/repair HUD correct.
- [ ] Broken House repair stages + helper stations heal; sandbox
      save (`cb20-sandbox-v1` lineage) round-trips and migrates.

### 5.4 Beacon Phone
- [ ] Handset opens from dock/keys (Esc/P/B/Q, swipe-down, back/
      home-bar/close); rounded bezel, notch + lens, status bar real
      clock, battery = HP%, wallpaper, 9-app grid, notification card.
- [ ] **Single pause owner:** world snapshot-frozen while phone open
      (hero/enemy pos + HP + silence timer + animation pose);
      backdrop blocks game touches; resume clean.
- [ ] Apps: Quests/Bag/Map/Helpers/Class/Build/Settings/Save/Pause
      all render and navigate; minimap toggle agrees across dock
      icon, `M` key and Settings, persisted.
- [ ] Signal follows **current-area** liberation (grey = No signal;
      freed = Beacon 4G, bars, "AREA · FREED"); notch doesn't clip
      net label/signal (v24 32% notch fix holds at 740 and 915).
- [ ] Settings shows all credits: HUD icons (Lorc/Delapouite CC BY,
      Kenney CC0) + v25 motion credits (§2.3); text scale
      100/115/130% usable, panel scrolls.

### 5.5 HUD
- [ ] Dock (phone/bag/quests/map/build) bottom-centre, clear of
      joystick (x16–124) and skills/potion (x500–722) at 740×360;
      labels don't overlap; touch targets ≥44 px (48 preferred).
- [ ] Skill buttons unmoved from v24 (thumb memory), icons per class,
      cooldown sweep + ghost HP correct, duplicate-label bug (v24
      SHIELD) stays fixed; silence lock state per §5.2.
- [ ] HUD ≤15% of frame; objective/tracker/minimap don't collide;
      safe-area insets respected; debug hidden by default.
- [ ] Liberation grey→colour per area only (freed area coloured,
      next area grey), frame-rate-independent ramp (v24 raw-dt fix:
      amount >0.9 in ~6 s headless, not 92 s).

### 5.6 Helper AI + AI stack
- [ ] Dot: station / follow / escort / fight (oar) priority
      fight > escort > follow > station; utility/BT decisions at
      10 Hz; Dot can finish kills with correct XP/loot/liberation.
- [ ] Queue escort AI (§5.1), enemy separation (no stacking/ghosting,
      no synchronised shambler phase), heckler telegraph (§5.2).
- [ ] AI Director pacing calm/build/peak/relief; attack tokens 1–3,
      mercy 1 token at low hero HP; pacing only — silence untouched
      by the Director.
- [ ] Street-graph A* route (16 nodes) Broken House → Dot's stall
      still verified; seeded dressing unchanged (seed 20261230,
      24 parts, 1 mesh) unless Neil approved a change.
- [ ] Animation blending weights (idle/walk/run) sane under the new
      clips; QA bot hooks (`goto/routeTo/scenario/simulate`) work;
      dynamic quality governor steps high/med/low on frame EMA and
      applies Low FX at low without touching gameplay.

### 5.7 World / misc
- [ ] Vehicles (crossover, police Battenburg estate, e-bikes) render
      merged/rounded as v24; Hybrid Signal Beacon Street Node online,
      Town/Great Beacon tiers locked, phone signal mirrors it.
- [ ] Cutscene: Dot letterbox, 3 choices, aside + back navigation,
      HUD-behind-letterbox no worse than v24.
- [ ] All 4 classes boot, kit-swap, attack/skill-1/sk2/sk3/potion;
      audio init on start tap only, state cues (liberation sting,
      silence hit/expired, class attacks) fire; portrait gate shows
      rotate prompt; 915×412 layout holds.

---

## 6. Performance budgets

Device truth: Neil's Samsung-class phone (Helio G99 / Mali-G57,
720×1600, 90 Hz) — v20 measured ~90–100 fps there, so headroom
exists but is not a licence to spend it. Frame **time** is the
metric. Headless numbers below are regression comparators, not phone
claims.

### 6.1 Hard budgets (visible scene, per frame)
| Budget | Limit | v24 measured (comparator) |
|---|---|---|
| Draw calls | **≤60** sustained, aim 30–50 | 42–56 typical |
| Triangles | **≤150k**, aim 80–125k (shadow pass counts) | ~120–125k typical |
| First-frame spawn spike | must not exceed v24's flagged 60–61 calls / 184–186k tris; fixing it (pre-cull/warm-up) is a v25 bonus, worsening it is a fail | flagged |
| Dynamic lights | 1 directional + ≤2 point | as v24 |
| Textures | ≤1024² each, ≤8 bound, ≤~64 MB GPU | as v24 |
| Transparent overdraw | rain+fog+glow <~30% of pixels | as v24 |
| AI decision tick | ≤1.5 ms budget (CB24AI), helper tick ≤0.5 ms/frame | EMA 0.004–0.097 ms headless |
| Animation update | 22 bones × ≤14 alive (~308 bone updates); off-screen mixers paused, >25 m half-rate; zero per-frame allocation | new in v25 — measure |
| Animation library | ≤2 MB total shared; report added file bytes vs v24 (~858 KB) | blockout ~55 KB raw |
| DOM writes | state-change only (barks, pills, HUD) | as v24 |

### 6.2 Frame-time targets (phone, Neil's verdict)
- [ ] 30 fps floor (33.3 ms) worst-case: combat, 10–14 alive
      animated, crowd + rain; 60 fps (16.7 ms) stretch in normal
      street play. Report avg **and** 95th-percentile frame time,
      plus worst frame at zone entry / first shadow / shader compile.
- [ ] Minute-10 thermal: 10 min continuous play incl. combat and
      phone use; floor holds, no progressive slowdown, heat noted.
- [ ] Dynamic resolution/governor: render scale steps down when avg
      frame >28 ms for 2 s (1.25→1.0→0.85→0.7), steps up only after
      5 s under 14 ms; never auto-raises mid-combat; choice persists;
      old saved settings migrated/rescued. Pixel ratio capped
      (start min(DPR, 1.25) phones), no MSAA on Low/Medium.
- [ ] Boot: time-to-menu and time-to-playable recorded headless and
      on phone; shader/texture warm-up behind the launch gate, no
      first-combat hitch; pause rAF on `visibilitychange`, resume
      clean; repeat visits/zone re-entry don't grow memory.

### 6.3 Perf test scenes (measure all, same spots as v24)
- [ ] Grey spawn, combat (≥4 enemies + Dot fighting), beach/colour-
      returned, night/dusk, bandstand crowd (queue 8 + shamblers),
      vehicles on Norman Road, beacon node, 915×412 spawn.
- [ ] Per scene log: calls, tris, frame EMA, AI tick EMA, alive
      animated count, quality tier. Any scene over budget = fail or
      an explicit Neil-approved exception recorded in the report.
- [ ] First cuts if short, in order: render scale → dynamic shadows
      to baked/blob → bloom/post off → rain/fog particles → LOD/
      cull distance → texture size → distant anim half-rate sooner.
      Never cut: main-weapon responsiveness, joystick feel, HUD
      legibility, silence telegraph readability.

---

## 7. Test execution order

1. **Entry checks** (§2): md5, inventory, licences, hooks present.
2. **Numeric clip audit** (headless, no screenshots): `CB25.metrics`
   per clip vs §3.1 thresholds; fix timing/contact/skate on paper
   before judging feel.
3. **Motion strips + scenarios** (§3.3, §4.1) at 740×360; score
   A/B vs procedural (§3.2); decide per clip: ship / keep procedural.
4. **Automated regression** `test-v25.mjs` + `test-v25-proof.mjs`
   (§5) — full chain, silence, sandbox, phone, HUD, AI, 915,
   portrait; zero errors required.
5. **Screenshot pack** (§4.2) + v24 diff eyeball.
6. **Perf scenes** (§6.3) logged against budgets.
7. **Report to Neil:** what motion actually changed (per clip, with
   scores), screenshot pack, regression + perf numbers, honest
   limits (what headless can't prove), file/link attached, phone
   asks: walk/run feel, combat sync, silence readability, FPS
   counter + heat after 10 min. Nothing hosted without approval.

## 8. Risks / known traps

- **Zombie float** if pelvis-Y transfer is skipped (+0.065..+0.182 m
  in the bake-off proof) — §3.1 contact gate catches it; check
  shamble first, not last.
- **Quaternius-tagged clips** slipping into the shipped set — §2.3
  inventory check is a stop-ship, not paperwork.
- **Speed creep:** new gaits tempt faster code speeds; §3.1 matched
  speeds + timeScale clamp are the contract.
- **Silence regression by animation:** a prettier cast that reads
  later than 0.82 s ring-full, or a ring smaller than the hit
  radius, breaks Neil's fairness rule — §5.2 asserts behaviour,
  §3.1 asserts readability.
- **Spawn spike** (60–61 calls / 184–186k tris first frame) masked
  by averaging — §6.1 measures it explicitly.
- **Crowd sync:** same clip + same phase = dance troupe; phase
  offsets and ±8% timeScale are tested, not assumed (§3.3).
- **Save migration:** v25 must read v24-era saves (quests, sandbox,
  minimap, settings) or rescue them; corrupt-save fuzz boots clean.
- **Scope creep:** new zones/classes/systems in v25 invalidate the
  "regression = v24" assumption — Neil approves scope; QA re-plans
  before, not after.

## 9. Definition of done (v25)

Motion gate passed per clip with scores recorded (procedural kept
where it won), full v24 regression green with zero page errors,
740×360 screenshot pack eyeballed, perf inside budgets incl. spawn
spike, licences/credits clean, report + file delivered to Neil for
the phone verdict that actually decides it. £0, nothing hosted,
v24 untouched.
