# Crusade Britain — v29 lane D: 3D district proof (Hastings) + Kent arena contract

For Neil (boss, final word). £0, canon locked, **nothing hosted**, base v28
untouched, no shared files edited by this lane. Neil's v28 verdict was
"Hastings OK, graphics unfinished" — this lane answers the unfinished half:
the Old Town panel now has real 3D geometry behind it.

**Plain answer:** `slice/v29-district-overlay.js` builds the first 3D
Hastings Old Town — tall black tarred net shops, the Stade with hauled
boats, George/High Street weatherboard/flint cottages, two 2.3 m twittens,
All Saints Street + church tower, East Hill cliff railway, West Hill grey
above, Hastings Pier distant west, sea south with groynes — as merged
`CB19.buildParts` buckets in true metres. The v28 panel (`CB28`) stays
quest/save owner; the 3D reads `CB28.state()` and recolours each sub-area
grey → contested → freed independently, and 3D objective events call the
same `CB28.hooks.*` the panel buttons call. Kent is carried as authored
silence-arena + identity data (no Kent geometry yet, by design — see §5).

## Files delivered (only these)

| File | What |
|---|---|
| `slice/v29-district-overlay.js` (~1,205 lines) | Self-contained overlay: district geometry, colliders, markers/labels, panel-to-3D sync, objective hooks, arena validator, budgets. No external refs, no new save key. |
| `V29_DISTRICT.md` | This file. |
| `slice/shot-v29-740-district.png` | 740×360 headless screenshot: Stade freed (lit net-shop windows), George contested, All Saints grey. |

## Integration instructions (integrator / FRONT lane)

1. Copy the v28 build to the v29 file per house rules (never overwrite;
   v29 naming is FRONT's call). Do not edit v28.
2. Inline `slice/v29-district-overlay.js` in a `<script>` tag immediately
   before `</body>`, **after** the v28 Hastings overlay (needs `CB19`
   scene/buildParts/project/heroMesh, `CB18` hero, `CB28` state/hooks),
   or load it as a local same-folder script. Idempotent
   (`if (root.CB29District) return`); appends only its own
   `#cb29-launch` (top:286px, below the Old Town panel button),
   `#cb29panel`, `#cb29labels`.
3. Access: `?district=1`, the ⚓ Old Town 3D button, or
   `CB29District.enter()` / `.exit()` / `.vista()`. Entering culls the
   Zone 1 exterior (v28-interiors pattern), teleports the hero to the
   Stade proof spawn (local 12,9), and dispatches the same canvas drag a
   player would make to face north across the Stade at low pitch
   (core camera yaw/pitch are drag-owned and not exposed; the player can
   drag away immediately). Exit restores hero position/yaw and exterior.
4. Panel-to-3D: `CB29District.syncFromPanel()` (auto-polled ~2/s while
   entered) rebuilds buckets only when a sub-area state changes —
   grey 0 / contested 0.45 / freed 1. Colour returns per freed area
   only; West Hill, East Hill, cliff railway and Pier stay grey always.
5. 3D-to-panel: call `CB29District.onObjective(id, arg)` as real
   objectives complete — `followShouting`, `reachNetShops`,
   `dotDoorwayCleared`, `stadeCleared`, `talkToDot('street'|'station')`,
   `dotSettles`, `allSaintsCleared`, `bellAccepted`,
   `bellQueuePassed('warmth'|'sneak'|'build')`, `bellTaken`,
   `bellReturned`, `bellRung`. Gating (Talk choice, Bell route, quest
   order) stays in `CB28`; this lane adds no quest logic or save data.
6. Run `CB29District.validate()` + `.selfTest()` in the build test:
   silence invariant, Stade arena clearance, twitten width, landmark
   markers, arena casters, budget, and `CB28.validateData()` are all
   enforced. A planted twitten silence caster fails the validator
   (covered in `selfTest()`).
7. Credits: "© OpenStreetMap contributors" (layout facts, ODbL) is shown
   in the proof panel; keep it in Settings/credits. No Google
   imagery/tracing, generic shop signs, no logos/plates.

## What's built

- **Place authenticity:** hero landmark = net shops row (10 tarred towers,
  7.8–10.4 m, plank seams, hoist beams, boarded → lit windows); supporting
  = Stade boats (6 hauled hulls, painted only when freed), East Hill cliff
  railway silhouette (incline, car, stations, grey-locked), church tower
  (18 m + spire, clock, lancets), twittens (steps, washing, bins), Pier
  distant west (dead lamps; Dot is never rescued there), West Hill +
  castle ruin grey above, groynes + sea south, hybrid signal-mast Beacon
  dressing (amber ring lights when the Stade frees), Dot's Bell muster
  point with the compliant queue facing the water (merged figures, no
  health bars, never a joke), Dot herself at her George Street doorway
  (core `makeFigure` rig, oar leaning beside her), generic modern layer
  (blank-nose EV hatchback, delivery scooter, fish stalls, crates/nets).
  DOM labels name landmarks/streets in the proof (street-name plates are
  blank geometry until a text-atlas pass).
- **True-metre scale:** 1 unit = 1 m, only inter-place distances compress.
  George St 5.0 m, High St 4.5 m, All Saints 5.5 m, twittens 2.3 m,
  Stade 45×30 m, doors 1.981×0.762 m, kerbs ≤0.15 m, car 4.4×1.8 m,
  boat 7.5×2.6 m, hero 1.76 m. Registry in `CB29District.dims`.
- **Collision:** 50 authored AABBs (net shops, cottages, boats, stalls,
  church, mast, lamps, car) resolved per-frame after core movement,
  hero radius 0.32 m, walk bounds local x[-27,40] z[-27,29].
- **Silence arenas (measured, validator-enforced):** Hastings Zone 2 has
  **zero** silence casters (head-dev ruling; first arena is the Binder,
  West Hill Q2, clear radius 8 m). The Stade Screecher arena ring (r=6 m
  drawn, telegraph-style) measures **11.1 m clear radius** to the nearest
  collider — cover sits outside the ring. Twittens are shamblers-only.
  Kent casters only in measured open arenas: Dungeness apron 12 m radius
  (24 m clear width), Dover harbour apron 13 m (26 m), Canterbury market
  square 8 m (16 m); none in lanes or indoors. Invariant everywhere:
  0 HP, no slow, main + skill 1 + move + potion always work, only
  skills 2–3 lock 2.0 s after a 0.9 s telegraph, potion cleanses, no
  stacking, 3 s grace. This file never writes silence timers/HP/locks.
- **Budgets (measured, not claimed):** district = 7 merged buckets +
  Dot rig = **11 draw calls**, ~1,180–1,259 parts, **~21–22k tris**
  (primitive costs measured on v28: box 12, cone 20, cyl 40, sph 140;
  spheres rationed). Caps: ≤14 calls / ≤60k tris district, inside the
  RULES.md medium tier (≤60 / ≤150k). Live frame while entered
  (headless, Auto ×0.85): **34 calls / 32.6k tris at 740×360**,
  35 / 33.6k at 915×412, 11 / 25.6k portrait — exterior culled, so the
  district largely *is* the frame cost. Potato tier still needs its
  merged-mesh decimation pass before this ships on the A07 budget.

## Kent (contract, not geometry)

`CB29District.arenas` + `.kentIdentity` carry the approved COUNTY_KENT.md
brief into code: flint/brick quoins, white weatherboard, clay tile, oast
cones; Dungeness lighthouses/power station, Dover Castle/chalk cliffs,
Westgate/cathedral tower; chalk/brick/hop palette. **Must not reuse**
Sussex black net shops, the Pier, or the groynes-and-stucco set — Kent
gets its own identity kit when its 3D build comes (full county after
Act I, per Neil's sign-off; distant view only before). The arena
clearances above are the contract that build must honour.

## Tests (headless, 2026-12-30 — smoke only, not phone verdict)

Method: overlay injected into the untouched v28 Framework build in
headless Chromium (Playwright), exactly as the integrator graft would.
Base hashes before/after unchanged (v28 Framework
`1a4dff20…`, v28 Hastings overlay `1980f88b…`).

- **17 PASS / 0 FAIL / 0 page errors** across 740×360, 915×412 and
  360×740 portrait: boot with CB28+CB29District coexisting, `selfTest()`
  10/10 (silence, validate grey/freed, arena ≥6 m, twitten 2.3 m,
  budget, per-area independence, collision, planted twitten caster
  fails), `validate()` ok, enter/exit with hero restored exactly.
- Panel-to-3D proven end-to-end at 740: four `onObjective` calls advance
  Q1 to step 4; Stade FREED (lib 1) while George is CONTESTED (0.45)
  and All Saints GREY (0); hills grey; `CB28.completeAll()` + sync →
  all three freed, freedCount 3. Screenshot captured at the
  Stade-freed/George-contested moment.
- Node: `node --check` clean; pure `buildDistrict/selfTest/validate`
  run without a browser (10/10).
- Harness note: first loads timed out under parallel-lane CPU load
  (same artefact the v28 test recorded); `waitUntil:'commit'` +
  `waitForFunction(CB28)` passed cleanly. No page errors recorded.

## Honest limits / integrator debt

- **Proof pocket, not the full district:** geometry covers the Stade /
  George / High / All Saints core (~84×64 m local) at world offset
  (0,+8) inside core bounds; the authored 160×110 m district, enemy AI
  spawns P1–P7, Dot waypoint routing, minimap generation and the west
  seafront entry gate are not built. Proof spawn is on the Stade;
  integrator should move entry to the Zone 1 seafront gate.
- **Core bounds/colliders are not exposed:** a few invisible Zone 1
  colliders can still block spots inside the proof, core enemies still
  simulate at pocket coordinates (one is visible at the screenshot's
  right edge), and the core quest banner/minimap still say St Leonards.
  Delete the pocket/cull and gate core spawns/HUD when core exposes
  district bounds — nothing else in this file needs to change.
- **Camera:** core pitch/FOV crop tall towers at distance (only the
  lower ~4 m of the net shops shows from across the Stade), so the
  proof spawn sits close to the shop front. A district camera pass
  (higher pitch range or FOV control) is FRONT/core work.
- Graphics are merged-primitive stylised-real, not AAA/hyperreal:
  no textures/atlas yet (flat colour + emissive glow buckets), queue
  figures are merged stylised forms, street-name plates are blank
  geometry with DOM labels. CC0 atlas + text plates are the next pass.
- Headless ≠ Neil's A07. Nothing here is hosted; hosting needs Neil.
  Phone verdict needed on: net-shop silhouette read, twitten width
  feel, Stade arena readability, panel/label clutter at 740×360.
