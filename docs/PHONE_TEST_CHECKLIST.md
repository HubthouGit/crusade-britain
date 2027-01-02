# PHONE_TEST_CHECKLIST.md — optional phone test (Crusade Britain; not a gate)

For Neil (boss). Written 2026-12-30, Lane A shortlist. £0, canon locked,
nothing hosted by this doc. Optional only: on 2027-01-02 Neil removed
the Samsung phone-verdict clause — a headless QA pass is sufficient
test evidence. Hosting still needs Neil's explicit okay for that
exact build.

**Which build:** latest local `slice/Crusade_Britain_v55_L4Audit.html`
(2,518,053 bytes, L1–L8 grafted v48–v55). Live hosted build is still
**v29 Graphics Finish** — https://hubthougit.github.io/crusade-britain/ —
so a live-link test only proves v29, not v55. After the coordinator grafts
the shortlist (v56+), re-run this same list on that file; the pub/music
section only applies from that graft onward.

**Known stale labels (not your fault, don't fail the build for these):**
browser tab title still says "v32 Neil Decisions" and Beacon Phone →
Software Build still says "v47". Both are text-only leftovers flagged in
`SHORTLIST_AUDIT_LICENCE.md` for the coordinator to fix at graft.

**Setup (30 seconds):** landscape, brightness up, close other apps, note
battery % and whether the phone already feels warm. If testing the live
link and it looks like old v20, close the tab fully and reopen (service
worker cache).

---

## The 2-minute test (do this one every build)

Copy the feedback block at the bottom, fill it in, send it back. That's it.

1. **Boot (0:00–0:30)** — Open the build. Title/class cards appear, no
   black screen, no freeze over ~5 s. Rotate to portrait: plain "rotate"
   gate, not a broken HUD. Back to landscape: recovers.
2. **Start + move (0:30–1:00)** — Tap **TAKE UP THE FIRE**, walk with the
   joystick for 20 seconds. Hero moves smoothly, camera follows, no
   judder that makes you feel sick, thumbs don't cover anything vital.
3. **One door (1:00–1:20)** — Walk into a shop/house door. You go inside
   without a loading screen or a stuck fade; walk back out the same way.
4. **Beach (1:20–1:40)** — Head to the promenade/shingle. Beach is there,
   tide board readable, you don't fall through the ground or get stuck
   on groynes.
5. **Phone + Wire + credits (1:40–2:00)** — Open Beacon Phone → **Beacon
   Wire**: feed opens, notices readable, close it. Then Phone →
   **Software Build**: credits scroll, text readable at arm's length.
6. **Feel check** — Phone warm? Fan-less phone will warm up; note
   *cool / warm / hot*. Any stutter when turning? Note where.

**Pass =** all six done, no freeze/crash, movement feels playable.
Anything else = note the step number where it broke. A screenshot of a
breakage beats a paragraph.

---

## Full checklist (15–20 min, when you have time / before hosting)

### Boot & menus
- [ ] Cold boot from closed tab: time to title screen (rough seconds).
- [ ] Class cards: all four (Breakwater / Boffin / Scrapper / Street
      Medic) readable, none cut off at screen edge.
- [ ] Portrait gate, then landscape recovery, twice in a row.
- [ ] Background the app 1 minute, return: still alive, no restart,
      no lost position.
- [ ] Lock screen 30 s, unlock: game resumes.

### Movement, camera, combat feel
- [ ] Joystick: walk, turn 180°, stop — no sliding/ice feel, no drift.
- [ ] Drag-to-look / camera pan: smooth, doesn't fight the joystick.
- [ ] Main weapon swings every tap; Skill 1 fires every tap.
- [ ] **Silence test (the invariant):** get Silenced by a caster — main
      weapon and Skill 1 still work, only skills 2–3 lock briefly,
      HP does not drop from Silence itself, you can dodge out.
- [ ] Potion button works mid-fight; HP bar updates.
- [ ] Die once (optional): respawn/fail state is clear, no softlock.

### Doors & interiors
- [ ] Shop door: in and out, no fade stuck, no black room.
- [ ] House/interior: furniture visible, you can walk around, exit works.
- [ ] Stronghold/Vaults door if reachable: enter, first room, back out.
- [ ] Rapid in-out-in on the same door: no duplicate rooms/crash.

### Beach & district
- [ ] Promenade → shingle → waterline walk: no holes, no invisible walls
      where you expect to walk (and walls where you shouldn't pass).
- [ ] Tide board text matches what you see (shingle/sand).
- [ ] Norman Road / Warrior Square / Grand Parade recognisable as
      St Leonards-ish; grey, run-down mood present.
- [ ] Minimap matches where you actually are; toggle it off/on.
- [ ] Hastings Old Town pocket (Old Town button): loads, walkable, exit.

### Beacon Phone, Wire, credits
- [ ] Phone opens/closes fast; home tiles all tappable, nothing overlaps
      the handset edge stealing taps.
- [ ] Beacon Wire: feed scrolls, leader/notice pop-up (if one fires)
      dismisses cleanly and doesn't block combat.
- [ ] Software Build credits: scrolls to the end, £0 footer visible.
- [ ] Settings: text size / captions / reduced motion toggles (where
      present) change something visible and survive closing the phone.
- [ ] Close and reopen the game: save/progress/Wire read-state kept.

### Pub & music — ONLY after the shortlist graft (v56+)
Skip this whole section on v55 and earlier; it isn't in yet.
- [ ] Pub door: enter the old pub, landlord/menu readable, prices shown.
- [ ] Rest/sleep: Rested buff chip appears (+5), timer/countdown sane.
- [ ] Drink: one drink, drunk effect is social/visual only — movement,
      aim, weapon and Silence behaviour unchanged; landlord cuts you
      off at the cap; water free.
- [ ] Leave and re-enter: buff/drunk state behaves (no reset exploit,
      no stuck drunk forever).
- [ ] God Save the King (phone music, only if grafted with your okay):
      plays where intended, stops/ducks when it should, volume/setting
      toggle works, doesn't blast over combat audio.

### FPS & thermal soak (optional, not a gate)
- [ ] 5-minute continuous play (street + beach + one interior): note
      smooth / occasional stutter / constant judder, and where worst.
- [ ] 10-minute mark: phone *cool / warm / hot*; any brightness drop or
      slowdown (thermal throttle) — note the minute it started.
- [ ] Battery: % at start vs after 10 min.
- [ ] If an FPS counter is visible, note the rough range in street and
      beach. (Headless numbers don't count — yours do. v20 was 90–100
      FPS on your phone; v28 ~90. Anything far below that is a fail
      worth reporting even if it "feels okay".)
- [ ] Worst single moment: screenshot it if you can, one line if not.

---

## Verdict format (copy, fill, send)

```
Build: v__ (live link / file)
2-min: PASS / FAIL at step __
Boot OK? Y/N   Doors OK? Y/N   Beach OK? Y/N
Wire OK? Y/N   Credits OK? Y/N   Pub/music (v56+): Y/N/skip
FPS feel: smooth / stutter / judder   (counter if seen: ~__)
Phone after 10 min: cool / warm / hot   Battery: __% -> __%
Worst thing: ______________________
Best thing: ______________________
Host this one? YES / NO / fix ______ first
```

Nothing gets hosted without your explicit okay for that exact build.
Headless QA pass is sufficient test evidence; this checklist is optional.
