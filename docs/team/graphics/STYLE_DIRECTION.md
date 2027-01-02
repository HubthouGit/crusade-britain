# Crusade Britain — Target Graphics Style (Neil-confirmed 2026-12-30; Nox informed)
Owner: CB Graphics (lead). Applies to characters, environments, lighting, mood, props, HUD, icons, VFX, biomes.

## Direction
Atmospheric stylised illustration of an early-20th-century British working-class / street-gang look. Painterly but grounded realism.

- **Wardrobe — REVISED by Neil 2026-12-30, 15:27:** the overall look and mood stay early-20th-century atmospheric and painterly, but the playable characters' **clothing is a modern twist on their class job**, following the Nox team's `docs/CLASS_WEAPONS_ARMOUR.md`. It's modern British work kit that reads the job at a glance, and it applies to both male and female versions (same kit, fitted to each body, same silhouette tell):
  - **Breakwater (tank):** an ex-door supervisor in a suit with a flat cap and long coat, with a stab-resistant vest under the jacket, a bodycam, a radio and cut-resistant gloves. Tell: flat cap, long coat and shield. The flat cap belongs to Breakwater alone.
  - **Boffin (gadget DPS):** workshop PPE: goggles, ear defenders, canvas apron, tool belt and a coil backpack. Tell: goggles pushed up and a sparking coil pack.
  - **Scrapper (melee):** jeans and a t-shirt, hand wraps, trainers and taped joints. Tell: bat held diagonally and taped fists. No cap by default.
  - **Street Medic (healer):** a modern paramedic: hi-vis softshell, cargo trousers, boots, nitrile gloves, medic backpack and head torch. Tell: hi-vis and paddles.
  - There are no brand or authority marks (no NHS, SIA, police or product logos), and no military or sci-fi gear. Keep the bible's Style-2 proportions.
  - The period tailoring (high-collar overcoats, waistcoats with watch chains, striped shirts, ties) is now for **atmosphere and NPC/world flavour** only, and Breakwater's suit and long coat are where it carries into the player classes. Grey to colour applies to kit too: kit is muted in grey areas, and its colour returns with the area.
  - Tier upgrades (Found kit, Rota-issued, County kit and so on) change one readable layer of the silhouette, as set out in CLASS_WEAPONS_ARMOUR.md §7.
- **Lighting and mood (Style-1):** rainy, dramatic, low sun or dusk; wet sheen on cobbles and grass; rim light on collars and caps; fog and drizzle depth.
- **Palette:** muted industrial blues, slates and greys as the base; warm sunset, sky, lamp and amber accents. Amber stays sacred, used for liberation and the beacon.
- **Surfaces:** wet cobbles, soot-stained brick, slate roofs, iron railings, gas-lamp glow, damp grass.
- **Grey to colour:** unliberated areas are cold and desaturated blue-grey. Liberation brings back warmth (sunset, amber, lamp light) and saturation. Brightness and warmth must carry the change, not hue alone.
- **HUD and icons:** keep the British street-sign base, with enamel-plate and printed-ticket texture, muted ink colours, amber for the key action, a minimum of 11px text and 44px touch targets.

## Hard guardrails
- **Original work only.** Use the period look generically. No likeness of any real actor or person, and nothing from any TV show, film or game: no recognisable characters, costumes copied from a production, logos, title treatments, quotes or razor-cap motifs tied to a franchise.
- £0 only: CC0, or CC BY with credit. Licence-check before any download.
- Canon is locked. The silence fairness invariant is untouched. Never overwrite v66. Nox mints versions.
- Phone first (headless QA pass is sufficient). Painterly means shader, grade, texture and palette work, not heavy post-processing. Hold the current ~55 draw calls.

## Per-lane implications
- **World:** retune the PBR atlas and the grade toward slate, soot and wet stone; add a wet-cobble sheen; give the fog a blue cast.
- **VFX:** rain, mist and lamp halos; the liberation wave reads as warm sunset light sweeping cold blue-grey.
- **Characters:** the create-screen and portrait brief follows the class job kit above, for both male and female, as original designs.
- **HUD:** enamel and ticket styling; check the loading-screen concept against this mood.
- **Icons:** muted ink line icons with amber highlights, SVG only.
- **Biomes:** retune the Wave 1 prefab grey and freed palettes to blue-grey base with warm accents (sunset on pier and prom, gas lamps in terraces).

## Neil's reference images (added 2026-12-30 16:07) — MOOD/PALETTE/LIGHTING ONLY
- /workspace/artifacts/style_ref_1.jpg: rain over moorland grass, a stormy blue-black sky with a warm amber break, a wet path, painterly. **Take:** the sky grade, cold-against-warm contrast, rain streaks, wet reflections, wind-moved grass and coat.
- /workspace/artifacts/style_ref_2.jpg: a wet cobbled street with a muted navy and blue-grey palette and soft background blur. **Take:** the cobble sheen, navy and slate tailoring tones, and the general weight of the tailoring.
- **Guardrail (hard):** both images are third-party fan art, watermarked "CODEX_401", that strongly resembles a specific TV character and actor. Do not trace, paint over, crop into or ship them. Do not reproduce the face, the undercut haircut, the pose or the exact outfit combination (dark three-piece, peaked flat cap and long coat as one look), because that would read as that character. Our Breakwater shares the cap-and-coat language, so set him apart: a modern door-supervisor build, a visible stab-vest edge, bodycam and radio, a different cap profile and hair, and a coat colour or cut that isn't black or navy over a matching three-piece. NPC period tailoring follows the same rule: keep it generic and varied, with no single hero lookalike.
- Player clothing stays modern job kit (Neil, 15:27).
