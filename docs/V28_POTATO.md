# V28 Potato LOD — lane A deliverable

**Files:** `slice/v28-potato-overlay.js` (only code) + this doc.
No build HTML or other lane edited. £0, no external refs, nothing hosted,
canon untouched, Neil boss. Live build stays v20; latest local stays
v27 Kent until the integrator grafts this into a new v28 file.

## Problem (STATE.md known fail)

Potato tier measured **55 draw calls / ~124k tris** vs budget
**≤40 / ≤60k** (CROSS_DEVICE_SCALING.md §2). Root causes found by probing
the v27 scene headless:

- 15 map-spanning merged meshes hold ~111,754 of ~121k visible tris.
  Their bounding spheres cover the whole zone, so frustum culling never
  fires and every triangle is submitted every frame.
- `CB18.state()` tris include the shadow pass: 5 big casters add
  ~63,786 shadow tris. Potato spec is baked/blob shadows, yet the big
  merged meshes cast.
- The v26 facade's potato hack only hides small meshes >30m; it cannot
  touch the merged meshes (origin-centred, exempt from its own check).

## What the overlay does (Potato only)

Tier detection is **read-only**: the overlay polls
`CB26.tier.state().active` (fallback `CB26Systems`, `?tier=`,
`localStorage["cb26-tier"]`) every 250ms, activates solely on `potato`,
and restores geometry/visibility/shadow flags exactly on tier change.
`?potato=1` is an explicit test/debug force, off by default.

1. **Merged-mesh chunk LOD.** Big static meshes (>600 tris, extent >25m)
   plus static small scene props are re-partitioned into spatial chunks
   (48m cells; 24m for the dominant material class) merged across
   sources by material class. Vertex colours carry albedo; material
   colour is baked in. Minor opaque classes (<8% of big tris) merge
   into the dominant no-map class (map dropped, colour kept) — 7
   classes → 4, because each class costs a draw call per visible chunk.
   Each chunk has 3 geometries, chosen by nearest-point distance to
   the hero with 2m hysteresis:
   - L0 `<22m`: light decimation (0.16m vertex cluster, drop <0.003m²)
   - L1 `<42m`: decimation (0.45m cluster, drop <0.03m²)
   - L2 `<64m`: silhouette decimation (0.9m cluster, drop <0.2m²)
   - beyond: hidden (fog far is 122m; transparent glow chunks are
     near/mid only). Tight chunk bounds restore frustum culling.
   Chunk `castShadow` is off (blob-shadow tier), removing the
   shadow-pass calls/tris. Decimation cluster keys keep normal octant
   + colour bucket + atlas UV cell separate so facets/seams don't smear.
2. **Far-figure LOD.** Figure-like meshes (>220 tris, <3.5m) swap to a
   decimated geometry beyond 17m, hide beyond 32m (hysteresis both).
3. **Far small-mesh cull** beyond 30m.
4. **Potato FX cuts:** rain streak mesh (heavy transparent merged mesh)
   and all `Points` off; hero/figures stop casting shadows.
5. **Budget governor.** If `CB18.state()` reports >39 calls or >58k
   tris for 2 consecutive ticks, bands tighten through 3 escalation
   steps (far radius 64→56→48→38m, cull radii shrink); they relax
   after 4 ticks comfortably inside budget. Fidelity only, ever.
6. **Self-healing rebuild.** Source fingerprint (material/visibility/
   attribute versions) + newcomer/moved-source detection rebuilds
   chunks if liberation swaps colours, a district grafts in, or a
   merged "static" prop turns out to move (moved sources are excluded
   permanently; rebuilds capped at 4 per 30s so nothing can loop).

**Silence fairness is untouched** (RULES.md invariant): 0 HP, no slow,
main weapon/skill 1/move/potion/dodge always work, only skills 2–3
lock 2.0s, 0.9s telegraph ring, potion cleanses, no stack/refresh, 3s
grace. The overlay touches no gameplay/stats/input; hero and
telegraph/ring meshes are protected from culling/decimation
(`CB28Potato.assertSilence()`).

**v26 facade shim:** the facade's 100ms potato interval sets
`visible = cb26Vis && !far` on every mesh, which would unhide sources
and chunks. The overlay pins `userData.cb26Vis` to its own visibility
decision (restoring priors on deactivate), so the facade enforces the
overlay instead of fighting it.

## Measured ledger (headless Chromium/SwiftShader, 740×360, v27 + overlay injected)

`CB18.state()` calls/tris (includes shadow pass), hero teleported per row:

| Spot | Before (potato, no overlay) | With overlay | Budget |
|---|---|---|---|
| Spawn | 52 calls / 121,062 tris | **37 / 25,678** | ≤40 / ≤60k |
| Norman Rd | — | **39 / 29,910** | ✓ |
| Centre | — | **34 / 36,242** | ✓ |
| East | — | **39 / 33,955** | ✓ |
| South | — | **31 / 27,040** | ✓ |

Chunk build: ~0.4s headless (15+ sources → 69 chunks). Tier switch to
Medium restores the full ledger (45 calls / 117,082 tris at that spot);
switching back to Potato re-activates inside budget. Fresh Medium load:
overlay stays inactive. Silence regression on Potato: HP unchanged
under `CB18.silence(2)`, attack callable, `assertSilence()` true.
Test harness result: **18 PASS / 0 FAIL / 0 page errors** (inject
overlay into `Crusade_Britain_v27_Kent.html?tier=potato`, start, sample
5 spots, silence, tier round-trip, fresh-Medium inactivity).
`node --check` clean; `CB28Potato.selfTest()` 5/5 in Node (pure
decimation, no DOM/THREE needed).

**Not verified:** Neil's reference phone (the real gate — headless ≠ phone, and
Potato is below reference phone class anyway), real walking pop-in feel at band
boundaries, liberation colour-return while Potato is active (rebuild
path is coded + capped but not exercised end-to-end), Stronghold/
interior overlays open while Potato (DOM overlays, scene unchanged —
expected inert), co-op (not built).

## Integration instructions (exact, for the v28 integrator)

1. Copy `slice/Crusade_Britain_v27_Kent.html` to the new v28 file
   (never overwrite; AGENTS.md). Do not edit v27.
2. Inline `slice/v28-potato-overlay.js` verbatim in a new `<script>`
   tag **after** the v27 Kent script, immediately before `</body>`
   (same graft pattern as v26/v27 overlays). No other wiring: it
   self-boots, polls tier, and exposes `window.CB28Potato`.
3. **Delete the v26 facade potato interval** in the v28 copy (the
   `setInterval` in `v26-facade.js` that sets `o.visible =
   o.userData.cb26Vis && !far` when tier is potato). The overlay
   replaces it; its `cb26Vis` shim becomes a harmless no-op. Keep the
   rest of the facade (Rota tile etc.).
4. Gate before announcing: `node slice/test-v26.mjs` tier subset
   (`?tier=potato` ledger ≤40/≤60k + potato silence canary — TODO.md
   gate), plus v27 test, 740×360 + 915×412 + portrait screenshots,
   then. Do not host without Neil.
5. Optional hooks for future county packs:
   `CB28Potato.decimateArrays(input, {cell, minArea, matrix,
   colorScale})` is pure and reusable at pack-build time;
   `CB28Potato.state()` / `.ledger()` report chunks, LOD tri totals,
   escalation and the live ledger for QA ledgers.

## Honest limits

- Far detail pops at band boundaries (mitigated: hysteresis + fog;
  Potato render scale 0.6–0.75 hides most of it). Near L0 is lightly
  decimated, not bit-identical.
- Minor dressing textures (<8% classes) flatten to vertex colour on
  Potato only.
- Rain streaks/Points/glow-far are off on Potato; if Neil wants rain
  kept, flip the FX cuts in `build()` — budget headroom is ~1–9 calls
  and ~24–34k tris at sampled spots, so rain Points alone likely fit.
- First Potato activation costs a one-off ~0.4s headless build
  (phone: unmeasured, expect longer; it happens at tier select/boot,
  not mid-combat, unless the player switches tier mid-game).
