# Graphics swarm — stop-order handoff index (2026-12-30, ~15:35)
v66/v67 untouched. v67 frozen (Tester PASS WITH RISKS). All below targets v68. reference phone phone check pending on everything.

## Ready for v68 (queued by CB Developer)
- World liberation fix + junction trim: world/v67-rebase/cb_world_patch_v67.diff (copy: cb_world_patch_on_v67.html). Chip-label hunk dropped (v67 already fixed).
- Icons v1 (only if in-game test passes): /workspace/cb-icons/patches/cb_icons_v1.js + cb_icons_v1_apply.md + preview.png. Ignore scratch/*INCOMPLETE_STOPPED*.
- HUD layout spec incl. bottom-centre caption vs #cb24bark/#cb29panel: hud/V68_HUD_LAYOUT_SPEC.md (sent to CB Developer 15:38; right edge + 640x360 left column not yet measured). Portrait-gate leak (#rotate z-index 10050) is owned by HUD's spec — ignore the duplicate in Loading's SPEC_FrontDoor.

## Specs / proposals (unverified unless noted; some need Neil)
- Style direction (locked): STYLE_DIRECTION.md · Lanes: LANES_GRAPHICS.md · Backlog: v66-baseline/BACKLOG.md · QA: v66-baseline/GRAPHICS_QA_V66.md
- World texture retune: world/style/STATUS_SPEC.md (+cb_world_style.diff, unverified)
- Lighting: lighting/LIGHTING_SPEC_v68.md (provisional; readWorld max-area flag — lead rec: grade by weather/time only, liberation warmth per area)
- VFX liberation feel: vfx/Liberation_Feel_Proposal_B6.md, vfx/Handover_Notes_for_CB_Graphics_Lighting.md; audit /workspace/cb-vfx/VFX_Audit_v67.md
- Loading/front door: loading/SPEC_FrontDoor_for_v68.md, FRONT_DOOR_AUDIT_v67.md (snippets unverified)
- MiniMap: minimap/MINIMAP_SPEC_v68.md (footprint table needs HUD sign-off)
- Props: props/PLAN.md, PROPS_AUDIT_v67.md, KIT_LIST.md
- Biomes: /workspace/cb-biomes/PREFAB_SPECS_WAVE1.md (61 prefabs)
- Characters: characters/PORTRAIT_BRIEF_backlog7.md, CREATE_FIGURES_BRIEF.md, CHARACTER_AUDIT_v67.md
- Female: female/FEMALE_KIT_BRIEFS.md
- Icons audit: /workspace/cb-icons/ICON_AUDIT_v67.md, ICON_PLAN.md

## Neil decisions
Drawing approval for figures/portraits · gender choice & creation-in-opening-scene vs menu · flat cap Breakwater-only vs all male · liberation feel package + colour floor · loading mantis tag vs palette-only, progress bar colour · Union Jack vs paper title · camera/hero size (iso vs 3D) · final HUD layout.
