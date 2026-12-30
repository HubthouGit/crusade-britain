# STATE.md — where Crusade Britain actually is

Last updated: **2026-12-30** (after v26 Framework proof). Update this file and
`state.json` whenever the current build, live build, known fails or next step
changes. If this file is stale, the handoff has failed — fix it first.

## One line

Handcrafted British districts (open free-roam) + instanced Stronghold runs
with a boss at the end + Beacon Phone/BeaconOS, liberating grey counties
toward a hardest-possible London. Vertical slice in Zone 1 (St Leonards);
architecture proof built; most of Britain still to build.

## Builds

| What | Where | Status |
|---|---|---|
| **Live hosted build** | https://hubthougit.github.io/crusade-britain/ (repo HubthouGit/crusade-britain) | **v20 Sandbox-lite**. Nothing newer is hosted. Hosting each build needs Neil's separate approval. |
| **Latest local build** | `slice/Crusade_Britain_v26_Framework.html` (~1.5 MB, single file) | Built + headless-tested 2026-12-30, **not hosted, Neil phone verdict pending**. |
| Adopted base lineage | Neil's uploaded NoobsTech v15 → v16 → … → v26 | See BUILD_LINEAGE.md. Older Slice/3D/Dungeon lines are retired; storyline carried over. |

## What v26 proves (built, headless-verified)

- Open district + **Bandstand Vaults Stronghold**: Rota finder tile in Beacon
  Phone, door entry, trash → Signal Relay puzzle → Form 27B Sorting puzzle →
  Queue Warden mini-boss → boss (name "Vault Registrar" provisional) →
  Bandstand Lantern artefact evidence card → fade back, street changes.
- **Resistance trust** per area (Hostile→Wary→Neutral→Helper→Lampkeeper)
  beside liberation; chalk lit-window marks; armband pocketed in grey areas,
  worn when freed.
- **Corner-shop interior** (Norman Road): trust-gated door, ~0.4 s fade pocket
  room, talk choices, trade lite, persisted.
- **Systems**: CC0 texture Phase A behind `?tex=cc0` (procedural proof swap +
  provenance gate — **no real CC0 scans downloaded yet**); human physics
  phase 1 (shadow/non-invasive controller); cross-device tiers
  Potato→Ultra with detection + `?tier=` override + dynamic resolution.
- Silence fairness held throughout (RULES.md).

## Known fails / honest limits (do not paper over)

- **Potato tier over budget**: 55 draw calls / ~124k tris vs 40 / 60k target.
  Merged-mesh LOD decimation still needed. (Medium/A07 tier is the design
  centre: ≤60 calls / ≤150k tris.)
- Shop/Stronghold are DOM pocket-room/instance overlays, not 3D interiors.
- Physics is phase 1 shadow mode; full controller per HUMAN_PHYSICS.md.
- Co-op is scaling maths only — no networking built.
- Graphics: high-end-mobile cinematic stylised-real. **Not AAA/hyperreal.**
  Reference-look estimate ~35% at v21, rising; literal painted-portrait
  quality is not achievable real-time on a phone browser at £0.
- Existing generated art in `art/` (embedded in v16): **licence unverified,
  prototype-only** until proven otherwise. See LICENCES.md.
- Headless Chromium/SwiftShader FPS is not phone FPS. Neil's A07 verdict is
  the gate for v21–v26 feel/performance (v20 phone verdict: 90–100 FPS, good).

## Direction locked by Neil (2026-12-30 unless noted)

- £0 maximum quality; Three.js; landscape-only; true-metre scale
  (1 unit = 1 m, only distances between places compress).
- Grey/decaying world; colour returns **per freed area only**.
- Place authenticity: every place recognisably itself (Edinburgh ≠ red-brick
  terrace with a sign change); seaside places have a real beach; local
  landmarks + local voice. Reusable kits underneath, identity on top.
- Modern world: modern vehicles (generic, no badges), rounded characters,
  average UK heights, wider streets with pavements + roads.
- Classes: Breakwater (tank), Boffin (gadget DPS), Scrapper (melee),
  Street Medic (healer). Optional 5th (The Postie) undecided.
- Hybrid Signal Beacon: ancient Flame, modern housing. Beacon Phone with
  BeaconOS, camera/photo quests, landscape map (designed; build in TODO).
- Resistance = the **Beacon Rota** / Lampkeepers; trust earned street by
  street; chalk lit-window symbol. (Identity doc is proposal-grade; Neil
  approved the direction, names still his to confirm.)
- County zones (WoW-style): player-chosen liberation order after a locked
  St Leonards start; difficulty rises per county freed + London proximity;
  London hardest, endgame boss Prime Mandator. (Design docs done; Neil said
  "go with it" for districts+Strongholds; county details await his picks.)
- Company name for now: **Noob Tech Limited**.

## Next step (head-developer order; Neil can re-sequence any time)

1. Neil phone verdict on v26 (+ hosting decision — do not host unasked).
2. Potato merged-mesh LOD; real CC0 texture fetch/process (Phase A proof).
3. CPU vertex-skinned rounded hero (V25_SKINNED_HERO.md).
4. Hastings Old Town district build (V25_HASTINGS_OLD_TOWN.md), staged.
5. BeaconOS shell + camera/photo quests; landscape map proof.
Then Act I depth → counties → co-op. Full list: TODO.md.

## Progress estimate + cross-AI allocation

- Finished polished game **~22–28%**; reference graphics look **~42–48%**
  (2026-12-30 estimates, basis in WORK_ALLOCATION.md; ~50–90 sessions left).
- Other AIs may be allocated chunks by lane — FRONT (Nox/team, owns version
  numbers), MIDDLE (county/Stronghold packs), END (London/finale backwards)
  — under the claim protocol in `WORK_ALLOCATION.md`. Nox integrates;
  Neil approves hosting/canon/spending always.
- **Neil's shares rebalanced equal (2026-12-30): Nox+team 25% (FRONT core
  ~15 + integration/head-dev ~10), Claude 25% MIDDLE (Kent first), ChatGPT
  25% END (London finale first), Gemini 25% MIDDLE/cross (Stronghold
  first).** Grok removed for the moment (no share/lane); others unallocated;
  remind Neil about adding any / re-adding Grok. One claimed chunk at a
  time still applies.
- **Time estimate equal split (TIME_ESTIMATE.md):** almost finished 44–78
  total sessions, 11–20 each AI; parallel calendar factor 35–45% after
  integration/relay/gates = 15–35 calendar sessions. Steady 1/day 5d/wk:
  **~3–7 weeks almost finished**, marathon ~1–3, casual ~5–12. Serial relay
  erases saving; ~2x uncertain.

## Delegation status

2026-12-30 Neil temporarily delegated team yes/no decisions to Nox as head
developer ("until I say stop"), preserving: £0, canon locked, nothing hosted
or published without Neil. **Verify with Neil before relying on this** if you
are reading this later than 2026-12-30.
