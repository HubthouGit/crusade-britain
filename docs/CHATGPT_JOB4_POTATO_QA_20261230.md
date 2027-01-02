# Crusade Britain — Job 4 Potato-tier QA return

Base: repository v70 FreeCoders. Candidate: Crusade_Britain_v70_PotatoFix_QA.html. Not a new official version.

## Implemented
Applied the repository's existing v67 morphAttributes fix to a separate v70 copy: non-null placeholder geometry, retain null LOD slot, dispose placeholder. Original v70 unchanged.

## Evidence
- 88 inline JavaScript scripts checked with node --check in both builds; zero syntax failures.
- Unsafe assignment: 1 before, 0 after. Guard: exactly 1.
- Silence invariant literal values preserved.
- Chromium navigation blocked for file and localhost; set_content booted partial environment but WebGL and localStorage unavailable, both builds reported same errors. No valid gameplay, FPS, triangle or device benchmark.
- Prior team v67 results are not evidence of v70 runtime performance.

## Remaining
Run Potato, Low, Medium, High and reference phone physical-device tests with working WebGL/storage. Measure draw calls, triangles, startup, scene transitions, memory and thermal behaviour. Merge only after review.

SHA256 candidate: 17f00ff46a1e289cb42a92ff5f0d1325449efb1123d8a1e1ef56db18e6d74664
