# Crusade Britain v26 — World Overlay (helper B)

**Status:** Proof overlay only. £0, nothing hosted, canon locked, **no game
HTML edited**. Neil decides; this is ready to graft, not grafted.
**File:** `slice/v26-world-overlay.js` → exposes `window.CB26World`.
**Sources:** `RESISTANCE_IDENTITY.md`, `RESISTANCE_PROGRESSION.md`,
`INTERIORS.md`; v25 hooks inspected in
`slice/Crusade_Britain_v25_Animation.html`.

## What it proves

1. **Resistance trust per area** — Beacon Rota trust is local, earned in
   public, never bought. Each v25 area (`norman`, `mercatoria`, `square`,
   `junction`, `parade` — same keys as CB18 liberation / CB23 `area()`)
   carries trust 0–100 beside liberation, with both readings:
   stage **Hostile → Wary → Neutral → Helper → Lampkeeper**
   (<20 / 20 / 40 / 60 / 80) and street mood
   **Filed → Watching → Thawing → With you → On the rota**.
   Starts cold: Norman Road 10 (Filed/Hostile street), Mercatoria 15,
   Warrior Square 15, London Road junction 20, Grand Parade 20.
   Individuals move at their own speed: Dot starts Wary (never Hostile),
   the corner-shop keeper Wary, a square lookout Wary, a Mercatoria
   fixer Neutral. Compliant people and officials are not on the ladder.
2. **Authored trust only** — `quest_main +15`, `side_favour +6`,
   `liberate +20`, `recruit +10`, `queue_walkout +8`, `repair +4`
   (capped +12/area), `respect_no +2`; betrayal/forged-mark negatives
   exist for scripted beats. A `sourceId` applies once (no grind, no
   repeats), unauthored sources are refused, gold never buys people.
   Rumour head start for new areas: `min(30, 10 + adjacentFreed/5)`.
   Sync is read-only and idempotent from the v25 game: CB19Q quest
   completion (Dot's Bell → Parade trust + Dot Lampkeeper + armband;
   Form 27B → junction; The Queue → square + walk-out) and CB18
   liberation per area.
3. **Swaying = consent** — three beats: `listen` (the reason) →
   `offer` (the turn) → they choose, one stage per conversation.
   `ask`, `respect_no` (+2, never a fail, door stays a door) and
   scripted `vouch` included. No dice, no charisma, no bribery.
4. **Chalk lit-window marks** — 8 marks (lit window, shuttered, kettle
   steam, window+arrow, bell curve, torn form box, doorstep line)
   placed in Zone 1, rendered as one merged `CB19.buildParts` mesh
   with the shopfront. Shape carries meaning, never colour alone.
   Height/colour derive from area trust: ankle-height (0.35m) chalk
   white in grey streets → knee → eye-height (1.55m) amber when the
   street is with you/freed; shuttered marks are scrubbed at trust ≥60;
   the shop's lit-window mark only appears once the keeper deals
   fairly. Walking within 3.2m discovers a mark (toast explains it);
   Dot teaches lit/shuttered/kettle on recruitment. `marksForMap()`
   returns pins only for discovered/taught marks — no omniscient map.
5. **Armband state** — `none → pocketed ⇄ worn`. Earned from Dot on
   recruitment (she ties it badly, per proposal), amber band +
   charcoal glyph + reflective strip mesh on the hero's left arm,
   worn openly where liberation is freed or trust ≥60, pocketed in
   deep grey. Auto by area by default; tapping the trust pill toggles
   manually and the manual choice is respected (with a plain warning
   if worn in a grey street — the player's call, always). No ranks,
   no stat buff, class look stays primary.
6. **Corner-shop interior door proof (Tier B, Norman Road)** —
   shopfront dressing proud of the north facade (door, window, generic
   unbranded sign, step) at x=-38; proximity prompt
   ("Talk at the shop door" / "Enter corner shop", Enter key too).
   Door state follows keeper trust: Hostile = refusal at the door,
   Wary = **threshold talk** (Tier C), Neutral+ = enter and trade,
   Helper+ = enter freely. Transition is a ~0.4s fade (cut under
   `prefers-reduced-motion`), swapping to a pocket-room scene overlay
   (SVG shelves/counter/keeper/kettle/rota board, grey while Norman
   Road is grey, warm when it thaws) with the hero frozen as single
   pause owner, like the Beacon Phone. Shopkeeper talk uses the sway
   choices; **trade lite** over the counter: potion 15g, hot tea 5g
   (+20 HP), bandage/tape supplies 10g (stored, `useSupply()` +30 HP).
   Prices are refused before Neutral, never raised. Exit reverses
   the fade; quitting indoors reloads indoors.
7. **Persisted save** — `localStorage["cb26-world-v1"]`, versioned and
   validated/sanitised on load (bad saves fall back to defaults, never
   corrupt): area trust/liberation, NPC stages, discovered/taught
   marks, applied trust events, armband, shop visited/trades/inside,
   supplies. `exportSave()` / `importSave()` / `reset()` included.

## API (`window.CB26World`)

```text
state()                       full snapshot: areas, npcs, armband, marks, shop, contacts
area(key) / areas()           {trust, stage, stageLabel, mood, moodLabel, liberation}
stageForTrust(t) moodForTrust(t) rumourTrust(adjacentFreedTrust)
trustDelta(area, amount?, source, sourceId?)   authored, deduped, capped
setAreaTrust(area, trust)     QA/integrator override only
npc(id) setNpcStage(id, stage, {force})        one stage unless scripted force
sway(id, listen|ask|offer|respect_no|vouch)    three-beat consent pattern
contacts()                    Beacon Phone list, plain words, signal by liberation
marks() marksForMap() discoverMark(id)
armband() earnArmband(from) setArmband(worn|pocketed, {manual|auto})
recommendedArmband(area?)
shop() doorState() nearDoor() enterShop({instant,force}) exitShop({instant})
talkChoice(choice) buy(itemId) useSupply()
syncFromGame() poll() on(event, fn)   events: trust, npcStage, mark, armband, door, trade
save() exportSave() importSave(raw) reset()
test() fairnessCheck()        CFG, STAGES, AREAS, NPCS, MARKS, ITEMS, TRUST_SOURCES
```

## Integration notes (for the v26 graft)

- Paste/inline as a new `<script>` **after** the v25 scripts. It reads
  `CB18.hero/liberation/state`, `CB19.scene/buildParts/heroMesh`,
  `CB19Q.state`, `CB23.area` — all guarded, so it also runs standalone
  (fallback wallet/position) and headless in Node
  (`globalThis.CB26World`).
- It never writes `silenceT`, damage, skill locks or combat stats;
  hostile streets refuse, they never spawn casters. Silence fairness
  is core-owned and untouched (`fairnessCheck()`).
- Trade writes `CB18.hero.gold/potions/hp` only. Scrap is not traded:
  CB20 `state()` returns a copy, so there is no writable scrap API in
  v25 — add one before scrap trade. Hero gold/potions persistence
  remains core-owned; this overlay persists its own world state.
- Phone: `contacts()` is ready for the CB23 Helpers app (plain-word
  stage, "No signal — Mandate interference" in grey areas) but the
  phone UI itself is not edited here. Minimap: feed `marksForMap()`
  pins (helper/watched) into the CB22 minimap.
- The pocket room is a DOM/SVG scene overlay for this proof, per the
  brief. The production step in `INTERIORS.md` §2.1/§10 swaps it for
  a 3D pocket room offset from the street with exterior culling,
  reusing this door state machine, fade and save shape.
- Trust pill sits bottom-left above the joystick; door prompt centres
  above the quest interact button. Both hide indoors / before start.

## QA evidence

- `node --check slice/v26-world-overlay.js` — pass.
- Headless Node: `CB26World.test()` — **18/18 checks pass** (ladder,
  rumour cap, authored/deduped trust, chalk rise/scrub, threshold →
  sway → inside, trade, exit, armband pocket/worn/manual, save
  round-trip + validation, plain-word contacts, silence untouched).
  `test()` is sandboxed: it snapshots and restores state and hero
  wallet, so it is safe to run in a live build.
- Graft smoke (Playwright, 740×360, overlay injected into the v25
  page at runtime — HTML file untouched): test pass, door prompt +
  pill at the shop, threshold talk → listen → offer → inside
  (keeper Neutral, Norman trust 10→16), buy potion (60→45 gold,
  potions 3→4, save written), exit to closed, **zero page errors**,
  perf 56 draw calls / 123,246 tris (inside the ≤60 / ≤150k budget).
- Not verified: Neil's phone verdict, armband mesh against every
  class look, shopfront read from every camera angle. The keeper is
  role-labelled only — no invented canon name; Neil may name them.
