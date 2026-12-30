# Crusade Britain v26 — QA Plan + Regression Suite

For Neil (boss) and the v26 implementer/tester. 2026-12-30.
**QA only — no game HTML edited by this document or its script.**

**Base:** `slice/Crusade_Britain_v25_Animation.html` (v24 Graft +
shared animation library, `CB25` hooks, £0, not hosted; live remains
v20 — `PROJECT.md` "v25 Animation"). v25 must stay byte-untouched;
v26 is a new file `slice/Crusade_Britain_v26_<Name>.html`.
⚠️ Naming trap: `slice/Crusade_Britain_3D_v26.html` is the old Dec-29
lineage, **not** this v26. The test script's discovery glob
(`Crusade_Britain_v26_*.html`) deliberately never picks it.

**There is no `test-v25.mjs`** (checked 2026-12-30): v25 was verified
by boot/library/silence smoke + `shot-v25-740-motion.png`. So
`slice/test-v26.mjs` extends **`slice/test-v24.mjs`** (full regression:
phone, freeze, liberation, sandbox, quest chain + Queue escort,
silence, vehicles, cutscene, 915, portrait) and folds the v25 motion
hooks into boot. If a test-v25 appears later, rebase assertions onto it.

**Assumed v26 scope** (from the 2026-12-30 design docs; Neil approves
scope, QA re-plans if it moves): Beacon Phone **Rota finder**
(`DUNGEON_INSTANCES.md`), **trust + chalk marks**
(`RESISTANCE_PROGRESSION.md`, `RESISTANCE_IDENTITY.md`), **shop
interior** Tier B proof (`INTERIORS.md`), **stronghold boss +
artefact** (`DUNGEON_INSTANCES.md`, `ARTEFACT_REVEAL_CHAIN.md`),
**puzzle proofs** (`PUZZLES.md`), **quality tiers `?tier=`**
(`CROSS_DEVICE_SCALING.md`), **human physics** (`HUMAN_PHYSICS.md`),
**texture flag `?tex=proc|cc0`** (`V25_CC0_TEXTURES.md`), plus the
v19–v25 regression spine (quests / sandbox / silence).

**Honest label rule** (as v25): headless Chromium proves logic,
layout, hook contracts and zero errors. It proves nothing about phone
FPS or feel (SwiftShader smoke). Those pass only on Neil's phone.

---

## 1. Gate summary — what "v26 done" means

1. `node slice/test-v26.mjs` (strict) exits 0: every section PASS,
   `ERRORS none`. No SKIP in a ship run — SKIP means "not integrated".
2. Screenshot pack (§4) captured and eyeballed, incl. tex A/B pair
   from identical framing and grey/freed chalk pair.
3. Perf ledgers inside tier budgets (§5), spawn spike no worse than
   v24's flagged 60–61 calls / 184–186k tris.
4. Silence fairness identical in street, shop doorway, stronghold
   arena, every tier, both texture modes (§2, stop-ship).
5. Neil's phone verdict requested with file/link in the same message.
   Nothing hosted/published without his approval. £0 throughout.

**Stop-ship (any one blocks handoff):** a page error; silence
deducting HP, slowing, or locking attack/skill-1 anywhere (incl.
boss arena / potato tier / cc0 textures swallowing the ring); a quest
or puzzle step completable only by teleport/hook; phone-open world
not frozen; interior/stronghold exit soft-lock; artefact auto-granted
or granted twice; trust buyable/grindable or stage jumping >1 per
conversation; draw calls >60 sustained at Medium.

---

## 2. Fairness invariants asserted everywhere

Neil's silence rule is the spine; every new system is tested against
it, not beside it: **0 HP loss, no slow, main weapon + skill-1 +
movement + potion always work, only skills 2–3 locked 2.0s, 0.9s
telegraph ring r2.0 honestly dodgeable, no stack/refresh, 3s grace,
potion cleanses.** Concretely re-asserted: street (regression),
stronghold boss arena, potato tier, `?tex=cc0` (busy scan detail must
not swallow rings), wet/shingle physics (traction floor), puzzle
screens (single pause owner freezes silence countdown), shop interior
(zero silence casters indoors; exit always available).

---

## 3. Hook contract — what the implementer must expose

Additive, never throw, no gameplay change when unused (v19–v25
pattern). One namespace; the script also accepts the aliases so
overlays can land piecemeal, but **`window.CB26` is the contract**:

```js
window.CB26 = {
  finder,     // Rota app: list() -> [{id,name,locked,difficulty,party}]
              //           queue(id,{solo,dryRun}) -> {ok|locked,reason}
              //           state()
  trust,      // state() -> {areas:{id:{trust:0..100,mood}}, npcs:{...}}
              // marks() -> [{kind:'lit-window'|'shuttered'|'kettle-steam'|...,
              //              height:'ankle'|'knee'|'eye', x, z, area}]
              // event('respect_no',{area}) -> {ok,trust}   // +2, capped
  interior,   // list() -> [{id,kind:'shop'|...,tier:'A'|'B'|'C'}]
              // enter(id) / exit() / state() -> {inside,current}
              // trade('potion') -> {ok,gold} | {ok:false,reason}
  stronghold, // list() -> [{id,name,boss,artefact,locked}]
              // enter(id,{solo}) / exit() / state() -> {inside,complete,artefact}
              // boss() -> {name,hp,phase,dead}
              // damageBoss(n)  // QA drive; phases must still fire
  puzzles,    // list() -> [{id,name,requiresSkills23:false}]
              // start(id) / hint(id,tier 1..3) -> {text}  // free
              // reset(id) / solve(id)  // QA drive, records solved
              // state() -> {solved:[ids]}
  tier,       // state() -> {tier:'potato'|'low'|'medium'|'high'|'ultra',
              //             scale, calls, tris}   // ?tier= override wins
  physics,    // constants {gravity:9.81, dt:1/60, ...}
              // simulate(name) -> metrics; names: 'stop-dry','stop-wet',
              //   'ring-escape-wet','ring-escape-shingle','step-up','knockback'
              // state()
  tex,        // state() -> {mode:'proc'|'cc0', fallback:bool}
  state(),    // aggregate snapshot for the report
}
```

Aliases accepted by the script (fallback only): `CB26Rota/CB26Finder`,
`CB26Trust`, `CB26Interior(s)`, `CB26Stronghold/CB26Instance`,
`CB26Puzzle(s)`, `CB26Tier(s)/CB26Quality`, `CB26Physics/CB26Phys`,
`CB26Tex`; method synonyms `queue/join/enter/startRun`,
`event/delta/apply`, `trade/buy`, `damageBoss/advance/simulate`,
`hint/showHint`, `simulate/scenario/test`. Legacy hooks must survive
unchanged: `CB18` (hero/silence/setHeroPos/liberation), `CB19Q`,
`CB20`, `CB21.perf()`, `CB23` (phone open/close/app), `CB24`
(simulate/escort), `CB25` (library/play/state). All `state()` returns
must be plain JSON-able data. Saves versioned + validated; corrupt
save boots to menu with zero errors; v25-era saves migrate or rescue.

---

## 4. The suite — `slice/test-v26.mjs`

Playwright headless (same `playwright-core` + `hatch-chromium-sandbox`
as v24), mobile touch contexts, `localStorage` cleared + dusk pinned
per context, robust `waitForFunction` hook waits (120s boot budget,
`CB26_TIMEOUT_MS` override), polling instead of fixed sleeps wherever
headless game-time runs slow. Each section is independent: a failure
records and the run continues, so one broken system never hides the
rest. Final summary prints PASS/FAIL/SKIP/WARN counts, every non-PASS
line, and `ERRORS none|<list>`; exit 1 on any FAIL or any page/console
error.

```bash
node slice/test-v26.mjs                    # strict ship gate
node slice/test-v26.mjs --soft             # pre-integration smoke:
                                           # missing v26 hooks SKIP
node slice/test-v26.mjs --only=boot,silence,sandbox
node slice/test-v26.mjs --skip=quests,tiers
node slice/test-v26.mjs --file=Crusade_Britain_v26_X.html
CB26_URL=https://… node slice/test-v26.mjs # hosted candidate
node slice/test-v26.mjs --full             # all 5 tiers (default 3)
node slice/test-v26.mjs --no-shots
```

Build discovery: `--file` / `$CB26_FILE` / `$CB26_URL`, else newest
`slice/Crusade_Britain_v26_*.html`, else v25 file with a loud warning
(new sections then FAIL strict / SKIP soft — the intended
pre-integration behaviour).

| Section | Asserts |
|---|---|
| `boot` | Title, canvas, legacy hooks survive, `CB26` present, class+start, spawn ledger ≤60 calls/≤150k tris, `shot-v26-740-boot` |
| `phone-finder` | `finder.list()` entries with lock/difficulty; Rota app opens in Beacon Phone (app id `rota/finder/instances` or label tap); grey-street queue probe returns ok/locked verdict, never throws or silently starts; screenshot |
| `trust-chalk` | Per-area trust 0–100; chalk marks exist with lit-window + shuttered/kettle kinds and ankle/knee/eye height bands; hero framed on a mark for the shot; `respect_no` event accepted (+2, capped, no stage jump) |
| `shop-interior` | Interior list has a Tier B shop; enter → inside state + indoor ledger; trade verdict + gold delta logged; exit returns outdoors (no soft-lock); inside + door screenshots |
| `stronghold` | Catalogue has a runnable instance; enter solo → boss state; indoor ledger; QA-drive boss phases to clear; artefact granted once (quest artefact count rises); exit; boss + artefact screenshots |
| `puzzles` | List non-empty; no puzzle requires skills 2–3; hint tiers 1–3 free and returned; reset accepted (no soft-lock); solve drive records solved state; screenshot |
| `physics` | Constants gravity 9.81 / dt 1/60; simulate: dry stop 0.40–0.60m, wet 0.60–0.90m (spec 0.45–0.55 / 0.65–0.85, small tolerance), ring escape ≤0.9s wet + shingle, 0.15m step-up, knockback capped |
| `sandbox` | v20 regression: smash yields scrap, barricade places, blocked cell refused |
| `silence` | v17/v24 regression: HP unchanged, sk2 locked, potion cleanses |
| `quests` | Full chain by interact/dialogue (teleport to step only, as v24): Queue escort really arrives, 3 quests done, both artefacts, Dot recruited |
| `tiers` | Fresh context per tier `?tier=potato/medium/ultra` (`--full`: +low/high): tier honoured, ledger vs tier budget, silence fairness on potato, screenshot each |
| `tex` | Fresh context `?tex=proc` vs `?tex=cc0`, same hero framing: mode honoured or explicit fallback, A/B draw calls within ±2, paired screenshots |
| `viewports` | 915×412 phone app grid ≥9 apps + ledger + shot; 360×740 portrait gate shot |

### Screenshot pack (eyeball every one; a shot nobody looked at doesn't count)
`shot-v26-740-{boot,phone-finder,trust-chalk,shop-interior,shop-door,
stronghold-boss,stronghold-artefact,puzzle,physics,sandbox,silence,
quests-done,tier-potato,tier-medium,tier-ultra,tex-proc,tex-cc0}.png`,
`shot-v26-915-phone.png`, `shot-v26-portrait.png` — all in `slice/`,
CSS-pixel exact, DPR/render-scale noted in the report. Manual adds
before Neil: grey vs freed chalk-height pair, shop grey "closed by
order" vs freed open, HUD-hidden interior/stronghold place shots,
tex pairs for Grand Parade + beach (script frames Norman Road).

---

## 5. Perf budgets (comparators, not phone claims)

Medium (Neil's phone class) is the ship ledger: **≤60 draw calls,
≤150k tris** sustained, interior/stronghold ≤45 calls / ≤110k tris
target (headroom for boss+adds), AI tick ≤1.5ms, physics ≤2.0ms avg.
Tier budgets asserted by the script (`CROSS_DEVICE_SCALING.md` §2):
potato 40/60k, low 50/100k, medium 60/150k, high 150/400k,
ultra 400/1.5M. Tier changes fidelity only — never enemy stats,
quest content, silence timing, loot, or helper behaviour; the potato
silence check is the canary. `?tex=cc0` must not change draw calls
(Phase A same-atlas swap) and any decode failure falls back to
procedural with no black street and no error. First-frame spawn spike
measured, not averaged away. Frame-time truth (30fps floor, minute-10
thermal) is Neil's phone, as always.

---

## 6. Manual / phone checks automation can't do

- [ ] Finder thumb test: queue solo from a freed street one-handed;
      locked instance explains itself in Dot's voice, not an error code.
- [ ] Chalk read at 740×360 HUD-hidden: thawing street reads as
      "these people are deciding about me" with zero UI.
- [ ] Shop door feel: fade <1s perceived, no hitch, camera never
      shows void, hero never occluded by near walls.
- [ ] Boss telegraphs readable at arena distance; silence ring
      escape by walking (not dashing) on wet stone.
- [ ] Puzzle clues found in-world before the phone repeats them;
      hint button never costs anything.
- [ ] Physics feel: stopping/turning weight without porridge
      joystick; no random trips on wet/shingle.
- [ ] Tex A/B verdict shots side-by-side for Neil; tie → procedural.
- [ ] 10-minute session incl. interior + stronghold: FPS + heat.

## 7. Execution order

1. Entry: v25 md5 recorded/unchanged, v26 file naming, £0, hooks (§3)
   present or `--soft` run logged as the integration checklist.
2. `--only=boot,phone-finder,trust-chalk,shop-interior` smoke while
   systems land; fix hook-contract mismatches in the game, not by
   weakening assertions (aliases are tolerance, not the target).
3. Full strict run; screenshot pack eyeballed; ledgers recorded.
4. Report to Neil: what changed per system, PASS/FAIL counts,
   screenshots, honest limits, file/link attached, phone asks (§6).
   Nothing hosted without approval.

## 8. Risks / known traps

- **Old-3D-v26 filename collision** — discovery glob + this doc guard
  it; never rename the Dec-29 file into the new lineage.
- **Hook-only completion:** `damageBoss(9999)` / `solve(id)` prove
  plumbing, not playability. Each boss/puzzle also needs a played
  clear (QA bot or human) before Neil — teleport/hook-only = fail.
- **Headless slow-motion:** liberation/escort/timers run at dt-cap
  speed; the suite polls, but a new fixed-sleep assertion will flake.
  Poll state, never sleep-and-hope.
- **Save migration:** trust/interior/stronghold state joins quest +
  sandbox saves; fuzz corrupt saves, verify indoor quit/reload
  restores room + position, checkpoint resume mid-run.
- **Scope creep:** co-op join-by-code, church/station interiors,
  further instances are later slices (`DUNGEON_INSTANCES.md` sequence);
  if Neil pulls them into v26, add a section per system before building.
- **Licence:** CC0 tex cells need provenance log + credits in Settings
  before `?tex=cc0` can become default; Mesh2Motion/100STYLE credits
  from v25 must survive.

## 9. Definition of done (v26)

Strict suite green with zero page errors, screenshot pack eyeballed,
ledgers inside budgets, silence fairness proven in every new context,
hook contract met as written (not via aliases), report + file to Neil
for the phone verdict that actually decides it. £0, nothing hosted,
v25 untouched.
