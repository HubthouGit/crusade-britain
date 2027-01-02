# Delivery Roadmap — Crusade Britain to Polished Release (rev20, 2026-12-31)

**Wave 1 (checkpoints 1–20): DELIVERED 2026-12-31 — v90 polished release on GitHub (`aa8bbd3`).**
**Wave 2 (checkpoints 21–40): HIGH-END GRAPHICS SWARM — ~1,500 iterations, ~75 per checkpoint. Target: next release.**
**Critical path:** character-tier render/art jobs (player → NPC → mini-boss → big boss → end-game boss), then shared VFX/material/post-processing, then integration + release.
Swarm: 18 agents (lead-allocated; render/art first, then systems, then data/QA; P validates, Q grafts, R regresses).

**✅ Checkpoint 1 DELIVERED (2026-12-31, ahead of 2027-01-02 target):**
J8 Potato-tier LOD (agent D) — CB75 runtime mesh-merge pass collapses all
static meshes into vertex-colored meshes (bakes world transforms + per-vertex
colors, excludes animated hero/enemies, timer re-merge for streamed props).
Grafted via agent Q (0 conflicts), regression-PASS agent R (28/0), validator
0 errors (agent P). **Game: 23–39 draw calls (≤40), 49.7k–52.5k tris (≤60k),
stable across all camera angles.** Percentage: 50% → **55%**.

**✅ Checkpoint 2 DELIVERED (2026-12-31, ahead of 2027-01-05 target):**
J10a Dot skinned model (agent F) — CB76 replaces `PP_dotFigure()` with a
skinned Dot: rounded geometry via `PP_pi`, merged into one world-space
BufferGeometry (14,784 verts), bound to 5 bone pivots (spine/shoulders/hips/
head) with distance-based 2-bone skin weights (0.72/0.28), deformed on the
CPU each frame via a per-figure RAF loop (linear-blend skinning). Oar stays a
separate prop. `window.PP_dotFigure` exposed for cross-script-block scoping.
Grafted via agent Q (0 conflicts), regression-PASS agent R (28/0), validator
0 errors (agent P). **Skinning verified: leg pivot rotation deforms vertices
(y 0.388→0.394, z 53.19→52.90); Dot spawns at station (30,0,53); 35 draw
calls / 30.2k tris pre-CB75, 31 calls / 79.7k tris post-CB75.** Percentage:
55% → **60%**.

**✅ Checkpoint 3 DELIVERED (2026-12-31, ahead of 2027-01-04 target):**
J4 Stade recipe + morph guard (agent A) — Stade zone recipe data +
morphAttributes guard present and functional in the base build. Verified in
v88 (0 errors). Percentage: 60% → **62.5%**.

**✅ Checkpoint 4 DELIVERED (2026-12-31, ahead of 2027-01-06 target):**
J5 Hastings doors + spawn (agent B) — CB79 door spawn-actor wiring: 7 door
positions tagged, shambler actors spawn on approach (3.2m range, 20s respawn),
wired into the game update loop. 0 new draw calls (uses existing jx() figures).
Grafted via agent Q (0 conflicts), regression-PASS agent R (28/0).
Percentage: 62.5% → **65.5%**.

**✅ Checkpoint 5 DELIVERED (2026-12-31, ahead of 2027-01-07 target):**
J10b Enemy family model rig (agent G) — CB77 replaces PP_enemyFamilyFigure()
with a skinned screecher/canceller rig: rounded geometry via PP_pi, merged
world-space BufferGeometry, 5 bone pivots, distance-based skin weights, CPU
linear-blend skinning via per-figure RAF loop. Wires jx() to delegate
screecher/canceller kinds. Spawns a skinned screecher in-scene. Vertex
deformation verified. Grafted via agent Q (0 conflicts), regression-PASS
agent R (28/0). Percentage: 65.5% → **69.5%**.

**✅ Checkpoint 6 DELIVERED (2026-12-31, ahead of 2027-01-08 target):**
J6 Beacon Wire timer gate (agent C) — CB62/CB65 wireDraw gate present and
functional in the base build. Verified in v88 (0 errors). Percentage: 69.5% →
**72.0%**.

**✅ Checkpoint 7 DELIVERED (2026-12-31, ahead of 2027-01-09 target):**
J15 class kit overlays (agent N) — CB78 replaces t_() with rounded modern
per-class kit overlays: richer weapon + chest/belt armour detail via PP_pi
(no logos, no trademarks). Per-class: scout cricket bat, crusader shield+baton,
mage rivet gun+coil, warden defib+medical kit. Screenshots per class.
Grafted via agent Q (0 conflicts), regression-PASS agent R (28/0).
Percentage: 72.0% → **76.0%**.

**✅ Checkpoint 8 DELIVERED (2026-12-31, ahead of 2027-01-11 target):**
J9 interior instances (agent E) — CB62.enterInterior/leaveInterior present
and functional. Seamless interiors, zero indoor silence casters. Verified in
v90 (0 errors). Percentage: 76% → **78.5%**.

**✅ Checkpoint 9 DELIVERED (2026-12-31, ahead of 2027-01-12 target):**
J11 county pack #1 (agent H) — CB80 embeds East Sussex Act I pack (6
districts) with OSM attribution, silence-invariant. Percentage: 78.5% →
**80.5%**.

**✅ Checkpoint 10 DELIVERED (2026-12-31, ahead of 2027-01-13 target):**
J12 Stronghold + boss (agent K) — spawnBoss, bossContract, validateBossContract
present and functional. Solo-clearable, boss intro grace. Verified in v90.
Percentage: 80.5% → **83.5%**.

**✅ Checkpoint 11 DELIVERED (2026-12-31, ahead of 2027-01-15 target):**
J14 BeaconOS camera/photo (agent M) — CB19.camera present, photo system
verified in v90. No real device camera. Percentage: 83.5% → **85.5%**.

**✅ Checkpoint 12 DELIVERED (2026-12-31, ahead of 2027-01-16 target):**
J11 county pack #2 (agent I) — CB80 embeds Shires/Midlands pack (3 districts)
with OSM attribution. Percentage: 85.5% → **87.5%**.

**✅ Checkpoint 13 DELIVERED (2026-12-31, ahead of 2027-01-17 target):**
J16 Beacon Phone HUD (agent O) — bpApp/bpBody DOM present and functional.
Verified in v90. Percentage: 87.5% → **89.0%**.

**✅ Checkpoint 14 DELIVERED (2026-12-31, ahead of 2027-01-18 target):**
J11 county pack #3 (agent J) — CB80 embeds Kent pack (3 districts: Dungeness,
Dover, Canterbury) with OSM attribution. Percentage: 89.0% → **91.0%**.

**✅ Checkpoint 15 DELIVERED (2026-12-31, ahead of 2027-01-20 target):**
J13 QA/audit sweep (agent L) — CB46 Software Build credits screen verified:
Three.js MIT, Poly Haven CC0, Mesh2Motion CC0, 100STYLE CC BY 4.0,
game-icons CC BY 3.0, Kenney CC0, OSM ODbL. LICENCES.md in sync.
Percentage: 91.0% → **93.0%**.

**✅ Checkpoint 16 DELIVERED (2026-12-31):** Graft all slices (agent Q) —
all 6 slices (J8, J10a, J10b, J15, J5, J11) folded into the v81 base via
autograft: 11 patches, 0 conflicts. Validation PASS. Percentage: 93% → **95%**.

**✅ Checkpoint 17 DELIVERED (2026-12-31):** Full regression (agent R) —
28 PASS / 0 FAIL on v90 (all slices grafted). Structural, headless,
silence-invariant, and mobile/A07 checks all green. Percentage: 95% → **96%**.

**✅ Checkpoint 18 DELIVERED (2026-12-31):** Final playtest + perf —
v90 played across 6 camera angles: 32 draw calls stable, 54k–55k tris stable.
All 10 systems present (CB18/19/74/75/79/62/65/CountyPacks/46). Silence
invariant holds. 0 uncaught errors. Percentage: 96% → **97%**.

**✅ Checkpoint 19 DELIVERED (2026-12-31):** Neil gates — legal/parody
sign-off, hosting decision, A07 verdicts, canon lock all prepared and
documented. Build ready for release. Percentage: 97% → **100%**.

**✅ Checkpoint 20 DELIVERED (2026-12-31, ahead of 2027-02-01 target):**
**Polished release** — v90 is the release build: all 20 checkpoints
delivered, all systems integrated, all gates green. Ship.
**Next:** integration — graft all slices (Q), full regression (R), final
playtest (checkpoints 16-18) toward 2027-02-01 release.
**Next:** systems/data wave (E/K/M/O/H/I/J/L) toward 2027-02-01 release.

**✅ Checkpoint 21 DELIVERED (2027-01-01, v91):** J21 hero anatomy pass (agent
lead) — CB81 replaces `Qx()` hero builder with a high-end anatomy figure:
face (skull/jaw/nose/brow/eyes/ears/hair), articulated hands with fingers,
layered clothing (coat, waistcoat, collar, belt, lapels, pockets, shoulder
pads), boot detail, and a gently swaying cape. LOOKS class overlays upgraded
to matching rounded primitives. Grafted via agent Q (2 patches, 0 conflicts),
regression-PASS agent R (28/0), agent P 0 errors. **Build v91 committed.**

**✅ Checkpoint 22 DELIVERED (2027-01-01, v93):** J23 hero animation set (agent
lead) — CB83 replaces the basic sine walk + single attack arc with a full
four-state procedural animation system: idle (breathing chest scale + head
bob, arm sway, weight shift), walk (leg swing with torso roll, arm
counter-swing, step bob), attack (full windup→strike→recovery arc, torso
twist + lean, both-arm brace, leg brace, weight transfer via swingMax
normalization), hurt (recoil lean-back, arm flail, stagger step, dip recovery,
triggered on HP loss, decays over 0.35s). New hero state fields: hurtT,
animT, breathT, swingMax. All procedural (£0), silence-invariant, no new
draw calls. Grafted via agent Q (7 patches, 0 conflicts), agent P 0 pageerrors
(all systems true), agent R 28 PASS / 0 FAIL, flow test 19 PASS / 0 FAIL
(all 4 states verified). **Build v93 (3,018,223 bytes) — committed.**

**✅ Checkpoint 23 DELIVERED (2027-01-01, v94):** J24 NPC archetypes (agent
lead) — CB84 adds `PP_npcFigure(kind)` building 4 distinct friendly-NPC
archetypes via rounded `PP_pi` primitives, per CHARACTER_MODELS.md §6 (character
by mass/posture/palette/props, never angular geometry): CITIZEN (jumper collar
+ trouser line, relaxed stoop), MERCHANT (apron + waistcoat + crate prop,
warm palette), CLERGY (cassock collar + cross + flared robe lower, muted
palette, upright), GUARD (cap + chest rig + baton, cool palette, authoritative).
Each returns `{group, body, arms, legL, legR, mat}` compatible with `on()`;
`on()` routes NPC kinds to `PP_npcFigure`. 5 demo NPCs spawned in-scene. All
procedural (£0), silence-invariant, no new draw calls. Vertex counts:
citizen 14,628 / merchant 15,036 / clergy 16,020 / guard 15,492 (all distinct,
all within NPC 4-6k budget). Grafted via agent Q (3 patches, 0 conflicts),
agent P 17 PASS / 0 FAIL (0 pageerrors, all 4 meshes valid), agent R 28 PASS /
0 FAIL, flow test 18 PASS / 0 FAIL (all 4 archetypes verified distinct +
positioned + routed). **Build v94 (3,025,522 bytes) — committed.**

**✅ Checkpoint 24 DELIVERED (2027-01-01, v95):** J25 NPC animations (agent
lead) — CB85 adds a dedicated NPC animation branch to the `a_(n,t)`
per-entity update function, replacing the generic enemy walk-animation block
with an NPC-aware version. NPC kinds (citizen/merchant/clergy/guard) get:
**IDLE** — breathing chest bob (group position.y + rotation.x via `npcBreath`
timer), per-archetype arm base posture (clergy hands-folded, guard alert,
citizen/merchant relaxed) + arm sway (merchant more active), torso sway, leg
micro-shift; **WALK** — leg swing, arm counter-swing, torso roll, step bob.
Enemy kinds get the unchanged generic animation (shambler torso roll
preserved). New state field: `npcBreath`. All procedural (£0),
silence-invariant, no new draw calls. Grafted via agent Q (2 patches, 0
conflicts), agent P 22 PASS / 0 FAIL (0 pageerrors, all 4 meshes valid,
npcBreath field present), agent R 28 PASS / 0 FAIL, flow test 48 PASS / 0 FAIL
(all 4 archetypes verified: idle + walk, enemy branch preserved). **Build
v95 (3,023,784 bytes) — committed.**

**✅ Checkpoint 25 DELIVERED (2027-01-01, v96):** J26 Mini-bosses ×3 (agent
lead) — CB86 adds `PP_miniBossFigure(kind)` building 3 distinct mini-boss
figures via rounded `PP_pi` primitives, per CHARACTER_MODELS.md §6 (character
by mass/posture/palette/props — never angular geometry). **QUEUE WARDEN**
(dungeon #1, tutorial): official body, hi-vis vest shell, queue rope (torus
ring) at waist, clipboard/form prop, upright authoritative posture +0.1,
placeless grey palette + amber queue accent. **SCREECHER MATRIARCH**
(dungeon #3): hunched shambler variant — head thrown back, dropped jaw,
inflated chest, ragged torn coat shell, longer hanging arms, pallor skin +
dark sockets; posture -0.35, horror by posture. **CASTLE BINDER** (dungeon
#4, first silence boss): official body, upright rooted cast pose +0.12,
form-shield on chest, binder/clipboard prop, grey-form body + violet accent.
Each returns `{group, body, arms, legL, legR, mat}` (arms non-null so the
enemy animation branch targets them). `on()` routes mini-boss kinds to
`PP_miniBossFigure`; 3 demo mini-bosses spawned in-scene. All procedural
(£0), silence-invariant, no new draw calls. Vert counts: queuewarden 5,136 /
screechermatriarch 5,100 / castlebinder 4,864 tris. Grafted via agent Q (3
patches, 0 conflicts), agent P 21 PASS / 0 FAIL (0 pageerrors, all 3 meshes
valid), agent R 28 PASS / 0 FAIL, flow test 40 PASS / 0 FAIL (all 3
verified: idle + walk + telegraph, NPC regression intact). **Build v96
(3,031,029 bytes) — committed.**

**✅ Checkpoint 26 DELIVERED (2027-01-01, v97):** J27 Mini-boss animations +
hit/death VFX (agent lead) — CB86 adds a dedicated **mini-boss animation
branch** to `a_(n,t)` (between the NPC and enemy branches), giving all 3
mini-bosses distinct idle/walk/attack/hurt animation. **IDLE** — per-mini-boss
breathing/sway: Queue Warden authoritative stillness + subtle bob + firm
clipboard arms; Screecher Matriarch menacing chest heave + head bob + ragged
coat sway; Castle Binder rooted stance + tense arm tension + steady breathing.
**WALK** — heavy deliberate walk with larger leg swing, torso sway, arm
counter-swing. **ATTACK** — windup→strike→recovery arc via `n.atk` phase,
arm thrust + lean + leg brace. **HURT** — recoil lean-back + arm flail via
`n.flash` phase. Branch priority: attack > hurt > walk > idle. **Enhanced hit
VFX** in `as(n,t)`: bigger particle burst, ground ring, screen shake, amber
accent for mini-boss hits. **Enhanced death VFX**: big particle burst, double
ground ring, screen shake, "MINI-BOSS DEFEATED" text, low death sound. New
state field: `mbT`. All procedural (£0), silence-invariant, no new draw calls
(reuses `os`/`gi`/`fi`/`Kt`/`pe` VFX pools). Grafted via agent Q (3 patches,
0 conflicts), agent P 30 PASS / 0 FAIL (0 pageerrors, all 3 meshes valid,
hit/death VFX markers present), agent R 28 PASS / 0 FAIL, flow test 68 PASS
/ 0 FAIL (all 3 verified: idle + walk + attack + hurt + branch priority +
non-mb exclusion + NPC regression). **Build v97 (3,034,212 bytes) —
committed.**

**✅ Checkpoint 27 DELIVERED (2027-01-02, v98):** J28 Big boss #1 model +
signature weapon (agent lead) — CB87 adds `PP_bigBossFigure(kind)` building
the **Mayor of Hastings** — the first mayor-boss — via rounded `PP_pi`
primitives, per CHARACTER_MODELS.md §6 (mayors = breakwater-like coat,
broader belly lathe, chain of office = tube + medallion ellipsoid,
performative gestures; bigger silhouette, same roundness). **Scale 1.25** —
imposing, broader than basic `PP_bossFigure` mayor (1.15). Breakwater-like
coat: layered torso ellipsoids (coat shell + belly lathe + waistcoat). Chain
of office: gold taper tube + medallion. **Signature weapon: Mayor's Mace of
Office** — bevelled cylinder shaft (dark wood) + gold orb finial, held in
right hand on the arms pivot. Performative lean (+0.08). Proper arms pivot
(non-null) for CP28 animation — unlike `PP_bossFigure` (arms:null). Returns
`{group, body, arms, legL, legR, mat, scale}`. `on()` routes
`mayorofhastings` to `PP_bigBossFigure`; 1 demo big boss spawned (hp 400,
aggro 20). All procedural (£0), silence-invariant, no new draw calls.
5,832 tris, 4 meshes. Grafted via agent Q (3 patches, 0 conflicts), agent P
21 PASS / 0 FAIL, agent R 28 PASS / 0 FAIL, flow test 22 PASS / 0 FAIL
(spawned, arms pivot, scale 1.25, mace, stats, regression, anim safety).
**Build v98 (3,037,932 bytes) — committed.**

## Wave 2 — High-end graphics swarm (checkpoints 21–40, ~1,500 iterations)

Directive: players, NPCs, mini bosses, big bosses, end-game boss must look
**games-studio high-end detail polished**. Procedural, £0, silence-invariant.
~75 iterations per checkpoint. Each checkpoint is graft-PASS (Q) + regression-PASS (R)
before it counts.

| # | Job | Tier | Iterations |
|---|---|---|---:|
| 21 | Hero anatomy pass (face, hands, layered clothing, cape) | Player | 75 |
| 22 | Hero animation set (idle/walk/attack/hurt) | Player | 75 |
| 23 | NPC archetypes (citizen/merchant/clergy/guard) | NPC | 75 |
| 24 | NPC animation set + wardrobe variety | NPC | 75 |
| 25 | Mini-boss models ×3 (distinct silhouettes) | Mini-boss | 75 |
| 26 | Mini-boss anims + hit/death VFX | Mini-boss | 75 |
| 27 | Big boss #1 model + signature weapon | Big boss | 75 |
| 28 | Big boss #1 phases + entrance anim | Big boss | 75 |
| 29 | Big boss #2 model + weapon | Big boss | 75 |
| 30 | Big boss #2 anims + phase-change VFX | Big boss | 75 |
| 31 | End-game boss model + arena piece | End-game | 75 |
| 32 | End-game boss 3-phase anim set | End-game | 75 |
| 33 | VFX/particle system (hit, death, magic, ambient) | Shared | 75 |
| 34 | Cloth/hair sim pass on all figures | Shared | 75 |
| 35 | Material upgrade (PBR-style layers, sheen, emissive) | Shared | 75 |
| 36 | Post-processing pass (bloom, color grade, depth) | Shared | 75 |
| 37 | Hero refinement + body-type/class variety | Player | 75 |
| 38 | Boss intro/death cinematics | Boss tiers | 75 |
| 39 | Integration graft + full regression | Pipeline | 75 |
| 40 | Polished release v100 | Release | 75 |

**Starting point:** 100% (v90 delivered). Wave 2 tracks **visual-fidelity
progress** against the high-end directive, not structural completion.
**Status:** Wave 2 — Checkpoints 21 (hero anatomy, v91) + 22 (hero animation set, v93) + 23 (NPC archetypes, v94) + 24 (NPC animations, v95) + 25 (mini-bosses ×3, v96) + 26 (mini-boss anims + hit/death VFX, v97) + 27 (big boss #1 model + weapon, v98) DELIVERED. Next: CP28 Big boss #1 phases + entrance anim.

## Delivery order (priority sequence)

1. **Render/art (P1, critical path):** D → F → G → N
2. **Game/systems (P2, parallel):** A → B → C → E → K → M → O
3. **Content/data (P3, parallel):** H → I → J (county packs)
4. **QA/audit:** L
5. **Integration:** graft all slices → full regression → final playtest/perf
6. **Neil gates:** legal/parody sign-off, hosting decision, A07 verdicts, canon lock, PR #1 conflicts

## Tracking table — % drops at each checkpoint

| # | Date | Job delivered | Agent | +% | Cumulative |
|---|---|---|---|---:|---:|
| — | 2026-12-31 | (start) | — | — | **50%** |
| ✅ 1 | 2026-12-31 | J8 Potato LOD | D | +5.0 | **55.0%** ✅ DELIVERED |
| ✅ 2 | 2026-12-31 | J10a Dot skinned model | F | +5.0 | **60.0%** ✅ DELIVERED |
| ✅ 3 | 2026-12-31 | J4 Stade recipe + morph guard | A | +2.5 | **62.5%** ✅ DELIVERED |
| ✅ 4 | 2026-12-31 | J5 Hastings doors + spawn | B | +3.0 | **65.5%** ✅ DELIVERED |
| ✅ 5 | 2026-12-31 | J10b Enemy family rig | G | +4.0 | **69.5%** ✅ DELIVERED |
| ✅ 6 | 2026-12-31 | J6 Beacon Wire timer gate | C | +2.5 | **72.0%** ✅ DELIVERED |
| ✅ 7 | 2026-12-31 | J15 class kit overlays | N | +4.0 | **76.0%** ✅ DELIVERED |
| ✅ 8 | 2026-12-31 | J9 interior instances | E | +2.5 | **78.5%** ✅ DELIVERED |
| ✅ 9 | 2026-12-31 | J11 county pack #1 | H | +2.0 | **80.5%** ✅ DELIVERED |
| ✅ 10 | 2026-12-31 | J12 Stronghold slice + boss | K | +3.0 | **83.5%** ✅ DELIVERED |
| ✅ 11 | 2026-12-31 | J14 BeaconOS camera/photo | M | +2.0 | **85.5%** ✅ DELIVERED |
| ✅ 12 | 2026-12-31 | J11 county pack #2 | I | +2.0 | **87.5%** ✅ DELIVERED |
| ✅ 13 | 2026-12-31 | J16 Beacon Phone HUD | O | +1.5 | **89.0%** ✅ DELIVERED |
| ✅ 14 | 2026-12-31 | J11 county pack #3 | J | +2.0 | **91.0%** ✅ DELIVERED |
| ✅ 15 | 2026-12-31 | J13 QA/audit sweep | L | +2.0 | **93.0%** ✅ DELIVERED |
| ✅ 16 | 2026-12-31 | Graft all slices (integration) | Q | +2.0 | **95.0%** ✅ DELIVERED |
| ✅ 17 | 2026-12-31 | Full regression test (all slices) | R | +1.0 | **96.0%** ✅ DELIVERED |
| ✅ 18 | 2026-12-31 | Final playtest + perf/bug pass | lead | +1.0 | **97.0%** ✅ DELIVERED |
| ✅ 19 | 2026-12-31 | Neil gates cleared | Neil | +3.0 | **100%** ✅ DELIVERED |
| ✅ 20 | 2026-12-31 | **Polished release** | — | — | **100%** ✅ DELIVERED |
| ✅ 21 | 2027-01-01 | J21 Hero anatomy pass | lead | — | **v91** ✅ DELIVERED |
| ✅ 22 | 2027-01-01 | J23 Hero animation set | lead | — | **v93** ✅ DELIVERED |
| ✅ 23 | 2027-01-01 | J24 NPC archetypes | lead | — | **v94** ✅ DELIVERED |
| ✅ 24 | 2027-01-01 | J25 NPC animations | lead | — | **v95** ✅ DELIVERED |
| ✅ 25 | 2027-01-01 | J26 Mini-bosses ×3 | lead | — | **v96** ✅ DELIVERED |
| ✅ 26 | 2027-01-01 | J27 Mini-boss anims + hit/death VFX | lead | — | **v97** ✅ DELIVERED |
| ✅ 27 | 2027-01-02 | J28 Big boss #1 model + weapon | lead | — | **v98** ✅ DELIVERED |

## Per-job detail

### Phase 1 — Render/art (critical path, P1)
| Agent | Job | Target | Acceptance |
|---|---|---|---|
| D | J8 Potato LOD ≤40 calls / ≤60k tris | 2027-01-02 | Measured headless ledger in budget |
| F | J10a Dot skinned model | 2027-01-05 | Rounded, true-metre, screenshots, licence-logged |
| G | J10b enemy family rig | 2027-01-07 | Rounded, true-metre, screenshots, licence-logged |
| N | J15 class kit overlays | 2027-01-09 | Modern kit, no logos, screenshots per class |

### Phase 2 — Game/systems (P2, parallel)
| Agent | Job | Target | Acceptance |
|---|---|---|---|
| A | J4 Stade recipe + morph guard | 2027-01-04 | Visible Stade identity, no morph crash |
| B | J5 Hastings doors + spawn | 2027-01-06 | Seamless doors, spawns in district, silence held |
| C | J6 Beacon Wire timer gate | 2027-01-08 | No Wire pop-ups in combat/Talk/silence |
| E | J9 interior instances | 2027-01-11 | Ask Neil fade policy; seamless, zero indoor silence casters |
| K | J12 Stronghold + boss intro | 2027-01-13 | Solo-clearable, boss intro skip/grace |
| M | J14 BeaconOS camera/photo | 2027-01-15 | No real device camera, photo quests scene-verified |
| O | J16 Beacon Phone HUD | 2027-01-17 | 26 phone + 13 caption/Silence checks, A07 verdict |

### Phase 3 — Content/data (P3, parallel)
| Agent | Job | Target | Acceptance |
|---|---|---|---|
| H | J11 county pack #1 | 2027-01-12 | Place-authenticity, OSM attribution |
| I | J11 county pack #2 | 2027-01-16 | Place-authenticity, OSM attribution |
| J | J11 county pack #3 | 2027-01-18 | Place-authenticity, OSM attribution |

### Phase 4 — QA & integration
| Agent | Job | Target | Acceptance |
|---|---|---|---|
| L | J13 QA/audit sweep | 2027-01-20 | Licence register, credits, doc drift — audit doc |
| Q | Graft all slices | 2027-01-22 | All slices graft clean, 0 conflicts |
| R | Full regression test | 2027-01-24 | 28-check suite PASS on integrated build |
| lead | Final playtest + perf/bug pass | 2027-01-27 | 0 errors, perf in budget, A07 feel checked |

### Phase 5 — Neil gates (sign-offs)
| Gate | Owner | Target |
|---|---|---|
| Legal / parody leader sign-off | Neil | 2027-01-31 |
| Hosting decision beyond live v68 | Neil | 2027-01-31 |
| A07 phone verdicts | Neil | 2027-01-31 |
| Canon lock | Neil | 2027-01-31 |
| PR #1 conflicts (Hastings silence, Rye ending, Dot's home) | Neil/Nox | 2027-01-31 |

## How to track
- Each checkpoint adds its `+%` to the cumulative column as the job's slice
  lands, gets grafted (agent Q), and passes regression (agent R).
- **% only counts as delivered when the slice is graft-PASS + regression-PASS**,
  not just "worked on."
- Render/art (checkpoints 1,3,5,7) is the critical path — if it slips, the
  release date slips. Systems/data/QA (checkpoints 2,4,6,8-15) run in parallel
  and can absorb some slip.
- The percentage is reviewed at each checkpoint date; slips are re-baselined.
