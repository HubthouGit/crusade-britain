# Crusade Britain — v28 lane D: Hastings Old Town (staged)

For Neil (boss, final word). £0, canon locked, **nothing hosted**, no build
HTML or other lane edited by this lane. Latest build read: v27 Kent
(`slice/Crusade_Britain_v27_Kent.html`, unhosted, phone verdict pending).
Sources: `V25_HASTINGS_OLD_TOWN.md`, `PLACE_AUTHENTICITY.md`,
`LOCAL_VOICE_LANDMARKS.md`, `CANON.md`, `STATE.md`.

**Plain answer:** Zone 2 is staged as a playable district panel + authored
data + quest hooks in the exact v27 Kent DOM-overlay pattern (`CB27` →
`CB28`). It is **not a 3D district yet** — the 3D build consumes the same
data/hooks, so nothing staged here is throwaway. Q1 *An Oar in the Old
Town* rescues Dot Dover at her George Street doorway (never the Pier);
Dot's Bell is re-homed to the Stade/harbour edge; three sub-areas liberate
grey → contested → freed independently; West Hill and East Hill stay grey.
**Zero silence casters anywhere in Zone 2** (head-dev ruling; first
designed silence arena is the Binder on West Hill, Q2).

## Files delivered (only these)

| File | What |
|---|---|
| `slice/v28-hastings-overlay.js` (~679 lines) | Self-contained overlay: data, Q1 + Dot's Bell hooks, panel, validated save, validator. No external refs. |
| `slice/packs/hastings/county.json` | District pack mirroring `CB28.data/q1/bell` (generated from the overlay, so they cannot drift at delivery). |
| `V28_HASTINGS.md` | This file. |

## Integration instructions (integrator / FRONT lane)

1. Copy the v27 build to the v28 file per house rules (never overwrite;
   v28 naming is FRONT's call). Do not edit v27.
2. Inline `slice/v28-hastings-overlay.js` in a `<script>` tag immediately
   before `</body>`, **after** the v27 Kent overlay (same graft point Kent
   used), or load it as a local same-folder script. It is idempotent
   (`if (window.CB28) return`) and touches no other lane's DOM except
   appending its own `#cb28`, `#cb28-launch` (top:232px, below Kent's
   178px button) and one Beacon Phone tile in `#bpGrid`
   (`data-cb28-tile`, re-injected via MutationObserver like Kent).
3. Access for testing: `?hastings=1`, the ⚓ Old Town launch button, the
   phone tile, or `CB28.open()` / `CB28.open('bell')` /
   `CB28.open('z2_stade')`.
4. 3D district build (next stage, spec §8 sequence): read streets
   H1–H8 (widths are combat design: twittens 1.8–2.8 m shamblers-only,
   Stade ~45×30 m elite arena with ≥6 m clear radius), sub-areas,
   spawns P1–P7, landmarks and gates from `CB28.data` /
   `packs/hastings/county.json`; call the hooks as real objectives
   complete instead of panel buttons:
   - `CB28.hooks.advanceQ1()` per Q1 objective; at the Talk step pass
     `advanceQ1('street' | 'station')` (choice recorded, settles either way).
   - `CB28.hooks.clearAllSaints()` when pack P4 is cleared.
   - `CB28.hooks.advanceBell()` per Bell objective; at the queue step
     pass `advanceBell('warmth' | 'sneak' | 'build')`.
   - `CB28.state()` for minimap/phone tint, toast and save bridging;
     `CB28.freeSubArea(id)` / `CB28.completeAll()` are test hooks that
     bypass gating (Kent `completeDistrict` pattern) — not player paths.
5. Run `CB28.validateData()` in the build test: it fails on any silence
   caster in Zone 2, heckler in <4 m width, non-shambler in a twitten,
   elite clearance <6 m, unknown sub-area, missing hero landmarks, hills
   not grey-locked, or officials with a region. Fairness is data.
6. Save: `localStorage "cb28-hastings-v1"`, strictly validated
   (`CB28.validSave`); corrupt/old data is ignored-and-continued with a
   fresh save and never touches Zone 1 / Kent keys. When the unified
   versioned save lands, migrate under
   `zones{"hastings-old-town":{subAreas,flags,…}}` (spec §6).
7. Credits: add "© OpenStreetMap contributors" (layout facts, ODbL) to
   Settings/credits. No Google imagery/tracing, generic shop signs.

## What's staged

- **Place authenticity:** identity brief + screenshot test (Old Town, not
  St Leonards), hero landmark = net shops row in silhouette; supporting =
  Stade boats, East Hill cliff railway, church tower, twittens, Pier
  distant west, West Hill grey; tarred timber/weatherboard/flint/wet
  shingle, sea south, beach before road, true-metre scale, hybrid
  harbour signal-mast Beacon dressing, Sussex voice (`love/mate`, *the
  Stade*, *net shop*, *twitten* glossed once, *shingle* not sand),
  officials placeless, serious beats dialect-off. Perf budget carried in
  data (≤60 calls / ≤150k tris, ~42/~105k typical, one ≤1024² atlas).
- **3 liberation sub-areas:** `z2_george_high`, `z2_stade`,
  `z2_all_saints` — grey/contested/freed with local dressing text, trust,
  on-freed effects (Dot settles; fishing/cooking + dormant boat flag;
  twitten shortcut). Freed areas stop respawning (data note for 3D).
  Colour returns per area only — verified: Stade frees while George St
  is still contested. West/East Hill remain grey throughout.
- **Q1 An Oar in the Old Town (6 steps):** follow the shouting → net
  shops via twitten → Dot's doorway (she finishes the last one) → clear
  the Stade (first Screecher, priority lesson, no boss) → Talk (canon
  bark/lines incl. verbatim Mags line, settle choice recorded) → Dot
  settles (fishing, cooking, dormant boat-travel flag, West Hill gate
  signposted grey, Q2 hook in dialogue not forced). No fail/timer,
  skills 2–3 never required, solo all classes.
- **Dot's Bell (side, serious, 5 steps):** gated on Q1; queue at the
  ferry muster point is non-hostile (no aggro/health bars, never a joke,
  luring forbidden); three valid routes (warmth/sneak/build) enforced by
  the hook; bell taken by hand; canon turn-in + pre-fog paperwork;
  artefact + Evidence card + cooked-fish tier; one queue head turns
  (seed only). Chain note to Form 27B carried in data.
- **Spawns P1–P7** exactly per spec §5 with widths/clearance; caps
  ≤8 active, ≤2 hecklers, **0 silence casters**. Silence invariant
  frozen in `CB28.silence` + `assertSilence()` (0 HP, no slow,
  main/skill1/move/potion always, skills 2–3 only, 2.0 s, 0.9 s
  telegraph, potion cleanses, no stack, 3 s grace).

## Tests (headless, 2026-12-30 — smoke only, not phone verdict)

Method: overlay injected into the untouched v27 Kent build in headless
Chromium (Playwright), as the integrator graft would. Screenshot
740×360 captured to `/tmp` during the run (not delivered; integrator
should capture `slice/shot-v28-*.png` from the real v28 build).

- 740×360: **19 PASS / 0 FAIL** — boot with CB26+CB27+CB28 coexisting,
  panel renders, `validateData()` ok with 0 casters, silence assert,
  Bell + All Saints gating, per-area liberation (Stade freed / George
  contested), Talk choice required + recorded, Q1 flags, hills grey,
  Bell route required + completion + evidence, all 3 freed, save
  valid + corrupt rejected, planted silencer and planted narrow-heckler
  both fail the validator, persistence across reload, corrupt save
  ignored fresh, Bell view renders.
- 915×412 and 360×740 (portrait): **4 PASS / 0 FAIL**, 0 page errors
  (boot + panel each). Note: first 915 attempt timed out on page `load`
  under parallel-lane CPU load; re-run with `domcontentloaded` passed —
  a harness/load artefact, no page error recorded.
- `node --check` on the overlay and JSON validation of `county.json`: OK.
- Suggested integrator test (`slice/test-v28.mjs`, FRONT-owned): clone
  `test-v27.mjs`, load the v28 build with `?hastings=1`, assert CB28 +
  CB27 + CB26 boot at 740/915/portrait, `CB28.validateData().ok`,
  `CB28.assertSilence()`, `CB28.completeAll()` → `freedCount===3`,
  screenshot district + Bell views.

## Honest limits / open decisions for Neil

- Staged panel + data, **not** the 3D Old Town: no geometry, colliders,
  minimap generation, Dot waypoint graph or helper AI yet (spec §8
  steps 2–6 remain, phone verdict between each). Panel buttons stand in
  for real objectives via the same hooks the 3D build will call.
- Headless ≠ Neil's A07. Nothing here is hosted; hosting needs Neil.
- Open (defaults staged, Neil overrules): Dot settles street vs station
  (both playable, choice recorded); bell mechanical use beyond story
  (staged story-only + recipe tier); queue head-turn seed kept;
  Zone 1 plumbing Dot retirement timing — flagged, not decided here.
- Trust numbers and step trust are staged values for the panel; tune
  against the resistance-trust system at integration.
