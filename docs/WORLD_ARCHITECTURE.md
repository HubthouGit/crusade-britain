# Crusade Britain — World Architecture

For Neil (boss, final word). £0, phone browser, Three.js, Samsung A07-class
(Helio G99 / Mali-G57 MC2). Canon untouched, nothing published, no game files
edited by this document — the v18 Three.js team owns the build. This answers
Neil's questions: *how is the actual world built, is it sandbox, what's the
architecture, is it the best architecture, does it work with everything else?*

Companion docs: `STREET_LAYOUT.md` (real St Leonards loop),
`GRAPHICS_VERDICT.md` (Style 1 world / Style 2 characters),
`PERF_CHECKLIST.md` (budgets), `CLASS_DESIGN.md` (Breakwater / Boffin /
Scrapper / Street Medic), `TEAM_BRIEF.md` (v15 audit, quest order).

---

## The answer in one breath (plain words)

**It is not a sandbox, and it shouldn't try to be one yet.** The world is
**handcrafted real-street zones** — compressed St Leonards (Grand Parade,
Warrior Square, Norman/London/Kings Road, Bottle Alley), built from data,
grey and decaying until you free each area and the colour returns. That is
the best architecture for this phone, this budget (£0) and this storyline.
Sandbox elements Neil wants — building, barricades, making a place yours —
come in as a **lite, phased layer on top** (props, barricades, base
improvements, destructibles), not as full Enshrouded-style terraform-anywhere,
which would eat the entire graphics and performance budget and still run
badly in a phone browser. Everything else — graphics, silence fairness,
classes, helpers, quests — plugs into the same data-driven zone system, so
each agent pushes their part without breaking anyone else's. Storyline
breakdown comes **after** the architecture locks, sequentially, exactly as
Neil directed.

---

## 1. Sandbox or not — honest scope

### Neil's original vision vs phone-browser reality

Original base idea: Enshrouded-like solo/co-op survival ARPG, freedom and
creativity first, build anything anywhere in a fully terraformable land.
That vision is the *direction*, not the first build. Three hard facts:

1. **Terraforming + build-anywhere is a second game engine.** Voxel/heightmap
   editing, structural integrity, navmesh rebuilds, save-size explosion,
   co-op sync of every placed block. Enshrouded does it with a native engine
   and a studio. In a browser tab on a Mali-G57 it would consume the whole
   frame budget before a single shambler spawned.
2. **Real streets are the opposite of sandbox terrain.** Grand Parade reads
   as St Leonards *because* it is authored — junction order true, Warrior
   Square a square, sea always south. Procedural/sandbox generation would
   destroy the recognisable place Neil asked for.
3. **The storyline needs authored space.** Broken House → Mags → Dot at the
   Pier → Mayor → Prime Mandator is a route with beats. Sandbox worlds
   generate *places*; canon needs *this* place, in this order.

### What we build instead: handcrafted zones, sandbox-lite layer

| Sandbox element | Feasible? | Phase |
|---|---|---|
| Handcrafted real-street zones (compressed, junction-true) | ✅ Core | Now (v18) |
| Destructibles: crates, stalls, bins, boarded windows, barriers | ✅ Cheap, instanced, state flag per prop | Zone 1+ |
| Placeable barricades / cover (snap to street grid points) | ✅ Small set, collision boxes, saved | After liberation v1 |
| Base building lite: Broken House repair stages, Beacon upgrades, helper stations (Boffin bench, Medic corner, Breakwater post) | ✅ Authored upgrade slots, visual swap grey→repaired | Act I |
| Recruitable helpers who live/work in freed areas | ✅ NPC entities with home slot + job | Act I |
| Freeform building (walls/floors/roofs anywhere) | ⚠️ Only in a fenced "plot" area, grid-snapped, capped piece count — never whole-map | Later, if Neil rules it in |
| Terraforming (raise/lower land) | ❌ Not in browser/phone scope; fake with authored rubble/ramps | Native-app decision only |
| Whole 1:1 town / seamless Britain | ❌ Compressed zones + gates (Pier east, London north, Bexhill west) | — |

**Rule:** freedom grows *inside* authored streets — where you fight, what
you barricade, who you recruit, what you repair first — not by deleting the
streets. That keeps Neil's creativity-first promise in a form the phone can
actually run at high-end mobile quality.

---

## 2. Best architecture (technical spec)

### 2.1 Principle: data-driven zones, one engine, no per-zone code

Today's code shows why this matters. The engine proof (75KB raw WebGL2) is
hardcoded builder functions (`buildSideStreet`, `parkedCar`, `lamp`,
`bakeStatic`) — great for a proof, unusable for 8 zones. v17 (1.4MB) is a
monolith of globals with good data islands (`CLASSES`, silence timers,
localStorage save). v18 Three.js must not repeat either: **zones are data,
systems are code, content is tables.**

```
ZONE DATA (JSON-like tables, one per area)
  streets[]      polylines, width, surface, name signage
  buildings[]    kit variant, position, rotation, tint, state (boarded/lit/repaired)
  props[]        type, position, destructible?, loot?
  spawns[]       enemy type, position, trigger, telegraph-space check
  npcs[]         helper id, home slot, dialogue/quest hooks
  gates[]        exit to zone id, unlock condition
  liberation     objective, grey palette, colour palette, on-freed events
        │
        ▼
ENGINE SYSTEMS (written once, used by every zone)
  ZoneLoader → ChunkManager → Instancer → Collision → Entities
  Combat/Skills → Liberation → Quests → Save → HUD/Audio
```

Adding Hastings Pier or Old Town = writing a new zone table + kit variants,
not new engine code. That is what "best architecture" means here: **the
second zone is cheap, the eighth zone is routine.**

### 2.2 Chunk streaming (within a zone, not open-world streaming)

- Zone = compressed loop ~240×160m (STREET_LAYOUT). Split into **20–30m
  chunks** along streets. Only chunks within fog/cull distance render and
  update; fog distance = cull distance (PERF_CHECKLIST).
- Static geometry merged per chunk, one atlas material; repeats instanced
  (houses per variant, chimneys, bays, hedges, bins, lamps, cars) with
  per-instance tint so terraces are sporadic, not cloned.
- Zone transitions via gates (promenade east = Pier, station/London Road
  north, Marina west) with a short load behind a gate/stinger — no seamless
  streaming, no memory blow-up, dispose geometries/textures on exit.
- Pre-compile shaders and preload textures behind the launch gate; worst
  frame (zone entry) is the QA metric, not average fps.

### 2.3 Entity/component-lite (not full ECS)

Full ECS is over-engineering for ≤~30 live entities. Use **entities as plain
objects with optional components**, updated by systems:

```js
entity = { id, kind:'hero|shambler|heckler|official|helper|prop',
  pos, vel, hp, faction, ai:{state,aggro,leash,telegraph},
  combat:{atkCd,silenceT,silenceGraceT,barrier,markT},
  render:{mesh,anim,overlay}, collide:{r, solid} }
```

- Stable `id` per entity (zone-scoped) — required for save, quest targeting
  and future co-op sync.
- Systems iterate filtered lists (combatants, casters, helpers); no
  per-frame allocation — pool vectors/particles (GC stutter rule).
- Fixed-timestep update decoupled from render, dt capped; special rolls
  frame-rate independent (v17 already fixed this — keep it).

### 2.4 Liberation state — grey → colour (core system, Neil's directive)

Per-area state machine, saved, drives graphics + gameplay + story:

```
GREY (occupied) → CONTESTED (objective active) → FREED (colour returns)
```

- **GREY:** desaturated teal-charcoal grade, dead lamps, boarded/broken
  windows, debris, Mandate banners, enemy spawns active, helpers absent or
  hiding. Next area stays grey — liberation is per-area, never global.
- **Transition:** objective complete (clear spawns / defeat official-mayor
  figure / light Beacon) → timed colour-return: saturation and warm
  practicals ramp, lamps on, banners swap, window variants lit, helper
  arrives, shop/station unlocks. Before/after screenshot is the selling shot.
- **FREED:** colour palette, safe spawns off, recruitable helper stationed,
  repair/barricade slots enabled, fast-travel/save point active.
- Implementation: one `liberation` value (0..1) per zone feeding grade
  uniforms, emissive intensities and prop variant swaps — cheap, no second
  copy of the street. Persisted in save; re-entering a freed area stays
  coloured, entering a new area starts grey.

### 2.5 Recruitable helpers

- Canon survivors (Mags Rye, Dot Dover, Sal Whitby, Priya York, Old Ken
  Kenilworth, Jess Carlisle, Tomos Swansea, Finn Oban, Ruth Kendal — story
  files canon where names differ) as **helper entities**: rescue/recruit
  quest → home slot in a freed area → job (vendor, medic corner, boffin
  bench, lookout) → optional follow/assist in combat (capped, simple AI:
  stay near hero, attack nearest, never steal telegraph fairness).
- Helper state in save: `recruited, homeZone, jobLevel`. Dialogue/quest
  hooks by id, so lore team writes lines without touching engine code.
- One hero body + class overlays (GRAPHICS_VERDICT); helpers reuse body kit
  with coat/colour/prop variation — asset budget stays sane.

### 2.6 Quest/story hooks

- Quest = data table: `{id, giver, steps:[{type:talk|fetch|clear|escort|
  light|return, targetId, zone}], rewards, unlocks}`. Engine executes step
  types; lore team authors quests. Order from TEAM_BRIEF: **Dot's Bell →
  Form 27B → The Queue**, after quest/NPC plumbing is proven.
- Artefacts granted by quest step completion, never auto-granted on zone
  entry (v15 bug — gates must be real).
- Dialogue queue appends, never overwrites; pause is a stack (closing shop
  must not unpause combat under dialogue — v17 fix, keep as invariant).
- Canon open decisions stay Neil's: armada, Rye's act, rescue order, Prime
  Mandator's fate, ending image, mayor's argument, start-anywhere vs locked
  St Leonards (architecture assumes locked origin; town picker, if kept, is
  a post-liberation fast-travel skin, not a start).

### 2.7 Save format

- Versioned, validated, migratable: `{version, hero:{classId,level,hp,mp,
  gold,potions}, zones:{zoneId:{liberation,cleared,propsDestroyed[],
  barricades[]}}, helpers:{id:{recruited,home}}, quests:{id:step},
  artefacts[], settings}` in localStorage; export/import with schema check
  (unvalidated import crashing draw was a v15 bug — never again).
- "New character" means new: no silent NG+ carry-over (v15 bug). Internal
  class IDs unchanged (`crusader/mage/scout/warden`) under new display
  names (Breakwater/Boffin/Scrapper/Street Medic) for save compatibility.
- Settings separate from progress; quality tier persisted, old settings
  rescued/migrated, never crash on stale save.

### 2.8 Class/combat integration

- Classes are data (CLASS_DESIGN drop-in table): main weapon + skill 1
  **never silence-locked**, skills 2–3 lockable 2.0s, silence = no HP loss,
  no slow, 0.9s telegraph ring r2.0 dodgeable, potion cleanses, 3s grace,
  caster rooted, 8s cooldown (v17 rules are invariants, not tuning knobs).
- Ranges/LOS enforced for every ranged skill (Boffin rivet 8, Medic
  overcharge 7, dash collision-safe); no MP/cooldown consumed on whiff.
- Enemy fairness in data: spawn tables carry `telegraphSpace` validation —
  silence casters only where space ≥6m wide (Kings Road junction, Warrior
  Square lawn), never narrow lanes; summon cap 14, alive cap ~8 in proof
  areas; enemies collide with buildings (no ghosting), hecklers need LOS.
- Combat reads liberation state: grey areas spawn Mandate forces; freed
  areas are safe except scripted events. Barricades/destructibles are
  colliders + HP in the same entity system — Boffin AoE, Breakwater taunt
  and Scrapper dash all interact without special-case code.

### 2.9 Co-op readiness (design now, build later)

- No server, no netcode in v18 — £0 and scope say so. Readiness means:
  stable entity ids, deterministic-ish fixed timestep, all state changes
  through systems (no render-side mutation), class roles already tank/
  healer/DPS/striker, helper AI as the stand-in party member.
- Future route if Neil rules it in: host-authoritative peer session
  (one phone hosts, others join), zone-scoped sync, liberation/quest state
  owned by host save. Architecture above supports it; nothing in v18 may
  assume single-player in a way that blocks it (e.g. no global "the hero"
  in combat targeting — target by entity id/faction).

### 2.10 Performance budgets (non-negotiable, PERF_CHECKLIST)

Stable 30fps floor / 60 stretch on A07; ≤60 draw calls; ≤150k visible tris;
1 directional + ≤2 point lights, rest faked emissive/decals; ≤8 bound
textures ≤1024², one atlas; transparency <30% screen; pixel ratio
min(DPR,1.25) with dynamic resolution 1.25→0.7 hysteresis; baked/blob
shadows preferred, one 512/1024 shadow map max; auto quality tiers, Low
default first run, never auto-raise mid-combat; FPS/frame-time counter in
builds so Neil's verdict has numbers. Cut order if fps short: render scale
→ shadows → bloom → rain → LOD/cull → textures. **Never cut input
responsiveness, joystick feel, HUD legibility, or silence telegraph
readability.**

---

## 3. How it works with everything else

| Area | Plug-in point | Invariant |
|---|---|---|
| Graphics (Style 1 world / Style 2 characters) | Zone data → instanced kit + atlas; liberation 0..1 → grade/lamps/windows; fixed iso camera | Grade first; silhouette before detail; no "AAA" label unless Neil's phone earns it |
| Mechanics / silence | Entity combat component + spawn-table fairness validation | Main weapon + main ability never locked; silence no HP, dodgeable, cleansable |
| Classes | CLASSES data table, internal IDs stable | Solo-viable every class; core loop on attack + skill 1 |
| Helpers / lore | Helper entities + quest step tables by id | Canon untouched; story files win on names; Neil rules open decisions |
| Street layout | Zone tables from STREET_LAYOUT loop, gates east/north/west | Junction order + compass true; OSM attribution, no Google imagery |
| Save / progression | Versioned state incl. per-zone liberation | New = new; validated import; artefacts earned, not granted |
| Performance | Chunk culling + instancing + dynamic resolution | Budgets above; headless = smoke test, Neil's phone = verdict |

No agent needs to edit another agent's layer: graphics owns kit/grade,
mechanics owns combat rules, class design owns tables, lore owns quest/
dialogue data, layout owns zone tables, QA owns budgets and invariants.
That separation is the conflict-avoidance Neil asked for.

---

## 4. Push-to-max checklist, in sequence

Every agent pushes their part to max **within budget** — max means best
achievable on the phone at £0, not most features. Order is sequential;
later phases assume earlier ones locked.

**Phase 0 — Architecture lock (this doc, Neil approves)**
- [ ] Neil rules: handcrafted zones + sandbox-lite (vs full sandbox later)
- [ ] Zone data schema + entity/save schema frozen for v18

**Phase 1 — Zone 1 in Three.js (graphics + layout + perf)**
- [ ] STREET_LAYOUT loop as zone data; instanced terrace kit, atlas, signs
- [ ] Grade/colour script, wet street, rain/fog in budget, FPS counter
- [ ] Hero silhouette (cap/coat sway, Style 2 proportions), shambler/heckler/official
- [ ] Budgets met headless; Neil phone verdict on fps/hero size/feel

**Phase 2 — Liberation grey→colour (graphics + mechanics + lore)**
- [ ] Zone 1 starts grey/decaying; clear objective → colour-return transition
- [ ] Before/after screenshots; freed state persists; next gate stays grey

**Phase 3 — Combat + classes complete (mechanics + class design)**
- [ ] Four approved classes drop-in; Boffin gadgets, Medic interrupt, passives
- [ ] Silence/slam/summon fairness verified in 3D spaces (telegraph readability)
- [ ] Collision for hero/enemies/dash; LOS/range on all ranged skills

**Phase 4 — Helpers + quests plumbing (lore + mechanics)**
- [ ] NPC/helper entities, dialogue queue, quest step executor
- [ ] Dot's Bell → Form 27B → The Queue; artefacts earned via steps
- [ ] First recruitable helper stationed in freed Zone 1

**Phase 5 — Sandbox-lite (all agents, capped scope)**
- [ ] Destructibles + loot props; barricade placement slots; Broken House
      repair stages + helper stations; save includes all of it

**Phase 6 — Storyline breakdown (next phase after architecture, per Neil)**
- [ ] Break canon into acts/zones/quests against the zone map; Neil rules
      open decisions; only then build Act I depth / further zones
      (Pier east, London Road north, Bexhill west)

**Standing QA gates every phase:** zero page errors headless 740×360 /
915×412 / portrait; silence invariant test (HP unchanged, main weapon +
skill 1 fire, skills 2–3 lock, dodge works); save/load/new-character test;
budget check; honest screenshot A/B vs previous build; £0 and licence log
(CC0/Mixamo/OSM attribution) kept current.

---

## Bottom line for Neil

The world is **authored real streets, not a sandbox** — and that is a
strength, not a compromise: it's how St Leonards stays recognisable, the
story stays tellable, and the phone stays at 30fps+ with high-end mobile
graphics. Sandbox freedom arrives as barricades, repairs, destructibles and
recruited helpers living in streets you freed — colour returning area by
area. Architecture is data-driven zones on one engine, so every agent pushes
their layer to max in sequence without conflicts, and the storyline
breakdown slots straight into the zone map next.
