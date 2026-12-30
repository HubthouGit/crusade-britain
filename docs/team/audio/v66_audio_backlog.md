# Crusade Britain v66 — Audio backlog (CB Audio, 30 Dec 2026)
Read-only review of Crusade_Britain_v66_EnemyVoice.html. £0, canon locked, silence invariant. v66 is not to be overwritten. Any fixes go in a new version.

## What works
- Procedural CBAudio module (lines 4877–5135): no samples or licences, separate master/music/sfx/ambience buses, saved volumes, and mute.
- The audio starts only after the start tap (CB21 graft, lines 5777–5789), so it respects browser autoplay rules. Every call to it is guarded.
- Attack and potion buttons have SFX. A heckle telegraph SFX exists (line 6879).
- Ambience layers (sea, wind, rain, fog, room) follow the setState area and liberation values.
- The CB66 Enemy Voice pack has captions for all 42 barks and 4 boss intros. It adds text only and does not touch audio, so the silence cue is intact.

## What's missing
- Silence cue mismatch: the cue that plays is ah() at line 4512 (880 Hz, 0.2 s, plus "SILENCE — MOVE!" text and ring). The documented CBAudio silenceTelegraph at line 5073, which ducks the music, is never called, so other audio can play over the live cue.
- CB66 captions aren't wired up. Nothing in the game calls them, bark suppression during Silence depends on the caller passing opts.telegraph, boss intros have no suppression, and captions overlap the quest tracker, the location HUD on phones, and "SILENCE — MOVE!".
- Zone stingers: CBAudio.sting only has liberation, quest and bell, and nothing in the build calls sting(). setState is called once at start and gets no area or zone updates. No zone or district entry stinger exists, even though WORLD_ARCHITECTURE.md mentions a gate/stinger.

## Top 3 priorities
1. Make the silence cue canonical. Route the Silence cast through one cue that is identical every cast, starts with the ring and ducks music, barks and SFX for its duration. ah() and silenceTelegraph need to become a single path, with the sound kept as-is and only the routing changed.
2. Wire the CB66 captions safely. Call them from the real bark and boss-intro triggers, block or clear captions while a Silence is active (enforced inside CB66 rather than left to the caller), give "SILENCE — MOVE!" top z-order, and move captions so they don't cover the quest tracker or location HUD.
3. Add zone stingers and area state. On district or zone entry, call setState({area}) and play a short procedural stinger (£0, synthesised in CBAudio). The stinger must never fire during an active Silence.
