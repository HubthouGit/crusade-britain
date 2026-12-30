# Reference Gap Analysis — v21 vs Neil's Two Pictures

Date: 2026-12-30. £0, no game files edited. Style reference only, original character (no likeness/IP copying).

Refs: (1) painted gritty cinematic — flat cap, long coat, waistcoat/watch chain, rain streaks, amber sky break, teal-charcoal shadows, wet reflective path, tall grass. (2) stylised 3D render — sharp layered tailoring, rounded sculpted forms, expressive face, clean studio light, black background.
Evidence: slice/shot-v21-740-{menu,grey-street,class-breakwater,combat,beach,colour-return,night}.png, shot-v21-915.png (inspected visually).

## Plain verdict
Mood direction is right; visual fidelity is not close yet. Overall closeness: **~35% of the reference look** (mood/palette ~45%, character/material fidelity ~20–25%). Anyone calling v21 "like the pictures" would be overselling. The gap is mostly character scale/detail, darkness, ground/window materials and UI clutter — all fixable in steps, none fixable to literal painting quality on a phone browser.

## Point by point

| Area | Ref | v21 evidence | Closeness |
|---|---|---|---|
| Character detail | Face, hands, tailoring seams, watch chain readable | Hero is a small dark silhouette from high iso camera; face/hands/chain invisible in gameplay shots | 15% |
| Silhouette | Long coat flare, cap profile, confident stance fills frame | Coat/cap shape present in class shot but tiny, mostly black blob; stance stiff | 35% |
| Coat/cap | Layered suit/waistcoat/coat, fabric folds, pinstripe | Flat dark shell, no fold/seam reading at gameplay distance | 25% |
| Lighting/grade | Amber break vs teal shadow, rim light, readable subject | Amber/teal present (windows, pools) but scene too dark/brown, hero unlit, contrast crushed | 45% |
| Rain | Dense diagonal streaks, wet sheen, splashes | Rain barely visible in stills; wet streaks weak; ground reads checkerboard, not wet street | 20% |
| Environment | Painterly grass, path reflections, depth | Terraces/props/beach exist but windows are flat bright rectangles, ground chequer dominates, beach/promenade reads chequered plaza | 35% |
| Camera | Low, close, heroic portrait | High isometric, hero ~5% of frame height; refs are character portraits, game camera cannot match in play | 20% in play; menu/class cards could reach 60% |
| Materials | Wool, leather, wet stone, skin | Procedural PBR atlas present but noisy/pixelated at 740px, windows untextured emissive, no skin/fabric separation | 30% |
| UI | No UI in refs; clean image | HUD covers ~40% of frame, debug FPS text, overlapping banners/buttons; menu is closest (street-sign cards) | 35% gameplay, 55% menu |

## What closes the gap (in order)
1. **Camera/framing (1 session):** lower/closer follow camera option, hero 2x screen height, class-select/menu hero portrait stage. Biggest perceived jump per effort.
2. **Light the hero (1 session):** rim/key light, exposure lift, window texture/curtains instead of flat emissive, ground chequer removal (continuous wet asphalt/paving). Fixes darkness complaint.
3. **MPFB rounded body (1–2 sessions):** CC0 MakeHuman body ~6k tris, smooth anatomy, face/hands; Blender bevelled coat/cap/waistcoat kit with folds baked to normal/AO atlas.
4. **Mixamo mocap (1 session with Neil's free Adobe ID):** walk/coat-sway/idle/combat clips; movement sells rounded realism more than polygons.
5. **CC0 PBR swap (1 session):** Poly Haven/ambientCG brick/stucco/roof/asphalt cells into existing UVs, A/B vs procedural.
6. **Rain/wet pass (1 session):** visible streak density vs sky, splash decals, lamp smears, puddle sky cards.
7. **UI declutter (1 session):** hide debug, collapse banners, thumb-zone contract from Graphics Bible.
Total ~7–9 sessions to realistic ceiling.

## Honest ceiling
With all above: **~65–70% mood closeness, ~50–55% fidelity** at isometric gameplay distance — high-end mobile cinematic stylised-real. Literal ref quality (painted portrait / sculpted studio render) is not achievable in real-time phone browser at £0: no free photoreal rigged humans, GPU/bandwidth limits, hero must stay small for gameplay readability. Menu/portrait moments can get closest (~70%) because camera can be portrait-close there.

## Phone limits
Neil's phone ran v20 at 90–100fps, so headroom exists; budgets still bind: ≤60 draw calls, ≤150k tris, dynamic resolution, transparency <30%. Spend headroom on hero size/light/textures first, not more props.
