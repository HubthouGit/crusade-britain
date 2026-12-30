# ChatGPT G1 review — merged by Nox 2026-12-30

Three uploaded copies of QA_BEACON_WIRE_COUNTY_NOTICES.md were byte-identical (md5 61d7755bec6aaf416cf1aa915ab84881); filed once as QA_BEACON_WIRE_COUNTY_NOTICES.md.

Accepted: counts/schema PASS (233 = 150 county + 32 leaders + 3 Mandator + 48 player, unique IDs/texts independently verified in v65 test).
Applied in v65 BeaconWireQA (CB65 adapter, base v64 untouched):
- Explicit delivery status delivered/queued/duplicate/suppressed-serious/held-finale-gate/rejected (no masked queued null).
- Idempotency persisted (cb65-wire-qa-v1); repeated hooks return duplicate.
- Grey official/world broadcasts delivered with sentWhileDark=true; rota queued and flushed on freed.
- Serious/finale suppression for optional pop-ups; London lib-* notices held until per-area liberation flag.
- worldReaction honours act/family/stance/minTier, persisted drawn IDs + cooldown (no repeat after reload via CB65 path).
- Extended validator: unique text, required fields, triggerMeta batch/interrupt, grey metadata vs badge, parody badgeText/stanceTag, total 233.
- Rumour map: 30 rumour notices with witness-photo vs discovery-route-required, optional, never blocks progress.
Tests: test-v65.mjs 16 PASS / 0 FAIL / 0 errors (740x360, 915x412, 360x740), silence invariant held. Headless only; Neil A07 verdict + hosting approval pending. Live remains v59.

Still gated (not silently decided): parody roster/legal sign-off, helper placements/geography vs canon, local-voice review, v47 internal 120s timer not routed through CB65 (known limit), finale event wiring in campaign. G1 closed as review; G2 now ChatGPT's claim.
