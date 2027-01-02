# Crusade Britain — TOOLS RESEARCH (living register)

**Owner:** research team (constant research). **Boss:** Neil, final word.
**Last verified:** 30 December 2026. **Budget:** £0 only. No game files edited by this document.
**Context:** Three.js single-file HTML, reference phone phone, gritty cinematic modern
British style, rounded not blocky, true-metre scale (1 unit = 1m), public GitHub
repo, commercial-safe intent.

## How to use this register

- **Verdict:** ADOPT / TEST / REJECT.
- **Autonomous:** `YES` = team can use on their own now — no Neil account,
  approval, payment, or terms accepted in his name. `NEEDS NEIL` = his account,
  decision, publishing, or terms acceptance required first. `NO` = do not use.
- Autonomous *use* of a tool does not authorise shipping a game change; Neil
  approves game changes, hosting and publishing separately.
- Every asset download: save source URL, author, licence name/version, date and
  licence text beside the asset; add credit to `CREDITS.md` in the same commit.
  No provenance = delete the asset.
- Embedded code/assets in the single HTML/public repo: **CC0 / CC-BY (credited) /
  OFL / MIT / ISC / BSD / Apache-2.0 only**, notices kept. GPL/AGPL tools are
  fine offline; GPL/AGPL code or assets are never embedded.
- "Free" price tag proves nothing. "Free for commercial use" is not enough if
  raw-file redistribution is banned — the public repo *is* redistribution.
- reference phone gate for every adoption: added bytes, decode RAM, frame time. Procedural
  code → inline SVG → subset WOFF2 → tiny JSON → short OGG, in that order.

## Constant-research update protocol

1. Research owner re-checks this register **every build session** for categories
   that session touches, and **in full monthly**: licences, free-tier limits,
   tool maintenance status, new £0 entrants.
2. Any licence/limit change: update the row, add an Update Log entry (date,
   tool, what changed, action taken), and flag Neil if a shipped asset is affected.
3. New tool proposals: add row with licence verified from the vendor/project page
   (not a listicle), verdict, autonomous flag, risks. No row = not approved.
4. Before any paid release/store submission: full re-verification pass of every
   ADOPT row actually used, plus credits/attribution audit.
5. Free tiers are marketing, not contracts — re-verify at ship time.

## Recommended £0 core stack (all autonomous unless noted)

- **Modelling:** Blender + MPFB (core CC0) + Blender Human Base Meshes (CC0) +
  Microsoft Rocketbox (MIT, notice kept)
- **Textures:** Poly Haven + ambientCG + cgbookcase + TextureCan + 3DTextures.me
  (all CC0) → Material Maker (free build) + Ucupaint + Krita/GIMP
- **Animation:** Mesh2Motion (CC0 clips, no account — Adobe skipped) + Rigify +
  ACCAD + 100STYLE (CC-BY, credited); KayKit/Quaternius only if zip licence = CC0
- **glTF pipeline:** glTF-Transform / gltfpack (meshopt) + WebP textures +
  Khronos glTF Validator. KTX2/Draco only if single-file rule is lifted (NEEDS NEIL)
- **Audio:** raw Web Audio + ZzFX + ChipTone (CC0 output) + Kenney CC0 +
  Freesound CC0-only; Audacity/LMMS/Surge XT offline
- **UI/icons/fonts:** Lucide or Tabler (pick one) + game-icons.net (CC-BY credit);
  Barlow Condensed/Oswald headings, Inter/Barlow body, IBM Plex Mono terminal —
  OFL, subset WOFF2, self-hosted
- **Levels/world:** OpenStreetMap data (ODbL, attributed) + QGIS + LDtk/Tiled +
  Blender blockouts; Ink/inkjs or Twine for dialogue prototyping
- **QA/perf:** Playwright + GitHub Actions (free/unlimited public repo) + ESLint +
  linkinator + size-limit + gitleaks; Chrome remote debugging on real reference phone +
  Spector.js + renderer.info; Lighthouse CI load budget
- **Hosting/build:** GitHub Pages (stay) + hand-written PWA manifest/SW;
  Cloudflare Pages = £0 escape hatch (NEEDS NEIL account); itch.io = storefront
  when Neil publishes (NEEDS NEIL); Vite + vite-plugin-singlefile when modularising
- **Accessibility:** axe-core/WAVE/Lighthouse/Accessibility Insights (DOM only),
  contrast checkers, DevTools colour-vision emulation, TalkBack on reference phone,
  Game Accessibility Guidelines as design checklist
- **Localisation:** vanilla JSON strings + Intl + pseudo-localisation now;
  languages/TMS are NEEDS NEIL decisions
- **Docs/analytics/AI:** Markdown-in-repo + GitHub Issues; **no analytics by
  default**; local AI only for shipped-adjacent work (Ollama/Qwen-Coder,
  FLUX schnell/klein-4B concept-only, Whisper)

---

## 1. Modelling

| Tool | Licence | Verdict | Autonomous | Notes/risks |
|---|---|---|---|---|
| Blender (sculpt, Rigify, bake, glTF export) | GPL tool, output yours | ADOPT | YES | Core DCC; metres; decimate for reference phone |
| MPFB (MakeHuman plugin) | GPL code, core assets CC0 | ADOPT | YES | Best rounded hero/NPC base; community packs check each |
| MakeHuman standalone | AGPL code, core CC0 | TEST | YES | Redundant vs MPFB, no glTF |
| Blender Human Base Meshes | CC0 | ADOPT | YES | Sculpt base heroes/villains; rig yourself |
| Microsoft Rocketbox | MIT (keep notice) | ADOPT | YES | 115 avatars, LODs, 417 anims; re-dress British |
| Poly Haven models / ambientCG models | CC0 | ADOPT | YES | Decimate scans; logos in scans not cleared |
| KayKit / Kenney | CC0 free tiers | TEST | YES (free tier) | Blockout/background only — too chunky for hero art |
| Quaternius packs | CC0 or QAL (no redistribution) | TEST | YES only if zip licence says CC0; NO for QAL | Licence conflict 2026 — save zip licence file |
| GDQuest Mannequin | CC-BY art | TEST | YES | Placeholder only, credit |
| MeshLab | GPL tool | ADOPT | YES | Mesh repair/decimate |
| Instant Meshes / Dust3D / SculptGL | BSD/MIT/MIT | TEST | YES | Retopo/concepts; unmaintained/limited |
| Wings3D/FreeCAD/OpenSCAD/SolveSpace | Open source | TEST | YES | CAD = blocky; Blender covers it |
| Blockbench / voxel (MagicaVoxel/Goxel/vengi) | Various £0 | REJECT final art | NO | Style opposite of brief |
| MB-Lab / CharMorph mb_* | AGPL generated meshes | REJECT | NO | Licence kills it |
| Sketchfab/OGA/Poly Pizza/itch packs | Per-asset | TEST case-by-case | NEEDS NEIL (account/CC-BY) | CC0/CC-BY only, provenance per asset |
| Blendkit/Fab/Unity Store freebies | Custom royalty-free | REJECT default | NO | Raw redistribution banned |
| Ready Player Me / Meshy / Tripo free | NC-SA / CC-BY / NC | REJECT shipping | NO | Service/terms/provenance risk |

## 2. Textures / materials

| Tool | Licence | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| Poly Haven textures/HDRI | CC0 | ADOPT | YES | Downscale 512–1024, neutral albedo |
| ambientCG / cgbookcase / TextureCan / 3DTextures.me | CC0 | ADOPT | YES | Check normal convention + real scale |
| Texture Ninja | CC0/PD listed | TEST | YES | Verify exact download |
| Material Maker (free itch/GitHub build) | MIT | ADOPT | YES | Procedural PBR factory; Steam build paid — don't buy |
| Ucupaint (Blender) | GPL tool | ADOPT | YES | £0 Substance Painter substitute in-pipeline |
| Blender paint + Cycles bake | GPL tool | ADOPT | YES | OpenGL normals for glTF |
| ArmorPaint | zlib source; binaries ~$19 | TEST compile-only | YES compile / NEEDS NEIL buy | Never buy without approval |
| Krita / GIMP | GPL tools | ADOPT | YES | Decals, signage, ORM packing |
| NormalMap-Online | MIT | ADOPT | YES | Quick normals; verify +Y |
| Materialize / AwesomeBump / TextureLab | GPL tools | TEST | YES | Photo→PBR; ageing/smaller |
| Laigter | GPL source, paid builds | REJECT | NO | Paid build, weak 3D fit |
| InstaMAT Pioneer | Free < $100k + mandatory attribution | TEST | NEEDS NEIL | Attribution/revenue cap/account |
| Substance Painter/Designer | Paid | REJECT | NO | Material Maker+Ucupaint cover |
| ShareTextures/Poliigon/Textures.com/Fab/Quixel | Custom, no redistribution | REJECT repo assets | NO | Public-repo conflict |
| FreePBR | Personal only, commercial paid | REJECT | NO | |

## 3. Animation / mocap / rigging

| Tool | Licence | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| Mesh2Motion | MIT code, CC0 clips, no account | ADOPT | YES | Primary route; Adobe skipped per Neil |
| Blender Rigify/NLA | GPL tool | ADOPT | YES | Bake to deform bones, prune ≤~60 |
| Quaternius UAL | CC0 vs QAL conflict | TEST | YES only if zip = CC0 | Save licence file |
| KayKit/Kenney animations | CC0 free | TEST | YES | Reference/placeholder, retarget |
| Rocketbox animations | MIT | ADOPT | YES | NPC behaviour clips |
| ACCAD Open Motion | CC-BY-3.0 | ADOPT | YES + credit | Real mocap, BVH cleanup |
| 100STYLE | CC-BY-4.0 | ADOPT | YES + credit | Zombie/old/drunk/official gaits — perfect fit |
| CMU Mocap Database | Free incl. commercial, no reselling data | TEST caution | YES baked clips + acknowledgement; NO raw library in repo | Wording inconsistent; prefer ACCAD/100STYLE |
| Adobe Mixamo | Royalty-free, no raw redistribution | REJECT shipped assets | NEEDS NEIL + NO public repo | Neil chose skip Adobe |
| AccuRIG | Free, Windows, account | TEST | NEEDS NEIL | No weight editing free tier |
| Cascadeur Free | Non-commercial, .casc only | REJECT | NO | |
| Rokoko/DeepMotion/Move.ai/Plask free | Account/credits/custom | REJECT default | NEEDS NEIL | Verify output rights in writing first |
| AMASS/LAFAN1/SFU/Bandai datasets | NC research | REJECT | NO | |
| Blender BVH retarget | GPL tool | ADOPT | YES | Lock one skeleton early |

## 4. glTF optimisation pipeline

| Tool | Licence | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| glTF-Transform CLI | MIT | ADOPT | YES | meshopt + WebP for single-file |
| gltfpack/meshoptimizer | MIT | ADOPT | YES | Fast reference phone decode, anim compression |
| MeshoptDecoder (Three.js) | MIT | ADOPT | YES | Inlineable |
| Draco | Apache-2.0 | TEST | YES | WASM/worker fights single-file |
| KTX2/Basis + KTX-Software | Apache-2.0 | TEST | NEEDS NEIL (abandon single-file?) | Best VRAM if multi-file |
| Khronos glTF Validator | Apache-2.0 | ADOPT | YES | Zero errors gate |

---

## 5. Audio / music / SFX

| Tool | Licence | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| Raw Web Audio API | Browser standard | ADOPT | YES | Current; resume on tap, cap voices |
| ZzFX/ZzFXMicro | MIT | ADOPT | YES | <1KB procedural SFX |
| jsfxr / jfxr | Unlicense / BSD-3 | ADOPT/TEST | YES free; NO Pro | UI sounds; 8-bit skew |
| ChipTone | Output CC0 | ADOPT | YES | Cleanest sfxr-family grant |
| Bfxr2 | MIT code, output unstated | TEST | YES design | Prefer ChipTone for shipped |
| Tone.js / Howler.js | MIT | TEST | YES | Only if adaptive/baked audio needs; bundle weight |
| FMOD / Wwise free indie | Registration, ceilings, fees later | REJECT now | NEEDS NEIL | Breaks single-file |
| Audacity / Tenacity | GPL tool, output yours | ADOPT/TEST | YES | Ignore upsells |
| LMMS / Hydrogen / MuseScore | GPL tools | ADOPT/TEST | YES | Check bundled soundfont/sample licences |
| Ardour | GPL source; installers pay-what-you-want | TEST | YES free build only | Don't buy installer |
| Waveform Free | Proprietary free, account | TEST | NEEDS NEIL | Best free DAW, account risk |
| REAPER | 60-day eval then $60/$225 | REJECT | NO | Not free — classic trap |
| Cakewalk/BandLab/FL/Ableton trials | Account/trial | REJECT | NO/NEEDS NEIL | Expiry traps |
| Surge XT | GPL tool | ADOPT/TEST | YES | Best £0 synth; render audio |
| Vital Basic / Helm / Dexed / VCV/Cardinal | Free tiers/GPL | TEST | YES basic/own patches | Preset redistribution bans; check modules |
| OB-Xd free | Personal only | REJECT | NO | |
| Spitfire LABS/BBC Discover | Account EULA | TEST | NEEDS NEIL | Cinematic fit, no autonomy |
| AI music/SFX free tiers (Suno/Udio/ElevenLabs) | NC/watermark/ambiguous | REJECT | NO | |
| Kenney Audio | CC0 | ADOPT | YES | Safe raw in repo; process for grit |
| Freesound | Per-sound CC0/CC-BY/NC | ADOPT CC0, TEST CC-BY, REJECT NC | YES CC0/CC-BY; account NEEDS NEIL | Filter CC0, record provenance |
| Sonniss/Pixabay/Mixkit/Zapsplat | No standalone redistribution | TEST baked-only | NO raw in repo; NEEDS NEIL baked decision | |
| OpenGameArt audio / Incompetech | CC0/CC-BY/BY-SA/GPL | TEST | YES CC0/CC-BY credited | BY-SA/GPL needs Neil |
| BBC Sound Effects | RemArc personal/educational only | REJECT | NO | Most tempting trap — do not ship |
| YouTube Audio Library | YouTube-tied terms | REJECT | NO | |
| FFmpeg/SoX offline | LGPL/GPL tools | ADOPT offline | YES | Don't ship binaries |

Rules: mono positional SFX, stereo ambience/music, OGG loops, test on reference phone speaker.

## 6. UI / UX / icons / fonts

| Tool | Licence | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| Penpot | MPL, free cloud ≤8/10GB or self-host | ADOPT/TEST | YES self-host; NEEDS NEIL cloud account | Export to repo |
| Figma Starter | Free caps | TEST | NEEDS NEIL | Penpot preferred |
| Inkscape / GIMP / Krita | GPL tools | ADOPT | YES | Custom SVG signs/icons |
| Excalidraw / draw.io | MIT/Apache | ADOPT | YES | Wireframes/quest graphs |
| SVGO/SVGOMG | MIT | ADOPT | YES | Test 16–24px |
| Lucide | ISC (+MIT parts) | ADOPT | YES | Pick ONE primary icon set |
| Tabler / Phosphor / Heroicons / Bootstrap / Material Symbols | MIT/Apache | ADOPT/TEST | YES | Alternatives; don't mix sets |
| game-icons.net | Mostly CC-BY-3.0 | ADOPT | YES + credit | RPG/status glyphs, recolour |
| Kenney UI/Input Prompts | CC0 | ADOPT/TEST | YES | Distress to match grit |
| Font Awesome Free | CC-BY icons/OFL fonts/MIT code | TEST | YES + attribution | No brand icons, no Pro |
| Iconify | Framework MIT, sets vary | TEST | YES per-set verified | No runtime API |
| Simple Icons brands | CC0 art, trademarks remain | REJECT mostly | NO | Invent fictional brands |
| Barlow Condensed/Oswald/Anton/Bebas | OFL | ADOPT/TEST | YES | Signage/headings |
| Inter/Barlow/Public Sans/Libre Franklin | OFL | ADOPT one | YES | HUD body |
| IBM Plex Sans/Mono, JetBrains Mono | OFL | ADOPT/TEST | YES | Mandate forms, Beacon Phone |
| Atkinson Hyperlegible | OFL | TEST | YES | Accessibility font option |
| Google Fonts/Fontsource/Bunny | OFL families | ADOPT as source | YES download; NO hotlink | Self-host subset WOFF2 |
| GDS Transport/Transport/Johnston/Rail Alphabet | Proprietary/restricted | REJECT | NO | Evoke with OFL grotesques |
| DaFont free fonts | Often personal-only | REJECT unless OFL | NO default | |
| GOV.UK/NHS Frontend | MIT code, logos restricted | TEST reference | YES patterns; NO logos/Crown | Parody with fictional branding |
| Bootstrap/Tailwind/Radix/Shoelace | MIT/Apache | TEST | YES | Borrow tokens; hand-roll HUD CSS |

Font rule: max 2 families + 1 mono, subset, WOFF2, OFL text in repo/credits.
HUD rule: 44px+ targets, labels with icons, state never colour-only.

## 7. Level design / world building

| Tool | Licence | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| OpenStreetMap data | ODbL, attribution | ADOPT | YES | Recognisable towns; derived-database share-alike care |
| OSM tiles hotlink | Usage policy | REJECT | NO | Render own/fictionalised map |
| iD/JOSM | ISC/GPL tools | TEST inspect | YES inspect; NEEDS NEIL account/edit | Never edit real OSM for game fiction |
| QGIS | GPL tool | ADOPT | YES | Clip/simplify/export GeoJSON |
| Overpass/Geofabrik | ODbL data | ADOPT/TEST | YES light use | Cache extracts, no runtime dependency |
| OS OpenData | OGL v3, attribution | ADOPT/TEST | YES | Only OpenData products; exact attribution |
| Natural Earth | Public domain | ADOPT | YES | Overworld map |
| Copernicus DEM/SRTM | Free + attribution terms | TEST | YES | Downsample hard |
| MapLibre/Leaflet/OpenLayers/Turf/PMTiles | BSD/MIT | TEST | YES | Weight vs single-file; PMTiles NEEDS NEIL size call |
| Google Maps/Mapbox/OS premium | Paid/keys/terms | REJECT | NO | |
| LDtk | MIT | ADOPT/TEST | YES | Zones/encounters JSON |
| Tiled | GPL editor, maps yours | ADOPT/TEST | YES | Pick LDtk OR Tiled primary |
| Ogmo/TrenchBroom | MIT/GPL editor | TEST | YES | Interiors blockout; custom converter |
| Blender + Geometry Nodes/Archimesh/BlenderGIS | GPL | ADOPT/TEST | YES | Landmarks, procedural terraces/scatter |
| Blockbench/MagicaVoxel/Goxel | £0 | TEST props only | YES | Style caveat |
| Dungeondraft/Wonderdraft/Inkarnate | Paid/NC free | REJECT | NO | Fantasy + licence wrong |
| three-mesh-bvh / EasyStar / simplex-noise / seedrandom | MIT | ADOPT/TEST | YES | Collision/A*/procedural, seed everything |
| three-pathfinding/Recast/Yuka | MIT/zlib ports | TEST | YES | Navmesh pipeline is the work |
| cannon-es/Rapier | MIT/Apache | TEST | YES | Physics CPU precious on reference phone; fake destruction |
| Ink + inkjs | MIT | ADOPT/TEST | YES | Branching dialogue if depth grows |
| Yarn Spinner core | MIT | TEST | YES core; NO paid add-ons | Browser runtime less direct |
| Twine | GPL app, stories commercial OK | ADOPT prototyping | YES | Port data to game format |
| articy/Arcweave/ChatMapper | Capped free, paid | REJECT | NO | |
| Kenney/Quaternius/KayKit/Poly Haven/ambientCG kits | CC0 per pack | ADOPT/TEST | YES verified CC0 | Blockout/understructure, retexture |
| Sketchfab/Fab/Unity Store | Per-asset/store EULA | TEST/REJECT | NEEDS NEIL/NO | CC0/CC-BY only, provenance |

---

## 8. QA / testing

| Tool | Licence | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| Playwright | Apache-2.0 | ADOPT | YES | Boot/menus/canvas/screenshots reference phone viewport; headless ≠ GPU proof |
| Puppeteer | Apache-2.0 | TEST | YES | Only if Playwright gaps; don't run both |
| Vitest / node --test | MIT | ADOPT/TEST | YES | Logic modules as extracted |
| fast-check / Faker | MIT | TEST | YES | Fuzz saves/quests; dev-only |
| axe-core via Playwright | MPL dev-only | TEST | YES | DOM UI only, canvas invisible |
| ESLint / Biome / Oxlint | MIT/Apache | ADOPT/TEST | YES | Correctness rules first on huge file |
| Prettier | MIT | TEST | YES | New files only; giant reformat = monster diff |
| TypeScript checkJs | Apache-2.0 | TEST | YES | Data definitions first |
| linkinator | MIT | ADOPT | YES | Dead local assets = silent bugs |
| GitHub Actions | Free/unlimited standard runners, public repo | ADOPT | YES workflows; NEEDS NEIL branch protection | Public logs, no secrets, read-only tokens |
| Sentry Developer free | 1 user, 5k errors/mo | TEST | NEEDS NEIL | Account/DSN/privacy; quota spam risk |
| PostHog free | MIT core, SaaS free tier | TEST | NEEDS NEIL | Consent/privacy, SDK weight |
| Cypress/Selenium/WebdriverIO/TestCafe/Backstop | MIT/Apache | REJECT | YES local | Playwright covers |
| Appium/Maestro | Apache | TEST later | YES | Only if native wrapper ships |
| k6/autocannon/Locust | AGPL/MIT | REJECT | YES | No server to load-test |
| BrowserStack/Sauce/Percy/Chromatic | Paid | REJECT | NO | reference phone + Playwright is the device lab |
| Codecov/Coveralls | Free public | REJECT | NEEDS NEIL | OAuth for little gain |

## 9. Performance / profiling

| Tool | Licence | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| Chrome DevTools | £0 bundled | ADOPT | YES | Desktop ≠ reference phone |
| Chrome remote debugging (reference phone) | £0 | ADOPT | YES with Neil's phone present | Most valuable perf tool; USB debugging off after |
| Lighthouse + Lighthouse CI | Apache-2.0 | ADOPT load budget | YES | Load, not gameplay FPS |
| PageSpeed Insights / WebPageTest free | £0 tiers | TEST | YES basic | Load-focused; don't build CI on free API |
| sitespeed.io/Browsertime | MIT/Apache | TEST | YES | Heavier, overlaps Lighthouse |
| Spector.js | MIT | ADOPT | YES | WebGL frame capture, dev-only |
| renderer.info / stats.js / three-perf | MIT | ADOPT debug flag | YES | Gate behind ?debug=1 |
| bundle visualizers / size-limit | MIT | ADOPT when bundling | YES | Stop size creep in CI |
| Squoosh/sharp/SVGO | Apache/MIT | ADOPT/TEST | YES | WebP safe default on reference phone |
| gltfpack/Draco/KTX2 | MIT/Apache | TEST | YES | See §4 single-file trade-off |
| scrcpy | Apache-2.0 | ADOPT | YES with reference phone | Mirror/record; don't benchmark while mirroring |
| Perfetto/Android Profiler/adb | Apache/£0 | TEST | YES with reference phone | DevTools first |
| RenderDoc | MIT | REJECT now | YES | Spector covers WebGL |
| GTmetrix/Pingdom/SpeedCurve/Uptime Kuma | Paid/self-host | REJECT | NO | Actions cron + Lighthouse covers |

## 10. Hosting / distribution

| Tool | Limits/licence | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| GitHub Pages (current) | 1GB site, 100GB/mo soft, public free | ADOPT stay | YES already set up | No custom headers/COOP-COEP; free game fine, paid storefront not |
| Cloudflare Pages | Unlimited static bandwidth, 500 builds/mo, 25MiB/file, commercial OK | ADOPT escape hatch | NEEDS NEIL account | Best £0 alternative |
| Netlify new accounts | 300 credits/mo hard cap (~15GB or ~20 deploys) | REJECT | NEEDS NEIL | Credit trap |
| Vercel Hobby | Non-commercial only | REJECT | NO | Commercial intent breaches terms |
| Surge/Render/GitLab Pages/Codeberg/Neocities/Nekoweb | Various free caps | TEST/REJECT | NEEDS NEIL | Preview/mirror only at best |
| itch.io | £0 publish, rev-share you set (default 10%), browser = donations/PWYW only | ADOPT when Neil publishes | NEEDS NEIL | Account/pricing/tax/AI-disclosure |
| butler CLI | MIT | TEST | NEEDS NEIL API key | Key in GitHub Secrets only |
| Game Jolt / Newgrounds | £0 HTML5, cuts/voting | TEST | NEEDS NEIL | Second storefronts |
| Poki/CrazyGames/etc portals | Rev-share, SDK, approval | TEST later | NEEDS NEIL contracts | Ads/SDK change game |
| GitHub Releases | <2GiB/file, £0 public | ADOPT | YES | Downloadable builds |
| jsDelivr/cdnjs | £0 CDN, no SLA | TEST | YES | Runtime dependency risk; prefer bundle |
| unpkg/esm.sh | £0, outages | REJECT production | YES | Prototypes only |
| Hand-written PWA manifest+SW | Web standards | ADOPT | YES code; flag UX to Neil | Version caches, update prompt, test update path |
| Workbox/vite-plugin-pwa/Serwist | MIT | ADOPT/TEST | YES | Hand-written may be smaller for one file |
| PWABuilder/Bubblewrap/Capacitor/Tauri | MIT/Apache tools | TEST later | YES prototype; NEEDS NEIL publish | Store fees/keystore/assetlinks caveats |
| Electron/Cordova | MIT/Apache | REJECT | YES | Huge/legacy |
| Steam $100 / Play $25 / Apple $99yr | Paid | NO | NO | Breaks £0 rule |

## 11. Version control / build tooling

| Tool | Licence | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| Git + GitHub Free public | GPL tool / £0 | ADOPT in use | YES; NEEDS NEIL settings/visibility | Never commit secrets; history public |
| Git LFS | 10GiB storage+bandwidth free | TEST only big source assets | YES; NEEDS NEIL billing | Never shipped game assets in LFS (Pages/quota) |
| GitHub Actions | Free public standard runners | ADOPT | YES | Pin action versions, Linux only |
| act / pre-commit / Husky | MIT | TEST | YES | Pick one hook system; CI enforces |
| Dependabot/CodeQL/secret scanning | Free public repos | ADOPT | NEEDS NEIL enable | Essential public-repo hygiene |
| gitleaks / OSV-Scanner / npm audit | MIT/Apache | ADOPT | YES | |
| license-checker | BSD-3 | ADOPT | YES | CI gate: fail GPL/AGPL in shipped bundle |
| esbuild | MIT | ADOPT | YES | Pin exact version |
| Vite + vite-plugin-singlefile | MIT | ADOPT when splitting | YES prototype; NEEDS NEIL process change | Preserves one-file output |
| Rollup/Rolldown | MIT | TEST via Vite | YES | |
| Parcel/webpack/Babel/SWC/Uglify | MIT/Apache | REJECT | YES | esbuild/Vite cover; modern Chrome target |
| Terser / Lightning CSS | BSD/MPL | TEST | YES | Never mangle property names |
| Node/npm (pnpm/Yarn alt) | MIT | ADOPT | YES | Lockfile, npm ci, audit, pin |
| semantic-release/Changesets | MIT | REJECT | YES | Hand-kept changelog, Neil milestones |
| VS Code / VSCodium | MIT core | ADOPT | YES | Vetted extensions only |

---

## 12. Accessibility

Automated checkers see DOM only (~57% of WCAG issues at best); canvas
accessibility is design: subtitles, remapping, contrast, reduced motion/flash,
colourblind-safe coding, text size, difficulty/aim assist.

| Tool | Licence | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| axe-core / axe DevTools free | MPL dev / free tier | ADOPT | YES | Menus/HUD/dialogue DOM |
| WAVE extension | Free | ADOPT | YES | Local extension for unreleased builds |
| Lighthouse a11y | Apache-2.0 | ADOPT | YES | Partial score, don't chase 100 |
| Accessibility Insights | MIT | ADOPT | YES | Keyboard/focus order; telemetry off |
| Pa11y / IBM Equal Access | LGPL/Apache | TEST | YES | Second opinions |
| WebAIM Contrast / TPGi CCA | Free | ADOPT | YES | Test worst-case gritty backgrounds |
| DevTools colour-vision/reduced-motion emulation | Built-in | ADOPT | YES | Faction coding never colour-only |
| Color Oracle/Sim Daltonism | Free/GPL | TEST | YES | Screenshot palette checks |
| NVDA / TalkBack / VoiceOver | GPL/built-in | ADOPT/TEST | YES; TalkBack on Neil's phone NEEDS NEIL | Be honest: canvas not screen-reader playable |
| Android Accessibility Scanner | Free | TEST | YES | Touch targets/labels |
| Web Speech TTS | Native API | TEST | YES | Optional read-dialogue; voice varies, gesture to start |
| SpeechRecognition gameplay | Native, cloud on Chrome Android | REJECT now | YES | Privacy/support/noise |
| WebVTT + custom subtitles | W3C | ADOPT | YES | Speaker names, size/contrast options |
| prefers-reduced-motion/contrast, forced-colors | Native CSS | ADOPT | YES | Wire into Three.js effects manually |
| Game Accessibility Guidelines / WCAG 2.2 AA (DOM) | Free reference | ADOPT | YES | Scope AA claim to menus/UI |
| accessiBe/UserWay overlays, Stark paid bits | Paid | REJECT | NO | Overlays don't fix code; FTC fined accessiBe 2025 |

## 13. Localisation

British satire/slang: languages are a Neil decision; team autonomously does
engineering prep. Never ship machine translation without native-speaker review.

| Tool | Licence | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| Vanilla JSON strings + Intl API | Native, zero bytes | ADOPT | YES | Best single-file fit; no hard-coded strings |
| Pseudo-localisation + RTL/expansion tests (DIY) | £0 | ADOPT | YES | Highest value now; exposes overflow on reference phone |
| i18next / Polyglot.js | MIT/BSD | TEST | YES | Only if vanilla hurts; bundle weight |
| FormatJS/Lingui | MIT | REJECT | YES | Wrong stack/build mismatch |
| Weblate hosted Libre / Tolgee cloud | GPL platform/Apache core, free tiers conditional | TEST | NEEDS NEIL account + licence decision | Libre qualification depends on game licence |
| Weblate/Tolgee/Pontoon/Accent self-host | £0 licence, server cost | REJECT now | NO | Server breaks £0 |
| Crowdin/Lokalise/Phrase | Paid/qualified-free only | REJECT | NO | |
| DeepL free web / Google Translate web / Firefox Translations | Proprietary/native | TEST drafts only | YES basic; NEEDS NEIL account/API | Never paste unreleased spoilers; human review mandatory |
| Argos Translate local | MIT/CC0 | TEST | YES | Private drafts, mediocre idiom |
| LibreTranslate hosted/self-host | Paid/AGPL+server | REJECT | NO | |
| Poedit | Free basic | REJECT | YES | JSON workflow fits better |

## 14. Image / art / concept

GPL/MIT art tools don't encumber output; risk is stock/AI content licences.

| Tool | Licence | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| Krita | GPL tool | ADOPT | YES | Primary concept/texture |
| GIMP 3 / Inkscape | GPL tools | ADOPT | YES | Photo textures; SVG icons/maps |
| darktable/RawTherapee, digiKam | GPL tools | ADOPT/TEST | YES | Grade/organise location reference; no face-recognition use |
| Penpot | MPL, free cloud caps | ADOPT | NEEDS NEIL account (or team mockups) | Export to repo |
| Figma Starter / Canva Free / Photopea | Proprietary free tiers | TEST | NEEDS NEIL | Caps/element-licence/logo traps; never game identity from Canva elements |
| Excalidraw / diagrams.net / Mermaid | MIT/Apache | ADOPT | YES | Export sketches/diagrams to repo |
| ShareX/Greenshot, OBS Studio | GPL | ADOPT | YES | QA/promo capture; check personal info |
| ImageMagick / ffmpeg / Squoosh | Apache/LGPL/MIT tools | ADOPT dev-only | YES | Batch texture/image pipeline |
| Upscayl/chaiNNer | AGPL/GPL tools, model licences vary | TEST | YES | Audit each model; upscaling creates no rights |
| PureRef / Eagle / XnView / IrfanView | Paid/non-commercial free | REJECT | NO | Commercial traps |
| remove.bg/TinyPNG free | SaaS uploads, tiny limits | REJECT | NO | Local tools instead |

## 15. Documentation / collaboration

Principle: public GitHub repo Markdown is single source of truth; SaaS = scratch.

| Tool | Licence | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| Markdown in repo | £0, Neil owns | ADOPT primary | YES | Public = spoilers public; no secrets |
| GitHub Issues | Free public | ADOPT | YES file; Neil prioritises | No personal data |
| GitHub Projects/Wiki/Discussions/Pages | Free public | ADOPT/TEST | NEEDS NEIL enable | Moderation/drift caveats |
| Obsidian (local vault = repo) | Free incl. commercial; Sync paid | ADOPT | YES local | Use git not Sync; check plugins |
| Notion/AppFlowy/Anytype/Outline | Proprietary/source-available caps | REJECT source-of-truth | NEEDS NEIL/NO | Lock-in, block caps |
| Logseq/Joplin/AFFiNE | AGPL/MIT-ish | TEST | YES local; NEEDS NEIL sync/account | Plain .md safer |
| Docusaurus/MkDocs Material/VitePress/Starlight/Hugo | MIT/BSD/Apache | TEST later | YES build; NEEDS NEIL publish | Only when docs outgrow README; Material EOL ~2027 |
| Trello/Slack/Google Docs | Proprietary free caps | REJECT/TEST scratch | NEEDS NEIL | History/silo problems |
| Discord | Free tier | TEST when audience | NEEDS NEIL server/moderation | Never store canon there |

## 16. Analytics / privacy

**Default: no analytics.** Zero tracking = no cookie banner, no consent flow,
nothing to leak, zero reference phone cost. Any tracker in live game = NEEDS NEIL + privacy notice.

| Tool | Licence | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| No analytics | £0 | ADOPT default | YES | Until Neil has a question data answers |
| Umami Cloud Hobby | MIT core; free 1 site/100k events/6mo | ADOPT if Neil wants data | NEEDS NEIL | Cookieless, custom events, EU region, defer script |
| GoatCounter hosted / Cloudflare Web Analytics | Free tiers | TEST | NEEDS NEIL | Reasonable-use discretion / no custom events |
| Sentry Developer free | 1 user/5k errors | TEST | NEEDS NEIL | See §8; scrub PII, no replay |
| DIY bug reporter (GitHub Issue prefill) | Own code | ADOPT build | YES build; NEEDS NEIL ship | Player consents by clicking |
| ICO guidance + own privacy notice | Free reference | ADOPT | YES draft; NEEDS NEIL publish | Notice must match reality |
| Plausible Cloud / GA4 / Clarity / PostHog replay | Paid/cookies/consent | REJECT | NO/NEEDS NEIL | UK/EEA consent, weight, disproportionate |
| Self-hosted analytics/error tools | £0 licence + server cost | REJECT now | NO | Server breaks £0 |

## 17. AI-assisted dev tools

Rules: review AI code as untrusted; keep public-code filters on; AI concept →
human repaint/rebuild for shipped art; log prompt/model/licence per asset;
no unreleased story/personal data/keys in free cloud AI; log AI use for store disclosure.

| Tool | Licence/free tier | Verdict | Autonomous | Notes |
|---|---|---|---|---|
| Ollama + Qwen-Coder (check model card) | MIT/Apache mostly | ADOPT | YES | Only truly £0+private; RAM-hungry |
| Cline/Aider/OpenCode + local model | Apache/MIT | ADOPT/TEST | YES local | Cloud keys spend money — local/free quota only, approvals on |
| GitHub Copilot Free | 2k completions/mo, limited chat | ADOPT | NEEDS NEIL his account | Opt out training first; no IP indemnity individual |
| Gemini CLI free | Apache client, Google quota/terms | TEST | NEEDS NEIL Google account | Verify UK commercial terms, quota changes |
| Windsurf/Devin Free, Cursor Free | Proprietary caps | TEST/REJECT | NEEDS NEIL | Free-tier instability |
| ChatGPT/Claude/Gemini free chat | Caps, training opt-outs | ADOPT ideation | YES team accounts | Verify facts/licences; Neil edits story output |
| FLUX schnell / FLUX.2 klein 4B local | Apache-2.0 weights | ADOPT concept | YES | Safest AI image route; repaint shipped art |
| FLUX dev variants | Non-commercial default | REJECT | NO | Name-similarity trap — check exact variant |
| Stable Diffusion 3.5 local | Community licence <$1M, registration | TEST | NEEDS NEIL registration | |
| ComfyUI/InvokeAI | GPL/Apache | ADOPT | YES | Audit nodes/models |
| Midjourney/Recraft/Leonardo/Ideogram free | Paid/no-commercial/vendor-owns/public | REJECT shipped art | NO | |
| Canva AI/Firefly free | Credits/terms | REJECT game art | NEEDS NEIL | FLUX local cleaner |
| Whisper local | MIT | ADOPT | YES | Playtest transcripts/subtitle drafts |
| Piper TTS | MIT, voice licences vary | TEST | YES | Audit each voice |
| Coqui XTTS / ElevenLabs free | NC model / NC free | REJECT | NO | Voice-cloning consent too |

---

## Licence traps — explicit reject list

REAPER past 60 days · BBC Sound Effects (RemArc) · Freesound NC/Sampling+ ·
Sonniss/Pixabay/Mixkit raw files in public repo · YouTube Audio Library in game ·
GDS Transport/Transport/Johnston/Rail Alphabet · GOV.UK/NHS logos/Crown/brand icons ·
OSM tile hotlinking, Google/Mapbox APIs · editing real OSM for fiction ·
GPL code pasted into single HTML · CC-BY-SA assets without Neil decision ·
DaFont/itch/Sketchfab "free" without per-asset licence · AI free tiers for shipped
art/audio · trials expiring mid-project · Netlify credits / Vercel Hobby commercial ·
Git LFS for shipped assets · Steam/Play/App Store fees under £0 rule ·
accessibility overlays · self-hosted anything needing a paid server.

## Needs-Neil queue (team must not do autonomously)

Accounts/terms: Cloudflare, itch.io/storefronts/portals, Sentry/PostHog/Umami,
Copilot/Gemini CLI on his accounts, Penpot/Figma/Canva, Waveform/Spitfire,
Weblate/Tolgee, Sketchfab/Freesound download accounts, Stable Diffusion registration.
Decisions: publishing/pricing, analytics/privacy stance, localisation languages,
primary icon set/font pairing/baked-music direction (style-defining),
CC-BY-SA/GPL assets, Sonniss/Pixabay baked use, KTX2/single-file abandonment,
Vite build-process change, GitHub repo settings (Dependabot/CodeQL/secret scanning/
Projects/Wiki/Discussions), any payment however small, lifting £0 rule.

## Update log

- **2026-12-30** — Register created. Four research sweeps (modelling/textures/
  animation; audio/UI/level; QA/perf/hosting/build; accessibility/localisation/
  art/docs/analytics/AI), licences checked via web search. Neil directives applied:
  £0 only, exhaustive, autonomous-use flag, Adobe/Mixamo skipped, constant research.
