# Crusade Britain — Project Brief

> **AI / new developer? Start at `AGENTS.md`, then `STATE.md`.** This file is
> the long diary/history; early sections (Godot route, old roadmap) are
> superseded — current state, rules, canon, lineage, licences, TODO and the
> cross-AI handoff protocol live in the pack indexed by `AI_HANDOFF.md`.
> Developer is now Nox; company working name Noob Tech Limited (2026-12-30).

Started: 2026-12-29
Designer / boss: Neil (last word on suggestions and changes)
Developer / tester: Monty (now Nox)
Home chat: "Crusade Britain — Project"
Tracked item: goal_428cbbff5f0f (`workspace/goals/restore-britain-game-development/`)

## Neil's base idea (2026-12-29)

> Crusade Britain is a solo and co-op survival action RPG where your freedom and creativity come first. Conquer the Woke Zombies, government officials, mayors & foreign invaders, a corrupting scourge devouring the kingdom of Great Britain: a handcrafted world full of secrets, forge your hero your way, and build anything, anywhere in a fully terraformable land.

Reference game: Enshrouded (Steam app 1203620) — https://store.steampowered.com/app/1203620/Enshrouded/?curator_clanid=41316928
Constraint from Neil: make it using 100% free software.

## What we take from Enshrouded (genre pillars, not assets/code)

- Third-person survival action RPG, solo or co-op (Enshrouded supports up to 16; we start far smaller).
- Forge your hero your way: deep skill tree / blended archetypes (juggernaut, ranger, battlemage equivalents).
- Handcrafted world of secrets: forests, dunes, snow peaks, ruins, grappling/gliding/diving traversal.
- Survive and grow: hunt, farm, fish, scavenge; rescue survivors who become settlement craftspeople and unlock recipes/gear.
- Fight your way: skill-based combat, greatswords/magic/ranged, talent system.
- Build without limits: voxel-based building, fortresses, carving into mountainsides, reshaping terrain, furnishing.
- Conquer the corruption: a deadly scourge zone (our equivalent of the Shroud) with unique materials and creatures.
- Adventure sharing / player worlds later, if scope allows.

Crusade Britain's own identity: Great Britain as the kingdom, the corrupting scourge, and enemy factions named by Neil — Woke Zombies, government officials, mayors and foreign invaders. All art, names, text, music and code to be original or properly licensed; no Enshrouded assets.

## Can it be made with 100% free software? Yes — proposed stack

| Job | Tool | Licence / cost |
|---|---|---|
| Engine | Godot 4 (GDScript first; C++/GDExtension only if needed) | MIT, free, no royalties, commercial use allowed; include licence text in credits |
| Terraformable voxel terrain | Voxel Tools for Godot (Zylann) — smooth Transvoxel terrain, tunnels/overhangs, in-game digging/building, chunk streaming | MIT |
| Large landscape authoring (alternative/complement) | Terrain3D | MIT |
| 3D models, rigging, animation | Blender | GPL, free; assets we create are ours |
| 2D art / textures / concept art | Krita, GIMP, Material Maker | GPL / MIT, free |
| Audio editing | Audacity | GPL, free |
| Music | LMMS (plus Monty's generated loops where suitable) | GPL, free |
| Version control | Git + GitHub (Neil's HubthouGit) | Free |
| Co-op networking | Godot high-level multiplayer over ENet (player-hosted), WebRTC/WebSocket only if a web build is chosen | Built into Godot, free |
| Assets | Original work first; CC0 libraries only (e.g. Kenney, Poly Haven, ambientCG) with a licence log per asset | Free if licence checked per file |

Not software costs, flagged honestly:
- Always-on dedicated servers / relay for easy internet co-op may cost money later; player-hosted co-op (host's PC) and LAN/direct-IP are free, but home NAT/port-forwarding can be fiddly.
- Store fees are platform costs, not software: itch.io/GitHub Pages distribution can be free; Steam Direct and console ports are not.
- The real cost is time and assets (models, animation, world-building), not licences.

## Route options for Neil to pick

### A. Godot 4 native first (recommended for the real game)
True Enshrouded-like 3D: voxel terraforming, building anywhere, third-person combat, player-hosted co-op. Exports to Windows/Linux first; Android possible later with scaled-down settings and touch controls. Neil tests builds on PC if available; Monty tests headless/in-editor and reports honestly what still needs Neil's machine.

### B. Browser playable slice first (fastest to try on the phone)
A small HTML5/Three.js vertical slice Neil can open on his phone like Vortex Surf: one valley, third-person hero, dig/build blocks, chop/mine, one enemy type, day/night. Proves the fun and look fast, but a full terraformable co-op RPG in the browser hits performance, saving and networking limits — it would be a prototype, not the final engine.

### C. Both, in order
Browser slice first for instant phone feedback on look/feel, then rebuild properly in Godot 4 using the slice as the design target. More total work, but Neil gets something playable immediately and the long-term game is not trapped in the browser.

## First playable prototype (vertical slice) — whichever route

One small handcrafted zone, e.g. a ruined Sussex coastal village and downs:
1. Third-person hero: run, jump, dodge, camera, simple melee + bow/magic placeholder.
2. Terraforming: dig and raise smooth voxel ground; place/remove building blocks (wall, floor, roof, door).
3. Survival basics: health, stamina, hunger; chop trees, mine stone, gather food.
4. Crafting: workbench, torch, basic tools/weapons, campfire cooking.
5. Enemies: Woke Zombie (melee shambler) + one ranged official; a small corruption patch to clear.
6. One rescued survivor who settles at your base and unlocks a recipe.
7. Save/load the world (terrain edits + buildings + inventory).
8. Co-op spike after solo slice works: 2-player host/join, synced movement, terrain edits and building.

## Roadmap after the slice

- Phase 1: Hero forging (skill tree, archetypes), gear tiers, more enemy factions (mayors as mini-bosses, invader camps).
- Phase 2: Bigger handcrafted Britain map in regions (South Downs/coast first), secrets, dungeons, traversal (glide/grapple), corruption zones with unique loot.
- Phase 3: Settlement growth (more survivors, farming, fishing, crafting stations), quests/story beats, bosses.
- Phase 4: Co-op hardening (4 players, then more), world sharing, performance/LOD, controller support.
- Phase 5: Release prep — itch.io first (free), Steam only if Neil chooses to pay the platform fee.

## Risks / honest limits

- Enshrouded is a large studio game (60 GB, 16-player co-op). We build the same pillars incrementally; scope discipline is everything.
- Animation and character art are the hardest free-software bottleneck; start stylised/low-poly-cinematic rather than chasing photorealism, and keep Neil's taste: ultra-detailed, sporadic/non-uniform, cinematic, not so dark colour is lost.
- Voxel terrain + co-op sync is the riskiest tech pairing; prototype terrain-edit sync early before building lots of content on top.
- Keep a licence log (`LICENCES.md`) from day one: every third-party asset/addon, source, licence, attribution needed.

## Decisions (Neil, 2026-12-29)
- Storyline LOCKED and approved: STORY.md, WORLD_DEEP_DIVE.md, OPENING_SCENE.md, ACT1_QUESTS.md, GAME_DESIGN.md. Beacon Flame (not Stone); Woke Zombies fight for the Prime Mandator; helpful NPCs named after UK places.
- **Build route: C — both, in order.** Browser slice first for phone feedback, then Godot 4 rebuild.
- Browser slice v1 "The Last Light" built 2026-12-29: `slice/Crusade_Britain_Slice_v1.html` (single file, no network needed). Opening scene playable: broken seafront house, Mags Rye's knock, take up the fire, defend home from shamblers, repair house at dawn. JS syntax checked; awaiting Neil's phone verdict.
- Slice v1 phone verdict (Neil, 2026-12-29): "Smooth play, good guidance on what the player has to do like using objects, fixing things etc. Dialogue brilliant."
- Neil's direction (2026-12-29): polish slice first, then extend (Dot Dover + West Hill Beacon); **save Godot until a full working HTML version exists.**
- Slice v2 built 2026-12-29: `slice/Crusade_Britain_Slice_v2.html` — generated sound (rain, knock, swing/hit/pulse, repair, Beacon chime), hit particles, enemy HP pips, objective markers, Dot Dover rescue with Screecher, officials at West Hill Beacon, relighting ending "One street restored." JS syntax checked; awaiting Neil's phone verdict. v1 kept untouched.
- Slice v2 phone verdict (Neil, 2026-12-29): "All good so far."
- Slice v3 built 2026-12-29 in Neil's order (2 systems, 3 map, 1 Mayor): gather wood/stone/fish, BUILD pieces anywhere, hunger/EAT, Juggernaut/Ranger/Battlemage choice; Bexhill library-depot (Old Ken Kenilworth), Pevensey beachhead War-Captain + landing-agreement reveal; Mayor of Hastings boss (statue artillery telegraphs, bell-summoned shamblers), "One town restored." JS syntax checked; awaiting Neil's phone verdict.
- Slice v4 (2026-12-29): Neil reported bottom-screen storyline/dialogue gets in the way. Objective moved to top-centre pill; dialogue moved to upper screen below objective, compact, clear of joystick/buttons. Awaiting Neil's test.
- Slice v4 phone verdict (Neil, 2026-12-29): "So far so good."
- Slice v5 (2026-12-29) per Neil's order (3 graphics/feel, 2 systems, then Monty plays it): vignette/dawn grade/gulls/shadows/ambient music; workbench crafting (Beacon-forged sword x2 dmg, shingle-mail armour), farm plots. Monty played start-to-finish via Node harness driving real game code (no browser in env): all stages fired, Act I completed "One town restored." Bugs fixed: armour ignored by contact damage; hunger drain 1.1/s too fast -> 0.35/s; ending dialogue re-triggerable -> guarded. Awaiting Neil's phone verdict.
- v5 verdict (Neil, 2026-12-29): all good with gameplay and storyline. Neil directed: finish whole-game storyline, fully structured, before other suggestions/graphics. STORY_COMPLETE.md written (themes, arcs, Prologue–Act IV, bosses/reveals, side content, co-op, voice rules, ending, open decisions). Awaiting Neil's approval.
- Full Game v6 (2026-12-29): Neil clarified fully structured AND fully working. Acts II-IV built: Sal/Priya/Tomos/Mayor Who Chose/Jess/Finn/Ruth/War-Captain/Mayor of London/Prime Mandator (3-phase summons, Canceller silences pulse), Great Beacon ending, autosave. Harness playthrough (hidden_files/playtest.js) completed whole game, stage 27, no soft-locks. Awaiting Neil's phone verdict.
- Full Game v7 (2026-12-29): Neil phone verdict on v6 good; ordered elaboration/side quests/lore, expand every aspect (Monty developer/tester, Neil boss final word). Added 6 side quests, 12 lore forms, Crusade Log, craft tier 3 Beacon-plate, roof/banner build pieces. Playthrough re-verified incl. lore+side quest.
- Full Game v8 (2026-12-29): Neil ordered landscape-only + all options. Portrait rotate gate, orientation lock/fullscreen on start; parallax sky/downs/skyline with lit windows; co-op partner Crusader (AI companion, arrow keys = P2 control, CO-OP button); act banners. Playthrough re-verified.
- Full Game v9 (2026-12-29): Neil v8 verdict all worked apart from co-op partner pulling weight. Partner buffed: player-matching damage, .45s cleave, priority targeting, group pulse, catch-up teleport, heal aura, swing arc. Harness: partner solo cleared 3 shamblers (92 frames), full playthrough complete.
- Full Game v10 (2026-12-29): Neil asked graphics same as Vortex Surf cinematic film-CGI. Sporadic seeded detail (cracks/rust/rivets/grass/debris), brick coursing, character rim light, teal-amber wash, haze, film grain, Beacon lens flare; dark, colour kept. Playthrough re-verified.
- Full Game v11 (2026-12-29): Neil v10 verdict less flame light, ground hidden. Glow alphas ~halved, radii shrunk (beacon 340->190, great 520->280, torch 90->54, lantern/player/hearth reduced), flare toned. Playthrough re-verified.
- Full Game v11 verdict (Neil, 2026-12-29): all good.
- Full Game v12 (2026-12-29): Neil: whole game visually better, lots of detail in everything. Stars/moon/clouds, terraces (roofs/chimneys/smoke/windows lit+boarded/doors/numbers/ivy), puddles/grass/flowers/stones/shells/lamp posts, sea waves, faces/hair/scarves/buttons/belts/boots. Playthrough re-verified.
- Full Game v13 (2026-12-29): Neil v12 verdict everything plain, need AAA. Dynamic lighting overlay w/ cut-outs, warm tint, noise texture overlay, fog bands, god rays, embers, wet sheen. Playthrough re-verified. Note: true 3D AAA = Godot phase.
- Full Game v14 (2026-12-29): Neil: take time, squeeze every last drop. Cast shadows, detailed trees+falling leaves, bunting, window spill, rain splashes, bloom, foreground depth, overlay/soft-light grade, lightning. Playthrough re-verified.
- Full Game v15/v16 (2026-12-29): Neil chose painted assets then WebGL. Generated seafront+London backdrops, character sprite sheet chroma-keyed/sliced/embedded base64 (~1MB file), sprites for hero/partner/enemies/bosses, painted parallax backdrop; v16 WebGL fbm fog/vignette/grain shader overlay. Playthrough re-verified.
- Full Game v17 (2026-12-29): Neil: getting there, characters need actions, graphics 2000% better. Hero idle/walk/swing/thrust/cast + enemy walk/lunge/run/stamp-swing/cast sprite sheets, pose animation wired to movement/attack/pulse/range, Downs+Highlands backdrops per act. ~1.6MB. Playthrough re-verified.
- Full Game v18 (2026-12-29): Neil: improve everything, do it again 10 times, test, fix bugs, save to chat. Ten passes: reflection sheen, damage numbers, dust, compass+distance, footstep hook, telegraph rings, minimap, Continue autosave, particle cap, painted menu. Brace bug fixed. Harness 10/10 complete.
- Full Game v19 (2026-12-29): Neil screenshot: no cartoon, hyperrealistic world, human walking. Cartoon building/ground/tree layers removed, hyperreal painted seafront opaque, translucent ground, HUD overlap fixed (title hidden, minimap bottom), walk bob/tilt/shadow + cycle frames player/partner/enemies, NPC walk sheet embedded. Playthrough re-verified.
- Full Game v20 (2026-12-29): Neil screenshot: background style everywhere, remove anomaly right of player, FF perspective. Hero poses re-sliced inset (anomaly was neighbour fragment), depthScale 0.52-1.34 on all sprites, cartoon nodes->markers, house translucent. Playthrough re-verified.
- Full Game v21 (2026-12-29): Neil: perspective works, world stationary until walked, remodel cartoon houses to background look. Deadzone camera, backdrop near-static, hyperreal house/castle/cottage sprites replace shape houses + quest zones. Playthrough re-verified.
- Full Game v22 (2026-12-29): Neil: convert everything to play like FFVII Revelation Midgar exploration video (Reddit). Watched: third-person behind/above, character lower-centre, mount traversal run/hop/glide, compass strip + Destination distance, minimal HUD, gritty photoreal ruins. Converted: smooth third-person follow camera hero lower-centre, compass strip with Destination metres, Beacon steed MOUNT (1.9x speed, painted gallop sprite), HOP traversal. Playthrough re-verified.
- Full Game v23 (2026-12-29): Neil: remodel to FF8 gameplay video (fan-made FFVIII Remake concept, PixelToLife). Third-person behind/above, circular minimap top-right, portrait+HP top-left, Talk/Examine/Commands prompts bottom-left. Implemented that HUD over v22 third-person/compass/mount. Playthrough re-verified.
- Full Game v24 (2026-12-29): Neil chose Option 2 painted scenes from scratch first; REMINDER: at game completion try Option 3 WebGL real 3D, then Option 1 Godot true 3D. Fresh painted seafront, FFVIII party HP/ATB panels, commands/LIMIT, location banner. Playthrough re-verified.
- 3D v25 (2026-12-29): Neil ordered graphics from scratch, delete all game graphics, rebuild 3D world WebGL highest to FFVIII standard (Option 3 pulled forward). New file slice/Crusade_Britain_3D_v25.html: WebGL2, procedural textures only, PBR-ish lighting/fog/ACES, 3D seafront street/terraces/lamps/stalls/castle/Beacon/sea, articulated 3D figures, third-person camera + drag look, FFVIII HUD party ATB/commands/minimap/compass/location, storyline stages unchanged (Mags, Dot, Beacon, Mayor, shires, War-Captain, Prime Mandator, Great Beacon). Logic harness tested; phone GPU verdict pending. Reminder stands: Option 1 Godot after completion.
- 3D v26 (2026-12-29): Neil: left/right opposite, city fill whole area, side streets, enterable houses, start in own home, doors only, interiors 3D. Fixed movement sign, 3 back rows + south row buildings with side-street gaps, doors on terraces, start inside home interior (bed/table/fireplace/shelves/lamp/sofa), USE at door only to enter/leave, generic house interiors. Harness verified start-inside, door exit, stage/fight.
- 3D v27 (2026-12-29): Neil: camera fixed behind character, turns with player. Tank turning (left/right turn, up/down walk), camYaw smooth-follows hero.yaw, drag-look removed. Harness verified.
- 3D v28 (2026-12-29): Neil: inside buildings voyeur fixed scene, character moves around it. Interior camera fixed high corner, screen-direction movement indoors; outside camera still locked behind hero. Harness verified.
- Dungeon v29 (2026-12-29): Neil rejected v28; scrap graphics, keep storyline, 2D/3D dungeon runner like Diablo. New file slice/Crusade_Britain_Dungeon_v29.html: isometric rooms/corridors, extruded walls, darkness, tap move/attack, orbs, hotbar, loot, 8 storyline depths. Harness verified.
- Dungeon v30 (2026-12-29): Neil: good start, player choose movement, full control. Added virtual joystick (screen-direction steering), hold-and-drag to move/attack continuously, tap-to-move and WASD kept. Harness verified.
- Dungeon v31 (2026-12-29): Neil: Diablo 4 video style. Watched D4 Lord of Hatred short: isometric, Warlock summoner + big demon pet, dense packs, violet/red AoE, loot labels, moody environments. Rebuilt: Beacon Hound companion, denser packs, AoE curse rings, per-depth environment tints. Harness verified.
- v32 (2026-12-29): Neil: start from scratch apart from storyline, video teaches gameplay/HUD/graphics. Video is Diablo Immortal: top-left portrait+red health bar (no orbs), left quest tracker, top-right minimap+zone, bottom-right radial skill cluster with big primary, joystick, winged hero, gothic plaza. Rebuilt fresh Crusade_Britain_v32.html to that spec, storyline depths kept. Harness verified.
- v33 (2026-12-29): Neil approved v32 shape; build streets and houses scenery. Street grid (dark cobble), 32 iso houses with pitched roofs, lit/boarded windows, doors, collision; lamps/banners along streets. Harness verified.
- v34 (2026-12-29): Neil screenshot: grey/browser bar at bottom burying attack buttons. Lifted joystick+skill cluster ~110px, dvh fixed layout, visualViewport resize, dialogue smaller/higher.
- v35 (2026-12-29): Neil: grey bit is Google, game should be fullscreen. TAP TO PLAY FULLSCREEN gate, navigationUI hide, webkit fallback, re-enter fullscreen on any tap if exited, controls back to bottom.
- v36 (2026-12-29): Neil: Google bar still there, find all bugs fix. Root cause: chat preview iframe blocks fullscreen. Fixes: controls lifted until true fullscreen then drop, visible FULLSCREEN button, spawns/loot never inside houses, hero street spawn, dialogue auto-dismiss anti-softlock, context menu off. Real cure: host live like Vortex Surf (needs Neil approval to publish).
- Hosted live (2026-12-29): Neil approved. Public repo HubthouGit/crusade-britain, v36 index.html + fullscreen manifest, Pages main/root, live https://hubthougit.github.io/crusade-britain/ verified.
- v16 One Street Proof (2026-12-30): Neil approved adopting his uploaded NoobsTech v15 (~/workspace/user/files/crusade-britain-v15.html, untouched) as base lineage, £0 spend hard rule, maximum achievable quality. New file slice/Crusade_Britain_v16_OneStreetProof.html (~1.39MB self-contained): Zone 1 depth-sorted painted-sprite renderer (hero 3-frame walk/idle/attack, shambler shamble/lunge, terrace sprites, wet street, lamps, fog/rain, grade), A/B toggle pill + G key vs original v15 renderer in Zone 1, other zones/systems unchanged. Safety fixes: bounded loot loop, DPR transform (cap 1.75), joystick unblocked from Codex, manifest 404 link removed. Assets: existing workspace generated art embedded, £0; commercial licence unverified. Tested headless Chromium 740x360/915x412/DPR2/portrait gate: full flow, movement, toggle both ways, combat, pause/shop, Zone 2, zero page errors; screenshots shot-v16-*.png. Not AAA/hyperrealistic (side-profile sprites, 3-frame walk); phone FPS/verdict pending Neil. Not published.
- v16 hosted live (2026-12-30): Neil approved hosting One Street Proof on GitHub. Pushed index.html (v16 + manifest link/theme/SW registration injected in hosted copy only) + sw.js cache bump crusade-britain-v16-one-street-proof to HubthouGit/crusade-britain main, commit 72de353b0bcacc7522ca4528715b6dcedd457d52. Manifest icons fixed to valid icon.svg (repo icon-192/512.png were base64 text, not PNG bytes; SVG verified live), commit f8ad40f4bafa46fa27928392fef136abac15f116. Verified live https://hubthougit.github.io/crusade-britain/ title 'Crusade Britain — v16 One Street Proof (on v15)', A/B toggle text present, 1,420,086 bytes, manifest/SW/icon.svg 200. £0. Phone verdict pending Neil.
- v17 Mechanics (2026-12-30): Neil directive — enemy Silence must not deduct HP or stop main weapon/main spell; research + implement, £0, not hosted (awaiting Neil approval). File slice/Crusade_Britain_v17_Mechanics.html (~1.4MB, base v16 untouched). Audit found old Silence was a 45% speed-slow via setTimeout with stacking bug that could leave hero permanently slowed + corrupt saves; undodgeable, no skill lock. Reworked: Silence 0 HP, no slow, main weapon + skill1 (main spell) + potion/movement always work, only skills 2-3 locked 2.0s, 0.9s ground telegraph ring (r2.0, walk out to dodge), no stack/refresh, 3s grace after, potion cleanses, HUD 🔇 timer + locked/greyed sk2/sk3 only, caster rooted, cooldown 8s. Fairness pass: slam 0.85s telegraph honest r3.4 ring + rooted caster + 6s cd, Mandator fog slam telegraphed (was instant), summon cap 14 + free-spawn check + summoned can't chain-cast + 10s cd, Mage Bolt range 8 / Warden Smite 7 + LOS + no MP/CD on whiff, Scout dash range 6.5 + collision-safe, enemy collision (no ghosting), heckler LOS + range 8, hurt() corpse guard, death check centralised (ranged/slam deaths respawn), pause stacking refreshPaused + dialogue queue append, Scout mark dt-timer, flurry instant, special roll dt-based. Deferred: artefacts auto-grant, save-to-new-character, heckler projectile (instant+LOS for now), enemy separation. Tested headless Chromium 740x360 DPR2: full creation flow, silence HP 110→110, attack+skill1 fired while silenced, sk2/sk3 blocked no MP consumed, HUD locked state, potion cleanse, dodge telegraph avoided, bolt out-of-range no consume, A/B toggle, pause/shop regression, zero page errors; screenshots shot-v17-*.png. Headless game-time runs slow (dt cap) so expiry verified via timer state, phone verdict pending Neil.
- Engine Proof (2026-12-30): Neil ordered graphics team to cook graphics, engine change allowed, max ultra-realistic, £0. Research: Three.js (MIT) hybrid (3D PBR street + Blender/Mixamo pre-rendered sprites, fixed iso) recommended best realism-per-phone-fps; Babylon Apache larger, PlayCanvas editor paid/private conflict, Godot web ~39.5MB WASM multi-file Compatibility renderer only (native future only), raw WebGL2 zero overhead but DIY. CC0 Poly Haven/ambientCG, Mixamo royalty-free commercial (no raw redistribution), OSM ODbL. Built parallel proof slice/Crusade_Britain_EngineProof.html (75KB self-contained raw WebGL2, no external refs): playable Grand Parade/Warrior Square junction St Leonards street (layout facts/OSM attribution, no Google imagery), hero joystick+keyboard vs shambler, articulated walk/attack, red-brick terraces/semis per Neil house refs (bay windows, gabled porches, chimneys, hedges, low walls, bins, cars, dishes, lamps), wet specular ground, 1 dir + 4 point lights, 512/1024 shadow map, fog/rain, ACES grade, FPS counter, auto quality/dynamic resolution, portrait gate. Perf: merged static geometry 38 buffers, ~19k tris, 185 draw calls/frame (missed ≤60 budget, figures ~90 calls; needs instanced/skinned). Tested headless Chromium 740x360/915x412/portrait, zero errors, movement+attack driven, screenshots shot-engine-*.png; headless 35-45fps SwiftShader smoke only, phone verdict pending. Honest: real depth/light/weather win vs v16, characters stylised low-poly, NOT AAA/hyperrealistic; gap-closers CC0 PBR + Mixamo mocap + baked AO. Helpers: PERF_CHECKLIST.md, STREET_LAYOUT.md, ASSET_PIPELINE.md adopted. Not published/hosted; Neil reference videos pending as spec comparison; camera fork (fixed iso sprites vs rotating 3D) needs Neil ruling.

## v18 ThreeJS (2026-12-30)
- File: slice/Crusade_Britain_v18_ThreeJS.html (627,198 bytes, single self-contained, Three.js r188 inlined, MIT notice, OSM attribution, £0, not hosted).
- Zone 1 real 3D St Leonards loop, liberation grey→colour per area persisted, classes Breakwater/Boffin/Scrapper/Street Medic, v17 silence rules, 23-54 draw calls ~80k tris, headless zero errors, phone FPS unverified.
- Style: Ref1 gritty world/tone + Ref2 proportions. Next: CC0 PBR, Mixamo, helpers/quests, sandbox-lite, storyline breakdown.

## v19 Quests (2026-12-30)
- File: slice/Crusade_Britain_v19_Quests.html (643,859 bytes, single self-contained, base v18 untouched, £0, not hosted/published).
- Data-driven quest plumbing overlay (slice/v19-quest-overlay.js): quest IDs/objectives as data, tracker HUD + projected world marker + distance/compass, dialogue queue (appends, never overwrites), interact button/E key, rewards, validated save cb19-quests-v1, helper recruitment + artefacts state.
- Chain implemented: Dot's Bell (Dot Dover promenade -> bell Bottle Alley -> return, Dot recruited/settled promenade, parade liberated) -> Form 27B (official London Road wide junction defects -> stamp at postbox -> artefact Stamped Form 27B earned, junction liberated) -> The Queue (3 braziers Warrior Square -> walk Compliant out at bandstand -> artefact Bandstand Lantern, square liberated). No quest requires skills 2-3; silence caster only wide junction; v17 silence rules unchanged.
- Local voice: Sussex-coast tags (Dot "love", groynes/Bottle Alley/prom), officials placeless Mandate voice; landmarks Warrior Square bandstand, Bottle Alley, Grand Parade, Pier.
- Place authenticity strengthening: visible shingle band, extra groynes, coloured beach huts, beach steps on promenade/seafront.
- Class looks: Breakwater flat cap/long coat/waistcoat/watch chain (suit ref, original), Boffin goggles/tool belt/coil backpack, Scrapper jeans/t-shirt/taped fists/cricket bat, Street Medic modern paramedic hi-vis/defib — class-select text + in-world overlay parts per class.
- Real-time day/night: device local time default (dawn/day/dusk/night grade on canvas), manual override button auto/day/dusk/night persisted, no location permission.
- Team docs: V19_QUEST_SPEC.md, V19_QA_PLAN.md, V19_UI_PERF.md, PLACE_AUTHENTICITY.md, LOCAL_VOICE_LANDMARKS.md, GRAPHICS_BIBLE.md, DAY_NIGHT.md.
- Tested headless Chromium 740x360/915x412/portrait: full quest chain driven via interact/dialogue (all 3 done, Dot recruited, both artefacts, gold 180/xp 135, liberation parade/junction/square target=1, save persisted), silence regression HP130->130 sk2 locked atk/sk1 unlocked potion cleanse, all 4 classes, zero page errors in final runs; screenshots shot-v19-*.png. Headless FPS SwiftShader only (1-2fps smoke, not phone promise); phone verdict pending Neil.
- Deferred: Dot Old Town canon rescue vs promenade adaptation, escort AI for Queue (figures static), official remains hostile enemy after defection dialogue, CC0 PBR/Mixamo, graphics swarm specs beyond bible alignment, sandbox-lite.

## v20 Sandbox-lite (2026-12-30)
- File: slice/Crusade_Britain_v20_SandboxLite.html (656,804 bytes, single self-contained, base v19 untouched, £0, not hosted/published).
- Sandbox overlay (slice/v20-sandbox-overlay.js): scrap resource, 10 destructibles (crates/Mandate barriers/signs, attack/F to smash, loot scrap/gold/potion chance, respawn 90s/180s signs), placeable barricades grid-snapped 2m cap 12 cost 6 scrap remove refund 3, collision hero+enemies, enemies damage/break through, placement blocked on quest step/Dot station/silence dodge ring/doorway, validated save cb20-sandbox-v1.
- Broken House repair 0-3 stages (10/18/28 scrap): boards/lamp/garden/roof/banner/warm windows visual before-after. Helper stations: Dot promenade stall (after recruitment) + Broken House workbench — heal +50, honed edge +3 dmg 12 scrap, potion trade 10 scrap.
- Build mode UI phone landscape (Build button/panel costs/undo-remove), sandbox HUD scrap/barricades/repair.
- Team docs: V20_SANDBOX_SPEC.md, V20_UI_GRAPHICS.md, V20_QA_PLAN.md, V20_LORE_HELPERS.md.
- Tested headless Chromium 740x360/915x412/portrait: smash loot, place/remove/refund, blocked placements, repair stage 1, stations heal, full quest chain regression (3 quests, artefacts, liberation targets), silence HP130->130 sk2/3 locked atk/sk1 free potion cleanse, all 4 classes, zero page errors; screenshots shot-v20-*.png. Headless FPS SwiftShader only; phone verdict pending Neil.
- Deferred: narrative-gated repair stages 4-5, hand-painted freed signs, escort/helper AI, CC0 PBR/Mixamo, Act I zones.

## v20 hosted live (2026-12-30)
- Neil approved hosting v20 as installable app. Pushed hosted-v20/index.html (v20 + title corrected to v20 Sandbox-lite, manifest link/icon/theme #0a0d14, SW registration in hosted copy only) + manifest.json + sw.js cache bump crusade-britain-v20-sandbox-lite + valid icon.svg to HubthouGit/crusade-britain main, commit 28038ec8086a5f697ae2496607025afeb275943f. £0.
- Verified live https://hubthougit.github.io/crusade-britain/ title 'Crusade Britain — v20 Sandbox-lite (Zone 1: St Leonards)', manifest.json/sw.js/icon.svg all 200 with new cache name. Phone install/FPS verdict pending Neil (Samsung Chrome: open link, landscape, ⋮ → Install app/Add to Home screen; if old v16 shows close fully and reopen for new SW).

## v21 Graphics Extreme (2026-12-30)
- File: slice/Crusade_Britain_v21_GraphicsExtreme.html (716,895 bytes, single self-contained, base v20 untouched md5 711ab884d6bdd55f9d9e2d88c6bdfe39, £0, not hosted/published). Overlay source slice/v21-graphics-overlay.js + slice/audio-module.js grafted; test slice/test-v21.mjs.
- Neil phone verdict v20 live: all works, ~90-100fps — performance headroom confirmed; v21 pushed within budgets/dynamic resolution retained (base Auto scale + FPS counter).
- Procedural PBR atlas in-code (1024x512, 8 cells brick/stucco/roof/wet asphalt/paving/shingle/wood/hedge; albedo+height->Sobel normal+roughness, seeded, no downloads/licence risk, CC0-swap-ready cell rects/UVs via CB21.atlas). Re-skinned architecture/ground materials, per-house anti-clone vertex tint, ground chequer softened.
- Rounded characters (Neil: not blocky; CHARACTER_MODELS.md interim): smooth-shaded welded normals + capsule/sphere shells (skull/jaw/shoulders/elliptical torso/hips) merged into all 21 figures, no extra calls. Class kits rebuilt rounded/distinct: Breakwater flat/black cap, suit, long swaying coat, waistcoat, gold watch-chain beads, shield+thin hi-vis stripe; Street Medic muted hi-vis+reflective bands/defib/bag/head torch; Scrapper jeans/t-shirt/bare forearms/red taped fists/cricket bat; Boffin goggles/tool belt/coil backpack/rivet gun. Mixamo-ready bone tagging (Hips/Spine/Chest/Head/ArmL/ArmR/LegL/LegR); MPFB CC0 body + Mixamo mocap deferred to Neil Adobe-ID session.
- Lighting/grade: bible blue-hour teal-charcoal/amber (hemi/dir/fog/bg values, sky dome amber break over sea, DOM soft-light grade+vignette+grain, lamp halo/pool/wet streak merged glow, glossy puddles, hero warm glow), day/night retained, liberation grey->colour per area retained + FREED stamp/gold wave ring/UI freed theme, streets dry/glow warms as lib rises.
- Environment merged 1 mesh: postbox/phone box/bus shelter/benches/bollards/bins/hedges, groynes/foam/driftwood/beach-hut detail, Hastings Pier silhouette+lights, street-name plates, Bottle Alley arch. Figure LOD: limbs <26m, body silhouette to 52m, hidden beyond (logic untouched).
- Audio grafted (AUDIO_DESIGN.md): CBAudio procedural, init on start tap only, guarded; liberation/combat/rain/area/day-night state 5Hz, liberation sting, class attack SFX, potion, silence hit/expired cues. Grey filed -> freed lived-in.
- Tested headless Chromium 740x360/915x412/portrait, zero page errors: menu/class x4/grey street/combat/beach/colour-return/dusk+night screenshots shot-v21-*.png; full quest chain Dot's Bell->Form 27B->The Queue (Dot recruited, both artefacts, parade/junction/square liberation targets=1), sandbox smash/place/blocked/remove/repair/station, silence 0 HP damage (170->180 potion heal), sk2/sk3 locked, atk/sk1 free, potion cleanse, telegraph forced, all 4 classes kit-swap verified, audio state verified. Measured calls/tris: grey spawn 62/107k, combat 58/106k, beach+colour 34/103k, 915 spawn 64/105k, night 61/105k (base v20 menu was 96 calls/87k; spawn/915 marginally over 60-call ledger, tris inside 150k). Headless 1-2fps SwiftShader smoke only, not phone promise; honest ceiling high-end mobile cinematic stylised-real, NOT AAA. Phone verdict pending Neil.
- Deferred: MPFB/Mixamo body+mocap, CC0 PBR cell swap A/B, true per-area grade mask (global grade follows strongest freed area; in-world per-area colour is base system), escort/helper AI, Act I zones, hosting (needs Neil approval).

## v22 Wide Streets (2026-12-30)
- File: `slice/Crusade_Britain_v22_WideStreets.html` (overlay `slice/v22-streets-overlay.js` on v21, base untouched), £0, not hosted.
- Wider streets to modelling spec: Norman 12.0m total (7.6 road + 2.2 pavements), London 15.1m, Grand Parade wide carriageway + promenade, kerbs, markings, zebras/dropped kerbs, drains/manholes, Warrior Square paths, beach steps.
- Gap fixes feasible now: closer camera, hero lit, continuous surfaces kill chequer, textured/curtained windows, visible rain, beach/shingle, HUD declutter (debug hidden), bottom-centre dock phone/bag/quests/minimap, in-game phone overlay, minimap toggle persisted, menu flat-cap long-coat hero graphic (original), true-metre hero scale.
- Deferred: MPFB body, Mixamo mocap, CC0 PBR swap.
- Test: headless 740x360 boot/menu/street/phone/minimap/silence, zero errors, ~52 calls/115k tris; earlier full quest/sandbox regression on v22 pre-HUD build passed sandbox + quest chain in progress (headless slow). Phone verdict pending.

## v23 Beacon Phone (2026-12-30) — ON HOLD per Neil
- File: `slice/Crusade_Britain_v23_BeaconPhone.html` (758,620 bytes, single self-contained, base v22 untouched, £0, not hosted). Overlays: `slice/v23-phone-overlay.js`, `slice/v23-extras-overlay.js`; test `slice/test-v23.mjs`.
- Neil directive from v22 phone screenshot: Beacon Phone tab now a realistic mobile handset — rounded bezel/side buttons, notch + camera lens, status bar (real clock, signal bars, battery = HP%), Beacon/St Leonards wallpaper (sea, pier silhouette, beacon light), home-screen app grid (Quests/Bag/Map/Helpers/Class/Build/Settings/Save/Pause), notification card, back/home-bar/close + swipe-down, Esc/P/B/Q keys. Dock 📱🎒📜 rebind to handset home/bag/quests; minimap toggle in Settings + Map app (persisted cb22-minimap).
- Phone liberates: grey area = No signal / Mandate interference + grey wallpaper; freed area = Beacon 4G, amber wallpaper, FREED area stamp, liberation notification.
- Single pause owner: world snapshot-frozen (hero/enemies pos+HP+silence) while phone open; dim backdrop blocks game touches.
- Folded in: modern generic vehicles (crossover SUV, EV flush nose + green plate, police Battenburg estate + LED bar, tall SUV, hatch, delivery scooter + top box, e-bikes; no badges — MODERN_VEHICLES.md) and NPC cutscene wrapper (letterbox bars, portrait, 3 choices incl. flavour aside, fade back; canon dialogue unchanged — NPC_CUTSCENE.md).
- Tested headless Chromium 740×360 (first full run): phone home grey/No signal, 9 apps, freeze held hero pos+HP, quests/bag/settings/pause screens, minimap toggle via settings persisted, back/close nav, sandbox smash/place/blocked, full quest chain (3 done, both artefacts, Dot recruited), silence HP 180→180 sk2 locked potion cleanse, 44 calls/116k tris, zero page errors; screenshots shot-v23-740-phone-*.png, shot-v23-915-phone.png, portrait gate. Freed-signal check inconclusive in that run (liberation amount still rising under slow headless); vehicles/cutscene screenshots pending — second test run stopped when Neil put project on hold. Phone verdict pending Neil.

## Resume + v23 verification + v24 prep (2026-12-30)
- Neil lifted hold, praised team, ordered push hard top-end graphics/gameplay/motions. £0, nothing hosted (live remains v20).
- v23 QA rerun complete (test-v23.mjs extended, game file untouched 759,125 bytes): freed-signal phone captured (Beacon 4G, GRAND PARADE · FREED, 4/4 bars), modern vehicles captured (crossover, police Battenburg estate clearest, e-bikes), NPC cutscene captured (Dot Dover letterbox, 3 choices). Full quest chain 13 steps, both artefacts, Dot recruited; silence hp 172→172 sk2 locked potion cleanse; sandbox place/blocked; phone freeze/apps/minimap toggle; 915 + portrait gate; zero page errors. Perf 37–58 calls, ~113–125k tris typical.
- Known notes: liberation ramp frame-rate dependent (headless ~1fps needed 92s to amount>0.9; ~1.3s at 60fps, ~5s at 10fps — fix candidate); phone status-bar net label/signal partly clipped by notch (CSS nudge needed); vehicles boxy from high camera; cutscene portrait flat SVG, HUD visible behind letterbox.
- v24 prep docs: V24_ACT1_ZONES.md (5 core + 2 optional zones, first build Hastings Old Town & Stade), V24_HELPER_AI.md + slice/v24-helper-ai-overlay.js prototype (Dot follow/escort/fight, Queue walk-out, heckler telegraph, separation, motion pass), V24_ROUNDED_BODY_PREP.md + V24_MOTION_ANIMATION_PREP.md + slice/v24-assets/ (Breakwater 8,936 tris + NPC 4,900 tris glTF prototypes, 22-bone Mixamo-named rig, 18 procedural motion clips, contact sheet; mocap still needs Neil free Adobe ID session).
- HUD icons pass approved by Neil (Kenney CC0 Help, game-icons CC BY recoloured credit Settings, CSS ghost HP/cooldown/button states, ≤75KB inline SVG) — in progress as v24 overlay.

## v24 Graft + Hybrid Signal Beacon + AI stack (2026-12-30)
- File: `slice/Crusade_Britain_v24_Graft.html` (857,782 bytes approx, single self-contained, base v23 untouched md5 78eb804c8a3b75dfdbf7204f476ff445, £0, not hosted; live remains v20). Nox head developer: proposals challenged on evidence, best result wins, idle help busy.
- Grafted helper AI (`slice/v24-helper-ai-overlay.js`): Dot station/follow/escort/fight oar, Queue real walk-out escort (4 wake/2 seated grey), heckler telegraph replaces hitscan, enemy separation. Queue gate blocks teleport-completion — test now escorts file bandstand->promenade, arrived head z=44.51.
- Grafted HUD icons (`slice/v24-hud-icons-overlay.js`, 41 icons, 38,447B paths): dock phone/bag/quests/map/build, class skill icons, ghost HP, cooldown sweep, silence lock sk2-3 only atk/sk1 force-enabled, Settings credit (Lorc/Delapouite CC BY + Kenney CC0) injected into Beacon Phone settings, Help glyphs. Head-dev fixes after screenshot challenge: dock label overlap + skill buttons displaced by overlay CSS (specificity/position), duplicate SHIELD label from core cd span.
- Fixes: phone notch narrowed 44%->32% + status padding/ellipsis; liberation frame-rate independent (raw-dt exponential rate 0.55, cap 0.5s) — headless parade amount 0.916 in 6s/9 frames vs 92s before.
- Rounded/motion feasible: smooth-shaded hero, procedural bob/lean/lunge, 18 clip names exposed; glTF body NOT embedded (no GLTFLoader in tree-shaken Three bundle — QA challenge; CPU-skin hero is next gated step, procedural route retained). Vehicles less boxy: rounded glasshouse + tapered nose/tail shells, 136 parts 1 merged call.
- Hybrid Signal Beacon proof (Neil approved): ancient Flame in modern signal-mast housing (cabinet, mast, antenna panels, dish) Street Node on Norman Road pavement (-50,-21), tiers Street Node proof-online -> Town Beacon (Warrior Square) locked -> Great Beacon (London) locked; phone signal follows liberation. Screenshot shot-v24-740-beacon-node.png (flame/cabinet visible, mast subtle).
- AI stack (`slice/v24-ai-stack-overlay.js`, CB24AI): behaviour-tree selector/sequence + utility (Dot fight/follow/station/escort), AI Director pacing calm/build/peak/relief + attack tokens 1-3 (mercy 1 at low HP, pacing only, silence untouched), street-graph A* 16 nodes (Broken House->Dot stall route verified), seeded dressing (seed 20261230, 24 parts 1 mesh), animation blending idle/walk/run weights, QA bot hooks (goto/routeTo/scenario/simulate), dynamic quality governor (frame EMA + calls/tris, high/med/low, Low FX at low). Decision tick 10Hz, measured tick EMA 0.004-0.097ms headless (<=1.5ms budget).
- Tests: `slice/test-v24.mjs` full regression exit 0, ERRORS none — phone grey/freed, freeze, apps, minimap toggle, liberation, sandbox, quest chain 3 done + artefacts + Dot recruited, silence HP180->180 sk2 locked potion cleanse, vehicles, cutscene 3 choices, 915 + portrait. Perf typical 42-56 calls, ~120-125k tris (first-frame spawn spike 60-61 calls/184-186k before culling — flagged). `slice/test-v24-proof.mjs` beacon/HUD/settings-credit/AI-stack exit 0 ERRORS none. Headless FPS SwiftShader only; Neil phone verdict pending.
- Head-dev challenge fixes after team reports: heckler ring resized to honest 1.45m hit radius (pulse never below true radius), F key Dot-toggle no longer double-fires smash, core heckle suppression kept alive while dialogue/phone paused, AI attack tokens corrected to enemy `atk` field, Beacon signal mirrors current-area CB23.area() not max liberation. Proof rerun exit 0 ERRORS none, AI tick EMA 0.007ms.

## No-Adobe mocap bake-off (2026-12-30)
- Neil: skip Adobe, bake-off alternatives. Verdict: `slice/mocap-bakeoff/BAKEOFF_VERDICT.md`; proof script `bakeoff_retarget.py`, contact sheets `bakeoff_contact_sheet.png` + `bakeoff_bvh_sticks.png`. £0, no account, game build untouched, nothing hosted.
- Mesh2Motion WINNER immediate: 22 CC0 clips downloaded direct (250-clip manifest), exact 66->22 bone map, world-delta retarget proof on Breakwater body (walk min-y +0.019..+0.032, slash reads strongly; zombie floats +0.065..+0.182 pending pelvis-Y). Ship only non-Quaternius-tagged clips until licence re-verified.
- 100STYLE WINNER gait variety: Neutral/Proud/Zombie BVH from official Zenodo (CRC-verified, CC BY 4.0), easiest BVH retarget (23 joints, merge chest = 22). ACCAD swagger/quickwalk/sprint CC BY 3.0 supplement; CMU walk/punch-kick/zombie via mirror (commercial OK, no raw resale, NSF credit; re-verify before paid release).
- KayKit blocked honestly: itch name-your-price flow, no direct URL, no bypass; needs one manual £0 click-through. Procedural 18 clips remain timing authority (silence/defib/kneel/bell authored); replacement rule = pass gates + beat procedural >=8/100.
- Next: bake Mesh2Motion batch + 100STYLE gaits into shared animation library, phone motion gate 740x360. Do not publish raw bvh/ folder.

## v25 Animation (2026-12-30)
- File: slice/Crusade_Britain_v25_Animation.html (base v24 untouched, £0, not hosted)
- Shared animation library baked: 17 clips Mesh2Motion CC0 non-Quaternius + 100STYLE CC BY gaits, pelvis-Y fix, mechanics trims, gates pass (slice/v25-assets/)
- CPU-skinned rounded hero spec V25_SKINNED_HERO.md; v25 integrates library player, hero bob/lean from clip hips, gait assignments, CB25 hooks, credits. Full glTF CPU vertex skinning next gated step (packer design ready).
- QA plan V25_QA_PLAN.md; headless 740x360 boot/library/silence zero errors, screenshot shot-v25-740-motion.png. Phone motion gate pending Neil.

## v26 Framework proof (2026-12-30)
- File: slice/Crusade_Britain_v26_Framework.html (base v25 untouched, £0, NOT hosted). Neil: open districts + Stronghold instances + Beacon Phone finder.
- Overlays: v26-systems-overlay.js (CC0 Phase A ?tex=cc0 procedural proof swap, provenance register, human physics phase1 shadow controller, Potato-Ultra tiers), v26-world-overlay.js (resistance trust/chalk/armband, corner-shop interior), v26-stronghold-overlay.js (Rota finder, Bandstand Vaults, Signal Relay + Form 27B puzzles, boss, artefact evidence), v26-facade.js (CB26 hooks, phone Rota tile, potato far-figure cull).
- Honest limits: no real CC0 scans downloaded yet (proof swap only, registerReal gate); physics shadow/non-invasive; shop/stronghold DOM pocket-room/instance overlays, not 3D interiors; boss name Vault Registrar provisional; co-op scaling maths only.
- QA: slice/test-v26.mjs full run 95 PASS / 8 FAIL / ERRORS none before integration fixes; after fixes boot/finder/stronghold/tiers subset 32 PASS / 2 FAIL (potato ledger 55 calls/124k tris vs 40/60k budget — merged-mesh LOD decimation still needed), ERRORS none. Quests/sandbox/silence/tex/viewports passed in full run. Screenshots shot-v26-*.png. Neil phone verdict pending.
