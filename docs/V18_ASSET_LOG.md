# Crusade Britain — v18 (Three.js) Asset / Licence Log

Prepared 2026-12-30 for Neil (boss, final word). £0 spend, licence-clean only.
Companion to `ASSET_PIPELINE.md` (same folder). **Nothing here authorises
publishing/hosting** — that needs Neil's explicit go-ahead. No game files were
edited to produce this log.

**Not legal advice.** Licences were checked 2026-12-30 against the sources in
§10. Terms change: re-read the licence on the exact asset page at download /
release time and keep a dated copy.

---

## 1. What v18 is assumed to contain — confirm before release

This log is written for a v18 Three.js build whose art is **procedural**
(code-generated textures/geometry, no downloaded art). Before any release,
the build owner must confirm / fill in the bracketed items; do not ship with
placeholders:

- [ ] Exact Three.js version actually used: `[r___ / 0.___.0]` and how it is
      loaded (vendored file in the build, or CDN link). Latest stable at
      time of writing is **r188 (npm `three@0.188.0`), released
      21 December 2026** — pin an exact version, never "latest", because
      Three.js minor releases can change shader/API behaviour. If v18 was
      built/tested on an older release, log *that* one, not r188.
- [ ] Whether any OpenStreetMap-derived street layout is actually in v18
      (see §7 — attribution is required only if it is; don't claim OSM if
      the street is hand-invented, and don't omit the credit if it isn't).
- [ ] No unlogged external assets sneaked in: fonts, audio/music, icons,
      generated art from `art/`, reference imagery used as textures. Per
      `ASSET_PIPELINE.md` §8, existing generated art is prototype-only until
      its licence is verified — it must not ship in a paid/public release
      on the strength of this log.
- [ ] Neil's approval to publish (separate decision, not given here).

## 2. Asset log (v18 as-is)

Format per `ASSET_PIPELINE.md` §7:
`name | source URL | author | licence | date | credit required? | changes`

| Asset | Source | Author | Licence | Date | Credit required? | Changes / notes |
|---|---|---|---|---|---|---|
| Three.js engine `[pin version, §1]` | https://threejs.org/license/ | three.js authors | MIT | 2026-12-30 (checked) | **Yes — keep copyright + permission notice** (§3) | Used as library; keep notice in build + credits |
| Procedural textures (brick, asphalt, paving, render, roof, etc.) | Generated in-code at runtime (Canvas 2D / shaders) — no download | Crusade Britain team (own work) | Own work — no third-party licence | v18 build | No (own work) | See §4. Must be genuinely generated, not traced/copied from reference photos |
| Procedural geometry, materials, lighting, shaders, game code | Written for this project | Crusade Britain team (own work) | Own work | v18 build | No | Storyline canon untouched by this log |
| Street layout facts (only if OSM-derived — confirm, §1) | OpenStreetMap | OpenStreetMap contributors | ODbL | `[date extracted]` | **Yes — "© OpenStreetMap contributors" + ODbL link** (§7) | Layout facts hand-built into street; no OSM tiles, no Google tiles/imagery/tracing |

Anything added later gets a new row **before** it enters a build, with a
dated screenshot/copy of the licence page for anything non-CC0 (Mixamo,
Sketchfab, Quaternius QAL, cgbookcase — per pipeline §7).

## 3. Three.js — MIT notice to embed (required)

Three.js is MIT-licensed. The one hard condition: the copyright notice and
permission notice must be included in all copies or substantial portions of
the software. Practical compliance for a web build, do **both**:

1. Keep the notice in the shipped code — if Three.js is vendored/minified
   into the HTML/JS, retain its licence comment header; if loaded from a
   CDN, still include the notice in the credits screen (below) since the
   game as distributed depends on it.
2. Show it (or link it) from the in-game Credits / About screen — §8 block.

Exact notice text to embed (verified at https://threejs.org/license/,
2026-12-30; reproduce verbatim, updating only the year range if the pinned
version's own LICENSE file differs):

```text
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

MIT in plain terms for Neil: free to use, modify and sell a game built on
it, £0, no royalties — just don't strip the notice above, and there's no
warranty. Same applies to any Three.js addons/examples code copied in:
they're under the same repo licence, but log any substantial copied example
code as its own row in §2 to be safe.

## 4. Procedural texture approach (v18's licence-clean art route)

Why procedural for v18: zero downloads = zero third-party texture licences,
zero spend, tiny file size, and it keeps the single-file phone build viable
while CC0 photoscanned sets (§5 of pipeline / §5 below) are evaluated.

Recommended approach for the build team:

- **Generate, don't copy.** Draw each surface on an offscreen canvas (or in
  a shader): base colour + per-pixel/per-brick noise, mortar lines, cracks,
  stains, edge wear. Use a seeded RNG so builds look identical every load
  and bugs are reproducible. Reference photos (Neil's house-shape refs,
  Sims-style images, Street View) are shape/mood reference only — never
  trace or sample them into a texture.
- **Generate the PBR companions from the same pass:** derive a bump/height
  map from the drawing (mortar = recessed, cracks = dark) and a roughness
  map (wet patches = smooth/shiny, dry brick = rough). Feed diffuse +
  bump/normal + roughness into `MeshStandardMaterial` so lamps, fog and
  wet-street specular do the realism work, not texture resolution.
- **Sizes / phone budget:** 512×512 for most surfaces, 1024×1024 max for
  hero facades/ground near camera. Set `wrapS/wrapT = RepeatWrapping`,
  `colorSpace = SRGBColorSpace` on diffuse maps only (linear for
  bump/roughness), and anisotropy capped (e.g. 4–8) for grazing-angle
  streets without cooking the GPU.
- **Kill repetition (Neil's "sporadic, non-uniform" rule):** share one
  brick set across terraces but vary per-house tint, roughness, repeat
  offset/scale and grime overlay; add decals (damp streaks, posters,
  drain covers drawn procedurally) at irregular intervals. One shared
  texture + variation beats ten unique textures on a phone.
- **Cache once:** generate textures once at load (or lazily per material),
  reuse across meshes, `dispose()` anything replaced. Generation cost is
  a one-off at startup — keep total generated pixels modest so first load
  on Neil's phone stays snappy.
- **Honest limit:** procedural surfaces will read "stylised-clean" next to
  photoscanned CC0 PBR. That's the known trade for v18; the swap path is
  §5, and because materials are already PBR-shaped (diffuse/bump/
  roughness), swapping in scanned maps later is a texture change, not a
  rebuild.

## 5. CC0 sources for the future swap (Poly Haven / ambientCG)

When Neil approves moving beyond procedural, these are the first stops
(full detail in `ASSET_PIPELINE.md` §2). Both are **CC0**: commercial use
allowed, no credit legally required, raw files may ship inside a sold game.

- **Poly Haven** — HDRIs, PBR textures, scanned models, all CC0
  ("You can use our assets for any purpose, including commercial work… You
  do not need to give credit… You can redistribute them… even in a product
  you sell" — polyhaven.com/license, via pipeline §2). Caveat: CC0 covers
  the assets, **not** the site's logos, thumbnails, example renders or
  text — don't ship those. Best first swaps: red/weathered brick, roof
  tiles, asphalt, paving, painted render, overcast/dusk HDRI for
  environment lighting/reflections, hedge/foliage, scanned props.
- **ambientCG** — all assets CC0 1.0, including preview renders; "You can
  include the raw files in your project, for example a video game"
  (docs.ambientcg.com/license, via pipeline §2). Deepest hardscape
  library. Best first swaps: bulk brick/paving/concrete variation,
  kerbs, drain/manhole decals, ground variation.
- Backups, also CC0 (pipeline §2): cgbookcase (screenshot its licence
  statement at download — no separate licence page), 3DTextures.me
  (stay on free 1K tier to keep £0).

Swap discipline (so the log stays clean):

1. One §2 row per downloaded asset: exact asset name/URL, author if shown,
   "CC0", download date, "credit not required (courtesy credit given)",
   changes made (resized, channel-packed, tinted…).
2. Phone budgets: 1K maps default, 2K only hero surfaces; pack
   roughness/metalness/AO into channels; KTX2/Basis if the build supports
   it, else WebP/JPG. Wet look from roughness + env reflections, not
   bigger textures.
3. Courtesy credit in §8 even though CC0 doesn't require it — costs
   nothing, keeps goodwill, and proves provenance later. Only credit
   sources actually used in that build.
4. Re-check the licence page on download day; if anything is no longer
   CC0, stop and flag to Neil rather than downloading anyway.

## 6. Mixamo — next step for human animation

Not in v18 (procedural/articulated figures only, assumed) — this is the
agreed route to real human walk/fight motion when Neil green-lights it
(pipeline §4):

- **Terms:** free with a free Adobe ID, no Creative Cloud subscription.
  Characters/animations royalty-free for personal, commercial and
  non-profit projects **including video games**; no credit required.
  Hard limits: **do not redistribute raw character/animation files** (no
  asset packs, templates, stock sites, free raw downloads), **no AI/ML
  training** use, bipedal humanoids only, not for Enterprise/Federated IDs.
- **Web-build caution:** a browser game's assets are extractable, so ship
  Mixamo motion baked/embedded inside the finished game (e.g. converted
  to glTF with clips merged onto shared skeletons), never as loose raw
  FBX/DAE files in a public repo or download folder.
- **Next step (needs Neil):** Neil creates/uses his own free Adobe ID
  (nobody should create accounts or handle his password for him), then
  the team downloads a starter clip set — idle, walk, run, shamble,
  lunge, slash/attack, cast, hit-react, death — for one hero body
  (cape/weapon/colour overlays per class) and shared shambler/heckler
  rigs, converts via Blender to glTF, and logs every clip in §2 with a
  dated copy of Adobe's Mixamo FAQ/terms. Re-check those terms again
  before any paid release.
- Backup if Mixamo access is a problem: Quaternius Universal Animation
  Library (CC0 kits) — pipeline §4.

## 7. OpenStreetMap attribution (only if OSM layout is used)

OSM geodata is ODbL: free for any purpose including commercial, provided
attribution is given and it's clear the data is under ODbL. Exact line:

```text
© OpenStreetMap contributors — map data available under the Open Database
Licence (ODbL): https://www.openstreetmap.org/copyright
```

Placement: credits screen **and** somewhere a player actually sees it
without digging (e.g. small line on the map/minimap screen or loading
screen) — OSMF's attribution guideline wants it legible, near the produced
work, and not requiring interaction to reveal. Hyperlink "OpenStreetMap"
to https://www.openstreetmap.org/copyright where the UI allows.

Boundaries: hand-building a street from OSM layout facts + this credit is
the clean route. Shipping a derived OSM *dataset* triggers ODbL
share-alike obligations — get advice first. Never use Google Maps tiles,
imagery or traced data. OSM's own map tiles aren't needed and shouldn't
be hotlinked for a commercial release.

## 8. Credits block — ready to paste into the game

For v18 as-is (procedural + Three.js). Delete the OSM line if §1 confirms
no OSM data; add the courtesy lines only when those assets actually ship.
Fill the version placeholder.

Plain text (credits screen):

```text
CRUSADE BRITAIN
Designed by Neil

Built with Three.js [r___] — Copyright © 2010-2026 three.js authors.
Licensed under the MIT License (full text: threejs.org/license).

Street layout: © OpenStreetMap contributors — map data available under
the Open Database Licence (ODbL): openstreetmap.org/copyright

All other art, textures, code and story created for this game.
```

HTML version (same content, linkable):

```html
<section class="credits">
  <h2>Crusade Britain</h2>
  <p>Designed by Neil</p>
  <p>Built with <a href="https://threejs.org/">Three.js</a> [r___] —
     Copyright © 2010-2026 three.js authors, licensed under the
     <a href="https://threejs.org/license/">MIT License</a>.</p>
  <p>Street layout: © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>
     contributors — map data available under the Open Database Licence (ODbL).</p>
  <p>All other art, textures, code and story created for this game.</p>
</section>
```

Future-build courtesy lines (add only when true; CC0/Mixamo require no
credit, these are goodwill + provenance):

```text
Some textures/models: Poly Haven (polyhaven.com) and ambientCG
(ambientcg.com), licensed CC0.
Character animation: Mixamo (Adobe), used under its royalty-free terms.
```

And the full MIT text from §3 should be reachable from the credits screen
(expanding section or linked page in the build), not only via the external
threejs.org link, so the notice travels with the game itself.

## 9. Pre-release checklist (licence side only)

- [ ] §1 placeholders filled: exact Three.js version + load method,
      OSM yes/no, no unlogged fonts/audio/art.
- [ ] MIT notice present in shipped code and credits (§3/§8).
- [ ] OSM line present and visible if OSM layout used (§7).
- [ ] Every non-procedural asset has a §2 row + dated licence copy.
- [ ] No raw Mixamo files, no Google imagery/tiles, no marketplace
      freebies, no `art/` generated art in the release build.
- [ ] £0 confirmed: nothing bought, no paid tiers/subscriptions started.
- [ ] Neil has approved publishing/hosting and any charging model.

## 10. Sources checked 2026-12-30

- Three.js licence (MIT, © 2010-2026 three.js authors):
  https://threejs.org/license/
- Three.js latest stable r188 / 0.188.0, released 21 December 2026
  (pin exact version; minor releases can shift APIs):
  https://en.wikipedia.org/wiki/Three.js
- Poly Haven / ambientCG CC0 terms: as recorded in `ASSET_PIPELINE.md` §2
  (polyhaven.com/license; docs.ambientcg.com/license), consistent with
  web checks 2026-12-30.
- Mixamo royalty-free game use, no raw redistribution, no AI training:
  as recorded in `ASSET_PIPELINE.md` §4, consistent with web checks
  2026-12-30. Re-check Adobe's FAQ before download and before release.
- OSM attribution wording/placement (ODbL):
  https://osmfoundation.org/wiki/Attribution
