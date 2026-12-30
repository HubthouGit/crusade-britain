# Crusade Britain v21 GraphicsExtreme — Graphics QA

For Neil (boss, final word), the v21 implementer, and whoever signs the
build off. £0, licence-clean, canon untouched. **This document edits no
game files and hosts nothing** — the implementer owns v21; QA owns the
gates below. 2026-12-30.

Sources, in authority order: `GRAPHICS_BIBLE.md` (wins on conflict,
§11 rulings), `GRAPHICS_SWARM_CHARACTERS.md`,
`GRAPHICS_SWARM_ENVIRONMENT.md`, `GRAPHICS_SWARM_LIGHTING.md`,
`GRAPHICS_SWARM_TEXTURES.md`, `GRAPHICS_SWARM_UI.md`,
`GRAPHICS_SWARM_VFX.md`, `PERF_CHECKLIST.md`, plus the shipped v19/v20
behaviour recorded in `PROJECT.md` / `V20_QA_PLAN.md` and `DAY_NIGHT.md`
for regression. Where a swarm doc and the bible disagree, QA tests the
bible number, not the swarm draft.

> Naming note: this v21 is the GraphicsExtreme successor to
> v18 ThreeJS → v19 Quests → v20 SandboxLite. It is not the old
> 2026-12-29 `slice/Crusade_Britain_Slice_v21.html` lineage. QA notes,
> screenshots and save keys must say which v21 they mean if both are in
> the room.

**The one-line verdict QA is allowed to give:** pass / fail per gate,
with screenshot + ledger evidence. "Looks better" is not a gate.
Headless Chromium is a smoke test only; **Neil's phone (Samsung
A07-class, Mali-G57) is the test bench** and his screenshot verdict is
the one that counts.

---

## 1. Screenshot protocol (do this the same way every time)

Inconsistent shots make every gate below unfalsifiable. Lock this first.

- [ ] Viewports: **740×360 landscape (design canvas, primary)**,
      915×412 (second), portrait (gate screen only). Note DPR / render
      scale and quality tier (Low/Medium/High) on every shot — a High
      shot must never be used to pass a Low gate.
- [ ] Same camera for before/after pairs: record position/area, class,
      `lib` value, time-of-day setting, weather/rain state. Liberation
      and day/night pairs are worthless if the camera moved.
- [ ] HUD-on for gameplay gates, HUD-hidden for place/palette gates.
      Say which in the filename.
- [ ] Naming: `shot-v21-<viewport>-<gate>-<area>-<state>.png`
      e.g. `shot-v21-740-palette-parade-grey.png`,
      `shot-v21-740-liberation-square-freed.png`,
      `shot-v21-740-silence-junction-lib0.png`.
- [ ] Minimum shot set for sign-off (all at 740×360 unless stated):
      menu/title; class select (all four); spawn/street grey; same
      street freed; promenade/beach; Warrior Square; silence telegraph
      mid-cast; liberation wave mid-ripple + banner; night street;
      noon street; worst-case combat (see §3.3); 915×412 street;
      portrait gate.
- [ ] Zero page errors in the run that produced the shots. A pretty
      screenshot from a run with console errors is a fail, not a pass.
- [ ] Keep the FPS/frame-time counter visible in perf shots
      (`30fps · 33ms` form), hidden or noted in style shots so it does
      not contaminate palette judgement.

---

## 2. Screenshot style gates vs Neil's references

References are **style only**: Style 1 painted gritty (flat/black cap,
suit, long coat, rain, amber sky break) = world/mood target; Style 2
stylised render (sharp suit, exaggerated features) = character
construction target. Original St Leonards hero — **no likeness, no
borrowed identity, no copied imagery, poses-as-portrait, or textures**
from the references. QA fails any shot that reads as "that man" rather
than "a man dressed that way, in St Leonards".

Each gate: **pass looks like / fail looks like**. One fail = redo that
system, not "ship and tune later", unless Neil explicitly waives it.

### 2.1 Palette gate — amber/teal, rain, wet ground (Bible §1, §12.1)

Place the shot beside Style 1 (not over it, not traced from it).

- [ ] Teal-charcoal shadows, amber practicals / sky break over the sea
      (S/SW), blue-hour slate sky. Split-tone, not a teal filter over
      the whole frame.
- [ ] Wet ground reads wet: lamp smear decals (elongated), puddle
      specular, roughness variation — not just a dark road.
- [ ] Rain visible as slanted streaks, below telegraphs in draw order,
      alpha restrained (0.18–0.3); grey areas rain harder/colder,
      freed eases, never fully stops in Act I.
- [ ] Amber is sacred: Beacon / quest / liberation / XP only. No amber
      decoration, no amber daylight. Red rationed (danger/stamp/HP).
      Boffin cyan = gadget energy only, never UI decoration.
- [ ] Fog colour = horizon colour (no halo fringe round silhouettes);
      fog reads as distance, not a grey wash over the foreground.
- **Fail:** sepia, teal-filtered, daylight-cheerful, tropical noon,
  colour so dark it is lost (the v26 lesson), or amber everywhere so
  the Beacon stops being the one warm thing in a grey town.

### 2.2 Hero & class silhouette gate — flat cap / suit / long coat (Bible §2, §12.2)

At 740×360, in-world, normal play distance — not a zoomed portrait.

- [ ] **Breakwater (tank):** flat/black cap, suit + waistcoat + watch
      chain glint, **long coat with flare**, widest shoulders, harbour
      shield block. Charcoal/navy; hi-vis orange only as a thin
      shield-edge stripe. This is Neil's reference look — if the cap,
      suit or coat length does not read at play distance, it fails,
      however good the close-up is.
- [ ] **Street Medic (healer):** modern paramedic kit, bright vest
      block (muted/desaturated to grade, not full yellow), medic bag
      bump, defib paddles + cable, head torch.
- [ ] **Scrapper (melee):** jeans, t-shirt, bare forearms, taped
      fists, cricket bat on the diagonal.
- [ ] **Boffin (gadget DPS):** goggles on forehead (band reads),
      backpack/coil hump, tool belt, Arc Rivet Gun.
- [ ] Black-shape test: silhouette each class (or squint/thumbnail the
      shot) — a tester who has not seen the labels names all four.
      Cap/coat, vest/bag, bat/bare arms, backpack/goggles.
- [ ] Hero readable against grey street and freed street, day and
      night: fresnel rim, Beacon-warm light, blob shadow darker than
      enemies'. Face detail is not a gate at iso distance; coat, cap,
      hands and weapon read are.
- [ ] Coat moves like cloth-ish (skinned panels + sway), not a rigid
      cone and not clipping through legs/shield in walk/attack frames.
- **Fail:** four recolours of one silhouette; cartoon proportions
  fighting the gritty world (Style 2 construction, Style 1 light —
  both, not either); hi-vis tank; medic invisible in grey; any
  likeness to the reference person.

### 2.3 Place gate — St Leonards recognisable (Bible §5, §12.3)

- [ ] HUD-hidden shot is nameable as the place: Grand Parade /
      promenade, **actual shingle beach + groynes + beach huts +
      steps, sea in the true direction**, pier/Bottle Alley/Warrior
      Square bandstand silhouettes where the zone claims them.
- [ ] Seaside shot reads "beach" before "road". A promenade with no
      visible beach is a fail however nice the terraces are.
- [ ] Terraces are British and varied (bay windows, chimneys, porches,
      hedges, low walls, bins, signage) — anti-clone: no identical
      house repeated down the street, variation sporadic not uniform.
- [ ] Signage/landmarks silhouette-first; OSM attribution present in
      pause/menu footer, never as permanent HUD rent.
- **Fail:** generic fantasy street, copy-pasted terrace row, beach
  missing or on the wrong side, Edinburgh-dressed-as-St-Leonards (or
  vice versa in later zones).

### 2.4 Liberation pair gate (Bible §6, §12.4)

- [ ] Grey/freed **same camera** pair for at least one full area
      (parade, junction, square): freed is brighter/warmer **in
      greyscale too** (value change, not only hue).
- [ ] **Per-area only:** freed street in colour with the next street
      visibly still grey in the same frame; wave front stops at the
      area boundary.
- [ ] Grey still reads as a place (saturation ×0.45 floor), not
      monochrome; freed colour is earned-looking, not a saturation
      slider slammed to cartoon.
- [ ] Lamps/windows warm in sequence, banners/bunting/planters swap,
      debris/repair dressing changes, UI theme warms with the street.
- **Fail:** whole world recolours at once; freed = grey + orange
      filter; next area quietly coloured off-camera; pair shots from
      different cameras/times presented as a pair.

### 2.5 Fairness gate — telegraphs over beauty (Bible §7, §12.5)

Graphics must never make a fair mechanic unreadable. This gate
outranks every other style gate.

- [ ] Silence ring (violet, r2.0, 0.9s, dashed + icon, "SILENCE —
      MOVE!") and slam ring (red, r3.4, 0.85s) readable at
      `lib` 0 / 0.5 / 1, on wet road, promenade and square ground,
      day and night, rain on.
- [ ] Telegraphs render **above** rain/fog/glow; honest radius (the
      ring edge is the hit edge); timing fill/shrink legible.
- [ ] While silenced: skills 2–3 grey + lock, **attack + skill 1 stay
      lit**, 🔇 countdown visible, no red/damage flash (silence is
      not damage). HUD is the tutorial.
- [ ] Low FX / Low tier keeps telegraphs, tracers and liberation wave
      at full strength; decoration is shed first, information never.
- **Fail:** ring lost in lamp smears/puddles, colour-only meaning
  (no dash/icon/text), ring under rain, silenced state readable only
  by trying a button.

### 2.6 UI gate — liberated street-sign interface (Bible §8, §12.6)

- [ ] Hide the 3D world: UI alone says gritty British seaside town,
      paperwork enemy, colour earned — serif signage type, ink/paper/
      amber tokens from the same palette, stamps (VOID/FREED/FORM 27B),
      enamel buttons. Any-fantasy-game UI = redo.
- [ ] Grey-area UI is form-like/desaturated; freed-area UI warms
      (hand-painted) with the street. Same layout, liberated theme.
- [ ] 740×360 layout contract holds: tracker top-centre (never tracker
      **and** old objective pill), bars top-left, FPS top-right,
      joystick/attack/skills thumb zones clear, interact pill
      bottom-centre, floaters never cover the dodge ring / centre-
      bottom third. Nothing buried under a browser bar in fullscreen.
- [ ] Readability: body ≥12px, HUD ≥11px, dialogue 15–16px at 360px
      height; paper-on-ink ≥7:1, amber text ≥4.5:1; targets ≥44px;
      text scale 100/115/130% tested at 740×360.
- [ ] Class select: four cards, role + weapon + ability named,
      skills 2–3 shown greyed/lockable from minute one (teaches the
      silence rule), selected card amber/lifted, others desaturated.
- [ ] British spelling; satire in copy, never in readability; serious
      beats plain (no stamps/jokes on them).
- **Fail:** gold-bevel fantasy frame, glassmorphism, emoji-only
  meaning (🔇/🔔 are the established exceptions, with text), type
  shrunk to fit instead of words cut.

### 2.7 Voice-in-visuals gate (Bible §8, §12.7)

- [ ] Cover the names: a dialogue shot still tells you where the line
      is from and who holds power — locals amber serif, officials
      grey-form placeless.
- [ ] Liberation banner subline is unmistakably local (e.g. *"Colour's
      back on Norman Road, love."* form), banner holds ~2.5s,
      tap-skippable, reduced-motion = fade only.
- **Fail:** dialect as phonetic soup, accent as the joke, officials
  sounding like neighbours (or neighbours like forms) after freeing.

---

## 3. Budget ledger checks — ≤60 draw calls / ≤150k tris (Bible §9)

Budgets are law, and they are a **worst-frame contract, not an
average**. QA does not sign off on a quiet-street number.

### 3.1 Hard caps (every tier, worst-case combat frame, Zone 1)

| Budget | Cap | Aim | How QA checks |
|---|---|---|---|
| Draw calls | **≤60** | ≤56 typical combat | Renderer info / ledger printout in worst frame (§3.3), not menu |
| Visible triangles | **≤150k** | 80–120k | Same frame; shadow pass counts if it re-renders |
| Bound textures (3D scene) | ≤8 | 8 exactly = ATLAS_A 3 + ATLAS_B 3 + character 1 + VFX 1 | Bind list; env-map PMREM dropped on Low to hold count |
| GPU texture memory | ≤64MB | — | Atlas sizes per tier (Low 1024², Med mix, High 2048²) |
| Dynamic lights | 1 dir + 1 point (Beacon); +1 nearest-lamp High only | Lamps/windows faked | Light list fixed at load; adding a light mid-game = recompile hitch = fail |
| Transparency coverage | <30% screen | VFX ~19% worst | Rain + halos + pools + particles + fog sprites together, worst frame |
| Frame time | **30fps floor (33.3ms) at minute-10 thermal**, 60 stretch | Frame time, not headline fps | Neil's phone, §3.4. Headless fps proves nothing about Mali |
| Render scale | Dynamic 0.7–1.25× (High to 1.5 only if post follows) | Hysteresis: drop >28ms/2s, raise <14ms/5s | Watch scale steps; oscillation = fail |
| Alive animated characters | 10 typical, **14 hard** (= summon cap) | Crowd LOD 2–3k tris beyond 10 | Spawn to cap in worst frame; hero 8–12k, NPC 4–6k tris |
| Particles | Low 1,024 / Med 1,536 / High 2,048 cap | One additive + one alpha pool | Tesla + Thermite + silence + rain + liberation together |
| Rain streaks | Low 400 / Med 800 / High 1,200, 1 draw call | Splashes Med 20/s, High 40/s, Low off | Draw-range on one buffer, not three systems |

### 3.2 Draw-call ledger (fill in actuals; bible §9.1 is the contract)

| System | Budget calls | Actual (worst frame) | Notes |
|---|---|---|---|
| Houses/roofs/chimneys/windows/doors (merged/instanced per chunk) | 14 | | Atlas material, chunk culling on |
| Ground/roads/beach/sea/groynes | 6 | | Merged chunks + sea shader |
| Props (lamps/bins/cars/hedges/walls/stalls/huts) | 10 | | 1 instanced draw per type |
| Landmarks + signage | 4 | | Signs merged into chunk, not per-sign calls |
| Decals/pools (static) | 2 | | Dynamic decals live in VFX pool |
| Rain + halos + glow | 3 | | §4/§7 systems |
| **Environment subtotal** | **39** | | Swarm draft summed to ~46 — merges are mandatory, not optional |
| Hero | 2 | | Body+kit 1 material, weapon/blob |
| Enemies/NPCs alive | ≤10 typical (14 hard) | | 1 each; quest NPCs count |
| VFX (particles×2, ribbons, decals, flame) | 5 | | Rain counted above; ≤6 combat absolute |
| Shadow pass | 0/frame | | Frozen map rendered once; Low = none, baked AO + blobs |
| Post (High grade/bloom) | 1–3, High only | | First thing shed; Low/Med = ACES + light-colour cheat, no post pass |
| **TOTAL typical combat** | **≤56** | | Headroom inside ≤60 |
| **TOTAL hard worst (14 alive + High post)** | **≤60** | | Post sheds first, then rain |

Triangle cross-check (bible §9.2): env 70–100k + hero ~9k +
enemies 10×~4k + VFX <4k ≈ 125–150k worst. At 14 alive, non-elite
enemies **must** be crowd LOD (2–3k) or env at its low end — QA
proves the 14-alive frame fits, or the cap is fiction.

- [ ] Ledger printed/recorded in QA notes with actuals, tier, area,
      alive count. "About 50-ish" is not a ledger.
- [ ] No per-frame allocation in env/VFX/UI update loops (pool
      everything); no material/light/map-presence changes mid-session
      (shader recompile hitches); shaders/textures warmed behind the
      launch gate so zone entry / first combat does not hitch.
- [ ] Chunk culling verified: turning the camera / walking a boundary
      does not draw the whole zone; fog distance ≈ cull distance
      (camera far ~140).
- [ ] First run on unknown Android/Mali = Low/Auto; auto only lowers
      mid-session, never raises tier in combat; saved quality settings
      migrate/rescue rather than stranding the player on a bad tier.
- [ ] Cut order if over budget (bible §9.1): prop types → rain count →
      post → shadow map → render scale → LOD/cull closer.
      **Never cut:** input, HUD, telegraph readability, landmark
      silhouette, beach in seaside zones, hero rim/blob, Beacon light.

### 3.3 Worst-case frame recipe (the frame QA must capture)

Do not cherry-pick. Stage or drive to: Zone 1 street/square, rain on,
`lib` mid-transition or just-freed (lamps/windows flipping), hero +
10 alive (then repeat at 14 hard cap), silence telegraph active,
Tesla/Thermite-class VFX firing, liberation wave or banner if
reachable, HUD + tracker + floaters up. Record draw calls, tris,
bound textures, frame time avg + 95th percentile, render scale, tier.
Repeat on Low and High (A/B same spot) and against v20 in the same
spot so the graphics gain and its cost are both on record.

### 3.4 On-device protocol (Neil's phone; QA asks, Neil verdicts)

- [ ] Walk the full street, spin camera, fight several shamblers,
      trigger silence, free an area; note FPS/frame-time counter.
- [ ] **Minute-10 thermal check:** still ≥30fps floor after 10 minutes
      continuous play; note heat. A cold-phone 60fps proves nothing.
- [ ] Fullscreen really fullscreen (no browser/Google bar burying
      controls); portrait gate in Dot's voice; install/launch clean.
- [ ] Repeat visits + zone re-entry: memory does not grow, no
      duplicate listeners/pools, dispose on teardown.
- [ ] Until this is done, every perf claim is labelled "headless
      smoke only, phone unverified" (§5).

---

## 4. Regression checklist — graphics must not break the game

v21 is a graphics build on a working game (v19 quests, v20 sandbox).
Every item below passed in v19/v20; a graphics change that breaks one
is a v21 fail even if the screenshot is gorgeous. Run headless
740×360 + 915×412 + portrait, zero page errors, then the phone pass.

### 4.1 Quests (v19 chain, unchanged by graphics)

- [ ] Full chain completable end-to-end: **Dot's Bell** (Dot Dover
      promenade → bell Bottle Alley → return; Dot recruited/settled,
      parade liberated) → **Form 27B** (official, London Road junction
      defects → stamp at postbox → artefact Stamped Form 27B,
      junction liberated) → **The Queue** (3 braziers Warrior Square →
      walk Compliant out at bandstand → artefact Bandstand Lantern,
      square liberated).
- [ ] Tracker shows one tracked quest, objective + ◆ distance updates,
      world marker + edge arrow point true; accept/done toasts name
      reward/helper; `+2 more`/journal does not pause-break combat.
- [ ] Dialogue queue appends, never overwrites; tap-complete/advance;
      dialogue pauses combat/telegraph timers; interact button + E key
      both work; no quest step requires skills 2–3.
- [ ] Rewards land (gold/XP/artefacts/helper), liberation targets set
      per area, save persists across reload (quest + liberation state;
      freed areas stay freed, wave does not replay).
- [ ] Quest markers/NPCs/enemies still visible and correctly placed
      under new lighting at noon, dusk and night; marker amber does
      not drown in lamp glow.

### 4.2 Sandbox-lite (v20, unchanged by graphics)

- [ ] Destructibles (crates/Mandate barriers/signs): smash by attack/F,
      loot (scrap/gold/potion chance), respawn timers, broken state
      reads visually under new materials (not invisible, not intact-
      looking).
- [ ] Barricades: grid-snapped placement, cap 12, cost 6 scrap,
      remove refund 3, collision for hero **and** enemies, enemies
      damage/break through; placement blocked on quest step, Dot
      station, silence dodge ring and doorways — blocked feedback
      visible in new UI theme.
- [ ] Broken House repair stages 0–3 (10/18/28 scrap): boards/lamp/
      garden/roof/banner/warm windows visibly progress before/after;
      repair dressing does not fight liberation colour state.
- [ ] Helper stations (Dot promenade stall after recruitment, Broken
      House workbench): heal +50, honed edge, potion trade all fire;
      station readability/signage survives grade change.
- [ ] Build panel usable at 740×360 (costs, undo/remove, thumb zones);
      scrap/barricade/repair HUD legible grey and freed, day and night.
- [ ] Sandbox save (`cb20-sandbox-v1` lineage or its v21 successor)
      round-trips; corrupt/hostile save boots to menu, 0 errors —
      new graphics state (tier, `lib`, time override) validated the
      same way, never trusted raw.

### 4.3 Classes (all four, every build)

- [ ] Each class selectable, spawns, moves, attacks, uses skill 1/2/3,
      potion, dodge/dash where applicable — in-world kit matches class
      select card (cap/coat, vest/defib, jeans/bat, goggles/coil).
- [ ] Class VFX honest: whiff = no hit VFX; Tesla ring = true r5.5;
      defib interrupt visibly shatters silence ring + "INTERRUPTED";
      cooldown-ready tells visible without staring at HUD.
- [ ] No class is unreadable in grey, freed, noon or night (§2.2);
      hero blob/rim present on Low (no shadow map) as well as High.

### 4.4 Silence & fairness mechanics (v17 rules, sacred)

- [ ] Silence: **0 HP damage, no slow**, main weapon + skill 1 +
      potion + movement always work; only skills 2–3 locked (2.0s);
      0.9s telegraph ring r2.0, walk out to dodge; no stack/refresh;
      3s grace after; potion cleanses; caster rooted; cooldown 8s.
      Verify HP before/after (v19/v20 regression: 130→130) and that
      blocked skills consume no MP/cooldown.
- [ ] Slam telegraph honest r3.4/0.85s, rooted caster; summon cap 14
      with free-spawn check, summoned cannot chain-cast; ranged
      attacks respect range + LOS, no MP/CD consumed on whiff.
- [ ] Telegraphs run on real time through hit-stop; dialogue pause
      freezes them; barricades/props/new geometry do not block or
      visually swallow the dodge ring (placement block in §4.2 holds).
- [ ] Death/respawn, pause stacking, shop/pause regression all still
      clean under new renderer/UI.

### 4.5 Day / night (real local time, `DAY_NIGHT.md`)

- [ ] Default follows device clock (no location permission asked, copy
      says so plainly); dawn/day/dusk/night grades all reachable via
      override (auto/day/dusk/night, persisted) for QA regardless of
      the real hour — nobody waits for a real sunset to finish a quest.
- [ ] Screenshot matrix: {noon, dusk, midnight} × {grey, freed}, same
      camera. Noon = overcast British daylight (pale sun behind cloud,
      wet, desaturated) — never tropical/holiday postcard; night =
      deep blue-black with lamps + Beacon ruling, readability floor
      held (exposure/hemisphere never below table).
- [ ] Liberation × time are orthogonal: freed-at-night reads freed
      (lit windows, warm lamps) and grey-at-noon still reads occupied;
      night makes liberation *more* visible, not less.
- [ ] Telegraphs, quest markers, hero rim/blob exempt from night
      dimming; Beacon is a night landmark (glow column/embers freed,
      ash grey), by day smoke/heat shimmer.
- [ ] No gameplay punishment by hour: stats/damage/XP/loot/aggro
      unchanged day vs night; flavour only (torches, pub glow, queue
      under lamps, haar thicker at night on the coast).
- [ ] Settings override (always day / always night / cycle) works and
      persists; Low FX raises night floor slightly (accessibility).

### 4.6 Liberation system (signature; Bible §6)

- [ ] Per-area `lib` 0..1 persisted in validated save; contested creep
      (0.3–0.7) on objective progress, full clear animates 0→1 over
      4–6s ease-out rippling from Beacon/hero, lamps/windows stagger,
      banner at ~1.5s holds 2.5s, input never locked during the beat.
- [ ] Wave clamps at area boundary; crossing into a grey area lerps
      global channels (fog/sun/exposure) without popping; re-entering
      a freed area does not replay the wave.
- [ ] Everything `lib` drives moves together: saturation, fog, sun,
      lamps/windows, rain ease, ground drying, banners, vegetation,
      repairs, Beacon flame, embers/ash, UI theme, liberation sound.
      One channel stuck grey (or stuck warm) in a freed street = fail.
- [ ] Reduced motion: colour change stays, slam/bob/shake/typewriter go.

### 4.7 General / shell

- [ ] Menu → class select → play → pause → shop/station → save →
      reload → continue, all clean; A/B or quality toggle (if shipped)
      switches both ways without error or state loss.
- [ ] Portrait gate, fullscreen re-entry, visibilitychange pause/resume,
      resize/orientation change mid-combat: no soft-lock, no buried
      controls, no duplicated HUD.
- [ ] Licence/attribution intact: Three.js MIT notice, OSM attribution,
      CC0/Mixamo licence log per asset if any new asset landed; £0
      spend; nothing hosted/published without Neil's explicit approval.

---

## 5. Honest-ceiling wording (binding on every report to Neil)

The bible's ceiling, stated once and binding: **high-end mobile,
cinematic stylised-real, stable 30fps floor on Samsung A07-class
(Mali-G57). Not AAA, not photoreal faces, not Diablo Immortal.**
Graphics ambition does not change what the phone can do, and
overselling a visual upgrade in words has already cost trust on this
project — show it, name the method and its limits, let Neil's phone
verdict settle it.

### Say this (copy-ready)

- "v21 GraphicsExtreme: cinematic grade, amber/teal blue-hour, wet
  streets and rain, flat-cap/long-coat hero — **high-end mobile,
  stylised-real**, built to hold a 30fps floor on your phone."
- "Label until your screenshots earn more: **mocap-animated (where
  mocap actually shipped), cinematic grade, high-end mobile**."
  (If mocap did not ship in v21, drop "mocap-animated" — do not
  borrow a future feature for today's label.)
- "Headless shots at 740×360, zero errors, ledger inside ≤60 draw
  calls / ≤150k tris in the worst frame we staged. **Phone FPS and
  the look verdict are yours** — headless proves nothing about the
  Mali GPU."
- "What changed / what it costs / what we cut to afford it:" — then
  the ledger actuals (§3.2), tier by tier. Name the fakes proudly:
  emissive + halo + pool lamps, smear-decal wet streets, frozen/blob
  shadows. Faked cheap and reading well is the achievement.
- "Still not: photoreal faces, true reflections, cloth sim, AAA
  production values. The gap-closers are CC0 PBR, Mixamo mocap
  (needs your free Adobe ID session) and baked AO — in that order,
  £0 each."
- On a gate fail: "Palette gate failed — reads sepia beside your
  reference. Redoing grade before you test" beats shipping it and
  hoping. Own it in one line, fix in the same breath.

### Never say this

- "AAA", "hyperrealistic", "photoreal", "Diablo Immortal quality",
  "console quality", "2000% better" — **unless Neil's own phone
  screenshots earn it and Neil says it first.** Internal ambition
  language ("GraphicsExtreme", "push to the maximum") is a build
  codename/directive, not a claim to repeat back as a result.
- "Smooth / 60fps" from headless Chromium, a cold phone, a quiet
  street, or an average. Only: frame time, worst frame, minute-10,
  on device — or "unverified".
- "Fixed" for anything only checked headless. Say what was checked,
  at what viewport/tier, and what still needs Neil's phone.
- Any wording implying the reference person is in the game. Style
  only: "dressed like your reference — flat cap, suit, long coat,
  rain — original St Leonards hero, no likeness."
- "Free" without the licence line where assets changed: £0 spend,
  licence-clean, log updated — or say which asset is unverified
  (e.g. generated art) and that it must be checked before paid release.

### Sign-off block (paste into the v21 report, fill honestly)

```
v21 GraphicsExtreme QA — 740×360 primary, 915×412 + portrait checked
Style gates: palette ☐  silhouette (4 classes) ☐  place/beach ☐
             liberation pair ☐  fairness/telegraphs ☐  UI ☐  voice ☐
Ledger (worst frame): ___ draw calls (≤60) · ___k tris (≤150k) ·
             ___ bound textures (≤8) · tier ___ · alive ___
Regression: quests ☐  sandbox ☐  classes ☐  silence ☐
            day/night matrix ☐  liberation ☐  save/corrupt-save ☐
Errors: ___ page errors headless · phone: unverified / Neil verdict ___
Label: cinematic grade, high-end mobile, stylised-real — not AAA.
Hosted/published: no (awaiting Neil) · Spend: £0
```

---

## 6. Definition of done for v21 graphics QA

All of: §1 shot set captured clean; §2 gates pass or Neil waives in
words; §3 ledger actuals inside caps in the staged worst frame on Low
and High; §4 regression green headless with zero page errors; §5
wording used in the report, sign-off block filled, phone checks
explicitly listed as pending Neil where they are pending. Anything
less is "graphics progress, not signed off" — say exactly that.
