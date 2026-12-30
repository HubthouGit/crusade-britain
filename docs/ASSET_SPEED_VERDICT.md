# Crusade Britain — Asset Speed Verdict: Download vs Build From Scratch

Prepared 2026-12-30 for Neil (boss, final word). £0 only. Audit of
`TOOLS_RESEARCH.md`, `ASSET_PIPELINE.md`, `V21_ASSET_LOG.md`,
`V25_CC0_TEXTURES.md`, `CHARACTER_MODELS.md`, `MOCAP_ALTERNATIVES.md`,
`HUD_ASSETS_REVIEW.md`. **Not legal advice** — licence re-checked on the exact
asset page at download, every time.

## 1. Plain verdict

**Neil is right, and we already do it — the fastest route is hybrid, not
either/or.**

- **Download** where the asset is *generic and invisible as someone else's
  work*: surface textures, human animation, icons, fonts, ambient sound.
  These are 3–10× faster than making them, at higher quality.
- **Build** where the asset *is the game's identity*: St Leonards terraces and
  every county's landmark kit, the four classes, Dot and the helpers, the
  Prime Mandator, generic-modern vehicles, BeaconOS icons, the Beacon itself.
  Downloaded versions of these are usually **slower net**, because cleaning,
  rescaling, re-rigging and re-styling them to true-metre British
  place-authenticity costs more than modelling our own modular kit once and
  reusing it across 12–16 counties.
- Estimated saving: **~30–45% of the art/animation pipeline**, not 30–45% of
  the whole game. Code, quests, storyline, county design and phone QA are
  unaffected by asset downloads — they are most of the remaining sessions.

Already downloaded and shipped in builds, proving the route: Mesh2Motion CC0 +
100STYLE CC-BY animation library (v25, 17 clips), game-icons CC-BY + Kenney
CC0 HUD glyphs (v24, 41 icons), Three.js MIT engine. Already designed and
queued: CC0 texture Phase A cell-swap (`V25_CC0_TEXTURES.md`).

## 2. Category by category: what is actually fastest

| Category | Fastest route | Speed vs scratch | Why / hidden cost |
|---|---|---|---|
| **Textures / PBR surfaces** (brick, stucco, roof, asphalt, paving, shingle, wood) | **Download CC0** — Poly Haven, ambientCG, cgbookcase, TextureCan | **3–5× faster**, better close detail | Photoscans beat procedural at close range; Phase A swaps pixels into the existing atlas contract (≤600KB add, identical 8 MiB GPU), so integration is already designed. Cost: downscale, neutralise albedo, match real-world scale, provenance log. Hedge/foliage stays procedural — no CC0 scan beats it at iso distance. |
| **Human animation / mocap** | **Download** — Mesh2Motion CC0, 100STYLE + ACCAD CC-BY | **~10× faster** | Hand-keying 17+ believable clips (walk, zombie gait, proud official, slash) is weeks; retargeting downloaded mocap to our 22-bone rig was one bake-off session. Cost: pelvis-Y fixes, loop seams, mechanics trims — already paid in v25. Procedural stays timing authority for silence/defib/bell. |
| **Icons / UI glyphs** | **Download, then recolour** — game-icons.net CC-BY, Kenney CC0, Lucide ISC | **~5× faster** | 41 HUD icons integrated in v24 for 38KB. But **BeaconOS identity icons are built by us** (lit-window motif) — downloaded sets must never become the game's face. |
| **Fonts** | **Download OFL** — Barlow/Inter/IBM Plex Mono, subset WOFF2, self-hosted | **Infinitely faster** (nobody should draw a typeface) | OFL is commercial + redistribution safe. Reject GDS Transport/Johnston (proprietary) and DaFont "free" (personal-only traps). |
| **Generic props** (bins, benches, lamps, crates, interior clutter) | **Download CC0, re-dress** — Poly Haven models, Kenney/Quaternius CC0 kits | **~2× faster** after cleanup | Raw scans are 50k–500k tris; decimation, UV/atlas merge, true-metre rescale, collision and LOD eat half the saving. Worth it for background clutter, not hero props (postbox, bandstand, Beacon = ours). |
| **Buildings / streets / landmarks** | **Build modular kits** (Blender, true-metre, anti-clone lottery) | **Download is slower net** | No free library contains Warrior Square, Hastings net shops or Edinburgh tenements. Generic "city packs" are American grids, wrong scale, wrong brick, and would break the place-authenticity rule Neil set. Our kit is modelled once, re-dressed per county. CC0 textures dress it. |
| **Hero / classes / named NPCs / bosses** | **Build** — MPFB/MakeHuman CC0 rounded body + Blender class kits | **Download is slower net** | Downloaded characters arrive wrong proportions, wrong clothes (no flat cap/long coat Breakwater), wrong rig, often stylised-cartoon. Re-dressing + re-rigging ≈ modelling. One body + overlays is our fastest *and* most consistent route. Rocketbox MIT avatars are the one download candidate — background NPC variety only, re-dressed British. |
| **Enemies / crowd** | **Hybrid** — our body, downloaded gaits (100STYLE zombie), procedural variation | Faster | Silhouette + gait sells a shambler; downloaded zombie models would clash with class art direction. |
| **Vehicles** | **Build generic** (already done, merged 1 draw call) | Download slower + risky | Free car models carry badges/grilles/trademark shapes and 100k+ tris. Neil's rule is modern-but-generic; ours already comply. |
| **Audio: ambience** (sea, rain, gulls, room tone) | **Download CC0 only** — Freesound CC0-filtered, Kenney Audio CC0 | **2–3× faster** for realism | Real shingle/sea beats synthesis. Per-sound licence check is the cost; NC sounds rejected outright. |
| **Audio: music + game SFX** | **Procedural** (current CBAudio, ZzFX/ChipTone CC0 output) | **Faster + adaptive** | Liberation-transforming folk loop and identical-every-cast silence cue cannot be downloaded; they must react to game state. Downloaded loops also bloat single-file size. |
| **Sky / HDRI lighting reference** | **Download CC0** — Poly Haven HDRIs | Faster | Reference/env light only, downscaled; our grade stays authored. |
| **Map / geography data** | **Download data, build presentation** — OpenStreetMap ODbL + attribution | Faster | Real street geometry is the place-authenticity backbone; tiles are never hotlinked, map art is ours. |

## 3. The licence traps (why "free" needs checking)

The game ships as a **single HTML file from a public GitHub repo** — anyone
can extract every asset. That makes our bar stricter than most games:

- **Safe raw in repo (download freely):** CC0 (Poly Haven, ambientCG, Kenney,
  cgbookcase), CC-BY with credit (game-icons, 100STYLE, ACCAD), MIT/ISC/Apache
  code (Three.js, Lucide), OFL fonts. Commercial use + redistribution both
  allowed — paid release stays open.
- **Poison for a public repo, however "free":** royalty-free-but-no-
  redistribution licences — Mixamo raw files, Quaternius QAL kits, Fab/Unity
  Store/Blendkit freebies, Sketchfab Standard, Sonniss/Pixabay raw audio.
  Legal inside a compiled game, **illegal as loose files in our repo**. This
  is why Neil skipping Adobe cost us nothing.
- **Reject outright:** CC BY-NC (no commercial), CC BY-ND (optimising a mesh
  is modification), CC BY-SA (share-alike), Editorial-use models, BBC Sound
  Effects (personal/educational only — the most tempting trap), REAPER past
  trial, AI free tiers with NC/watermark terms, MB-Lab AGPL meshes.
- **Per-asset, hand-checked only:** Sketchfab (CC0/CC-BY models only, licence
  screenshotted), Freesound (CC0 filter), itch.io packs (licence varies per
  pack), Quaternius (CC0 vs QAL conflict — zip licence file decides).
- **Trademarks are separate from copyright:** a CC0 car with a real badge, a
  scanned shop sign, a Kenney/Poly Haven logo — none are cleared. Generic
  shapes, fictional brands, always.
- **Existing generated art in `art/`** (v16 embedded images): no licence
  record — prototype-only until verified, never in a paid release.

Discipline already in place: every download gets a log row (name | source URL
| author | licence | date | credit? | changes), licence file saved beside the
asset, credit added to CREDITS in the same commit, monthly re-verification
(`TOOLS_RESEARCH.md` constant-research protocol).

## 4. Style consistency & place authenticity

Downloaded assets fail Neil's brief in predictable ways: American street
furniture, cartoon proportions, mismatched texture resolution, five different
art styles in one street. The hybrid rule that prevents it:

1. **One atlas, one palette, one grade.** Downloaded textures enter through
   the existing atlas cells and ACES teal/amber grade — they become *our*
   surfaces, not a collage.
2. **True-metre gate.** Anything downloaded is rescaled to `WORLD_SCALE.md`
   (hero 1.76m, door 1.981m, hatchback 4.35m) or rejected.
3. **Silhouette is identity.** If a player could recognise the asset from
   another game, it is background-only or rebuilt.
4. **County identity is never downloaded.** Landmarks, rooflines, materials
   brief and local voice per county are authored; downloads supply the
   generic substrate (brick, slate, asphalt) underneath.
5. **A/B screenshot gate.** CC0 vs procedural, same camera, grey + freed,
   Neil's phone decides; tie goes procedural (smaller file, no provenance).

## 5. Integration cost honesty

"Just download the code/assets" is never zero-cost. Per downloaded model:
licence check + log, decimate to budget (hero ≤12k tris, props ≤2k), fix UVs,
merge into atlas/draw-call ledger (≤60 calls / ≤150k tris on A07), add LOD,
collision, true-metre scale, grey/freed dressing, screenshot gate. That is
why props save 2× not 10×, and why buildings/characters save nothing.
Textures and animation skip most of that list — hence they are the big wins,
and both are already adopted.

## 6. Recommendation (head-developer)

1. **Adopt the hybrid as standing policy** — it already is in practice; this
   file makes it explicit for Neil.
2. **Next downloads, in order:** CC0 texture Phase A (designed, ≤600KB,
   A/B-gated) → Freesound CC0 ambience pack (sea/shingle/rain/gulls) →
   Rocketbox MIT background-NPC variety test → Poly Haven CC0 interior
   clutter for Tier B shops/cafés.
3. **Never download:** hero/classes/named NPCs, county landmark kits,
   vehicles, BeaconOS identity, music.
4. **KayKit** 161 CC0 animations remain worth one manual £0 click-through by
   Neil (itch name-your-price flow) — judged on arrival, licence file saved.
5. Every adoption passes: licence log → true-metre → draw-call/tris ledger →
   A/B screenshot → Neil phone verdict.

**Bottom line for Neil:** you read it right — free-licence assets are real,
legal for a paid release when CC0/CC-BY/MIT/OFL, and already speeding us up.
They are fastest where nobody can tell (surfaces, movement, glyphs, sea
sounds) and slowest where everybody can (our streets, our people). Download
the substrate, build the identity.
