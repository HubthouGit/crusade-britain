# Crusade Britain — Asset Integration: Do Different AIs / Assets / Code Conflict?

Prepared 2026-12-30 for Neil (boss, final word), Nox head developer. £0 only.
Companion to `ASSET_SPEED_VERDICT.md` (download vs build) and
`ASSET_PIPELINE.md` (where assets come from). This file answers Neil's
follow-up: assets made by different AIs, in different formats and code
types — do they conflict, or are there ways around it?

**Not legal advice.** Licence re-checked on the exact asset page at
download, every time.

## 1. Plain verdict

**Yes, they conflict by default — and yes, there is a standard way around
it, and we already use it.**

Every asset arrives speaking its own dialect: different file format,
different up-axis, different unit scale, different bone names, different
material system, different licence. Dropped straight into the game, a
downloaded bench can be 100× too big, lying on its back, shiny as a
mirror, and illegal to redistribute — all at once.

The fix is a **normalisation pipeline**: nothing enters the build raw.
Everything passes through one conversion station (Blender +
glTF-Transform) that translates it into the game's single house standard:

> **glTF 2.0 binary (.glb) · Y-up · 1 unit = 1 metre · origin at ground
> centre · metallic-roughness PBR · one shared atlas · our 22-bone rig
> names · CC0/CC-BY/MIT/OFL licence logged.**

Once translated, assets from ten different sources behave identically,
because by then they are all *our* format. This is exactly how big
studios mix outsourcing, marketplace assets and in-house art. The
conflicts are real but they are all at the border, not in the game —
provided the border is policed. Our v24/v25 builds already prove it:
Mesh2Motion CC0 + 100STYLE CC-BY animation, game-icons CC-BY + Kenney
CC0 glyphs, Three.js MIT engine, procedural atlas — four sources, zero
conflicts in the shipped file.

**The one conflict no pipeline can fix is licence.** Format problems
cost minutes; a no-redistribution licence in a public GitHub repo is a
takedown. Licence is checked *before* download, format after.

## 2. The house standard (what everything becomes)

| Property | House standard | Why |
|---|---|---|
| Model format | glTF 2.0 binary `.glb` (single file, embedded textures) | Three.js native, web-standard, no proprietary lock-in |
| Up-axis / handedness | Y-up, right-handed, character faces +Z | glTF/Three.js convention; FBX/Blender Z-up converted at import |
| Units | 1 unit = 1 metre, true scale (`WORLD_SCALE.md`: hero 1.76m, door 1.981m) | Neil's proportion rule; gameplay distances in metres |
| Origin | Ground centre for props/buildings; pelvis-root for characters | Placement, collision and animation all assume it |
| Materials | Metallic-roughness PBR, sRGB albedo, linear normal/ORM | One shader path, one grade (ACES teal/amber) |
| Textures | Shared atlas cells (1024×512 contract, Phase B 1024²/2048²), WebP; KTX2 only if GPU memory forces it | Draw-call ledger ≤60 / ≤150k tris on A07 |
| Rig | Our 22-bone skeleton, fixed bone names, ≤60 bones hard cap | Every clip retargets once, plays on every body |
| Animation | Baked clips at 30fps in our library format; procedural clips stay timing authority for silence/defib/bell | Fairness timings never depend on downloaded data |
| Code | ES modules bundled/inlined into single HTML; no runtime CDN loads | Single-file PWA, offline, £0 hosting |
| Licence | CC0 / CC-BY credited / MIT / ISC / Apache-2.0 / OFL only, logged | Public repo = every asset extractable |

## 3. Format conflicts — and the translation for each

| Arrives as | Typical source | Conflicts | Translation (pipeline step) |
|---|---|---|---|
| **glTF / GLB** | Poly Haven, Kenney, Sketchfab CC0 | Scale (cm vs m), origin, texture size, PBR channel packing | Preferred intake. glTF-Transform: rescale, prune, dedupe, resize textures, weld, quantize |
| **FBX** | Mixamo-style, marketplace, Rocketbox | Z-up or Y-up depending exporter, cm units (×100), proprietary binary, bone naming (`mixamorig:` prefix), Phong materials | Blender import → apply transforms → rename bones via map → export GLB. Never ship FBX (Three.js FBXLoader is heavy and fragile) |
| **OBJ + MTL** | Scans, old kits, MPFB export | No rig, no animation, no PBR (diffuse/specular only), units unknown, up-axis unknown | Blender import → assign PBR from atlas → export GLB. Fine for static props, useless for characters |
| **BVH** | 100STYLE, ACCAD, CMU mocap | Skeleton only, no mesh, bone names/lengths differ, units cm, root motion conventions | Retarget script (already built in bake-off) → our 22-bone clips; raw BVH never shipped (CMU forbids raw redistribution) |
| **Blend** | Blender kits, MPFB | Blender-version quirks, add-on dependencies, Z-up | Open in our Blender, export GLB; .blend kept as source, never shipped |
| **USD / Alembic / MAX / MA** | Film/VFX, AI generators | Heavy, DCC-locked, no web runtime | Reject or Blender-convert if licence-clean and worth it; usually reject |
| **PNG/JPG texture sets** | ambientCG, Poly Haven | Colour space (sRGB vs linear), channel packing (ORM vs separate), resolution 4K–8K, tiling scale | Downscale to atlas cell, neutralise albedo, pack ORM, verify tile = real-world metres |
| **HDR / EXR** | Poly Haven HDRI | 4K–16K size, tone mapping mismatch | Downscale to ≤1K, use as env-light reference only; authored grade wins |
| **SVG icons** | game-icons, Lucide, Kenney | Stroke vs fill, viewBox, colour baked in | Normalise to single-colour paths, recolour to palette, inline (38KB for 41 icons in v24) |
| **WAV/MP3/OGG audio** | Freesound CC0 | Sample rate, loudness, loop clicks, stereo width | Trim, loudness-normalise, loop-point, compress; music/SFX stay procedural |
| **AI-generated mesh** (text/image-to-3D) | Various free tiers | Non-manifold geometry, melted UVs, no rig, 500k+ tris, licence/provenance unclear | See §7 — concept/reference only unless terms + cleanup both pass |

**Rule: FBX/OBJ/BVH/Blend are *intake* formats, never *shipping*
formats.** The build only ever contains GLB-derived data, atlas pixels,
baked animation JSON and inlined code.

## 4. The five classic conflicts, in detail

### 4.1 Scale and up-axis
The most common and most embarrassing: FBX in centimetres arrives 100×
too large; Blender Z-up arrives lying on its back; some exporters use
feet. **Fix:** pipeline asserts bounding box against `WORLD_SCALE.md`
anchors (a bench ~0.45m seat, a door 1.981m, a hatchback 4.35m) and
rejects or rescales anything outside tolerance. Automated check, not
eyeball.

### 4.2 Rigs and bone names
Every source names bones differently (`mixamorig:Hips`, `pelvis`,
`root`, `Bip01`) and proportions differ (T-pose vs A-pose, limb
lengths). Animation from one rig on another mesh without retargeting =
spaghetti limbs. **Fix:** one house skeleton (22 bones); every incoming
clip passes a bone-name map + retarget with pelvis-Y transfer (the
zombie-float bug fixed in v25) and foot-contact checks. Meshes are
skinned to the house rig or rejected — we never ship two rigs.

### 4.3 Materials and colour
Sources mix PBR metallic-roughness, specular-glossiness, Phong, and
baked-in lighting; albedo may be sRGB or linear; a "red brick" from one
pack is orange, from another brown. **Fix:** everything re-expressed as
metallic-roughness into atlas cells, albedo neutralised, then the
single ACES grade + grey/freed liberation tint applies uniformly.
Downloaded texture, our lighting — that is what makes ten sources look
like one street.

### 4.4 Performance shape
A photoscanned prop is 50k–500k tris with 4K textures and its own draw
call. Twenty of those kill the A07 budget (≤60 calls / ≤150k tris).
**Fix:** decimate to category budget (hero ≤12k, NPC ≤6k, prop ≤2k),
merge static props into chunk meshes, instance repeats (lamps, bins,
terraces), LOD by distance, atlas textures. glTF-Transform does
prune/dedupe/weld/quantize mechanically; decimation judgement is ours.

### 4.5 Code and library conflicts
Different code types conflict differently: global scripts clobber each
other, two Three.js versions can't coexist, a library may assume a
bundler, a server, or a paid API key. **Fix:** one engine version pinned
(Three.js r188, tree-shaken, inlined), everything else is either (a)
our own overlay modules against documented hooks (`CB24AI`, `CBAudio`,
`CB25`), (b) build-time tools that never ship (Blender, glTF-Transform,
esbuild), or (c) rejected. No runtime CDN, no second framework, no
library that needs an account. New library = spike behind a flag,
adopt only on measured win (the WebGPU rule from
`CROSS_DEVICE_SCALING.md`).

## 5. Licence conflicts — the unfixable kind

Format conflicts cost minutes. Licence conflicts are binary, and our
public-repo single-file distribution makes the bar stricter than most
games (full audit in `ASSET_SPEED_VERDICT.md` §3):

- **Compatible with everything:** CC0, CC-BY (credited), MIT/ISC,
  Apache-2.0, OFL fonts. Mix freely, ship raw, paid release open.
- **Poison in a public repo however "free":** no-redistribution
  licences — Mixamo raw, Quaternius QAL, Fab/Unity/Blendkit freebies,
  Sketchfab Standard, Sonniss/Pixabay raw audio. Legal inside a
  compiled game, illegal as extractable files in ours.
- **Reject:** CC BY-NC (no commercial), BY-ND (decimation is
  modification), BY-SA (share-alike infects the asset), Editorial,
  BBC Sound Effects, AGPL meshes (MB-Lab), AI free tiers with
  NC/watermark/output-ownership terms.
- **Copyleft code:** GPL *tools* are fine (Blender output is ours);
  GPL *code in the build* would licence the game — build-time only,
  never inlined. LGPL/AGPL libraries rejected for the shipped file.
- **Trademarks separate from copyright:** a CC0 car with a real badge
  is still a trademark problem. Generic shapes, fictional brands.
- **Share-alike data:** OSM layout facts + attribution = clean;
  shipping a derived OSM database triggers ODbL obligations — we
  hand-build streets from facts and credit, we don't ship the dataset.

Every asset: log row (name | source URL | author | licence | date |
credit? | changes) + licence file saved beside source + credit in
CREDITS in the same commit. No log row, no build entry.

## 6. AI-generated assets — provenance rules

Different AIs add a conflict downloads don't have: **nobody can prove
where the output came from.** Rules:

1. **Terms first.** Output must be explicitly commercial-use +
   redistribution-safe in the generator's terms *on the day of
   generation*, saved with the asset. Free tiers with NC, watermark,
   or "we own your output" terms = reject. Terms change; dated copy
   is the evidence.
2. **No likeness, no IP.** Neil's reference images are shape/style
   spec only — never texture, never face, never copied character.
   Generated output that recognisably reproduces a real person,
   brand or copyrighted character is rejected however it was made.
3. **AI mesh = raw material, not asset.** Text/image-to-3D output
   arrives non-manifold, unrigged, melted UVs, huge tri counts.
   Cleanup (retopo, UV, rig, decimate) usually costs more than
   modelling our modular kit — so AI meshes are concept/reference
   unless a bake-off proves otherwise.
4. **AI texture/art:** usable only through the same atlas/grade gates
   as CC0 scans, and only with clean terms. Existing `art/` generated
   images have no licence record → prototype-only, never paid release.
5. **AI code:** treated as our code once reviewed, tested and
   understood — we ship behaviour we can explain, with tests. No
   pasted library code without licence check (§5 applies to snippets
   too; "found on a forum" is not a licence).
6. **Provenance log:** generator + date + prompt summary + terms copy
   in the asset log, so a future paid release can audit every pixel.

## 7. The normalisation pipeline (step by step)

```
DOWNLOAD / GENERATE
  → 1. Licence gate      CC0/CC-BY/MIT/OFL? logged? terms saved?  else STOP
  → 2. Quarantine        source kept outside build tree, never shipped raw
  → 3. Blender intake    import FBX/OBJ/Blend/glTF; apply transforms;
                         Y-up, metres, ground-centre origin
  → 4. Geometry pass     decimate to budget, fix normals/manifold,
                         UV to atlas cells, collision proxy, LODs
  → 5. Rig pass          skin/retarget to 22-bone house rig, bone map,
                         pelvis-Y + foot-contact check (characters/clips)
  → 6. Material pass     metallic-roughness, albedo neutralise, ORM pack,
                         atlas cell assignment, grey/freed dressing
  → 7. glTF-Transform    prune, dedupe, weld, quantize, texture resize/
                         WebP, validate (glTF Validator, zero errors)
  → 8. Budget gate       draw calls / tris / KB against A07 ledger
  → 9. Screenshot gate   same camera, grey + freed, vs current build;
                         Neil phone verdict for anything visible
  → 10. Ship             GLB-derived data inlined; credit in CREDITS;
                         source + licence archived in workspace
```

Tools are all £0 and autonomous: Blender (GPL tool, output ours),
glTF-Transform + glTF Validator (MIT), esbuild, our retarget script.
No step needs an account, a subscription, or Neil — except the phone
verdict at step 9, which is his by design.

## 8. Conflict matrix (quick reference)

| Pairing | Conflict? | Resolution |
|---|---|---|
| CC0 texture + our procedural atlas | None | Same cell contract, A/B gated (Phase A) |
| Mesh2Motion clip + 100STYLE clip | Bone names, pelvis height | Retarget both to house rig — done v25 |
| FBX character + Three.js | Format, scale, materials | Blender → GLB; never ship FBX |
| Downloaded prop + A07 budget | Tris, draw calls, texture size | Decimate, merge/instance, atlas |
| Two JS libraries, different versions | Global clobber, duplicate engine | Pin one engine; overlays on hooks; spike-or-reject |
| GPL tool + commercial game | None | Tool output is ours (Blender) |
| GPL code + shipped file | Licences the game | Build-time only, never inlined |
| No-redistribution asset + public repo | **Fatal** | Reject before download |
| AI-generated mesh + house rig | Topology, UVs, provenance | Concept only unless cleanup + terms pass |
| OSM data + shipped dataset | ODbL share-alike | Hand-build from facts, attribute, don't ship dataset |
| Any asset + place authenticity | American/cartoon/wrong scale | True-metre gate + county identity never downloaded |

## 9. Gates — nothing ships unless all pass

1. **Licence logged** with dated terms; CC0/CC-BY/MIT/OFL only.
2. **House format:** GLB-derived, Y-up, metres, ground origin,
   metallic-roughness, atlas textures.
3. **True-metre** against `WORLD_SCALE.md` anchors, automated bbox check.
4. **Budget:** draw-call/tris/KB ledger inside A07 limits.
5. **Rig/clip:** house 22 bones, foot contact, loop seams, silence
   timing untouched.
6. **Validator:** glTF Validator zero errors; headless regression zero
   page errors.
7. **Look:** A/B screenshot grey + freed; recognisable-from-another-
   game = background-only or rebuilt.
8. **Neil phone verdict** for anything player-visible.

## 10. Bottom line for Neil

Different AIs, assets and code types **do** conflict raw — scale,
up-axis, rigs, materials, performance and licence all differ by
source. The way around it is one policed border: everything is
translated in Blender/glTF-Transform into our single house standard
(GLB, Y-up, true metres, shared atlas, 22-bone rig, logged licence)
before it touches the build. After translation, source doesn't matter
— which is why v25 already mixes four sources with zero conflicts.
The only unfixable conflict is licence, so that gate sits *before*
download, not after. Download the substrate, build the identity,
normalise everything at the border.
