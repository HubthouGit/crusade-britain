# AI In-Game Research — Crusade Britain

Date: 2026-12-30. £0, browser/phone, privacy-first. No game edits.
Question from Neil: what AIs can we put inside the game to make it run better, where tested, what games good at?

## Plain answer

The AIs that make shipped games better are mostly **not** chatbots or neural nets. They are cheap, readable decision systems: behaviour trees, utility scoring, directors, pathfinding, procedural rules, animation blending, and automated QA bots. Those run for microseconds, work offline, cost £0, and designers can tune them.

Neural/LLM AI is a narrow tool: useful offline (QA, generation, testing) or as a tiny boxed selector. As the main brain/dialogue in a £0 phone browser game it is currently a liability: latency, cost, moderation, canon drift, battery, download size.

## Ranked verdict

### ADOPT now

1. **Behaviour trees + utility scoring for enemies/helpers/bosses**
   - Evidence: Alien: Isolation Xenomorph >100-node behaviour tree with menace gauge; The Last of Us Part II squad cover/flank/morale; Red Dead Redemption 2 layered BT+utility for 1,000+ NPC routines; Halo lineage.
   - Crusade: shambler/heckler/official/mayor/Mandator brains as data trees; utility picks attack/retreat/taunt/heal by HP, distance, liberation, silence cooldown. Helper Dot follow/fight/escort same system.
   - Cost: <0.1ms/agent ticked at 5–10Hz staggered, not every frame.

2. **AI Director (pacing/dynamic difficulty, fair version)**
   - Evidence: Left 4 Dead AI Director tracks health/stress/encounters, peak→lull→peak, controls spawns/items/music. Resident Evil 4 adaptive aggression reported.
   - Crusade: "Mandate Pressure" director — build/peak/rest, spawn mix, potion drops, music intensity. Guardrails: never changes silence rules, telegraphs, stats mid-fight, or quest fairness; range capped; visible difficulty setting overrides.
   - Risk: rubber-banding distrust if obvious; keep subtle, pacing not punishment.

3. **Pathfinding: navmesh-lite / grid A* + flow fields + steering/separation**
   - Evidence: universal in shipped games; flow fields for crowds, A* for individuals, steering for local avoidance.
   - Crusade: street graph nodes (junctions, pavements, crossings), A* for helpers/enemies, separation steering already prototyped, attack tokens so only N enemies strike at once (fairness + readability).

4. **Procedural generation, handcrafted templates + rules**
   - Evidence: Spelunky/Dead Cells hand-authored rooms stitched procedurally; No Man's Sky/Minecraft procedural terrain + hand-placed POIs; Wave Function Collapse in Bad North/indie tile layouts.
   - Crusade: place-authentic zones stay handcrafted (Edinburgh must look like Edinburgh); proc-gen for prop scatter, loot, crowd schedules, side-quest variants, grey dressing, names/barks from authored pools. Seedable, validated, never generates canon geography/dialogue.

5. **Animation blending + procedural IK/secondary motion; motion-matching-lite later**
   - Evidence: For Honor and The Last of Us Part II motion matching searches mocap database for best pose/trajectory; FIFA/EA Sports; Learned Motion Matching compresses ~590MB to ~8.5MB research.
   - Crusade now: blend trees, foot IK, look-at, coat sway, speed-matched gaits (18 procedural clips prototyped). Full motion matching needs large mocap corpus we don't have at £0; revisit after Mixamo session with a small pose-search over our clips.

6. **QA bots / automated playtesting (offline, not in shipped game)**
   - Evidence: Ubisoft Client Bots in The Division (mission playthrough, performance wandering, bug repro); Ubisoft RL bots Far Cry: New Dawn/Rainbow Six Siege; EA SEED RL playtesting; modl.ai virtual playtesters for King.
   - Crusade: headless bots already drive quest chain/silence/sandbox. Extend: random-walk soak, quest-order fuzz, save fuzz, FPS heatmaps per street, screenshot regression. Highest value per £0.

7. **Performance "AI": dynamic resolution/quality governor**
   - Not ML, but adaptive: frame-time EMA → resolution scale, particle counts, shadow/rain density, LOD. Evidence: universal mobile practice; Neil's 90–100fps gives headroom to spend, governor protects weaker phones.
   - Crusade: already dynamic resolution; formalise tiers with hysteresis so it doesn't oscillate.

### TEST carefully

8. **GOAP / HTN planning for bosses/mayors only**
   - Evidence: F.E.A.R. GOAP (flank, suppress, grenade flush emergent from 3-state FSM + planner); Tomb Raider 2013; Horizon/Killzone HTN.
   - Crusade: mayor/Mandator tactic planner (summon, silence, retreat to relay, taunt) with authored action list and fairness caps. Reject for mobs: emergent chaos, hard to tune, CPU spikes.

9. **Utility-based crowd/NPC schedules**
   - Evidence: The Sims utility/needs; Guild Wars 2; RDR2 routines.
   - Crusade: freed-area neighbours shop/chat/sweep/go home at night; grey-area queue/comply. Cheap, makes liberation feel lived-in.

10. **On-device ML tiny selectors (ONNX/TensorFlow.js/WebNN)**
    - Evidence: Supreme Commander 2 shipped small neural nets ≤0.03ms as boxed selectors; WebNN is W3C candidate, hardware-accelerated via DirectML/CoreML/TFLite, near-native in benchmarks, but browser support still flag/preview on many devices; ONNX Runtime Web/TensorFlow.js add bundle size.
    - Crusade test only if a decision is genuinely hard to author: e.g. director intensity prediction, animation pose selection. Code lists legal options, model chooses, code validates. No model >1–2MB, no required download, fallback rules always.
    - Reject as default: bundle/battery/compat cost for problems utility scoring solves.

11. **Voice: speech recognition/TTS accessibility**
    - Browser SpeechSynthesis/SpeechRecognition where available, opt-in, on-device where possible. Test for accessibility (read dialogue, voice commands). Privacy: recognition may be cloud in some browsers — must disclose, never default-on, never send without consent.

12. **Anti-cheat / save integrity (lightweight)**
    - Single-player: checksum/versioned validated saves, sanity clamps. No kernel anti-cheat, no surveillance. Co-op later: server/P2P validation of rewards, rate limits. ML anti-cheat is for competitive multiplayer; reject here.

### REJECT for Crusade Britain (now)

13. **Live LLM NPC dialogue as main system**
    - Evidence: shipped uses are side-layer chatbots (Where Winds Meet, inZOI, PUBG Ally on-device 2B, closed Teammates); reception split. Latency: fast models 1.2–2.1s to first token, voice pipeline budget ~800ms total; cost per line low but non-zero and scales with players; guardrails/moderation, Steam disclosure, canon/voice drift over 40 hours unsolved by prompting alone.
    - Crusade: canon, local voice, satire with teeth, and £0/offline are core. Authored dialogue + barks + evidence cards win. Optional future: offline-generated bark variants reviewed by humans, shipped as text. No live API, no player data sent, no per-line cost.

14. **AI upscaling / frame generation in browser**
    - Evidence: Arm Neural Super Sampling 540p→1080p ~4ms, Neural Frame Rate Upscaling; Qualcomm AI Frame Fusion; Apple MetalFX. Flagship/next-gen silicon first, native APIs, motion vectors/depth required, frame-gen adds latency and doesn't create simulation/input.
    - Crusade: WebGL browser on low-end phone-class Mali cannot access these. Use dynamic resolution + good AA/grade instead. Revisit if native app.

15. **Reinforcement-learning enemies that learn the player**
    - Evidence: research/OpenAI Five/Dota, AlphaStar — huge training compute, superhuman/unfair, unpredictable.
    - Crusade: fairness rules (silence telegraphs etc.) require readable enemies. Authored adaptation (director, boss memory of tactics with caps) gives the feel without the risk.

16. **Generative levels/dialogue/art at runtime**
    - Unreliable solvability, canon, licence, size, latency. Generative tools offline with human review only; shipped content is authored/validated.

## Recommended Crusade AI stack

- Brains: behaviour tree + utility, staggered ticks, attack tokens, blackboard per group.
- Director: Mandate Pressure pacing, capped, fairness-locked.
- Movement: street-graph A*, flow for crowds, steering/separation, foot IK.
- World: handcrafted zones + seeded proc-gen dressing/loot/schedules.
- Animation: blend + procedural now; pose-search lite after Mixamo.
- QA: bots/soak/fuzz/heatmaps offline every build.
- ML: none required; tiny boxed selector only with measured win.
- Dialogue: authored, local voice, cutscene choices; no live LLM.

## Budgets

- AI total ≤1.5ms/frame average on reference-phone-class, staggered; director 1Hz; pathfinding budgeted per frame with queue.
- No network, no telemetry, no player data leaves device.
- Every AI decision tunable in data, testable headless, fairness invariants asserted.

## Sources consulted

- Alien/F.E.A.R./L4D/TLOU stalker & BT/GOAP/utility survey; F.E.A.R. GOAP GDC lineage.
- Left 4 Dead AI Director (Valve GDC 2009) and DDA reviews.
- Motion matching For Honor/TLOU2, Learned Motion Matching SIGGRAPH 2020.
- Proc-gen Spelunky/Dead Cells/No Man's Sky/WFC surveys.
- WebNN W3C status, ONNX Runtime Web/TensorFlow.js integration.
- LLM NPC latency/cost/shipped-evidence audits 2026.
- Arm Neural Super Sampling/Frame Rate Upscaling, Qualcomm/Apple mobile upscaling.
- Ubisoft Client Bots/RL testing, EA SEED, modl.ai.
