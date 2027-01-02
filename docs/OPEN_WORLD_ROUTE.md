# Crusade Britain — Open World Route Debate

For Neil (boss, final word). £0, phone browser, Three.js, reference phone
reference (90–100fps v20 ), budgets ≤60 draw calls /
≤150k visible tris Medium. Canon locked, no game files edited.
Team debate: pro-open-world, pro-handcrafted, technical feasibility.

## Head-developer verdict

**GTA in spirit, not GTA in scale. Hybrid connected districts.**

Build a compact, handcrafted, modern British town/district network where
free roam, driving, Mandate Attention (wanted), resistance trust,
sandbox-lite building and grey→colour liberation continually collide.
Districts connect by promenade/road/rail/gates that feel continuous;
engine keeps one district fully alive. Towns beyond (Edinburgh, Wales,
London) are separate authored districts reached by travel, each
recognisably itself. Reject seamless GTA-scale Britain: it would make
the game bigger, emptier, slower, buggier and less British, and starve
storyline/helpers/place authenticity.

## Why Neil's instinct is right

Crusade already has GTA ingredients as scenery: recognisable modern
St Leonards/Hastings, modern vehicles incl. Battenburg police, occupying
Mandate authority, resistance network, territory liberation, Beacon
Phone/contacts/missions, Prime Mandator destination. Open systems turn
scenery into interacting play: free roam between missions, borrow/drive
vehicles, Mandate Attention pursuits/roadblocks, ambient traffic/peds,
emergent incidents, side activities, safehouse/repair bases. Players
learn a town by driving/hiding/escaping/returning — strengthens place
authenticity and resistance progression (hostile→wary→helper→Lampkeeper).

## Why full GTA scale is wrong here

- Phone budget supports rich zone, not rich country: 60 calls/150k tris,
  browser memory/GC/thermal/tab-kill, £0 no streaming/server rescue.
- Place authenticity lose-lose: compress Britain = theme-park miniatures;
  scale up = filler roads/fields; reuse kits = copy-paste streets Neil
  rejected. Edinburgh must look like Edinburgh.
- Storyline is a route: St Leonards → helpers → liberation order →
  Prime Mandator London. Seamless anywhere breaks pacing/reveals.
- Liberation is per-area: zonal before/after clean; seamless boundaries
  create half-liberated streets, spawn/save inconsistency.
- Co-op: zones bounded/shared objective; seamless = simulate kilometres,
  sync everything, £0 WebRTC fragile.
- Density beats volume: without Rockstar traffic/interiors/radio/police
  density, open world feels empty. Failure mode is grey filler walks.
- Streaming/QA explosion: pop-in, collision, pathfinding, save state,
  every place × liberation × class × co-op × building edits.

## Technical feasibility

- Chunks 48–64m for driving, 3×3 detailed ring Medium, outer silhouettes,
  async incremental load 1–2ms/frame, shared atlas/kits, dispose chunk
  geometry, fog=cull boundary.
- Vehicles: arcade kinematic bicycle model, oriented-box collision,
  enter/exit, damage decals/smoke; no full rigid-body needed. Traffic
  lane/road graph, 8–14 live cars Medium, pooled.
- Wanted: Mandate Attention director + state machines, witness delay,
  police spawn off-screen road graph, cap 4–8 pursuit cars, roadblocks
  at chokepoints, decay in freed areas/break LOS. Ties to liberation.
- Sandbox: grid-snapped plots/freed areas, cap 200–500 pieces instanced,
  destructibles/repair flags. Build-anywhere/terraform/destructible
  buildings rejected phone scope.
- Co-op: 2–4P host-authoritative WebRTC join-by-code later; TURN relay
  £0 unreliable, host leaves = session ends. Architect IDs/host state now.
- Save deltas IndexedDB ~100–300KB typical, export/import; settings
  device-local. Memory: atlases disciplined, ~30 live entities, dynamic
  resolution, thermal soak is real benchmark.
- Cross-device tiers Potato→Ultra fidelity only; fairness/content never
  scale with hardware.

## Scope estimates (sessions, build+test cycles)

| Route | Estimate | Verdict |
|---|---:|---|
| Driving+wanted proof in Zone 1 | 6–8 to showable | Do first, kill criteria below |
| Hybrid connected districts single-player | 16–23 | **Recommended** |
| + WebRTC co-op prototype→robust | +4–7 | After single-player clean |
| Seamless compressed St Leonards/Hastings town | 32–52 | Later district-by-district decision |
| GTA-scale multi-km² dense | 120–250+ rough imitation | Reject; studio/native scope |

Content authoring (recognisable streets/landmarks) is long pole, not code.

## Recommended sequence

1. Driving slice Zone 1: one enterable vehicle, touch controls, collision,
   camera, reference phone thermal/FPS gate.
2. Mandate Attention: one police estate pursuit, escape/decay, roadblock.
3. Chunk streaming ring + linked district gate feeling continuous
   (Hastings Old Town), minimap/phone warnings.
4. Pooled traffic/peds, junction behaviour, emergent patrol/helper events.
5. Sandbox-lite persistence + IndexedDB save.
6. Tier/perf pass, 15-min reference phone soak.
7. Co-op prototype join-by-code, honest £0 limits.
8. Expand district by district; each new grey area matters because
   liberation returns colour there only.

Kill criteria: driving/wanted prototype must hold playable FPS 10-min
thermal, thumb-controllable, stream without pop-in/memory growth, and
not dilute place authenticity/canon. If it fails, stay handcrafted zones
with travel layer — no sunk-cost march.

## Decisions for Neil

- Approve hybrid GTA-spirit route (recommended) vs seamless town ambition
  vs stay zoned campaign?
- Driving: borrow/commandeer any parked car, or resistance-lent vehicles
  only (tone/trust implications)?
- Mandate Attention name/levels and police escalation ceiling?
- First linked district: Hastings Old Town (prep done) recommended.
