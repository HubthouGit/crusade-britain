# Graphics lanes — Wave 1b (CB Graphics lead, 2026-12-30 15:30, Neil-requested split)
Style: /workspace/cb-graphics/STYLE_DIRECTION.md (LOCKED by Neil; changes need Neil). Backlog: v66-baseline/BACKLOG.md.
Base for all work: scratch copies of v67 (or World's v67-rebased liberation-fix copy where lighting/colour matters). Never edit v66/v67, no version minting, Silence code untouched, £0 CC0/CC BY credited, no likeness/IP. Phone (A07) is the gate; report to CB Graphics before anything goes to CB Developer.

| Lane | Owns (exclusive) | Does NOT own |
|---|---|---|
| HUD | v67 layout fixes (captions layout, right edge, left column, text floor, touch targets), v68 CSS HUD skin, pause, portrait-gate leak (#rotate), menu overlaps of class cards & cutscene choice buttons | loading screen, create screen, shop UI, minimap |
| Loading (new) | NoobsTech loading screen (takes over HUD's concept), front door/menu subtitle "v24·GRAFT", create-screen UI layout, shop UI cleanup (3 shop DOMs → 1, 44px trade/talk) | figure art (Characters/Female), HUD in-game |
| MiniMap (new) | #map22 layout/size per region, drawMap St Leonards hardcode, marker drawing/priority/legend, marksForMap() wiring, minimap overlaps | marker SVG shapes (Icons) |
| Icons | icon/marker SVG art, licence audit, class/skill/item/shop/artefact/charm icons | minimap code |
| World | liberation shader fix, atlas textures (brick/slate/setts/stone/grass), wet albedo/roughness materials, street()/road/kerb/junction geometry | lights, grade tuning after current build, house/prop/vehicle kits |
| Lighting (new) | GRADE/sun/sky/fog tuning after World's current build lands, lamp & window lights and their liberation warmth (moved from VFX #6), rain/night lighting states, rim light on characters | particles, wave, colour floor |
| VFX | liberation wave front, beacon flame, rain/mist particles, lamp halo sprites, sparks, colour floor proposal | light sources, emissive |
| Props (new) | reusable kits: procedural houses (replace box houses), street props, vans, modern street details (bins, CCTV, signage, no brands); Biomes builds sets from these | road/kerb geometry & materials (World), future-county set specs (Biomes) |
| Biomes | future-county prefab specs (pier, town, shires, north) | Hastings/Kent current props (Props) |
| Characters | male class figures, portrait system (#7, 48px chip), create-figures brief overall | female kit (Female) |
| Female (new) | female figure per class, modern job kit fitted from CREATE_FIGURES_BRIEF + CLASS_WEAPONS_ARMOUR | portraits system, male |

Neil decisions open: drawing approval for figures/portraits; gender choice wiring; liberation package; HUD/loading brand-colour exception (mantis green); camera/hero size; final HUD layout; title treatment; flat cap for all male classes vs Breakwater-only (doc says Breakwater-only).


Reconciled with CB Producer 15:32: kerbs/junctions stay World; Props = reusable kits. Wardrobe blend already ruled by Neil directly 15:27 (modern job-kit clothing inside early-20th-c painterly look) — not an open proposal.
