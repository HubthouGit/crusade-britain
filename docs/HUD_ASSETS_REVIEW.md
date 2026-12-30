# Crusade Britain — Free HUD Packs & Assets Review

For Neil (boss, final word). £0 rule, canon locked. No downloads made, no
game files edited. Reviewed 2026-12-30 against GRAPHICS_SWARM_UI.md
(rain-soaked British street-sign UI, interface liberates), CAMERA_HUD_PHONE.md
(decluttered HUD ≤15%, bottom-centre dock, Beacon phone), GRAPHICS_BIBLE.md
(amber sacred, red = danger/stamp only).

Sources Neil supplied:
1. itch.io free RPG HUD assets (PNG, SVG, 9-slice, Unity/Godot kits)
2. KodiakGraphics "Free MMORPG Gaming HUD" (DeviantArt)
3. Cinevva free game UI kits & fonts guide (controller/key glyphs, open icons)

## Plain verdict

**Adopt the techniques and two CC0/CC-BY icon sources. Reject the fantasy
artwork.** Almost every free RPG HUD pack is parchment, wood, gold trim,
pixel-art or cozy-fantasy — the exact opposite of Neil's modern British
street-sign + Beacon phone direction. Slicing those panels into the game
would make it look like a generic fantasy RPG and undo the UI identity.
What *is* worth taking: 9-slice panel technique (already achievable in CSS),
proper button/slider/toggle states, controller/keyboard glyphs for the
Help screen, and a small set of single-colour ability/item icons we
recolour to our palette. Best sources for that are Kenney (CC0) and
game-icons.net (CC BY 3.0), both surfaced via the Cinevva guide.

---

## 1. itch.io free RPG HUD assets — SELECTIVE / mostly REJECT art

itch.io has no single licence; every pack sets its own terms. Representative
free packs checked:

| Pack | Licence (page-stated) | Style | Verdict |
|---|---|---|---|
| RPG Fantasy UI Kit (samzerox) — 45 elements, SVG+PNG 1x/2x, 9-slice panels, 16 HUD glyphs | Personal + commercial OK, modify OK, credit appreciated not required, **no resell/redistribute as-is or in another pack** | Flat fantasy: parchment/wood panels | Reject art; glyph *set list* is a useful checklist |
| Dark Gothic Pixel UI & HUD Kit (9spriteStudio) — 9-slice panel, 3-state buttons, bars, 12 icons, .aseprite sources | Commercial OK, modify/recolour OK, no raw redistribution, credit appreciated | Pixel gothic, gold rivets | Reject — pixel + gothic ≠ modern street-sign |
| Cozy Fantasy Free Lite (PlayForge) — Godot .tres theme, 35 nine-slice PNGs, 12 SVG icons | **CC BY 4.0** assets (credit + link required), MIT code, OFL fonts | Cozy fantasy | Reject art; licence is clean but attribution + style wrong |
| Pixel UI Starter Kit (TS Pixelworks) — 166 PNGs, 2 palettes | Commercial OK, modify OK, credit appreciated, no redistribute files | Pixel parchment/wood + slate/gold | Reject art |
| FREE Dark Fantasy RPG UI Sample (ZSS) — 11 PNGs, AI-assisted art | Royalty-free commercial in finished projects, no standalone resale/redistribution | Dark fantasy globes/frames | Reject — AI-assisted provenance + style |
| Iron & Brass (Wholetone) — paid kit, free sampler; 153 images, slices.json | Commercial OK, edit OK, no credit, **"Keep the files out of public repositories (a built game is fine)"**, no resell/share/re-upload | Dark iron/brass RPG | Reject — paid full kit breaks £0; public-repo clause is a red flag for us (see Risks) |

**Adopt from itch.io (technique, not art):**
- **9-slice margins as data** (JSON/CSV per panel) — our CSS equivalent is
  `border-image` with slice values, or layered gradients. We already get
  enamel-sign panels from CSS at zero file size; 9-slice only earns its
  place if a panel needs corner rivets/screws that CSS can't draw. A single
  original 48×48 9-slice "enamel sign" PNG (drawn by us, ≤4KB) would cover
  phone app cards and dialogue boxes.
- **3-state buttons** (normal / hover-focus / pressed) + disabled + locked —
  audit our dock, skill buttons and phone apps against this state list.
  Pressed must read within one frame (already in GRAPHICS_SWARM_UI).
- **Bar kit structure** — frame, fill, ghost/delayed-damage fill, end caps,
  segmented pips. Ghost HP bar (white chip showing recent damage) is the
  one genuinely good HUD idea in these packs; cheap in CSS, helps combat
  readability, silence fairness unaffected.
- **Cooldown sweep / radial mask** on skill buttons (Iron & Brass shows the
  pattern) — conic-gradient in CSS, no assets needed. Silence lock state
  already greys sk2/sk3; add the sweep for cooldowns.
- **Inventory slot states** — empty / occupied / selected / unavailable,
  rarity borders. For Bag app: selected + unavailable states; rarity colour
  must not fight amber=Beacon rule — use paper/teal/grey tiers, amber only
  for Beacon artefacts.

**Reject:** parchment, wood, carved stone, gold trim, pixel fonts/panels,
health globes, ornate portrait frames, fantasy ribbons/banners. All clash
with street-sign/phone identity and Neil's modern-world rule.

## 2. KodiakGraphics Free MMORPG Gaming HUD — REJECT (reference only)

- **Licence conflict — do not ship.** The same HUD
  (`free_mmorpg_gaming_hud_by_kodiakgraphics_dc4jfqk.zip`) is listed on
  OpenGameArt as **CC0**, while KodiakGraphics' DeviantArt pages carry
  **Creative Commons Attribution 3.0** notices, and their other UI work is
  sold under Envato/Creative Market licences. When sources disagree, the
  safe reading is the stricter one; CC BY 3.0 would need attribution and
  the provenance chain (who uploaded to OGA, with what authority) is not
  verified. That fails our "licence clarity before download" bar.
- **Format:** classic MMO HUD as sliced PNG/PSD-era artwork, designed for
  PC screens (their paid kits target 1024×768 minimum, Photoshop to edit).
  Heavy, fixed-size bitmaps — poor fit for a 740×360 phone HUD and a
  single-file HTML build.
- **Style:** medieval/fantasy MMO — unit frames, action bars, ornate
  borders. Directly contradicts declutter (≤15% HUD), street-sign UI and
  the Beacon phone. An action-bar HUD is what Neil asked us to remove.
- **Use as reference only:** layout anatomy (player frame, target frame,
  cast bar, buff row) is a checklist for *what information* an RPG HUD
  can show — we deliberately show less, in the phone. No pixels, no
  tracing, no "inspired-by" copies of distinctive frames.

## 3. Cinevva guide — ADOPT as index, not as asset source

The Cinevva page is a curated guide, not a pack. Its own image generator
is a paid-tier product — **not £0, do not use**. The value is its
licence-checked pointers, of which these fit us:

### 3a. Kenney UI Pack + Input Prompts + Mobile Controls — ADOPT (CC0)
- **Licence:** CC0 public domain — commercial use, modify, redistribute,
  no attribution required. Cleanest possible terms; safe even embedded in
  our public GitHub Pages build. (Still log in asset log + credit in
  phone Settings footer as courtesy, alongside OSM credit.)
- **Input Prompts** (1,500+ glyphs, PNG + SVG, 64×64): keyboard, mouse,
  touch, Xbox/PlayStation/Switch/Steam Deck. **Best single incorporation
  in this whole review** — Help/controls screen inside the Beacon phone,
  plus key hints (E interact, M minimap, Esc/P pause) that currently are
  text-only. Pick ~20 glyphs, inline as SVG paths or one small atlas.
- **Mobile Controls** (CC0, PNG/SVG): touch joystick/button shapes —
  reference for joystick base/thumbstick states; our current joystick
  works, only adopt if a state (pressed/dragging) reads unclear on phone.
- **UI Pack** (430+ buttons/panels/sliders, ~1.17MiB zip): flat clean
  style is closer to modern than fantasy packs, but still generic-mobile.
  Adopt *shapes* for sliders/toggles in phone Settings (recoloured to
  ink/paper/amber via CSS/SVG), not whole panels.
- **Kenney Fonts** (CC0): blocky/rounded display — wrong tone; skip.
  Keep Georgia/system-sans stack (zero download, British signage feel).

### 3b. game-icons.net — ADOPT SELECTIVELY (CC BY 3.0)
- **Licence:** mostly CC BY 3.0 (some CC0 per-icon — check each icon page).
  Commercial use and modification allowed; **attribution required**:
  "Icons made by Lorc, Delapouite and contributors. Available on
  game-icons.net" — put in phone Settings/credits + asset log, name
  individual authors where the icon page gives them.
- **Fit:** 4,000+ single-colour SVG icons — exactly our inline-SVG,
  single-colour icon rule. Recolour to paper/amber/teal; silhouette-first
  reads at 24–32px on phone.
- **Best picks for us:** class/skill icons (shield, baton, kettle/gadget,
  defib/heart, cricket bat), bag/quest/map/build dock icons to replace
  emoji (consistent across phones — GRAPHICS_SWARM_UI already wants drawn
  icons over emoji), status icons (silence, poison, buff), artefact icons
  (bell, stamped form, lantern), helper/contact icons.
- **Size:** each SVG path typically 0.5–3KB inline; a curated set of
  24–36 icons ≈ 25–60KB in the single HTML file. Acceptable; do not
  embed the full 4,000-icon collection.

### 3c. Other Cinevva pointers — mostly REJECT
- **Crusenho Complete UI Essential Pack** (CC BY 4.0, flat theme free,
  rest paid): RPG frames/banners — style wrong, upsell structure.
- **Craftpix free section** (custom licence, commercial OK, no resale):
  themed fantasy/casual kits — style wrong, custom licence needs per-pack
  reading; only revisit if a modern/urban set appears.
- **Pixel fonts monogram / m5x7 (CC0), Press Start 2P / VT323 /
  Silkscreen / Pixelify Sans (OFL):** pixel/retro — wrong for modern
  British signage. **Orbitron / Bangers / Russo One (OFL):** sci-fi/comic
  — wrong tone. OFL itself is fine for embedding (keep licence text,
  don't sell font alone), but no font here beats the system stack at £0
  and zero bytes. Revisit only for a title-screen display face, subsetted.

---

## Best incorporations (ranked, for Neil's approval)

1. **Kenney Input Prompts glyphs (CC0)** — Help screen + key hints in
   Beacon phone. ~20 SVG glyphs, ~10–30KB. Zero licence risk.
2. **game-icons.net curated set (CC BY 3.0)** — replace emoji dock/skill/
   status icons with drawn single-colour SVGs in our palette; credit in
   Settings. 24–36 icons, ~25–60KB.
3. **Ghost HP bar + cooldown sweep + full button/slot state audit**
   (techniques from itch.io kits, implemented in CSS, 0KB assets).
4. **One original 9-slice enamel-sign panel** (drawn by us) via CSS
   `border-image` for phone cards/dialogue — only if CSS gradients prove
   too flat in screenshots.
5. **Kenney slider/toggle shapes** recoloured for phone Settings.

Explicitly not incorporating: any parchment/wood/gold/pixel panel art,
KodiakGraphics HUD artwork, health globes, action bars, pixel/display
webfonts, Cinevva generator output.

## Risks & rules

- **Public repo trap:** our game ships as a single HTML file on public
  GitHub Pages (HubthouGit/crusade-britain). Embedded base64 PNG/SVG is
  extractable by anyone. Licences saying "no redistribution of files" or
  "keep files out of public repositories" (e.g. Iron & Brass) are
  therefore risky even when "use in a built game" is allowed — a court/
  author could read a public repo as redistribution. **Rule: only CC0,
  CC BY, OFL or equivalently redistribution-safe assets go in the build.**
  That alone disqualifies most itch.io custom-licence packs.
- **Licence conflict = reject** (KodiakGraphics CC0-vs-CC-BY). Never ship
  on the friendlier reading.
- **Attribution discipline:** CC BY assets (game-icons, any CC BY pack)
  get author + source + licence in the asset log at download time and a
  credits line in phone Settings before the build that uses them ships.
- **AI-assisted packs:** several free itch.io kits disclose AI-generated
  art. Provenance/ownership of AI output is murkier than CC0; avoid for
  anything load-bearing, especially with a possible paid release later.
- **File size:** base64 inflates binaries ~33%. Prefer inline SVG paths
  (text, gzip-friendly, recolourable) over PNG. Budget: HUD asset
  additions ≤75KB total in the single file; current build ~759KB.
- **Style drift:** every imported icon gets recoloured to the Bible
  palette and checked at 740×360 — amber only for Beacon/quest, red only
  danger/stamp. If it still looks like another game, redraw or drop it.
- **Re-check at download:** licences change; screenshot/save the licence
  text with date in the asset log when (and if) Neil approves adoption.

## Recommendation

Approve items 1–3 above as a small "HUD icons & states" pass after the
current v23 verification: Kenney glyphs for Help, game-icons set for
dock/skills/status, CSS ghost-bar/cooldown/state audit. Everything else
in these packs stays on the shelf — our street-sign + Beacon phone UI is
more original, more British, and already built.
