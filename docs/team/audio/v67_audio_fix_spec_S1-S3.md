# CB Audio fix specs S1–S3 (sent to CB Developer 30 Dec 2026, CB Tester copied)
Scope: cue timing and silence-cue integrity only. Layout belongs to CB Graphics HUD. Build on v66 as a new file; never edit v66. £0, canon locked.
CB Developer has queued this as a separate file after v67 HUDTidy (working name v68_SilenceCue). Implementation waits on Neil's direct yes.

S1 Canonical silence cue (high). The Silence that plays now is ah() at line 4512 (880 Hz sine, 0.2 s, "SILENCE — MOVE!" text and ring). CBAudio silenceTelegraph (line 5073), which turns the music down, is never called. Fix with one path: every Silence cast calls one function that plays the same cue every time, starts on the same frame as the ring, and turns music, SFX and barks down for the whole telegraph window, then restores them. Keep the cue's sound exactly as canon has it; only the routing changes, and nothing else may replace the cue. Set a flag such as window.CB_SILENCE_ACTIVE (true from cast to resolve) that other systems can read.

S2 Automatic caption suppression during Silence (high). Suppression currently happens only when the caller passes opts.telegraph. Inside CB66, check CB_SILENCE_ACTIVE so new barks and boss intros are dropped or queued while Silence is active, whatever the caller passes. When a Silence starts, clear any CB66 caption on screen and any #cb24bark pill (lines 6518–6541). Exception: the heckle telegraph must stay readable, so no new cb24 message may replace it during its 1.1 s window.

S3 Caption timing (medium). Keep the 3.4 s hold. Queued barks wait at least 0.5 s after Silence resolves. Only one bark caption shows at a time across CB66 and cb24; new ones replace the old or queue, never stack.

Acceptance (CB Tester): Silence plays the identical cue on every cast. No bark or boss intro caption appears during an active Silence, even if the caller sets no flag. Music and SFX go down during Silence and come back afterwards. The heckle warning is never cut short. No new console errors.
