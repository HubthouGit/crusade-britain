# ARCHITECTURE.md — how the game is put together (as-built + locked design)

Last updated: 2026-12-30. As-built = v26. Design intent: WORLD_ARCHITECTURE.md,
COUNTY_ZONES.md, DUNGEON_INSTANCES.md, OPEN_WORLD_ROUTE.md. Where this file
and a design doc differ, this file describes reality; the design doc is the
target. Mark new work built/designed/proposed accordingly.

## Shape of the game (locked direction)

Three layers feeding each other — "GTA in spirit, WoW in structure, neither
in scale":

1. **Open districts**: handcrafted, recognisable, free-roam Britain.
   Liberation, resistance trust, interiors, sandbox-lite, (designed: driving,
   Mandate Attention wanted system, ambient traffic).
2. **Strongholds**: instanced runs through a real door — trash → puzzle →
   mini-boss → boss → artefact evidence → fade back to a changed street.
3. **Beacon Phone / BeaconOS**: quests, bag, map (landscape), Rota
   (helpers/trust/Stronghold finder), camera/photos, settings, save.
   Grey area = no signal; freed = Beacon 4G. The phone liberates too.

World hierarchy: **Britain → Act/Region → County zone → District (only one
alive in memory) → Interiors/Strongholds.** County swaps hide behind journey
beats; district swaps behind fog/promenade pinches. 12–16 curated counties;
London fog-cordoned until the rota is strong enough.

Not full sandbox: freeform build-anywhere/terraforming would be a second
engine and would destroy recognisable streets. Sandbox-lite (destructibles,
barricades, Broken House repairs, helper stations) is the base; capped
grid plots may layer on later if Neil rules them in.

## As-built (v26, single HTML file)

- **Engine**: Three.js r188 inlined (MIT), WebGL2. Zero external loads.
  WebGPU = measured spike behind a flag later, adopt only if it wins.
- **Build method**: base version file + topic overlays grafted in
  (`slice/vNN-*-overlay.js`), one owner per overlay, integration facade
  exposing hooks (`window.CB26` in v26; earlier CB25/CB24AI). New version =
  new file; overlays are the unit of parallel AI work — don't edit another
  overlay's territory without saying so in SESSION_LOG.
- **Zone 1**: compressed St Leonards loop (Norman Road, Mercatoria, Warrior
  Square, London Road, Grand Parade, promenade/Bottle Alley/sea), junction
  order true, sea south. Data-driven zone tables; systems written once.
- **State**: per-area liberation 0..1 (grey→contested→freed) feeding grade/
  lamps/windows/phone signal; per-area trust 0–100 beside it; versioned,
  validated saves in localStorage (IndexedDB + export/import designed).
- **Combat/classes**: table-driven; 4 classes (CLASS_DESIGN.md); behaviour
  tree + utility AI, AI Director with attack tokens, street-graph A*,
  seeded dressing, dynamic quality governor (v24 AI stack).
- **Animation**: baked library, 17 clips, 22-bone rig (Mesh2Motion CC0 +
  100STYLE CC BY); procedural clips remain timing authority for silence/
  defib/kneel/bell. CPU-skinned rounded hero designed, not yet built.
- **Audio**: procedural Web Audio only (`CBAudio`); grey = filed, freed =
  lived-in; silence cue fixed-pitch, music ducks. No samples shipped.
- **Textures**: procedural PBR atlas (1024×512, 8 cells) with CC0 cell-swap
  contract behind `?tex=cc0`; real CC0 scans not yet fetched.
- **Interiors/Stronghold (v26)**: DOM pocket-room/instance overlays with
  door fades; exterior budget replaced, not added. 3D swap is TODO.
- **Tiers**: Potato→Low→Medium (A07)→High→Ultra; capability probe +
  benchmark detection, player override wins, settings device-local.

## Budgets (Medium/A07 unless stated)

≤60 draw calls · ≤150k tris · pixel ratio min(DPR,1.25) + dynamic resolution
· AI ≤1.5 ms · physics ≤2.0 ms avg · one atlas family · ≤8 textures.
Potato target ≤40 calls / ≤60k tris (**currently failing**, STATE.md).

## Extension rules for the next AI

- New district/county = data pack + identity brief (PLACE_AUTHENTICITY.md),
  not new systems code. New Stronghold = instance table + boss + artefact.
- New asset = licence gate → quarantine → normalise (GLB, Y-up, metres,
  ground-centre origin, shared atlas, 22-bone rig) → budget gate → A/B
  screenshot → Neil phone verdict. See ASSET_INTEGRATION.md.
- New mechanic must state its silence/fairness interaction and its
  grey/freed behaviour, or it isn't designed yet.
