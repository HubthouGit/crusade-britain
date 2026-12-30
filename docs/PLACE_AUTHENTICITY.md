# Crusade Britain — Place Authenticity Rule (all agents)

For Neil (boss, final word), 2026-12-30. £0, canon untouched, nothing
published, no game files edited by this document.

**Neil's directive, in his words:** what was done in St Leonards has to be
done in every other place visited. If you start in Edinburgh it has to look
like Edinburgh. Seaside places (St Leonards/Hastings) must actually have a
beach. It has to look realistic — recognisably *that* place. Copying the
same street everywhere is not acceptable; reusable kit underneath local
identity is.

Companions: `STREET_LAYOUT.md`, `WORLD_ARCHITECTURE.md`,
`GRAPHICS_VERDICT.md`, `STORYLINE_BREAKDOWN.md`, `PERF_CHECKLIST.md`,
`ASSET_PIPELINE.md`.

---

## 1. The rule for every agent, every zone

No zone ships as a reskin. Every town/area visited gets, before build:

1. **Real geography** — compressed but junction-order-true layout from
   OpenStreetMap facts (ODbL, credit "© OpenStreetMap contributors") and
   general knowledge. **No Google Maps imagery/tiles, no tracing, no
   Street View textures.** Street names and layout are facts; imagery is not.
2. **Landmark silhouettes** — at least one unmistakable silhouette readable
   in black-shape at iso distance (castle rock, pier, cathedral spire,
   mill chimney, viaduct). Silhouette first, detail second.
3. **Local architecture & materials** — the stone/brick/render, roof form
   and pitch, window rhythm, building height and street width that place
   actually has (see §3 examples). Palette sampled from the place, not
   from the last zone.
4. **Terrain & water** — coast/beach/promenade, river, canal, hills,
   gradients, closes/alleys. If it's seaside, there is a beach you can see
   and reach the edge of; if it's Edinburgh, streets climb and closes cut
   through. Compass relationships stay true (sea south at St Leonards).
5. **Street names & signage** — real street-name plates, direction signs
   to real neighbouring places, generic (unbranded) shop signs in local
   character. No real business logos.
6. **Vegetation & weather** — local trees/hedges/moor grass/palm-ish
   seafront planting where true; weather/grade tuned per region (coastal
   rain and sea fog ≠ Pennine horizontal ≠ London river mist).
7. **Grey → colour liberation** — every area starts run-down, broken,
   decaying, greyed out; freeing it returns colour to *that area only*,
   next area stays grey. Liberation dressing is local too: what gets
   repaired, relit and re-bannered is that place's own landmarks.
8. **Local life** — props, vehicles, bins, boats, market character,
   helper/NPC flavour that belong there. Place-named survivors settle in
   places that look like their names.

**The test (Neil's test):** show a screenshot with HUD hidden to someone
who knows the place. If they can't name it — or worse, name the last
zone — it isn't done.

## 2. Reusable kit vs local identity

Shared underneath (build once, instance everywhere — perf budgets demand
it): terrace/semi house kit geometry, chimneys, bays, porches, lamps,
bins, hedges, walls, parked cars, stalls, benches, postboxes, enemy/hero
bodies, combat/quest/liberation/save systems, grade pipeline, rain/fog,
instancing/chunking/dynamic resolution.

Must change per place (the identity layer — this is where the work is):

| Identity lever | How it changes |
|---|---|
| Materials atlas | Brick colour, stone type, render/stucco, slate vs tile, wet/dry roughness |
| Roofline | Pitch, dormers, crow-stepped gables, tall tenement stacks, mill roofs |
| Building scale | 2-storey terraces vs 5-storey tenements vs warehouse/mill massing |
| Street plan | Grid, closes/wynds, crescents, canal towpath, seafront parade |
| Terrain | Flat parade, steep hill streets, valley, moor edge, river bank |
| Water | Shingle beach + groynes, harbour, canal locks, river bridges, loch |
| Landmarks | One hero silhouette + supporting set per zone |
| Palette/grade | Local stone/brick/sky/sea colours under the teal-amber script |
| Signage/names | Real streets, real directions, local generic shops |
| Props/life | Fishing boats, narrowboats, trams, market type, local vehicles |
| Liberation dressing | What colour returns *to*: pier lights, castle floodlight, mill windows |

Rule of thumb: **kit is the grammar, place is the accent.** Same bricks,
different town — if the accent doesn't change, Neil will hear it instantly.

## 3. Examples of local identity (what must differ)

- **Edinburgh:** honey-grey sandstone (not red brick), 4–6 storey
  tenements, crow-stepped gables, steep closes/wynds off a ridge street,
  Castle on its rock as the silhouette, Princes Street gardens drop,
  haar (sea fog), setts (stone setts, not tarmac) in old streets.
- **Seaside (St Leonards/Hastings, Whitby, Oban):** beach you can see —
  shingle/sand, groynes, promenade, pier or harbour, seafront stucco
  terraces facing the water, beach huts, fishing boats, sea always in
  the true compass direction, gulls, salt-weathered paint.
- **Wales (Swansea/valleys):** slate roofs, stone terraces climbing
  hillsides in rows, chapels, valley sides closing the sky, rain that
  means it, bilingual-style signage character (generic, respectful).
- **Northern mill towns:** red/dark brick terraces, mill with chimney as
  landmark, canal, cobbled back alleys, stone lintels, moor on the horizon.
- **Shires/Midlands market towns:** market square/cross, timber-framed or
  brick-and-tile high street, church spire, canal wharf, coaching inn yard.
- **London:** Portland stone + stock brick, stucco squares, Thames +
  bridges, Underground roundel-style generic signage (no copied branding),
  red buses as generic shapes, river mist, scale — everything taller.
- **Kent/Sussex coast & Downs:** flint walls, oast houses (conical roofs),
  chalk cliffs/Downs behind, Martello towers, shingle spits (Dungeness).

## 4. Per-place checklist (gate before any zone build)

- [ ] One-page identity brief written (this doc's §6 format) and approved
- [ ] Real layout sketched: junction order + compass true, compressed ~3:1
- [ ] Hero landmark silhouette + 2–3 supporting landmarks chosen
- [ ] Materials/palette defined (atlas variants, roof, road surface)
- [ ] Terrain/water plan (beach/river/hill/closes) — walkable edges, no
      invisible walls where geography can do the job
- [ ] Street names + direction signs list (real names, generic shops)
- [ ] Vegetation/weather/grade variant noted
- [ ] Grey state + liberation dressing defined (what breaks, what returns)
- [ ] Spawns fairness: silence casters only in wide spaces, telegraphs
      readable on local ground colours
- [ ] Perf: identity achieved inside budgets (≤60 draw calls, ≤150k tris,
      one atlas ≤1024², instanced kit, chunk culling, dynamic resolution);
      landmark = merged low-poly silhouette, not a second engine
- [ ] Licence log updated (OSM credit, CC0 textures, no Google imagery,
      no logos, reference photos = shape/mood only)
- [ ] Screenshot test: HUD-hidden shot recognisable as that place;
      before/after liberation pair captured

## 5. Research workflow (free, licence-clean)

1. **Layout facts:** OpenStreetMap (ODbL, attribution) for street order,
   names, water, contours character; general knowledge for landmarks.
   Never Google tiles/imagery/Street View as texture or trace source.
2. **Look references:** Neil's reference images/videos = spec for shape
   and mood; own/general knowledge of regional architecture. References
   inform geometry/palette — never copied as textures, never likenesses.
3. **Materials:** CC0 PBR only (Poly Haven, ambientCG) tinted to local
   palette; procedural generation in-code where CC0 lacks the local stone.
4. **Identity brief first, build second** — layout agent writes brief,
   graphics agent builds kit variants, QA runs the screenshot test,
   lore checks story beats sit on real geography (Dot at the Pier, etc.).
5. **Asset log every zone** — source, licence, attribution line. £0 audit
   trail kept current; anything costing money is flagged, never used.

## 6. Zone-by-zone identity briefs (planned route)

### St Leonards / Hastings (Zone 1 + Act I) — the template
Shingle beach, groynes, promenade + Bottle Alley arches, Grand Parade
stucco seafront, Warrior Square gardens/bandstand, Norman Road indie
shops, Mercatoria market quarter, Kings/London Road, station, Hastings
Pier east, Old Town fishing quarter (net shops — tall black tarred
huts), West Hill + castle ruins above, East Hill cliff railway silhouette.
Sea south, always. Grey: dead pier lights, boarded seafront; freed: pier
and prom lamps warm on, beach huts repainted, boats back.

### Rye / Pevensey / Dungeness (Act I)
Rye: cobbled hilltop town, church tower, timber-framed lanes (Mermaid
Street character), harbour below. Pevensey: flat marsh, castle walls,
shingle bay — 1066 landing beach, big sky. Dungeness: shingle desert,
lighthouses, power-station silhouette, beached boats, tarred huts.
Three different coasts within one act — do not blend them.

### South Coast & Downs (Act I connective)
Chalk Downs ridge behind, flint-and-brick villages, Seven Sisters white
cliffs silhouette, Martello towers, beach huts, coast road. Elevation
change sells it: sea level → Down top in one zone transition.

### Shires & Midlands (Act II)
Market squares, canal with locks/narrowboats, brick-and-tile high
streets, church spires, industrial ruins (canal-side warehouses), farming
edges. Chosen-Mandate mayor's town: same identity, but orderly, fed,
grey — authenticity includes the *wrongness* being local and tidy.

### Wales (Act III)
Slate roofs, stone hillside terraces, chapels, valley walls, Swansea bay
curve + docks, Tomos's farming valley. Rain, green-grey palette under
grade; liberation colour = valley greens and slate-blue returning.

### North (Act III)
Mill towns (chimney landmarks, canal, cobbled alleys), Carlisle border
character (castle, red sandstone), Whitby harbour + abbey silhouette on
the cliff, Kendal limestone grey, moor horizons, horizontal weather.
Sal/Jess/Ruth home turf must not look like Sussex with chimneys added.

### Scotland / Edinburgh (Act III)
As §3: sandstone tenements, closes, Castle rock, ridge-and-garden
section, haar. Oban: harbour curve, McCaig's Tower-type colosseum
silhouette on the hill, ferries, island horizon. Finn's song country —
music in the dressing (busking spots, pub corners, generic).

### London (Act IV)
Thames + bridges as spine, compliance districts each with identity
(stucco square, stock-brick terraces, stone civic, market street),
Great Beacon landmark, Mayor's gate, march route along real-feeling
streets. Colour returns district by district in liberation order —
the finale is the authenticity system paying off at national scale.

## 7. v18 St Leonards beach/seafront — strengthening gaps

v18 already has Grand Parade, promenade/Bottle Alley, sea and pier
silhouette. To fully meet Neil's "seaside must have a beach" rule, next
pass should verify/add: visible shingle beach band between promenade and
sea (not just water plane), groynes rhythm, beach steps down from prom,
beach huts row, wet shingle specular at waterline, gulls/ambient audio
cue if budget allows, and liberation dressing on the beach itself
(huts repainted, pier/prom lights on). Screenshot from Grand Parade
looking south must read "beach" before it reads "road".

---

**Bottom line for all agents:** St Leonards was not a template to copy —
it was a standard to meet. Every place gets its real streets, its own
stone, its own skyline, its own water or hills, grey until freed, colour
when earned. Kit underneath, identity on top, £0, licence-clean, and
Neil's screenshot test is the gate.
