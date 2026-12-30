# BUILD_TIME_RANKING.md — longest and shortest jobs left

For Neil (boss, final word), 2026-12-30. £0, canon locked, no game files
edited by this document, nothing hosted.

**Plain answer:** the longest job by a mile is turning all the county /
district data packs into real playable 3D places that look like themselves.
The shortest jobs are hosting an already-built version (with Neil's
approval), binding finished prototypes into the game, and small phone /
credits / audit jobs. A lot of design and data is now done; the expensive
part left is playable implementation, models/animation, and phone proof.

## How to read the numbers

- **1 session ≈ 2–4 hours** of focused team build + test + handoff work
  (same unit as `TIME_ESTIMATE.md`).
- Estimates are **remaining work from the current state**: live build v29,
  latest confirmed local build in `STATE.md` v47 Beacon Wire, plus the
  L1–L8 data/design packs. Data proof ≠ playable 3D.
- Ranges are order-of-magnitude, roughly 2× uncertainty. They are not
  promises.
- **Do not simply add every row together.** Rows overlap: districts,
  story, Strongholds, interiors and characters share work. Parallel lanes
  shorten calendar time; Neil phone verdicts and integration still tail
  behind.
- Overall remaining estimate stays broadly consistent with
  `STATE.md` / `TIME_ESTIMATE.md`: roughly **45–75 sessions to a finished
  single-player game**, plus **8–15 sessions for basic co-op** if Neil
  wants it before launch. Full localisation is extra / post-launch scale.

---

## Longest jobs first

| Rank | Job | Remaining sessions | Why it takes that long | Depends on |
|---:|---|---:|---|---|
| 1 | **All counties/districts as playable 3D places** — 28 districts, place-authentic streets, landmarks, beaches, grey→freed, NPCs, quests, interiors | **18–30** | Every place must recognisably look like itself; Edinburgh cannot be St Leonards with a sign change. Layouts are mostly proposal data, not surveyed geometry. Each district needs modelling, collision, spawns, doors, dressing, liberation states, screenshots and phone proof. | District-swap/streaming proof; reusable building kits; map/OSM checks; interiors; NPC/quest systems; performance budget; Neil phone verdicts |
| 2 | **Full story campaign playable, Act I to London ending** — quest chains, cutscenes/Talk Screens, artefact evidence, mayors, Prime Mandator finale, two-cups ending | **12–20** | Writing/design/data are well advanced, but playable staging is not: triggers, dialogue choices, boss phases, fail/skip paths, continuity, ending sequence and regression across every county order. Overlaps heavily with Rank 1. | Districts; Strongholds; helper/enemy AI; save state; Beacon Wire hooks; Neil canon sign-offs where flagged |
| 3 | **Co-op multiplayer** — join-by-code, sync, Strongholds together, disconnect/host rules | **8–15** for basic 2-player; more for polished | Networking is designed, not built. £0 means peer-to-peer/WebRTC-style limits unless Neil approves a service. Silence fairness, loot, quest state and griefing rules must hold for every player. | Stable single-player; unified save/entity IDs; Strongholds; £0 relay/signalling decision; Neil priority/size decision |
| 4 | **Character, NPC and enemy modelling + animation** — rounded bodies, faces/hair variety, class kits, named helpers, enemy family, mocap-quality movement | **8–14** | Current honest position: hero/classes ~50%, NPC/enemies ~30%, overall characters ~40%. Design is ahead of in-game models. Needs body/rig/texture/animation work for hero, Dot/helpers, queue, officials, mayors and bosses, all inside phone budgets. | Blender/MPFB or equivalent £0 route; animation library/KayKit manual download if used; class weapons/armour; performance tiers; Neil phone feel verdict |
| 5 | **Graphics push toward Neil's reference look** — materials, lighting, weather, wet streets, VFX, window/landmark detail, Potato→Ultra scaling | **6–12**, then ongoing polish | Reference look was estimated ~42–48%; honest ceiling is high-end-mobile cinematic stylised-real, not literal AAA/hyperreal on a £0 phone browser. Every gain must survive draw-call/triangle/thermal budgets. | Models; CC0 texture pipeline; lighting/material system; device tiers; screenshots; Neil A07 verdicts |
| 6 | **All Strongholds playable** — about 10 instanced runs, puzzles, mini-bosses/bosses, artefacts, checkpoints | **6–10** | Geometry/voice data exists, but playable 3D rooms, enemy placement, telegraphs, puzzle interaction, boss behaviour, loot/evidence and wipe/retry loops still need building and testing. | Interior-instance system; enemy/boss AI; progression/loot; silence-arena rules; district entrances |
| 7 | **Interior instances for enterable buildings** — pubs, houses, shops, cafés, churches, station, precinct, safehouses | **5–9** | Seamless doors and one shop proof exist; full building instances need separate interior worlds, furniture, NPCs, services, trust doors, grey/freed dressing and fade policy. Pubs add rest/sleep/drink services. | Seamless-door standard (done); furniture kit; NPC schedules; pub prototype graft; Neil fade-policy decision |
| 8 | **Driving, traffic and Mandate Attention** — enter/drive vehicles, pursuits/roadblocks, ambient traffic | **4–8** | Modern vehicle shapes exist as dressing; playable driving needs physics, collision, camera, thumb controls, traffic AI, pursuit rules and a 10-minute phone thermal gate. | Vehicle models; human/vehicle physics; street collision; AI Director; Neil phone control verdict |
| 9 | **Enemy/boss variety + helper AI** — Cancellers, mayors, War-Captains, Prime Mandator phases; helpers follow/fight/heal/escort | **4–7** | Basic shambler/heckler/official and helper proofs exist. Finished game needs readable behaviour, separation/steering, attack tokens, boss telegraph sets and helpers who feel alive without breaking quests. | Character models/animation; combat balance; Stronghold/district arenas; silence fairness |
| 10 | **Progression, loot, inventory, crafting and balance** — level cap/branches, equipment, charm, economy, difficulty by county order | **4–7** | Approved core and data proofs exist; playable UI, drops, upgrades, respec, economy sinks and balance across any county order still need implementation and playtesting. | Unified save; class kits; Stronghold/district rewards; onboarding; Neil balance sign-off |
| 11 | **Full BeaconOS** — camera/photos, photo quests, Evidence Board, landscape map, Radio, apps/settings | **3–6** | Beacon Phone, Software Build credits and Beacon Wire exist; camera/Photos/map/evidence are designed/data-backed but not fully playable. Must never ask for real device camera/photos. | Phone shell; district/quest hooks; save/photo storage; map data; accessibility |
| 12 | **Human physics + cross-device completion** — movement/knockback/ragdoll-lite, keyboard/mouse/gamepad, tiers, WebGPU spike if worthwhile | **3–6** | Phase-1/shadow physics and tier proofs exist. Full controller must never make Silence dodges unfair on wet shingle, slopes or low-end phones. | Character animation; collision; input layer; performance governor; phone QA |
| 13 | **Full audio** — area music, phone march, ambience, SFX, mixing, captions/settings | **3–5** | Procedural audio exists and God Save the King orchestra MP3 is rendered, but full in-game integration, grey/freed mixes, phone behaviour and every SFX family still need grafting and listening tests. | Neil approval for God Save integration; Beacon Phone states; liberation states; volume/settings save |
| 14 | **Onboarding, settings and accessibility playable** — first-run teaching, remapping, text scale, captions, reduced motion | **2–4** | Sign-off-ready data proof exists; playable flow and settings persistence still need grafting and testing with fresh saves. | Save/settings schema; HUD/phone; class/quest flow; Neil sign-off |
| 15 | **Unified save, migration and export/import** | **2–4** | Schema/migration data is advanced; real migration, rollback, multiple slots and validated import still need building without corrupting existing saves. | Final save schema; progression; Beacon Wire/pub/phone keys; fuzz testing |
| 16 | **Performance and device QA** — low-end Android, thermal soak, browser matrix, softlock/save fuzz | **2–4** team sessions + Neil phone time | Headless tests are smoke tests only. Samsung A07 look/FPS/thermal/feel is the gate; other browsers/devices add matrix work. | Playable builds; Neil verdicts; performance budgets; bug-fix time |
| 17 | **Release, legal, store and marketing pack** — licence final audit, privacy/terms, age rating, itch.io/PWA page, screenshots/trailer | **2–4** + Neil decisions/accounts | £0 PWA route is proven, but generated-art licence status, pricing/store route, PEGI alcohol implication and public copy need decisions. X posting is Neil-only due passkey. | Neil pricing/store/hosting decisions; licence audit; final screenshots; credits screen (built) |
| 18 | **Full localisation** — Welsh/Gaelic/other languages, RTL, formats | **4–10+** if done properly | Company-scale job. Recommendation: externalise strings early, ship English (UK) first, localise after launch if Neil wants it. | String externalisation; final dialogue; UI layout testing; translators/reviewers |

---

## Shortest jobs first

| Rank | Job | Remaining sessions | Why it is quick | Depends on |
|---:|---|---:|---|---|
| 1 | **Host an already-built local version live** | **<0.25** (about 15–30 minutes) | Build, manifest/service-worker route and verification process already exist. | **Neil hosting approval for that exact build**; live title/cache verification |
| 2 | **Neil phone-test checklist / screenshot pack for current build** | **0.25** | Screenshots and test hooks already exist; this is packaging what to check. | Current build file/link |
| 3 | **Audit / licence-ledger run** | **0.25–0.5** | Audit tooling and licence docs exist; mainly run, read failures, update ledger. | Current packs/build; no new assets |
| 4 | **Credits / Software Build text update** | **0.25** | Screen is built in the Beacon Phone; future updates are text/data only. | Accurate licence list |
| 5 | **Balance-number tweak** — e.g. pub Rested values, enemy HP/damage, prices | **0.25–0.5** | Data change plus regression tests; no new system. | Neil/balance decision; silence regression |
| 6 | **Bind Beacon Wire story hooks** — liberation/quest/artefact events fire notices | **0.5–1** | Wire feed, leaders, random pop-ups and county notice data exist; remaining work is event wiring and tests. | Quest/liberation hooks; save key |
| 7 | **God Save the King phone-music integration** | **0.5–1** | Orchestra MP3 is rendered; graft is phone open/message/map behaviour, grey/freed mix, settings toggle and ducking. | **Neil explicit okay after listening**; audio module |
| 8 | **Proof pub graft** — one Mercatoria old pub with Rested +5, sleep, drink/get drunk | **0.5–1** for proof; full pub network is Rank 7 above | Design + prototype overlay already tested; graft needs door/interior hook, buff chip and regression. | Interior instance/door; Neil decisions on duration/price/PEGI flag |
| 9 | **History Codex card batch** — add more landmark/history cards | **0.5** per batch | Codex panel exists; cards are data with sources and grey/freed stamps. | Researched facts; no quest gating |
| 10 | **Settings/accessibility defaults slice** — text size, captions, reduced motion, minimap/phone toggles | **0.5–1** | Designs/data exist; small UI + persistence slice. Full onboarding is longer. | Settings save; HUD/phone |
| 11 | **Basic save export/import** | **0.5–1** for basic; unified migration is 2–4 | Export file/code is straightforward; safe migration across every old key is the hard part. | Validation; warning/backup copy |
| 12 | **Promo screenshots / short clip pack from existing build** | **0.5–1** | Capture tooling exists; choose clean shots, no debug HUD. | Build Neil is happy to show; hosting/link if public |
| 13 | **String externalisation starter** | **1** | Move player-facing strings into data so localisation is possible later; does not translate anything yet. | Dialogue/UI inventory |
| 14 | **One new puzzle / Stronghold room from existing template** | **0.5–1** each after template is playable | Templates, fairness rules and validators exist; content-only additions are comparatively cheap. | Playable Stronghold template; silence rules |
| 15 | **One new Beacon Wire leader/notice batch** | **0.5** | Schema, stamps, stance split and shuffle-bag exist; writing/data only. | Satire guardrails; Neil roster sign-off if names change |

---

## Critical path — what unlocks what

Plain version:

1. **Neil phone verdict + hosting approval** unlocks truth about feel,
   FPS and whether the current build is good enough to show.
2. **District swap + Hastings Old Town full district** unlocks the county
   template. Without that, every county is a bespoke fight.
3. **County template + interior instances + NPC/quest systems** unlocks
   building the remaining districts at speed.
4. **Character rig/models/animation** unlocks named helpers, enemy family,
   bosses and cutscenes looking right.
5. **Unified save + progression** unlocks NG+, co-op state, export/import
   and safe long-term updates.
6. **Stronghold template playable** unlocks cheap additional Strongholds,
   puzzles and boss runs.
7. **Performance budget gate** applies to everything. A beautiful district
   that cooks Neil's phone is not finished.

## Team recommendation

- Keep idle workers on **short unlock jobs** only when they do not steal
  people from the critical path: Wire hooks, pub proof, God Save graft
  after Neil approval, audit/licence, history cards.
- Put the main swarm on **district template, characters/animation,
  interiors and Strongholds** — those four decide whether the rest of
  Britain is weeks of content or months of bespoke pain.
- Treat **co-op and full localisation** as Neil scope decisions, not
  default launch blockers, unless Neil says otherwise.
- Re-estimate after Hastings Old Town is fully playable and after the
  next Neil phone verdict on a post-v29 build.
