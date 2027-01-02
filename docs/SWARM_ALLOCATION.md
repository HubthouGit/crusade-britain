# SWARM_ALLOCATION.md — the lead's agent team (rev20, 2027-01-02)

Roster home for the lead swarm dispatched rev10 on Neil's directive
("create as many agents to help you"), refined rev11 (priority streams),
rev13 (agents Q + R added), rev14 (delivery roadmap), rev15 (first
delivery: agent D, J8). Referenced by STATE.md and WORK_ALLOCATION.md
since rev10; this file now exists to hold the live roster.

**Chain of command:** Neil is boss (final word, canon, hosting,
spending). The lead (Nox/team session) coordinates, builds slices,
integrates and reports. Swarm agents are lead-allocated roles — the
Shared Pool stays 100% open and no named external AI quota is claimed
by the swarm. External pool AIs (Claude, ChatGPT, Gemini, Grok, Copilot,
Antigravity, Jules, OpenCode) still claim work only via Neil, per
rev7 (`ALLOCATION_REV7_FREE_CODERS.md`, `allocation.json`).

**Execution protocol (unchanged):** agent builds a slice → agent Q
grafts it (0 conflicts required) → agent P headless-validates →
agent R runs the 28-check regression suite → lead logs it in
CHANGELOG/SESSION_LOG/STATE. A checkpoint counts only on
graft-PASS + validation-PASS + regression-PASS. Silence invariant and
£0 rule apply to every slice. Minting/hosting a build needs Neil's
explicit per-build approval.

## Status of the original pool jobs

J1–J16 are delivered across v73–v100 (barks v73, freeze v76, potato LOD
v82 + v100 governor fix, interior instances J9 fix in v100, NPC/mini-boss/
big-boss models + anims v91–v98 — Wave 2 CP21–27). `POOL_JOB_LIST.md`
remains the historical record; residuals are tracked below as CP28+
and the open queue, not as reopened J-jobs.

## rev20 roster — re-tasked to the open queue (2027-01-02)

Critical path: **G (CP28) → F (CP29) → N (CP30) → K (CP31)** …
every step through Q graft → P validate → R regression.

| Agent | Role | rev20 assignment | Gate |
|---|---|---|---|
| G | Enemy/boss rig | **CP28 — Big Boss #1 phases + entrance anim** (Mayor of Hastings; uses the CP27 arms pivot). Next slice. | Q+P+R PASS |
| F | Character models | CP29 — Big Boss #2 model + signature weapon (spec: `DUNGEON_INSTANCES.md` roster) | Q+P+R PASS |
| N | Class kits/wardrobe | CP30 — Big Boss #2 anims + phase-change VFX; then CP34 cloth/hair pass | Q+P+R PASS |
| K | Strongholds/boss | CP31 — end-game boss model + arena piece | Q+P+R PASS |
| D | Perf/LOD (J8 delivered rev15) | Standing potato-budget guardian (CB28/CB75 watch); CP35 material + CP36 post-processing re-checks against the fixed v100 pipes; UX1-on-v76 flake + medium-tris soft target watch | Ledger tests PASS |
| A | Game systems | District wiring residuals (doors/spawns); CP38 boss intro/death cinematic hooks | Q+P+R PASS |
| B | World/district | Hastings Old Town completion slice (within Neil's existing canon picks) | Q+P+R PASS |
| C | Data/Beacon Wire | BeaconOS camera/photo-quest slice spec + data (no device APIs); Wire gate residuals | Spec review by lead |
| E | Interiors | Interior-instance residuals; CP31 arena-piece support to K | Q+P+R PASS |
| M | BeaconOS/phone | CP33 VFX/particle system; landscape-map support with O | Q+P+R PASS |
| O | HUD/phone | Landscape map proof; phone-HUD residuals | Headless checks PASS |
| H, I, J | County packs | Data prep only — **standby for Neil's county picks**; no new county minted without Neil | Neil decision |
| L | QA/audit | Land `fix/qa-ci-harness` checklist + QA CI rerun on live v100 (with Nox); licence/credits sweep | CI green |
| P | Validation (INT) | Headless-validates every slice before merge (unchanged) | — |
| Q | Graft pipeline | String-replacement grafts + conflict detection for every slice (unchanged) | 0 conflicts |
| R | Regression suite | Permanent 28-check suite on every build (unchanged) | 28 PASS |

After CP31: CP32 end-game boss 3-phase anims (G), CP33 VFX (M),
CP34 cloth/hair (N), CP35 materials (D), CP36 post-processing (D),
CP37 hero refinement/body variety (F), CP38 cinematics (A),
CP39 integration graft + full regression (Q/P/R), CP40 polished
release (lead + Neil hosting gate). Note: CP40's target build number
predates the v100 fix build — renumber at minting time.

## AWAITING NEIL (agents must not decide these)

- Hosting/publishing any build (v100 push is packaged and ready —
  see lead's report; per-build approval then applies again).
- County picks: which counties, list size, Act II route, London gate.
- Optional 5th class (The Postie); co-op priority; pricing/store route.
- Zone 1 Dot retirement vs Hastings canon rescue; Dot house vs station.
- Interior fade policy; progression cap/branches/charm; release A/B/C.

## History

- rev10 (2026-12-31): 16 agents A–P dispatched across J4–J16 + INT.
- rev11: priority streams P1 render/art (D/F/G/N) → P2 systems → P3 data/QA.
- rev13: Q (auto-graft) + R (regression suite) dispatched; 11 free
  agents continued in parallel streams.
- rev14: delivery roadmap + 20-checkpoint tracking (`ROADMAP.md`).
- rev15: D delivered J8 potato LOD (v82 predecessor; hardened in v100).
- rev19: allocation.json `leadSwarm` block (18 agents) — roster detail
  corrected/continued here at rev20.
- rev20 (2027-01-02): J1–J16 closed as delivered; swarm re-tasked to
  CP28→CP40 + CI harness + Hastings/BeaconOS residuals; this roster
  file created (was referenced but missing).
