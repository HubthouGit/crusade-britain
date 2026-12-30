# Crusade Britain v20 — Sandbox-Lite Regression + QA Plan

Mechanics/QA helper deliverable. £0. No game files edited.
Inspected: `V19_QA_PLAN.md`, `WORLD_ARCHITECTURE.md` (§1 sandbox-lite table,
§2.4 liberation, §2.7 save, §2.8 fairness, Phase 5, standing QA gates),
`slice/Crusade_Britain_v19_Quests.html` (644 KB, 4,703 lines) incl. its
`CB18`/`CB19`/`CB19Q` hooks, and `slice/test-v19.mjs` / `test-v19b.mjs`.

**Headline:** v19 has **zero sandbox code** — `barricade`, `destruct`,
`sandbox`, `propsDestroyed` occur 0 times. v20 sandbox-lite (WORLD_ARCH
Phase 5: destructibles + loot props, barricade placement slots, Broken
House repair stages + helper stations, save includes all of it) is
greenfield plumbing on top of three existing seams: the collider list
`Zs`, the single enemy-damage path `as()`, and a save that is still split
across three keys with hero state unsaved. The two fairness traps are
already visible in v19 code: **silence telegraphs have no line-of-sight
check at all** (so a barricade must not accidentally acquire one), and
**melee/AoE have no line-of-sight check either** (so a barricade that
blocks movement but not hits will feel broken in both directions).

---

## 1. Verified v19 baseline (what v20 must not regress)

### 1.1 Test hooks as shipped

| Hook | Contents | Notes |
|---|---|---|
| `window.CB18` | `hero` (live object), `enemies()`, `state()` → `{started,heroX,heroZ,heroHp,heroMp,silenceT,silenceGraceT,kills,gold,potions,level,xp,enemiesAlive,shortcutOpen,squareArmed,cls,barrier,calls,tris,quality,lowFx}`, `attack/skill1/skill2/skill3/potion`, `start`, `setClass`, `classes`, `silence(secs)`, `setHeroPos(x,z)`, `forceTelegraph(kind)`, `liberate(area)`, `liberation()` → `{area:{amount,target}}`, `setDepth()` (stub) | `forceTelegraph("silence")` teleports the official to hero+5x and starts the telegraph; other kinds pick a shambler |
| `window.CB19` | `project, scene, camera, makeFigure, heroMesh, box, ground, buildParts` | **Render/build helpers only — no state.** Naming collision risk: `CB19` ≠ quest state |
| `window.CB19Q` | `state()` (deep copy), `quest()`, `step()`, `advance()`, `near()`, `teleportToStep()`, `reset()`, `quests`, `voice`, `looks` | `reset()` resets quest state only — not liberation, hero, or rewards already banked |

v20 must keep all three working (old scripts `test-v19*.mjs` drive them)
and add sandbox hooks as `CB20` (§3), not overload `CB19`.

### 1.2 Quest chain as shipped (overlay script, data table `QUESTS`)

`dots_bell` (talk_dot → fetch_bell at 62,55 → return_bell; reward
40g/30xp/1 potion, liberates `parade`, recruits `dot`) → `form_27b`
(talk_dot2 → meet_official 58,42 → stamp_form 50.5,37.5 → return_form;
60g/45xp/1 potion, liberates `junction`, artefact "Stamped Form 27B") →
`the_queue` (talk_dot3 → brazier1 20,-2 → brazier2 40,-2 → brazier3
30,16 → walk_out 30,8.5 → return_queue; 80g/60xp/2 potions, liberates
`square`, artefact "Bandstand Lantern"). Dot Dover figure at 30,53;
tracker `#qtracker`, marker `#qmarker`, interact `#qinteract`, dialogue
`#qdlg/#qnext`, render loop on 180 ms `setInterval`. `#objective` is
hidden by the overlay and its text still written.

Known v19 gaps v20 inherits (test, don't assume fixed):

- **Dialogue does not pause.** `hs` is still a dead flag; the overlay
  never sets it. Enemies move, attack, and telegraph during `#qdlg`.
- **Dual progression still live.** v18 `s_()` index slices
  (`Ce.slice(0,3)`, `Ce.slice(5,9)`, official-dead) still liberate
  norman/mercatoria/square/junction/parade and open the shortcut
  `rf()`, in parallel with quest liberation. Killing the official
  liberates `junction`+`parade` whether or not Form 27B is done.
- **Quest steps are proximity+interact only** — no kill/clear step type
  is exercised; `advance()` is callable from the hook with no proximity
  check (test-only, must stay unreachable from UI).

### 1.3 Collision / LOS / combat seams (minified names, v19 file)

- `Zs` = flat array of AABB colliders `[x0,x1,z0,z1]`, added via
  `jt(x0,x1,z0,z1)`. `$s(x,z,r)` = point-in-expanded-AABB test plus
  world bounds (x −73..73, z −41..57.4). `Ws(ent,x,z,r)` = axis-separated
  slide used by **hero, all enemies, and heckler kiting** (r=0.35).
  Scout dash (Slip In) checks `$s` per axis. Summon placement checks
  `$s(l,c,.4)`. **Anything added to `Zs` therefore blocks hero, enemies,
  dash, and summons automatically — and nothing else.**
- `mh(x1,z1,x2,z2)` = LOS, sampled every 0.25 along the segment against
  `Zs`, **but skips any collider with width <2 AND depth <2**. A
  1.8×0.6 barricade is invisible to LOS; a 3×0.6 barricade blocks it.
  Barricade dimensions therefore silently decide LOS behaviour unless
  v20 makes it explicit (§5.1).
- **No LOS anywhere else:** hero melee `gh()` (range 2.4), AoE `Jr()`
  (radius), enemy melee (`a_()`: dist ≤1.15 → `sf(8)`), silence
  telegraph start `ah()` and resolve `r_()` (distance to ring centre
  ≤2 only), official trigger (dist 2.2–13, no LOS). LOS is checked only
  for Boffin rivet gun, Peer Review, Defib Overcharge, and heckler
  shots at fire time; the heckler projectile then hits if the hero is
  within 1.1 of the target point on arrival, whatever moved in between.
- Enemy AI `a_()`: straight-line steering via `Ws`, **no pathfinding**.
  Activation still references `Ce[1]`, `Ce[3]`, `Ce[4]`, `ul`, `Js` by
  index. Telegraphs: silence 0.9 s ring r2 at hero pos, slam 0.85 s,
  summon 0.6 s, cap alive <14; caster rooted while telegraphing
  (movement branch skipped), silence cooldown 8 s after resolve.
- `as(enemy,dmg)` remains the only enemy damage/kill path (crit, xp
  40/16/12, gold 10–59, 12% potion, level check `i_()`, progression
  `s_()`). `sf(dmg)` hero damage, barrier first, death → checkpoint
  respawn, silence cleared, no gold loss.
- Gate removal precedent: `rf()` hides gate mesh + splices its collider
  `tf` out of `Zs` by identity. Destructible/barricade removal must do
  both halves the same way, and restore both on load/new game.

### 1.4 Save as shipped (three keys + one raw string)

| Key | Contents | Validation |
|---|---|---|
| `cb18-settings-v1` | `{lowFx, idx}` quality | type-checked, `idx` clamped 0–4 |
| `cb18-liberation-v1` | `{area:target}` for norman/mercatoria/square/junction/parade | truthy → target=amount=1 |
| `cb19-quests-v1` | `{v:1, qi, si, done[], helpers{}, artefacts[], started}` | `valid()`: `qi` 0..QUESTS.length, `si` 0..11, `done` all strings, `helpers` object, `artefacts` array |
| `cb19-daynight` | raw string `auto/day/dusk/night` | **none** — unknown value → undefined canvas filter |

Not saved: hero (class/level/xp/gold/potions/hp/pos), enemy deaths,
checkpoint, shortcut/square flags, pickups taken. Quest rewards are
added to the live hero and then lost on reload while the quest stays
done. `valid()` holes: `si` is not checked against the current quest's
step count (`si` past end → `step()` null → soft-lock), `artefacts`
entries untyped, `helpers` accepts an array, `done` accepts unknown /
duplicate ids, `started` unchecked. §7 turns each into a test.

---

## 2. Scope assumptions (Neil rules; QA tests either way once ruled)

Per WORLD_ARCH §1/Phase 5, v20 sandbox-lite = destructibles, snap-slot
barricades, Broken House repair stages, helper stations — **not**
freeform build-anywhere, not terraforming. Open decisions QA needs
ruled before sign-off, with the test written to match the ruling:

1. **Placement zones:** barricade/repair slots enabled only in FREED
   areas (§2.4) or anywhere? Default assumption: freed only.
2. **Cost/cap:** material/gold cost per barricade, max placed count,
   remove/refund rules. QA asserts whatever numbers are ruled; no-cost
   + no-cap must still pass the perf cap test (§8).
3. **Enemy vs barricade:** can enemies damage/destroy barricades, or
   only path around? (§5.2 — one of these must be true, or barricades
   are invulnerable walls and a seal-the-official exploit.)
4. **Cover semantics:** does a barricade block melee/AoE/heckler shots
   across it, or movement only? (§5.1 — must be explicit, not an
   accident of the `mh()` <2×<2 exemption.)
5. **Destructible respawn:** permanent per save, respawn on zone
   re-entry, or timed? Loot once-only regardless.
6. **Repair stages:** purely visual grey→repaired swaps, or functional
   (station unlocks, save point, helper job)? Each stage's unlock is a
   testable assertion either way.

---

## 3. Test hooks needed (`window.CB20`, additive, never throw)

Keep `CB18`/`CB19`/`CB19Q` byte-compatible. Add:

1. `sandboxState()` → deep copy `{props:{id:{destroyed,hp}},
   barricades:[{id,slotId,x,z,rot,hp}], repairs:{id:stage},
   stations:{id:built}}`.
2. `slots()` → `[{slotId,x,z,rot,area,occupied}]`;
   `canPlace(slotId)` → `{ok, reason}` (reason enum: `occupied`,
   `area-not-freed`, `blocked`, `no-resource`, `cap-reached`, …) so
   refusal tests assert the reason, not just failure.
3. `placeBarricade(slotId)` / `removeBarricade(id)` — must run the
   **same code path as the UI** (cost, collider, mesh, save), return
   id or `null`. `damageProp(id,amt)` / `damageBarricade(id,amt)` —
   through the real damage path (loot, collider removal, save), never
   set `destroyed=true` directly.
4. `colliders()` → count (and optionally list) so tests can assert
   place = +1, destroy/remove = −1, reload = same count; catches
   leaked/duplicate `Zs` entries, the classic sandbox bug.
5. `los(x1,z1,x2,z2)` → exposes `mh()` so cover tests assert LOS
   directly instead of inferring from damage.
6. `save()` / `load()` / `resetSave()` + `saveKey` constant;
   `state()` (CB18) gains nothing — put v20 fields in
   `CB20.state()` → `{propsDestroyed, barricadesPlaced, repairsDone,
   paused, dialogueOpen}` rather than mutating the CB18 shape.
7. Determinism (carried from V19_QA_PLAN §3, still missing): `seed(n)`
   for crit/gold/potion/summon RNG, or all assertions use
   deltas/ranges. `step(dt)` fixed-timestep advance preferred over
   wall-clock polling for telegraph/silence timing.
8. Harness-side: fail on any `pageerror`/console error; fresh browser
   context per scenario; **clear all four keys** (`cb18-settings-v1`,
   `cb18-liberation-v1`, `cb19-quests-v1`, `cb19-daynight`) — note
   `test-v19.mjs` clears only two, so settings/day-night leak between
   runs today.

Headless v20 chain outline (740×360): clear keys → load, 0 errors →
start → free `parade` via quest chain (existing `teleportToStep`
drive) → assert slot in freed area `canPlace.ok`, slot in grey area
refused with reason → place barricade via UI tap **and** via hook →
assert mesh visible, `colliders()` +1, hero/enemy blocked, cost
deducted once → destroy a crate with real `attack()` → loot once,
collider −1 → **reload** → barricade/prop/repair/quest/liberation all
restored exactly, collider count identical → remove barricade →
reload → gone, not resurrected → new character → sandbox state empty,
grey world, settings kept.

---

## 4. Sandbox-lite functional tests

### 4.1 Barricade placement

- [ ] Ghost/preview shows valid vs invalid (occupied, grey area,
      insufficient resource, cap reached) **before** confirming;
      cancel costs nothing and adds no collider/mesh.
- [ ] Confirm deducts cost exactly once (double-tap / tap+hook race
      cannot double-place or double-charge); placement is one undoable
      action or explicitly not undoable — no half-placed state.
- [ ] Snap: placed barricade lands on slot position/rotation exactly;
      adjacent slots don't overlap colliders into an unbroken wall
      unless designed (test the longest wall the slots allow, §5.2).
- [ ] Placement refused / slot never offered where it would seal:
      Mercatoria shortcut gate, Warrior Square entrances, promenade
      route to Dot (30,53) and bell (62,55), official (58,42), postbox
      (50.5,37.5), braziers (20,-2 / 40,-2 / 30,16), checkpoint/save
      pickup, hero spawn (−57.5,−24), any quest step radius. Test by
      placing at every slot and re-driving the full quest chain —
      **the chain must still complete with every slot occupied.**
- [ ] Placement while hero/enemy/NPC stands on the slot: refused, or
      placed without embedding/trapping the entity (no entity left
      inside a collider, no ejection into another collider/water).
- [ ] Placement during combat, silence, dialogue, portrait gate:
      either allowed safely or refused with feedback — never a stuck
      preview, never input swallowed after dialogue closes.
- [ ] Remove/demolish (if ruled in): mesh + collider + save entry all
      gone, refund per ruling, slot reusable immediately.
- [ ] Cap: placing to cap then one more → refusal with reason, no
      perf cliff at cap (§8), save size sane at cap.

### 4.2 Destructibles (crates/stalls/bins/boarded windows/barriers)

- [ ] Separate entity list — **never in `Ce`**: destroying a prop does
      not increment kills, grant kill xp, advance `s_()` slices, or
      count toward any clear objective; summoned/quest logic untouched.
- [ ] Damageable by main weapon and skills per ruling; HP bar/feedback
      if multi-hit; destroyed state = mesh swapped/hidden + collider
      removed together (walk through the space afterwards).
- [ ] Loot drops once, on the destroying hit only; re-hitting rubble,
      AoE overlap, and reload cannot re-drop. Loot type/amount per
      data table; potion/gold deltas asserted, not exact RNG values.
- [ ] Targeting: `gl()` nearest-enemy targeting must not lock onto
      props (Boffin rivet / Slip In / Defib still pick enemies), unless
      props are deliberately targetable — then enemy priority when both
      in range must be specified and tested.
- [ ] AoE (`Jr`) and dash interaction: AoE damages props in radius per
      ruling and cannot damage through buildings to a prop behind a
      wall unless that is the ruled cover semantics (§5.1); dash stops
      at intact prop collider, passes through destroyed space.
- [ ] Props never block quest interact radius, NPC figures (Dot,
      Compliant, Queue), or pickup proximity (<1.3) after destruction;
      intact prop on a quest route is destructible or bypassable.
- [ ] Respawn per ruling (§2.5); if permanent, destroyed stays
      destroyed across reload and zone re-entry.

### 4.3 Broken House repair + helper stations

- [ ] Each repair stage: cost deducted once, visual swap grey→repaired
      (screenshot per stage), stage persists across reload, stages
      cannot be skipped/duplicated/out-of-order via hook or double-tap.
- [ ] Station unlocks (Boffin bench / Medic corner / Breakwater post)
      function only when built + area freed + helper recruited, per
      ruling; using an unbuilt station gives feedback, not a crash or
      free benefit.
- [ ] Repair/station colliders match the new visuals (no invisible
      wall where a boarded doorway opened, no walk-through where a
      bench appeared); helper home slot doesn't collide with barricade
      slots or quest markers.
- [ ] Liberation per-area still holds: repairing in a freed area does
      not colour the next area; screenshot before/after (§6).

---

## 5. Fairness — silence telegraphs + enemy interaction with barricades

This is the section v20 lives or dies on. Invariants from WORLD_ARCH
§2.8 / V19_QA_PLAN §4.2 are not tuning knobs: silence = 0 HP damage, no
slow, main weapon + skill 1 immune, skills 2–3 locked 2.0 s, 0.9 s
telegraph ring r2.0 dodgeable, potion cleanses, 3 s grace, caster
rooted, 8 s caster cooldown.

### 5.1 Silence telegraphs must not be blocked by barricades

Current code: `ah()`/`r_()` have **no LOS check** — the ring is placed
at the hero's position and resolves on distance ≤2. That is correct
and must stay correct. A barricade is cover against bodies and shots;
it is not a silence shield. Tests:

- [ ] Hero behind a barricade (official on far side, dist 2.2–13):
      telegraph still starts, ring renders **at hero position, fully
      visible** (not clipped/hidden under barricade mesh, not offset),
      "SILENCE — MOVE!" floater shows, resolve applies silence if hero
      stays in ring. Barricade grants no immunity, no shortened lock.
- [ ] Regression guard for the `mh()` trap: if barricade colliders are
      ≥2 in one dimension they enter LOS; assert via `CB20.los()` that
      silence start/resolve does not consult LOS even when
      `los(official,hero)===false`. Conversely if barricades are <2×<2
      (LOS-exempt), assert ranged cover behaviour matches the §2.4
      ruling — the exemption must be a decision, not an accident.
- [ ] **Escape route:** ring r2, 0.9 s, hero speed 3.96×class speed
      (Boffin 0.95 → ~3.4 m in the window). With barricades at every
      slot around a telegraph-space (Kings Road junction, Warrior
      Square lawn — silence casters only where space ≥6 m wide,
      §2.8), hero can always exit the ring before resolve: test worst
      slot combination, each class, joystick + keyboard. A placement
      that pens the hero inside a ring is a placement-validation bug.
- [ ] Dodge-out still reads "SILENCE DODGED", grace still reads
      "SILENCE RESISTED", potion cleanse + grace unchanged, all with a
      barricade adjacent/behind hero. Silence expiry during placement
      preview/dialogue: timers behave as ruled (dialogue currently
      doesn't pause — a telegraph resolving mid-dialogue with a
      barricade preview open must not lock input or double-apply).
- [ ] Caster rooted while telegraphing even if barricade placed/
      destroyed beside it; 8 s cooldown after resolve regardless of
      barricade state; official cannot be permanently LOS/body-blocked
      out of ever casting by a barricade wall (or if it can, that is a
      ruled tactic with a counter — §5.2).
- [ ] Full silence invariant suite (V19_QA_PLAN §4.2) re-run per class
      **with a barricade placed in the arena**: HP unchanged, attack +
      skill 1 fire, skills 2–3 locked/refused with no MP/CD consumed,
      buttons `.locked`, `#buffs` text, expiry + grace, potion edges.

### 5.2 Enemy interaction with barricades

Enemies steer straight-line via `Ws` slide; there is no pathfinding.
Every test below is a stuck/exploit check, run per enemy kind
(shambler/heckler/official) plus summoned shamblers:

- [ ] **Blocked, not ghosting:** enemy cannot pass through intact
      barricade collider (any approach angle, incl. diagonal slide
      along the AABB and corner cases); hero likewise; dash likewise.
- [ ] **No permanent stuck:** enemy aggroed with barricade between it
      and hero either paths/slides around within a bounded time,
      attacks the barricade (if §2.3 ruled destructible-by-enemies:
      barricade HP drops, breaks, collider removed, enemy proceeds),
      or leashes home — never vibrates against the collider forever,
      never blocks a quest route standing there. Assert position
      changes / state resolves within N seconds, not a screenshot.
- [ ] **No through-hits (either direction):** enemy melee (≤1.15) and
      hero melee (≤2.4) and AoE across a barricade follow the §2.4
      ruling. Default expectation: barricade blocks melee across it —
      today neither checks LOS, so a thin barricade puts enemy and
      hero within 1.15/2.4 of each other and both hit through it.
      Test hero-safe-behind-barricade farming and enemy hitting hero
      through it; both must match the ruling, with feedback
      ("BLOCKED"/"NO LINE OF SIGHT") rather than silent whiff.
- [ ] **Heckler shots:** heckler requires `mh()` LOS to fire; barricade
      cover per ruling (blocks shot / shot hits barricade / exempt).
      Barricade placed **after** the shot is fired but before arrival:
      projectile outcome per ruling, tested explicitly (today arrival
      checks hero distance only). Heckler kiting (retreat <4.7,
      advance >6.3) against a barricade: no stuck, no clipping into
      collider, still shoots only with LOS.
- [ ] **Summons:** shambler summon placement (`$s` checked) never
      spawns inside a barricade/prop collider; cap alive <14 holds
      with barricades present; summoned shamblers obey barricade
      collision and don't count toward clear steps.
- [ ] **Seal exploits:** barricading the official in, sealing Warrior
      Square/Mercatoria entrances, walling Dot/Queue/braziers, or
      penning shamblers then ranged-farming them (Boffin range 8) —
      each either impossible by slot design, countered by enemy
      barricade damage, or explicitly ruled a valid tactic. Quest
      chain completion with all slots filled (§4.1) is the hard gate.
- [ ] **Leash/home return** around barricades: de-aggroed enemy
      returns home or settles; activation triggers (`Ce[1]`, square
      `ul`, Mercatoria `Js`) unaffected by barricade placement;
      inactive enemies don't aggro through barricades beyond ruled
      aggro rules.
- [ ] Barricade destroyed while enemy/hero overlaps its space: no
      entity embedded, no fall-through, collider count decrements
      once, save updated once.

---

## 6. Regression checklist (v19 behaviour, condensed)

- [ ] **Quest chain** end-to-end via UI (teleport + `#qinteract` +
      `#qnext`, as `test-v19.mjs`) and via hooks: step order, tracker
      text/distance/compass, marker projection/hiding off-screen,
      dialogue queue appends never overwrites, rewards applied once
      (gold/xp/potions deltas), artefacts exactly ["Stamped Form 27B",
      "Bandstand Lantern"], Dot recruited, liberation parade/junction/
      square only from their quests, end-state tracker text.
- [ ] **Dual progression:** kill Norman trio / square four / official
      before, during, and after quest chain — liberation, shortcut
      `rf()` (mesh+collider+Mercatoria pair activation), objective
      text, and quest state stay consistent; no double toast/reward;
      official killed early does not soft-lock Form 27B meet step.
- [ ] **Classes** (crusader/mage/scout/warden = Breakwater/Boffin/
      Scrapper/Street Medic): stats, labels (Boffin CHARGE), weapon
      range/LOS, skill costs/CDs, no MP/CD on whiff/out-of-range/
      no-LOS/full-HP/full-barrier refusals with floater feedback,
      class-look overlay, solo-clear Norman trio. Full matrix in
      V19_QA_PLAN §4.1 — re-run, don't re-derive.
- [ ] **Silence invariants** §5.1 + V19_QA_PLAN §4.2, all classes.
- [ ] **World:** per-area liberation (neighbour stays grey, screenshot
      A/B), activation triggers, summon cap, pickups (potion/gold/
      heal/beacon/save checkpoint, repeat re-arm), level-up
      (xp level×60, +12 maxHP, +2 dmg, heal 60), death/respawn
      (checkpoint, full HP, invuln 2.5 s, no gold loss), day/night
      modes + persisted choice, Low FX/quality persistence.
- [ ] **Layout/device:** portrait gate + rotate recovery without
      reload; 740×360 and 915×412 with **everything open at once**
      (tracker, marker, dialogue, interact, placement preview/confirm,
      toast, joystick, 5 buttons) — nothing clipped, overlapped, or
      unreachable; touch multi-touch move+attack+place; keyboard
      Space/1/2/3/Q/E + placement keys; safe-area insets.
- [ ] **Perf:** ≤60 draw calls, ≤150k tris (§2.10) **at barricade cap
      with all props intact** — instanced/merged props, not one mesh
      per crate; FPS line present; dynamic resolution doesn't
      oscillate; placement/destruction causes no frame hitch or shader
      recompile (`customProgramCacheKey="liberation"`, `uLibAreas[5]`
      unchanged unless a 6th area is ruled in). Headless = smoke;
      Neil's phone = verdict.

---

## 7. Save validation

Target shape per WORLD_ARCH §2.7 — one versioned progress save, e.g.
`cb20-save-v1`: `{version, hero:{classId,level,xp,gold,potions,hp,mp,
x,z}, quests:{id:step}, questsDone:[], artefacts[], helpers:{id:
{recruited,home}}, zones:{zoneId:{liberation, propsDestroyed[],
barricades:[{slotId,hp}], repairs:{id:stage}}}, checkpoint:{x,z},
shortcutOpen, squareArmed}`. Settings (`cb18-settings-v1`) and
day/night stay separate from progress. If v20 instead extends
`cb19-quests-v1`, the same tests apply plus a version bump — silently
changing the shape under the same key/`v:1` is a fail.

### 7.1 Round-trip / migration

- [ ] Place barricades (varied slots/hp), destroy props, advance
      repair, mid-quest, liberate one area → reload → **exact**
      restoration: meshes, colliders (`colliders()` count), hp,
      quest step, artefacts, helpers, hero class/level/gold/potions,
      checkpoint. Destroyed prop collider absent after reload; intact
      prop collider present; removed barricade not resurrected.
- [ ] Migration: boot v20 with only `cb19-quests-v1` +
      `cb18-liberation-v1` (+settings/daynight) present → quest/
      liberation state imported once, rewards **not** re-granted,
      liberation not double-toasted, sandbox state empty-but-valid.
      Boot with only `cb18-liberation-v1` (pre-quest save) likewise.
      Migration is idempotent: second boot changes nothing.
- [ ] Write points: placement, removal, prop destruction, repair
      stage, quest advance/complete, liberation, checkpoint, level-up
      — each persists immediately (kill tab right after, reload,
      assert). **Not** per frame / per `an()` / per 180 ms render tick.
- [ ] New character wipes progress + sandbox + liberation (all areas
      grey, props restored, slots empty, artefacts/helpers gone, hero
      fresh) and keeps settings/day-night. No silent NG+ (v15 bug).
      `CB19Q.reset()` alone is **not** new character — test the UI path.

### 7.2 Corrupt / hostile save fuzz (each must boot to menu, 0 errors)

Seed localStorage before load; assert menu renders, no black screen,
fallback = new game or sanitised state, and the bad key is overwritten
with valid data on next save (not re-read forever):

- [ ] Not JSON / truncated JSON / `null` / array / string / number at
      top level, for every progress key.
- [ ] Wrong/future `version`; missing fields; extra unknown fields
      (ignored, not crash).
- [ ] Quest: `qi` negative/huge/float/string; `si` beyond current
      quest's steps (v19 hole — must clamp/reset, not soft-lock);
      `done` with unknown ids, duplicates, non-strings; `artefacts`
      non-strings/duplicates/unknown; `helpers` as array, unknown
      helper ids, `recruited:"yes"`.
- [ ] Sandbox: unknown prop/slot/repair ids (dropped); duplicate
      barricades on one slot (dedupe to one); barricade `hp`
      negative/NaN-as-null/huge (clamp or drop); coordinates outside
      world bounds x −73..73 / z −41..57.4 if free coords are stored
      (prefer slotId-only storage — then coords can't be forged);
      `propsDestroyed` with duplicates/unknowns; repair stage beyond
      max / negative / float.
- [ ] Hero: unknown `classId` (display name "Breakwater" instead of
      internal `crusader` must not crash — map or default), level/xp/
      gold/potions negative/huge/float, hp > maxHp, position inside a
      collider or in the sea (recover to checkpoint/spawn).
- [ ] Liberation: unknown area keys, values `"1"`/`2`/`null`;
      liberation claiming freed while quest state says not done (and
      vice versa) — one source of truth wins, documented, no
      double-reward on reconcile.
- [ ] Oversized save: thousands of barricade/prop entries → capped/
      sanitised at load, boot time sane, no memory blow-up; storage
      quota exceeded / `setItem` throws (private mode) → game runs,
      save failure is silent-or-toasted per ruling, never a crash
      mid-placement (placement still works in-session).
- [ ] `cb19-daynight` garbage value → falls back to `auto`, canvas
      filter valid. Settings `idx` out of range → clamped (existing
      behaviour, keep).
- [ ] Export/import if offered: same schema validation as load;
      unvalidated import crashing draw is the named v15 bug — import
      of every fuzz case above must be rejected/sanitised identically.

---

## 8. Risks

1. **Collider leaks/duplicates.** `Zs` is append-only except `rf()`
   splice-by-identity. Every place/destroy/remove/reload path that
   adds without removing (or removes mesh only) leaves invisible
   walls. `colliders()` count assertions (§3.4) are the mitigation;
   run them in every sandbox scenario.
2. **LOS by accident.** `mh()` <2×<2 exemption means prop/barricade
   dimensions choose cover semantics. Decide dimensions + semantics
   together (§2.4); test via `CB20.los()`, not vibes.
3. **No pathfinding.** Straight-line steering + player walls = stuck
   enemies, seal exploits, broken leash/kiting. Slot design (never
   sealable routes) + enemy barricade damage or slide-around must be
   proven, §5.2.
4. **Index-based progression.** Props/barricades/helpers in `Ce`, or
   any inserted spawn, silently breaks `s_()` slices and `Ce[1/3/4]`
   activation. Separate arrays, stable ids (WORLD_ARCH §2.3).
5. **Split save divergence.** Liberation, quests, hero, sandbox in
   separate keys will disagree after reload (already true in v19:
   rewards lost, quest done). One versioned progress save + migration
   test (§7) or v20 inherits a worse version of the bug.
6. **Minified single file.** Sandbox code in the readable overlay
   script (v19 pattern) is reviewable; sandbox code minified into the
   game tail is not. Keep the overlay pattern or de-minify; Three.js
   bundle untouched.
7. **HUD crowding.** Placement preview/confirm/cancel + tracker +
   dialogue + interact at 740×360 is the layout gate (§6).
8. **Perf by pieces.** Per-prop meshes/draw calls at cap break the
   ≤60-call budget; instance/merge and test at cap, not at one crate.
9. **Dialogue doesn't pause.** Placement or telegraphs during dialogue
   compound the existing fairness gap; v20 either builds the pause
   stack (V19_QA_PLAN §2.3) or explicitly tests/rules the unpaused
   behaviour.
10. **Scope creep toward full sandbox.** Freeform building/terraforming
    is out (§1 WORLD_ARCH). Slots + authored repair only; anything
    more is Neil's ruling, not a QA assumption.

## 9. Definition of done for v20 sandbox-lite

- [ ] Destructibles, snap-slot barricades, repair stages/stations per
      §2 rulings; quest chain completable with every slot occupied.
- [ ] Silence telegraphs never blocked/hidden/shortened by barricades;
      escape route always exists; full silence suite green per class.
- [ ] Enemies blocked but never permanently stuck, no through-hits
      beyond ruled cover semantics, no seal exploit left unruled.
- [ ] One versioned validated save (or version-bumped extension);
      migration from v19 keys, corrupt-save fuzz, new-character wipe
      all green; reload restores meshes **and** colliders exactly.
- [ ] `CB20` hooks drive the full sandbox chain headless, 0 errors,
      740×360 / 915×412 / portrait; v19 regression (§6) green.
- [ ] Perf budgets hold at barricade cap; honest screenshot A/B vs v19;
      Neil's phone verdict recorded before calling it done.
