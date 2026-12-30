# Crusade Britain — Audio Design (£0 procedural Web Audio)

Neil-approved audio pass. Canon tone: gritty dark, satirical teeth, cinematic,
British. No samples, no external files, no licence exposure — every sound is
synthesised in `slice/audio-module.js` (`window.CBAudio`), ready to graft into
the next build after v21 graphics (file ownership respected: v20/v21 untouched).

## Core idea
**Grey areas sound filed. Freed areas sound lived-in.** One adaptive system,
driven by state the game already tracks:

```js
CBAudio.init(); // on first tap (browser autoplay rule)
CBAudio.setState({ liberation: 0..1,   // current area grey->colour
                   combat: 0..1,       // enemy aggro intensity
                   dayNight: 'dawn|day|dusk|night', // real local time
                   rain: 0..1,
                   area: 'promenade|street|square|house' });
CBAudio.sfx('arcRivet'); CBAudio.sting('liberation');
CBAudio.setVolume('master|music|sfx|ambience', 0..1); // persisted localStorage
CBAudio.mute(true);
```

## Music — one loop, transformed (not track-swapped)
- D dorian folk-British loop, 72 BPM, 8th-note scheduler with 0.25s lookahead.
- Grey: Dm–B♭–Gm–A, detuned sine pads (Mandate wrongness), fog drone, no melody.
- Freed: Dm–B♭–F–C, warm triangle pads, folk-whistle melody fades in with
  liberation, bodhrán-ish hand drum. Colour returning is heard as harmony
  resolving — same loop, healed.
- Combat: low pulse + hat ticks + saw ostinato scaled by `combat` intensity.
- Night: sparse high piano sparkle. Liberation sting: Dot's bell partials +
  rising folk chord + FREED stamp, music ducked.
- Dot's Bell motif: inharmonic bell partials (1, 2.02, 2.74, 3.76, 5.4) —
  boat bell, quest accept/complete and liberation all share it.

## SFX catalogue (36, all synth recipes in module)
- **Breakwater:** shieldBlock, baton, taunt (cloth-and-iron, nothing sci-fi).
- **Boffin:** arcRivet (dry single-shot zap), teslaKettle (arc crackle),
  thermiteJar (glass+whoomph), peerReview (charge-beam; paper-stamp variant
  in spec for debuff use).
- **Scrapper:** cricketBat willow *thock*, punch, dash whoosh.
- **Street Medic:** defib charge/thump, heal chime arpeggio, barrier swell.
  Heal sounds are never reused for damage.
- **Silence fairness set:** silenceTelegraph (fixed pitch minor-2nd shimmer,
  identical every cast, music ducks −55% so it is never masked),
  silenceHit (downward, no hurt/HP sound — silence itself does no damage),
  silenceDodged (rising whoosh), silenceCleansed (3-note bell),
  silenceInterrupted (shatter), silenceExpired (quiet single note),
  lockedSkill (196Hz denied click, distinct from damage).
- **World/UI:** crateSmash, buildPlace, loot, potion, hurt, death, enemyHit/Die,
  footstepWet, stampVoid (heavy downward), stampFreed (thud+bell),
  form27b (paper shuffle+stamp), uiTap/uiBack, questAccept/Complete.
- Stings: liberation, bell, quest, boss.

## Ambience — St Leonards, state-mixed
Persistent filtered-noise layers (one shared 2s noise buffer):
sea/shingle (LFO swell, loudest on promenade), wind, rain hiss, Mandate fog
drone (gain = 1−liberation), Broken House room tone. Occasional state-gated
events: gulls on the prom by day, birdsong only in freed areas at dawn/day,
owl at night. Liberation is audible before it is explained: drone leaves,
birds arrive.

## Phone performance & fairness
- Voice cap 24, nodes created per hit and disconnected on `onended`,
  one reused noise buffer, no convolver, compressor on master.
- Suspends on tab-hide; unlocks on first tap; volumes persisted.
- Fundamentals in phone-speaker range; sub is seasoning, never sole cue.
- Accessibility: silence telegraph is visual + audio (never audio-only),
  no sudden loud peaks (compressor + capped gains), separate volume sliders,
  mute. Test at 50% phone volume, screen covered: telegraph vs dodged vs
  cleansed, VOID vs FREED must be distinguishable.

## Graft checklist (next build)
1. Inline `audio-module.js`; call `CBAudio.init()` in existing tap-to-start.
2. Each frame/zone change: `setState` from liberation/combat/day-night/rain/area.
3. Replace `pe()` beeps with `sfx()` calls at combat/quest/UI sites;
   silence cast start → `sfx('silenceTelegraph')` same frame as ring.
4. Settings UI: four sliders + mute wired to `setVolume`/`mute`.
5. Phone test: grey street → free Norman Road → hear drone leave, whistle enter.

## Deferred
Voice acting (none, £0), per-zone regional music variants (Wales/Scotland
instruments via same system), bandstand brass in freed Warrior Square,
queue murmur layer, co-op positional audio.
