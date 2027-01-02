# MODELLING SWARM — Unified Pipeline (Crusade Britain)

Neil directive: modelling people on EVERYTHING — houses to anything built/modelled/shaped — research hard, swarm, get on with it, then graphics team dress it up. Wider streets with actual pavements/roads are priority for next build.

£0 free tools only. Rounded/bevelled, never blocky. Phone budgets. Place authenticity. Graphics Bible binding. No game files edited by modelling swarm; graphics team dresses models (materials/grade/VFX/UI).

## Teams
- Characters: MODELLING_CHARACTERS.md
- Houses/architecture: MODELLING_HOUSES.md
- Props/vehicles: MODELLING_PROPS.md
- Environment/terrain/beach: MODELLING_ENVIRONMENT.md
- Enemies/NPCs: MODELLING_ENEMIES_NPCS.md
- Weapons/gadgets: MODELLING_WEAPONS.md
- Streets/width: MODELLING_STREETS.md

## Unified pipeline
1. Blockout in true metres, hero 1.75m, widths 1:1, street lengths compressed ~3:1.
2. Model rounded: capsules/ellipsoids/lathes/tubes/bevelled extrusions, bevels by edge class, weighted/smooth normals, taper everything, no raw boxes/flat shading.
3. Modular kits + seeded anti-clone variation; place identity swaps materials/roofline/landmarks/signage.
4. UV into shared atlases (≤8 binds), AO bake, vertex-colour zones, emissive states for liberation.
5. LOD0/1/2, chunk merge 20-30m, instancing ≥8, collision proxies separate.
6. glTF export checklist, naming KIT_*/CHAR_*/PROP_*, sockets for weapons/VFX/interact.
7. Graphics dressing: PBR atlas, ACES teal/amber, lamp glow, wet reflections, rain/fog, day/night, grey→colour.
8. Screenshot gates 740x360: silhouette naming, place naming HUD-hidden, grey/freed pair, fairness telegraph, phone FPS.

Tools: Blender primary; MPFB/MakeHuman CC0 body; Mixamo mocap (Neil free Adobe ID, royalty-free commercial, no raw redistribution); Quaternius CC0 donor/crowd with licence log; procedural heightfield/spline streets in code.

## Budgets (whole frame)
≤60 draw calls, ≤150k tris, ≤8 textures, 30fps floor reference phone, Neil v20 verdict 90-100fps headroom.
- Houses ≤14 calls / 45-65k tris; worked 40-house street ~32k
- Streets ≤6 calls / 8-12k tris visible
- Environment ~38-50 calls / 65-100k tris (overlap ledger reconciled in bible)
- Props 10 calls, aim 18-22k tris cap 26k
- Hero 9k aim/12k ceiling, 2 calls; NPC/enemy 4-6k 1 call; crowd 2-3k; alive 10 typical/14 hard
- Weapons in-hand 350-1100 per set; hero prop 2500-6000 inspect only

## Priority: wider streets (next build)
Compress lengths, keep widths real, pavements +10-20%.
- Grand Parade A259 16.6m + 8.0m promenade
- London Road 15.1m; Norman Road 12.0m; Kings Road 12.3m
- Mercatoria 7.2-8.4m deliberate narrow, no silence caster
- Warrior Square perimeter 10.5m, gardens 36x52m, paths 3.0/2.0/2.5m, bandstand apron Ø11m, arena Ø≥14m
- Bottle Alley 3.6m clear, arches 4.5m, headroom ≥2.6m
Kerbs modelled 0.12m upstand, dropped kerbs/tactile, markings, zebras/Belisha, junction radii, parking gaps for dodge pockets. Silence caster only ≥6.0m clear prefer 7.2m. Camera span 22-26m.

## Per-category summary
Characters: one MPFB body + Mixamo rig + 4 kits Breakwater cap/coat, Medic hi-vis/defib, Scrapper jeans/tee/bat, Boffin goggles/coil. P1 Breakwater prototype gates.
Houses: terrace/semi/stucco/Edinburgh tenement/Welsh slate/London stock brick archetypes, anti-clone lottery, grey/freed same geometry.
Props: ~18 shared parts, full catalogue dimensions/LOD, cars/postbox/phone box/huts/lamps/barricades, destructible states, collision.
Environment: sculpted heightfield, spline roads, shingle berm/groynes/sea/pier, Warrior Square bandstand, hills/cliffs/rivers/canals, Edinburgh/Wales tests.
Enemies/NPCs: one rig, 3 profiles, posture layers, shambler/heckler/official/mayor/Mandator/Dot/helpers/queue, silhouette language.
Weapons: shield/baton, Arc Rivet/Tesla Kettle/Thermite/Peer Review rails, bat, defib, Beacon/bell/Form 27B, sockets/VFX honesty.

## Build order
P0 streets widen + Zone1 seafront section + Breakwater prototype + house kit core
P1 other classes, Dot/shambler/official, props core, beach/huts, weapons in-hand
P2 crowd, landmarks other zones, hero props, Act I place kits
Graphics dressing after each modelling gate; Neil phone screenshot approval each step.

## Open decisions for Neil
Mixamo Adobe ID session; footprint growth vs shorter streets; Norman Rd parking; cycle lane vs wider prom; driveable vehicles; interiors scope; silence caster ownership; heckler prop; weapon defaults in MODELLING_WEAPONS.md.
