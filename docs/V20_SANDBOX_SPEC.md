# Crusade Britain v20 — Sandbox-Lite Spec (Phase 5)

For Neil (boss, final word). £0, phone browser, canon locked, nothing hosted.
No game files edited by this document. Implements Phase 5 of
`WORLD_ARCHITECTURE.md`: destructibles, placeable barricades, Broken House
repair stages, helper stations — inside authored St Leonards streets, never
terraforming / build-anywhere. All numbers below are **defaults for Neil to
tune**, not canon.

---

## 1. Ground truth from v19 (inspected, not assumed)

File: `slice/Crusade_Britain_v19_Quests.html` (629KB, 4,703 lines) =
minified v18 Three.js core + readable quest overlay (source kept at
`slice/v19-quest-overlay.js`). v20 follows the same overlay pattern.

| Hook | What it actually exposes | v20 use |
|---|---|---|
| `window.CB19` | `{project, scene, camera, makeFigure, heroMesh, box, ground, buildParts}` | scene graph, marker projection, figures |
| `window.CB18` | `{hero, enemies(), state(), attack, skill1..3, potion, start, setClass, classes, silence, setHeroPos, forceTelegraph, liberate, liberation()}` | hero fields are live/mutable (`x,z,yaw,hp,mp,gold,potions,xp,cls…`) |
| `window.CB19Q` | `{state(), quest, step, advance, near, teleportToStep, reset, quests, voice, looks}` | quest proximity for interact arbitration |

Save keys today (all separate, all validated-or-ignored):
`cb18-settings-v1`, `cb18-liberation-v1` (`{norman,mercatoria,square,
junction,parade: 0/1}`), `cb19-quests-v1`
(`{v:1,qi,si,done[],helpers{},artefacts[],started}`), `cb19-daynight`.

Interact today: one DOM button `#qinteract` (bottom-centre, z-8), shown by a
180ms `render()` poll when `nearStep()` (hero within step `r`, default 4m)
and no dialogue open; `E` key mirrors it; dialogue `#qdlg` z-9 appends to a
queue, never overwrites. Overlay boot polls every 200ms until
`CB18 && CB19` exist, then `buildWorld()` adds figures via
`CB19.makeFigure` and props via `CB19.box`.

### Two hard limits the v20 builder must respect

1. **`CB19.box` is baked static geometry, not a mesh.** It appends into
   merged per-material buckets; the return value is a bucket entry. Anything
   destructible, placeable, removable or state-swapped **must not** use
   `box`/`ground`. Same for the Broken House shell: repair visuals are
   overlay meshes laid over/against the baked house, not edits to it.
2. **No collision or hit hooks are exposed.** There is no collider list, no
   `onHit`, no THREE namespace. A pure overlay can draw barricades but
   cannot make hero/enemies collide with them or take weapon damage
   reliably. v20 therefore needs the small core bridge in §2 — this is the
   only core change, and it is additive.

Also note: hero spawn in the v19 build is `(-57.5,-24)` while
`V18_ZONE1_LAYOUT.md` says `(-61,-20.5)` in front of the Broken House
(footprint x −66…−56, z −20…−12, door `(−61,−20)`, gate gap x −62…−60 in
hedge z≈−22). Spec coordinates below use the layout doc; builder verifies
against the live build before placing exclusion zones.

---

## 2. Architecture: CB20 overlay + minimal core bridge

New overlay script appended after the v19 quest overlay, same boot pattern
(poll 200ms for `CB18 && CB19 && CB19Q`), own DOM/CSS prefixed `sb-`,
own save key, `window.CB20` test API mirroring `CB19Q`
(`state(), place(type,x,z,rot), remove(id), repair(stage), reset()`).

**Required core bridge** (integrator adds to the v18 core, ~40 lines, no
behaviour change when unused):

```js
window.CB20CORE = {
  THREE,                                   // namespace, for overlay meshes
  addCollider(id, minX, maxX, minZ, maxZ), // AABB, hero+enemies+dash respect it
  removeCollider(id),
  onWeaponHit(fn),  // fn({x,z,radius,dmg,kind:'main'|'skill1'|'skill2'|'skill3'})
  onEnemyHit(fn),   // fn({x,z,radius,dmg}) — enemy attacks vs barricades
  toast(msg),       // reuse existing #toast if present instead
}
```

Rules: colliders are AABBs only (hence 0°/90° barricades, §4); weapon-hit
events fire once per swing/skill cast with the same arc/centre the core
already uses vs enemies — overlay never re-derives combat maths. If the
bridge is absent, overlay degrades to visual-only and shows no placement UI
(fail closed, never fake collision).

Shared resources: one unit-box geometry + ≤6 shared materials for **all**
sandbox meshes (props, barricades, house overlays, stations); per-mesh
scale/colour via material clones only where state changes. Debris = pooled
quads, cap 60 alive. No new lights (emissive only), no new textures
(vertex colour / flat colour in the existing grade). Budget: ≤25 extra draw
calls worst case, ≤40 sandbox meshes visible, UI poll reuses the 180ms
cadence; per-frame work only for placement ghost + enemy-vs-barricade
checks throttled to 4Hz. Perf budgets in `WORLD_ARCHITECTURE.md` §2.10
still govern; cut order unchanged.

**New resource: Salvage** (planks, scrap, sandbags — one number, no
inventory screen). Stored in the v20 save, shown in the sandbox HUD chip
only. Gold stays quest/shop money; the two never convert. This keeps
sandbox costs from starving potions and vice versa.

---

## 3. Destructibles

Authored prop table in overlay data (zone-scoped stable IDs, e.g.
`z1_crate_07`), placed clear of quest points, spawn, dodge ring and paths
(§6 exclusions apply to authoring too). Zone 1 set: **38 props**.

| Type | Count | HP | Salvage | Other loot | Notes |
|---|---|---|---|---|---|
| Crate | 12 | 18 (1 main hit) | 2 | 15% potion | Norman Rd / Mercatoria yards |
| Wheelie bin | 8 | 18 | 1 | 20% +5 gold | incl. layout L1 bins by Broken House |
| Market stall | 6 | 54 (3 hits) | 5 | 1 potion first break | Mercatoria; **not** the C16 shortcut blockage (quest-owned) |
| Boarded window | 6 | 36 | 3 | — | On baked facades; overlay boards only, window behind is visual swap |
| Mandate barrier | 4 | 72 | 6 | +10 gold | Junction approaches, outside dodge ring |
| Rubble pile | 2 | 36 | 4 | — | Clearing opens no new route (authored gates only) |

Total one-time yield ≈ 110 salvage + ~4 potions — enough for House stages
1–3 plus a few barricades, not everything (§5 costs ≈ 95 salvage total;
barricades compete for the same pool, which is the choice).

Damage rules (invariants, from silence fairness):
- Main weapon and skill 1 **always** damage props, including while
  silenced. Skills 2–3 damage props only when not silence-locked (same
  lock as vs enemies). No MP/cooldown refund logic in overlay — core
  already handles whiffs; a prop-only hit still counts as a hit.
- Enemies do not target destructibles. Boffin AoE / Breakwater sweep hit
  props via the same `onWeaponHit` radius — no special cases.
- Break: mesh swaps to a flat debris decal-quad + pooled debris burst,
  collider removed same tick, loot granted instantly with toast
  (`+2 Salvage`), no pickup entities to chase on a phone screen.
- Persistence: only destroyed IDs saved (§7). **No respawn in v20**
  (anti-farm; revisit when a second zone exists). Boarded windows and
  barriers stay broken — the street visibly improves, which is the point.
- Props are solid (AABB collider) until broken, except bins/crates the
  hero can already walk around — still solid, small footprint, never
  placed in a corridor narrower than 4m (§6).

---

## 4. Placeable barricades

Three types, one footprint, escalating cost/HP. Placement is the sandbox
verb; everything else supports it.

| Type | Footprint | HP | Cost (salvage) | Refund on dismantle | Look |
|---|---|---|---|---|---|
| Plank barricade | 2.0 × 0.6 m | 90 | 6 | 4 | Crossed planks, salvaged doors |
| Sandbag wall | 2.0 × 0.6 m | 160 | 10 | 6 | Low stacked bags, shoot-over height |
| Scrap barricade | 2.0 × 0.6 m | 260 | 14 | 8 | Car door + corrugated iron + sign |

- **Grid:** snap to 2m grid aligned to world axes; rotation 0°/90° only
  (AABB colliders, readable streets). Ghost preview 3m in front of hero
  facing (`hero.yaw`), snapped; rotate button flips 90°. Green = valid,
  red = invalid with one-line reason toast on attempt ("Too close to the
  gate", "Would block the street").
- **Caps:** 12 barricades in Zone 1 total, max 4 per liberation area
  (`norman/mercatoria/square/junction/parade`). Cap is a perf + anti-wall
  limit, shown in UI as `Barricades 7/12`.
- **Unlock:** plank from start of v20; sandbag after any one area freed;
  scrap after Broken House stage 2 (workbench, §5). Locked types shown
  greyed with unlock text, never hidden.
- **Placement flow (touch-first):** sandbox button (bottom-right, above
  skill cluster, 56px) toggles build mode → type row + Rotate + Place +
  Done. Joystick still moves hero; ghost follows. Place = 0.8s channel
  (hero rooted, interruptible by damage, salvage spent on completion
  only). No placement while dialogue open or quest interact is showing
  (arbitration §6). `B` key toggles on desktop.
- **Combat behaviour:** solid to hero, enemies and dash. Enemies path
  around; if their route to the hero is fully blocked by barricades they
  attack the nearest blocking barricade (via `onEnemyHit`, normal enemy
  damage, 1s per-enemy cooldown vs barricades) — barricades delay, never
  delete, a fight. Silence telegraphs ignore barricades (ring is ground
  truth; standing behind a barricade does not cleanse or block silence —
  fairness invariant untouched). Ranged hero skills need LOS as today;
  barricades do not block hero projectiles (low cover, keeps Boffin/
  Medic fun), do block enemy movement only.
- **Damage/repair/remove:** HP shown as crack decals at <66% / <33%
  (material swap, no HP bars). Interact near own barricade: Repair
  (1 salvage per 40 HP restored, 1s channel) or Dismantle (2s channel,
  refund per table, **always available**, even in combat, even at 1 HP —
  the player can never be trapped by their own wall). Destroyed by
  enemies: no refund, debris quad, collider removed, toast.
- **Persistence:** `{id,type,gx,gz,rot,hp}` per barricade (§7); revalidated
  on load (§6) — invalid entries refunded in full and dropped, never
  silently kept blocking a quest.

---

## 5. Broken House repair stages + helper stations

Authored upgrade slots on the existing house (overlay meshes + emissive
windows; baked shell untouched). Interact point at the front gate
`(−61,−21)`, r 3.5m. Stages are **sequential** (a house repairs in order)
but never quest-gated: salvage + gold only, except stage 4–5 also need
Dot recruited (she lives there — canon: Dot settles at the house/promenade)
so the house grows with the story instead of beside it.

| Stage | Name | Cost | Visual change | Unlock |
|---|---|---|---|---|
| 0 | Broken House (start) | — | Boarded window, dead lamp, rubble in garden | — |
| 1 | Patch & Board | 10 salvage | Roof patch, door rehung, garden cleared, lamp lit | Save/rest point: interact = heal to full, 5-min cooldown (timestamp in save) |
| 2 | Hearth Lit | 15 salvage + 20 gold | Chimney smoke (pooled quads), warm windows, Beacon hearth glow (emissive) | **Boffin bench** slot + scrap barricade unlock |
| 3 | Kitchen & Beds | 20 salvage + 30 gold | Curtains, window boxes, Dot's bell hung by door (if earned) | **Medic corner** slot; potion price −1 gold at Dot (floor 1) |
| 4 | Watch Post | 25 salvage + 40 gold, Dot recruited | Sandbagged porch, lantern string, lookout platform | **Breakwater post** slot; barricades +25% max HP zone-wide |
| 5 | Beacon House | 25 salvage + 60 gold, Dot recruited | Beacon brazier on gable, banners, full colour regardless of area grade | **Lookout** slot; fast-travel point (future zones), rest cooldown 1 min |

Helper stations are fixed slots, not free placement (authored streets):
each takes the named helper when recruited, else shows the empty slot
("Boffin bench — needs a Boffin") as a goal. Station function is a small
capped service, never passive income:

| Station | Slot (x,z) | Helper (canon pool) | Service |
|---|---|---|---|
| Dot's kitchen | Promenade `(30,53)` existing + house garden `(−58,−21)` from stage 3 | Dot Dover | Buy potions, rest (stage-gated), quest talk unchanged |
| Boffin bench | Garden `(−64,−21)`, stage 2+ | Boffin-class helper (future recruit) | Repair all barricades to full for 1 salvage each; barricade repair cost −50% |
| Medic corner | Porch `(−61,−19.5)`, stage 3+ | Street Medic helper (future) | Cleanse + heal 50% once per 5 min; potion cooldown −20% while in Zone 1 |
| Breakwater post | Gate `(−61,−22.5)`, stage 4+ | Breakwater helper (future) | Barricade HP buff (above); taunt bell: pull nearby enemies to gate, 3-min cooldown |
| Lookout | Gable, stage 5 | Any recruited helper assigned | Reveals undestroyed destructibles on tracker compass; fast-travel anchor |

Assignment is data (`stations:{bench:'helperId'|null}` in save); v20 ships
Dot wired, other slots present-but-empty until their recruit quests exist.
Helpers never leave their station in v20 (follow/assist is a later phase);
station services check `helpers` in `cb19-quests-v1` read-only — v20 never
writes quest state.

---

## 6. Anti-blocking + interact arbitration (non-negotiable)

A barricade must never soft-lock a quest, a spawn, a gate or the hero.
Placement validity = **all** of:

1. **Grid/footprint:** snapped cell free of static colliders, props, other
   barricades, hero (≥1.2m), any NPC/helper/enemy (≥1.5m).
2. **Exclusion zones** (centre + radius, authored): every quest step point
   (r+2m, read from `CB19Q.quests`), hero spawn, Broken House door/gate
   path (x −62…−60, z −24…−19), Dot `(30,53)`, bell `(62,55)`, official
   dodge ring (x 52…64, z 36…48 — silence fairness), bandstand + braziers
   `(20,−2)(40,−2)(30,16)(30,8.5)`, postbox `(50.5,37.5)`, square paths
   (x 26…34, z 0…8 corridors kept ≥2m clear), zone gates/edges (2m inset
   from bounds x ±73, z −41…58), Mercatoria C16 blockage cell.
3. **Connectivity check:** BFS on a 1m grid over Zone 1 walkable area with
   static colliders + existing barricades + candidate applied. Required
   routes must survive: hero current cell → Broken House gate, Dot, bell,
   official, bandstand, both square entrances, Mercatoria both ends,
   London Rd junction. Also every live enemy and stationed helper must
   retain a path to open street (no sealing NPCs in). BFS runs on ghost
   move (throttled 10Hz, grid ≤146×99 — trivial) and again on load.
   Minimum surviving corridor anywhere on required routes: 2m.
4. **Caps** (§4) and **area lock:** no placement in an area whose
   liberation target is 0 *and* a quest step is active there (fight the
   street first, fortify it after — matches grey→freed direction).
   Destructibles are breakable anywhere, any time.
5. **Escape hatches:** dismantle always available (§4); if hero somehow
   ends inside a collider (load, knockback), core push-out applies and
   overlay auto-refunds any barricade overlapping the hero on load.

Interact arbitration (one button, one verb, no fighting `#qinteract`):
priority **dialogue > quest step > station/repair > barricade >
destructible hint**. CB20 shows its own button in the same slot only when
`!CB19Q.near()` and no `#qdlg` visible; quest button always wins the
frame it appears. `E` triggers whichever is visible. Build mode closes
automatically when dialogue or quest interact appears.

---

## 7. Save schema

New key **`cb20-sandbox-v1`**, separate from quest/liberation/settings
(same pattern as v19; a corrupt sandbox save must never cost quest
progress). Settings stay in `cb18-settings-v1`; liberation read-only via
`CB18.liberation()`.

```json
{ "v": 1,
  "salvage": 0,
  "destroyed": ["z1_crate_07"],
  "barricades": [{"id":"b3","type":"plank","gx":-24,"gz":-26,"rot":0,"hp":90}],
  "house": {"stage": 0, "restReadyAt": 0},
  "stations": {"kitchen":"dot","bench":null,"medic":null,"post":null,"lookout":null},
  "unlocked": ["plank"],
  "nextId": 4 }
```

Validation on load (mirror v19 `valid()` style, stricter): `v===1`;
salvage integer 0…999; destroyed = string array, unknown IDs dropped,
deduped; barricades ≤12, type in table, grid coords inside bounds,
rot ∈ {0,90}, hp clamped 1…type max, then §6 connectivity re-check
(failures refunded + dropped with toast); house stage integer 0…5;
stations values string|null, unknown slots dropped. Any structural
failure → fresh sandbox state, quest/liberation saves untouched.
Write on every mutation (place/remove/break/repair/stage), debounced
250ms, `try/catch` like v19. `CB20.reset()` clears only this key —
**but** "new character" must clear it too: integrator wires the existing
new-game path to also remove `cb20-sandbox-v1` (v15 NG+ carry-over bug
must not return wearing a barricade). Export/import, if added later,
validates against this schema before touching live state.

---

## 8. QA acceptance (builder proves, Neil's phone decides)

Headless 740×360 / 915×412 / portrait, zero page errors; plus:
break each prop type with main weapon while silenced (HP/loot/save);
place at cap, per-area cap, in dodge ring, on quest point, sealing
Mercatoria, sealing Dot — all refused with reason; seal a shambler pack
behind barricades — they attack through, no stuck enemies after 60s;
dismantle in combat refunds; save → reload → barricades/house/destroyed
identical; corrupt `cb20-sandbox-v1` → fresh sandbox, quests intact;
hand-edited save with blocking barricade → refunded on load; house stages
0→5 visuals + station services + rest cooldown; quest flow Dot's Bell →
Form 27B → The Queue completable with 12 barricades placed legally;
draw calls/FPS counter reported vs v19 baseline on same scene.

## 9. Open decisions for Neil (defaults ship if unanswered)

1. Costs/caps above (12 barricades, house ≈95 salvage + 150 gold total)?
2. Barricades only in freed/contested areas (§6.4), or anywhere?
3. Destructibles never respawn (v20), or slow respawn after liberation?
4. House stage 4–5 gated on Dot recruited, or salvage-only?

*Next after Neil approves: builder implements CB20 overlay + §2 bridge on a
copy of the v19 file; storyline breakdown continues separately. Nothing
hosted, £0, canon untouched.*
