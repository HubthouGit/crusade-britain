# Crusade Britain — Graphics Swarm 4: Environment, Props & Place Identity

For Neil (boss, final word), graphics lead, and the v19+ build teams.
2026-12-30. £0, licence-clean, canon untouched, **no game files edited by
this document** — this is an implementation-ready spec for the build team
to adopt, adapt, or reject with Neil's approval.

Companions: `PLACE_AUTHENTICITY.md` (the rule), `GRAPHICS_VERDICT.md`
(Style 1 world / Style 2 character proportions), `PERF_CHECKLIST.md`
(hard budgets), `STREET_LAYOUT.md` (Zone 1 geography),
`ASSET_PIPELINE.md` (CC0 sources), `WORLD_ARCHITECTURE.md` (data-driven
zones, liberation state machine).

**Neil's directives this spec serves:**
- Every place visited must recognisably look like that place. Edinburgh
  looks like Edinburgh; seaside towns have an actual beach. Kit underneath,
  identity on top — never the same street copy-pasted across Britain.
- British house shapes from his reference images: red-brick terraces/semis,
  pitched tiled roofs, chimneys, bay windows, gabled porches, hedges, low
  brick walls, driveways, wheelie bins, street lamps, satellite dishes.
- World starts run-down, broken, decaying, greyed out; freeing an area
  returns colour to that area only; the next area stays grey.
- Style 1 world: gritty, rain-soaked, cinematic, teal/amber, blue hour.
- £0, free/licence-clean only; high-end *mobile* on low-end phone-class GPU;
  honest labelling, never "AAA" unless Neil's phone screenshots earn it.

---

## 1. The environment system in one breath

One shared **British street kit** (geometry grammar) + one **identity
layer** per place (materials, roofline, scale, street plan, terrain,
water, landmarks, palette, signage, props, liberation dressing) + one
**decay/liberation state** per area (grey → contested → freed, 0..1)
driving grade, lamps, windows, banners, repairs and beach dressing.

Build the kit once, instance it everywhere, and spend the saved budget on
the identity layer — that is where Neil's screenshot test is won or lost:
HUD hidden, can someone who knows the place name it?

---

## 2. British street kit — variation without cloning

### 2.1 House kit (the grammar)

Modular parts, all sharing one atlas material, instanced or merged per
20–30 m chunk:

| Part | Variants (minimum) | Notes |
|---|---|---|
| Terrace body | 2-storey, 3-storey, 4-storey stucco (seafront), semi pair | Width jitter ±10%, depth fixed per street |
| Roof | Pitched tile, pitched slate, mansard-ish (seafront), flat parapet (stucco) | Pitch 30–45°; ridge height jitter |
| Chimney stack | Single, paired, tall tenement stack | Pots 2–6, some missing/cracked in grey state |
| Bay window | Square bay, canted bay, full-height bay, none | Mini pitched/lead roof on bay |
| Porch | Gabled canopy, flat canopy, recessed door, none | Neil's refs: gabled porch is a signature |
| Door | Panelled, glazed top, boarded (grey), painted colours (freed) | Colour unlocks on liberation |
| Windows | Sash, casement, shopfront, boarded, broken, lit-curtained | State-driven, see §6 |
| Front garden | Hedge, low brick wall + gate pillars, railings, paved drive, lawn | Driveway = dropped kerb + car sometimes |
| Attachments | Satellite dish, aerial, gutter/downpipe, alarm box, hanging basket (freed only) | Sporadic, never every house |

**Anti-clone rules (sporadic, not uniform — Neil's standing taste):**
- Per-instance tint (brick/render hue ±6%, value ±8%), roughness jitter,
  and window-state lottery so no two neighbours match.
- Roof material/colour varies in runs of 1–3 houses, not per-house
  rainbow and not whole-street identical.
- Bay/porch/dish/hedge presence is a weighted lottery seeded per street,
  so a street has character but houses differ.
- Height steps: terraces step up/down at party walls on slopes; seafront
  stucco rows stay grand and even (that's their identity).
- Damage/decay decals (cracks, damp streaks, slipped tiles, graffiti,
  boarded panes) density driven by liberation state, seeded per house.

### 2.2 Street furniture & props kit

Instanced, one draw call per type per chunk (or merged):

- Victorian lamp (promenade/square), curved modern lamp (residential),
  Belisha-style crossing beacon (generic), traffic light (junctions only)
- Red postbox, red phone box (generic shape, no branding), bus stop
  shelter + pole, street-name plate, direction signpost
- Wheelie bins (green/grey/brown lids), recycling boxes, black bags
  (grey state piles, freed state gone), litter scatter decals
- Parked cars: 3–4 generic hatchback/estate/van silhouettes, per-instance
  colour, some with flat tyre / smashed window in grey state; cover-solid
- Market stalls, benches, planters, bollards, railings, low walls,
  hedges (2 heights), street trees (plane/lime shapes), conifers (gardens)
- Scaffolding, roadworks cones/barriers, skip, pallets (decay/works dressing)
- Seafront: beach huts, groynes, prom railings, shelters, deckchair stack
  (freed), fishing boats, nets/crates (Old Town), lifebuoy post
- Rural/coastal: dry-stone wall, flint wall, fingerpost sign, oast house,
  Martello tower, lighthouse (landmark tier, §5)

**Prop placement rules:**
- Props sell place and state, never block the fair-fight space: silence
  telegraph rings need ≥6 m clear readable ground; no prop clutter inside
  arena centres (Warrior Square lawn, market square, junction boxes).
- Collision: houses, hedges, walls, cars, stalls solid; bins, bags,
  litter, cones non-solid (walk-through dressing) to avoid snagging.
- Every prop type gets grey/freed variants or a state tint (§6).

### 2.3 Ground kit

- Wet asphalt road (CC0 PBR, low roughness, lamp streak decals, puddle
  specular patches), paving slabs, kerbs, dropped kerbs, road paint
  (centre dashes, parking bays, crossing stripes, faded in grey state)
- Cobbles/setts (Rye, Edinburgh closes, northern alleys), gravel,
  towpath dirt, lawn (square/gardens), shingle beach (§3), sand (where true)
- Drains, manhole covers, cracked-slab decals, leaf/dirt edge decals
- Ground is where telegraphs live: keep arena/junction ground mid-value
  and low-noise so purple silence rings and red slam rings read instantly
  in both grey and freed grade. Test rings on every local ground material.

---

## 3. Beach, shingle, groynes — seaside means beach

Neil's rule: if it's St Leonards/Hastings (or Whitby, Oban, any seaside
zone), there is a beach you can see, in the true compass direction, and
the screenshot from the seafront road reads "beach" before "road".

### 3.1 St Leonards beach build (Zone 1 strengthening)

Cross-section, north → south, all compressed but order-true:

1. **Grand Parade** (A259) — wide road, parking bays, stucco terraces north side
2. **Promenade** — wide flat slabs, Victorian lamps, shelters, railings
   at the beach edge, Bottle Alley arches as lower covered strip rhythm
3. **Beach steps/ramps** down at Warrior Square and London Road axes —
   walkable to the shingle edge (soft boundary, no invisible wall)
4. **Shingle band** — the hero surface: procedural/CC0 shingle texture,
   grey-brown pebble speckle, darker wet band at waterline with specular
   sheen, scattered larger stones, seaweed/driftwood decals (grey state
   adds litter, broken deckchair, washed-up crate)
5. **Groynes** — timber groyne rhythm marching into the sea every
   ~25–35 m compressed: dark wet timber posts + planks, algae-green
   waterline stain, foam edge where waves meet them. Instanced; the
   repeating diagonal rhythm is unmistakably south-coast.
6. **Sea** — one plane, custom shader: blue-hour teal, moving foam
   lines at shore, specular path from sky break, fog to horizon.
   No planar reflections; faked streaks only.
7. **Pier silhouette** far east — merged low-poly silhouette, dead lights
   in grey state, warm string lights when its area is freed (Act I goal).

**Beach huts:** row where geography allows (promenade back edge or beach
top), per-hut colour lottery — **muted/boarded in grey state, repainted
bright on liberation**; this is the single cheapest, most joyful
colour-return moment on the seafront. One instanced hut, instance colour
driven by liberation state.

**Ambient life (budget permitting, High first):** gull sprites circling
(2–4, cheap), distant boat silhouette, flag/bunting on prom (freed only).

### 3.2 Other coasts must differ

| Place | Beach identity |
|---|---|
| Hastings Old Town | Fishing boats on shingle, net shops (tall black tarred huts), harbour arm |
| Pevensey | Flat marsh + shingle bay, huge sky, castle walls behind — 1066 landing emptiness |
| Dungeness | Shingle desert, lighthouses, power-station silhouette, beached boats, tarred huts |
| Whitby | Harbour + abbey cliff silhouette, sandy/shingle mix, steep lanes |
| Oban | Harbour curve, ferries, island horizon, McCaig's Tower silhouette |
| Swansea | Bay curve, docks, slate hills behind — beach + industry together |
| Seven Sisters | White chalk cliffs, no prom, grass cliff-top — silhouette zone |

Same shingle/sea/groyne kit underneath; dressing, backdrop and palette
make each one itself. Sand only where sand is true — St Leonards is
shingle, and locals (and Neil) will know.

---

## 4. Identity layer — what changes per place

From PLACE_AUTHENTICITY §2, as build levers with concrete swaps:

| Lever | St Leonards | Edinburgh | Wales valley | N. mill town | London |
|---|---|---|---|---|---|
| Wall material | Stucco cream + red brick | Honey-grey sandstone | Stone + render | Dark red brick | Stock brick + Portland stone |
| Roof | Tile/slate, mansard seafront | Slate, crow-stepped gables | Slate, steep | Slate, shallow | Slate, parapets |
| Scale | 2–4 storey | 4–6 storey tenements | 2-storey hillside rows | 2-storey + mill mass | 3–6 storey, taller |
| Street plan | Parade + square + lanes | Ridge + closes/wynds | Hillside terraces | Grid + back alleys | Squares + market streets |
| Terrain | Gentle slope to sea | Steep, gardens drop | Valley walls | Moor horizon | Flat, river spine |
| Water | Shingle beach, groynes | Haar, no beach in centre | River/bay | Canal + locks | Thames + bridges |
| Ground | Wet asphalt, prom slabs | Setts in old streets | Wet stone, slate | Cobbles, canal towpath | Asphalt, stone paving |
| Palette | Cream/teal/amber | Grey-gold stone, haar white | Green-grey, slate blue | Brick red, moor purple-grey | Stone cream, bus red accents |
| Weather | Coastal rain, sea fog | Haar | Rain that means it | Horizontal Pennine | River mist |
| Landmark | Pier, Bottle Alley, bandstand | Castle rock | Chapel, valley head | Mill chimney | Bridges, Great Beacon |
| Liberation tell | Pier/prom lights, huts repainted | Castle floodlit, closes relit | Chapel singing, greens return | Mill windows lit, canal boats | District by district colour |

**Palette method:** sample 5 colours per place (wall, roof, ground,
accent, sky/sea) from general knowledge/reference mood; grade script
(teal shadows / amber highlights) stays global so the game feels like
one game, identity palette varies underneath it.

**Signage:** real street-name plates and direction signs (facts, OSM
attribution), generic unbranded shop signs in local character
(fishmonger, bakery, pub corner, chip shop — no real logos, ever).
Signage is cheap authenticity and free navigation; budget it in every zone.

---

## 5. Landmark silhouettes

**Rule: silhouette first, detail second.** Every zone gets one hero
silhouette readable in black-shape at iso distance + 2–3 supporting
landmarks. Landmarks are merged low-poly meshes with atlas/emissive
materials — a landmark is a shape and a light state, not a second engine.

| Zone | Hero silhouette | Supporting | Grey → freed light tell |
|---|---|---|---|
| St Leonards | Pier (east) | Bandstand, Bottle Alley arches, Marine Court front | Pier string lights on |
| Hastings Old Town | West Hill castle ruins | Net shops, cliff railway, East Hill | Castle floodlight, boats dressed |
| Rye | Church tower on hill | Cobbles, timber lanes, harbour | Tower clock lit |
| Pevensey | Castle walls | Shingle bay, marsh, big sky | Banner on gatehouse |
| Dungeness | Lighthouses | Power station, beached boats | Lighthouse beam returns |
| Downs | Seven Sisters cliffs | Martello tower, oast house, flint village | Skylark light, village lamps |
| Shires/Midlands | Church spire / market cross | Canal locks, narrowboats, coaching inn | Market bunting, boat paint |
| Wales | Chapel + valley head | Slate terraces, Swansea bay curve | Chapel windows warm |
| North | Mill chimney / Whitby abbey | Canal, Carlisle castle, Kendal limestone | Mill windows lit floor by floor |
| Edinburgh | Castle on rock | Tenements, closes, Arthur's Seat, gardens | Castle floodlit through haar |
| Oban | McCaig's Tower hill | Harbour curve, ferries, islands | Harbour lights, ferry dressed |
| London | Great Beacon + bridges | Stucco squares, market streets, Thames | Colour returns district by district |

**Landmark build rules:**
- Silhouette mesh ≤ ~3–5k tris hero, ≤1.5k supporting; fog + grade do
  the rest. Detail lives in emissive windows/lights, not geometry.
- Landmarks sit on true compass bearings where the layout allows
  (Pier east, sea south, Castle above) — navigation and authenticity free.
- Every landmark has a grey state (dead lights, boarded, fog-swallowed)
  and a freed state (lit, bannered, dressed) driven by liberation 0..1.
- No copied branding/architecture-as-texture; shapes from general
  knowledge and Neil's mood references only.

---

## 6. Grey → colour: environment state system

Per-area liberation value `lib` 0..1 (0 grey/decaying, 1 freed), from
the architecture state machine, persisted in the validated save.
Environment reads `lib` every frame (cheap lerps, no rebuilds):

| System | Grey (lib 0) | Freed (lib 1) | Implementation |
|---|---|---|---|
| Grade | Desaturated, cold, crushed | Full teal/amber, warm highlights | Saturation/temperature lerp in grade pass |
| Fog/sky | Thick, low, dirty | Thinner, amber sky break | Fog density/colour lerp |
| Lamps | Dead or flickering cold | Warm steady + light pools | Emissive intensity + decal opacity |
| Windows | Boarded/broken/dark | Lit curtained, some open | Window variant atlas offset / emissive |
| Doors/huts | Peeling, boarded, muted | Painted bright lottery colours | Instance colour lerp |
| Debris | Bags, rubble, broken props | Cleared; planters/bunting appear | Prop visibility by lib threshold |
| Banners | Mandate grey banners | Local banners/bunting | Swap texture/colour + sway |
| Beach | Litter, dead pier lights | Huts repainted, pier lights, deckchairs | Instance colour + emissive |
| Vegetation | Bare/winter hedges, weeds | Green hedges, flowers in planters | Tint lerp + flower decal opacity |
| Repairs | Scaffolding, slipped tiles | Scaffolding down, roofs whole | Damage decal opacity inverse |

**Transition moment:** on area clear, animate `lib` 0→1 over ~4–6 s with
a light sweep from the Beacon/landmark outward — colour visibly floods
the street the player just freed, while the next street beyond the gate
stays grey in the same frame. That before/after screenshot is the game
selling itself; capture the pair for every zone (QA gate).

**Fairness guard:** telegraph rings, enemy silhouettes and HUD must read
at every `lib` value; test silence/slam rings at lib 0, 0.5, 1 on each
local ground. Never let liberation warmth wash out a purple ring.

---

## 7. Instancing & performance budgets (non-negotiable)

From PERF_CHECKLIST — environment must fit inside, not argue with:

- **≤60 draw calls** visible (aim 30–50), **≤150k tris** (aim 80–120k),
  shadow pass included. Environment share: ~35–45 calls, ~70–100k tris;
  characters/combat/HUD get the rest.
- **One instanced draw per prop/house-part type** per chunk; per-instance
  colour/variation attributes for the anti-clone lottery. Merged static
  geometry per 20–30 m chunk sharing the atlas material.
- **One texture atlas ≤1024²** for kit (brick/stucco/stone/roof/door/
  window/hedge/signage), ground atlas second if needed; ≤8 bound
  textures total, mipmaps on, anisotropy ≤4, KTX2/Basis if pipeline
  allows else WebP. Normal maps only where they read (brick, wet road).
- **Chunk culling:** frustum-cull 20–30 m chunks; fog distance = cull
  distance. Far houses = box + roof prism + chimney LOD; landmarks stay
  (they're the orientation) but as silhouette meshes.
- **Lights:** 1 directional + ≤2 point (Beacon + nearest lamp). All other
  glow = emissive + sprite + light-pool decal. Baked AO in vertex
  colours; blob shadows for characters; one 512/1024 shadow map max or
  baked building shadows. No shadow-casting point lights, ever.
- **Transparency <30% screen:** rain + fog + glow + banners together.
  Rain instanced streaks in camera cylinder; splashes High only.
- **Dynamic resolution** 0.7–1.25× with hysteresis; auto quality tiers;
  Low default first run; never auto-raise mid-combat; FPS/frame-time
  counter in proof builds for Neil's verdict.
- **No per-frame allocation** in the environment update; pool matrices/
  vectors; liberation lerps are uniform/attribute writes only.

**Draw-call ledger (Zone 1 target):** houses merged/instanced ~8,
roofs/chimneys ~4, windows/doors ~4, ground/roads ~4, beach/sea/groynes
~4, props (lamps/bins/cars/hedges/walls/stalls) ~10, landmarks ~4,
signage ~2, decals/pools ~3, rain/fog/glow ~3 → **~46 environment calls**,
leaving headroom for hero/enemies/effects inside the ≤60 cap. If a zone
can't hit the ledger, cut prop types before cutting identity landmarks.

**First cuts if fps short (environment order):** render scale → dynamic
shadows to baked/blob → bloom off → rain count/size → LOD earlier/cull
closer → texture size. Never cut: input, HUD, telegraph readability,
landmark silhouette, beach presence in seaside zones.

---

## 8. Zone build checklist (environment gate)

- [ ] Identity brief approved (palette, materials, roofline, scale,
      street plan, terrain, water, landmarks, signage, props, weather)
- [ ] Real layout, junction order + compass true, ~3:1 compression,
      OSM attribution in credits, no Google imagery/logos
- [ ] Hero landmark silhouette + 2–3 supporting, grey/freed light states
- [ ] Seaside zones: visible beach band, groynes/harbour as true,
      beach steps, huts/boats, sea in true direction — screenshot reads
      "beach" first
- [ ] House kit variants + anti-clone lottery seeded; no cloned neighbours
- [ ] Props placed with fair-fight clearings; collision set; state variants
- [ ] Ground materials pass telegraph-ring readability at lib 0/0.5/1
- [ ] Liberation dressing local: what repairs, relights, repaints here
- [ ] Draw-call/tri/texture ledger inside budgets; chunk culling verified
- [ ] Licence log updated (CC0 textures, OSM credit, references = mood only)
- [ ] Screenshot test: HUD-hidden shot nameable as that place;
      grey/freed pair captured from same camera

---

## 9. What this means for v19 (immediate, small)

1. Strengthen Zone 1 beach: visible shingle band, groyne rhythm, beach
   steps, hut row with liberation repaint, wet waterline sheen.
2. Anti-clone pass on Norman Road/Grand Parade: tint/roughness lottery,
   window-state lottery, sporadic dishes/porches/hedges.
3. Liberation transition sweep + before/after screenshot pair.
4. Draw-call ledger printed in QA notes; stay ≤60 with quest NPCs added.
5. Signage completeness: every street plate + "Hastings Pier →" direction.

None of this needs new spend, new engine, or canon changes — it is kit
discipline plus identity dressing inside budgets Neil's phone can hold.

---

**Bottom line:** kit is the grammar, place is the accent, liberation is
the colour returning to *that* accent. Build the British street kit once,
instance it ruthlessly, then spend every saved draw call on the things
that make Edinburgh Edinburgh, a beach a beach, and a freed street feel
like home again. £0, licence-clean, screenshot test is the gate.
