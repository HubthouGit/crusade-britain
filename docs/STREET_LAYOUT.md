# Crusade Britain — St Leonards Street Layout Proposal

Prepared 2026-12-30 for Neil (boss) / Nox (lead) / graphics lead.
Status: proposal only. No game files changed, nothing published. £0.
Storyline canon untouched — this only places existing beats (Broken House
start, Dot at the Pier) on real street geography.

## Basis and licence

- Layout facts from general knowledge + public sources: St Leonards-on-Sea
  sits west of Hastings; the A259 coast road runs along the seafront
  (Grand Parade / Marina / Eversfield Place west→east); Warrior Square
  Gardens is a Regency garden square set back a short walk from the sea,
  enclosed by tall terraces; Warrior Square station is just behind/north
  of the square; Kings Road is the shopping street linking station area
  to London Road/seafront; London Road runs north from its junction with
  Grand Parade (A259) past Kings Road and Station Approach; Norman Road
  is the independent-shops street inland, running east–west, junctioning
  Mercatoria at its west end and London Road / Warrior Square at its
  east end; Mercatoria/Market Street is the small market quarter behind
  the Marina seafront; Bottle Alley is the covered lower promenade
  running east toward Hastings; Hastings Pier is east along the front
  (roughly 1 km from Grand Parade, ~25–30 min walk St Leonards→Hastings
  centre in reality — compressed hard for the game).
- No Google Maps imagery/tiles copied. Street names/layout are facts.
  If exact geometry is later pulled from OpenStreetMap, attribute
  "© OpenStreetMap contributors" (ODbL) in credits.

## Design intent (compact proof, future-zone ready)

One readable loop, ~240 m × 160 m compressed, three street characters:
1. **Seafront (south edge):** wide, open, sea view, long sightlines —
   hero shots, ranged enemies, Dot route east.
2. **Terraced side streets (middle):** narrow, parked cars, hedges,
   bins — close combat, ambushes, house-shape showcase.
3. **Warrior Square + station (north-east):** open garden arena +
   landmark buildings — first set-piece fight / future zone gate.

North = inland/uphill. Sea = south. East = Hastings/Pier direction.

## Map (schematic, not to scale; N up)

```
                         N  (inland, uphill)
        ┌──────────────────────────────────────────────────┐
        │        [Warrior Square      Kings Rd   [Station] │
        │         Station approach]  ╱  shops   forecourt  │
        │   Norman Rd ────────┐    ╱                       │
        │  (shops, Broken     │  London Rd                 │
        │   House west end)   │  (N–S spine)               │
        │      │ Mercatoria   │      │                     │
        │      │ Market St    │  ┌───┴────────────┐        │
        │      │              │  │ WARRIOR SQUARE │        │
        │      │              │  │ gardens, lawn, │        │
        │      │              │  │ bandstand,     │        │
        │      │              │  │ Queen Victoria │        │
        │      │              │  │ statue         │        │
        ├──────┴──────────────┴──┴───┬────────────┴────────┤
        │  Marina        Grand Parade (A259)   Eversfield  │
        │  terraces      seafront terraces     Place       │
        ├──────────────────────────────────────────────────┤
        │  Promenade ════════════════════════════► EAST    │
        │  Bottle Alley (lower level, covered)  to Pier    │
        │  Shingle beach · groynes · SEA (south)           │
        └──────────────────────────────────────────────────┘
          WEST (Bexhill)                    EAST (Hastings Pier)
```

## Streets and junctions (build spec)

| Street | Role in proof | Width / feel | Junctions |
|---|---|---|---|
| Grand Parade / Marina (A259) | Main E–W seafront road, hero vista | Wide 2-lane + parking bays, lamps, bus stop | London Rd (main crossroads, east), Mercatoria/Market St (west), Warrior Sq south entrance |
| Promenade + Bottle Alley | Pedestrian combat lane, Dot route | Wide flat prom; Bottle Alley as covered lower strip / arch props | Steps/ramps at Warrior Sq and London Rd; east gate = Pier route |
| London Road | N–S spine, main-street combat | Medium, shops, crossings, bus corridor feel | Grand Parade (S), Kings Rd, Station Approach, Norman Rd (E end) |
| Kings Road | Diagonal link station↔seafront | Narrow shopping street, steps at London Rd end (real feature) | London Rd (S/W), station forecourt (N/E) |
| Norman Road | Start street, independent shops | Narrow, sloping gently, parked cars both sides | Mercatoria (W), London Rd/Warrior Sq (E) |
| Mercatoria / Market Street | Market-quarter shortcut | Very narrow, stalls, pub corner (Horse & Groom type, unbranded) | Norman Rd (N), Marina (S) |
| Warrior Square | Garden arena | Open lawn, paths, bandstand centre, statue, railings, tall stucco terraces on E/W/N sides | South entrance to Grand Parade, east side to London Rd |

Compression rules: keep junction order and compass relationships true;
shorten street lengths ~3:1; keep Warrior Square visibly a square
(longer N–S than wide); keep sea always south so navigation is free.

## Landmarks (silhouette first, detail second)

- **Warrior Square Gardens:** lawn, bandstand, statue plinth, railings,
  stucco terraces — arena + orientation anchor.
- **Marine Court / seafront terraces:** tall white/cream Regency fronts
  on Grand Parade — backdrop wall, lit windows at dusk.
- **Station forecourt (north-east corner):** canopy, clock, taxi rank —
  future zone gate north (London Road / railway = "road to London").
- **Bottle Alley arches (promenade):** repeating arch rhythm east —
  cheap, striking, unmistakably St Leonards.
- **Groynes + shingle + sea:** south boundary, no invisible walls.
- **Pier silhouette far east:** visible goal marker from promenade;
  actual Pier is a later zone (Dot), reached via east promenade gate.

## Gameplay placement

### Hero start — Broken House
- West end of Norman Road, south side near Mercatoria junction:
  run-down red-brick terrace (Neil's house-shape refs: bay window,
  gabled porch, chimney, hedge, wheelie bins), boarded window, Beacon
  glow in doorway. Canon seafront-house feel kept by sea view/glimpse
  south down Mercatoria.
- Spawn facing east down Norman Road: shops, parked cars, first
  shambler visible mid-street (teaches move + main attack safely).
- Tutorial loop: Norman Rd east → London Rd south → Grand Parade →
  promenade. Mercatoria shortcut unlocks after first clear (stalls
  block it until then) — teaches loop, rewards backtracking.

### Dot's Pier route (Act I direction)
- From Warrior Square south entrance → promenade → east past
  Eversfield Place → Bottle Alley arches → east gate (zone exit,
  "Hastings Pier →" sign, Dot's bell audible faintly in later build).
- Route is deliberately the widest, brightest lane: new players follow
  the sea; side streets are optional danger/loot.

### Enemy spawns (proof tuning, fairness per v17 mechanics)
- **Norman Road:** 2 shamblers (staggered, not both aggro at spawn),
  1 heckler at Mercatoria corner with line-of-sight down the street.
- **Mercatoria/Market St:** 2 shamblers ambush from stall gaps once
  shortcut opens; no silence caster in narrow lane (unfair telegraph).
- **London Road:** official (silence caster) at Kings Rd junction —
  wide junction = fair dodge ring; 2 shamblers as escort.
- **Warrior Square gardens:** set-piece: 4 shamblers + 1 official
  around bandstand; lawn = clean telegraph visibility; railings =
  soft arena edge with 2 gaps (never fully trapped).
- **Promenade east:** heckler pair on Bottle Alley arches (ranged,
  LOS-gated), shamblers from beach steps. No spawns on beach itself.
- Spawn rules: never inside houses/hedges, never behind hero within
  6 m, telegraph casters only in spaces ≥6 m wide, cap alive ~8 in
  proof (v17 summon cap 14 is for full game).

### Loot / interactables
- Bins/hedges on Norman Rd (searchable), market stalls Mercatoria
  (loot + cover), bandstand (Beacon brazier / heal point), station
  forecourt (future fast-travel), bus stop Grand Parade (save point
  candidate), postbox + red phone box props at London Rd junction.

## Future zones (same geography, no rework)
- **East:** promenade → Hastings Pier (Dot) → White Rock → Old Town /
  West Hill Beacon. East gate already placed.
- **North:** London Road → Silverhill / A21 — "road to London" acts.
- **West:** Marina → West St Leonards / Bexhill — optional/co-op zone.
- **Interiors later:** Broken House, station, Norman Rd shops —
  door positions reserved in terrace rows now.

## Build notes for graphics lead
- House kit from Neil's refs: red-brick terrace/semi, pitched tiled
  roof, brick chimneys, bay windows, gabled porches, white/red frames,
  hedges, low brick walls, driveways + parked cars, bins, lamps.
  Seafront row = taller stucco Regency variant of same kit.
- Collision: house fronts + hedges + railings solid; parked cars solid
  (cover); stalls solid; bandstand steps walkable.
- Performance: instance terrace kit, 3–4 facade variants, shared
  materials; sea = one plane + shader; fog hides east/west ends.
- Signage: street-name plates (Norman Road, Kings Road, London Road,
  Warrior Square, Grand Parade) — cheap authenticity, aids navigation.
  No real business logos; generic shop signs only.

## Open decisions for Neil
1. Broken House on Norman Road (above) vs literal seafront Marina house?
2. Warrior Square arena as proof finale, or keep proof to one street?
3. Station as future gate only, or enterable in proof?
