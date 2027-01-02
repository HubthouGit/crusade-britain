# Crusade Britain v19 — Quest UI, St Leonards Authenticity & Perf Guardrails

Graphics/UI + performance helper note for Neil (boss) / lead. £0.
**No game files edited.** Based on inspecting
`slice/Crusade_Britain_v18_ThreeJS.html` (HUD/CSS + strings),
`PERF_CHECKLIST.md`, `GRAPHICS_VERDICT.md`, `STREET_LAYOUT.md`,
`V18_ZONE1_LAYOUT.md`, `ACT1_QUESTS.md`, and the v18 740px screenshots.
Target: **740×360 landscape phone** (low-end phone-class, Mali-G57),
stable 30fps floor / 60 stretch, frame time is the metric.

---

## 1. What v18 actually has (and the collisions to fix)

v18 HUD inventory (CSS, before safe-area insets):

| Element | v18 box at 740×360 | Notes |
|---|---|---|
| `#loc` | left 10, top 8, max-w 30vw (222px), 2–3 lines | "ST LEONARDS · ZONE 1" + subline + OSM credit |
| `#objective` | centred, top 8, max-w 38vw at ≤400px height (281px) → x≈230–511 | 11px pill, wraps to 2 lines in screenshots |
| `#stats` (FPS) | right 10, top 8, max-w 31vw, right-aligned, 2 lines | Long string: `fps · ms · p95 · calls · tris`, then Auto/Lv/Kills/Gold |
| `#bars` | left 10, top 58, w 142 (≤400px h) → x 10–152, y 58–~140 | Class, HP, Beacon, XP |
| `#buffs` | left 10, top 150 | Silence timer etc. |
| `#toast` | centred, top 58, max-w 62vw (459px) → x≈140–600, z 7 | Overlaps `#bars` edge and sits under `#objective` |
| `#joy` | left 16, bottom 16, 108×108 → x 16–124, y 236–344 | Do not move: thumb memory |
| `#btnAtk` | right 18, bottom 18, 82×82 → x 640–722, y 260–342 | Do not move |
| `#btnSk1/2/3` | 62/58/58px → x 566–628 / 586–644 / 652–710, y 278–340 / 210–268 / 190–248 | Arc, do not move |
| `#btnPot` | right 186, bottom 24, 54×54 → x 500–554, y 282–336 | Leftmost right-hand control |
| `#btnFs` / `#btnFx` | right 10, top 64 / 100, ~110px wide → x≈620–730 | Fullscreen, Low FX |
| `#floaters` / `.ebar` | full-screen, pooled (14 enemy bars), projected | Damage numbers, enemy HP, "SILENCE DODGED" etc. |

**There is no quest tracker, quest marker, NPC nameplate, interact prompt,
or dialogue UI in v18.** `#objective` + `#toast` are the whole quest surface.

Observed collisions in the v18 740 screenshots (fix in v19, don't add to them):

1. **Top row is already full.** `#loc` + `#objective` + `#stats` share
   y 8–~52 across the full width. The FPS string is long enough to run
   leftwards under the objective pill, and a "SILENCE DODGED" floater
   renders over the FPS readout top-right.
2. `#toast` (top 58, up to 459px wide) overlaps the top of `#bars` and
   crowds the objective's second line.
3. The only genuinely free screen is the **centre** (x≈160–560, y≈95–230)
   and a **bottom-centre strip** (x≈138–486, y≈222–352) between joystick
   (ends x 124) and potion (starts x 500). All new UI must live there,
   or replace an existing element. Nothing new goes in the corners.

**Design rule for v19: evolve `#objective` into the tracker, add exactly
three new DOM elements (marker, interact pill, dialogue box), move nothing
the thumbs already know.**

---

## 2. Layout map — 740×360, no-collision zones

```
y=0   ┌────────────┬──────────────────────────────┬──────────────────┐
      │ #loc       │  QUEST TRACKER (=#objective) │ #stats / FPS     │ y 6–52
      │ x8–158     │  x182–550  (368 wide, ≤46 h) │ x562–732         │
y=58  ├────────────┤  #toast (queued, x190–550)   ├──────────────────┤
      │ #bars      │                              │ Fullscreen       │ y 64–92
      │ x10–152    │   MARKER SAFE RECT           │ Low FX           │ y 100–128
y=140 │ #buffs     │   x140–600, y100–204         │                  │
      │            │   (off-screen marker clamps  │        [Sk3]     │ y 190–248
y=204 │            │    inside this rect only)    │     [Sk2]        │ y 210–268
      │            ├──────────────────────────────┤                  │
      │  (joystick │  INTERACT PILL x270–470      │                  │
y=222 │   x16–124  │  y204–248 (explore only)     │                  │
      │   y236–344)├──────────────────────────────┤  [Sk1]  [ATK]    │
      │            │  DIALOGUE x138–486           │ [POT]            │
y=352 └────────────┴── y222–352 (dialogue only) ──┴──────────────────┘
        x138 = joystick edge 124 + 14 gap · x486 = potion edge 500 − 14 gap
```

Interact pill and dialogue box overlap each other on purpose: they are
mutually exclusive states (prompt → tap → dialogue replaces it).

### Top-row reallocation (required before adding anything)

- `#loc`: cap at **x 8–158, one line** at ≤400px height
  ("ST LEONARDS · ZONE 1", 10px). Hide the subline/OSM line during play;
  OSM credit already lives in the menu credits, and the street names can
  flash in the zone-entry toast. This frees ~64px.
- `#stats`/FPS: **shorten the string and cap the box at x 562–732.**
  e.g. `60fps · 16.7ms · p95 21 · 48c · 82k` / `Auto ×0.85 · Lv1 · K0 · G33`.
  Same numbers Neil needs, ~40% narrower, can never run under the tracker.
- Tracker gets the freed middle: **x 182–550**, 12px gaps both sides.
  It is slightly left of true centre — invisible in play, and the price
  of keeping FPS readable. Do not let it grow rightwards ever.

---

## 3. Quest tracker (evolves `#objective`, no new box)

Two lines maximum, height ≤46px, `pointer-events:none` (drag-look passes
through), background `rgba(6,10,16,.72)` — slightly more opaque than v18's
.55 so 11–12px text survives a bright promenade sky.

```
◆ AN OAR IN THE OLD TOWN            ← line 1: quest title, 10px, letterspaced, amber
  Reach Dot Dover · 84m east        ← line 2: objective + distance + bearing word, 12px
```
(Example wording from Act I Q1; v19's first quest text is Neil's call.)

Rules:

- **One main quest tracked at a time.** Side quests get a marker only
  (§4), not a second tracker block — there is no vertical room.
  Tapping the tracker is *not* a feature in v19 (it's pointer-transparent);
  quest switching, if wanted, belongs in a pause/menu screen later.
- Line 2 always carries **distance (rounded m) + compass/street bearing**
  ("84m east", "32m · Warrior Square"). This replaces a minimap/compass
  bar for v19: zero extra HUD, zero extra draw calls, and it teaches the
  real street layout (east = Pier, south = sea) instead of a radar.
- Counts inline: `Clear the bandstand shamblers · 3/5`. Liberation inline
  when relevant: `Warrior Square · 62% freed` (per-area colour return is
  Neil's locked system — the tracker is where the player watches it move).
- **Combat collapse:** while enemies are actively engaged, tracker shrinks
  to line 2 only (h≈28). On quest update it expands, pulses the border
  once (opacity, not shadow), and a toast queues *after* combat or for
  2.5s max. Never expand during a silence telegraph.
- Text changes only on quest-state change; distance text updates at
  **4Hz or when the rounded metre changes**, whichever is rarer (§7).
- Shape + colour, never colour alone: ◆ main (amber), ◇ side (pale),
  ! talk-to, ? turn-in. Colour-blind and grey-zone safe — important
  because unfreed areas are literally desaturated.

## 4. Quest marker (one DOM element, pooled)

- **On-screen target:** marker sits above the NPC/objective head,
  projected like the existing `.ebar` pool: diamond + distance under it,
  28×36px total. Hide the distance under 15m (you can see them), hide
  the whole marker under 6m (interact pill takes over).
- **Off-screen target:** clamp to the **marker safe rect x 140–600,
  y 100–204** with a chevron pointing off-edge + distance. This rect is
  chosen so the marker can never sit on the joystick, buttons, FPS,
  tracker, toast, or Fullscreen/Low-FX. It deliberately does *not* use
  the full screen perimeter — corners belong to thumbs and readouts.
- **Behind camera:** chevron points down-left/down-right along the bottom
  of the safe rect (y=204), never into the dialogue/interact strip.
- Max **3 markers alive**: 1 main (full size) + up to 2 side/talk
  (70% size, no distance unless <40m). More than that is a Christmas tree
  on a 360px-tall screen.
- No in-world light pillar by default. If Neil wants one for the Beacon/
  turn-in moment: narrow (≤0.6m), additive, fades out <20m and on Low FX,
  counts against the <30% transparent-overdraw budget. A DOM diamond is
  free; a screen-height transparent column on Mali is not.
- Marker must not render under HUD: if the projected point falls inside
  any HUD box (top row, bars, button arc), fade to 35% rather than
  sliding it — sliding markers lie about direction.

## 5. Interact prompt + dialogue

### Interact pill (explore state only)

- **x 270–470, y 204–248** (200×44, meets 44px touch minimum), centred,
  above where dialogue will appear, clear of joystick (x≤124), Sk2
  (x≥586), potion (y≥282), and the marker safe rect's bottom edge.
- Content: `💬 Talk — Mags Rye` / `🔔 Ring — Dot's Bell` / `Open — …`.
  Verb + name, always. Appears only within ~3m + facing cone of an
  interactable, and **never during active combat** (a talk prompt
  mid-shamble is a death sentence with extra steps).
- It is a real button (unlike the tracker): tapping it is the only way
  into dialogue. No auto-dialogue on proximity, ever — Neil walks past
  NPCs on the promenade without being mugged by exposition.

### Dialogue box (dialogue state only)

- **x 138–486, y 222–352** (348×130, 8px bottom margin + safe-area
  insets). Gaps of 14px to joystick and potion: **no control is covered,
  so no control needs hiding** — but input state still changes (below).
  On wider screens (915×412) keep width ≤480 and centre it in the same
  bottom strip; don't stretch text lines past ~55 characters.
- Structure:
  ```
  ┌──────────────────────────────────────┐
  │ MAGS RYE                    [✕ 44px] │  nameplate 12px amber, place-name NPCs
  │ "Eleven years I kept that flame      │  body 14.5px Georgia, ≤3 lines,
  │  hidden, love. Mind the shamblers    │  line-height 1.35
  │  on Norman Road."                    │
  │                    [ Continue ▸ ]    │  or 2 choice chips, each ≥44px tall
  └──────────────────────────────────────┘
  ```
- **Choices:** max 2 chips in v19, side by side or stacked within the
  same 130px (body shrinks to 2 lines when choices show). A third choice
  means the writing gets edited, not the box getting taller.
- **State rules:** entering dialogue pauses enemy AI/aggro and the
  silence timer (rendering continues; the world stays alive behind the
  box — rain, sea, lamp glow). Joystick/buttons dim to 35% and ignore
  input except Continue/choices/✕. Tracker dims to 50%. Toast queue
  holds. Exiting restores everything in one frame, no fade chain.
- **Advance:** tap Continue or tap the box. Typewriter optional and
  cheap: 2–3 chars per 30ms tick, tap once completes the line, tap
  again advances. Instant text on Low FX / reduced-motion. No per-char
  DOM nodes, no layout thrash — one text node, `textContent` writes.
- **No portrait art in v19.** Nameplate + a simple initial medallion
  (CSS circle, letter) if wanted. Generated portraits cost texture
  memory and style-consistency pain; the place-names *are* the character
  hook ("Mags Rye", "Dot Dover"). Revisit only if Neil asks.
- Writing budget per line: **≤140 characters** (3 lines × ~48 chars at
  14.5px in 348px). Longer speeches = more taps, not smaller font.
  Minimum font anywhere in quest UI: 10px (tracker title), body ≥12px,
  dialogue 14.5px. v18's 9.5px subline is the floor we are raising.

### Z-order (single source of truth)

`canvas 0 < floaters/ebars 5 < marker 5 < tracker/loc/stats/bars 5 <
joystick/buttons 6 < toast 7 < interact 8 < dialogue 9 < menu 10 < rotate 20`

Floaters get one new rule: **clamp out of the top 56px and the FPS box**
so "SILENCE DODGED" can never again render over the frame-time readout.

---

## 6. St Leonards place-authenticity gaps to strengthen

What v18 already has (credit where due): Norman Road / Warrior Square /
Grand Parade layout and signs, bandstand arena, Bottle Alley arch props
along the promenade (z=57, x 20–70), shingle strip (z 58–62), sea plane
(z ≥62), five groynes (x −60…60), sea wall, east Pier gate + pier
silhouette, "FISH & CHIPS" signage, liberation colour-return system.
The promenade screenshot, though, reads as *generic wide pavement + road*
— the sea isn't in frame and nothing says "seafront" at a glance.
Prioritised, cheapest-first, all £0 and instancing-friendly:

1. **Make the sea read as sea from the promenade** (biggest gap).
   Foam/tide line where shingle meets water (one animated-offset strip,
   not a transparent plane), a darker wet-shingle band above it, groynes
   visibly running *into* the water with timber posts, and a horizon
   that survives fog (sea/sky gradient split, not one flat colour).
   Shingle, never sand — speckle texture, no smooth beach.
2. **Promenade furniture rhythm:** sea-wall railings (instanced posts +
   merged rails — one draw call), benches facing the sea, lamp columns
   on the prom edge, shelters, litter bins, cycle-lane markings.
   Repetition is authenticity here; it's the *terraces* that must stay
   sporadic, per Neil's taste.
3. **Bottle Alley as a place, not props:** continuous arch rhythm with a
   covered feel (darker underside, sign at each end), so walking east
   under it feels different from the open prom above/beside it. It's
   the most St-Leonards-specific structure in Zone 1 — lean on it.
4. **Pier silhouette that earns its keep:** deck on piles, pavilion mass,
   a string of small emissive lights, visible from the prom and through
   Grand Parade gaps, with the `HASTINGS PIER →` gate sign. It is the
   Act I goal marker in the world itself; check fog culling doesn't eat
   it (far plane/fog vs. its x≈112–132 placement).
5. **Seafront terrace wall:** tall cream/white Regency stucco on Grand
   Parade (Marine Court scale) vs. red-brick Norman Road — two distinct
   house kits is what makes "inland street → seafront" legible without
   a map. Lit windows at dusk, boarded/broken variants in grey areas.
6. **Warrior Square completeness:** lawn, paths, railings with gaps,
   statue plinth, bandstand — the arena should read as a garden square
   in a screenshot with the HUD hidden. (Bandstand exists; statue/
   railings/lawn dressing is the gap to verify.)
7. **Signage at every junction:** Norman Rd, Mercatoria, London Rd,
   Kings Rd, Warrior Square, Grand Parade, Eversfield Place, Marina.
   Canvas-texture plates, one atlas. Cheapest authenticity per byte in
   the whole game, and it makes tracker bearings ("east along Grand
   Parade") teachable. Generic shop signs only, no real brands.
8. **Beach access + small truths:** steps/ramps through the sea wall at
   Warrior Square and London Road (visual, gated), fishing-boat shapes
   far east toward Hastings, bus stop + postbox + phone box at the
   London Road junction, parked cars both sides on Norman Road.
   Avoid: sand, donkeys, generic fairground/pier amusements in
   St Leonards itself — wrong town, Neil will spot it.
9. **Liberation colour pop order:** when an area frees, colour returns
   to that area only (locked rule) — make the *sea/prom* the most
   saturated thing in a freed zone so the reward reads from inland
   streets as a glimpse of blue/amber at the end of the road.

## 7. Perf guardrails — markers, NPCs, dialogue

Budgets inherited from `PERF_CHECKLIST.md`: ≤60 draw calls, ≤150k tris,
≤8 bound textures ≤1024², transparent overdraw <30% of screen,
dynamic resolution, 30fps floor on reference phone/Mali. v19 quest UI must fit
*inside* those, not negotiate with them.

**DOM (the marker/tracker/dialogue are DOM, so they cost layout, not GL):**

- Exactly **4 new pooled elements**: tracker (reused `#objective`),
  marker ×3 max, interact pill, dialogue box. Created once at boot.
  No `createElement` in the frame loop or on quest update — same
  discipline as the existing 14-element `.ebar` pool.
- Animate **`transform: translate3d()` + `opacity` only.** Never
  `top/left/width` per frame (layout + paint on a Mali tile GPU).
  `will-change: transform` on the marker only, removed when hidden.
- Marker projection: 1–3 vector projections/frame is trivial; the cost
  is DOM writes. Write only if moved ≥1px, cap marker DOM updates at
  **30Hz**, distance text at **4Hz**, tracker text on state change only,
  FPS readout stays at its existing ~300ms cadence.
- **No `backdrop-filter` blur, no animated box-shadows, no large
  gradient repaints** on dialogue/tracker. Flat rgba + 1px border +
  text-shadow (v18 style) is the ceiling. Blur over a moving 3D scene
  is a fill-rate bonfire on this GPU.
- System Georgia only — no webfont download, no FOUT, £0. Icons are
  text glyphs (◆ ◇ ! ? ▸) or one ≤256² icon atlas if glyphs render
  inconsistently on Neil's phone; test on device, not headless.

**NPCs (quest givers are new scene cost — cap them hard):**

- Zone 1: **≤3 quest NPCs alive** (e.g. Mags, Dot-route contact, one
  side-quest giver). Reuse the hero/enemy body construction, materials
  and atlas; class/NPC variation by colour + 1–2 merged prop parts.
  **≤6k tris each, ≤2 draw calls each** (body + prop), blob shadow,
  **no per-NPC point light, no shadow-casting** beyond the existing
  single shadow setup.
- Idle animation: shared clip, phase-offset per NPC, updated at
  **15Hz when >15m away**, full rate only in interact range. No
  pathfinding/wandering in v19 — quest NPCs hold a spot and face the
  hero within 4m (cheap yaw lerp). Wandering crowds are a later zone's
  problem with a later budget.
- Nameplates: DOM only for the **nearest in-range NPC** (the interact
  pill already names them — a floating nameplate may be unnecessary
  entirely). Never a nameplate per NPC per frame.
- Proximity/quest checks: squared distances, **staggered at 5–10Hz**,
  quest logic on events (kill, arrive, talk) not per-frame polling of
  every objective. No allocations in the loop — pooled temp vectors,
  per checklist.

**Dialogue/quest state:**

- Dialogue pauses AI/timers but not rendering; don't spin a separate
  rAF or interval faster than the 30ms typewriter tick, and clear it
  on exit. Quest state save: extend the existing localStorage pattern
  (`cb18-liberation-v1` style), versioned key, written on state change
  only — never per frame.
- Liberation colour return: uniform/vertex-colour lerp per area.
  **Never clone a material per building** to tint it — that's how
  draw calls and program switches quietly double.

**Hard caps for the v19 diff (headless-verifiable where noted):**

| Metric | Cap |
|---|---|
| Added draw calls (NPCs + markers + props) | ≤ +6 total, scene still ≤60 |
| Added tris | ≤ +20k, scene still ≤150k |
| Added textures | ≤1 atlas ≤256² (icons/signs), scene still ≤8 bound |
| New DOM elements | ≤6 pooled, 0 created per frame |
| DOM writes/frame (quest UI) | ≤3 transforms + ≤1 text, most frames 0 |
| Transparent overdraw added | ~0 (DOM only); pillar if added counts to <30% |

## 8. Acceptance checks before calling v19 UI done

1. Screenshots at **740×360 and 915×412**, portrait gate intact, for:
   explore+tracker, combat+collapsed tracker+toast+silence,
   marker off-screen in 4 directions, interact pill, dialogue,
   dialogue with 2 choices, longest FPS string. Zero overlaps —
   verify with a `getBoundingClientRect` overlap script over all HUD
   ids, not eyeballs alone.
2. Headless: draw calls/tris before vs. after (valid headless), zero
   page errors, quest state survives reload.
3. Neil's phone: walk Norman Rd → Warrior Square → promenade → Pier
   gate following only tracker+marker; talk to an NPC mid-zone;
   note FPS/p95 from the (now shorter) readout. His verdict counts,
   headless fps doesn't.
4. Cut order if fps is short (checklist order, quest UI last):
   render scale → shadows → bloom/post → rain/fog → LOD/cull →
   textures. **Never cut** tracker/marker/dialogue legibility,
   joystick feel, or main-weapon responsiveness.

## 9. Open decisions for Neil

1. Tracker top-centre (this note) vs. left column under the bars —
   top-centre recommended; left column collides with buffs/joystick
   headroom and reads worse at a glance.
2. In-world Beacon pillar for turn-ins: yes/no (DOM marker alone is
   the perf-safe default).
3. Dialogue portraits later, or nameplate-only forever?
4. First v19 quest/NPC set: Mags Rye intro, Dot Dover route, or both?
