# Export audit — 2026-12-30

Scope: docs-only bundle (106 files, ~1.9MB), audited before Neil-approved publication to GitHub.

## Secrets scan
Pattern scan (GitHub tokens, `sk-` keys, AWS keys, PEM blocks, Gmail addresses): **clean**.
Keyword hits for password/token/secret/credential are policy text ("never share…", UI design tokens, AI attack tokens) and story "secrets" — no credential values present.

## Private data
- Excluded `X_POST.md` (Neil's personal X handle / passkey note).
- Excluded `hosted-v20…sync.json`, `hosting-v16…sync.json` (tooling metadata).
- Remaining personal references are intentional and already public or design-relevant: first name Neil (boss), public repo `HubthouGit/crusade-britain` + live URL, Samsung A07 as the reference test device, company name Noob Tech Limited.
- No email addresses, family names, appointments, financial or account details in the bundle.

## Licences
- Bundle is original project documentation; third-party credits/obligations are recorded in `docs/LICENCES.md` (Three.js MIT, 100STYLE CC BY, game-icons CC BY, OSM ODbL, CC0 sources).
- Excluded `art/` (8.5MB generated images, licence unverified, prototype-only) and all of `slice/` (builds, raw BVH/mocap with redistribution limits, Quaternius-tagged clips on hold) — none of it belongs in a docs export.
- Spoiler note: publishing these docs makes storyline/design public; Neil approved publication on 2026-12-30.

## Verdict
Published on Neil's approval: `docs/` + `README.md` added to the existing public repo; hosted game build unchanged (live v20) until Neil approves a newer build.
