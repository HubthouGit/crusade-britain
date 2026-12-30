# Crusade Britain — Beach Materials: Shingle, Pebbles & Pure Sand

For Neil (boss, final word) and the **graphics team**, 2026-12-30.
£0, research/design only — **no game files edited, nothing hosted,
canon locked**. Companions: `BEACH_ACCESS_QUESTS.md` (walkable beach
standard), `PLACE_AUTHENTICITY.md` (a place must look like itself),
`GRAPHICS_BIBLE.md`, `V25_CC0_TEXTURES.md`, `RULES.md` (silence).

**Neil's directive (2026-12-30):** research team to update the
graphics people on which beaches have pebbles or shingle and which
are actually pure sand.

**Headline for graphics:** *Sussex and the Channel side of Kent are
shingle country. Sand is the exception, and it is famous precisely
because it is the exception.* If St Leonards, Hastings, Bexhill,
Pevensey, Dover or Dungeness ever renders as golden sand, a local
will name the error before they name the town. Conversely Camber,
Thanet (Margate/Broadstairs/Ramsgate), Greatstone, Whitby and
Swansea must **not** be given Sussex shingle — their sand is their
identity.

---

## 1. Words, used properly

| Term | What it means | Graphics consequence |
|---|---|---|
| **Shingle** | Well-rounded beach gravel, roughly **4–64 mm** clasts; in SE England mostly brown/grey **flint** from the Chalk | Individual stones must read at hero distance: normal-mapped pebble field, not noise |
| **Pebbles** | The larger end of shingle / small cobbles, fist-sized at Chesil's Portland end, pea-sized at West Bay | Scale pebble size per place; Chesil-style grading is a landmark feature, not decoration |
| **Pure / predominantly sand** | Fine sand across the usable beach at most tide states (Camber, Thanet bays, Whitby West Cliff) | Smooth low-relief surface, ripple marks, footprints, dunes where real |
| **Mixed tidal** | Shingle bank at high water, sand flats exposed at low water (St Leonards, Worthing, Walmer, Folkestone) | **Two bands, tide-switched** — this is the commonest real case and the easiest to get wrong |
| **Mud / saltmarsh** | Pegwell Bay, estuary edges, harbour heads | Never dress as beach; quest space is boardwalk/causeway, not wading |

Rule of thumb for the whole route: **Channel coast = shingle;
North Sea bays, big estuary mouths, dune coasts and the far
south-west = sand; everywhere, check the tide state before judging.**

## 2. Material taxonomy (the only beach surfaces graphics may use)

Every coastal district declares exactly one primary + one low-tide
material from this list. No free-text "beachy".

| ID | Surface | Dry colour (sRGB guide) | Wet colour | Relief / normal | Roughness dry→wet | Profile |
|---|---|---|---|---|---|---|
| `SHINGLE_FLINT` | SE flint shingle (Sussex, Dungeness, Dover, Deal) | warm grey-brown `#8a7f72`, flecks cream/rust/charcoal | dark umber-grey `#4c443c`, specular sparkle | Strong: 2–6 cm stones, normal map essential | 0.95 → 0.45 | Steep berm, ~1:5 face, groynes |
| `PEBBLE_COBBLE` | Large pebbles (Chesil east, Budleigh-type) | blue-grey/brown `#7d7a74` | near-black sheen `#3a3835` | Very strong, 5–10 cm | 0.9 → 0.4 | Steep bank, crest ridge |
| `MIXED_TIDAL` | Shingle high / sand low (St Leonards, Worthing, Walmer) | shingle as above over pale sand `#c9b48f` | wet sand `#8a7355` mirror-flat | Shingle strong, sand flat | mixed | Berm + flat foreshore |
| `SAND_FINE` | Pure sand (Camber, Thanet, Whitby, Swansea) | pale gold `#d9c08f` (Thanet/Camber), cooler `#cfc0a0` (Yorkshire) | amber-brown `#9a7d55` | Low: ripples, footprints | 0.9 → 0.35 (wet mirror) | Gentle 1:20+, wide at low tide |
| `SAND_DUNE` | Sand + dune system (Camber, Holkham, Formby, Greatstone) | as `SAND_FINE` + marram green-grey | as above | Dune mounds, blowouts | 0.95 | Dune ridge behind beach |
| `SAND_ROCK` | Sand with rock platforms/pools (Whitby edges, Robin Hood's Bay, Gower) | sand + dark rock `#4a4642` | rock near-black, pools reflective | Rock strong, sand flat | rock 0.6→0.3 | Flat scars at low tide |
| `MUD_SALT` | Mudflat/saltmarsh (Pegwell, estuaries) | grey-brown `#6f6257`, algae green tint | glossy brown-grey | Very low, channels | 0.7 → 0.25 | Flat, channel-cut |
| `ROCK_PLATFORM` | Bare rock shore (Hastings ledges Goat/Lee Ness, cliff foot) | sandstone buff-grey `#9a8d7a` | dark wet buff `#5d5347` | Layered ledges | 0.8 → 0.35 | Stepped ledges, pools |

Colours are starting points for the ACES teal/amber grade, not
finals — screenshot-gate against reference mood, never against a
holiday brochure. Grey (unliberated) state desaturates all of the
above ×0.45 per Graphics Bible; freed state restores wet-specular
colour first — wet shingle catching amber light is our liberation
money shot on this coast.

## 3. Act I — East Sussex (build this first, get it right)

| Place | True material | Graphics notes |
|---|---|---|
| **St Leonards-on-Sea** (Zone 1) | `MIXED_TIDAL`: predominantly **shingle**, shallow sand flats + rocky ledge only at low water (Environment Agency bathing-water profile) | Flint shingle berm below prom, timber groynes, steps/slipways; sand band appears only in low-tide state; **never** sand at high tide. Stones grey/brown/rust/cream |
| **Hastings / Stade** | `SHINGLE_FLINT` storm-beach gravel; Stade is a working shingle landing, boats hauled on stones | Coarser, working surface: boat props, winches, net shops behind; no sunbathing dressing |
| **Bulverhythe / Glyne Gap** | Shingle/pebble, vegetated shingle where undisturbed; sandstone/clay cliffs, fossil foreshore | Sea-kale clumps on stable shingle = identity detail; rock ledges low tide |
| **Bexhill / Cooden** | Long **shingle** beach, wide prom | Shingle + groynes; De La Warr modernism behind, not sand |
| **Pevensey Bay** | Shingle/pebble, flat marsh behind | Low shingle bank, big sky; 1066 landing reads through shingle + flatness, not sand |
| **Eastbourne** | Shingle, groynes, rock pooling at low tide | Classic resort shingle; chalk cliffs west |
| **Seaford / Brighton / Hove** | Shingle (Brighton central shingle by the pier) | Urban shingle, arches; sand only as low-tide patches |
| **Winchelsea Beach** | Shingle; mud/sand only at low tide | Quiet shingle, Rye Bay view |
| **Camber Sands / Rye** | **`SAND_DUNE` — the famous exception**: fine golden sand, only dune system in East Sussex | Pure sand + dunes; this contrast is a quest/teaching beat ("sand! actual sand!") — do not waste it by sanding everywhere else |
| **Worthing** | `MIXED_TIDAL` sand-and-shingle, sand covered as tide rises | Two-band tide switch |
| **Littlehampton** | Sand-and-pebble; soft golden sand areas | Mixed, family-resort dressing |
| **West Wittering** | **`SAND_DUNE`** white sand, dunes, lagoon | West Sussex's sand exception, mirror of Camber |

Why Sussex is shingle: flints eroded from chalk cliffs (Beachy
Head westward source) moved east by longshore drift, plus local
sandstone/clay coast at Hastings. Graphics: flint palette above,
not generic grey gravel and not beach-hut-postcard sand.

## 4. Kent (Claude's county pack — graphics must match)

Kent has **two coasts** and they must not look alike:

**Channel / south coast — shingle:**
| Place | Material |
|---|---|
| **Dungeness** | Vast `SHINGLE_FLINT` headland — one of England's three great shingle structures (with Chesil + Orford Ness); vegetated shingle, tarred huts, lighthouses. Flat, bleak, huge sky |
| **Dover / Shakespeare Beach** | Pebble/shingle, white chalk cliffs; harbour beach shingle |
| **Deal / Walmer / Kingsdown / St Margaret's Bay** | Pebble/shingle; Walmer `MIXED_TIDAL` (pebble → sand as tide recedes) |
| **Sandgate / Seabrook / Hythe** | Shingle (despite the name Sandgate) |
| **Folkestone** | `MIXED_TIDAL`: Sunny Sands is a real sandy pocket by the harbour; Warren/cliff foot shingle-rock. Sand here is localised, not the whole front |
| **Whitstable / Tankerton / Herne Bay** | Pebbly/shingle north coast; Tankerton "The Street" is a natural **shingle** strip exposed at low tide — a ready-made quest causeway |
| **Pegwell Bay** | `MUD_SALT` mudflats/saltmarsh — not a beach |

**Thanet + Romney Marsh edge — sand:**
| Place | Material |
|---|---|
| **Margate Main Sands / Westbrook / Palm Bay** | `SAND_FINE` golden sand (Palm Bay sand-and-shingle patches) |
| **Broadstairs: Viking Bay, Joss Bay, Botany Bay, Kingsgate** | `SAND_FINE`/`SAND_ROCK` sandy bays, chalk cliffs/stacks — Botany stacks are the silhouette |
| **Ramsgate Main Sands** | `SAND_FINE` by the harbour; Western Undercliff mixed sand/shingle |
| **Minnis Bay / Birchington** | Wide flat `SAND_FINE` |
| **Greatstone / Dymchurch / Romney coast** | `SAND_DUNE`/`SAND_FINE` vast fine sand, dunes — the sand counterpoint to Dungeness shingle a few miles away; use that contrast in-county |

## 5. Later route (so county packs don't clone Sussex)

| Place | Material | Note |
|---|---|---|
| **Whitby** (Sal's home) | `SAND_FINE` West Cliff (2+ miles), Tate Hill small sand; rock scars/pools at edges | Sand + rainbow huts + abbey above; **not** shingle |
| **Scarborough / Filey / Bridlington** | Sand (Filey soft golden, 5-mile bay); Bridlington North sand-and-shingle, South sand | Yorkshire = sand coast with fossil rock edges |
| **Robin Hood's Bay / Saltburn** | Sandy/rocky; Saltburn sand-and-shingle | `SAND_ROCK` / mixed |
| **Swansea / Gower** (Tomos) | `SAND_FINE` Swansea Bay vast flat sand, huge tidal range; Rhossili 3-mile Atlantic sand; Three Cliffs sand+limestone | Low tide = sand plain hundreds of metres; tide state changes the map more here than anywhere |
| **Tenby / St Davids** | Golden `SAND_FINE`, Whitesands dune-backed | Welsh sand, walled town above |
| **Oban** (Finn) | Harbour town; Ganavan Sands sheltered sand crescent nearby; much shore is rock/shingle | Don't give Oban a resort sand front — harbour + small sand bay |
| **Edinburgh / Portobello** | Sand (Portobello), Forth shore mixed | City sand, not shingle |
| **Norfolk (Holkham/Cromer)** | Holkham vast dune sand; Cromer sand-and-shingle | Big-sky sand |
| **Cornwall/Devon (if routed)** | Golden/white `SAND_FINE`, surf (Fistral, Woolacombe, Porthcurno white sand) | The sand standard — only here does "golden" go full brochure, and even then our grade keeps it gritty |
| **Blackpool / Formby / Bamburgh** | Long sand, dunes (Formby), castle sand (Bamburgh) | North-west/north-east sand |
| **Chesil / Dorset (if routed)** | `PEBBLE_COBBLE` graded fist→pea along 28 km, flint+chert | Pebble size = location; a puzzle waiting to happen |
| **Orford Ness / Suffolk** | Shingle spit | Third great shingle structure; military-test eeriness |

## 6. Graphics spec (binding for beach work)

1. **Declare material in data, never in code branches per town:**
   ```json
   "beach": { "primary": "MIXED_TIDAL", "highTide": "SHINGLE_FLINT",
              "lowTide": "SAND_FINE", "pebbleMm": [20, 60],
              "groynes": "timber", "dunes": false,
              "source": "EA bathing water profile, checked 2026-12-30" }
   ```
   Validator fails a coastal district with no `beach` block or a
   material contradicting this doc's table without a cited source.
2. **Texture scale true-metre:** shingle normal/albedo tile = 1 m,
   stones 2–6 cm read at 3 m camera distance; sand tile = 2 m with
   ripple wavelength ~10 cm. No stretched "pebble wallpaper" —
   anti-tiling noise/grime pass as in v29 CC0 work. CC0 sources
   only (Poly Haven/ambientCG), provenance logged; procedural
   fallback stays.
3. **Profile before texture:** shingle = steep berm + groyne rhythm
   (~12 m spacing, 0.8–1.2 m proud); sand = gentle wide flat +
   dune ridge where declared. Silhouette sells material before
   colour does.
4. **Wet band is a system:** waterline + wet/dry boundary moves
   with tide state (`BEACH_ACCESS_QUESTS.md` §3); wet = darker +
   roughness drop + specular. Silence telegraph ring must stay
   readable on pale dry shingle AND wet dark shingle AND sand —
   outline + icon + caption, tested on all three.
5. **Movement/audio match material** (`HUMAN_PHYSICS.md`): dry
   shingle slow + crunch, wet shingle grips, firm wet sand fast,
   dry dune sand slow + soft steps. Traction floor: no material
   may make the 0.9 s silence ring unfair.
6. **Liberation dressing per material:** shingle towns — huts
   repainted, boats launched, vegetated-shingle colour; sand
   towns — deckchairs/windbreaks return, dune grass colour,
   lifeguard hut open. Grey state identical rules, local props.
7. **Budgets unchanged:** beach +≤3 draw calls merged/instanced,
   ≤60 calls / ≤150k tris frame, Potato keeps same material ID,
   walkable band and quests — only texture resolution/relief drops.
8. **Screenshot gate:** HUD hidden, prom looking seaward — a local
   names the town **and** the material. If they say "nice sand"
   about St Leonards, it fails.

## 7. Common errors this doc exists to prevent

- Golden sand at St Leonards/Hastings/Bexhill/Dover/Dungeness. ✗
- Shingle at Camber, Margate, Broadstairs, Whitby, Swansea. ✗
- One material at all tides where the real beach is mixed. ✗
- Dunes anywhere except declared dune systems. ✗
- Mudflat dressed as beach (Pegwell, estuaries). ✗
- Generic grey gravel instead of brown flint in the SE. ✗
- Copying a Kent Thanet sand bay into Sussex or vice versa. ✗

## 8. Sources (checked 2026-12-30, facts only — no imagery copied)

- Hastings Council, coastal habitats (flint shingle origin):
  https://www.hastings.gov.uk/countryside-nature/biodiversity/habitats/coastal/
- Environment Agency bathing-water profile, St Leonards
  (predominantly shingle, sand flats at low water) — via
  environment.data.gov.uk.
- Sussex beach comparisons (Brighton/Hove/Eastbourne/Worthing/
  Hastings shingle; Camber + West Wittering sand):
  https://www.sussextaxis.co.uk/blog/best-beaches-in-sussex-2026-ultimate-coastal-guide/
  https://beachstays.co.uk/best-beach-towns-in-sussex-for-a-coastal-break/
- Kent sandy vs pebble breakdown (Thanet sand; Dover/Deal/
  Dungeness pebble; Folkestone/Whitstable mixed):
  https://sandgeek.co.uk/2026/04/10/sandy-vs-pebble-beaches-in-kent/
  https://www.goingoninkent.co.uk/beaches-kent/
- Shingle definition/grading, Dungeness/Chesil/Orford:
  https://geoguide.scottishgeologytrust.org/page/2350
  https://www.wessexcoastgeology.soton.ac.uk/chespeb.htm?utm_source=chatgpt.com
- Yorkshire sand (Whitby/Scarborough/Filey):
  https://www.yorkshire.com/inspiration/features/best-yorkshire-beaches-2023
- Swansea Bay sand / Tenby golden sand:
  https://www.visitwales.com/attraction/beach/tenby-castle-beach-562641
- Pure-sand exemplars (Holkham, Woolacombe, Blackpool, Bamburgh):
  https://www.lonelyplanet.com/articles/best-beaches-in-england

Re-verify per town at district build time (beach nourishment
schemes change surfaces — e.g. imported sand/shingle recharge);
log the check in the district's identity brief.

## 9. Send-note for the v30 lead (parent to forward)

> Beach materials research done: `BEACH_MATERIALS.md`. For v30:
> Zone 1 beach must be `MIXED_TIDAL` — flint shingle berm +
> groynes at high tide, sand flats only in low-tide state; fix
> any generic sand texture on the St Leonards/Hastings front if
> present. Hastings Stade = coarse working shingle. Declare
> `beach` material block in district data per §6.1 + validator
> check. Do not delay seamless doors for this; texture/profile
> swap only, +0 draw calls target. Kent pack note: Dungeness/
> Dover shingle, Thanet/Greatstone sand — flag if Claude's pack
> data says otherwise.

## 10. Decisions for Neil (defaults if silent)

1. Camber Sands as an Act I sand-contrast set-piece? (Default: yes,
   optional Rye-side trip.)
2. Chesil-style pebble-grading puzzle if Dorset ever routes?
   (Default: park it.)
3. Beach nourishment realism (recharge pipes/mounds as props in
   grey state)? (Default: dressing only, no mechanics.)
