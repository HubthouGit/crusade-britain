# Crusade Britain — V20 UI / Graphics: Sandbox-Lite Build Mode

For Neil (boss, final word), 2026-12-30. £0, licence-clean, canon untouched,
**no game files edited by this document**. Companion to `GRAPHICS_BIBLE.md`
(wins on conflict) and `PLACE_AUTHENTICITY.md`. This spec covers only the
graphics/UI layer of sandbox-lite: build-mode interface at 740×360 landscape,
destructible / barricade / repair visual states grey→colour, and helper
stations. Systems/economy numbers marked *(tune)* are placeholders for Neil
and the systems agent — the UI reads them from data, never hard-codes them.

**Scope in one line:** handcrafted real streets + a lite layer on top —
authored slots, a small piece set, state flags. Not terraforming, not
build-anywhere, not a second engine. Freedom = what you barricade, what you
repair first, who you station where.

---

## 1. Rules inherited (binding, not re-litigated)

- **One palette/grade** (Bible §1): teal-charcoal shadows, amber practicals.
  UI tokens `--ink #0d1216`, `--panel rgba(13,18,22,.78)`, `--paper #e8e0cc`,
  `--amber #f0a832`, `--amber-hot #ffd27a`, `--teal #3d6b6e`,
  `--grey-form #8a9296`, `--red-stamp #c33b2e`, `--green-freed #7fb069`.
- **Amber is sacred** (Beacon/quest/liberation/XP). In build mode amber means
  exactly one thing: *this placement is valid / this is the selected piece*.
  Never decoration. **Red is rationed:** invalid placement, damage, Mandate
  stamps. Semantic colours fixed: violet silence, red damage, gold liberation,
  cyan Boffin gadgets only, green Medic/freed.
- **Grey is not monochrome:** occupied saturation ×0.45 cool-biased. A repaired
  thing in a grey street is *clean but desaturated* — repair is hope,
  liberation is colour. Repairing never recolours an area by itself.
- **Per-area `lib` 0..1** drives world + UI theme: grey-form stamped UI in
  occupied streets, same UI warm hand-painted when freed. Freed street in
  colour, next street grey, same frame — including its barricades and stations.
- **Place identity** (Place Authenticity §1–3): kit is grammar, place is
  accent. Same barricade silhouette/cost everywhere; materials, signage and
  dressing change per place (§7). HUD-hidden screenshot must still name the town.
- **Honest ceiling:** high-end mobile, cinematic stylised-real, 30fps floor on
  reference-phone-class. Build UI never costs the floor: DOM, transform/opacity only,
  no backdrop-filter, update-on-change text.
- **Type/icons:** Georgia/Times serif display uppercase letterspaced, system
  sans body ≥600, tabular numbers. Min sizes at 360px height: body 12, HUD 11,
  info strip 12–13. Cut words, never shrink type. Drawn SVG icons (hammer,
  plank, sandbag, leaf, bench); emoji only for established 🔇/🔔. British
  spelling. Satire in copy, never in readability.

---

## 2. Build-mode entry, exit, and fairness

- **Entry:** near an authored build/repair/station slot (≤3m) in a freed or
  contested area, the bottom-centre interact pill becomes
  `⚒ Build / Repair` (drawn hammer SVG + text). Tap it — or tap the slot's
  chalk marker directly (48px invisible hit area). Prologue exception: the
  Broken House repair teaches build mode in a grey area, by story design.
- **No free placement.** Pieces snap to authored slot points on the street
  grid; rotation is 0°/90° only. On a phone this is a feature: no drag
  precision, no pixel-hunting, no barricade floating in a doorway.
- **Exit:** Cancel button (BR cluster), walking >4m from the slot, or opening
  dialogue/journal. **Combat interrupts build instantly:** taking damage or a
  silence cast starting exits to the combat HUD in one frame, ghost cancelled,
  no materials spent. Input is never locked; joystick stays live throughout.
- **Tutorial shape:** first build (Broken House) tray shows only Repair +
  Barricade unlocked; locked cards are grey-form with a lock and one line
  (*"Sal will show you."*) — same teaching trick as skills 2–3 greyed at
  minute one.

---

## 3. Layout contract — 740×360 landscape, zero HUD collisions

All coordinates CSS px, origin top-left, 8px safe margin. Every element owns
a rectangle; **rectangles never overlap**. Anything not listed is hidden in
build mode. 915×412 is the second test size (corner-anchored, centre grows,
thumb sizes and font sizes unchanged, tray gains a 6th card).

| Element | Rect (x, y, w×h) | Notes |
|---|---|---|
| TL: location sign + GREY/FREED chip, HP/Charge bars | 8, 8, 160×56 | XP thins to 3px under HP; buff/silence chips row inside this rect only |
| TC: build header | 230, 8, 280×44 | `NORMAN ROAD — MAKE IT YOURS` serif + materials purse (timber/scrap/cloth icons + tabular counts) on one line |
| TR: FPS `30fps · 33ms`, FX, fullscreen | 584, 8, 148×48 | each target ≥40px, as combat HUD |
| Centre view / ghost safe zone | 170–570, 56–236 | ghost, slot markers, validity floater live here and nowhere else |
| Info strip | 144, 240, 408×28 | selected piece + cost + validity reason, one line, 12–13px |
| Piece tray | 144, 272, 408×80 | 5 cards 72×60, 8px gaps, 8px padding; selected card lifts 4px *inside* tray padding |
| BL: joystick | 16, 236, 112×112 | unchanged from combat; nudges slot selection between nearby slots |
| BR: Confirm (big) | 640, 256, 84×84 | same thumb spot as Attack — muscle memory |
| BR: Rotate | 568, 280, 56×56 | 0°/90° toggle, icon shows current facing |
| BR: Cancel / exit | 568, 216, 56×56 | above Rotate; also = Remove when an existing piece is selected (icon swaps, rect doesn't) |

Gaps are deliberate: tray ends x=552, BR cluster starts x=568; info strip
starts x=144, joystick ends x=128. Nothing touches.

### 3.1 Tray cards

Icon (32px drawn SVG) + name (11px) + cost (11px tabular, e.g. `6 timber`).
V20 piece set — small on purpose, Neil can cut/add:

1. **Timber Barricade** — straight cover, blocks enemy pathing.
2. **Sandbag Line** — low cover, hero can vault/shoot over, enemies climb slowly.
3. **Planter & Bunting** — freed-area dressing only; pure colour-return joy.
4. **Repair** — context card: enabled only when a damaged/broken slot is targeted.
5. **Helper Station** — context card: enabled only at an authored station slot.

Unaffordable card: cost turns `--red-stamp`, card stays tappable so the info
strip can say why (*"Needs 6 timber — you have 4."*). Locked card: grey-form,
lock icon, unlock line. Selected card: amber border + lift; in a grey area
the tray itself is desaturated/stamped, in a freed area warm — the interface
gets liberated with the street (Bible §8).

### 3.2 Ghost & validity (never colour-only)

- Ghost piece at the snapped slot: paper-white fill 25% alpha, **amber outline
  + ✓ tick** = valid; **red hatch + ✕ + reason in info strip** = invalid
  (*"Too close to Dot's door."* / *"That spot's taken."* / *"Free this street
  first."*). Slot markers: small chalk dots, nearest pulses gently (≤2Hz,
  off under reduced-motion).
- Confirm press: piece builds with a 0.4s plank-by-plank pop-in + dust puff
  (alpha pool, Bible §7), materials count ticks down in the header, stamp
  toast in info strip (*"Barricade up. Proper job."*). No modal, no fanfare
  that covers the street.
- Remove: select existing piece → Cancel rect becomes Remove; refund 50%
  *(tune)*, piece collapses to debris decal and fades. Confirm/cancel are
  always the same two thumb spots.

### 3.3 Mode collision matrix (mutual exclusion, no stacking)

| Mode | Tracker | Skills/potion | Interact pill | Tray+info | Dialogue |
|---|---|---|---|---|---|
| Combat/explore | top-centre ≤300px | shown | bottom-centre | hidden | hidden |
| **Build** | collapsed into TC header (never both) | hidden (BR = Confirm/Rotate/Cancel) | replaced by info strip | shown | hidden |
| Dialogue | hidden | hidden | hidden | hidden (build exits first) | bottom panel, combat paused |
| Liberation banner | queued until build exits, or replaces TC header for 2.5s with input live | — | — | stays | — |
| Silence cast on hero | build auto-exits → combat HUD, 🔇 chip in TL rect, attack+skill 1 lit | | | | |

Toasts in build mode go to the info strip only — no top-centre toast over the
header, no floaters over tray/thumbs. World floaters clamp to x 180–560,
y 90–230. Notch/safe-area insets shift TL/TR inward; tray stays centred.
Text scale 130%: info strip grows upward into the centre safe zone
(y 224–268), header wraps to two lines, thumb rects and tray cards unchanged.

---

## 4. Destructible visual states

Applies to crates, market stalls, wheelie bins, boarded windows, Mandate
barriers, beach huts (door/panels), signs. Cars stay solid cover (windows
crack decal only). One state flag per prop, saved; instanced rendering,
state shown by instance tint + crack-decal alpha + silhouette — **silhouette
change beats texture detail at iso distance**.

| State | Visual read | Collision / loot |
|---|---|---|
| Intact (grey) | desaturated ×0.45, boarded/dirty variant, damage decals by area | solid as authored |
| Intact (freed) | full local colour, clean variant, bunting/planters nearby | solid |
| Damaged ~66% | crack decal 0.4, 2–3° lean, one plank/panel missing, dust puff on hit | solid; 3-pip HP marker appears above prop |
| Damaged ~33% | crack decal 0.8, sag/slump (scale Y 0.85), splinter chunks at base | solid; pips 1 left, marker pulses once |
| Destroyed | collapsed low debris pile (merged decal + 3–5 pooled chunk meshes), silhouette clearly *down* | collision off, walk-through rubble; loot glint (small amber, one-time) if stocked |
| Repaired (freed only, §6) | back to intact-freed + fresh-paint tint for one session | solid; state flag cleared |

- Hit feedback: white flash 60ms, 2px shake, dust/splinter burst from the
  shared alpha pool; heavy hits get hit-stop per Bible §7. No physics debris,
  no per-prop draw calls.
- HP pips: paper/ink 3-pip marker, only when damaged or targeted — never a
  floating bar over every crate. Telegraphs render above all of it, always.
- Reset rules *(systems to confirm)*: grey-area destructibles reset on zone
  re-entry (the Mandate tidies); freed-area destruction persists until
  repaired — your street remembers. Destroyed never re-greys a freed area.

## 5. Barricade visual states

Player-built Timber Barricade and Sandbag Line share one damage language so
the player reads *their* defences at a glance, distinct from enemy barriers
(Mandate barriers: grey-form panels + red stamp stripe; yours: warm timber /
local material, hand-painted white arrow or street initial).

| State | Timber Barricade | Sandbag Line |
|---|---|---|
| Placed (grey/contested) | fresh pale timber, desaturated by area `lib`, chalk slot marks fade out | grey-green bags, neat stack |
| Placed (freed) | warm timber, painted stripe in local colour, small bunting corner | warm canvas, planter on top *(tier 2)* |
| Damaged 66% | top plank pops off (plank meshes toggle, no physics), lean 3° | top row slumps, one bag split (dark spill decal) |
| Damaged 33% | two planks gone — visible gap enemies path through, creak shake on hit | height halved (scale Y), gap in middle |
| Destroyed | low plank pile, walk-through, repair ghost auto-offers at slot | flattened spill mound, walk-through |
| Under repair | helper/hero hammer taps, planks pop back in reverse order, progress ring over piece | bags restack row by row, same ring |

Caps *(tune)*: 12 barricades + 8 planters per zone — a graphics budget as
much as a design one (§8 ledger). Enemy AI note for systems: intact barricade
= blocked/attack target; 33% gap = pathable; destroyed = open. The visual gap
and the pathing gap are the same gap — visual honesty, same rule as whiffed
shots showing no VFX.

## 6. Repair visual states (grey → colour, honestly)

Authored repair slots: Broken House stages (roof patch, boarded door, hearth),
boarded windows, dead lamps, beach huts, pier/prom lights, signs, stalls,
station props. Four stages, each a silhouette or emissive change, not just a
tint:

1. **Broken** — boarded/collapsed/dead; grey variant, damage decals full.
2. **Under repair** — scaffold or tarp swap + hammer-tap loop + progress ring;
   assigned helper visibly works it if stationed nearby (speed bonus is
   systems' call; the *sight* of a neighbour fixing your street is the point).
3. **Patched** — whole again but plain: new timber unpainted, window glazed
   but dark, lamp fixed but unlit. In a grey area it stays desaturated.
4. **Restored** — only completes its look when the area is freed: painted
   local colour, window warm-lit with silhouette, lamp sodium-warm with halo
   + pool (Bible §3 lamp grammar), hut repainted bright, sign hand-painted
   over the grey form. If repaired before liberation, stage 4 dressing flips
   automatically during the liberation wave, house-by-house with the windows.

Materials are consumed on Confirm; cancelling before the first hammer tap
refunds in full. Repair progress persists in save per slot. Liberation wave
(Bible §6) already fades damage decals and drops scaffolding area-wide —
player repairs and liberation dressing use the same decals/variants, so they
can never contradict each other on screen.

## 7. Helper stations

Authored slots in freed areas (one recruitable helper stationed per freed
area to start; three station types, from World Architecture). A station is a
*place a neighbour works*, dressed locally — not a menu with a hat.

| Station | Silhouette props | Accent (rationed) | St Leonards dressing |
|---|---|---|---|
| **Boffin bench** | workbench, coil stack, tool board, kettle | cyan only as tiny gadget glint | bench inside a repainted beach hut, Bottle Alley arch |
| **Medic corner** | camp bed, screen, defib box, cross sign (drawn) | green-freed cross, muted | bus-shelter corner on the prom, Warrior Square edge |
| **Breakwater post** | shield rack, baton stand, harbour rope, lantern | charcoal + thin orange shield-edge stripe | pier-gate post, Grand Parade end |

**States:** *Empty slot* — chalk outline + grey-form `HELP WANTED` sign;
*Assigned* — helper present (idle anim from shared rig), props out, warm lamp,
hand-painted name sign (*"PRIYA — MEDIC"*; place-named survivors keep their
home voice/dressing wherever they settle); *Away* (on quest) — props covered
with tarp, sign flips `BACK SOON`, portrait greyed in UI; *Damaged* — props
scattered, tarp torn, helper still functions, Repair card enabled;
*Upgraded tier 2* *(tune)* — awning + extra crates + banner, one mesh swap.

**Assign UI — no modal:** tapping Helper Station card (or the slot) swaps the
tray contents in the same rect to helper portrait chips (56px, name + role,
greyed + reason if unavailable: *"Dot's on the pier."*). Confirm in the usual
BR spot; Cancel returns to piece tray. Station benefit shows as one chip in
the TL buff row — never a new permanent HUD element. Dialogue with a stationed
helper uses the standard dialogue panel (build exits first, §3.3).

**Place variants (same silhouettes, local accent):** Edinburgh — sandstone
bench nook in a close, slate-topped barricade stone; Wales valley — slate +
chapel-hall noticeboard, timber from the hillside; northern mill town — mill
brick + canal-side post, cobble-sett planters; London — stock-brick/stucco
square, bus-shelter Medic corner. Materials swap atlas cells/instance tints
only — zero extra bound textures (Bible §9.3, 8 binds total).

## 8. Performance ledger (inside Bible §9, not on top of it)

- Barricades/sandbags/planters: 1 instanced draw per type; placed caps in §5
  keep them inside the props budget. Destructibles already counted in props.
- Build overlay: ghost 1 draw (transparent, <5% screen), slot markers 1
  instanced draw, progress rings in the ground-decal pool. **≤3 extra calls,
  build mode only**, absorbed by env merging headroom (typical combat ≤56/60).
- Stations: merged props ≤2 calls each, counted as landmarks/signage.
  Helper NPC counts toward the 10-typical/14-hard alive cap.
- State changes are instance colour/matrix/decal-alpha writes on transition
  only — zero per-frame allocation, zero new render targets, transparency
  stays <30% (ghost + markers are the first cut under load, after rain).
- DOM tray/header: transform/opacity only, text update-on-change, tray scroll
  is snap-scroll within its rect. UI never costs the 30fps floor.

## 9. Accessibility (non-negotiable, Bible §8)

Targets ≥44px (tray cards 72×60, Confirm 84, Rotate/Cancel 56); validity is
icon + text + hatch, never colour alone; paper-on-ink ≥7:1, amber text
≥4.5:1; greyscale screenshot must still read valid/invalid and
broken/repaired (luminance + silhouette); reduced-motion kills card lift,
marker pulse and pop-in (fade instead), colour change stays; flashing ≤2Hz;
text scale 100/115/130% tested at 740×360 per §3.3; one-thumb tray reach,
no drag precision anywhere in the flow.

## 10. QA / screenshot gates

1. **Collision overlay:** build mode at 740×360 and 915×412 with rects drawn —
   zero overlaps, thumbs clear of tray, ghost readable in centre safe zone.
2. **Grey/freed pair:** same barricade + station + repaired hut, same camera,
   `lib` 0 vs 1; next street still grey in frame; greyscale pair still reads.
3. **State strip:** one prop per type photographed intact → 66% → 33% →
   destroyed → repaired; silhouette alone tells the state.
4. **Place gate:** HUD-hidden build shot nameable as St Leonards (beach/prom/
   pier in frame); Edinburgh variant reads sandstone/closes, not reskin.
5. **Fairness:** silence cast mid-build → combat HUD in one frame, no spend;
   telegraphs readable over debris/rubble at `lib` 0/0.5/1.
6. **Perf:** worst frame with 12 barricades, ghost up, rain on, 10 alive —
   inside ≤60 calls / ≤150k tris, minute-10 thermal 30fps floor on Neil's
   phone. Honest label until then: high-end mobile, not AAA.

## 11. Open decisions for Neil (defaults recommended, boss rules)

1. Piece set: ship the 5 cards in §3.1, or cut Planter & Bunting to post-v20?
2. Build allowed in contested areas (default: yes, barricades only; stations
   and planters freed-only), or freed-only for everything?
3. Materials: timber/scrap/cloth names + costs, Remove refund 50% *(tune)*.
4. Caps: 12 barricades / 8 planters per zone — enough to feel like yours?
5. Station benefits (heal-over-time corner, gadget recharge bench, defence
   post) — systems proposal needed before UI chips are finalised.
6. Destructible reset: grey resets on re-entry, freed persists (default §4).

**Bottom line:** build mode is the street-sign UI doing one more job — tray
where the thumbs already are, ghost honest about valid/invalid, pieces that
break and mend in silhouette, neighbours visibly stationed in places that
look like themselves, colour earned area by area and never faked by a repair.
£0, inside the Bible ledger, crisp at 740×360 on Neil's phone.
