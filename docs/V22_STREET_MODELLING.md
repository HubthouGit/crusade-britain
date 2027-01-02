# Crusade Britain v22 — WIDE STREETS: street modelling spec

For Neil (boss, final word) and the v22 implementer. 2026-12-30.
**£0, licence-clean, canon untouched, no game files edited by this
document.** Modelling helper only: widths, cross-sections, construction
method, collision/fairness and budgets for Neil's directive — *wider
streets, actual pathways and roads*.

Companions, in authority order: `GRAPHICS_BIBLE.md` (palette, budgets,
liberation — wins on conflict), `PLACE_AUTHENTICITY.md` (every place
recognisably itself; seaside = actual beach), `STREET_LAYOUT.md`
(Zone 1 geography: Norman Rd, Mercatoria, London Rd, Kings Rd, Warrior
Square, Grand Parade A259, promenade/Bottle Alley, sea south),
`MODELLING_ENVIRONMENT.md` (sculpted ground, spline-swept ribbons,
bevelled masonry), `V21_GRAPHICS_QA.md` (screenshot gates, ledger).

---

## 0. Why v22, in one look at v21

From `slice/shot-v21-740-grey-street.png`, `-combat.png`, `-beach.png`:

1. **There is no road.** Ground is one checkerboard slab texture wall
   to wall. No carriageway, no pavement, no kerb, no markings, no
   drains — so the eye cannot read "street", only "floor".
2. **It is too narrow to fight in.** Frontages and props encroach to
   roughly a corridor; hero + one heckler fill the width. A silence
   ring (r2.0 m, 0.9 s) or slam (r3.4 m) cannot be dodged sideways
   without hitting a wall — unfair by geometry, whatever the numbers.
3. **The beach shot is not a beach.** Same checker slabs; no
   promenade section, seawall, steps, shingle band or groynes in
   frame (Bible §5.4 / Place Authenticity §7 fail).
4. HUD-reported v21 frame: ~103–107k tris, 34–62 calls in those
   shots — i.e. there **is** tri headroom inside ≤150k, but calls
   already touch the ≤60 cap in the street shot. Streets must get
   wider and more detailed **without new draw calls** (§9).

**v22 thesis:** model every street as a real British cross-section —
building line → frontage → pavement → kerb → channel/gutter →
carriageway (parking + running lanes) → mirror — swept as ribbons
along centrelines, widened ~25–40% over real life where combat
happens, with markings/drains/crossings as merged decal geometry in
the existing ground atlas. Width is gameplay: it is where dodging,
telegraphs and ranged lines-of-sight live.

Honest ceiling unchanged (Bible §0): high-end mobile, cinematic
stylised-real, 30 fps floor on low-end phone-class. Not AAA.

---

## 1. Scale rules (lock before modelling)

| Convention | Value | Why |
|---|---|---|
| Units | 1 unit = 1 m, Y up, sea = +Z (south) Zone 1 | `MODELLING_ENVIRONMENT.md` §2 |
| Hero reference | 1.8 m tall, ~0.45 m shoulder, collision radius 0.35 m | Every width below is judged against the body |
| Real UK lane | 3.65 m (A-road), 3.0–3.25 m (urban) | Starting point, then widen for combat |
| Game widening | Carriageway +15–25%, pavement clear width +30–50% vs real minimum | Iso camera + dodge fairness; houses do **not** shrink to pay for it |
| Zone growth | Building lines move back; street lengths stay compressed ~3:1 | Wider section, same junction order/compass (Place Authenticity) |
| Minimum clear combat width | **≥7.0 m** unobstructed anywhere a silence caster can stand; **≥9.0 m** at slam/set-piece spots | Silence r2.0 + hero radius + margin; slam r3.4 (§8) |
| Minimum clear pavement | **2.4 m** clear of all props (real UK min ~1.8–2.0 m) | Two characters pass; hero dodges along pavement |
| Kerb upstand | 0.12–0.15 m (real 0.125 m) | Reads at iso distance; step-up, never a wall (§8) |
| Slopes | Road camber 2.5% (1:40) crown→channel; pavement crossfall 2% (1:50) toward kerb; longitudinal ≤8% streets, steps beyond | Water visibly runs to gullies; no floating/sinking feet |

**The widening must be visible in one screenshot.** If v22 Norman Road
does not obviously give the hero a pavement, a parking lane and a
running lane to dodge across, it is not done — however good the
texture is. Target: hero occupies ≤1/12 of street width in frame.

---

## 2. Cross-sections by street (the spec — build these numbers)

All widths metres, building-line to building-line (B–B). "Clear" =
free of props/collision. Mirror symmetric unless stated. Heights in
§3 profile.

### 2.1 Grand Parade / Marina / Eversfield Place (A259 seafront) — hero vista

Real A259 here: two running lanes + parking, wide pavements, prom
seaward. Game section (N→S, terraces → sea):

| Band | Width | Notes |
|---|---|---|
| Terrace frontage (steps/railings/basement area) | 1.2 | Stucco Regency; area railings solid, steps walkable |
| North pavement | 3.6 (≥2.8 clear) | Furniture zone 0.8 at kerb: lamps, bins, bus stop |
| Parking bay lane | 2.4 | Marked bays (§5); parked cars solid cover, gaps ≥4 m |
| Running lane ×2 | 3.4 + 3.4 | Centre dashed line; bus corridor feel |
| South parking / loading | 2.2 | Intermittent — breaks for crossings, bus stop cage |
| South pavement | 3.0 (≥2.4 clear) | Seaward side; benches face sea |
| **Road B–B total** | **≈20.2** | Then promenade section §6 (not part of road) |

Combat: full width is a ranged/silence arena (≥14 m clear across
carriageway+pavements between parked cars). Crossings at London Rd,
Warrior Sq south entrance, Mercatoria (§5.3).

### 2.2 London Road (N–S spine, main-street combat)

| Band | Width | Notes |
|---|---|---|
| Shopfront frontage | 0.6 | A-boards/stalls only in this band, never in clear width |
| Pavement ×2 | 3.2 each (≥2.5 clear) | Street trees/lamps in furniture zone |
| Parking/loading ×2 | 2.2 each | One side may be loading-only near Kings Rd |
| Running lane ×2 | 3.25 + 3.25 | |
| **B–B total** | **≈18.5** | Junction with Grand Parade: corner radii §4.3 |

Silence official at Kings Rd junction (Street Layout) gets a junction
box ≥11×11 m clear — the fairest dodge in Zone 1, by design.

### 2.3 Norman Road (start street, indie shops) — the v21 fix

Real Norman Rd is narrow; game version is a *readable* narrow street,
not a corridor:

| Band | Width | Notes |
|---|---|---|
| Frontage (hedge/wall/porch/shop threshold) | 0.8 each side | Broken House side: hedge + gate gap |
| Pavement ×2 | 2.6 each (≥2.2 clear) | Bins in furniture zone only, searchable |
| Parking lane ×2 | 2.1 each | Cars both sides (Street Layout) but staggered, gaps ≥5 m, never opposite-pair pinch <6.5 m clear |
| Running carriageway | 5.6 (two tight lanes / one wide) | Centre line faded/absent — residential |
| **B–B total** | **≈16.2** | Clear dodge width kerb-to-kerb ≈9.8 m; pavement-to-pavement ≈15 m |

Spawn sightline east stays; first shambler mid-carriageway, hero on
south pavement — the section itself teaches pavement → kerb → road.

### 2.4 Kings Road (diagonal station link, shopping street)

Pavements 3.0 (≥2.4 clear) ×2, parking 2.0 one side only, carriageway
6.0, frontage 0.6 ×2 → **B–B ≈15.2 m**. Steps at London Rd end (real
feature): full-width shallow flight, §6.3 step spec, with ramped
side channel 1.2 m so movement never hard-stops. Diagonal alignment
kept — ribbons follow centreline, houses pad-flattened per
`MODELLING_ENVIRONMENT.md` §4.

### 2.5 Mercatoria / Market Street (market quarter — narrow on purpose)

The one deliberately tight street, and therefore **no silence/slam
casters here, ever** (Street Layout spawn rule):

| Band | Width | Notes |
|---|---|---|
| Stall pitch ×2 | 1.8 each | Stalls solid; gaps between pitches ≥1.6 m (ambush gaps) |
| Shared surface (setts/cobble-look) | 5.0 | No kerb upstand — flush sett channel lines instead; vehicles none |
| **B–B total** | **≈8.6** | ≥5.0 m clear spine always; barricade placement blocked in spine (§8) |

Flush shared surface is the authenticity tell: market street ≠ road
with stalls dumped on it. Drainage channel down centre (§5.4).

### 2.6 Warrior Square (garden arena) — §7
### 2.7 Promenade / Bottle Alley / beach — §6
### 2.8 Future-zone street types (same kit, identity layer changes)

| Type | B–B | Section change vs above |
|---|---|---|
| Edinburgh Old Town | 14–18 | Setts carriageway, pavements 2.6, closes 2.2–3.0 wide off it (no casters in closes), steep longitudinal + steps |
| Welsh valley terrace | 13–15 | Pavements 2.4, parking one side, retaining wall + steps to front doors uphill side |
| Northern mill town | 14–16 | Stone-flag pavements, cobbled back alley 3.0 flush, mill yard apron as arena |
| London square/market | 19–24 | Grand Parade section + wider pavements 4.0, bus lane marking |
| Rural coast road | 11–13 | No pavement one side (grass verge 1.5), passing places, flint wall |

Rule: **identity changes materials/plan/props; clear widths never
drop below §1 minimums.** A place that is authentically narrow gets
its combat in its square/junction/prom, not in the pinch.

---

## 3. The kerb/pavement/road profile (swept ribbon, exact points)

One profile, mirrored. `x` = distance from carriageway centreline
(example: Norman Rd half-section), `y` = height rel. crown. Sweep
along centreline spline; junction fillets §4.3. Bevels per
`MODELLING_ENVIRONMENT.md`: kerb arris radius 0.02 m, never CG-sharp.

```
 building      pavement            kerb   channel    carriageway
 line          (2% fall →)        upstand  gutter     (2.5% camber)
   │  frontage  ┌────────────────┐ ┌─┐ ┌──┐
   │◄──0.8──►◄─────2.6──────────►│ │ │ │  └──╲
   │          y=+0.17→+0.12      └─┘ └─┘      ╲___ y=0.00 crown
   └────────────────────────────────────────────────────── centreline
 x:  -8.1      -7.3        -4.9  -4.75 -4.55    0   (Norman Rd, m)
```

| Element | Geometry | Material (ATLAS_B cell) | Notes |
|---|---|---|---|
| Carriageway | Ribbon, camber 2.5%, crown at centreline, micro-noise OFF | Wet asphalt, roughness puddles 0.25–0.45 / dry 0.7 (Bible §4) | Wheel-track darkening bands in texture, sporadic patch repairs (darker rectangles, seeded) |
| Channel/gutter | 0.30 m flat-ish band at kerb foot, y = crown −0.07 | Asphalt darker + wet sheen | Where water, leaves, litter collect; gullies sit here |
| Kerb | 0.15 wide × 0.125 upstand, bevel 0.02, segment joints every 0.915 m in texture | Granite-look grey (light value — reads against asphalt) | **The single most important line in the shot.** Light kerb + dark road + mid pavement = street reads at thumbnail size |
| Pavement | Slab ribbon, crossfall 2% to kerb, slab joints 0.9×0.6 m grid in texture + occasional cracked/rocking slab decal | Concrete paving slabs, value between kerb and asphalt | Tactile paving only at crossings (§5.3), never decorative |
| Frontage strip | 0.6–1.2 m: threshold, hedge, low wall, railings, drive crossover | Per-house | Dropped kerb + crossover where drive (§5.2) |
| Verge (where true) | Grass ribbon, eased bank | Grass mask | Coast road / square edges only |

**Value ladder (grey state, before colour):** asphalt darkest →
pavement mid → kerb lightest line → building fronts varied. If a
greyscale thumbnail does not show three bands + a light kerb line
each side, the section has failed regardless of texture detail.
Liberation: same geometry; paint freshens, weeds/debris decals fade,
puddles shrink (roughness lerp, Bible §4), lamps/windows warm.

Longitudinal: streets follow terrain grade; pavement and carriageway
grade together (kerb upstand constant). Where grade >8% or level
change at square/prom, use steps/ramps §6.3 — never stretch the
profile into a cliff.

---

## 4. Construction method (£0, single-file friendly)

### 4.1 Ribbons, not boxes
Each street = centreline polyline (junction order/compass true,
~3:1 compressed) + §2 section + §3 profile, swept in code into
merged chunk geometry (32 m chunks, Bible §9). One sweep function,
per-street data table — the same mechanism as beach/canal/path
profiles in `MODELLING_ENVIRONMENT.md` §4.1. `heightAt(x,z)` for
feet/collision comes from the same profile data (§8): mesh and feet
cannot disagree.

```js
// data only — illustrative shape for the implementer, not game code
street = { name:"Norman Road", centreline:[...], section:{
  frontage:0.8, pavement:2.6, parking:2.1, carriageway:5.6 },
  surface:"asphalt", kerb:"granite", markings:["parking-bays","double-yellow-S"],
  crossings:[{at:0.82,type:"zebra"}], drainsEvery:18, libArea:"norman" }
```

### 4.2 UVs and atlas
World-scale UVs (1 UV unit = 2–4 m, Bible §5.2): asphalt speckle,
slab joints and kerb segment joints stay true size on every street.
New ATLAS_B cells needed (replace, don't add binds — §9): asphalt,
paving slabs, kerb granite, setts, tactile blister, shingle, grass,
promenade slabs, plus a **markings/decal strip** (§5). Procedural
canvas atlas first (permanent fallback), CC0 swap behind same UVs.

### 4.3 Junctions — where streets prove they're real
- Corner kerb radius **4.5–6.0 m** (real urban 6 m; game 4.5 min so
  corners don't eat the dodge space), pavement wraps the corner,
  tactile + dropped kerb on each crossing arm.
- Carriageway ribbons union at junction box; markings stop at
  give-way lines (§5.3), centre lines break across junction.
- Corner buildings chamfer/set back on the radius — no house corner
  poking into pavement clear width.
- Junction box is a named combat space: clear ≥10×10 m (London Rd ×
  Grand Parade, London Rd × Kings Rd), no props inside except
  corner furniture outside crossing desire lines.

### 4.4 Anti-clone dressing (sporadic, seeded — Neil's taste)
Per 10 m bay, seeded lottery: patch repair, cracked slab, weed tuft
at kerb foot, litter (grey only), drain cover variant, faded vs
fresh paint segment, puddle card in channel. No two adjacent bays
identical; nothing in clear widths or telegraph ground (§8).

---

## 5. Street furniture of the section: kerbs, crossings, drains, markings

All of §5 is **merged decal/flush geometry in the ground chunk** —
zero extra draw calls (§9). Paint is geometry-thin quads 0.01 m above
surface (or vertex-colour/atlas UV on the ribbon), polygon-offset,
never z-fighting, never under telegraph decals (telegraphs render
above everything, Bible §7).

### 5.1 Kerbs
Standard upstand 0.125 m; **dropped kerbs** flush (≤0.006 m lip) at:
every crossing, every driveway crossover, Warrior Sq gates, prom
access points, station forecourt. Transition (splayed) kerbs over
0.9 m each side of a drop. Dropped kerb = visual promise "you can
walk here" — collision must honour it (§8); a drop with a hedge
behind it is a bug.

### 5.2 Drive crossovers
Pavement continues across drive at pavement level with dropped kerb
+ darker crossover band; parked car on drive only where frontage
≥4.5 m deep (seafront/semi), never blocking pavement clear width.

### 5.3 Crossings & junction markings (UK-true, iso-readable)
Paint width exaggerated ×1.3 vs real so it reads at 740×360; wear =
alpha/roughness variation, heavier in grey state.

| Marking | Spec (game) | Where |
|---|---|---|
| Centre dashed line | 0.15 wide, 3 m mark / 4.5 m gap, worn white | Grand Parade, London Rd; absent Norman/Kings |
| Lane/parking bay lines | 0.12 wide; bays 5.0×2.1 m ticked ends | Parking lanes §2 |
| Double yellow lines | 2× 0.10 + 0.10 gap, at channel edge | Junction approaches, crossings, bus stop, Warrior Sq south |
| Single yellow / loading ticks | 0.10 + kerb ticks | London Rd loading side |
| Zebra crossing | Stripes 0.6 wide along road, 0.6 gaps, across full carriageway; Belisha beacons (emissive globe + pole, instanced prop) + zigzags 0.15 wide, 4× 2 m zigzag each approach | Grand Parade ×2, London Rd × Kings Rd, Warrior Sq south |
| Dropped kerb + tactile | Blister tactile 0.4 deep × crossing width, buff (uncontrolled) / red (controlled junction) | Every crossing arm, both sides, aligned pair |
| Give-way | Double dashed transverse 0.3+0.3 + triangle outline 2.5 m | Side-street mouths: Mercatoria, Norman E, Kings S |
| Stop line + box | 0.4 transverse; yellow box hatch only London×Grand Parade | Main crossroads |
| Bus stop cage | Yellow cage outline + "BUS STOP" road text (atlas glyphs, generic) | Grand Parade both sides, London Rd |
| 20 roundel / SLOW | Painted roundel Ø2.5 m at Norman Rd entries | Start street character |
| Cycle lane (Grand Parade only) | 1.5 m, green tint desaturated to grade, cycle glyph sparse | Seaward side if width allows — cut before pavement clear width |

Text on road: atlas glyphs only, generic ("BUS STOP", "SLOW",
"LOOK RIGHT" at zebra), no logos/branding (Place Authenticity).

### 5.4 Drains & covers (the detail that sells "road")
- **Gully gratings:** 0.45×0.35 m dark iron grate in channel at kerb
  foot, every **15–20 m** staggered, always just uphill of crossings
  and at junction low corners (never in a crossing desire line).
  Slight dark wet stain decal downhill of each.
- **Manholes:** Ø0.6 m (round) / 0.6×0.45 (rect) in carriageway,
  ~1 per 25 m, offset from wheel tracks and centre line; iron
  texture cell, rim highlight. Walk-through, no collision.
- **Pavement covers:** 0.6×0.45 utility covers in furniture zone,
  stopcock boxes 0.15² near frontages — sporadic lottery.
- **Mercatoria centre channel:** 0.4 m sett channel + gullies, the
  market-street drainage tell.
- Grey state: blocked gully variant (leaf/debris mound decal +
  bigger puddle); freed: clear, puddle shrinks. Liberation told in
  drainage — cheap and local.

### 5.5 Furniture placement rules (props serve the section)
Lamps (Victorian/curved, Bible §5.1) in furniture zone at kerb edge,
every 18–24 m staggered, pool/smear decals on carriageway+pavement;
bins/bags against frontage or furniture zone, never clear width;
postbox/phone box/bus shelter at junction corners outside desire
lines; bollards Ø0.15×0.9 at crossing corners / prom entries
(collision r0.2); street-name plates on corner buildings + posts
(real names: Norman Road, Kings Road, London Road, Warrior Square,
Grand Parade — Street Layout). Every prop declares solid vs
walk-through per Bible §5.1 (cars/stalls/hedges solid; bins/bags/
litter walk-through).

---

## 6. Promenade, Bottle Alley, beach steps (N→S section, order-true)

Bible §5.4 cross-section made buildable. Sea south, always. Widths
are the combat lane Dot's route needs (Street Layout: widest,
brightest lane).

| Band (N→S) | Width / height | Spec |
|---|---|---|
| Grand Parade south pavement | §2.1 | Crossings align with prom access points |
| Upper promenade | **7.0 m** clear slab walk | Prom slabs (larger 1.2×1.2 grid), lamps + benches + railings seaward; ≥6 m clear spine for heckler/shambler fights |
| Seawall / railing line | Wall 0.45 thick, top +0.55 above prom; railing above where drop | Solid collision except at steps/ramps; Bottle Alley arch rhythm on lower level east |
| Lower promenade / Bottle Alley | 4.0 m, covered arch strip east | Arches instanced, spacing 3.6 m; heckler perches LOS-gated; walkable, not a tunnel that hides telegraphs — arch openings ≥2.6 m wide |
| Beach steps / ramps | Steps 3.6 m wide; ramps 2.4 m at 1:20 | §6.3; at Warrior Sq axis, London Rd axis, then every ~35–45 m; handrails both sides |
| Shingle beach | 10–16 m band to waterline | Profile: crest berm → slope 1:6 → wet waterline sheen; pebble speckle, seaweed/driftwood scatter, groynes every 25–35 m (timber, algae stain, foam edge), beach huts row against seawall (muted/boarded grey → repainted freed) |
| Sea | Shader plane to fog horizon | Foam lines, sky-break specular; soft boundary at waterline (§8), Pier silhouette east |

### 6.1 Promenade paths
Main E–W spine 7.0 m is the path; desire-line crossings to steps
marked by slab tone change + dropped kerb from Grand Parade. Cycle/
pedestrian split line (white dashed 0.10 + glyphs) on upper prom
where width ≥7 m — authenticity detail, walk-through paint.
Benches/lamps/shelters in a 1.2 m seaward furniture strip; clear
spine ≥5.5 m maintained.

### 6.2 Bottle Alley
Lower level reads as arches + shadow + lamps, not a second street:
floor slabs darker/wetter, arch piers solid (collision), openings
frame sea/beach views east. Dot's bell beat sits here (v19 chain) —
keep a ≥7 m clear apron at the bell, telegraph-readable floor.

### 6.3 Steps & ramps (everywhere: beach, Kings Rd, square, station)
Riser 0.16–0.17 m, tread 0.32–0.35 m, nosing highlight strip
(light value — reads descending), width ≥2.4 m (3.6 beach), landing
every ≤12 risers, handrail 0.9 m both sides (instanced, collision
only at rail line), ramp alternative 1:20 (1:15 max short) with
edge kerb 0.075. Movement: steps are walkable slope for collision
(smooth height ramp under step visuals) — no hopping, no stuck
nosings (§8). Beach steps bottom: shingle apron, no drop.

---

## 7. Warrior Square — garden paths & arena

Longer N–S than wide (Street Layout), tall stucco terraces E/W/N,
south entrance to Grand Parade. Indicative internal size
**44 m (E–W) × 58 m (N–S)** inside railings; surrounding streets use
§2.3 section on E/W, Grand Parade §2.1 south.

| Element | Spec |
|---|---|
| Perimeter path | 3.0 m slab/gravel-look loop inside railings (≥2.6 clear) |
| Cross paths | N–S central 3.4 m (south gate → bandstand → north gate); E–W 3.0 m; diagonals 2.5 m corner→bandstand. Path = compacted gravel tone vs lawn, edged with 0.15 stone kerb flush |
| Lawn panels | 4 quadrants between paths, eased banks ≤0.4 m, micro-noise on; walkable (arena floor), telegraph-readable (test rings on grass, Bible §5.1) |
| Bandstand | Centre, Ø7 m plinth, 3 steps §6.3 all round (walkable), apron ring path Ø11 m; Beacon brazier/heal point (Street Layout); The Queue braziers ×3 on apron/path junctions |
| Statue (Queen Victoria type, generic) | South of bandstand on N–S axis, plinth 2.2×2.2×1.1, solid; path splits round it ≥1.8 m each side |
| Railings + gates | 1.1 m iron railings, solid; gates 2.6 m wide S (main), E to London Rd, N, W — **never fewer than 2 open gaps in a fight** (Street Layout: soft arena edge, never fully trapped); gate piers + lamps |
| Planting | Hedge/shrub masses at corners + path junctions (solid, displaced-blob), trees in lawns (trunk collision r0.35, canopy above camera sightline), flower beds freed-only colour |
| Set-piece clear space | Bandstand apron + cross paths = ≥11 m clear diameter for official + 4 shamblers; spawn points on paths/lawn edges, never inside planting |

Grey: litter, broken bench, dead lamps, boarded bandstand panels.
Freed: lamps warm, bunting bandstand→lamps, planters, repaired
benches, lawn green returns (liberation dressing local, Bible §6).

---

## 8. Collision, spawn & dodge fairness (width is a mechanic)

### 8.1 Collision model
- **Walkable surfaces:** carriageway, pavements, prom, paths, lawns,
  shingle to waterline, steps (as smooth ramps), dropped kerbs,
  junction boxes, Mercatoria shared surface. Kerb upstand = auto
  step-up ≤0.18 m, no jump, no snag; height from §4.1 profile.
- **Solid:** building fronts/frontage walls/hedges/railings (except
  gates), parked cars (AABB inset 0.15 m from visual — forgiving),
  stalls, bandstand plinth sides (steps walkable), statue plinth,
  seawall (except steps/ramps), groynes (low, step-over ≤0.35 m
  where shingle meets), lamp/bollard/tree trunks (r0.2–0.35).
- **Walk-through:** bins, bags, litter, markings, drains, covers,
  puddles, tactile paving, A-boards in frontage band (knockable
  later, never a wall).
- **Soft boundaries:** sea waterline (slow + turn-back prompt, no
  invisible wall in view), zone gates (signage + barrier dressing),
  beach ends (groynes/rocks/fog). No invisible walls where geography
  can do the job (Place Authenticity §4).
- Barricades (v20 sandbox): placement blocked on crossings, dropped
  kerbs, gate swings, Mercatoria spine, silence dodge ring, doorways
  (V21 QA §4.2) — wider streets give legal barricade spots on
  pavements/parking lanes instead of blocking the only lane.

### 8.2 Dodge fairness envelopes (hard rules, QA-tested)
- Silence caster (r2.0, 0.9 s): stands only where a **Ø7.0 m clear
  disc** fits around caster (ring + hero radius 0.35 + 0.65 margin);
  hero at ring centre walking any direction exits ring before cast
  ends at normal move speed — verify by test, not assertion.
- Slam (r3.4, 0.85 s): **Ø9.0 m clear disc** (junctions, square
  apron, prom, Grand Parade carriageway only).
- No caster in Mercatoria, closes, alleys <7 m, steps, Bottle Alley
  arch pinch, or within 3 m of a solid that blocks >180° of escape.
- Telegraph ground: rings tested readable on asphalt, slabs, setts,
  prom slabs, lawn, shingle at lib 0/0.5/1, day/night, rain on
  (Bible §7, V21 QA §2.5). Markings/drains under a ring must not
  mimic its edge — no white/yellow paint arcs; zebra stripes are
  straight bars, ring is dashed violet/red + icon, distinct by shape.
- Ranged hecklers: LOS lanes along streets/prom; parked cars/stalls
  as cover with gaps to advance; no spawn with LOS on hero spawn.

### 8.3 Spawns
Per Street Layout placement, re-checked against new sections: never
inside houses/hedges/planting/cars, never behind hero within 6 m,
never on crossings/steps/gate thresholds (spawn camped by geometry),
staggered aggro on Norman Rd, beach-step shamblers spawn on shingle
apron visible from prom (not behind seawall). Alive cap 10 typical /
14 hard (Bible §9) unchanged — wider streets spread them, cap does
not rise to fill width.

---

## 9. Budgets (inside Bible §9 ledger — no new calls)

Caps: **≤60 draw calls, ≤150k visible tris, ≤8 bound textures,
transparency <30%, 30 fps floor minute-10** (reference phone).

| Street system | Draw calls | Tris (visible, worst frame) | How |
|---|---|---|---|
| Carriageway+pavement+kerb+channel ribbons | in Ground 6 (Bible §9.1) | 6–9k | Merged per 32 m chunk, profile ~14 pts across, segment every 2–4 m straight / 1 m curve |
| Markings, tactiles, drains, covers, stains | in static Decals 2 | 1.5–3k | Merged quads, ATLAS_B decal strip, no per-marking calls |
| Prom/seawall/steps/ramps | in Ground 6 + Props 10 (rails/benches) | 3–5k | Steps instanced tread or merged flight; rails instanced |
| Warrior Sq paths/lawns/railings | in Ground 6 + Props 10 | 2.5–4k | Path ribbons + lawn heightfield; railings instanced panels |
| Beach shingle/groynes/huts/sea | in Ground 6 + Props 10 | 3–5k | Profile ribbon + instanced groynes/huts |
| **Streets total** | **0 new calls** | **≈16–26k of env 70–100k** | Paid for by checkerboard-slab removal + chunk culling |

Rules: markings/drains are texture/decal, never individual meshes
with own materials; kerb joints/slab joints in texture, not geometry;
puddle/smear decals share static decal pool; lamp pools counted in
transparency budget (Bible §4). If over: cut decal density → prop
types → rain → post, per Bible cut order. **Never cut:** pavement/
kerb/road separation, clear widths, crossing tactiles, telegraph
readability, beach section.

File/texture: ATLAS_B cells swapped not added; procedural atlas
regenerated in code (£0); no new bound textures; OSM attribution
unchanged; no Google imagery/tracing, no logos (Place Authenticity).

---

## 10. Build order & QA gates

Sequential, screenshot-gated (Bible §10 style). Each step playable:

1. **Section data + ribbon sweep** for Norman Rd only; grey-state
   shot: three bands + kerb lines read in greyscale thumbnail.
2. **Markings/drains/crossings** Norman + London junction; zebra,
   tactiles, gullies, double yellows in frame.
3. **Roll sections** to London Rd, Kings Rd, Grand Parade,
   Mercatoria shared surface; junction fillets + boxes.
4. **Prom/Bottle Alley/beach steps** N→S section; shot from Grand
   Parade looking south reads "beach" before "road" (Place gate).
5. **Warrior Square** paths/lawns/railings/bandstand apron.
6. **Collision/spawn pass** against §8 envelopes; silence/slam
   dodge tests in each combat space; barricade legal spots.
7. **Liberation dressing** per area (paint freshens, gullies clear,
   huts repaint, square bunting) + grey/freed same-camera pairs.
8. **Perf ledger** worst frame (V21 QA §3.3 recipe) Low + High;
   minute-10 phone check is Neil's verdict.

### Acceptance checklist (v22 streets done = all true)
- [ ] HUD-hidden 740×360 shot names the street type: seafront road,
      shopping street, market lane, prom/beach, garden square.
- [ ] Every combat street ≥ §2 B–B width; pavement clear ≥2.2 m
      everywhere, measured in data, not eyeballed.
- [ ] Kerb line continuous except dropped kerbs, which align with
      crossings/drives/gates and are walkable.
- [ ] Zebra + tactiles + Belisha at §5.3 crossings; give-way at
      side mouths; double yellows at junction approaches.
- [ ] Gullies in channel every 15–20 m, manholes/covers sporadic;
      no drain/marking mimics a telegraph ring.
- [ ] Prom 7 m + seawall + steps + shingle + groynes + huts in one
      south-looking shot; Bottle Alley arches east; Pier silhouette.
- [ ] Warrior Sq: perimeter/cross/diagonal paths, bandstand apron
      Ø11 m clear, ≥2 gates open, railings solid elsewhere.
- [ ] Silence Ø7 m / slam Ø9 m clear discs verified at every caster
      spawn; no caster in Mercatoria/closes/steps.
- [ ] Hero walks pavement→dropped kerb→zebra→pavement, prom→steps→
      shingle, gate→path→bandstand without snag, float or sink.
- [ ] Ledger inside ≤60 calls / ≤150k tris worst frame; streets
      added 0 calls; label "cinematic grade, high-end mobile" —
      no AAA claim (Bible §12.9).

**Open decisions for Neil:** (1) cycle lane on Grand Parade/prom —
keep or give width to pavement? (2) Norman Rd parking both sides
(authentic, tighter) vs one side (wider dodge)? Spec above keeps
both sides staggered. (3) Warrior Square internal size 44×58 m —
arena scale vs walk time to station/Pier?

**Bottom line:** real sections, swept ribbons, light kerb lines,
paint and drains that tell you it's Britain, pavements you can
actually walk and dodge on, a promenade that steps down to a real
shingle beach, and a garden square with real paths — wider because
the fight needs room, authentic because St Leonards is built that
way, £0 and inside the existing ledger.
