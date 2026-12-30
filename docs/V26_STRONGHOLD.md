# Crusade Britain v26 — Stronghold overlay (helper C)

£0, nothing hosted, canon locked, no game HTML edited.
File: `slice/v26-stronghold-overlay.js` — load **after** the v25 build
(same pattern as v19–v24 overlays). Sources: `DUNGEON_INSTANCES.md`
(Bandstand Vaults = tutorial instance #1), `PUZZLES.md` §3.1/§4.1,
`ARTEFACT_REVEAL_CHAIN.md` (Bandstand Lantern + redacted authoriser).

## What it does

- **Beacon Phone Rota finder entry**: injects a 📋 Rota tile into the
  phone app grid (`.bpGrid`, re-injected via MutationObserver after
  re-renders; falls back to a button in `#phoneBody22`). Finder lists
  Bandstand Vaults (party 1–4, Story/Rota/Fogbound, Dot-helper toggle,
  checkpoint resume note) and Hastings Town Hall locked
  ("Free Hastings first, love.").
- **Door entry**: polls `CB18.state()`; within 6 units of the bandstand
  steps (30, 8.5) a "🚪 Bandstand steps — Bandstand Vaults (solo or
  rota?)" prompt appears. Both routes fade through the door.
- **Instance flow**: threshold → trash pack → **Signal Relay** →
  **Form 27B Sorting Office** → mini-boss **Queue Warden** → boss
  **Vault Registrar\*** → artefact evidence card → fade back to the
  street at the bandstand steps. \*Provisional name for Neil's ruling —
  DUNGEON_INSTANCES lists only "Queue Warden (mini)" for the tutorial;
  the boss slot needed a name and is flagged, not canonised.
- **Puzzles (playable UI, no timers, no fail state)**:
  Signal Relay — tap 3 antenna panels, rotate 45°/tap to shown targets,
  snap alignment, FREED stamp on solve. Form 27B — tap form, tap
  VOID/FREED tray; desk rule printed on screen (VOID if authoriser
  redacted and nobody vouches; FREED if a named neighbour vouches);
  wrong tray = dry clerk comment, retry free. Solving all 6 reveals
  the authoriser initial "P—" (evidence link).
- **Artefact evidence card**: Bandstand Lantern (upgrade) — reveal /
  what it proves / what it asks next / Dot quote, per reveal-chain
  format. Earned on boss kill, never auto-granted.
- **Street change flag**: on clear, persists
  `street["bandstand-vaults"] = {cleared, chainsOff, windowsLit,
  colourReturns:"Warrior Square"}`, calls `CB18.liberate("square")`
  if present, and dispatches `document` event `cb26:street-change`
  (`detail:{instance, street}`) for dressing/liberation integrators.
- **Solo scaling** (DUNGEON_INSTANCES numbers): enemy HP
  ×(difficulty × (1 + 0.6 per extra player)), +1 add pack per 2
  players (trash), 2 simultaneous telegraphs at 3–4P. Solo default
  Story + Dot helper patch-heals when hero <55% HP. Co-op here is
  scaling maths + party-size selection only — no WebRTC transport
  (that stays a later, separately-approved step).
- **Checkpoint / wipe, no penalty**: checkpoint saved at every stage
  (persisted, resume on re-enter, leave-any-time keeps it). Wipe =
  respawn at checkpoint stage, full HP, encounter resets, puzzles and
  checkpoints kept, street gold/XP/potions never touched.
- **Persisted completion**: `localStorage["cb26-stronghold-v1"]`
  (validated on load): completions, evidence card ids, street flags,
  checkpoint, rota settings, last clear time.

## Silence fairness (absolute)

Frozen constants, identical solo/co-op/every difficulty/tier:
**0 HP loss, main weapon + skill 1 + potion + dodge always work,
only skills 2–3 lock for 2.0s, 0.9s telegraph ring** (pulsing ring +
Dodge button; in the 3D build this maps to walking out), **potion
cleanses**, no stacking, 3s grace after expiry. Mini-boss teaches the
ring; boss casts more often. No puzzle requires skills 2–3.

## API — `window.CB26Stronghold`

| Call | Returns / does |
|---|---|
| `openFinder()` | Rota finder panel (closes Beacon Phone first via `CB23.close`) |
| `enter(via)` | `"door"` \| `"finder"`; fade in, resume checkpoint; returns `state()` |
| `exit()` | fade back to street at bandstand steps, keep checkpoint |
| `state()` | `{instance, inInstance, stage, checkpoint, scaling, hero, foes, telegraph, wipes, completions, evidence, street, silence}` |
| `act("main"\|"skill1"\|"skill2"\|"skill3"\|"dodge"\|"potion")` | combat action, fairness-gated |
| `canUse(action)`, `dodge()`, `potion()` | fairness queries/actions |
| `rotatePanel(i)`, `stampForm("void"\|"freed")` | puzzle inputs (also wired to taps) |
| `scaling(partySize, difficulty)` | pure scaling table incl. frozen silence constants |
| `streetChanged()` | boolean for dressing checks |
| `resetSave()` | wipe `cb26-stronghold-v1` (QA) |
| `test()` | 9-check self-test (fairness, scaling, puzzles, silence→potion cleanse, wipe, completion persistence); snapshots/restores save, safe to run live |
| `instance`, `silence`, `evidenceCard`, `version` | frozen data |

Also `module.exports` under Node for headless tests.

## Integration notes / honest limits

- This is a **DOM instance overlay**, not a 3D interior: combat is a
  tap-target encounter screen using local hero HP/potions (120 HP,
  3 potions) so street state can't be corrupted. The 3D interior kit,
  real enemy meshes and walk-out-of-ring movement are the framework
  step in DUNGEON_INSTANCES (4–6 sessions); stage data, scaling,
  puzzles, evidence and save shape here are built to carry over.
- Only v25 hooks used, all optional/guarded: `CB18.state()`,
  `CB18.setHeroPos()`, `CB18.liberate("square")`, `CB23.close()`.
  Works standalone (finder via API) if hooks are absent.
- Integrator TODOs: (1) Neil ruling on "Vault Registrar" boss name;
  (2) render street dressing from `streetChanged()` /
  `cb26:street-change` (chains off, lit windows); (3) Evidence app
  page reading `state().evidence`; (4) replace local hero HP/potions
  with `CB18.hero` when the 3D interior lands — keep wipe no-penalty.
- Verified: `node --check` clean; Node `test()` 9/9 pass. Not yet
  playtested in-browser/on phone — that verdict is Neil's.
