# Crusade Britain — Finished-Game Gap Analysis

For Neil (boss, final word). £0 rule throughout. No game files edited.
2026-12-30. Sources: PROJECT.md (to v20, v21 GraphicsExtreme in progress),
TEAM_BRIEF.md, STORYLINE_BREAKDOWN.md, WORLD_ARCHITECTURE.md,
GRAPHICS_BIBLE.md, plus inspection of v20/v21 build state.

**Plain answer:** we have a strong vertical slice — one real St Leonards
zone in Three.js, 4 classes, fair combat/silence rules, 3 quests,
grey→colour liberation, sandbox-lite, real day/night, tested headless.
A finished game a company would ship needs: the rest of the world and
story (Acts I–IV), more enemies/bosses, helper AI, full progression/loot,
audio, onboarding, settings/accessibility polish, device QA, and the
release wrapper (store/legal/privacy/marketing/live-ops). Most of it is
buildable £0; a few items need Neil decisions or accounts, flagged ★.

Effort unit: 1 session ≈ one focused agent build+test cycle as used so
far tonight. Estimates are order-of-magnitude, not promises.

---

## Done (keep, regression-test every build)

- Zone 1 St Leonards loop (Norman Rd/Mercatoria/Warrior Square/London Rd/
  Grand Parade/Bottle Alley/beach/sea/pier), place-authenticity rule.
- Liberation grey→colour per area, persisted; next area stays grey.
- 4 classes approved: Breakwater, Boffin, Scrapper, Street Medic;
  silence fairness (0 HP, main weapon/ability immune, dodge telegraph).
- Quest plumbing + Dot's Bell → Form 27B → The Queue; artefacts earned.
- Sandbox-lite: destructibles, barricades, Broken House repair 0–3,
  helper stations, scrap economy.
- Real-time day/night from device clock + override; no location needed.
- Graphics Bible, swarm specs, perf budgets (≤60 draw calls/≤150k tris),
  headless QA gates, licence-clean £0 pipeline (CC0/OSM/Mixamo terms).
- Story canon + approved recommendations; local voice/landmarks research.
- Installable-app route proven with Vortex Surf (GitHub Pages PWA, £0).

## Missing by category

### 1. Content: zones / acts — BIGGEST GAP
- Done: Zone 1 only (prologue street loop, 3 quests).
- Missing: rest of Act I (Pier/Old Town, West Hill, Hastings Mayor, Sal,
  Priya, Bexhill/Ken, Pevensey reveal, Rye/Dungeness), Act II
  Shires/Midlands, Act III Wales/North/Scotland, Act IV London + ending.
  Each zone needs place-authentic research (Edinburgh ≠ St Leonards).
- £0 route: data-driven zone tables (architecture locked), OSM facts.
- Effort: Act I 6–10 sessions; each later act 6–12; total 25–45.
- ★ Neil: Act I depth first (approved); zone order/scope cuts if needed.

### 2. Enemies / bosses
- Done: shambler, heckler, official (silence caster), basic fairness.
- Missing: enemy variety per faction (Compliant, Cancellers, mayors as
  bosses, War-Captains, Prime Mandator 3-phase), boss arenas/telegraph
  sets, enemy separation steering, heckler projectile, difficulty scaling.
- Effort: 4–8 sessions spread across acts. £0 procedural/Mixamo rigs.

### 3. NPC / helper AI
- Done: Dot recruited/settled, stations, dialogue queue.
- Missing: helper follow/escort AI (Queue figures static), helpers
  fighting/healing, station staffing, survivor routines in freed areas,
  defector official still hostile after dialogue (known bug/deferred).
- Effort: 3–6 sessions.

### 4. Quests / story implementation
- Done: plumbing + first chain; breakdown + decisions approved.
- Missing: Act I–IV quest chains, side quests, codex/journal content,
  cutscene/dialogue staging, continuity fix list (18 items in breakdown),
  hero cost/background recognition, ending sequence (two cups).
- Effort: writing/data 6–12 sessions alongside zones.

### 5. Classes / progression / loot
- Done: 4 classes, skills, XP-lite, gold/scrap, potions, stations.
- Missing: level curve, skill branches/upgrades, equipment/loot tables,
  inventory UI, crafting depth, respec, balance pass across acts,
  optional 5th class The Postie ★, death rule finalisation ★.
- Effort: 4–7 sessions.

### 6. Co-op / multiplayer
- Done: designed-for only (entity IDs, roles, faction targeting).
- Missing: everything playable — netcode, lobby, sync, anti-grief rules.
  £0 routes: peer-to-peer WebRTC (manual code exchange, no server) is
  the only true-£0 route; hosted servers cost money or need accounts ★.
- Effort: 8–15 sessions for basic 2P; recommend post-launch.
- ★ Neil: co-op size/priority; accept P2P limits or defer.

### 7. Audio / music / voice
- Done: effectively nothing in v18–v21 lineage (no music/SFX system).
- Missing: music (grey vs freed themes, liberation sting), SFX (combat,
  gadgets, bell, rain/sea ambience, dawn birdsong), UI sounds, voice
  (text-first recommended; TTS/voice acting £0 quality limits), mixing,
  mute/volume settings, audio unlock on mobile.
- £0 route: Web Audio synthesis like Vortex Surf + CC0 samples logged.
- Effort: 3–6 sessions. ★ Neil: music style reference (like Vortex 130BPM brief).

### 8. UI / menus / settings / accessibility
- Done: HUD, tracker/marker, build panel, class select text, portrait gate.
- Missing: full main menu/pause/settings screens, map/journal/codex UI,
  remappable controls, text scaling, colour-blind/reduced-motion options,
  subtitles sizing, safe-area/notch polish, credits/licences screen.
- Effort: 3–5 sessions (Graphics Bible §8 spec exists).

### 9. Save / cloud
- Done: validated local saves per system (quests/sandbox/liberation).
- Missing: unified save schema + migration, multiple slots, export/import
  with validation, new-character isolation proof, cloud save (needs
  account/service ★ — £0 route is export file/manual sync), backup warning.
- Effort: 2–4 sessions local; cloud deferred.

### 10. Tutorial / onboarding
- Done: quest marker guidance only.
- Missing: first-run onboarding (move/attack/skills/silence dodge/build),
  contextual tips, difficulty choice, "what is liberation" teaching moment,
  returning-player recap. Effort: 2–3 sessions.

### 11. Performance / device QA
- Done: budgets, dynamic resolution, headless gates, FPS counter.
- Missing: Neil phone verdicts (v18–v21 all pending), low-end Android
  matrix, thermal/10-min soak, memory/leak checks, browser matrix
  (Chrome/Samsung Internet/Safari iOS), crash/softlock fuzzing, save fuzz.
- Effort: 2–4 sessions + Neil phone time ★ (only he can pass this gate).

### 12. Art / animation
- Done: Bible, procedural street, class overlay looks, v21 graphics push.
- Missing: CC0 PBR atlas in-game, rounded MakeHuman body + Mixamo mocap
  (needs Neil free Adobe ID ★), NPC/enemy animation sets, VFX pool full
  implementation, UI portraits/icons final, marketing key art/screenshots.
- Effort: 5–10 sessions. Honest ceiling: high-end mobile, not AAA.

### 13. Localisation
- Done: English (UK) with regional voice research.
- Missing: string externalisation, other languages (Welsh/Gaelic flavour
  already in dialogue; full localisation is a company-scale job), RTL,
  date/number formats. Recommend: externalise strings early (1 session),
  ship English first ★.

### 14. Monetisation / store / legal / privacy
- Done: £0 PWA hosting route; licence logs started.
- Missing: pricing decision ★ (free / pay-what-you-want itch.io / paid),
  store pages (itch.io £0; Google Play has a one-off fee — conflicts £0 ★),
  age rating, privacy policy (easy: no data leaves phone), terms,
  trademark/name check, asset licence final audit (generated art in v16
  lineage unverified — do not ship commercially until cleared), OSM/
  Mixamo/Three.js credits in-game, tax/payment setup if charging ★.
- Effort: 2–4 sessions + Neil accounts/decisions.

### 15. Marketing / community
- Done: shareable live link route; Leon playtest precedent (Vortex).
- Missing: trailer/gameplay clips, screenshots pack, itch.io page copy,
  social posts (X passkey = Neil posts himself ★), playtester recruitment,
  feedback channel, press/creator outreach, launch timing.
- Effort: 2–4 sessions. £0 via existing accounts.

### 16. Live ops / analytics / crash reporting
- Done: nothing (single-file, no server — by design).
- Missing: update delivery (PWA cache versioning exists in hosted copy),
  opt-in analytics/crash reports (needs service/account ★, privacy cost),
  feedback/bug-report button, balance hotfix process, seasonal content.
- Recommend: in-game "copy QA log" like Vortex Surf (£0, no tracking),
  version stamp + changelog. Effort: 1–2 sessions.

---

## Priority order (sequential, Neil approves each)

1. Host current build as installable app + Neil phone verdict (unblocks QA truth).
2. Audio v1 (music/SFX/ambience) — biggest feel-per-session gap.
3. Act I completion zones/quests/boss + helper AI basics.
4. Progression/loot/inventory + onboarding + settings/accessibility.
5. Art rung: CC0 PBR + rounded body/Mixamo (★ Adobe ID).
6. Unified save, device QA matrix, softlock fuzz.
7. Acts II–IV content (largest block), ending.
8. Release wrapper: credits/licences, privacy, itch.io page, screenshots/trailer.
9. Post-launch: co-op P2P, localisation, live-ops extras.

## Needs Neil (decisions/accounts only he can do)
- Phone verdicts/FPS on hosted build; hosting approval per build.
- Free Adobe ID for Mixamo downloads (one short session).
- Pricing/store route (itch.io PWYW vs free vs Play fee); X posting himself.
- Co-op priority/size; 5th class; death rule; music style reference.
- Final scope: Act I depth first approved — confirm acts II–IV scale.

**Bottom line:** the slice proves the game; a finished game is mostly
content (acts/zones/quests), audio, progression, onboarding/settings,
device QA and release wrapper — roughly 50–90 further sessions at £0,
with co-op and full localisation as post-launch-scale extras.
