# Crusade Britain — Helper Team Brief

Prepared 2026-12-30 for Neil (boss, final word). Monty is lead developer/tester.
Build audited: Neil's uploaded `~/workspace/user/files/crusade-britain-v15.html`
(94KB, "Crusade Britain — NoobsTech v15") — a different lineage from workspace
v43 (27KB). All work read-only: nothing modified, nothing published.
QA is static analysis (JS syntax checked; headless Chromium screenshots/FPS
were not obtainable in the sandbox) — Neil's phone verdict still needed,
especially hero size (DPR) and whether the Codex button blocks the joystick.

## Team verdict in one line

Neil's uploaded v15 is the richer game and the better base to build on —
8 zones to the Great Beacon, 4 classes, town picker, codex, phased bosses,
shop/level-up/save — but it needs a fix pass before new content, its Canvas 2D
renderer cannot reach Neil's hyperrealistic target, and its story is a
compressed whole-game summary that strips out most canon people and beats.

## 1. QA / bug hunter

### What it contains
Single self-contained HTML file (only external ref: `manifest.json`, absent),
isometric 2:1 canvas world (54×54), offscreen world cache, minimap, Web Audio
beep SFX. Screens: preload → gender → 4 classes (Crusader/Mage/Scout/Warden)
→ Nation/County/Town picker (~120 towns) → game, plus shop, pause, level-up,
codex. Content: 8 depths (start town, Pier, West Hill dungeon, Hastings
Castle/Mayor, Shires, North, Ruined London/Prime Mandator, Great Beacon
ending), boss phase dialogue, hecklers, taunt-telegraph specials, 9 artefacts,
6 clues, 4 gated interactables, loot/potions/gold, death respawn, run summary.
Systems: joystick + keyboard, attack + 3 skills + potion, aggro/leash AI,
localStorage save/settings, export/import save, fullscreen, rotate overlay.

### Top bugs/risks (severity order)
1. **Loot-spawn infinite loop (freeze):** unbounded `while(blocked(...))`
   diagonal walk can leave the world and never return — hard freeze on zone
   entry, highest risk in the dungeon.
2. **Scout dash embeds hero in buildings** (no collision check) — stuck until
   killed or quit. **Enemies have no collision at all** — they ghost through
   walls; hecklers shoot through walls. Walls block only the player.
3. **DPR half-size rendering (same as v43):** canvas sized `w×dpr`, no DPR
   transform in draw — on DPR-2 phones everything renders at half CSS size;
   world cache capped 2048px for a ~3888px world (~0.52 scale) compounds blur.
4. **Single `paused` boolean:** closing shop/pause/codex/level-up unpauses
   combat under still-open dialogue; death dialogue overwrites queued story
   dialogue; intro dialogue overwritten 200ms after game start.
5. **Unlimited-range skills:** Mage Bolt / Warden Smite hit nearest enemy with
   no range check — boss killable from spawn on MP regen.
6. **Artefact gates decorative:** every artefact auto-granted silently on zone
   entry, so "locked" interactables are already unlocked; quest text describes
   finds that never happen.
7. **Save semantics flawed:** old save silently applied to "new" character
   (NG+ gold/damage/artefacts, always restart zone 1); export/import loses
   codex fields; unvalidated import can crash draw every frame.
8. **Phone P2s:** HUD overlaps at 360px landscape (Codex on joystick, gold on
   pause), joystick nub off-centre in short landscape, creation screens scroll
   with nav below fold; orientation lock usually rejects, fullscreen button
   never hides, auto-fullscreen listener consumed by preload tap; not
   installable standalone (manifest 404, no service worker/icons); Low FX
   opt-in default off, DOM HUD writes every frame, no FPS quality scaling.

### Versus provisional v43 findings
- Gone: Union Jack title override; no save/pause/settings.
- Mostly gone: fake 15s preload (now 2.8s + SKIP); combat during dialogue
  (residual pause-flag holes).
- Improved not fixed: final zone (ending dialogue + run summary, then wander
  forever — no victory screen/restart).
- Still applies: DPR half-size; fullscreen/orientation issues (new shape);
  unlimited-range skill.
- Changed: enemy pathing stalls → no collision at all, ghosting instead.
- New: loot freeze, dash soft-lock, auto-granted artefacts, NG+ save,
  HUD self-overlaps, intro dialogue overwrite.

**Fix order before building on it:** bounded loot spawn → DPR transform →
enemy/dash collision → pause stacking → skill range → artefact grant timing →
HUD overlaps at 360px landscape.

## 2. Graphics researcher

- **Method:** pure Canvas 2D procedural — zero WebGL/shaders/image assets.
  Flat two-colour iso ground, front-on rectangle houses that ignore the iso
  projection, block-figure characters, square particles, one vignette. No
  dynamic lighting, no fog/weather, no depth sorting (hero draws over
  buildings). Sound iso math, camera, joystick conversion, DPR cap, world
  cache and Low FX philosophy are worth keeping.
- **Ceiling:** flat vector cartoon — exactly what Neil rejected. More code
  detail reaches "polished painterly 2D" at best, never hyperrealistic/
  cinematic, and rectangle limbs can't move like real humans. The renderer
  must be replaced; the game systems can stay.
- **Updated One Street Proof:** graft into v15's Zone 1 instead of a standalone
  demo — keep iso math/collision/combat/HUD/save, replace `draw()` + cache
  with WebGL2 (raw/PixiJS/Three.js, free) depth-sorted sprites, normal-mapped
  point lights, fog/rain, ACES grade. Assets all free: Blender pre-rendered
  buildings/characters at fixed iso angle, Mixamo mocap walk/attack (confirm
  licence before commercial release), CC0 PBR textures (Poly Haven/ambientCG).
  Scope: 6–8 St Leonards terrace fronts, PBR ground, hero + one shambler,
  8-direction walk/attack/idle, lamp + fog, **A/B toggle vs current renderer
  in the same build**. Gate: ≤8MB initial download, ≥30fps on Neil's phone,
  Neil's side-by-side verdict before converting anything else.
- **Costs:** £0 licences/hosting. ~1.5–3MB per character atlas; proof 5–8MB,
  lazy-load per zone + service-worker cache after. First proof ~3–6 build
  sessions (pipeline), then ~½–1 session/character, 1–2/zone building set.
- **Scope risk:** 4 classes × 2 genders = 8 hero variants multiplies assets.
  Mitigation for Neil's ruling: one hero body, class via cape/weapon/colour
  overlays (v15 already tints), second gender body only if he insists.

## 3. Lore & quests designer

- **Aligns:** canon spine intact (Broken House → Mags Rye, "Nobody anoints
  you" → Dot Dover at Pier → West Hill, "One street restored" → Mayor →
  Sal Whitby → War-Captain turns → Prime Mandator → Great Beacon, "Home,
  love. Kettle on. Two cups"), signature lines and Form 27-B survive.
- **Gaps:** start-anywhere town picker vs locked St Leonards origin (then
  still goes Pier/West Hill/Hastings — geography breaks); opening beats
  missing (knock, dying keeper, kettle choice, Mags' death, house repair);
  artefacts auto-granted, beats told not earned; Mags/Dot/Sal are dialogue
  boxes only — no rescue/settlement/trades; six of eight canon survivors
  absent (Priya York, Old Ken Kenilworth, Jess Carlisle, Tomos Swansea,
  Finn Oban, Ruth Kendal); Act I Pevensey/1066 reveal absent; no building/
  survival/crafting/co-op despite framing; taunt register sharper/more overt
  than canon voice rules (Neil to judge the teeth).
- **Quest order for this build:** 1) **Dot's Bell** (S — Pier + Dot exist,
  teaches talk→fetch→return; guard with shamblers until Compliant exist);
  2) **Form 27B: Application to Resist** (S–M — artefact + officials exist;
  Reg Reading as first non-hostile NPC at West Hill/Shires, defects in place);
  3) **The Queue** (M — Act I's heart but needs Compliant NPCs, escort/
  walk-out, non-combat completion; build after quest/NPC plumbing is proven,
  on a West Hill/Old Town street).
- **Open canon decisions for Neil (not decided):** Armada name/ally, Rye act,
  rescue order (build conflicts with ACT1_QUESTS), Prime Mandator's fate,
  mayor's argument, skill branches/death rule/co-op size; canon inconsistencies
  (Sal's pronouns, Tomos naming, "Mags Vale" once); build-specific rulings —
  start-anywhere vs locked St Leonards, fixed classes vs ordinary backgrounds,
  taunt register, whole-game-in-8-zones vs Act I depth first.

## Prioritised approval options for Neil

1. **Adopt uploaded v15 as the base lineage** (retire workspace v43 line) —
   yes/no.
2. **Fix pass first** (loot freeze, DPR, collision, pause stacking, skill
   range, artefact timing, HUD overlaps) before new content — recommended.
3. **One Street Proof** grafted into v15 Zone 1 with A/B renderer toggle,
   one-body-plus-overlays classes — approve prototype or direct otherwise.
4. **Quest plumbing:** Dot's Bell → Form 27B → The Queue, in that order.
5. **Canon rulings:** start-anywhere vs locked St Leonards; taunt register;
   whole-game arc vs Act I depth first.

Nothing starts until Neil approves. Monty remains lead developer/tester.
