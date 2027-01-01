# Regression Test Suite Report (Agent R)

- Build: `/home/user/crusade-britain-v82-potato-lod.html` (grafted build `crusade-britain-v82-potato-lod-grafted.html`, md5 `56992f071d282fac249fcbfc498564bc`)
- **Result: PASS** — 28 PASS / 0 FAIL of 28
- **J8 LOD acceptance:** game 23–39 draw calls (≤40 ✓), 49.7k–52.5k tris (≤60k ✓), stable across 12 camera angles.

## Checks

| Suite | Check | Result | Detail |
|---|---|---|---|
| structural | file readable | PASS | 2968972 bytes |
| structural | core markers present | PASS | 5/5 |
| structural | markers J4_stade | PASS | 2/2 |
| structural | markers J5_doors | PASS | 2/2 |
| structural | markers J6_wire | PASS | 3/3 |
| structural | markers J8_lod | PASS | 2/2 |
| structural | markers J9_interior | PASS | 2/2 |
| structural | markers J10_models | PASS | 2/2 |
| structural | markers J11_county | PASS | 2/2 |
| structural | markers J12_stronghold | PASS | 2/2 |
| structural | markers J13_qa | PASS | 2/2 |
| structural | markers J14_camera | PASS | 3/3 |
| structural | markers J15_kit | PASS | 3/3 |
| structural | markers J16_phone | PASS | 2/2 |
| structural | markers CB74_creator | PASS | 4/4 |
| structural | no duplicate ids (HTML body) | PASS | dupes=[] |
| structural | no breakage literal | PASS |  |
| structural | document closes body/html | PASS | body=4 html=1 |
| headless | engine boot (CB18/CB19) | PASS |  |
| headless | CB18 present | PASS |  |
| headless | CB19 present | PASS |  |
| headless | CB74 creator present | PASS |  |
| headless | menu present | PASS |  |
| headless | silence-invariant functional | PASS | {'ok': True, 'silenceT': 999, 'hasGrace': True} |
| headless | mobile: creator menu present | PASS |  |
| headless | mobile: start button present | PASS |  |
| headless | mobile: no horizontal overflow | PASS | {'menu': True, 'start': True, 'overflow': False, 'scrollWidth': 390, 'vw': 390} |
| headless | 0 uncaught JS exceptions | PASS | 0 errors |

