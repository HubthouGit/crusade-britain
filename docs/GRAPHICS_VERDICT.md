# Crusade Britain — Graphics Verdict: Character Style + Real Streets, High-End

For Neil (boss, final word). £0, phone browser, Three.js, low-end phone-class
(Helio G99 / Mali-G57 MC2). Style references only — original character, no
likeness/IP copying. Nothing published; no game files edited by this verdict.

## The verdict in one breath

**Style 1 wins for the world and mood; Style 2 wins for character construction.**
Build the game as Style 1's gritty, rain-soaked, cinematic Britain, populated
by characters modelled with Style 2's clean, readable, slightly exaggerated
3D proportions. Yes, real St Leonards streets can be built in that tone at
high-end *mobile* quality for £0. No, it cannot be photoreal AAA close-up —
anyone promising that on this phone, in a browser, for free, is lying to you.

## The two styles, judged

### Style 1 — painted gritty cinematic (flat cap, long coat, rain, amber sky)
- This is the game's locked tone in one image: "Gritty Dark, satirical teeth,
  cinematic, sharp jokes, some seriousness." Blue-hour storm light, warm amber
  break in the sky, wet reflective ground, silhouette-first figure, coat as a
  shape that moves.
- Strengths: mood, place, weather, colour script (teal/charcoal vs amber),
  heroic ordinary-man silhouette. Perfect for St Leonards seafront in rain.
- Weakness as a build target: it's a painting. Brushwork, lost edges, and
  photographic depth of field don't exist in real-time 3D; chasing the
  *surface* of it wastes the budget. Chase its light, palette and silhouette
  instead — those transfer perfectly.

### Style 2 — stylised 3D character render (sharp suit, exaggerated features)
- Strengths: this is actually buildable. Clean forms, strong proportions,
  readable face/hands at small size, tailored layers (coat/waistcoat/shirt)
  that read as separate shapes, studio lighting that shows form.
- Weakness: clean studio look is wrong for the world — too tidy, too
  "character-select screen", no weather, no place, no grit. As a world style
  it would make Crusade Britain look like a mobile ad.
- Take from it: proportion language (slightly large head/hands, sharp jaw,
  layered tailoring), material separation, and the discipline of a character
  that reads at 2cm tall on a phone.

**Combined direction (the push):** Style 1's world, light and weather;
Style 2's character proportions and readability; original hero (ordinary St
Leonards local, Beacon Flame — not a borrowed gangster). Flat cap + long coat
is a silhouette, not an identity: keep the silhouette, change the man.

## Translating painted grit into real-time Three.js

The painting's power is 80% lighting and grade, 20% detail. That's good news:
lighting and grade are cheap; detail is expensive.

1. **Colour script / grade (cheapest, biggest win):** blue-hour base —
   desaturated teal-charcoal shadows, warm amber practicals (lamps, windows,
   Beacon flame). One combined post pass: ACES tone mapping, split-tone
   (teal shadows / warm highlights), vignette, fine grain. This single pass
   does more for "that look" than any texture.
2. **Lighting:** one low directional "storm-break" light (warm, from the sea/
   south-west) + hemisphere sky bounce (cold). Lamp/window glow faked:
   emissive + additive sprite + ground light-pool decal. Max 2 real point
   lights (Beacon + nearest lamp) per perf checklist. Baked AO in vertex
   colours/textures; blob shadows under characters; one 512/1024 shadow map
   max, or baked building shadows.
3. **Materials:** CC0 photoscanned PBR (Poly Haven/ambientCG) for brick,
   render, roof tile, wet asphalt, paving — normal maps where they read,
   roughness variation for wet sheen. One shared atlas, per-house tint/
   roughness variation so terraces are sporadic, not cloned. Wet ground =
   low roughness + env reflection + specular streak decals under lamps,
   never planar reflections.
4. **Silhouettes first:** chimneys, pitched roofs, bay windows, gabled
   porches, Warrior Square bandstand, Bottle Alley arches, Pier silhouette
   east. If the black-shape read is St Leonards, detail only has to not ruin
   it. LOD: far = box + roof prism + chimney; fog does the rest.
5. **Rain/fog:** exp² fog (also the cull distance), rain as instanced
   streaks in a cylinder around camera, splash sprites on High only.
   Transparency budget <30% screen — Mali fill-rate is the ceiling.
6. **Characters:** Mixamo mocap (walk/shamble/lunge/attack) on one hero body
   + class overlays (coat/cap/boffin kit/medic kit), 8–12k tris hero, 4–6k
   shambler. Coat sway via bone/cloth-cheat vertex shader. Face detail is
   wasted at iso distance — spend on coat, cap, hands, weapon read.
7. **Camera:** fixed diagonal iso follow (Diablo framing) is what makes this
   affordable: one viewing angle, baked lighting valid, characters large
   enough to read, streets composed like the painting. Free rotating camera
   halves achievable realism on this GPU.

## What "high-end" honestly means on an reference phone

Achievable, and it will look genuinely high-end *for a phone browser game*:
- Stable 30fps (60 stretch) at dynamic resolution 0.7–1.25×, ≤60 draw calls,
  ≤150k visible tris, ≤8 bound textures ≤1024² (perf checklist budgets).
- Near-photographic architecture in stills at iso distance: CC0 PBR brick/
  stucco terraces, lit windows, wet street reflections, fog, rain, grade.
- Cinematic mood matching Style 1's palette; real St Leonards layout
  (Grand Parade, Warrior Square, Norman/London/Kings Road, Bottle Alley)
  recognisable to anyone who's walked it.
- Mocap human movement; readable, characterful hero/enemies.

Not achievable, and why:
- **Photoreal faces/close-ups:** no free CC0 photoreal rigged humans exist;
  phone GPU + browser can't shade them anyway. Characters are the ceiling.
- **Diablo Immortal / AAA:** hundreds of artists, gigabytes of assets,
  native engine. We're £0, single-file-ish, Mali-G57. Different sport.
- **Volumetric fog, ray-traced reflections, dynamic GI, many shadow-casting
  lights:** fill-rate and bandwidth say no. Faked versions (decals, sprites,
  baked AO) get 80% of the look for 5% of the cost.
- **Whole real town at full detail:** compressed loop (~240×160m, junction
  order true) yes; literal 1:1 St Leonards no — memory, draw calls, and
  nobody needs to walk 25 real minutes to the Pier.

## Prioritised push list for v18 team

1. **Grade + colour script first** — ACES split-tone teal/amber, vignette,
   grain, blue-hour sky/fog. Judge every screenshot against Style 1's palette.
2. **Hero silhouette** — flat cap, long coat with sway, layered tailoring,
   Style 2 proportions; readable at phone size before any face work.
3. **CC0 PBR street kit** — brick/stucco/roof/wet asphalt atlas, per-house
   tint variation, lit/boarded/broken window variants, baked AO.
4. **Wet street** — roughness + lamp streak decals + puddle specular; the
   painting's reflective ground is half its mood.
5. **Real layout, composed views** — STREET_LAYOUT loop, street signs,
   Warrior Square arena, Bottle Alley arches, Pier silhouette goal marker;
   OSM attribution in credits, no Google imagery.
6. **Mixamo mocap** — hero walk/attack, shambler shamble/lunge; one body +
   class overlays (Breakwater/Boffin/Scrapper/Street Medic).
7. **Perf discipline** — instancing, merged chunks, dynamic resolution,
   auto quality tiers, FPS/frame-time counter; cut in checklist order,
   never cut input/HUD.
8. **Rain/fog within budget** — instanced rain, exp² fog as cull; High-only
   splashes/bloom, first cuts if fps drops.
9. **Asset log + licences** — CC0 default, Mixamo terms copy, OSM credit;
   generated art prototype-only until verified.
10. **Honest A/B** — same spot vs v16 painted and engine proof; no "AAA"
    label unless Neil's phone screenshots earn it.

## Bottom line for Neil

Yes — real streets, that tone, high-end mobile, £0, Three.js: buildable.
The painting is the mood board, the stylised render is the character
blueprint, and the phone is the budget. Push on light, grade, silhouette
and wet streets; don't push on faces and photorealism, where free tools
and a Mali GPU will only embarrass us.
