# Crusade Britain — Camera, HUD Declutter & In-Game Phone

For Neil (boss, final word). £0, no game files edited by this spec.
Design canvas: **740×360 landscape** (Samsung A07-class), checked also at
915×412 and portrait-gated. Builds on GRAPHICS_SWARM_UI.md (street-sign UI,
thumb zones sacred), V19_UI_PERF.md (v18 thumb positions — do not move),
REF_GAP_ANALYSIS.md (hero too small/dark, HUD ~40% of frame, debug text),
GRAPHICS_BIBLE.md (palette/grade), DAY_NIGHT.md, AUDIO_DESIGN.md.

**Neil's idea, in his words (2026-12-30):** hero in a fixed, central
position; camera follows his direction with good panning; HUD decluttered —
icons along the bottom or left, out of the way of thumbs and fingers; a bag
icon opens items; a quest-log icon instead of text floating on screen;
pressing an icon opens an in-game **mobile phone** containing quest log,
settings, pause and everything else. Plus: a **minimap toggle icon** with
the others, and the same setting inside phone/settings, persisted.

**One-line direction:** the hero owns the centre of the screen, the street
moves around him, and everything that isn't health, danger or the next
objective lives in his phone.

---

## 1. Camera — central hero, smooth directional pan

### 1.1 Screen anchor
- Hero's feet anchor at **(50% width, 56% height)** of the play area —
  visually central, slightly below true centre so more of the street ahead
  (north, up-screen) is visible than behind. This is the "fixed position"
  Neil asked for: the hero stays put on screen, the world pans.
- Hero rendered ~2× current screen height (per REF_GAP_ANALYSIS): target
  **110–130px tall at 740×360** standing. Camera closer/lower than v21:
  pitch ~38–42° (from v21's high iso), distance set so a 12m Norman Road
  cross-section (MODELLING_STREETS.md) fits with pavements visible.
- FOV 40–45° (less distortion than 55°+, keeps terraces parallel and
  place-authentic). No fisheye, ever.

### 1.2 Follow behaviour (the pan)
- **Critically-damped spring** follow (no overshoot, no rubber-banding):
  smoothing time ~0.18s walking, ~0.12s dashing. Frame-rate independent
  (fixed-timestep friendly, WORLD_ARCHITECTURE.md).
- **Look-ahead:** camera target = hero position + facing/velocity offset,
  capped at **2.2m**, eased in over 0.4s when direction changes. Walking
  east, you see more street east. Hero stays near centre; the offset is
  small enough he never drifts to a screen edge.
- **Deadzone:** ±0.6m around anchor before pan starts, so small combat
  shuffles don't swim the whole street.
- **Direction bias, not rotation (default):** camera bearing stays fixed
  (sea south, streets readable, minimap north-up matches screen). A gentle
  yaw bias of **±6° maximum** toward movement direction gives the
  "follows his direction" feel without spinning St Leonards around and
  destroying place recognition. Full rotating camera is a settings option
  later (see §5.6), not the default — rotating breaks street-sign
  readability, quest-marker intuition and the grey/freed geography lesson.
- **Combat framing:** when enemies are engaged, camera eases back ~8%
  (distance +1.2m) and target blends 25% toward the enemy centroid,
  capped so hero stays within the central third. **Silence telegraph ring
  must always be fully on-screen** — if the ring would clip, camera pulls
  back until it doesn't. Telegraph visibility outranks framing.
- **Bounds:** soft clamp at zone edges (camera stops, hero may walk off
  anchor toward the edge rather than showing void beyond the zone).
- **Occlusion:** buildings between camera and hero fade to 35% opacity
  (roof-first), restored on exit. Hero outline/rim light always on so he
  is never lost against dark coats and wet asphalt.
- **Shake:** tiny (≤3px) on heavy hits only, off with Reduced Motion.
  Liberation moment: slow push-in 5% over the colour wave, input live.

### 1.3 Camera settings (in phone, §5.6)
Follow (default) / Fixed North (no yaw bias, no look-ahead) / Close /
Far distance slider; look-ahead amount; shake on/off. Persisted.

---

## 2. HUD declutter — what stays, what goes in the phone

Rule: **if it isn't health, danger, or the next step, it isn't on screen.**

### 2.1 Always on screen (and nothing else)
| Element | Where | Notes |
|---|---|---|
| HP + Charge bars | Top-left, 150px, thin | Numeric HP; class icon + level. XP = 3px amber line under bars, no numbers |
| Objective one-liner | Top-centre, max 1 line | `◆ Ring Dot's Bell · 42m` — tap opens phone at Quests. Full text lives in phone |
| Minimap (toggleable) | Top-right, 104×104px | See §4. One tap on dock icon hides it |
| Interact pill | Bottom-centre above dock | Only in range: `🔔 Ring Dot's Bell` |
| Silence/buff chip | Under bars | Only while active, with countdown. 🔇 teaches itself |
| Dock icons | Bottom-centre strip | §3 |
| Joystick / ATK / skills / potion | Bottom corners | **Unmoved** — thumb memory from v18–v21 |

### 2.2 Removed from permanent HUD (into phone or gone)
- Debug/FPS text → Settings → Developer toggle, off by default.
- Gold/scrap/potion counters → Bag app + brief toast on change (`+6 scrap`).
- Quest tracker multi-line block → one-liner above; detail in phone.
- Location name → toast on entering an area (`Norman Road — GREY`), then gone.
- Clock/day-night readout → phone status bar (diegetic, §5.1).
- Build costs/panel → Build app in phone + dock shortcut (§3); in-world
  placement ghost stays.
- OSM credit → phone Settings footer (already ruled in GRAPHICS_SWARM_UI).

### 2.3 Toasts
Top-centre under objective, one at a time, 2.5s, never over the
centre-bottom dodge-ring zone. Quest complete, liberation, loot summary,
`Minimap off` confirmation. Captions for audio cues share this slot
(AUDIO_DESIGN.md accessibility).

---

## 3. Icon dock — bottom-centre, thumb-safe

### 3.1 Thumb-safe zones (740×360)
```
┌──────────────────────────────────────────────────────────────┐
│ HP/Charge      ◆ Objective · 42m              ┌─minimap─┐   │
│                                               │ 104×104 │   │
│                                               └─────────┘   │
│                    (hero centre, world)                      │
│ ◎ joystick      [📱][🎒][📜][🗺][🔨]      potion sk3 sk2  │
│ x16–124         dock x≈250–490            ATK big   sk1    │
└──────────────────────────────────────────────────────────────┘
   LEFT THUMB        NO-THUMB STRIP           RIGHT THUMB
   x 0–150           x 150–500                x 500–740
```
- Joystick (x16–124) and attack/skills/potion (x500–722) are thumb
  territory — **no new UI there, ever** (V19_UI_PERF rule kept).
- The free strip is bottom-centre, **x150–500, y300–352**. Dock lives
  there: 5 icons × 48px targets, 8px gaps = 272px, centred x234–506 —
  trim to 44px icons/6px gaps (244px, x248–492) to clear potion at x500.
  At 915×412 the dock stays centred, icons 48px.
- Left-edge vertical rail was considered (Neil suggested bottom *or*
  left): rejected as default because the left thumb travels up the left
  edge during joystick use; bottom-centre is the only truly thumb-free
  strip in landscape. Left-handed mode (§6) mirrors joystick/skills and
  dock stays centre — no layout fork needed.
- Safe-area insets (`env(safe-area-inset-*)`) pad all edges; dock never
  under a notch/camera cutout.

### 3.2 Dock icons (left → right)
| Icon | Label (first-run) | Action |
|---|---|---|
| 📱 Phone | Phone | Opens phone home (§5.2) |
| 🎒 Bag | Bag | Opens phone directly at Bag app (§5.4) |
| 📜 Quests | Quests | Opens phone directly at Quest Log (§5.3); amber dot = new/updated quest |
| 🗺 Minimap | Map | **Toggles minimap on/off instantly** (no phone open); icon dims + slash when off; toast confirms |
| 🔨 Build | Build | Opens phone at Build app / enters placement mode in sandbox areas |

- Icons are enamel street-sign style (GRAPHICS_BIBLE), not flat emoji in
  final art; emoji are placeholders until icon set is drawn. Each has a
  text label under it until the player has opened it 3 times, then
  label fades (setting: Always show labels).
- **Badges:** amber dot = something new (quest update, new item, helper
  message). Never a red count nagging; this is a volunteer, not an inbox.
- Dock fades to 40% opacity during combat/liberation cinema, restores
  after; icons remain tappable. Dock hides entirely while phone is open.
- Keyboard parity: `P` phone, `B` bag, `Q` quests, `M` minimap toggle,
  `F`/interact unchanged, `Esc` close phone/pause.

---

## 4. Minimap + toggle (Neil's addition)

- **Default ON**, compact: 104×104px top-right (88px option in settings),
  rounded-square street-sign frame, 85% opacity, north-up.
- Shows: street blocks (grey = unliberated, colour = freed — the
  liberation map at a glance), hero arrow centre, ◆ objective edge-clamped
  with distance, Dot/helper dots (amber), boss/danger (red), sea band at
  south edge so orientation is instant in St Leonards.
- **Toggle:** 🗺 dock icon, `M` key, or phone Settings → Display →
  Minimap. All three flip the same persisted setting
  (`cb-settings-v1.minimap`), applied immediately, survives reload.
- Settings also: size (88/104/128px), opacity (60/85/100%), rotate with
  hero (off default — north-up matches fixed-bearing camera).
- Minimap is DOM/canvas 2D overlay updated at 10Hz, not per frame
  (PERF_CHECKLIST); zero draw calls in the 3D scene.
- Full map is a phone app (§5.5); minimap tap (on the minimap itself)
  opens it. Minimap hidden ≠ map unavailable.

---

## 5. The in-game phone

Diegetic: the hero's own phone — slightly scuffed, Beacon-amber wallpaper
in freed areas, grey Mandate lock-screen in grey areas (the phone
liberates too, GRAPHICS_SWARM_UI rule). Opens with a 0.25s slide-up from
the dock icon; game **pauses** in single-player (enemies, timers, silence
countdown all freeze — pause-stack bug from v15/v17 must not regress:
one pause owner, phone open = paused, close = resume, dialogue/shop
cannot unpause under it). Co-op later: phone does not pause world,
hero is vulnerable — flagged in UI then, not now.

Phone frame: right-of-centre panel ~300×320px at 740×360 (world visible
left, hero still centred behind dim), full-height sheet at smaller
heights. Close via ✕, swipe down, `Esc`, or tapping outside. Back button
in-phone for app → home.

### 5.1 Status bar (diegetic flavour + real info)
In-game clock (real local time, DAY_NIGHT.md), area name + GREY/FREED
stamp, signal bars that drop in grey areas ("No signal — Mandate
interference"), battery = HP% joke that is also true. Cute, but every
element is real information.

### 5.2 Home screen — app grid
Quests 📜 · Bag 🎒 · Map 🗺 · Helpers 👥 · Class 🧥 · Build 🔨 ·
Settings ⚙ · Save 💾 · Help/Codex 📖 · Pause ⏸ (Resume prominent).
Amber dots for new content. One-thumb reachable: grid biased to
bottom half of the phone panel.

### 5.3 Quests app (quest log)
Active quest card (title, story beat in local voice, objectives with
tick boxes, distance, **Track/Untrack** toggle), completed list
(stamped FREED/VOID paperwork motif), locked/future greyed with
"Word hasn't reached you yet." Tracking drives the HUD one-liner + ◆.

### 5.4 Bag app (items)
Grid: potions (Use button, also dock potion unchanged), scrap, gold,
artefacts (Stamped Form 27B, Bandstand Lantern — earned, never
auto-granted), quest items (Dot's Bell), equipment when progression
lands (FINISHED_GAME_GAPS). Tap item → detail card, Use/Equip/Read.
Counters that left the HUD live here.

### 5.5 Map app
Full zone map: streets named (Norman Road, Grand Parade, Warrior
Square…), grey/freed per area, landmarks (Pier, Bottle Alley, bandstand),
hero/helper/objective pins, tap pin for local-voice description.
Minimap settings shortcut at bottom (on/off, size) mirroring §4.

### 5.6 Settings app
- **Display:** minimap on/off + size/opacity/rotate, HUD labels,
  dock opacity, text scale 100/115/130%, graphics Low/Med/High, Low FX.
- **Camera:** mode (Follow/Fixed North), distance, look-ahead, shake.
- **Audio:** master/music/SFX/ambience sliders, mute, captions,
  reduce sudden sounds (AUDIO_DESIGN.md).
- **Game:** day/night override (Real/Dusk/Day/Night/Cycle), difficulty
  later, left-handed controls, haptics.
- **Accessibility:** §6 list, all in one place, plain language.
- **Developer:** FPS counter, debug overlay (off default).
- Footer: credits, OSM attribution, licences, version.
All settings persisted (`cb-settings-v1`, validated on load like saves).

### 5.7 Class app
Class card (Breakwater/Boffin/Scrapper/Street Medic), skills with
cooldowns, plain-English silence rule: *"Silence locks skills 2–3 for
2s. Your main weapon, main skill, movement and potion always work."*
Skill branches slot in here when progression is built.

### 5.8 Helpers app (contacts)
Recruited helpers as phone contacts (Dot Dover first): where they are,
what their station does, local-voice one-liner, ◆ track-to-helper.
Unrecruited place-named NPCs appear as "unknown number" silhouettes —
no spoilers, just promise.

### 5.9 Build app
Sandbox-lite: barricade cost/cap, Broken House repair stages, station
services — same data as v20, presented as phone "council repairs"
parody that the Mandate would hate. Placement itself stays in-world.

### 5.10 Save app + Pause
Save: slots with class/area freed/playtime/date, manual save, export/
import (validated), autosave indicator. Pause: Resume (big), Settings,
Save, Quit to Menu (confirm). Pause is reachable in ≤2 taps from dock
(📱 → ⏸) and `Esc` opens phone at Pause directly.

### 5.11 Help/Codex app
How to play (joystick, skills, silence fairness, liberation), lore
codex (The Mandate, Beacon Flame, artefacts), controls diagram.
Unlocked entries only; written in voice, officials' entries in formspeak.

---

## 6. Accessibility
- Touch targets ≥44px (48px preferred); dock icons labelled, not
  icon-only, until learned; labels can be forced on.
- Text scale 100/115/130% tested at 740×360; phone panel scrolls,
  thumb zones never move.
- Colour-blind safe: grey/freed also differ by stamp text + icon, not
  colour alone; telegraphs have shape + sound + caption, not just hue.
- Reduced motion: no camera shake/push-in, no phone slide (fade),
  no banner slam; liberation colour change remains (it's information).
- Left-handed mirror; dock opacity; minimap size/opacity/off.
- Captions for silence cue, bell, liberation sting; reduce sudden sounds.
- Every gesture has a button; every button has a keyboard equivalent.
- No strobe; telegraph pulse ≤2Hz (GRAPHICS_SWARM_UI).

## 7. Performance rules
- DOM HUD/phone, transform/opacity animation only; no backdrop-filter,
  no layout-thrash animations (Mali-G57).
- Phone DOM built once, shown/hidden; app screens lazy-rendered on open.
- Minimap canvas 10Hz; HUD text updates on change only.
- Camera math in fixed timestep; occlusion fade via material opacity
  on merged building chunks, no extra draw calls.
- Budget unchanged: ≤60 draw calls / ≤150k tris 3D; HUD is not an
  excuse to spend the FPS headroom Neil's phone verdict (90–100fps v20)
  gave us — that goes on hero size/light/textures first.

## 8. Implementation order

**v22 (with Wide Streets, feasible now):**
1. Camera: central anchor, spring pan + look-ahead + deadzone, hero
   ~2× size, combat pull-back, telegraph-always-visible rule.
2. HUD strip: remove debug/counters/tracker block → one-liner objective,
   bars, toasts. Screenshot gate: HUD ≤15% of frame (from ~40%).
3. Dock: 📱🎒📜🗺🔨 bottom-centre, badges, labels.
4. Minimap + 🗺 toggle + `M` key, persisted setting.
5. Phone shell: home grid + Quests + Bag + Settings (incl. minimap) +
   Pause, single pause owner, Esc handling. Reuse v19 quest data,
   v20 sandbox data, CBAudio volume API.

**v23:**
6. Map app, Helpers contacts, Class app, Build app, Save slots,
   Help/Codex.
7. Camera settings (Fixed North, distance), left-handed mirror,
   text-scale pass, captions.
8. Final icon art (enamel signs), phone liberation wallpaper states.

**Later:** rotating-camera option, co-op phone behaviour, equipment in
Bag when progression lands, helper messaging flavour.

## 9. Test gates (before Neil's phone verdict)
- [ ] 740×360 + 915×412 screenshots: hero central, HUD ≤15% frame,
      dock clear of joystick/potion/skills, minimap clear of objective.
- [ ] Walk Norman Road E→W and Grand Parade: pan smooth, no swim,
      look-ahead visible, hero never leaves central third.
- [ ] Silence cast at screen edge: full telegraph ring visible,
      dodgeable, HUD never covers ring.
- [ ] Minimap: dock toggle, `M`, and Settings toggle all agree;
      state survives reload; off = zero minimap DOM cost.
- [ ] Phone: open during combat → world frozen; close → resumes;
      dialogue/shop/phone stacking cannot unpause (v15/v17 regression).
- [ ] Bag use potion, quest track/untrack updates HUD one-liner + ◆.
- [ ] Text 130% + left-handed + reduced motion screenshots.
- [ ] Zero page errors; full quest/sandbox/silence regression (v21 suite).
- [ ] Neil phone check: one-thumb dock reach, hero size vs reference
      pictures, does the street feel like it moves around him?

## 10. Open decisions for Neil
1. Minimap default ON compact (recommended) or OFF until toggled?
2. Camera yaw bias ±6° (recommended) or locked bearing always?
3. Phone pauses game (recommended single-player) — confirm.
4. Dock icon order as §3.2, or Build swapped with Quests?
Defaults above are implemented-ready; Neil's word overrides any of them.
