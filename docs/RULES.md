# RULES.md — hard rules for every AI and human on Crusade Britain

Last updated: 2027-01-02. These override convenience, difficulty, realism
and any single doc. Changing a rule needs Neil. Neil directive
2027-01-02: the Samsung phone-verdict clause is removed — a headless
QA pass is sufficient test evidence; hosting/publishing still needs
Neil's explicit approval for that build.

## Money and publishing

- **£0 only**: free software, free/CC0/CC BY assets with licences checked,
  no paid tools/services/hosting/asset packs/store fees. Flag cost; stop.
- **Nothing hosted, published, posted or shared publicly without Neil's
  explicit approval for that build/action.** Live build is v59 ShortlistComplete — `STATE.md` is the source of
  truth for the current live/latest build; check it, don't hardcode from here.
- No accounts/passwords in chat, code or docs. Neil sets credentials himself.

## Silence fairness (invariant, tested every build)

Enemy Silence, in every zone, Stronghold, boss, tier and party size:

- **0 HP loss. No movement slow.**
- Main weapon, main ability (skill 1), movement and potion **always work**.
- Only skills 2–3 lock, for **2.0 s**. No stacking/refresh; 3 s grace after.
- **0.9 s ground telegraph ring** (radius 2.0); walk out to dodge. Ring is
  honest, guaranteed on-screen, traction floor so wet/shingle physics can
  never make escape unfair.
- Potion cleanses. Caster rooted while casting; 8 s cooldown.
- No quest/puzzle/boss may require skills 2–3. Zero silence casters indoors
  or anywhere telegraph space can't be guaranteed (twittens, small rooms).
- Same family: slams/hecklers telegraphed and dodgeable; no hitscan through
  walls; LOS + range required; no MP/cooldown consumed on whiff.

## Fairness generally

- Scaling (county tier, London proximity, co-op, hardware tier) may change
  HP/damage bands, composition, adds, loot, Mandate Attention — **never**
  silence rules, telegraph honesty, quest/helper availability, puzzle
  solvability or solo-clearability. Every class solo-clears; no enrage/DPS
  checks; wipe = checkpoint respawn, no penalties; personal loot.
- No soft-locks, no progress-deleting timers, no real-time waiting gates,
  no grind gates. Day/night (real clock) never changes stats/loot/content.
- Accessibility: colour never the sole signal; audio cues have visual/
  caption equivalents; ≥44 px targets; free hints + assist/skip on puzzles.

## World and look

- **Grey → colour per freed area only.** Next area stays grey until freed.
- **Place authenticity**: recognisably that place or don't ship it. Real
  geography (OSM facts, attributed; never copy Google imagery/tiles),
  landmark silhouettes, local materials/roofline/voice. Screenshot gate:
  hide HUD — can someone who knows the place name it?
- **True scale**: 1 unit = 1 m; average UK heights (man 1.758 m, woman
  1.621 m); only distances between places compress, never object sizes.
- **Modern world**: modern generic vehicles/props, no badges/logos/plates;
  rounded characters, no blocky forms; wider streets, pavements + roads.
- Style: Style-1 gritty cinematic world/tone + Style-2 character
  proportions; amber sacred/rationed; ACES teal/amber; dark but colour kept.
  Neil's reference media is the spec; never copy likeness/IP from references.
- Landscape-only. Hero central, camera pans smoothly; HUD ≤ ~15% of frame.

## Performance budgets (low-end phone design centre)

- Medium tier budget: **≤60 draw calls, ≤150k visible triangles**, dynamic
  resolution, instancing/merging, one texture atlas family, faked practical
  lights, frozen/no shadows. Potato→Ultra tiers scale fidelity only.
- AI ≤1.5 ms/frame, physics ≤2.0 ms avg; fixed timestep; no steady-state
  allocations in hot loops. Single self-contained HTML until Neil approves
  a packaging change (county packs/PWA caching are designed, not decided).

## Process

- Neil is boss; propose, then build what he approved. If he asks for a plan
  first, stop at the plan. His latest instruction wins over older direction.
- Never overwrite a build; new version file, base untouched (AGENTS.md).
- Test honestly: exact pass/fail, screenshots, what was not verified.
  Headless QA pass is sufficient test evidence. Attach/link the build
  in the announcing message.
- Licence before download; log in LICENCES.md; normalise assets at the
  border (ASSET_INTEGRATION.md) — nothing enters a build raw.
- Leave the handoff: SESSION_LOG + CHANGELOG + STATE/TODO updates, every
  session, even a failed one. Especially a failed one.
