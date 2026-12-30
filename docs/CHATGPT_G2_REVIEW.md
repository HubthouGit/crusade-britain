# ChatGPT G2 Enemy Voice — Nox review (2026-12-30)
Accepted and grafted into v66 EnemyVoice (base v65 untouched, not hosted, live v59).
- Pack verified independently: Python validator rerun 12 PASS; 42 barks (7 factions x 6), 4 boss intros, 3 hero responses, 49 records.
- Quality: faction voices distinct (caseworker procedural, heckler mockery, enforcer matey threat, binder hushed, mayor performative, zombie echo, war captain respectful — fits defecting-captain canon). Prime Mandator plain ("I kept you safe."), no endearment, no hero choices.
- Runtime graft CB66 implements the designed contract: seeded shuffle-bag per faction, weaponised cap 1 per enemy per encounter (persisted cb66-enemy-voice-v1), 12s per-enemy / 4s global cooldown, echo does not consume quota, serious/telegraph/talk suppression, Reduced suppresses optional weaponised, captioned top-of-screen bark (no bottom prompt), boss intro pre-fight/skip/>=1s grace/zero effects, hero choices voice-only equal outcome.
- test-v66.mjs 17 PASS / 0 FAIL / 0 errors at 740x360, 915x412, 360x740; silence invariant held. Headless only; Neil A07 verdict pending.
- Limits: barks triggered via CB66 API, not yet wired to live enemy AI spawns; regional authenticity human review; G1 flags (parody roster sign-off, helper placements) still Neil gates, not decided here.
- Allocation rev5 (Neil): open pool 20 split equally Claude/ChatGPT/Gemini/Grok +5 each => Nox/team 35, Claude 25, ChatGPT 30, Gemini 5, Grok 5, pool 0, total 100.
