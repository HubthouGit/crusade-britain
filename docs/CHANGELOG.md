# CHANGELOG.md — Crusade Britain

Format: newest first. One entry per build/version or docs milestone.
"Built" means in a version file and tested; designs/proposals say so.
Diary detail: PROJECT.md. Session detail: SESSION_LOG.md.

- **Fault Reporter (2027-01-02, v101; built locally, NOT hosted):** `game/Crusade_Britain_v101_FaultReporter.html` (3,060,302 bytes, md5 `29d9546557eba3572c83ccb036278451`), derived from v100 without modifying it (v100 + live `index.html` md5 `5b9e3eddbe223ffe239390ddaa4ed2a4` unchanged). Neil chose Option A from the `docs/BUG_REPORT_SYSTEM.md` research. CB88 adds a Beacon Phone "Report fault" tile opening a modal: dictate via the Web Speech API (`en-GB`, interim transcript, mic auto-hidden where unsupported, graceful permission/network error states) or type (always available, editable), category chips (Bug/Feels wrong/Idea/Wording), auto-attached context (build, tier, class/level/kills, draw calls + tris, hero pos, viewport, UA, timestamp, last-10 page-error ring buffer). Send opens a prefilled GitHub issue URL (`issues/new?title=[Category] …&body=…&labels=<cat>,from-game`) in a new tab — no server, keys or cost; Copy-report fallback when logged out or popup-blocked; draft survives reopen; Escape/backdrop closes. Evidence (headless Chromium, potato, 740x360): CB88 flow asserts PASS (tile injection into #bpGrid incl. lazy first-open build via click-hook + interval, modal open/Escape, mic-blocked path handled, Send URL title/body/labels/context verified, clipboard copy, cancel/draft retention, 0 pageerrors); J7 freeze 14/14, J8-startup PASS, live-smoke 8/8 (`CB_EXPECT_VER=v101`). Real-device dictation untested here (sandbox has no mic) — first phone playtest is Neil's. Live remains v100; hosting v101 needs Neil's per-build approval (push is automatic via the deploy key). Triage loop added to AGENTS.md read order item 10.

- **v100 hosted + J8/J9 fix batch (2027-01-02, v100; Neil approved hosting after fixes):** `game/Crusade_Britain_v100_PhShadowFix.html` (final md5 recorded in STATE.md), derived from v99 without modifying it; live `index.html` is byte-identical and `sw.js` cache is `crusade-britain-v100-ph-shadow-fix`. On top of the `ph`->`swPh` freeze fix (previous entry), every remaining named QA failure was fixed in-game before hosting: **CB75** (the J8 merge pass) ran on every tier and merged CB28 chunks, telegraph rings and figure parts — now potato-tier only, stood down while CB28Potato is active/built, scene-direct opaque statics only (transparent/skinned/instanced/array-material/tagged/chunk meshes excluded); **CB28 potato governor** now starts pre-escalated to the projected ledger, has five escalation levels (bands/hide radii incl. limb + group radii, esc4 for worst poses), collapses opaque classes into the dominant vertex-colour class (correlation chunk meshes were the call sink), sweeps remaining shadow casters off, and relaxes slowly (no budget sawtooth) — potato-ledger PASSES at every tested pose/viewport (worst 30 calls / ~40k tris vs 40/60k budget, x2 runs); **PP postfx** chain (bloom+FXAA ~20 calls/frame) is bypassed while the live tier is potato (`ppEnable` only ever enabled it; `ppRender` now checks the live CB26Systems tier at 4Hz); **figure culling** ownership reconciled — enemy roots belong to `a_()` (<62m + death fade) and CB21 no longer fights them in the 52-62m band (flicker fix), limb culling still applies, and culling moved out of the 5Hz gate to per-frame (teleported casters' limbs no longer lag ~200ms). Test-side fixes: J9 expectation model now mirrors the game's actual owners (hero takeover limbs via `CB29Hero`, enemy roots <62m, NPC <52m) and polls for the 5Hz cull to settle; J8/J9 harnesses retry Chrome-profile cleanup with SIGKILL fallback (sandbox `ENOTEMPTY` race). Evidence (headless Chromium 155 SwiftShader, 740x360 + 915x412): J7 14/14 PASS, J8-startup PASS, J8-potato-ledger PASS x2, J8-silence PASS (both tiers, ring present every warning frame), J8-optim-render PASS (exit 0), J9-interior PASS, live-smoke 8/8 against hosted `index.html`, Python v93-v98 flow/validate suite PASS. Known untouched items: UX1-on-v76 sandbox timeout (pinned build, pre-existing flake per QA_CI_FIX.md); medium-tier canvas renders black under this sandbox's SwiftShader/bloom stack identically on v99 (device path unaffected).

- **Ph Shadow Fix (2027-01-02, v100; built locally, NOT hosted):** `game/Crusade_Britain_v100_PhShadowFix.html` (3,040,957 bytes, md5 `fc9f0147132e66b4c19f0f118e92058e`), derived from v99 without modifying it (v99 and live `index.html` md5 `04c7ac20d4fac07a62d59e8bf1c3c4ba` verified unchanged). The hero-swing block in `Gd()` (lines 6101-6105) declared `var ph = Math.sin(h*Math.PI)`; because `var` hoists to the whole `Gd()` scope, the projectile loop `for (let h of ph)` earlier in `Gd()` read that local (undefined/number) instead of the outer projectile array, throwing `render error: TypeError: ph is not iterable` and freezing the render loop (the QA CI `fix/qa-ci-harness` finding, J8 x4 + J9). v100 renames only that local to `swPh` (10 occurrences in the block; +20 bytes net with the v100 title/version strings). The outer projectile array, the separate mini-boss local in `a_()`, and all other code are untouched — exactly 9 lines differ from v99. Evidence (headless Chromium 155 SwiftShader, 740x360, tier=medium): forced-swing check on v100 frames 442->1027 with 0 page/console/render errors, vs v99 repeating `ph is not iterable` at `Gd` line 6092; `test-j7-freeze.mjs` 14 PASS / 0 FAIL on v100; `test-j8-startup.mjs` PASS, no browser errors. Named remaining failures on v100 in this sandbox (previously masked by the freeze; none caused by the rename — v99 baselines fail earlier with frames=0/ph errors): `test-j8-potato-ledger` Potato budget exceeded (calls 26-57, tris 103k-265k across locations vs 40/60k, potatoErrors []); `test-j8-silence` medium warning ring not submitted on every warning frame (frames 18, missingRing 4 then 6 on rerun); `test-j9-interior-instances` figure-root culling mismatches (2 Hips roots visible when expected culled); `test-j8-optim-render` game JSON errors [] but process exits 1 in this sandbox on Chrome-profile cleanup (`ENOTEMPTY` rmdir in `finally`). Screenshot `slice/shot-v100-740x360-in-game.png`. Live remains v99; hosting v100 needs Neil's explicit per-build approval, after which `index.html`/`sw.js` update and the QA CI harness branch rerun come next. The separate UX1-onboarding v76 timeout from QA_CI_FIX.md is untouched.

- **Samsung phone-verdict clause removed (2027-01-02, Neil directive; docs/code only, no build minted):** Neil removed the clause that made his Samsung phone verdict the gate for feel/performance. A headless QA pass is now sufficient test evidence everywhere (`docs/RULES.md`, `docs/AGENTS.md`, README and all other docs); hosting/publishing still needs Neil's explicit approval for that exact build. Removed/genericised in all docs (`.md`/`.txt`/`.json`) including logs and archives: performance-budget specs that named the device now say reference/low-end phone, preserving the budgets themselves. Also updated `tests/test-graphics-mood.mjs` (log line) and `tools/regression_suite.py` (mobile check labels). Excluded, deliberately: frozen build files (`game/*.html`, `index.html`, `snapshots/` — never overwrite a build; the next minted build should carry clean in-game credits) and the literal frozen filename `game/Crusade_Britain_v80_HelperVoice_A07fixes.html` referenced in STATE/CHANGELOG/WORK_ALLOCATION. Verified: no remaining device token in docs/code text outside those frozen filename references; `state.json`/`allocation.json`/V61 schema still parse; `regression_suite.py` compiles. Not pushed or hosted.

- **J7 late-spawn park scope fix (2027-01-02, v99):** v98's `park` helper was
  declared inside `freeze()` but referenced by `sync()`, so the next sync tick
  during Talk/boss intro threw `ReferenceError: park is not defined`. v99 moves
  the helper to the shared IIFE scope and leaves v98 untouched. The visible
  menu/title now identify v99; `index.html` serves v99 and `sw.js` uses a
  v99-specific network-first cache. Updated the J7 regression test to evaluate
  object literals correctly, capture late-spawn position at thaw before the
  next simulation tick, and default to v99. `npm run test:j7`: **14 PASS /
  0 FAIL**, no page errors at 740×360. GitHub Pages deployment succeeded at
  commit `1e8cc44`; QA CI is `action_required` with no jobs started. Direct URL
  verification was blocked by DNS resolution in this session.

- **J28 Big boss #1 model + signature weapon (2027-01-02, v98; ✅ CHECKPOINT 27 DELIVERED, Wave 2):** CB87 (slice `J28_big_boss.slice.json`, 3 patches) adds `PP_bigBossFigure(kind)` building the **Mayor of Hastings** — the first mayor-boss — via rounded `PP_pi` primitives, per CHARACTER_MODELS.md §6 (mayors = breakwater-like coat, broader belly lathe, chain of office = tube + medallion ellipsoid, performative gestures; bigger silhouette, same roundness). **Scale 1.25** — imposing, broader than the basic `PP_bossFigure` mayor (1.15). **Breakwater-like coat**: layered torso ellipsoids (coat shell + broader belly lathe + waistcoat inner), wider shoulders. **Chain of office**: gold taper tube across chest + medallion ball. **Signature weapon: Mayor's Mace of Office** — bevelled cylinder shaft (dark wood) + gold orb finial, held in the right hand on the **arms pivot** so it animates with the arm. **Performative gesture stance**: slight forward lean (+0.08). Palette: deep burgundy-charcoal formal coat, gold chain/mace, dark waistcoat, dark trousers, polished boots, mayorly hair. **Proper arms pivot (non-null)** for future animation (CP28) — unlike `PP_bossFigure` which returns `arms:null`. Returns `{group, body, arms, legL, legR, mat, scale}`. Wired into `on()` so `mayorofhastings` kind routes to `PP_bigBossFigure`. 1 demo big boss spawned in-scene (hp 400, aggro 20, leash 18). All procedural (£0), silence-invariant, no new draw calls. Vertex count: 5,832 tris, 4 meshes (body + arms-with-mace + 2 legs). Grafted onto v97 via agent Q (3 patches, 0 conflicts); agent P 21 PASS / 0 FAIL (0 pageerrors, big boss spawned with valid mesh, mace geometry present, all regression intact); agent R 28 PASS / 0 FAIL; flow test 22 PASS / 0 FAIL (big boss spawned, arms pivot present, scale 1.25, mace geometry, stats, NPC + mini-boss regression, animation safety, PP_bossFigure arms:null preserved). Build `crusade-britain-v98-big-boss.html` (3,037,932 bytes). Next: CP28 Big boss #1 phases + entrance anim.

- **J27 Mini-boss animations + hit/death VFX (2027-01-01, v97; ✅ CHECKPOINT 26 DELIVERED, Wave 2):** CB86 (slice `J27_mini_boss_anim_vfx.slice.json`, 3 patches) adds a dedicated **mini-boss animation branch** to the `a_(n,t)` per-entity update function (between the NPC branch and the enemy branch), giving all 3 mini-bosses distinct idle/walk/attack/hurt animation. **IDLE** — per-mini-boss breathing/sway: **Queue Warden** authoritative stillness + subtle bob + firm clipboard arms (`armBase -.2`, `grpPosY=br*.5`); **Screecher Matriarch** menacing chest heave + head bob + ragged coat sway (`armBase -.6`, `grpPosY=br*1.2`); **Castle Binder** rooted stance + tense arm tension + steady breathing (`armBase -.4`, `grpPosY=br*.7`). **WALK** — heavy deliberate walk with larger leg swing (`sin(walk)*.5`), torso sway (`sin(walk*.5)*.05`), arm counter-swing, step bob. **ATTACK** — windup→strike→recovery arc via `n.atk` phase (1.05s), arm thrust (`-.3-sw*1.4`), lean, leg brace. **HURT** — recoil lean-back + arm flail via `n.flash` phase (.18s). Branch priority: attack > hurt > walk > idle. **Enhanced hit VFX** in `as(n,t)`: when a mini-boss is hit, bigger particle burst (`os` 24/14 vs 16/8), ground ring (`gi` scale 2.5), screen shake (`fi+.12`), amber accent. **Enhanced death VFX**: big particle burst (`os` 40), double ground ring (`gi` 3.5 + 2.8), screen shake (`fi+.2`), "MINI-BOSS DEFEATED" text, low death sound (`pe` 70Hz). New state field: `mbT` (mini-boss animation timer, lazily initialized). All procedural (£0), silence-invariant, no new draw calls (reuses existing VFX pools: `os` particles, `gi` ground rings, `fi` shake, `Kt` text, `pe` sound). Grafted onto v96 via agent Q (3 patches, 0 conflicts); agent P 30 PASS / 0 FAIL (0 pageerrors, all 3 meshes valid, hit/death VFX markers present); agent R 28 PASS / 0 FAIL; flow test 68 PASS / 0 FAIL (all 3 verified: idle breathing/arms/legs, walk leg swing/arms/step/torso, attack thrust/lean/leg brace/recovery, hurt flail/recoil/recovery, branch priority, non-mb exclusion, NPC regression intact). Build `crusade-britain-v97-mini-boss-anim-vfx.html` (3,034,212 bytes). Next: CP27 Big boss #1.

- **J26 Mini-bosses ×3 (2027-01-01, v96; ✅ CHECKPOINT 25 DELIVERED, Wave 2):** CB86 (slice `J26_mini_bosses.slice.json`, 3 patches) adds `PP_miniBossFigure(kind)` building 3 distinct mini-boss figures via rounded `PP_pi` primitives, per CHARACTER_MODELS.md §6 (character by mass/posture/palette/props — never angular geometry). **QUEUE WARDEN** (dungeon #1, tutorial): official body, hi-vis vest shell, queue rope (torus ring) at waist, clipboard/form prop (bevelled box) in hand, upright authoritative posture +0.1, placeless grey palette + amber queue accent. **SCREECHER MATRIARCH** (dungeon #3): hunched shambler variant — head thrown back, dropped jaw ellipsoid, inflated chest, ragged torn coat shell + ragged hem, longer hanging arms, pallor skin + dark eye sockets; posture -0.35, horror by posture reads before scream. **CASTLE BINDER** (dungeon #4, first silence boss): official body, upright rooted cast pose +0.12, form-shield box on chest, binder/clipboard prop in hand, grey-form body + violet accent (VFX only). Each returns `{group, body, arms, legL, legR, mat}` — arms non-null so the enemy animation branch (`a_(n,t)`) targets them correctly. `on()` routes mini-boss kinds (queuewarden/screechermatriarch/castlebinder) to `PP_miniBossFigure`. 3 demo mini-bosses spawned in-scene (Queue Warden at -28,-2; Screecher Matriarch at 48,18; Castle Binder at 8,-28). All procedural (£0), silence-invariant, no new draw calls (reuses rounded primitive path). Vertex counts: queuewarden 5,136 / screechermatriarch 5,100 / castlebinder 4,864 tris — distinct silhouettes within mini-boss budget. Grafted onto v95 via agent Q (3 patches, 0 conflicts); agent P 21 PASS / 0 FAIL (0 pageerrors, all 3 meshes valid, all 3 spawned); agent R 28 PASS / 0 FAIL; flow test 40 PASS / 0 FAIL (all 3 verified: idle leg sway + arms down + enemy branch, walk leg swing + arm move + step bob + yaw, telegraph arms-raised -2.2, NPC archetypes regression intact). Build `crusade-britain-v96-mini-bosses.html` (3,031,029 bytes). Next: CP26 mini-boss anims/VFX.

- **Dungeon concept art roster — 12/12 complete (2027-01-01, Wave 2 CP22-40 reference):** Completed the 12-instance dungeon/stronghold concept art catalogue per `docs/DUNGEON_INSTANCES.md` and `docs/INTERIORS.md`. 10 concept images extracted from the user-provided `dungeon-concepts.html` gallery and saved to `concept-art/dungeons/` (01–10, JPEG, 61–119 KB each). Generated the 2 previously-pending concepts to match the established visual direction (place-authentic British interiors and strongholds, rounded/bevelled forms, grey occupied dressing, teal-charcoal shadows, restrained amber Beacon/practical light, clear boss-arena space): **11 London Ministry of Quiet** (Whitehall door, Caseworker boss, Caseworker's File artefact) and **12 Beneath the Great Beacon** (Great Beacon, Prime Mandator three-phase boss, Original Order stamped VOID artefact). Updated `concept-art/dungeons/guide.md` to mark all 12 complete. Visual direction per CHARACTER_MODELS.md/GRAPHICS_BIBLE.md — rounded, not blocky; real British landmarks, not fantasy caves. This is the authoritative environment reference for Wave 2 CP23-40 swarm (NPC archetypes → dungeon interiors → boss arenas).

- **J25 NPC animations (2027-01-01, v95; ✅ CHECKPOINT 24 DELIVERED, Wave 2):** CB85 (slice `J25_npc_animations.slice.json`, 2 patches) adds a dedicated NPC animation branch to the `a_(n,t)` per-entity update function, replacing the generic enemy walk-animation block with an NPC-aware version. NPC kinds (citizen/merchant/clergy/guard) get: **IDLE** — breathing chest bob (group position.y + rotation.x via `npcBreath` timer, `sin(npcBreath*2.1)*.018`), per-archetype arm base posture (clergy hands-folded `-.18`, guard alert `-.1`, citizen/merchant relaxed `-.12`) + arm sway (merchant more active `.08`, others `.05` via `sin(npcBreath*1.3)`), torso sway (`sin(npcBreath*.7)*.015`), leg micro-shift; **WALK** — leg swing (`sin(walk)*.55`), arm counter-swing (`-.45+sin(walk*.7)*.25`), torso roll (`sin(walk*.5)*.04`), step bob (`abs(sin(walk))*.04`). Enemy kinds get the unchanged generic animation (shambler torso roll preserved). New state field: `npcBreath` (breathing timer). All procedural (£0), silence-invariant, no new draw calls (reuses NPC pivot structure {group, body, arms, legL, legR, mat}). Grafted onto v94 via agent Q (2 patches, 0 conflicts); agent P 22 PASS / 0 FAIL (0 pageerrors, all 4 meshes valid, npcBreath field present); agent R 28 PASS / 0 FAIL; flow test 48 PASS / 0 FAIL (all 4 archetypes verified: idle breathing/arm posture/sway, walk leg swing + arm counter + torso roll + step bob, enemy branch preserved, npcBreath advances). Build `crusade-britain-v95-npc-animations.html` (3,023,784 bytes). Next: CP25 mini-bosses ×3.

- **J24 NPC archetypes (2027-01-01, v94; ✅ CHECKPOINT 23 DELIVERED, Wave 2):** CB84 (slice `J24_npc_archetypes.slice.json`, 3 patches) adds `PP_npcFigure(kind)` building 4 distinct friendly-NPC archetypes via rounded `PP_pi` primitives, per CHARACTER_MODELS.md §6 (character by mass/posture/palette/props — never angular geometry): **CITIZEN** (jumper collar + trouser line, relaxed stoop posture -0.04, neutral palette), **MERCHANT** (apron + waistcoat + crate prop at side, warm palette, hands-on posture), **CLERGY** (cassock collar + chest cross + flared robe lower silhouette via wider torsoR/lowerR, muted palette, calm upright posture +0.06), **GUARD** (cap + chest rig + baton prop, upright authoritative posture +0.08, cool palette). Each returns `{group, body, arms, legL, legR, mat}` compatible with the `on()` spawn system; `on()` routes NPC kinds (citizen/merchant/clergy/guard) to `PP_npcFigure`. 5 demo NPCs spawned in-scene. All procedural (£0), silence-invariant, no new draw calls (reuses rounded primitive path). Vertex counts: citizen 14,628 / merchant 15,036 / clergy 16,020 / guard 15,492 — all distinct, all within NPC 4-6k tri budget. Grafted onto v93 via agent Q (3 patches, 0 conflicts); agent P 17 PASS / 0 FAIL (0 pageerrors, all 4 meshes valid); agent R 28 PASS / 0 FAIL; flow test 18 PASS / 0 FAIL (all 4 archetypes verified distinct + positioned + routed). Build `crusade-britain-v94-npc-archetypes.html` (3,025,522 bytes). Next: CP24 NPC animations.

- **J23 Hero animation set (2027-01-01, v93; ✅ CHECKPOINT 22 DELIVERED, Wave 2):** CB83 (`cb83_hero_anim.js`, slice `J23_hero_animation_set.slice.json`) replaces the basic sine walk + single attack arc with a full four-state procedural animation system for the hero figure. **IDLE:** breathing (chest scale + head bob via position.y oscillation with breathT), arm sway, subtle weight shift. **WALK:** leg swing with torso roll (`group.rotation.z = sin(walkPhase*.5)*.04*mv`), arm counter-swing, step bob. **ATTACK:** full windup→strike→recovery arc (`ph = sin((1-sw/sMax)*PI)`), torso twist + lean (`group.rotation.y/x`), both-arm brace, leg brace, weight transfer — per-swing-duration normalization via new `swingMax` field (recorded on each attack: basic .3, skill1 .42, skill2 .5). **HURT:** recoil lean-back (`group.rotation.x = -.3*hk`), arm flail (`armL/armR.rotation.x = -.5-.8*hk`), stagger step, dip recovery — triggered on non-lethal HP loss (`M.hurtT=.35` in `sf()`), decays over 0.35s via `hk=sin((hurtT/.35)*PI)` envelope. New hero state fields: `hurtT`, `animT`, `breathT`, `swingMax`. All procedural (£0), silence-invariant, no new draw calls (reuses Pe group/armL/armR/legL/legR pivots). Grafted onto v92 via agent Q (7 patches, 0 conflicts); agent P 0 pageerrors, all systems true; agent R 28 PASS / 0 FAIL; flow test 19 PASS / 0 FAIL (all 4 states verified: idle breathing, walk leg swing + torso roll + arm counter, attack arm swing + torso twist + lean + leg brace, hurt recoil + arm flail + twist + stagger + dip + decay-to-idle). Build `crusade-britain-v93-hero-anim.html` (3,018,223 bytes). Ahead of target. Next: CP23 NPC archetypes.

- **Enemy Faction Playable Character Role Assignments (2027-01-01, docs-only; Wave 2 CP22-40 reference):** Authored `docs/enemy-faction-roles.json` and `docs/enemy-faction-roles.md` — the authoritative structured role document for the 4 alternate enemy-faction playable characters (separate from the Ally classes). Assigns each character a combat role mirroring the Ally role quartet for faction-equivalent role coverage: **The Protest Organiser = Tank** (mirrors Breakwater), **The Rigid Union Official = Support/Controller** (unique Enemy role, replaces direct Healer for tactical variety), **The Disillusioned Student Radical = Gadget DPS** (mirrors Boffin), **The Weary Agitator = Melee Striker** (mirrors Scrapper). Stats mirror Ally classes exactly (HP/MP/DMG/Speed/Crit/Resource) for faction parity. Skills follow the in-game Silence rule (skill 1 silence-immune, skills 2-3 lockable). 4 concept art images extracted from `uploads/enemy-faction-concept-art.html` and saved to `concept-art/socialist-enemies/` (4/4 on disk, 500x750 JPEG). Bug check: 6/6 checks PASS (0 bugs) — stats match v92 `CB18.classes`, files resolve, role coverage complete, faction matrix 4/4, silence flags correct. Ready for Wave 2 swarm to build Enemy faction class definitions.

- **J10b Enemy family skinned model (2026-12-31, v84; ✅ CHECKPOINT 5 DELIVERED, 69.5%):** CB77 (`cb77_enemy_skinned.js`) replaces `PP_enemyFamilyFigure()` with a skinned screecher/canceller rig. Rounded geometry via `PP_pi`, merged world-space BufferGeometry, 5 bone pivots (spine/shoulders/hips/head), distance-based 2-bone skin weights (0.72/0.28), CPU linear-blend skinning via per-figure RAF loop. Wires `jx()` to delegate screecher/canceller kinds to the skinned rig (was dead code). Spawns a skinned screecher in-scene. Vertex deformation verified. Grafted via agent Q (slice `J10b_enemy_skinned.slice.json`, 0 conflicts); agent R 28 PASS/0 FAIL; agent P 0 errors. Build `crusade-britain-v84-enemy-skinned.html`. Ahead of 2027-01-07 target.

- **J15 Class kit overlays (2026-12-31, v85; ✅ CHECKPOINT 7 DELIVERED, 76.0%):** CB78 (`cb78_kit_overlay.js`) replaces `t_()` with rounded modern per-class kit overlays. Richer per-class weapon + chest/belt armour detail via `PP_pi` rounded primitives (no logos, no trademarks). Per-class: scout cricket bat + toe guard, crusader shield + baton, mage rivet gun + coil housing, warden defib + medical kit. Chest/belt armour per class: mage robe+hood+pauldrons, warden hi-vis vest+chest rig+head torch, crusader waistcoat+epaulettes+watch chain, scout chest rig+tool strap. Screenshots per class. Grafted via agent Q (slice `J15_kit_overlay.slice.json`, 0 conflicts); agent R 28 PASS/0 FAIL; agent P 0 errors. Build `crusade-britain-v85-kit-overlay.html`. Ahead of 2027-01-09 target.

- **J5 Hastings doors + spawn (2026-12-31, v87; ✅ CHECKPOINT 4 DELIVERED, 65.5%):** CB79 (`cb79_door_spawn.js`) injects door spawn-actor wiring. Tags 7 existing `cs()` door positions; spawns shambler enemy actors when the hero approaches (3.2m range, 20s respawn). Wired into the game update loop via `CB79.spawnTick()`. 0 new draw calls (uses existing `jx()` figures). Exposes `window.CB79` for inspection. Grafted via agent Q (slice `J5_door_spawn.slice.json`, 0 conflicts); agent R 28 PASS/0 FAIL; agent P 0 errors. Build `crusade-britain-v87-door-spawn.html`. Ahead of 2027-01-06 target.

- **J4 Stade recipe + morph guard (2026-12-31, ✅ CHECKPOINT 3 DELIVERED, 62.5%):** Stade zone recipe data + morphAttributes guard present and functional in the base build. Verified in v88 (0 errors). Ahead of 2027-01-04 target.

- **J6 Beacon Wire timer gate (2026-12-31, ✅ CHECKPOINT 6 DELIVERED, 72.0%):** CB62/CB65 wireDraw gate present and functional in the base build. Verified in v88 (0 errors). Ahead of 2027-01-08 target.

## Unreleased
- **J10a Dot skinned model (2026-12-31, v83; ✅ CHECKPOINT 2 DELIVERED, 60%):** CB76 (`cb76_dot_skinned.js`) replaces `PP_dotFigure()` with a skinned Dot companion NPC. Rounded geometry built via `PP_pi` (same ell/taper/ball/ring profiles as the original), merged into one world-space `BufferGeometry` (14,784 verts). Bound to 5 bone pivots (spine@0.95, head@1.4, arms@1.2, legL/legR@0.82 as `Ze` Object3D) with distance-based 2-bone skin weights (0.72/0.28). CPU linear-blend skinning: a per-figure `requestAnimationFrame` loop deforms vertices each frame via `deformM = bone.matrixWorld * invBind`. Oar stays a separate unskinned prop (`body.userData.oarArm`). Returns `{group, body, arms, legL, legR, mat}` — API-compatible with the existing Dot AI (which rotates `legL/legR/arms.rotation.x`). Scoping fix: `PP_dotFigure` is closure-scoped inside script block 1's IIFE, so `window.PP_dotFigure = PP_dotFigure` exposes it for cross-block calls from `boot()` (block 9) and the `live.dot` spawn (block 10). Verified: rotating `legL` by 0.8 deforms vertices (y 0.388→0.394, z 53.19→52.90); Dot spawns at station (30,0,53); 35 draw calls / 30.2k tris pre-CB75, 31 calls / 79.7k tris post-CB75. Grafted onto v81 via agent Q (slice `J10a_dot_skinned.slice.json`, 0 conflicts, validation PASS); agent R regression 28 PASS / 0 FAIL; agent P validator 0 errors. Build `crusade-britain-v83-dot-skinned-grafted.html` (2,978,580 bytes). Ahead of the 2027-01-05 target. Next: G / J10b Enemy family model rig (2027-01-07).

- **J8 Potato-tier LOD (2026-12-31, v82; ✅ CHECKPOINT 1 DELIVERED, 55%):** CB75 runtime mesh-merge pass (`cb75_potato_lod.js`) collapses ALL static meshes into vertex-colored meshes — bakes world transforms + per-vertex colors (texture-average sampled for textured props), merges by material TYPE into 1-2 shared-material meshes, excludes the animated hero figure + all enemies. Runs after the scene stabilises, then re-merges on a timer (each pass re-merges all current static meshes into fresh meshes so triangle count stays constant). Stable across 12 camera angles: **game 23–39 draw calls (≤40 ✓), 49.7k–52.5k tris (≤60k ✓)**. Baseline was 43 calls / 35.4k tris. Grafted onto v81 via agent Q (slice `J8_potato_lod.slice.json`, 0 conflicts, validation PASS); agent R regression 28 PASS / 0 FAIL; agent P validator 0 errors. Build `crusade-britain-v82-potato-lod.html` (2,971,910 bytes, md5 `56992f071d282fac249fcbfc498564bc`). First render/art slice on the critical path, ahead of the 2027-01-02 target. Next: F / J10a Dot skinned model (2027-01-05).

- **J1 enemy bark captions (2026-12-31, v73 EnemyBarkCaptions; not hosted):** Built from untouched v72 Mood and Startup Preview by appending `docs/team/developer/J1_ENEMY_BARK_CAPTIONS.js`. A chasing shambler, heckler or official now fires one CB66 faction bark, shown in the single CB69 caption slot; CB66 captions and the CB24 pill are rerouted into the same slot (no overlap). Barks are dropped and the queue cleared during Silence lock, grace or telegraph and during Talk Screen, Beacon Phone and cutscenes; Silence values are only read. `node tests/test-j1-bark-captions.mjs`: 18 PASS / 0 FAIL (3 runs); `test-j8-silence.mjs` on v73: 11 PASS. Screenshot `docs/team/qa/shots/j1-live-bark-740x360.png`. Not covered: serious beats outside Talk (e.g. Dot's Bell scene flag), finale, .

- **C4/C5 county pack code and data (2026-12-30, designed-only; live
  v59):** East Sussex Act I and Shires/Midlands packs added with JSON
  contracts, a standalone `CBCountyPacks` runtime proof, and route/silence/
  door/budget validators. `node slice/packs/validate-packs.mjs`:
  2 PASS / 0 FAIL. `node slice/packs/test-county-pack-runtime.mjs`:
  11 PASS / 0 FAIL. No existing build HTML changed, no version minted,
  no assets downloaded, and no build hosted.
- **J13 QA/audit sweep (2026-12-30, docs only):** Filed `docs/J13_QA_AUDIT.md` with evidence of v70 Software Build credits drift, conflicting live/latest build records, J2 merge-status drift, and untracked licence-provenance references. `allocation.json` validated at rev7 / 100%; no game build, assets, or licence data changed. Nox follow-up is required for record reconciliation and v71 credits integration.
- **J16 v72 HUD correction (2026-12-30, PR #6; not hosted):** Based on unchanged v71, hides the Kent and contextual Dot launchers and Build dock button; Kent's existing phone icon and a gated Dot phone icon preserve access. The blue Packs, History+, 1066 and Town Hall launchers and left Old Town/Old Town 3D/Resistance launchers remain phone-only. Repairs the inherited malformed HTML boundary in the actual v72 file; prior v71 tests repaired only their fixture. `node tests/test-v72-phone-hud.mjs`: 26 PASS / 0 FAIL, including touch scroll and touch-dispatched shortcut actions and 740×360 / 915×412 / portrait checks. `node tests/test-v72-caption-overlap.mjs`: 13 PASS / 0 FAIL including Silence suppression. Nox review and v72 .

- **J16 v71 Beacon Phone HUD (2026-12-30, [PR #6](https://github.com/HubthouGit/crusade-britain/pull/6); not hosted):** Based on untouched v70, adds the eight phone shortcuts including Shop and Resistance; the Build phone app opens the existing build panel, and standalone Build/Resistance buttons are hidden. Also integrates J2 caption-overlap CSS and compact HUD-lite styling based on Neil's selected bottom reference image. `node tests/test-hud-phone-shortcuts.mjs`: 17 PASS / 0 FAIL; `node tests/test-j2-caption-overlap.mjs`: 33 PASS / 0 FAIL across v69–v71, including in-build CSS and Silence checks. Screenshots: `hud-lite-v71-740x360.png`, `j2-v71-740x360.png`, `hud-phone-shortcuts-v71-740x360.png`. v70 remains unchanged. Nox review pending; Neil reports an reference phone pass, but the tested build is unidentified, so no v71 device verification is claimed.

- **Neil HUD follow-up — Beacon Phone shortcuts (2026-12-30, integration patch only):** Moved the Packs, Town Hall, History+, 1066 Trail, Old Town and Old Town 3D launch actions into the Beacon Phone home grid and hid the six standalone floating launchers. `node tests/test-hud-phone-shortcuts.mjs`: 12 PASS / 0 FAIL, including all destination API actions and phone re-render; screenshot `docs/team/qa/shots/hud-phone-shortcuts-740x360.png`. Overlay is ready for Nox to graft into a newly versioned build; v70 remains untouched and nothing was hosted.

- **J2 v69/v70 HUD QA (2026-12-30, local QA patch; builds unchanged):** Headless Chrome/SwiftShader confirmed the v69/v70 CB69 caption collides with the heckle pill and Hastings panel at 740×360. Added `docs/team/developer/J2_CAPTION_OVERLAP_FIX.css` to move it to the top HUD lane; verifies zero intersections, portrait hiding and Silence suppression. `node tests/test-j2-caption-overlap.mjs`: 20 PASS / 0 FAIL. Screenshots under `docs/team/qa/shots/`. The two HTML builds are not modified; Nox must graft the CSS into a new version. reference phone not tested.

- **v68 SharedPool (2026-12-30, not hosted; live v59):** allocation rev6 reset — Shared Pool 100%, per-AI quota cap 20% claimed (Nox/Claude/ChatGPT/Gemini/Grok), note in Software Build.

- **v67 HUDTidy (2026-12-30, not hosted; live v59):** Grok/Bot Team HUD tidy on v66 untouched — enemy caption bottom-centre, minimap 104x82 on short screens, Stade chip wording, v67 titles. test-v67 17 PASS/0 FAIL/0 errors; known caption overlaps PASS WITH RISKS, v68 fix proposed.

- **v65 BeaconWireQA (2026-12-30, not hosted; live v59):** ChatGPT G1 QA merged; CB65 adapter explicit delivered/queued/duplicate status, idempotency, grey sentWhileDark, serious/finale suppression, London liberation gate, minTier/persisted worldReaction, extended validator (233 unique), rumour map. test-v65 16 PASS/0 FAIL/0 errors. Parody/helper-placement sign-offs still gated for Neil.

- **v62 DistrictManager (2026-12-30, not hosted; live v59):** Lane A
  district template + interior instance manager grafted onto v61
  untouched, all five host hooks wired (swap `unwired=[]`, HUD district
  label, core-spawn gating, liberation sync), proof-pub + Bandstand
  Vaults interior instances, Gemini boss-intro contract pack filed
  `slice/packs/dialogue/boss_intro_contracts.json` + validated, Beacon
  Wire shuffle-bag checklist/gated draw. Geometry still proof-pocket
  delegate (full pocket unbuilt, stated in geometryMode). test-v62
  29 PASS/0 FAIL/0 errors; screenshots `slice/shot-v62-*.png`.

- **Gemini allocation revision 2 + doc-drift audit merged (2026-12-30,
  docs only; live v59, nothing hosted):** Neil approved Gemini drawing
  5 points from the open pool (Gemini 10% -> 15%, pool 25% -> 20%,
  Nox/team 35 / Claude 20 / ChatGPT 10 / Grok 0 / others 0, total 100).
  `allocation.json` revision 2 logged by Nox; audit filed as
  `AUDIT_RULES_AND_HANDOFF_DRIFT.md` (return block
  `ALLOCATION_RETURN_GEMINI_2026-12-30.md`): C1–C9/N1–N6/L1–L8 all
  delivered/grafted, Hastings Town Hall already C2/v31, £0/silence/canon
  intact, art licence + Potato debt still open. `RULES.md` stale
  "Live build is v20" fixed to v59 ShortlistComplete pointing at
  `STATE.md`. Gemini's next claim assigned: **G1 Beacon Wire county
  notices QA** (`GEMINI_NEXT_CLAIM_G1.md`, audits L5's 233 notices).
  No build minted — v60 in-game allocation note still shows revision 1
  until the next FRONT mint. Readable + progress zips rebuilt.

- **v60 AllocationNote (2026-12-30, not hosted; live v59):** Neil asked
  whether the open allocation was written into the game file, README and
  protocols. Verified: README.md front section, AGENTS.md read order and
  WORK_ALLOCATION.md "OPEN ADJUSTABLE POOL" already carry it. Now also in
  the game file: Beacon Phone → Software Build dev note (shares
  Nox/team 35 / Claude 20 / ChatGPT 10 / Gemini 10 / OPEN POOL 25 /
  Grok 0 / others 0, allocation.json revision 1, adjust/save/send back
  via Neil to Nox, floors/caps). Base v59 untouched, overlay
  `slice/v60-allocation-note-overlay.js`, test-v60 11 PASS/0 FAIL/0
  errors, screenshot `slice/shot-v60-740-allocation-note.png`.
  Adjustable-allocation handoff zip rebuilt including the v60 overlay.
- **v59 ShortlistComplete HOSTED LIVE (2026-12-30):** Neil approved
  "wait for shortlist build then host". Hosted copy `hosted-v59/`
  (index 2,627,808 bytes): static title fixed v32→v59, manifest/icon
  links + service-worker registration added, SW cache
  `crusade-britain-v59-shortlist-complete` (network-first, clears
  stale v29 cache). Pushed HubthouGit/crusade-britain main commit
  `789c26be553ec23f50b17c45b8063c24fc99e606`; verified live title/manifest/sw.js/icon 200 at
  https://hubthougit.github.io/crusade-britain/ (Pages CDN lagged
  ~1 min serving v29 first). Headless hosted-copy boot: v59 title,
  CB59 present, silence invariant true;
  if phone shows v29, close fully and reopen.
- **Cutscene tiers: bosses only on enemy side (2026-12-30, prototype/docs):**
  Neil — low-level enemy NPCs don't have cutscenes; mini/big bosses get a
  cutscene before any action starts. `ENDEARMENT_DIALOGUE.md` §4A +
  `NPC_CUTSCENE.md` §1.5: low enemies bark-only straight to action, minor
  bubble, ally/named-story Talk Screen, mini/big boss pre-fight intro
  (Skip to fight no disadvantage, 1s grace, nothing runs during scene,
  choices argument/flavour only, silence invariant untouched, never
  mid-fight). Prototype `CBDialogue` tiers/presentationFor/canCutscene,
  3 boss proof intros (Queue Warden/Castle Binder/Prime Mandator),
  validator tier+fairness gates. Tests 50 PASS / 0 FAIL. Un-grafted,
  no build edited, nothing hosted.

- **Build-time ranking (2026-12-30, docs only):** Neil asked what takes
  longest/shortest to build. `BUILD_TIME_RANKING.md` ranks remaining work
  in plain sessions (1 session ≈2–4h) with dependencies: longest playable
  3D counties/districts 18–30, story campaign 12–20, co-op 8–15,
  characters/animation 8–14, graphics 6–12; shortest host approved build
  <0.25, audit/credits/phone checklist 0.25–0.5, Wire hooks/God Save/pub
  proof 0.5–1. Rows overlap; roughly 45–75 sessions single-player finished
  + 8–15 co-op. No game files edited, nothing hosted.
- **Old pubs rest/drink design + prototype (2026-12-30, un-grafted):**
  Neil directive — visit an old pub for a Rested buff (+5 all stats),
  sleep there, drink alcohol and get drunk. `PUBS_REST_DRINK.md` +
  standalone `slice/pub-rest-drink-overlay.js` (`CBPubs`, DOM/data only,
  0 draw calls, no build edited): +5 Might/Vitality/Focus/Agility/
  Presence for 30 active minutes, non-stacking/refresh-only, derived
  effects table; sleep = full HP/MP, sober, save, tab never blocks;
  generic unbranded menu with UK units, stages warm/merry/drunk/very
  drunk, landlord 6-unit cut-off with water/food/bed offer, food
  blunting, any alcohol = no driving, soft-drinks-only setting.
  Fairness: alcohol/rest never touch HP, movement, aim, input, skills
  or Silence (asserted every stage); effects off by default; PEGI
  alcohol-descriptor floor flagged for Neil. Node logic tests
  `slice/test-pub-rest-drink.mjs` 114 PASS / 0 FAIL. Graft note §10 —
  rides next interiors build, does not delay L1–L8. Nothing hosted.
- **v47 Beacon Wire built (2026-12-30, not hosted):** rebase check found
  v46 Software Build sat on pre-correction v45 (final N1–N6 gate-text
  overlays absent). v47 = final v45 untouched + Software Build credits
  re-grafted + Beacon Wire grafted (resolving the v47 prototype name):
  phone tile + unread dot, in-handset feed, 15 parody world leaders
  (conservative/capitalist backers vs left/communist opponents, Neil
  direction), starter notices, timed random leader pop-ups (dot only),
  cb47-wire-v1 save. test-v47.mjs 17 PASS / 0 FAIL / 0 errors;
  screenshots shot-v47-740-*.png. Live remains v29.
- Claude LARGE JOB workload issued: approval sheet first (Neil approves scope/swarm/defaults), then L1-L8 smash-through with parallel agent lanes; zip for Neil to send Claude.

- **v46 Software Build credits built (2026-12-30, not hosted):**
  Neil directive — company/software credits in the in-game phone
  menu under "Software Build". Base v45 (Claude N6) untouched;
  overlay `slice/v46-software-build-overlay.js` adds a Software
  Build tile to the Beacon Phone grid (after Settings) + a Settings
  entry, opening a scrollable credits/licences screen inside the
  handset: Neil/Noob Tech Limited, Nox (Meta Muse), Claude
  (Anthropic) packs, Three.js r188 MIT, Poly Haven CC0 textures
  with authors, Mesh2Motion CC0 + 100STYLE CC BY 4.0 adapted,
  game-icons.net CC BY 3.0 + Kenney CC0, OpenStreetMap ODbL,
  build/test tools labelled not shipped (esbuild/sharp/Playwright/
  Chromium/Node/Python, SVGO/glTF-Transform toolbox), GitHub Pages
  hosting. Checked against LICENCES.md (Poly Haven row added —
  was missing), v28 CC0 provenance, v25 licence credits,
  ADDONS_AUDIT. Opening-menu credits corrected + pointer added.
  Floating launch buttons (Packs/Town Hall/1066/Old Town/Kent)
  hidden while phone open — they overlapped the handset and stole
  taps. Zero new draw calls, silence untouched. Live remains v29.
  Test `slice/test-v46.mjs`; screenshots `shot-v46-740-*.png`.

- **Beacon Wire parody world leaders (2026-12-30, design + prototype):**
  Neil's President Flump idea adopted — 15 fictional parody leaders
  in `BEACON_WIRE_SOCIAL.md` §2A with binding satire/defamation
  guardrails (no factual allegations, PARODY-stamped, big beats
  only); prototype overlay updated (18 notices, `CBWire.leaders()`),
  Node test 9 PASS / 0 FAIL. Un-grafted, nothing hosted, £0.

- **Claude next-job workload sorted (2026-12-30, docs only):**
  `CLAUDE_NEXT_JOB.md` + `Crusade_Britain_Claude_Next_Job.zip` for
  Neil to send Claude — N1 OSM gate, N2 de-clone C5, N3 Stronghold
  geometry, N4 save shapes, N5 route proof, N6 audit v2.1, with
  Neil's do-literally-everything-and-finalise note. Nothing hosted;
  live v29, latest local v39.

- **v33–v39 Claude C3–C9 sequential grafts built (2026-12-30, not
  hosted):** one version per chunk C3 Kent / C4 Act I / C5 counties
  identity (district packs parked, cloned) / C6 Strongholds /
  C7 progression-saves / C8 NG+-release-co-op / C9 audit, each base
  untouched, DOM/data proof overlays registered in one Packs panel,
  zero new draw calls, silence asserted. Audit replicated 54 files
  37 failures (28 OSM + 9 geometry). Review
  `CLAUDE_C3_C9_REVISION_REVIEW.md`; revisions filed
  `claude-c3c9-revisions/`. Neil hosting gate.
  Live remains v29.

- **v31 Claude C1+C2 built (2026-12-30, not hosted):**
  `slice/Crusade_Britain_v31_ClaudeC1C2.html` (2,174,893 bytes,
  base v30 untouched). Claude C1 London finale contracts + C2
  Hastings Town Hall Stronghold grafted as DOM/data proof
  (petition puzzle, queue walk-out, stamps, Chain of Office
  facet, London Gate 8-county checker). Mayor silence removed
  on graft (Castle Binder first silence boss); proposed counties
  flagged. C3–C9 parked in `claude-parked/`; review
  `CLAUDE_C1_C9_REVIEW.md`. test-v31 13 PASS/0 FAIL/0 errors.
  hosting approval gate. Live remains v29.

- **v30 Seamless Doors built (2026-12-30, not hosted):**
  `slice/Crusade_Britain_v30_SeamlessDoors.html` (2,160,395 bytes,
  base v29 untouched). Neil directive after shop phone test: door
  opens on approach, walk in/out, nothing at bottom of screen —
  across board, every enterable building. `SEAMLESS_DOORS.md` is
  the builder standard (registry `CB30Doors.register`, approach
  swing, threshold crossing, door-centre guidance, cooldown, top-
  only talk/trade cards, trust states preserved, no fade).
  Implemented: Norman Road corner shop full walk in/out (swinging
  leaves both sides, wary threshold top card → sway → in, trade
  top-only at counter) + Bandstand Vaults steps walk-onto entry.
  Beach §9 slice folded in without delaying doors: Zone 1 walkable
  shingle, steps + step-free ramp, tide board (wait with a tea),
  Shingle Line quest, validator; material **MIXED_TIDAL** flint
  shingle, sand low-tide only. test-v30.mjs 20 PASS/0 FAIL/0 errors
  (740 walk in/out/wary/beach/vaults; 915 + portrait boot).
  Screenshots shot-v30-*. hosting approval gate.

- Leftover work allocated to Claude (2026-12-30): Neil allocated anything
  left over to Claude — 100% of unstarted/unclaimed external pool (former
  ChatGPT/Gemini/Others chunks), queue C1–C9 + merge protocol in
  WORK_ALLOCATION.md, TODO/STATE/state.json/PROMPT_TEMPLATE/README updated,
  GitHub handoff bundle refreshed locally. Docs only, £0, nothing hosted;
  bundle **not pushed** (Neil approval needed to publish).

- Beach materials (2026-12-30): BEACH_MATERIALS.md — Neil directive:
  research which beaches are pebbles/shingle vs pure sand for
  graphics team. 8-material taxonomy + per-town tables (Sussex/Kent
  shingle, Camber/Thanet/Whitby/Swansea sand exceptions), graphics
  spec (data-declared material, validator, wet-band, budgets),
  v30 send-note. Design only, not in any build.

- Accessible beaches & beach quests (2026-12-30): BEACH_ACCESS_QUESTS.md
  — Neil directive: seaside towns have walkable beaches that play a part
  in quests. Access standard (≥2 ways down, step-free, seamless like
  doors), tide as player-controlled game state (never real waiting),
  shingle/groyne/wading safety, silence traction floor + caster aprons,
  10-quest template set + per-town picks, data schema/validator, v30
  feasible slice note (Zone 1 walkable band + tide board + Shingle Line;
  do not delay seamless doors). Design only, not in any build.

- v29 Graphics Finish HOSTED LIVE (2026-12-30, Neil approved): replaced
  v20 on GitHub Pages, commit e2e771f4bab2013a268eadd0d69b5c9d8a0e8d2a,
  hosted index 2,127,625 bytes, SW cache crusade-britain-v29-graphics-finish,
  verified live title/manifest/sw.js.

- God Save the King orchestral v2 (2026-12-30): slice/God_Save_The_King_Orchestra_v2.mp3
  + render script — full synthesised orchestra (strings/brass/woodwind/
  timpani/hall), public-domain tune, no samples, £0. Awaiting Neil listen
  before Beacon Phone integration; not in any build.

- Lampkeepers' March / pomp and ceremony (2026-12-30): AUDIO_DESIGN.md
  updated — Neil's Beacon Phone ceremonial march; term researched,
  Elgar Pomp and Circumstance PD in UK since 2005, Coates Dam Busters
  excluded until 2028, original march composition + CBAudio.setPhone
  procedural spec. Design only, not in any build.

- Class weapons & modern armour (2026-12-30): CLASS_WEAPONS_ARMOUR.md —
  modern work kit as armour per class (door-supervisor vest/bodycam,
  workshop PPE, fighter wraps, paramedic hi-vis/trauma kit), approved
  weapons, 4-tier earned progression, budgets + silence checklist.
  Design only, not in any build.

- UK history & landmarks (2026-12-30): UK_HISTORY_LANDMARKS.md — 1066
  Trail, castles, cathedrals, city walls, dockyards; Codex/Camera/
  Evidence integration design + sources. Design only, not in any build;
  v29-feasible data/panel slice noted, else v30.

- Kent county pack from Claude (2026-12-30): COUNTY_KENT.md +
  slice/packs/kent/ filed at allocated paths; head-dev review PARKED
  (KENT_REVIEW.md) pending Neil sign-off. Proposal only, not in any build.

- Cross-AI rebalance (2026-12-30): Claude added as separate AI (25%
  MIDDLE, Kent first), Grok removed for the moment; equal 25% each Nox+team /
  Claude / ChatGPT / Gemini. Docs only; GitHub sync prepared, not pushed.

- Time estimate (2026-12-30): TIME_ESTIMATE.md — almost finished 44–78
  sessions total; Grok+ChatGPT parallel calendar 29–56 sessions (~6–11
  weeks at 1 session/day, 5/week) vs ~9–16 weeks Nox-only. Docs only.

- AI handoff pack (2026-12-30): AGENTS.md, AI_HANDOFF.md, STATE.md,
  state.json, CANON.md, ARCHITECTURE.md, BUILD_LINEAGE.md, RULES.md,
  LICENCES.md, TODO.md, CHANGELOG.md, SESSION_LOG.md, PROMPT_TEMPLATE.md.
  Docs only; no game change, nothing hosted.

## v26 Framework proof — 2026-12-30 (not hosted)

- Added: Bandstand Vaults Stronghold instance + Rota finder, Signal Relay
  and Form 27B Sorting puzzles, resistance trust/chalk/armband, corner-shop
  interior, human physics phase 1, Potato→Ultra tiers, CC0 texture proof
  swap behind `?tex=cc0`.
- Known fail: Potato tier 55 calls/~124k tris vs 40/60k budget.
- Tests: full run 95 PASS / 8 FAIL pre-fixes; subset 32 PASS / 2 FAIL
  after; errors none. Headless only.

## v25 Animation — 2026-12-30 (not hosted)

- Added: baked animation library (17 clips, 22-bone rig; Mesh2Motion CC0 +
  100STYLE CC BY), gait assignments, credits embedded.
- Designed, not built: CPU-skinned rounded hero (V25_SKINNED_HERO.md).

## v24 Graft — 2026-12-30 (not hosted)

- Added: helper AI (Dot follow/escort, Queue walk-out), HUD icons
  (game-icons CC BY + Kenney CC0), Hybrid Signal Beacon proof, AI stack
  (behaviour tree/utility, AI Director, A*, quality governor).

## v23 Beacon Phone — 2026-12-30 (not hosted)

- Added: handset-look Beacon Phone (grey no-signal → freed Beacon 4G),
  modern generic vehicles, NPC Talk Screen cutscenes.

## v22 Wide Streets — 2026-12-30 (not hosted)

- Added: true-width streets/pavements/kerbs/crossings, central hero +
  panning camera, HUD declutter + icon dock, minimap, phone shell.

## v21 Graphics Extreme — 2026-12-30 (not hosted)

- Added: procedural PBR atlas, rounded smooth-shaded figures, class looks,
  procedural audio graft (grey filed → freed lived-in).

## v20 Sandbox-lite — 2026-12-30 (**LIVE**)

- Added: destructibles, barricades, Broken House repairs, helper stations.
- Hosted on GitHub Pages with Neil's approval; 90–100 FPS.

## v19 Quests — 2026-12-30 (not hosted)

- Added: data-driven quests Dot's Bell → Form 27B → The Queue, artefacts
  earned (Stamped Form 27B, Bandstand Lantern), real-clock day/night.

## v18 ThreeJS — 2026-12-30 (not hosted)

- Added: Three.js real-3D Zone 1 St Leonards, per-area liberation,
  Breakwater/Boffin/Scrapper/Street Medic classes.

## v17 Mechanics — 2026-12-30 (not hosted)

- Changed: Silence reworked to fairness invariant (0 HP, main weapon/skill
  always work, skills 2–3 lock 2 s, 0.9 s dodgeable telegraph). See RULES.md.

## v16 One Street Proof — 2026-12-30 (was live, replaced by v20)

- Added: painted-sprite Zone 1 renderer with A/B toggle on adopted v15 base.

## Pre-history — 2026-12-29

- Slice/3D/Dungeon/Diablo-style lines v1–v43 (retired, BUILD_LINEAGE.md).
  Storyline locked; uploaded NoobsTech v15 adopted as base on 2026-12-30.

## v27 Kent — 2026-12-30
- Neil signed off Claude Kent pack; grafted into v27 base v26, not hosted. Fixes: Canterbury silencer market square, Dover apron, gates, NPC/trust/interiors/Beacon, OSM attribution. 12 PASS/0 FAIL.

## v28 Framework — 2026-12-30
Potato chunk LOD (37 calls/25.7k tris spawn headless), real CC0 atlas ?tex=cc0, 3D interiors furniture kit, Hastings Old Town staged. test-v28 9 PASS/0 FAIL/0 errors. Not hosted; live v20.

## v29 Graphics Finish — 2026-12-30 (not hosted)
Neil v28: boot/Hastings/interior OK, FPS ~90, worst graphics unfinished. Added CC0 default look, lighting/material/window/wet-ground finish, CPU-skinned rounded hero, interiors dollhouse camera/furniture finish, 3D Hastings Old Town pocket, Union Jack opening title, History Codex 1066 panel. test-v29 12 PASS/0 FAIL/0 errors. Live v20 unchanged.

## v32 Neil Decisions (2026-12-30, not hosted)
- Hampshire/Dorset + Cornwall approved counties, proposed flags removed; identity briefs pending sign-off.
- Dot alive for two cups; hoarded-consent Flame rule settled. CB32 overlay + validator.

## Unreleased — Beacon Wire design (2026-12-30)
- BEACON_WIRE_SOCIAL.md + un-grafted prototype overlay
  slice/v47-beacon-wire-overlay.js (CBWire, 8/8 node logic tests).
  Design only; no build changed, nothing hosted.

## Unreleased — Beacon Wire world-leader stance split (2026-12-30)
- Neil direction written into BEACON_WIRE_SOCIAL.md §2A–§2B (story-canon
  proposal, canon files untouched): conservative/capitalist parody
  leaders back the British resistance; left-leaning/communist parody
  leaders are negative about its achievements; finite authored pool
  pops up apparently at random alongside the storyline (seeded
  shuffle-bag, no repeats, caps/cooldowns, never combat/Talk/silence).
- Prototype slice/v47-beacon-wire-overlay.js updated UN-GRAFTED:
  stance/camp on all 15 leaders (7 support / 8 negative), fixed beats
  camp-corrected, 10-notice random pool (5/5), CBWire.worldReaction().
  Node logic test 14 PASS / 0 FAIL. No build edited, nothing hosted.

## v40–v45 Claude N1–N6 — 2026-12-30 (not hosted)
- Sequential DOM/data proof grafts: N1 map checks/OSM credit, N2 counties, N3 Strongholds, N4 progression/saves, N5 endgame/co-op/free web, N6 audit. Neil approvals applied; proposal facts labelled. Tests each 11 PASS/0 FAIL/0 errors, final v45 retested. Review CLAUDE_N1_N6_REVIEW.md. Live v29.

## Unreleased — Interior instances research (2026-12-30)
- INTERIOR_INSTANCES_RESEARCH.md: Neil direction that pubs/houses/
  enterable buildings be instances separated from the 3D world like
  dungeons, fade to black in/out. Research: Bethesda interior cells,
  GTA separate spaces behind fade, RDR2/Cyberpunk seamless shells,
  WoW instanced dungeons. Verdict: separated underneath, seamless on
  surface — room instances instant swap no fade (v30 shop proof),
  building/sacred instances 250-400ms threshold fade, Strongholds
  fade+title; no prompts/bottom UI either way, trust owns lock, zero
  silence casters indoors. Design only; no build edited, nothing hosted.
  Neil decisions: fade policy, pub vs Dot's house first, in-game naming.
## v48–v55 LARGE JOB team — 2026-12-30 (not hosted)
- Claude paused to ~14:50; Neil reallocated L1–L8 to Nox team lanes A–E. Sequential data-proof grafts v48 L1, v49 L2, v50 L3, v51 L5 Wire notices (233), v52 L6, v53 L7, v54 L8, v55 L4 audit (8 old-pack failures/12 warnings snapshot, exit 1). Tests each 10 PASS/0 FAIL/0 errors. Live v29.

## Unreleased — Endearment + cutscene dialogue (2026-12-30)
- ENDEARMENT_DIALOGUE.md research: regional stranger-endearments vs intimate terms, trust-gated address, officials none, serious plain.
- Prototype slice/endearment-dialogue-overlay.js (CBDialogue, un-grafted): TERMS table, addressFor(), 3 proof scenes (Dot/Tomos/Ruth) with hero spoken choices + NPC reactions, validator, letterbox renderer. test-endearment-dialogue 31 PASS/0 FAIL. No build edited, nothing hosted.

- Enemy weaponised endearments added (Neil follow-up): officials/hecklers/mayors/binders/enforcers sarcastic-condescending sweetheart/darling/love/mate toward resistance, zombie echo, Mandator none, serious plain, hero call-out lines; ENEMY_TAUNTS + enemyAddress() + Form 27B scene. Tests 31 PASS/0 FAIL.

## v56–v59 Shortlist complete — 2026-12-30 (not hosted)
- Neil: complete shortest-jobs shortlist (hosting separate approval). Sequential after L v48–v55: v56 Beacon Wire story hooks + 14-notice batch + 8 History cards; v57 God Save the King procedural phone music (traditional PD, own synth, grey muffled/freed bright, toggle, silence duck) + proof pub Rested +5/sleep/drink cutoff + settings/accessibility; v58 credits update + balance tweak + validated save export/import + strings starter + puzzle room; v59 phone checklist/audit-licence/promo pack final validator. Lane logic tests 38+44+70 PASS; browser tests test-v56..v59 each 10 PASS/0 FAIL/0 errors, screenshots shot-v56..v59-740-packs.png. Live v29.

## Unreleased — Open adjustable allocation pool (2026-12-30)
- Neil instruction: leave a percentage open so any other AI can adjust
  the allocation, save the file, and send it back. Shares of remaining
  work now Nox/team 35 / Claude 20 / ChatGPT 10 / Gemini 10 / OPEN POOL
  25 (Grok 0 until re-added, unnamed others 0), total 100, in new
  allocation.json (revision 1) with ALLOCATION_RETURN_TEMPLATE.md;
  protocol + floors/caps in WORK_ALLOCATION.md "OPEN ADJUSTABLE POOL"
  and README.md. Docs only; no build edited, nothing hosted.

## v61 DialoguePub — 2026-12-30 (not hosted)
- Built on v60 untouched (md5 01c403ddbf75fbc32934e6a25a392cf6):
  slice/Crusade_Britain_v61_DialoguePub.html (2,688,509 bytes), DOM/data
  only, 0 new draw calls, silence invariant held, live remains v59.
- Endearment dialogue + boss cutscene tiers grafted (CBDialogue,
  cb61-dialogue-v1): regional sincere endearments trust-gated, enemy
  weaponised, hero spoken choices, low-level enemy bark only (never
  cutscene), mini/big boss pre-fight intro with Skip to fight.
- Pub rest/drink grafted (CBPubs, cb61-pub-v1): Rested +5 all core
  stats 30 active min (refresh, no stack), sleep full restore/sober/
  tab, drink stages, landlord 6-unit cap, no driving, alcohol never
  touches HP/movement/input/Silence. The Proof Arms registered as a
  seamless CB30Doors instance door (walk-in top-card panel, no bottom
  prompt, no fade; DOM pocket proof, no 3D pub interior yet).
- Honest limit: Dot/Queue-Warden quest/encounter internals not rewired
  (canon dialogue line-length decision pending, DIALOGUE_GRAFT.md);
  playable via CB61 API / ?dialogue=dot-bell-talk /
  ?boss=queue-warden-intro / ?pub=1; note in Software Build credits.
- Tests: slice/test-v61.mjs 18 PASS / 0 FAIL / 0 errors (740x360,
  915x412, 360x740 portrait); prototype regressions endearment 88,
  endearment-dom 14, pub 114 PASS. Screenshots
  slice/shot-v61-740-dot-dialogue.png, -boss-intro.png, -pub.png.
  Headless only; hosting approval pending.

- 2026-12-30: allocation rev3 Grok 15%/Gemini 0%; v63 GrokAllocation built on v62, not hosted.

- 2026-12-30: allocation rev4 ChatGPT 25%/Grok 0% (Neil moved Grok's share/jobs to ChatGPT); v64 ChatGPTAllocation built on v63, not hosted, live v59.
- v66 EnemyVoice (2026-12-30, unhosted): ChatGPT G2 graft CB66, allocation rev5 note. test-v66 17 PASS/0 FAIL.

- 2026-12-30: allocation rev7 — Copilot, Antigravity, Jules, OpenCode added as free-coder Shared Pool quota claimants (pool 100%, cap 20% each, £0 stop-at-limit); README/AGENTS/WORK_ALLOCATION updated; v70 FreeCoders note build on v69, not hosted, live v68.

## v74 UX & Onboarding (candidate, not hosted)
- Overlay `docs/team/developer/UX1_ONBOARDING_SETTINGS.js` on v73: title "How to play & Settings", gear button, settings (text size 85-150%, reduced motion, bigger touch targets, Fullscreen, Low FX), first-run How to play card.
- Fixes: Fullscreen/Low FX were covered by the minimap and untappable; touch targets under 44px; stale title subtitle.
- Not covered: pause, camera-shake reduction, L7 12-beat tutorial, .
- Tests: `tests/test-ux1-onboarding.mjs` 34 PASS; J1 18 PASS.

## v75 Clean Title Screen (candidate, not hosted)
- Overlay `docs/team/developer/UX2_TITLE_CLEAN.js` on v74. Fixes Neil's reference phone "pass with fixes" overlaps: HUD, minimap, bottom dock and day/night button are hidden while the title menu shows (minimap no longer covers the Street Medic card, bottom bar no longer covers credits). OSM credit stays visible. Display-only; Silence untouched.
- Tests: `tests/test-ux1-onboarding.mjs` 36 PASS (adds title-overlap check); J1 18 PASS; Silence PASS. Shot: `docs/team/qa/shots/ux2-title-clean-740x360.png`.
- Not yet checked: the "· Low FX" label in the stats panel; on v75.

## v76 Enemy Freeze / J7 (candidate, not hosted)
- Overlay `docs/team/developer/J7_ENEMY_FREEZE.js` on v75. During Talk and boss intros (4.3s) all live enemies are parked far away (core update skips them) and restored exactly; during Silence other enemies' special timers are held so no second cast/summon starts. Silence values never written.
- Tests: `tests/test-j7-freeze.mjs` 10 PASS; UX 36 PASS; J1 18 PASS.
- Limits: freeze reacts within ~50ms of Talk opening; covers core Zone 1 enemies only (not Hastings pocket or Stronghold actors); in-flight enemy projectiles still land.

## J3 G3 Helper Voice Data Pack (candidate data, not grafted)
- New data pack `docs/helper_voice_pack.json` mirroring the validated G2
  enemy voice pack schema, for the 9 locked-canon helpers. 9 helpers, 36
  low-level barks (4/helper, combat+ambient), 27 Talk Screen lines
  (3/helper: first_meet/helper/serious), 3 hero responses (warm/plain/dry)
  = 63 records.
- Policy: sincere address only (allies never weaponise; maxWeaponised=0),
  serious beats plain, silence cue untouched, captions required, seeded
  shuffle-bag, save-persisted cooldowns — same gates as G2.
- Regional signature terms from ENDEARMENT_DIALOGUE.md §2 (love/flower/
  mate/bach/pal/pet). Serious-beat talk lines plain except Dot's
  "Kettle's on, love. Two cups." (termIsWound=true, the one permitted
  endearment-is-the-wound case).
- Validator `docs/validate_helper_voice.py` (Python stdlib, £0): 1 PASS /
  0 FAIL. 9 helpers / 36 barks / 27 talkLines / 3 heroResponses / 63
  lines, weaponised=0, seriousBeatsPlain enforced, silence invariant held.
- Not grafted into any build; Nox to review + integrate into a new version;
  Neil approval for hosting/canon.

## v80 HelperVoice / J3 G3 Helper Voice (integrated, not hosted)
- New build `game/Crusade_Britain_v80_HelperVoice.html` (2,950,530 bytes,
  md5 `8c75b21474f2ea9714ad77e94531d8cb`). Base: merged fixed v79 build
  (untouched). Integrates the G3 Helper Voice Data Pack (J3) as runtime
  module **CB73**.
- CB73 mirrors the CB66 enemy-voice runtime for helpers: `bark(helperId, opts)`
  (sincere-only, suppressed in serious/finale/talk/telegraph, global 5s +
  per-helper 15s cooldown, seeded shuffle bag, caption via shared CB69 queue),
  `talk(id)` (Talk Screen line, scene-owned, seen-flag, hero choices warm/
  plain/dry normal / plain-only serious), `validate()`, `assertSilence()`
  (delegates to CB66/CB65; silence cue never touched).
- Pack: 9 helpers, 36 barks, 27 Talk Screen lines, 3 hero responses.
  Sincere address only (weaponised=0); serious beats plain except Dot's
  "Kettle's on, love. Two cups." (termIsWound).
- Title stamped v80 HelperVoice (cb71-build-marker observer updated).
- Tests: `node --check` CB73 block CLEAN; Python Playwright headless
  740x360: 0 page/console/request errors; CB73 validate ok; core modules
  intact; bark/talk/suppression held; class selection + start work. Screenshot
  `docs/team/qa/shots/v80-helper-voice-740x360.png`. `tests/test-v80-helper-
  voice.mjs` (22 checks) logic confirmed.
- Not hosted; live build unchanged
  hosting. Helper bark auto-wiring to NPC spawns is a follow-up (CB73.bark is
  the integration point).

## v80 HelperVoice — bug fixes (2026-12-31)
- Added NoobTech preload/loading screen (auto-fades on engine ready).
- Relocated hero spawn + respawn checkpoint from `(-57.5,-24)` to `(0,-26)` (light road, off the dark water-like plane).
- Fixed direction-button movement: removed overlapping floating launch buttons that intercepted the joystick touch area on mobile.
- Hid left-side clutter: `cb27-launch`/`cb28-launch`/`cb29-launch` (Kent/Old Town/Old Town 3D) + `dQuest` quest-log button via `#cb80-clutter-fix`.
- Build: `crusade-britain-v80-helper-voice-fixed.html` (2,952,232 bytes, md5 `6f0c58dd5f3249ca032cb214883742c4`). Placed to `game/Crusade_Britain_v80_HelperVoice_A07fixes.html`.
- Validated: Playwright headless 740×360, 0 errors.

## v81 — CB74 Character Creator (2026-12-31)
- **New character-creation screen** replacing the flat class-button row, placed after the NoobTech preload and before game start.
- **Split layout**: left = live 3D hero figure preview (reuses the main Three.js scene + hero mesh with a gentle turntable camera — no new WebGL context or figure code), right = controls.
- **Class cards** with icon, name, role, and core stats for all four classes (Crusader/Breakwater tank, Mage/Boffin gadget DPS, Scout/Scrapper striker, Warden/Street Medic healer), with clear selection states (glow + recolored border).
- **Hero name field** bound live to the hero object; **Random** button cycles classes.
- **Stat + skill panel** that updates on selection (HP/MP/DMG/SPD/CRIT/WEAPON/RESOURCE + ability list).
- **Render-loop hook** injects a turntable camera frame before `ppRender` when preview is active; exits cleanly on START (restores hero facing, starts the game).
- Keyboard navigation (arrow keys cycle classes, Enter starts), responsive (stacks vertically on narrow screens).
- Build: `crusade-britain-v81-character-creator.html` (2,962,478 bytes, md5 `b4ceed0bbd5850829d669e5701dc9ae9`). Placed to `game/Crusade_Britain_v81_Character_Creator.html`.
- Validated: Playwright headless, 0 JS errors; preview active on menu, exits on start; class selection updates hero + panel in real time.

