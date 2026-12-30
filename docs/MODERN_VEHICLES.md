# Crusade Britain — MODERN VEHICLES (2020s UK road fleet)

**Neil's directive (2026-12-30):** everything in the world modern — all car
and motorbike manufacturers, anything on the road has to look modern.

**Status:** research/design only, £0, **no game files edited by this
document, nothing hosted**. Binding parents: `WORLD_SCALE.md` (true-metre
sizes — this doc adds *modernity*, never rescales), `MODELLING_PROPS.md`
(rounded/bevelled, one atlas, props ≤10 draw calls, ≤26k visible prop
tris), `GRAPHICS_BIBLE.md` (palette, grey→colour liberation, red/amber
rationing), `PLACE_AUTHENTICITY.md` (place identity over kit).

**The one-sentence rule:** a player glancing at any street should read
"Britain, now" — crossover SUVs, LED light signatures, flush EV noses,
delivery scooters with top boxes, e-bikes at the stands — built from
generic silhouettes with **no badges, logos, model names, distinctive
grilles or readable plates**. Modern is a *shape language*, not a brand.

---

## 0. What "modern" means in 2020s Britain (evidence)

- **Crossovers/SUVs dominate new sales.** The UK's best-selling cars of
  2025 (SMMT) are led by small/mid crossovers — the top 10 is mostly
  SUV-shaped, with only a supermini and a family hatchback breaking the
  pattern. SUVs/crossovers are roughly two-thirds of new registrations,
  hatchbacks roughly a fifth. A 2020s street parked nose-to-tail is
  therefore *tall*: waistlines and rooflines sit higher than a 2000s
  street, and the hero (1.76 m) sees over fewer bonnets.
- **Electrified is normal.** Battery-electric took ~23% of 2025 new car
  registrations, full hybrid ~14%, plug-in hybrid ~11% — nearly half of
  new cars plug in or self-charge. Visual tells: closed/flush noses,
  charge-port flaps, green plate flashes, charging cables, quiet
  streets. Diesel is ~5% of new sales and visually unmarked — do not
  model "diesel" as a look.
- **The fleet is not all new.** Average car age in the UK is around
  9–10 years, so a real street mixes 2020s crossovers with 2010s
  hatchbacks and the odd older estate. Neil's rule is *look modern*,
  not *showroom*: aim ~70% clearly 2020s shapes, ~30% late-2010s
  shapes, **zero** pre-2010 silhouettes (no boxy 90s hatch, no chrome
  saloon, no round-headlamp retro) except a named story vehicle.
- **Two-wheelers:** learner-legal 125cc twist-and-go scooters are the
  volume sellers and the delivery-rider workhorse; adventure bikes are
  the biggest geared-motorcycle category; electric motorcycles are
  still a small niche (~3% of registrations). E-bikes and hire bikes
  are street furniture now — stands, docks, delivery riders on
  fat-tyre e-bikes with big insulated backpacks/boxes.
- **Police:** modern response fleet is estates and SUVs (hybrid and
  increasingly electric demonstrators), full Battenburg, low-profile
  LED light bars, rear chevrons. Same metal as civilian cars — livery
  and light bar are the difference, never scale (WORLD_SCALE §5.1).

Sources at §10. Model names appear there and in §1 as *market evidence
only* — they must never appear in-game (§2).

---

## 1. The modern shape language (all manufacturers, no brands)

These cues make any generic mesh read 2020s. Apply to every vehicle;
they cost silhouette and texture, not tris.

### 1.1 Cars / crossovers / EVs

- **Tall body, short bonnet, high waistline.** Crossover proportion:
  wheel-arch tops near the hero's hip, glass band shallower than a
  2000s hatch, roof at WORLD_SCALE heights (small SUV 1.53–1.59 m —
  eye height; hatchback 1.45 m — chin height).
- **LED light signatures, not round lamps.** Slim horizontal DRL strip
  or boomerang/claw shape in the atlas emissive cell; full-width rear
  light bar on EV/premium variants. Lamps are *shapes of light* in
  texture/emissive — dead grey in grey areas, faint signature when
  freed (MODELLING_PROPS §2.3). Never copy a real brand's signature
  exactly; invent 3 generic signatures and rotate them.
- **Flush/closed nose on EVs**, small or absent grille; ICE/hybrid
  keeps a dark mesh grille panel (texture). No chrome grille surround,
  no badge — a blank panel or charge-port door where a badge would be.
- **Flush door handles** (texture line, no geometry), **black cladding**
  around arches/sills on crossovers (atlas cell), **roof rails**,
  **shark-fin aerial**, **rear spoiler lip**, **tinted rear glass**.
- **Wheels:** large-diameter, low-profile look — tyre overall Ø still
  0.63–0.70 m (WORLD_SCALE), but rim face bigger, tyre sidewall
  shallower, 5-spoke / aero-cover (EV) hub styles in texture. Aero
  flat-disc covers are the instant EV tell.
- **Colours (2020s UK):** greys/silver/black/white dominate (~70%),
  then blue, red rationed (bible: one red car per street max), the
  occasional sage/olive, mustard or teal crossover. Matte/satin wraps
  rare. Grey-area instance tint desaturates further; freed restores.
- **Plates:** blank/fogged plate shapes, white front / yellow rear
  (UK fact, not branding), **green flash** on the plate edge for EVs.
  Never readable characters.

### 1.2 Vans, buses, working vehicles

- **Panel vans:** tall, slab-sided, short bonnet, big raked windscreen,
  sliding-door rail line, black bumpers/mirrors, steel wheels or aero
  covers on electric vans. Generic trade livery = colour blocks/shapes
  only, invented names or none. Delivery-van variant: taller roof,
  rear step, parcel-shelf hint through rear glass (dark shapes).
- **Buses:** single-decker modern = large glass band, curved front,
  LED destination blind (invented route text cell), low floor skirt,
  wheel-arch spats. Double-decker only where place-true (London,
  big cities; Hastings/St Leonards = single-deckers mostly). Electric
  bus tell: roof pod, quiet, green flash, charge port.
- **Pickup (modern double-cab):** tall bonnet, crew cab, short bed
  with roller cover, roof rails — rural/coastal zones, police rural
  variant. Sparing: it's a landmark silhouette.

### 1.3 Motorbikes, scooters, e-bikes, delivery

- **125cc commuter/delivery scooter** (the volume bike): step-through
  floorboard, tall screen, leg shield, top box (delivery: big square
  insulated box, generic colour, no platform branding), L-plate shape
  on some (blank red/white plate — a UK fact, satire available).
- **Adventure bike:** tall stance, beak-ish front (generic, not a
  copied beak), crash bars, panniers/top box, spoked-look wheels
  (texture), upright screen. Parked on side stand, slight lean.
- **Naked/retro-modern middleweight:** round-ish LED headlamp in a
  modern housing, exposed frame triangles, short tail — modern
  retro is fine, actual vintage is not (Neil's rule).
- **Electric scooter/moped:** slab bodywork, no exhaust, hub motor
  rear wheel, charge cable variant at kerb.
- **E-bike / hire bike:** chunky downtube battery, fat-ish tyres,
  step-through hire frame in one generic hire colour per town (no
  operator branding), dock/stand row. **Delivery e-bike:** fat tyres,
  big rear rack box or rider backpack (NPC kit, not vehicle).
- **Mobility scooter:** modern enclosed/open variants at shops/prom —
  ordinary Britain, place dressing, never a joke prop.

### 1.4 Banned anachronisms (fail the screenshot gate)

Round sealed-beam headlamps, chrome bumpers, vinyl roofs, whitewall
tyres, boxy 80s/90s hatch silhouettes, three-box saloons with chrome
grilles, kick-start mopeds, step-throughs with leg shields *and*
spoked wheels as "modern", any visible badge/logo/model script,
readable number plates, US-size pickups/SUVs (WORLD_SCALE: UK narrow),
left-hand-drive hints (driver's side is right; charge ports vary).

---

## 2. No trademark / IP rule (hard)

- No manufacturer badges, logos, model names, distinctive grille
  shapes, signature light designs copied 1:1, wheel designs copied,
  livery/branding of delivery platforms, bus operators, hire schemes,
  police force crests, or council logos.
- Generic descriptors only in docs/code: `veh_crossover_small`,
  `veh_hatch_ev`, `veh_estate_police`, `veh_scooter_delivery`, etc.
- "POLICE" word + Battenburg + chevrons are generic UK police livery
  elements (public-sector standard pattern) — allowed as generic
  dressing per WORLD_SCALE §5.1; no force name/crest. Wales zones may
  use bilingual "HEDDLU / POLICE" as a language fact.
- Reference photos of real vehicles: look-only for proportion/cues,
  never traced, never texture-sourced (ASSET_PIPELINE discipline).

---

## 3. Fleet mix per street (placement recipe)

Per visible street chunk (8–10 vehicles max, MODELLING_PROPS §5.1):

| Slot | Share | Notes |
|---|---|---|
| Small/mid crossover SUV (ICE/hybrid look) | 3–4 | The default modern car; vary colour/rails/cladding |
| Family hatchback / supermini | 2 | Lower roofline breaks the wall of SUVs |
| EV crossover/hatch (flush nose, aero wheels, green flash) | 1–2 | One plugged in at kerb charger where place-true |
| Estate | 0–1 | Dog guard / roof box variant; police base shape |
| Panel/delivery van | 1 | Trade blocks or plain; never blocks fair-fight space |
| Police estate/SUV | 0–1 | Zone-dependent; grey = lights dead, paperwork on dash |
| Bus | 0–1 per zone | Landmark cover, parked at stop/layby |
| Scooters/motorbikes | 1–3 parked | Delivery scooter at takeaway/stall, adventure bike at prom/café |
| E-bikes/hire bikes | row of 3–6 at stands | Instanced, one generic hire colour |
| Mobility scooter | 0–1 | Shopfront/prom dressing |

Anti-clone lottery (MODELLING_PROPS §8) applies: colour, class,
spacing, wheel lock angle, roof box/rails on-off, one car abandoned at
an angle in grey areas only. No two neighbours identical.

---

## 4. Vehicle catalogue — sizes (WORLD_SCALE), budgets (MODELLING_PROPS)

Sizes L×W×H metres, true scale, mirrors +0.20 m placement width.
Tris = LOD0/1/2 ceilings. All share ATLAS_A, one material, emissive
channel for lamps; merged per chunk or instanced per class (§6).

| Vehicle (generic) | Size | Tris | Modern cues / variants |
|---|---|---|---|
| Supermini hatch | 4.05×1.76×1.46 | 2,200/1,000/320 | LED DRL strip, black roof variant |
| Family hatchback | 4.35×1.80×1.45 | 2,400/1,100/350 | Roof at hero's chin; hybrid = blank grille panel |
| EV hatchback | 4.30×1.80×1.52 | 2,300/1,050/340 | Flush nose, aero wheels, green flash, charge flap |
| Small crossover | 4.25×1.79×1.56 | 2,500/1,150/370 | Cladding, rails, roof at hero's eye line |
| Mid crossover SUV | 4.55×1.86×1.66 | 2,600/1,200/400 | Full-width rear light bar variant |
| EV crossover | 4.60×1.88×1.62 | 2,600/1,200/400 | Closed nose, flush handles, charge cable variant |
| Large SUV (sparing) | 4.95×1.93×1.78 | 2,800/1,300/430 | Roof at/above hero's head — landmark, ≤1/chunk |
| Estate | 4.80×1.85×1.48 | 2,600/1,200/400 | Long glass, roof box variant; police base |
| Police estate | 4.80×1.85×1.50 (+bar→1.62) | 2,900/1,350/450 | Battenburg blocks ≈0.60 m, low-profile LED bar, rear chevrons, "POLICE" 0.15–0.20 m cap height |
| Police SUV | 4.80×1.90×1.70 (+bar→1.82) | 3,000/1,400/470 | Roads-policing; towers — sparing |
| Police van | 5.20×2.03×2.60 | 2,600/1,200/400 | High roof, barred rear windows (texture), chevrons |
| Panel van (medium) | 4.97×2.03×1.97 | 2,200/1,000/350 | Sliding rail, black bumpers; EV = aero wheels/flush nose |
| Delivery van (large) | 5.90×2.05×2.70 | 2,500/1,150/380 | Tall box, rear step, generic colour-block livery |
| Double-cab pickup | 5.30×1.90×1.85 | 2,700/1,250/420 | Roller cover, rails; rural/coastal/police rural |
| Single-decker bus | 11.0×2.55×3.00 | 3,200/1,500/500 | LED blind (invented route), glass band, EV roof pod variant |
| Double-decker bus | 10.8×2.55×4.38 | 3,600/1,700/560 | London/big-city zones only |
| 125 scooter (commuter) | 1.90×0.70×1.15 | 900/450/160 | Screen, leg shield, top box on/off, L-plate variant |
| Delivery scooter | 1.95×0.72×1.35 | 1,000/500/180 | Big insulated rear box, generic colour, leg cover |
| Adventure motorcycle | 2.25×0.90×1.45 | 1,300/650/230 | Panniers, crash bars, screen; side-stand lean |
| Naked middleweight | 2.05×0.80×1.10 | 1,100/550/200 | Modern LED lamp housing, short tail |
| Electric moped/scooter | 1.85×0.68×1.10 | 850/430/150 | No exhaust, slab body, hub motor |
| E-bike (private) | 1.80×0.65×1.10 | 600/320/120 | Downtube battery, fat-ish tyres |
| Hire e-bike (docked row) | 1.75×0.65×1.10 | 550/300/110 | Step-through, one generic colour, dock post |
| Delivery e-bike | 1.85×0.70×1.15 | 650/340/130 | Fat tyres, rear rack box |
| Mobility scooter | 1.20×0.60×1.05 | 700/360/140 | Seat, tiller, basket; prom/shop dressing |
| Kerb EV charger (prop) | 0.35×0.25×1.20 | 260/140/60 | Post + cable to EV variant; status LED emissive |
| Charge cable (merged) | — | ≤60 | Tube curve, only on plugged-in variant |

Two-wheelers park at kerb/stands at slight angles, never sealing
pavement clear width (≥2.00 m, WORLD_SCALE §7) or fair-fight space
(≥6 m clear for silence casters).

---

## 5. Grey → freed dressing (liberation tells)

Every vehicle declares its `lib` behaviour (MODELLING_PROPS §2.4):

- **Grey (lib 0):** desaturated instance tint, dust/fog film on glass
  (decal), flat tyre variant on 1–2 cars, parking ticket / Mandate
  notice under wiper (decal), EV charger LED dead, delivery box
  scuffed, police lights dead + paperwork on dash, bus blind blank or
  "NOT IN SERVICE" invented cell, hire bikes undocked/scattered one.
- **Contested (0.5):** tint halfway, one lamp signature flickers on,
  charger LED amber.
- **Freed (lib 1):** true colour, clean glass, DRL/rear light-bar
  signature faintly lit at dusk/night, charger LED green + cable
  plugged, police light bar tested once then parked properly, bus
  blind shows invented route, delivery scooter gone (out working) or
  rider NPC present, hire row neat in docks, bunting socket on van
  mirror only if Neil wants comedy — default no.
- Damage states per MODELLING_PROPS §7: cracked glass decal, flat
  tyre squash, alarm flash once; **vehicles never explode**.

Day/night: lamp signatures and charger LEDs follow the existing
emissive/day-night system — no new lights, no new draw calls.

---

## 6. Modelling / LOD / performance contract

- **Rounded, not blocky** (Neil rule): bevelled body shells, weighted
  normals, smooth shading; wheel radial segs 16/12/8 by LOD
  (MODELLING_PROPS §2.2). Modern cars are *curved* — a sharp-edged
  crossover reads as a toy.
- **Construction:** lower-body rounded mass + tapered cabin shell +
  dark glass band + 4× shared `wheel` (3 hub styles: 5-spoke, aero
  disc, steel) + mirror/handle shapes LOD0 only. Panel lines, handles,
  grille, cladding, plates, Battenburg, chevrons = atlas texture.
  No boolean wheel-arch cut-outs; arch = dark inset + flare.
- **Two-wheelers:** frame/body shells from tube_bent + bevelled
  panels; wheels torus-profile lathe; spokes = texture disc with
  alpha-tested cutout only at LOD0, dark disc at LOD1/2. Rider is an
  NPC (character kit), never baked into the vehicle mesh.
- **Buckets:** vehicles merged per chunk (1–2 draw calls) or instanced
  per class if car-dense; two-wheelers instanced; hire row instanced.
  Props total ≤10 calls / ≤26k visible tris stands — modern fleet
  replaces the old catalogue, it does not add a second one. Visible
  vehicles ≤10, two-wheelers ≤8, hire bikes ≤8 per chunk.
- **LOD by chunk** (near LOD0 <18 m, mid LOD1 18–35 m, far LOD2/fog
  cull), Low tier earlier. Lamp-signature emissive must survive LOD2
  (it's the modern read at distance).
- **Collision:** OBB solid cover per WORLD_SCALE heights (hatch 1.45,
  crossover 1.56–1.66, van/bus full); two-wheelers capsule r0.35,
  kickable-nudge soft for e-bikes; charger cylinder r0.20.
  Telegraphs must read against bonnets/roofs at lib 0/0.5/1.
- **£0 route:** Blender modelled by us (primary) or Quaternius CC0
  donor de-toyed + modernised (rescale UK, bevel, flush nose, LED
  signature cell, aero wheels) per MODELLING_PROPS §3.5, licence
  logged. No marketplace/Sketchfab grey-area meshes.

---

## 7. Place accents (same fleet, local accent)

- **St Leonards/Hastings:** seafront single-decker, delivery scooters
  on Norman Road, hire e-bikes on prom, mobility scooters, one police
  estate at Warrior Square in grey.
- **London:** double-deckers, black-cab-shaped generic taxi variant
  (tall, rounded, no badge — silhouette is a generic taxi shape),
  delivery e-bikes everywhere, police SUV.
- **Wales:** bilingual police text, rural pickup, fewer EVs at chargers
  (still modern shapes).
- **Scotland/Edinburgh:** tram where place-true (separate spec),
  police estate, adventure bikes heading north.
- **Rural/Shires:** pickup, estate with roof box, panel van, adventure
  bike; chargers at village hall.

Identity brief per zone still leads (PLACE_AUTHENTICITY); vehicles
support, never carry identity alone.

---

## 8. Build order (sequential, screenshot-gated)

1. **Modernise proof set:** small crossover, EV hatch, police estate,
   delivery scooter, hire e-bike + charger. Gate: HUD-hidden 740×360
   screenshot beside 1.76 m hero — roofs at chin/eye/head per
   WORLD_SCALE, LED signatures read, no badges, "Britain now" at a
   glance. Neil's phone verdict.
2. **Street fleet:** supermini, family hatch, mid/EV crossover, estate,
   panel van. Gate: dressed Norman Road chunk, fleet mix §3, props
   ≤10 calls measured.
3. **Working fleet:** delivery van, bus (single), police SUV/van,
   pickup. Gate: grey/freed pair screenshots, liberation tells §5.
4. **Two-wheelers:** commuter scooter, adventure bike, naked,
   e-moped, e-bikes, mobility scooter. Gate: prom + market parking,
   pavement clear width and fair-fight space intact.
5. **LOD/perf pass:** chunk LOD, Low tier, worst-frame combat +
   liberation + rain inside bible ledger; thermal soak.

Nothing here authorises editing game files; each step lands on
Neil's approval (boss rule).

---

## 9. QA checklist

- [ ] Screenshot reads "2020s Britain" with HUD hidden; no banned
      anachronism (§1.4), no badge/logo/readable plate anywhere.
- [ ] Sizes ±5% of §4 / WORLD_SCALE; roof-vs-hero gates pass
      (hatch chin, crossover eye, large SUV head, police bar 1.62 m).
- [ ] Fleet mix §3 per chunk; ≤10 vehicles, ≤8 two-wheelers visible;
      no two neighbours identical.
- [ ] LED signatures + rear light bars + green flashes + charger LEDs
      in emissive channel; survive LOD2; follow day/night.
- [ ] Grey/contested/freed screenshots; liberation tell per vehicle;
      red ≤1 car/street, amber rationed.
- [ ] Rounded/bevelled, weighted normals, no flat shading, no raw
      boxes; wheels Ø0.63–0.70 m, hub style matches powertrain.
- [ ] Collision OBB/capsule + cover heights in debug view; desire
      lines, pavement ≥2.00 m clear, ≥6 m fair-fight space intact.
- [ ] Props ≤10 draw calls, ≤26k visible tris, one ATLAS_A material;
      worst-frame measured, not estimated.
- [ ] Licence log complete for any CC0 donor; de-toyed + modernised.
- [ ] On-device walk/drive-past test; Neil's phone is the verdict.

## 10. Sources (market evidence only — names never in-game)

- SMMT 2025 UK registrations via Auto Express / Car Magazine:
  2.02 m new cars; BEV 23.4%, PHEV 11.1%, HEV 13.9%, petrol 46.4%,
  diesel ~5.1%; top-10 dominated by crossovers/SUVs.
  https://www.autoexpress.co.uk/best/selling-cars-2025
  https://www.carmagazine.co.uk/car-news/industry-news/uk-2025-car-sales-analysis-winners-and-losers/
- SUV/crossover ≈66% vs hatchback ≈22% of registrations (model-level
  analysis of SMMT totals).
  https://marqstats.com/reports/united-kingdom-passenger-car-market/
- MCIA 2025 powered-two-wheeler registrations via Motorcycle News /
  Visordown / Carole Nash: ~93,922 total, electric ~3,282; 125cc
  commuter/delivery scooters top sellers; adventure largest geared
  category.
  https://www.motorcyclenews.com/news/2026/january/2025-end-of-year-registration-figures/
  https://www.visordown.com/news/new-uk-motorcycle-registrations-fall-194-cent-2025
  https://www.carolenash.com/news/bike-news/detail/honda-top-sales-charts-in-challenging-2025
- Modern police fleet examples (estates/SUVs, Battenburg, low-profile
  LED bars, EV demonstrators) via UK Emergency Vehicles.
  https://www.ukemergency.co.uk/category/police/?ukev_preview_make=ford
  https://www.ukemergency.co.uk/category/police/?ukev_preview_make=skoda
- Vehicle dimensions, police sizes, Battenburg block ≈0.60 m:
  `WORLD_SCALE.md` §5–§5.1 (manufacturer/standard figures therein).
- Budgets, construction, LOD, liberation: `MODELLING_PROPS.md`,
  `GRAPHICS_BIBLE.md`.

*Where a figure is a modelling range (tri ceilings, fleet shares,
two-wheeler sizes), it is labelled as such and held to the screenshot
gates in §9.*
