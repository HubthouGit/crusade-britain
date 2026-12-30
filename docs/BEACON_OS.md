# Crusade Britain — BeaconOS: The In-Game Phone Operating System

**Status:** design proposal, £0, canon locked, no game files edited.
**Neil's direction (2026-12-30):** the in-game phone is the player's helper
with settings and everything in it; the team designs its **own operating
system and icons** for the game; include a **camera** — taking pictures in
the game, pictures for quests and evidence. Implement it.

**Builds on:** `CAMERA_HUD_PHONE.md` (phone shell, dock, pause owner),
`MAP_PHONE.md` (landscape map), `RESISTANCE_IDENTITY.md` (lit-window glyph,
chalk marks), `RESISTANCE_PROGRESSION.md` (trust), `ARTEFACT_REVEAL_CHAIN.md`
(evidence), `PUZZLES.md` (Photo Match, Evidence Board), `DUNGEON_INSTANCES.md`
(Rota queue), `COUNTY_STRATEGY.md` (Britain map), `CROSS_DEVICE_SCALING.md`
(input parity), `V24_HUD_ICONS.md` (41-icon set, licences),
`GRAPHICS_BIBLE.md` (palette), `AUDIO_DESIGN.md` (captions).

---

## Head-developer verdict

**Yes — give the phone a real operating system: BeaconOS.**

Not a menu wearing a phone costume, and not a copy of iOS or Android. A
small, original, British-resistance OS that the Beacon Rota built out of
necessity when the Mandate switched off every signal it did not own. It is
the one piece of software in the game that is *yours*: it holds your
quests, your bag, your map of a country colouring back in, your helpers'
numbers, your evidence against the Prime Mandator, your settings — and
now your **camera**, so the player can photograph the world, prove what
the Mandate did, and complete quests with pictures.

Three rules govern everything below:

1. **The phone liberates.** Grey area: no signal, grey wallpaper, apps
   work offline, live features frozen at "last heard". Freed area:
   Beacon 4G, amber wallpaper, everything live. The OS itself is a
   liberation readout.
2. **Everything in the phone, nothing on the HUD** that isn't health,
   danger or the next step (ruled in `CAMERA_HUD_PHONE.md`).
3. **One pause owner.** Phone open = world frozen in single-player,
   including camera viewfinder composition (see §5.4 for the one
   deliberate exception and why it is safe). Silence fairness is never
   negotiable by any app.

**Critical clarification, stated in-game and in Help:** the BeaconOS
camera photographs the *game world only*. It never asks for the player's
real device camera, microphone or photo library, never uploads anything,
and works fully offline. No permissions, ever. That is a feature to
advertise, not fine print.

---

## 1. Name, identity, fiction

### 1.1 Name

**BeaconOS** — versioned in-fiction: **BeaconOS 1.0 "Windowlight"** at
launch. Alternatives considered and rejected: *LampOS* (cute, weak),
*RotaOS* (good fiction, poor first-read for players), *FlameOS* (sounds
like a browser). "Beacon" is already the game's sacred word — Beacon
Flame, Signal Beacon, Beacon Phone, Beacon 4G — so the OS name teaches
itself. Settings → About shows: `BeaconOS 1.0 "Windowlight" · Noob Tech
Limited` and, underneath in smaller type, the rota's joke:
*"No accounts. No ads. No filing."*

Future in-fiction updates arrive as story beats, not patches: 1.1
"Armband" (Rota app), 1.2 "Shingle" (camera evidence board), 2.0
"Great Beacon" (Act IV). Each update is installed at a lit Beacon,
takes three seconds, and changes something visible. Players love
watching their phone grow with the resistance.

### 1.2 Visual identity — original, not borrowed

- **Shape language:** enamel street-sign tiles (ruled in
  `GRAPHICS_BIBLE.md`) — rounded-square tiles with a thin cream keyline,
  flat colour fields, one bold glyph per app, label underneath in the
  game's UI typeface. No glassmorphism, no iOS squircle gradients, no
  Material ripples, no trademarked icon shapes.
- **Palette:** charcoal tiles on deep teal-charcoal wallpaper; amber is
  sacred and rationed (Beacon, Camera shutter, FREED stamps); each app
  gets one muted civic colour (postbox red is rationed to danger/recording
  only). Grey-area wallpaper desaturates the whole home screen except
  amber — the lit window in a grey street, as an OS.
- **Wallpaper:** original painted St Leonards seafront at blue hour
  (procedural/painted in-house, £0), grey version and freed version,
  cross-fading with current-area liberation. Later counties unlock
  their own wallpaper when freed — a collectible that costs one image
  per county and makes liberation personal.
- **Motion:** 0.2–0.35s transform/opacity only; apps open from their
  tile; the Map app's sideways turn (`MAP_PHONE.md`) is the one big
  gesture. Reduced Motion replaces all of it with fades.
- **Sound:** soft mechanical clicks, a kettle-whistle notification
  (captions always), camera shutter is a real-feeling *clack*, never a
  phone-brand imitation. All procedural Web Audio, £0.

### 1.3 The fiction in one paragraph

The Mandate owns the networks, so the rota built its own stack:
community Signal Beacons as masts, a mesh between freed streets, and
BeaconOS on any handset that will run it — sideloaded at kitchen tables,
updated by Runner. Officials' phones run a grey forms-app that stamps
everything; yours runs Windowlight and asks for nothing. When Dot ties
your armband on, she also taps your phone: "BeaconOS. Kettle's on,
you're on the rota." The OS *is* the resistance membership card.

---

## 2. Home screen, status bar, notifications

### 2.1 Status bar (all real information)

Real local clock (day/night system), current area + GREY/FREED stamp,
signal state (No signal — Mandate interference / Beacon 4G + bars =
nearest Beacon strength), battery = HP% (the joke that is also true),
Campaign Tier shown as small lit windows, not a number wall.

### 2.2 Home screen

- App grid, one-thumb biased to the lower half; dock row pinned:
  **Camera · Map · Quests · Rota** (the four things thumbs want).
- Amber dot = something new; never red counts, never nagging. This is
  a volunteer, not an inbox.
- Widget strip (optional, toggleable): tracked objective one-liner,
  nearest Beacon state, weather/day-night glyph, trust stage of current
  district in plain words.
- Long-press a tile = quick actions (Camera → "Evidence shot", Map →
  "Centre on me", Quests → "Tracked", Rota → "Queue"). Every long-press
  has a visible button equivalent inside the app; no gesture-only paths.
- Search (swipe-down or 🔍 button): apps, quests, helpers, places,
  photos by tag. List-view twin for accessibility (§7).

### 2.3 Notifications — rota, not spam

Notifications are diegetic messages from people and places, queued and
shown on unlock/home, never interrupting combat or a Talk Screen:

- Helper messages in local voice ("Dot: Bell's ringing itself, love.
  Come and hear.").
- Liberation: "Grand Parade — FREED. Signal restored."
- Evidence: "New thread on the board: the stamp matches."
- Stronghold queue ready; county briefing available; photo quest hint
  after two failed attempts (help, not mockery).
- In grey areas, messages arrive **batched on regaining signal** with
  "sent while you were dark" stamps — a small, lovely storytelling
  device that teaches the signal rules without a tutorial.

---

## 3. The apps — full catalogue

Twelve core apps. Every app: works offline unless marked live; grey-area
behaviour stated; no app can unpause the world, consume a potion, or
lock skills. Icons are original glyphs (§4); emoji here are shorthand
only and never ship.

| # | App | Glyph idea | What it does | Grey area |
|---|---|---|---|---|
| 1 | **Camera** | amber lens in lit window | Photo mode, evidence shots, photo quests (§5) | Fully works; sharing/queue features dark |
| 2 | **Photos** | stacked prints, chalk corner | Gallery, evidence board, albums per county | Fully works (on-device) |
| 3 | **Map** | folded coast, lit window pin | Landscape Britain→County→District (`MAP_PHONE.md`) | Offline map; live pins last-heard |
| 4 | **Quests** | torn form, amber tick | Quest log, tracking, completed stamps | Fully works |
| 5 | **Rota** | armband ring | Helpers/contacts, trust, Stronghold queue, messages | Contacts last-heard; queue dark |
| 6 | **Bag** | canvas satchel | Items, potions, artefacts, equipment | Fully works |
| 7 | **Class** | flat cap / goggles / glove / cross per class | Skills, silence rule in plain English, branches | Fully works |
| 8 | **Build** | trowel + barricade | Sandbox-lite, repairs, stations | Fully works |
| 9 | **Codex** | noticeboard | Lore, artefacts, evidence threads, help | Unlocked entries only |
| 10 | **Radio** | mast + sound arcs | Folk loop control, rota broadcasts, captions | Static + Mandate drone; freed = music |
| 11 | **Settings** | cog as Beacon ring | Everything in §6 | Fully works |
| 12 | **Save** | lit window + floppy joke rejected → house glyph | Slots, export/import, autosave state | Fully works |

Pause is not an app: Resume is the biggest button on the home screen
when opened via Esc/pause, and Quit to Menu lives in Save/Settings with
confirm. ≤2 taps from dock to paused-and-safe, always.

**Deliberately not apps:** no shop with real money (ever), no social
feed, no browser, no ads, no account sign-in, no analytics. The Mandate
has those. The rota has a kettle.

---

## 4. Icon set — original glyphs

- **Style:** single-weight line glyphs (2px at 48px tile) in cream on
  muted civic colour fields, one amber accent maximum per glyph,
  rounded joins to match the rounded-model world. Drawn in-house as
  inline SVG, building on the v24 icon pass (game-icons CC BY + Kenney
  CC0, credited in Settings) — BeaconOS tiles are **redrawn originals**
  in the street-sign style, so the OS has its own face and no licence
  surprises in a public repo.
- **The lit-window motif** recurs as the OS signature: Camera lens sits
  in a window, Map pin is a window, Save is a house with one lit
  window, Rota is the armband ring around a window. A player should
  recognise a BeaconOS screenshot with the labels covered.
- **Badges:** amber dot only. **States:** grey-area tiles keep colour
  (the phone is yours) but live-feature tiles show a small shuttered-
  window corner mark — "dark until signal" — never colour-only.
- **Budget:** 12 core glyphs + ~30 in-app glyphs, inline SVG ≤60KB
  total, crisp at every size, greyscale-legible (QA gate §9).

---

## 5. Camera app — photographs as gameplay

The headline addition. The camera turns looking at Britain into a verb:
witness, prove, remember, persuade.

### 5.1 What it is

- Opens from dock/home/long-press, or `C` key / gamepad D-pad. The
  handset frame becomes a **viewfinder**: the 3D world fills the phone
  screen with camera UI overlaid (rule-of-thirds grid toggle, horizon
  level, focus reticle, shutter button ≥56px, mode strip).
- **Modes:** Photo (free), Evidence (quest-aware, §5.3), Portrait
  (hero/helper two-shot framing for Talk Screen keepsakes), Panorama
  (later; stitched wide shot of a freed street — cheap: three captures,
  one canvas).
- **Controls:** drag to pan the viewfinder camera within a generous arc
  around the hero (the hero stays planted — this is a person raising a
  phone, not a drone); pinch/buttons/wheel zoom 1×–3×; tap to focus
  (reticle + subject label if a quest subject is centred); shutter,
  timer (3s, for group shots with helpers), flash toggle (visual only,
  no strobe — single soft pulse, off in Reduced Motion/photosensitivity
  setting), filters: Windowlight (default grade), Filed Grey, Postcard.
- **Selfie/group:** timer mode frames hero + nearby recruited helpers
  who turn and face the camera. Dot refuses to smile. This will be
  screenshotted by players more than any boss.

### 5.2 Capture pipeline (phone-honest)

- Capture = render the existing WebGL canvas to an offscreen 2D canvas
  at viewfinder resolution (cap 1280×720; 960×540 on Low tier), apply
  filter grade in 2D, encode WebP/JPEG quality 0.8. One frame hitch
  ≤50ms on A07 budget; no extra 3D pass, no draw-call change.
- **Metadata is gameplay data, not EXIF:** district, sub-area,
  liberation state, real clock + in-game day/night, hero position,
  camera facing, tagged subjects in frame (from scene data, §5.3),
  quest tags. Stored beside the image; shown on the photo's back like
  handwriting: *"Grand Parade, first colour. Dot's bell behind me."*
- **Storage:** IndexedDB (per `CROSS_DEVICE_SCALING.md` save plan),
  thumbnails 320px, cap ~200 photos with oldest-unpinned prompt —
  evidence and quest photos are pinned automatically and never
  auto-deleted. Export a photo as a file / share sheet where the
  platform allows; import never required. Photos survive in save
  export as thumbnails + metadata (full images optional toggle, size
  warned).
- **Privacy:** no device camera/mic/photos permission, no upload, no
  location. Stated on first open in one line: *"This camera only sees
  Britain. Your real phone stays yours."*

### 5.3 Photo quests and evidence — the design core

Verification is **scene-data based, never pixel-matching.** When the
shutter fires, the game knows what was in frame: subject IDs within the
view frustum, their screen-space size/centring, distance, occlusion
flag, liberation state, time of day. A quest checks those facts with
generous tolerances. The player composes a picture; the game reads the
composition, not the pixels. This is robust on every device tier and
cannot soft-lock.

Quest archetypes (all solo-clearable, no skills 2–3, hints free):

1. **Witness** — photograph a Mandate act (queue, harvest tags, a mayor
   signing). Evidence card created; feeds the artefact chain
   (`ARTEFACT_REVEAL_CHAIN.md`): the photo joins the Evidence Board in
   Photos/Codex with string to the relevant thread.
2. **Before/After** — photograph a grey street; after liberation the
   game prompts the same spot; the pair becomes a diptych on the rota
   noticeboard and the county wallpaper candidate. The single most
   emotional mechanic in the OS, and nearly free to build.
3. **Photo Match** (`PUZZLES.md`) — an old print shows a place; stand
   where the photographer stood and match framing loosely (subject +
   facing + distance bands, three tolerance rings shown live).
4. **Identify** — photograph a chalk mark, stamp, vehicle, uniform
   detail; Codex entry unlocks with the player's own photo as the
   illustration. The codex becomes *their* field journal.
5. **Persuade** — show a photo in a Talk Screen: proof a neighbouring
   street is freed, swaying a Wary NPC (trust system). Pictures as
   arguments the Mandate cannot stamp VOID.
6. **Missing / Found** — photograph where a helper's lost thing lies,
   or the helper themselves for the Rota contacts page (their portrait
   is the player's photo, not stock art).
7. **Stronghold scout** — photograph the door/guard pattern before a
   run; briefing card gains a real image and one honest hint.
8. **Postcard** — optional ★★★ composition challenges per county
   (landmark + liberation + golden hour), assist always available,
   reward is wallpaper + rota-board fame, never power.

Failure is kind: "Too far — get the bell bigger in frame", "That's the
back of it, love", never a buzzer. Three attempts unlock a hint pin;
assist/skip always offered; a photo quest can never block the main
chain (evidence has a non-photo route, photo is the richer one).

### 5.4 Fairness and combat rules

- Camera open = phone open = world frozen (single pause owner), **except**
  Evidence mode during scripted witness beats, which run in a
  protected "witness bubble": enemies cannot target the hero, silence
  cannot be cast, the beat is timed generously and retryable. The
  player must never be punished for witnessing.
- No photo requires standing in a telegraph, entering a Stronghold
  boss arena mid-fight, or skills 2–3. Boss portraits are post-fight
  or from the doorway, by design.
- Flash never blinds enemies (no stealth system to break) and never
  strobes. Shutter sound has a caption. Camera UI never covers the
  silence ring because the world is frozen while it is open.

### 5.5 Photos app and Evidence Board

- Grid by album: **Evidence** (pinned, threaded), **Counties** (auto-
  sorted), **Rota** (people), **Postcards**. Tap = full view, flip for
  handwriting metadata, actions: Pin, Set Wallpaper, Show (in Talk
  Screen), Export, Delete (confirm; evidence asks twice).
- **Evidence Board:** corkboard/noticeboard view — artefact cards and
  witness photos connected by amber string, each thread one layer of
  "who is pulling the strings" toward the Prime Mandator. This is the
  artefact reveal chain made visible, built from the player's own
  photographs. Finale payoff: the board, complete, in the Broken House.

---

## 6. Settings — everything, in plain English

Settings is where "everything in the phone" is honoured. Grouped,
searchable, every setting applied immediately and persisted
(device-local, per `CROSS_DEVICE_SCALING.md` — a PC save never forces
Ultra on a phone), every destructive action confirmed.

- **Display:** quality tier (Auto/Potato/Low/Medium/High/Ultra),
  dynamic resolution, minimap on/off/size/opacity, HUD labels, dock
  opacity, text scale 100/115/130%, sunlight contrast.
- **Camera (game):** follow/fixed-north, distance, look-ahead, shake.
- **Camera (photo):** grid, horizon, filter default, capture size,
  shutter sound/caption, flash default.
- **Audio:** master/music/SFX/ambience, captions, reduce sudden
  sounds, Radio behaviour in grey areas.
- **Controls:** touch layout, left-handed mirror, gamepad deadzone/
  rumble, key rebinding (desktop), prompt glyphs follow last input.
- **Game:** day/night (Real/Dusk/Day/Night/Cycle), difficulty assists,
  photo-quest assist level, hint frequency.
- **Accessibility:** §7 list in one place.
- **Phone:** wallpaper (unlocked counties), widget strip, notification
  batching, icon labels always/on-learn, BeaconOS update notes.
- **Data:** save slots, export/import, photo storage used, clear
  unpinned photos, credits/licences/OSM attribution, version, About
  BeaconOS. No account, no telemetry — and Settings says so proudly.

---

## 7. Accessibility

- Targets ≥44px (shutter ≥56px); every gesture has a button; every
  button has keyboard/gamepad equivalent; list-view twin for home
  screen, gallery and evidence board (same data/actions, screen-reader
  friendly order).
- Colour never sole signal: GREY/FREED stamps, shuttered-window marks,
  words on every state; greyscale QA gate for home screen, camera UI
  and gallery.
- Text 130% everywhere including photo metadata; captions for shutter,
  notifications, Radio; reduced motion kills handset spin, app zoom
  and flash; photosensitivity setting disables flash and pulse.
- Photo quests: subject label readout ("Bell centred, good size"),
  tolerance rings in shape+words, assist widens tolerances, skip
  always available, no timers, no precision framing required.
- Left-handed mirror moves shutter/dock; one-thumb reach tested at
  740×360 and 915×412.

---

## 8. Grey / freed signal behaviour (summary)

| Feature | Grey (No signal) | Freed (Beacon 4G) |
|---|---|---|
| Wallpaper/home | Grey seafront, shuttered marks on live tiles | Amber Windowlight, marks gone |
| Camera/Photos | Full function, on-device | Full + queue/share-to-rota flavour |
| Map | Offline, live pins last-heard | Live pins |
| Rota/messages | Batched, "sent while you were dark" | Live |
| Stronghold queue | Dark, explains why | Queue solo/co-op |
| Radio | Static, Mandate drone | Folk loop, rota broadcasts |
| Evidence board | Full (it's paper and string) | New threads can arrive by message |

The lesson the OS teaches without a tutorial: *free the street, and
your phone wakes up.*

---

## 9. Implementation order (v26 framework and after)

Each step regression-gated + Neil phone verdict; £0; nothing hosted
without Neil. Sits alongside the v26 framework proof (Stronghold,
interiors door, trust, puzzles, textures, physics, tiers).

1. **BeaconOS shell:** home screen redrawn in OS identity (tiles,
   wallpaper grey/freed, status bar, dock Camera/Map/Quests/Rota,
   badges, search stub), existing apps re-homed unchanged underneath.
   *Proof that it feels like an OS, not a menu.*
2. **Camera capture:** viewfinder, pan/zoom, shutter, capture pipeline,
   metadata, Photos grid + full view + delete/pin. One free-photo
   moment taught by Dot ("Take one of the street, love. Before.").
3. **Before/After + Witness:** scene-data subject tagging, first two
   photo quests wired to Zone 1 (grey Grand Parade → freed diptych;
   Form 27B witness photo → evidence card).
4. **Evidence Board:** Photos/Codex board view, threads to existing
   artefacts (Stamped Form 27B, Bandstand Lantern), Show-photo in Talk
   Screen (persuade beat with a Wary NPC).
5. **Settings completion:** grouped/searchable, photo settings,
   accessibility pass, About BeaconOS, storage meter.
6. **Polish:** filters, timer/group shots, wallpaper unlocks, Radio
   app, notification batching, panorama if budget allows.

Scope: steps 1–2 ≈ 1–2 sessions; 3–4 ≈ 2 sessions; 5–6 ≈ 1–2. No new
engine systems — presentation, capture and quest-data on systems the
game already owns.

### Acceptance tests

- [ ] Home screen reads as original OS in greyscale screenshot; no
      iOS/Android-lookalike tiles; labels legible at 130% text.
- [ ] Camera opens from dock/home/`C`/gamepad; world frozen; silence
      countdown frozen; close returns to exact prior screen.
- [ ] Capture on A07: hitch ≤50ms, photo in gallery with correct
      metadata, survives reload and save export (thumbnail tier).
- [ ] Before/After diptych completes across a liberation; Witness
      photo creates evidence card threaded to Form 27B.
- [ ] Photo quest tolerances: centred/edge/too-far/wrong-subject all
      give kind, correct feedback; assist widens; skip works; no
      soft-lock after delete of a quest photo (re-shoot allowed).
- [ ] Grey area: live tiles shutter-marked, messages batch, camera
      fully works; freed area: Beacon 4G, batch delivers with stamps.
- [ ] 200-photo cap behaviour; evidence pinned never auto-deleted;
      storage meter honest.
- [ ] No permission prompt of any kind, ever; offline full function
      except live features, which explain themselves.
- [ ] Neil phone verdict: shutter reach, viewfinder feel, does it feel
      like *his* phone in *his* game.

---

## 10. Decisions for Neil

1. **OS name:** BeaconOS 1.0 "Windowlight" (recommended) — or RotaOS?
2. **Dock four:** Camera · Map · Quests · Rota (recommended) — Bag
   moves into grid, still one tap via home; or keep Bag in dock and
   Camera in grid?
3. **First photo quest:** Before/After Grand Parade (recommended,
   emotional) vs Witness Form 27B (evidence) — or both in v26 proof?
4. **Photo cap:** ~200 with pinned evidence (recommended) vs unlimited
   until storage complains?
5. **Group/selfie timer** in first camera build (recommended, cheap,
   shareable) or later polish?

---

*The Mandate gave Britain a forms app. The rota built BeaconOS: no
accounts, no ads, no filing — just a lit window, a camera for proof,
and everybody you have freed, in your pocket.*
