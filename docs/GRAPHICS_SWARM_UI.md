# Crusade Britain — Graphics Swarm 6: UI / HUD / Menu Art Direction

For Neil (boss, final word) and the graphics swarm. £0, phone browser,
Three.js, low-end phone-class, **740×360 landscape is the design canvas**
(915×412 checked second). No game files edited by this note.
Builds on GRAPHICS_VERDICT.md (Style 1 world/tone, Style 2 character
proportions), CLASS_DESIGN.md (Breakwater / Boffin / Scrapper /
Street Medic, approved), V19_UI_PERF.md (v18 HUD collisions — do not
add to them), PERF_CHECKLIST.md (30fps floor, frame time is the metric).

**One-line direction:** the UI is a rain-soaked British street sign
system, not a fantasy game frame. Council signage, bus-stop enamel,
railway departure boards, pub chalkboards and official forms — the
Mandate's paperwork world, defaced by neighbours. Grey areas: UI is
desaturated, stamped, form-like. Freed areas: the same UI warms up,
hand-painted, colour returns. The interface itself gets liberated.

---

## 1. Visual language

### Palette (UI tokens, match world grade)
| Token | Hex | Use |
|---|---|---|
| `--ink` | `#0d1216` | Panel base, near-black teal-charcoal |
| `--panel` | `rgba(13,18,22,.78)` | HUD panels over 3D (never fully opaque in play) |
| `--paper` | `#e8e0cc` | Primary text — aged paper, not pure white |
| `--amber` | `#f0a832` | Beacon flame, quest marker, liberation, XP |
| `--amber-hot` | `#ffd27a` | Highlights, selected state |
| `--teal` | `#3d6b6e` | Secondary accents, MP/Charge |
| `--grey-form` | `#8a9296` | Mandate/form elements, locked, silenced |
| `--red-stamp` | `#c33b2e` | VOID stamps, danger, HP low, boss |
| `--green-freed` | `#7fb069` | Freed area, heal, helper joined |
| `--hp` | `#d9534f` → amber at low | HP bar (never green=HP; green means freed/heal) |

Rules: amber is sacred — it means Beacon/quest/liberation only, never
decoration. Red means danger or Mandate stamp only. If everything is
highlighted, nothing is.

### Typography (£0, system stack — no webfont download)
- Display/titles: `"Georgia", "Times New Roman", serif` bold, letterspaced
  small-caps feel via `text-transform:uppercase; letter-spacing:.12em`.
  Serif = heritage, seafront hotel signage, war memorial. This is the
  single cheapest "British cinematic" signal available.
- UI/body: system sans (`system-ui, Roboto, Arial`), 600 weight minimum
  at small sizes.
- Numbers (HP, damage, FPS): `font-variant-numeric: tabular-nums` so
  bars/counters don't jitter.
- Minimum sizes at 360px height: body 12px, HUD labels 11px, quest
  tracker 12–13px, dialogue 15–16px, titles 28px+. Nothing readable
  below 11px — if it doesn't fit, cut words, don't shrink type.
- British spelling everywhere in UI copy (favour, colour, organise).
  Satire lives in copy, not in making text hard to read.

### Materials & edges
- Panels: dark ink, 1px `rgba(232,224,204,.22)` border, 6px radius,
  subtle top highlight. No bevelled gold fantasy frames, no glassmorphism
  blur (perf + wrong tone; backdrop-filter is banned on Mali).
- Texture: one shared noise/paper grain via CSS repeating gradient or a
  tiny tiled data-URI (≤4KB), opacity ≤.06. No per-panel images.
- Stamps: rotated bordered text (`VOID`, `FREED`, `FORM 27B`) — CSS
  transform, distressed via text-shadow offset, not image assets.
- Icons: inline SVG paths or unicode glyphs, single-colour, drawn once
  in a sprite/`defs`. Emoji only where already established (🔇 silence);
  new UI gets drawn icons so style stays consistent across phones.
- Buttons: enamel-sign look — dark fill, paper border, amber on press.
  Pressed state must be visible within one frame (scale .96 + fill flip).

---

## 2. Menu & title screen

- Full-bleed live 3D street behind (grey, raining) — menu is a window
  into the world, not a separate screen. Slow camera drift along
  Grand Parade; Beacon brazier amber is the only warm light.
- Title: `CRUSADE BRITAIN` serif, paper colour, amber rule line under,
  subtitle in small caps: `ST LEONARDS-ON-SEA · ZONE 1` (changes per zone).
  A red `VOID` stamp sits crooked over a grey form graphic — the whole
  story in one composition.
- Menu items as enamel signs stacked left-of-centre, thumb-reachable:
  Continue / New Volunteer / Classes / Settings. "Volunteer" not "Hero"
  — nobody anointed them. Continue shows save summary (class, area
  freed count, playtime) in 11px grey under the label.
- Footer strip: credits, OSM attribution, version, £0/free-software line.
  Small, honest, legible.
- Portrait: landscape gate reuses title art + "Turn your phone sideways,
  love." — in Dot's voice, not a system error voice.

## 3. Class select — portraits direction

Four classes, one row of four cards at 740px (each ~168px wide), or
2×2 if text needs room — test both, pick by screenshot. Each card:

- **Portrait:** bust shot, Style 2 proportions, Style 1 lighting
  (blue-hour, amber rim from one side, rain-flecked). Painted/rendered
  once as static art (existing generated-art pipeline, licence-checked
  before paid release) OR live 3D model on a plinth if perf allows —
  static is the £0-safe default, 4 images ≤120KB each, WebP.
  - **Breakwater (tank):** suit, flat cap, long coat, waistcoat, watch
    chain — Neil's reference silhouette, original man. Harbour shield
    edge visible. Palette: charcoal/navy, amber chain glint.
  - **Boffin (gadget DPS):** goggles up on forehead, tool belt, coil
    backpack, Arc Rivet Gun held low. Palette: brown leather, brass,
    teal glass. One small Tesla arc — the only electric blue in the UI.
  - **Scrapper (melee):** jeans, t-shirt, taped fists, cricket bat on
    shoulder. Palette: faded denim, off-white tee, red tape accent.
  - **Street Medic (healer):** modern paramedic/street-medic kit,
    hi-vis stripe desaturated to fit grade, defib paddles, headtorch.
    Palette: dark green/black, muted hi-vis, green-freed accent.
- Card anatomy: portrait top 55%, class name serif, role tag small-caps
  (`TANK · HOLDS THE LINE`), one-line fantasy, three stat pips
  (Damage / Toughness / Support as filled dots, not numbers), main
  weapon + main ability named with icons. Skills 2–3 shown greyed with
  "unlocks as you level" — teaches silence-lockable slots from minute one.
- Selected card: amber border, lifts 4px, portrait warms (saturation
  filter), others desaturate to 70%. Confirm button bottom-right,
  never under the thumb arc of the last card.
- Gender/body variants later: same card, portrait swaps; layout must
  not assume one body (one-body-plus-overlays ruling pending).

## 4. In-play HUD (740×360 layout contract)

Thumb zones are sacred (v18 positions kept): joystick bottom-left,
attack bottom-right, skills arc, potion left of skills. New UI fits
around them, never over them.

```
┌──────────────────────────────────────────────────────────────┐
│ LOC          QUEST TRACKER (top-centre, 1 line + sub)   FPS▸ │
│ HP/Charge/XP bars        toast (below tracker)      [FX][⛶] │
│ buffs/silence                                            │
│                                                              │
│                        (world)                               │
│ ◎ joystick                              potion  sk3 sk2     │
│                                          ATK big  sk1       │
└──────────────────────────────────────────────────────────────┘
```

- **Top-left:** location sign (serif small-caps, e.g. `NORMAN ROAD`)
  + liberation state chip (`GREY` grey / `FREED` green stamp).
  OSM credit moves to pause/settings footer — it does not need
  permanent HUD rent.
- **Bars under location:** HP (red→amber), Charge/MP (teal), XP (amber,
  thin). Class icon + level at bar start. Bar width 150px, height
  10/8/4px, numeric HP `86/110` right-aligned tabular. Damage flash:
  white segment drains over 0.4s (ghost bar) — readability, not juice.
- **Top-centre: quest tracker** (see §5). Objective pill from v18 is
  replaced by it; do not run both.
- **Top-right:** FPS/frame-time compact (`30fps · 33ms`) only, 11px,
  tap to expand full stats. Low FX + fullscreen icon buttons below it,
  40×40px minimum touch targets.
- **Buffs/debuffs:** row under bars, 28px chips with icon + countdown
  ring. Silence chip: 🔇 + seconds, grey-form border. Skill buttons
  2–3 grey + lock icon while silenced; attack + skill 1 never grey —
  visual proof of Neil's silence rule.
- **Floaters:** damage numbers paper/amber, crits larger + stamp-red
  outline; enemy HP bars pooled (existing), nameplates only for
  named NPCs/bosses/officials. Telegraph rings are world-space, UI
  must never cover the dodge ring — toast/floater safe zone excludes
  centre-bottom third.
- **Interact prompt:** bottom-centre above joystick line, enamel pill:
  `🔔 Ring Dot's Bell` — verb + object, one line, appears within
  range, pulses gently (opacity, not scale — no layout thrash).

## 5. Quest tracker & markers

- Tracker card top-centre, max 300px wide, panel style, left amber
  edge bar 3px:
  ```
  DOT'S BELL                    ◆ 42m
  Ring the bell at the pier end
  ```
  Quest name serif small-caps 13px, objective sans 12px, distance
  tabular right. One tracked quest only; secondary objectives collapse
  to a `+2 more` line, tap opens journal pause screen.
- Progress: `Shamblers cleared 3/5` with 5 tick boxes (form checkboxes
  that get ticked — paperwork motif, satisfying).
- Marker: amber diamond ◆ in world at objective, gentle bob, edge-of-
  screen arrow when off-camera (clamped to screen edge, distance under).
  Grey diamond = optional/side; red = boss/danger. Marker never
  renders through the liberation banner (§6).
- Quest accepted/completed: toast under tracker, form-stamp animation
  (`ACCEPTED` → flips to `DONE ✓` green stamp, slight rotation).
  Completed toast names the reward/helper: `Dot Dover joined — bell
  restored`. Sound cue if audio on; never audio-only information.
- Journal (pause): list styled as a notebook/forms folder — active,
  done (stamped), helpers recruited with portrait chips. Reading
  quests must pause combat (v17 pause-stacking rules apply).

## 6. The liberation moment (signature UI beat)

This is the screenshot that sells the game; UI choreographs it:

1. Final enemy/official falls → 0.6s slow beat, HUD fades to 40%
   (joystick/buttons stay live — never lock input for cinema).
2. Colour returns in world (grade/lamps/banners, per-area only).
3. Centre banner, serif, letterspaced, paper on ink ribbon:
   `NORMAN ROAD — FREED` with green `FREED` stamp slamming in rotated
   -6°, amber rule lines expanding from centre. Subline in local voice:
   *"Colour's back on Norman Road, love."*
4. Helper/recruit chip slides in if applicable; quest tracker updates
   to next grey area (`Next: Warrior Square — still grey`) with grey
   diamond — the loop is taught by the banner itself.
5. Banner holds 2.5s, fades; HUD restores. Skippable by any tap on
   banner. Reduced-motion setting: no slam/scale, simple fade (§8).
6. Before/after is also a menu/save-screen motif: freed areas listed
   in colour, grey areas in grey — progress you can see at a glance.

## 7. Dialogue UI

- Bottom panel, full-width minus thumb zones, ink panel, speaker name
  serif small-caps in amber (locals) / grey-form (officials — placeless
  paperwork voice made visual), portrait chip 48px left for named NPCs.
- Text 15–16px, max 2 lines visible, typewriter optional and always
  tap-to-complete then tap-to-advance. Serious beats: plain panel, no
  stamps/jokes (LOCAL_VOICE_LANDMARKS rule).
- Choices as enamel buttons, right-aligned stack, min 44px tall.
  Form-choice gags (`☐ Comply  ☑ Volunteer`) allowed where tone fits.
- Dialogue pauses combat; silence/telegraph timers frozen (v17 rules).

## 8. Accessibility & readability (non-negotiable)

- Contrast: paper-on-ink ≥ 7:1; amber-on-ink ≥ 4.5:1 for text, amber
  never sole carrier of meaning (icon/shape/text redundancy: ◆+distance,
  colour+stamp word, lock icon+grey).
- Colour-blind safety: HP red vs freed green distinguished by position,
  label and icon, not hue alone; liberation also changes brightness,
  banners and text — never colour-only.
- Touch targets ≥44px (skills/attack already larger); no hover-only
  information; every gesture has a button alternative.
- Text scale setting (100/115/130%) — layout tested at 130% on 740×360;
  tracker/dialogue grow, world shrinks, thumbs zones unchanged.
- Reduced motion: disables banner slam, marker bob, typewriter, screen
  shake; liberation colour change remains (it's information).
- Flashing: no strobe effects; telegraph pulse ≤2Hz, low contrast swing.
- Safe areas: `env(safe-area-inset-*)` padding all edges; notch/camera
  cutout never covers tracker or bars. Test 740×360 and 915×412.
- Low FX also simplifies UI: no grain, no shadows on panels, floaters
  capped — readability identical, decoration reduced.

## 9. Perf rules for UI (Mali-G57)

- DOM HUD, not canvas: transform/opacity animations only; no layout-
  triggering animation, no backdrop-filter, no big box-shadows.
- Update text nodes only on change (HP integer, FPS 2×/s, tracker on
  objective change); distance marker updates via transform, throttled
  to every other frame.
- Portrait/card art: WebP, lazy-decoded, total menu art ≤600KB.
- One shared SVG icon defs block; no icon fonts, no emoji font reliance
  for critical icons.
- UI must never cost the 30fps floor: if frame time rises, decoration
  (grain, shadows, floater count) sheds before information does —
  same cut order as PERF_CHECKLIST.

## 10. Implementation checklist for swarm

- [ ] CSS tokens (§1) as variables; grey↔freed theme class on root
      driven by liberation state of current area.
- [ ] Title/menu over live grey street; Continue summary; Dot-voice
      portrait gate.
- [ ] Class select cards (§3) with approved looks; stat pips; skills
      2–3 shown lockable.
- [ ] HUD layout contract (§4) — screenshot gate at 740×360 + 915×412,
      no collisions with v18 thumb zones, tracker replaces objective.
- [ ] Quest tracker + markers + journal (§5), Dot's Bell → Form 27B →
      The Queue as proving chain.
- [ ] Liberation banner sequence (§6) with before/after screenshots.
- [ ] Dialogue panel (§7) with region-voice speaker styling.
- [ ] Accessibility pass (§8): contrast check, 130% text, reduced
      motion, safe areas.
- [ ] Perf pass (§9): DOM update audit, art budget, Low FX UI mode.

**Screenshot gate (same spirit as place authenticity):** hide the 3D
world — does the UI alone say gritty British seaside town, paperwork
enemy, colour earned back? If it could be any fantasy game, redo it.
