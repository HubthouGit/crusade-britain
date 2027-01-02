# Crusade Britain — README for Neil and every AI in the pool

Solo/co-op survival action RPG by **Neil** (boss, final word) /
**Noob Tech Limited**. Live build: **v100 Ph Shadow Fix** —
https://hubthougit.github.io/crusade-britain/ (repo
`HubthouGit/crusade-britain`; Neil approved publishing 2027-01-02 after
the J8/J9 fix batch landed). Latest build on `main` is v100, derived
from v99 without modifying it: the `Gd()` hero-swing local `ph` renamed
to `swPh` (render-loop `ph is not iterable` freeze fix), the CB75 merge
pass gated to potato tier behind CB28Potato, the CB28 potato governor
brought inside the 40-call/60k-tri budget at every tested location,
the PP postfx chain stood down on potato, and figure distance-culling
ownership reconciled (enemy roots owned by `a_()`; culling now runs
per-frame). Headless QA green: J7 14/14, J8 (startup, potato-ledger,
silence, optim-render) PASS, J9 PASS, live-smoke 8/8 — see STATE.md.
Start any session at `docs/AGENTS.md`, then its read order: `docs/STATE.md →
docs/RULES.md → docs/CANON.md → docs/ARCHITECTURE.md → docs/BUILD_LINEAGE.md → docs/TODO.md →
docs/WORK_ALLOCATION.md + docs/allocation.json → docs/LICENCES.md → docs/CHANGELOG.md →
docs/SESSION_LOG.md`.

## SHARED POOL QUOTA — rev7, free coders added (Neil, 2026-12-30)

**Chain of command (Neil, 2026-12-30): Neil is boss; Nox is second-in-command. Every other AI in the pool asks Neil directly for permission — not Nox.** Nox coordinates, reviews and merges work Neil has approved; Nox does not grant permission in Neil's place. If Neil has not said yes, it is not approved.


No fixed shares. **Shared Pool = 100%** of remaining work; nine named
AIs take work by quota claim, **max 20% claimed at a time** each,
total claimed ≤100%, logged via Neil/Nox:
**Nox/team · Claude · ChatGPT · Gemini · Grok · GitHub Copilot ·
Google Antigravity · Google Jules · OpenCode.**

Gemini ran out of usage, so Neil added the free Android coding
options to the quota: **Copilot Free** (2,000 completions/month +
limited chat/agent, small fixes/QA in-repo), **Antigravity** (free
weekly agent quota), **Jules** (free ~15 tasks/day, async tasks),
**OpenCode** (open-source, free models, no account). £0 only: when a
free limit is hit, stop and report — never pay, never add a card.
Full protocol: `docs/ALLOCATION_REV7_FREE_CODERS.md` +
**Open jobs: `docs/POOL_JOB_LIST.md`** — pick one, ask Neil directly.

`docs/WORK_ALLOCATION.md`; machine-readable `docs/allocation.json` revision 7.

Claim one chunk (files + % + acceptance gate) before starting, work
only claimed files, return file(s) + return block via Neil; **Nox
merges** into a new version. Quota grants no canon/hosting/
publishing/spending/version-minting rights — Neil is boss, Nox
integrates. Hard rules: £0, canon locked, silence fairness
invariant (`docs/RULES.md`), never overwrite a build, licence-check
downloads, headless QA pass is sufficient test evidence.
No secrets in any AI chat.

Earlier allocation tables below are **history** (rev1–rev6).

## Claude: the leftover work is yours (Neil, 2026-12-30 — history; see open pool above for current shares)

Neil allocated **anything left over to Claude**: 100% of the leftover
allocatable pool — every unstarted/unclaimed/placeholder external chunk
(the former ChatGPT END, Gemini MIDDLE/cross and Others work). Work the
queue in `docs/WORK_ALLOCATION.md` **one claimed chunk at a time, in order**,
finish it, pass the file(s) + return block back via Neil, and **Nox
merges** each chunk into a new build version before you claim the next.

Queue: **C1** London finale contracts (`docs/ENDGAME_LONDON.md`,
`slice/packs/london/`) → **C2** Hastings Town Hall/Mayor Stronghold →
**C3** Kent 3D-district hardening (Canterbury lane/main-street junction
and on-foot distances, beach material, seamless doors) → **C4** Act I
packs (West Hill/Castle, Bexhill, Pevensey/Rye) → **C5** next counties
one per claim (Shires/Midlands, Gwynedd, Yorkshire, Cumbria, Edinburgh)
→ **C6** remaining Strongholds/puzzles/interiors/local-voice packs →
**C7** progression/onboarding/accessibility/save-portability →
**C8** NG+/£0 release wrapper/co-op design → **C9** leftover
QA/audit/licence chunks. Full deliverables + acceptance gates:
`docs/WORK_ALLOCATION.md` § "Neil update 2026-12-30".

Merge protocol: claim the chunk in the WORK_ALLOCATION claims table
before starting → work only claimed pack/spec/data files → return
file(s) + the `docs/PROMPT_TEMPLATE.md` return block (built vs designed,
validator/test evidence incl. failures, honest limits, Neil decisions
flagged) via Neil → Nox reviews against `docs/RULES.md`, grafts into a new
version (base untouched) or parks/rejects with reasons, screenshots,
updates the handoff docs, reports to Neil. A pack is not "in the game"
until Nox records a grafted verdict with a version number. Hosting a
merged build always needs Neil's explicit approval.

Not yours: the FRONT build line/version minting (Nox/team; v59 live),
integration itself, in-flight graphics/character-modelling work, canon
files, hosting/publishing, spending, and Neil-blocked decisions in
`docs/TODO.md`. ChatGPT/Grok shares and the 20% open pool are in the
open-pool section above — any named AI may adjust `docs/allocation.json`,
save it, and send it back via Neil.

## Design job roles — what each one does (for every AI in the pool)

Based on standard games-industry role definitions. In this project every role
still obeys the hard rules below (£0, canon locked, Silence fairness, Neil has
the final word. Name the role you are acting as
in your commit/PR and in `docs/SESSION_LOG.md`.

### Gameplay designer
Shapes the rules, core loops, mechanics and systems: how combat, skills,
classes, loot, XP, enemies, difficulty and economy work and fit together.
Writes the rules and numbers (damage, cooldowns, drop rates), prototypes them,
balances them from playtest data and keeps systems consistent. Here: owns
combat/skill/class tuning and must keep the Silence invariant (0.9s telegraph,
2s lock on skills 2–3 only, no HP loss or slow).

### Creative designer
Sets the overall gameplay vision and keeps everything aligned to it: tone,
pillars, fantasy of play, and the balance between mechanics, story and art.
Approves or rejects ideas against that vision and resolves disagreements
between disciplines. Here: guards the canon-locked British, modern-hooligan,
dark-comic tone and routes big calls to Neil.

### Content designer (level / mission / quest)
Builds the spaces, encounters, puzzles, quests and progression that players
actually play: layouts, enemy placement, pacing, rewards, difficulty ramps and
objectives. Turns the systems into a playable sequence of zones and missions.
Here: Britain zones, quests, encounters and the data proofs that still need
converting into playable content.

### Narrative / Lore / Script / UI writer
Writes story beats, dialogue, barks, world history and the in-game text:
menus, tooltips, objectives, tutorial prompts, error and button copy.
Keeps voice, names and facts consistent with canon, and writes short, clear,
accessible interface wording. Here: canon-locked lore, NPC and enemy voice
lines, quest text and UI copy.

### UX / UI designer and researcher
Designs menus, HUD, controls, accessibility and player flow, and tests them
with real players: observes, finds friction, measures, then iterates.
Covers layout, readability, touch-target size, onboarding, settings and
feedback. Here: phone-first (reference phone) HUD, controls, settings,
accessibility (text size, reduced motion, 44px targets) and first-run
onboarding. Headless QA pass is sufficient test evidence.

## Programming job roles — what each one does (for every AI in the pool)

Same rules as the design roles above: name the role you are acting as in your
commit/PR and in `docs/SESSION_LOG.md`. "Here" notes how it applies to this game
(a single-file Three.js browser game, hosted on GitHub Pages).

### Gameplay programmer
Codes player actions, abilities and interactive systems: movement, combat,
skills, items, quests and their rules. Here: hero, skills, enemies, Silence
fairness invariant, quests and dialogue hooks.

### Engine and graphics programmer
Builds the rendering pipeline, shaders and core engine technology, and keeps
it inside performance budgets. Here: Three.js rendering, materials, LOD,
draw-call and triangle budgets (Potato/Medium/High tiers).

### AI programmer
Develops NPC decision-making, pathfinding and behaviours. Here: enemy aggro,
leash, telegraphs, casts, barks and helper/NPC behaviour.

### Physics and network programmer
Handles simulation, collisions, multiplayer sync and servers. Here: movement
collision and hit tests today; co-op/network is future work and must stay
£0 (no paid servers).

### Tools, build and DevOps engineer
Creates internal editors, pipelines, CI/CD and live-ops infrastructure. Here:
build overlays, headless Chrome test scripts in `tests/`, GitHub Pages
hosting, the service worker cache, and the state/docs files. Never overwrite a
build; mint a new version.

### Audio, UI, data, web, VR and platform programmers
Specialists: audio programmers integrate sound and music; UI programmers
build interfaces and HUD; data programmers handle saves, telemetry and
content data; web programmers handle browser, hosting and stores; VR and
platform programmers handle headsets and console/PC ports. Here: WebAudio,
HUD/Beacon Phone, localStorage saves and JSON packs, the PWA/web build. VR
and console ports are not planned.

## Art, audio, QA, management and business roles (for every AI in the pool)

Same rules as above: name your role in commits/PRs and `docs/SESSION_LOG.md`.
"Here" notes how it applies to this £0, single-file browser game. Roles that
need real people, money or paid services are listed for completeness only;
nothing here may spend money or break the licence-check rule.

### Art
- **Concept artist** – sketches early characters, outfits, props and moods.
  Here: Neil's flat-cap, modern-hooligan look and class kits.
- **2D / pixel / UI artist** – draws sprites, illustrations, icons and 2D
  assets. Here: icons, HUD, Beacon Phone art (original, no logos).
- **3D modelling and environment artist** – builds characters, hard-surface
  props, architecture and worlds. Here: procedural models and OSM-based streets.
- **Texturing and lighting artist** – applies surface materials, UVs and mood
  lighting. Here: materials, rain/amber mood, grade and vignette.
- **Rigger and animator** – creates skeletons and keyframe/procedural
  movement. Here: procedural walk, attack and telegraph poses.
- **VFX and cinematic artist** – makes particles, magic, destruction and
  cutscenes. Here: skill effects and the Talk/boss-intro cutscenes.
- **Technical artist** – bridges art and engineering with shaders, tools and
  performance budgets. Here: LOD and draw-call/triangle budgets per tier.

### Audio
- **Music composer and musician** – writes and records scores and adaptive
  tracks. Here: the procedural/adaptive music system.
- **Sound designer and Foley artist** – crafts effects, ambience and tactile
  recorded sounds. Here: WebAudio effects and ambience.
- **Audio engineer / technician** – mixes, masters and manages recording
  setups. Here: mix levels and loudness balance.
- **Voice actor and motion-capture actor** – performs dialogue, grunts and
  physical acting. Here: text and captions only today; no paid or cloned voices.

### Quality and support
- **QA tester / playtester** – finds bugs, soft-locks, typos and balance
  issues. Here: headless QA pass is sufficient test evidence.
- **Specialist QA** (compatibility, performance, certification, accessibility,
  automation / SDET) – tests specific hardware, frame rates, ratings and
  compliance, and automated builds. Here: `tests/*.mjs` headless checks,
  accessibility settings, Potato-tier performance.
- **Customer support and player relations** – helps players with accounts,
  tickets and outages. Here: not applicable yet (no accounts); Neil handles it.

### Direction and management
- **Creative / game / art / technical director** – sets vision and high-level
  standards. Here: Neil is the boss with the final word; canon is locked.
- **Producer / associate producer / project manager / scrum master** – owns
  schedules, budgets, scope and team coordination. Here: the job pool,
  `docs/TODO.md`, `docs/WORK_ALLOCATION.md`, `docs/STATE.md`; budget is £0.

### Business and operations
- **Publisher, biz-dev and sales** – funds, distributes, negotiates
  storefronts and handles partnerships. Here: self-hosted on GitHub Pages; no
  publisher.
- **Marketing, trailer editor and social media specialist** – runs campaigns,
  store pages and launch hype. Here: not started.
- **Community manager** – moderates forums/Discord and feeds player sentiment
  back to the studio. Here: not started.
- **Localisation and translation specialists** – adapt text, voice and
  cultural references for global regions. Here: British English only; regional
  voice is canon.
- **Data scientist / BI analyst / monetisation analyst** – studies retention,
  funnels and live-service economies. Here: not applicable; no telemetry and
  no monetisation (everything is £0).
- **Legal, IP, finance, HR, recruiting and ops/IT** – cover contracts,
  ratings, payroll, hiring, security and office/remote systems. Here: licence
  register (`docs/LICENCES.md`), attribution credits (OSM, three.js) and keeping
  secrets out of the repo.

Hard rules for everyone: £0 only, canon locked, silence fairness
invariant (`docs/RULES.md`), never overwrite a build, licence-check before
downloading anything, headless QA pass is sufficient test evidence.
