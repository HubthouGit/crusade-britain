# Crusade Britain — finalisation and release handoff
Date: 2026-12-30
Status: RELEASE IN PROGRESS — not a completed game or release.
Authorisation: Neil requested finalisation and GitHub upload. This branch contains the release handoff only; it does not publish or replace a game build.

## Baseline and conflicts
Read AGENTS, STATE, RULES, CANON, BUILD_LINEAGE, TODO and LICENCES before integration. STATE header says local v70 FreeCoders and live v68 SharedPool; its build table says live v59 and lists v61/v66 as latest local. Root ChatGPT handoff is stale at v66. TODO also references v67/v68 and older hosting gates. Verify actual main tree, build filenames, hashes, hosted index, manifest, SW and deployment before selecting a base. Never infer deployment from documentation alone.

## Ordered release work
1. Reconcile actual version lineage, existing PR conflicts and deployment baseline. Preserve all prior builds; reserve new version only after confirming latest existing number.
2. Integrate Potato morphAttributes fix and remaining merged-mesh LOD; run syntax, viewport, Silence, quest chain, draw-call/triangle checks. Target <=40 calls / <=60k triangles on Potato and <=60 / <=150k Medium. reference phone phone measurements are separate from headless results.
3. Complete real texture atlas Phase A against V25_CC0_TEXTURES.md; check per-asset provenance and in-game credits, A/B grey/freed screenshots, procedural fallback. Do not treat search images as licensed assets.
4. Complete rounded CPU-skinned hero pack, one draw call and fallback; verify walk speed and combat hitboxes.
5. Complete Hastings Old Town staged geometry, doors, actors, rescue order and Dot's Bell wiring without changing canon.
6. BeaconOS capture, Photos, evidence board, before/after and witness photo quests; landscape district map.
7. Beacon Wire interval gate and duplicate delivery; endearment quest integration; pubs and 3D interiors; driving and Mandate Attention; county wrapper. Do not silently resolve canon decisions.
8. Run release audit: all inline JS syntax, boot landscape 740x360 and 915x412, portrait gate, feature tests, Silence fairness, quest chain, accessibility, save migration, licence ledger, screenshot and. Record actual counts and failures. No claim of finished game until acceptance criteria met.
9. Package single HTML, preserve versioned builds, update README, STATE.md, state.json, TODO, CHANGELOG, SESSION_LOG and release handoff. Verify uploaded bytes/hash, GitHub commit and Pages deployment if explicitly authorised for that exact build. Existing PR #1 conflicts require reconciliation, not force merge.

## Known release risks
- Existing generated art marked prototype-only/unverified in LICENCES.md; public distribution needs provenance review.
- Existing headless tests are not proof of Android performance or visual quality.
- Silence invariant: zero HP loss; main weapon, main ability, movement and potion always work; only skills 2–3 lock 2s; 0.9s telegraph; no indoor Silence casters.
- Grey returns to colour per liberated area only. Keep canon and release scope separate.
- Do not overwrite main or hosted index during preparation. This handoff is a draft release branch; no game code, assets, hosting, or canon changed.
