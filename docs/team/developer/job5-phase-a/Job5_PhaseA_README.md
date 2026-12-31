# Job 5 — Texture Phase A
Status: preparation only, no game changes. Base: v70 FreeCoders as previously reported; exact source unavailable in this runtime.

Files: manifest and read-only Node audit utility. Run `node Job5_Texture_Audit.js /path/to/v70.html`. The audit prints occurrence counts and line excerpts for atlas vocabulary. Inspect surrounding code before using results; matches can be unrelated.

Acceptance: obtain eight genuinely CC0 assets with provenance and hashes; verify image dimensions, tiling, colour space, atlas gutters and existing UV/material bindings; compare procedural and replacement on same scene/camera; benchmark Potato and higher tiers; verify dark/colour restoration and fallback. Do not label as integrated until game patch and regression evidence exist.

No external assets acquired, no browser/device benchmarks, no repository writes. The 4x2 layout is a planning assumption based on eight slots, not independently verified from source in this session. Audit utility syntax checked with Node and smoke-run on itself only.
