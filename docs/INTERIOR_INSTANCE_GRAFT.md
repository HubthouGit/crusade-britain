# Crusade Britain — Lane C graft note: Interior Instances / Pub / Stronghold

For Neil (boss, final word) and the FRONT integrator. £0, canon locked.
2026-12-30. **No version minted, v59 untouched, nothing hosted.**
Sources read: `INTERIOR_INSTANCES_RESEARCH.md`, `PUBS_REST_DRINK.md`,
`SEAMLESS_DOORS.md`.

## Built (proof, un-grafted)

| File | What |
|---|---|
| `slice/interior-instance-manager-overlay.js` | `window.CBInteriors` — instance manager, validator, lifecycle, pub/Stronghold proof templates, top-card proof panel. DOM/data only, 0 draw calls of its own. |
| `slice/validate-interior-instances.mjs` | CLI validator: proof templates + any JSON defs passed as args. Exit 0/1. |
| `slice/test-interior-instances.mjs` | Node tests, **50 PASS / 0 FAIL** (run 2026-12-30). Existing `test-pub-rest-drink.mjs` still 114/0. |

## Model implemented

- **Separated underneath, seamless on the surface.** Instance = own
  rooms/NPCs/services/save; exterior culled inside, interior culled
  outside (`ledger()`), warm cache = last 2, reload indoors restores
  indoors, exit reachable from every room (validator BFS, no soft-lock).
- **Kinds/transitions (data):** room = instant swap no fade (v30 shop
  behaviour preserved); building/sacred = 250–400 ms fade behind the
  door swing; Stronghold = fade + title card, exit = panel Leave only.
  Neil can flip fade policy per door with `transition` +
  `transitionReason` — validator enforces the reason, no rebuild.
- **Seamless doors:** approach 3.2 m swing (open 1.85 / wary ajar 0.38),
  preload ≤15 m, cooldown 900 ms, re-arm 1.6 m, **bottom prompts never**
  (validator + runtime `bottomPrompt: null`). Trust owns the lock:
  wary = threshold talk top card → sway → walk in; hostile/sealed/
  closed refuse on the top card, never combat.
- **Pub proof** (`pubTemplate()`, Norman Road): bar/snug/landing/
  bedroom1, grey vs freed dressing, sanctuary. Services only exist
  inside the instance. `pubAction('visit'|'sleep'|'drink'|'eat'|'water')`
  delegates to `CBPubs` when that overlay is grafted; standalone
  fallback carries identical numbers — **Rested +5 to all five core
  stats, 30 active min, refresh-never-stack; sleep = full HP/MP, drunk
  cleared, Rested refreshed; drink units with 6-unit landlord cut-off,
  no driving >0 units.**
- **Stronghold proof** (`strongholdTemplate()`, Bandstand Vaults):
  steps/gallery/filing-hall/binder-chamber, checkpoint/loot/quest,
  exactly 1 big boss (validator), mini-boss teaches a mechanic.
- **Zero silence casters indoors — every kind, including Stronghold
  templates in this lane** (stricter than the research doc's
  room/building/sacred line; if Neil wants a silence boss indoors,
  that is his call to relax the validator, not a silent edit).
  Silence constants exported frozen; sanctuary rejects combat spawns.
- **Boss cutscenes: mini/big only. Low enemies get none** — enforced
  twice: validator rejects a low enemy carrying a cutscene, and
  `bossCutsceneFor()` returns `null` for low tier at runtime regardless
  of data. Mini/big may opt out (`cutscene:'none'`).
- **Budgets:** interior ≤45 draw calls / ≤60k tris, Stronghold within
  frame ≤60 / ≤150k; validator rejects over-budget defs, warns when
  budget is unset (graft must ledger real numbers).

## Graft steps (next FRONT version, not v59)

1. Copy overlay to `slice/vNN-interiors-overlay.js`, inject before
   `</body>`; rename save keys `cbNN-interior-<id>`; register proof
   pub + Stronghold defs, then county-pack defs as data.
2. Bind doors: each def registers with `CB30Doors.register(...)`;
   `enter` → `CBInteriors.crossThreshold(id)`, `exit` →
   `exitInstance()` (Stronghold: panel Leave → `exitInstance({via:'panel'})`).
   Door leaf geometry/swing stays CB30Doors' job; manager owns state.
3. Geometry adapter: build pocket rooms from the interior kit at
   preload (≤15 m), cull exterior district on enter, reverse on exit;
   verify `ledger()` draw calls against the def budget in screenshots.
4. Pub: graft `pub-rest-drink-overlay.js` alongside (manager delegates
   automatically); bind bar/fire/bed proximity to top-card actions;
   apply `CBPubs.modifiers()` at calculation points, never mutate base
   hero stats. Fallback pub state then never runs.
5. Boss intro adapter: on boss trigger call `bossCutsceneFor(enemy)`;
   `null` (all low enemies) = straight into combat, no cutscene code path.
6. Regression: this test + pub test + silence + seamless-door walk
   in/out at 740×360 / 915×412 / portrait; screenshots approach /
   inside pub / inside Stronghold / back out. **Neil reference phone ** — headless ≠ phone.

## Honest limits

- Logic/data proof only: no 3D rooms, NPCs, audio crossfade or fade
  element built here — those are graft/kit work. Fade timing, swing
  feel and culling wins are unverified until on Neil's reference phone.
- Co-op (host owns instance/trust) designed in the research doc, not
  built. Potato tier = fewer props/NPCs at graft, same services.
- Open Neil decisions carried from source docs: fade-everywhere vs
  building-only vs nowhere; Rested definition/duration; PEGI/alcohol;
  first pub identity. Defaults above follow the docs' recommendations.
