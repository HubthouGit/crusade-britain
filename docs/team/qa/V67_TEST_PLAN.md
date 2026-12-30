# v67 HUDTidy test plan (CB Tester)
Base for comparison: v66 (0124f7c, SHA 45de714e…d600). Do not overwrite v66. £0, canon locked, report to Neil.

1. Syntax: node --check on every inline script (v66: 85/85).
2. Boot: headless file:// load, 0 console errors and 0 page errors, CB66 and CB24 present.
3. Silence regression (CB Audio acceptance S1–S3):
   - Every Silence cast goes through one canonical cue, identical on every cast, starting with the ring, and sets CB_SILENCE_ACTIVE.
   - Music, SFX and barks duck during Silence and come back afterwards.
   - 0 captions or pills during Silence even with NO caller flag (barks and boss intros). Captions already showing are cleared.
   - The 1.1 s heckle warning is never cut or replaced.
   - Captions hold for 3.4 s, there is a 0.5 s wait after Silence, and only one bark caption shows at a time.
   - Idle for 10 s or more: 0 captions, 0 audio starts.
4. Caption/HUD overlap at 1280×720, 740×360, 915×412 and 390×844 against the quest tracker, location HUD, landscape gate, SILENCE text and #cb24bark. Measure bounding boxes.
5. Suppression flags: telegraph, serious, talk and Reduced, both with and without caller flags.
6. Quest-chain smoke with the Queue walk_out fix (from /workspace/cb-narrative/QUEUE_WALKOUT_REVIEW.md):
   - Negative test: teleport leaves the queue more than 12 m behind, and the gate must not open.
   - Lead the queue to within 12 m, wait for CB24.state().queueState === "arrived", then interact. The gate is the queue head within 5.5 m of (30,50).
   - Played check using normal movement (about 20 s headless).
7. Diff v67 against v66: list changed areas and confirm no canon or pack changes.
Output: PASS / PASS WITH RISKS / FAIL, exact counts against v66, and a not-verified list.
