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

## Lampkeepers' March — phone music, pomp and ceremony (Neil, 2026-12-30)

Neil's idea: opening the in-game Beacon Phone (message, menu, or turned
sideways for the landscape map) plays ceremonial march music in the spirit
of *The Dam Busters March*, with "a lot of pomp and ceremony."

### The term
"Pomp and ceremony" (British phrasing; "pomp and circumstance" is the
Shakespeare/Elgar form) means grand, formal ceremonial display — splendid
show plus the formalities/trappings around an important occasion: uniforms,
banners, processions, precise protocol. "Pomp" = splendid display;
"circumstance" in its archaic sense = ceremony/formality/ado. Shakespeare,
*Othello* Act 3 Scene 3: "Pride, pomp, and circumstance of glorious war!"
In Britain it evokes state occasions — Changing of the Guard, State Opening
of Parliament, royal weddings, Last Night of the Proms. For Crusade Britain
the twist is deliberate: the Mandate has uniforms and filing; the Beacon
Rota's ceremony is neighbours, lamps, chalk and a kettle — pomp earned by
ordinary people, played straight and warm, never mocking.

### Copyright position (£0 rule)
- *The Dam Busters March* (Eric Coates, 1954; died 21 Dec 1957) is still
  in UK copyright until 31 Dec 2027 (life + 70). Do **not** copy its melody,
  use a recording, or write a near-identical version before 1 Jan 2028, and
  even then recordings/arrangements/other jurisdictions need checking.
- Elgar's *Pomp and Circumstance* Marches (1901–1930; Elgar died 23 Feb
  1934) **are** public domain in the UK since 1 Jan 2005 (life + 70) and
  in the US (March No.1 published 1902). The composition may be used in our
  own synthesised performance at £0; specific modern arrangements/recordings
  still carry their own rights — never sample one. Benson's "Land of Hope
  and Glory" words (1862–1925) are likewise PD in the UK, but we do not need
  lyrics.
- Recommendation: compose an **original** Lampkeepers' March in the British
  ceremonial-march tradition (Elgar/Coates as genre reference, not source),
  optionally quoting a short Elgar trio phrase only as a deliberate,
  credited Easter egg if Neil wants it. Original melody = cleanest licence,
  ownable identity, no graduation-ceremony baggage.

### British ceremonial march traits to use
- **Form:** march structure — brisk opening strain, contrasting strain,
  broad singable **trio** (the Elgar template: scherzo-like outer sections,
  hymn-like trio tune people can hum), return/finale. For phone use, loop
  strain → trio → quieter trio repeat.
- **Tempo/metre:** 2/4 or 4/4, 112–120 BPM, left-right marching pulse;
  dotted rhythms and fanfare figures (rising fourths/fifths, repeated-note
  calls) for ceremony without militarism.
- **Harmony:** major key (D or G sit well on phone speakers), I–V–vi–IV
  warmth, plagal "amen" cadences in the trio, brief borrowed-chord lift
  before the final strain. Trio melody: stepwise, wide arch, long notes.
- **Orchestration (synth recipes):** brass choir = detuned saw stacks
  through lowpass with slow attack swell; side drum = filtered noise bursts
  on beats 2/4 + rolls into strains; bass drum/tuba = sine thump + low
  triangle; glockenspiel = high sine partials doubling trio melody at low
  gain; strings = warm triangle pads; church/Beacon bell = Dot's Bell
  partials (1, 2.02, 2.74, 3.76, 5.4) marking strain changes.
- **Ceremony details:** opening fanfare (3-note call), drum roll under
  message arrival, cymbal-like noise swell only on liberation/map-open,
  final strain adds bell + fuller brass. Pomp from arrangement and timing,
  not volume — compressor and capped gains still apply.

### Procedural composition spec (CBAudio)
- New API: `CBAudio.setPhone({open, app:'home|message|map|quests|settings',
  orientation:'portrait|landscape', liberation:0..1})`.
- Scheduler reuses existing lookahead loop; march is note-table data
  (strain A 8 bars, strain B 8 bars, trio 16 bars) in D major, 116 BPM.
- Phone open: world music ducks, soft Beacon bell ping, march fades in
  ~300ms. App switches never restart the march. Map landscape: same
  position, fuller brass/drums layer. Phone close: fade ~400ms back to
  grey/freed area music.
- Grey area: march muffled/thinner/slightly detuned ("No signal — Mandate
  interference"). Freed: full bright version. Liberation value crossfades
  filter cutoff + brass layer gain, same as world music transform.
- After two full loops drop to quiet trio-only so reading quests/map does
  not grate. Settings: separate "Phone march" on/off, respects music
  volume/mute.
- Fairness: silence telegraph and danger cues always cut through (music
  duck −55% as existing); march never masks them, never plays over
  cutscene serious beats unless Neil approves.
- Budget: same voice cap 24, shared noise buffer, no samples, no new
  files; march note tables are a few hundred bytes.

### Sources checked 2026-12-30
- Phrase meaning/origin: phrases.org.uk "pomp and circumstance"; Othello
  Act 3 Scene 3; archaic "circumstance" = ceremony/formality.
- Elgar marches 1901–1930, died 23 Feb 1934, UK PD from 1 Jan 2005;
  March No.1 trio = "Land of Hope and Glory" (Benson words, 1902).
- Coates Dam Busters March 1954, died 21 Dec 1957, UK copyright to
  31 Dec 2027 — excluded until then (see prior sound verdict).
