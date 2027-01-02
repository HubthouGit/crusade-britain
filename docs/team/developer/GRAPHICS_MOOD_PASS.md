# Blue-hour mood pass handoff

Status: **prototype only; not grafted or approved**. Nox integrates; Neil
decides. No build was overwritten or hosted.

`GRAPHICS_MOOD_PASS.js` targets the v72 PhoneHUD build
`game/Crusade_Britain_v72_PhoneHUD.html`, SHA-256
`c7395d3d0db00b39d809f80e9cabbd1376fd0c889a09a2983bd165a3456db307`.
It fixes the scene-wide grade to a cool blue-hour preset regardless of
maximum liberation and preserves existing material and local-colour shader
hooks. It does not add a local amber light or change wet-ground materials.
It wraps the existing renderer to counter competing lighting writers; this
is a prototype integration, not evidence that the underlying writers were
unified. The warm-lift selector relies on an anonymous v22 DOM element.

Run the headless check from the repository root:

```sh
node tests/test-graphics-mood.mjs
```

`CB_GAME_PATH` can point to an exact copy of v72; the test checks its hash.
On 2026-12-30 the check passed on headless Chrome/SwiftShader at 740x360 and
915x412 with no page or console errors. It covers the weather grade,
liberation data, material/resource preservation and lifecycle restoration.
The pre-existing v29 self-test has four checks that expect global
liberation-driven lighting and therefore report a contract mismatch. The
headless test does not establish phone performance or live Silence fairness.

The attempted same-camera comparison did not show both area centers, so
screenshots were withheld. Blue-hour readability, wet sheen, silhouettes,
local warm accents, combat and grayscale separation remain unverified.
reference phone gameplay and a 10-minute thermal check at at least 30 fps remain
required. No graft or release is recommended until visual review and those
gates are resolved.

Related work remains incomplete: J8's startup graft passed its temporary-v72
startup check. Its Silence test now passes in Medium and Potato: the ring and
caster body render on every warning frame; all caster limbs render after the
first post-teleport culling frame. That first frame can show stale distance
culling and is explicitly checked as a transition. J9's interior prototype
now guards exterior scene roots during rendering and checks figure visibility
against v72's distance-culling rules after exit; its lifecycle test passes on
the saved v72 build. These are overlay/test prototypes, not integrated or
approved game changes; reference phone and broader visual checks remain open.
