# Proposals for Neil (CB Graphics HUD)

1. **Caption queue and triggers.** Not for implementation by HUD. Gameplay does not call `CB66.bark` or `CB66.bossIntro` in v67. CB Developer Quests owns the trigger and shared-queue proposal. HUD only needs the caption element to keep the position and z-index in `V68_HUD_LAYOUT_SPEC.md` §1.4.
2. **Gender choice in character creation.** Belongs to CB Graphics Characters (and Loading for the create-screen layout). Not a HUD item.
3. **Menu subtitle "v24 · GRAFT".** Dropped: v67 already shows "v67 · HUDTidy".
4. **Floating buttons.** If the right-edge 2×2 cannot fit at 640×360, fold Packs, History+, Town Hall, 1066 and the Old Town buttons into Beacon Phone tiles. Needs Neil.
5. **HUD coverage.** Even after removals, coverage stays far above 15% (estimate in spec §8). A lighter HUD needs Neil's decision.
6. **Mantis green loading tag.** Brand exception to the muted palette; see `LOADING_CONCEPT_HANDOFF.md`. Needs Neil's go.
7. **`#buildBtn`.** proto3 hid it because the dock has BUILD. Keep or remove needs a decision.
8. **HUD skin tokens.** Proposal in spec §10.
