# L7 — Onboarding / accessibility / balance (Lane C, v53 data proof)

Status: **sign-off-ready data proof; NOT grafted, NOT hosted, no build
touched.** Neil reallocated Claude LARGE JOB L1–L8 to the Nox team
2026-12-30 (Claude paused ~14:50 GMT). Latest local v47, live v29.
£0, canon locked, silence invariant untouched. Overlay:
`slice/v53-l7-onboarding-overlay.js` (`window.CB53`). Sources:
CLAUDE_LARGE_JOB.md L7, RULES.md (accessibility floor + silence),
N4 `PROGRESSION_ONBOARDING.md`, CLASS_DESIGN.md, CB50 progression.

## First-run flow (12 beats, `CB53.FIRST_RUN`)

One verb at a time in the locked St Leonards start; every beat
skippable on replay, none timed, **none requires skills 2–3**:

1. **Accessibility first** (title, before world): text size, captions,
   reduced motion, control size — defaults are the accessible ones.
2. Landscape gate (plain rotate prompt; portrait never broken HUD).
3. Class pick: Breakwater/Boffin/Scrapper/Street Medic, icon + words,
   never colour alone; "every class can finish alone" stated.
4. Move (house) → 5. Interact (≥44px, action-labelled) →
6. Beacon Flame volunteer beat (no fail/timer) → 7. Main weapon →
8. Skill 1 ("always works, even when Silenced" — said before Silence
exists) → 9. Potion (cleanses, previewed) → 10. Repair/trust/chalk
marks with Dot → 11. Beacon Phone (notifications never interrupt
combat/Talk/Silence) → 12. **Silence tutorial, last, outdoors.**

## Silence taught fairly (`CB53.SILENCE_TUTORIAL`)

Outdoors only, ≥6m clear apron, guaranteed on-screen telegraph, one
rooted caster, LOS+range. Beats: **SEE** 0.9s ring radius 2.0 +
caption `[Silence ring — step out]` + shape/icon · **DODGE** out
(traction floor: wet/shingle can never make escape unfair) ·
**TAKE IT** once in safety: 0 HP shown, no slow, only skills 2–3
greyed with numeric 2s countdown · **FIGHT THROUGH** with main +
skill 1 + potion (potion cleanses) · **GRACE** 3s / 8s caster
cooldown, no stacking. Tutorial cannot be failed, only skipped/
repeated at a rota station. Sequencing: this is first Silence
exposure; first silence boss stays Castle Binder; Kent caster
taxonomy must not teach Silence earlier (L1 gate).

## Accessibility contract (`CB53.ACCESSIBILITY`)

RULES floor is already binding; detail below is sign-off-ready.

- **Targets ≥44×44 CSS px**, ≥8px spacing, at 740×360 and 915×412 —
  phone tiles, dialogue Continue, padded map-pin hit areas.
- **Captions:** all speech with speaker name, no auto-advance by
  default; audio cues captioned (`[bell]`, `[queue shuffling]`,
  `[Silence ring]`, `[telegraph]`) with direction arrow + words.
- **Colour never the sole signal:** liberation = lamps + chalk +
  FREED stamp + trust words; Silence = shape + icon + caption +
  countdown; telegraphs shape/pattern + words; class = icon + name +
  silhouette; trust = words; loot tier = name + icon + text.
- **Text scaling:** 0.85/1.0/1.15/1.3/1.5, no clipping at 740×360;
  at 1.5 minimap may auto-collapse (player choice wins).
- **Reduced motion:** respects OS `prefers-reduced-motion` + in-game
  toggle; kills shake/hit-stop/parallax/flashing pulse (steady ring +
  shrinking arc); **telegraph timing/honesty identical**.
- **Controls:** keyboard remap, touch size/opacity/left-handed
  mirror (proposal), hold-vs-toggle interact, no rapid-tap QTEs, no
  timed choices, pause anywhere solo.
- **Assist:** free hints, puzzle assist/skip, enemy-damage slider,
  telegraph safe-direction arrow (timing unchanged), opt-in
  auto-potion prompt. Assist never locks content/endings and never
  touches silence rules.
- **Photosensitivity:** no strobing; flashes capped/removed under
  reduced motion.

## Balance, sign-off-ready (`CB53.BALANCE`)

Numbers are CLASS_DESIGN's v17-tested base as **starting points, not
tuned**; Neil approves values, phone playtest retunes. Core loop =
main + skill 1 for every class (Breakwater 180HP tank, Boffin 110HP
gadget DPS, Scrapper 130HP striker, Street Medic 150HP healer;
full table in overlay). Invariants: skills 2–3 never survival-
critical or required; no MP/CD on whiff; Silence identical solo/
co-op/tier; scaling changes bands/composition/loot only; cap 40 /
branch every 5 / charm approved (CB50); every class solo-clears, no
enrage/DPS checks, personal loot, wipe = checkpoint, no penalty.

## Sign-off table (Neil: yes / change)

| Choice | Proposed | Alternative | If changed |
|---|---|---|---|
| First-run order | accessibility → … → Silence last outdoors | shorter (merge phone/repair) | Silence still fair/outdoors |
| Text steps | 0.85–1.5 (5 steps) | 1/1.25/1.5 | HUD retest 740×360 |
| Reduced motion | OS pref + toggle | in-game only | no fairness change |
| Assist | slider + safe-arrow + hints/skip | hints only | nothing locked either way |
| Class numbers | CLASS_DESIGN base | retune post-phone-test | balance pass |
| Respec/class change | free at rota station | respec only | save gains classId/slot |

## Gates

Integrator graft + 740×360/915×412/portrait checks (≥44px measured,
captions visible, 1.5× text unclipped, reduced-motion ring honest),
silence-tutorial playthrough, then Neil Samsung A07 verdict — headless
is a smoke test only. Nothing hosted without Neil.
