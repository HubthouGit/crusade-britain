# Portrait & Dialogue Visual Pass — Notes Only

**Author:** CB Graphics World (reporting to CB Graphics)
**Status:** Audit notes only — **no new art or likenesses created**. Any new character likenesses require Neil's explicit approval.
**Constraints:** £0, CC0/CC BY or procedural SVG only, no real-person likenesses/IP, canon locked.

---

## 1. Current Implementation in v66

### A. Legacy Cutscene Overlay (`#cut23` / `#cutFace`, lines 6295–6318)
- **What exists:** A single hard-coded inline SVG (`viewBox="0 0 220 360"`) positioned at `left: 4%; bottom: 0; height: 96%` beside `#cutBox` (`left: 34%; right: 4%`).
- **Visual content:** A flat geometric bust (dark coat, collared shirt, tan circle head, two dot eyes, curved mouth, peaked cap, gold badge/medallion on chest).
- **Issues spotted:**
  1. **Static single figure:** The exact same SVG renders regardless of who is speaking in `#cutWho`.
  2. **Phone-size readability (800×360 / 844×390 landscape):** At `height: 96%` of `#cutStage` (which is `78%` of viewport height ≈ 280 px), the SVG scales to ~165×270 px on the left third. The silhouette reads clearly, but facial detail (small dot eyes, thin stroke mouth) is flat and placeholder-like, and on narrow landscape phones (`width <= 640 px`) `left: 4%` to `left: 34%` can crowd the dialogue box.
  3. **Grey-to-colour consistency:** `#cutFace` uses fixed warm colours (skin `#a87e5e`, gold badge `#ffd27a`, warm amber radial glow in `#cutStage`) even when the conversation takes place in an unfreed grey district. It never reflects the area's liberation state.

### B. Active Dialogue System (`CBDialogue`, `render()` around lines 26940–26975)
- **What exists:** `CBDialogue` renders a clean dark card (`rgba(20,24,32,.95)`, gold speaker label `#e8b34b`, `19px` text, `52px` choice buttons).
- **Portrait status:** **`CBDialogue.render()` draws no portrait at all** — text-only card with speaker name and dialogue text. (The v23 cutscene comment at line 26892 confirms `CB23Cutscene` only polls legacy `#qdlg` and does not wrap `CBDialogue` scenes.)

---

## 2. Non-Likeness Options (For Neil / CB Graphics to Pick)

All options below are **£0**, procedural inline SVG (zero external files, zero likeness/IP risk), and keep `CBDialogue` fast and readable on phone screens:

1. **Option A — Role Emblem / District Crest Badges (lowest risk, fastest):**
   - Replace/augment the speaker header in `CBDialogue.render()` with a compact `40×40 px` crisp inline SVG **role emblem** (e.g., crossed oar/anchor for Dot at the Stade, bell/lantern for St Leonards neighbours, clipboard/stamp silhouette for Mandate officials, shield/bat crest for the hero).
   - **Pros:** Zero likeness risk, instant readability at phone size, zero crowding of dialogue text, trivial to tint cool-grey in unfreed areas and warm gold in freed areas.

2. **Option B — Abstract Silhouette Busts + Role Prop (midway):**
   - Keep the `#cutFace`-style bust language (no facial likenesses: clean shadowed silhouette or visor/hat/collar + one identifying prop like a wool cap, hi-vis vest, or clipboard) rendered inside a `56×56 px` circular frame in `CBDialogue`.
   - **Pros:** Gives human warmth without needing facial art or likeness approval; pairs cleanly with a CSS `filter: saturate(...)` tied to the current area's liberation `amount`.

3. **Option C — Keep `CBDialogue` Text-Only + Polish `#cutFace` Frame:**
   - Leave `CBDialogue` text-only for maximum text legibility on small phones, and simply tint `#cutStage` / `#cutFace` with the current area's liberation saturation so legacy `#qdlg` cutscenes match the grey/colour world state.

**Recommendation:** Option A (compact `40×40` procedural role emblems in `CBDialogue`, tinted by local area liberation) is the strongest £0, zero-likeness, phone-readable choice. If Neil wants expressive character portraits later, those need a dedicated likeness/style sign-off from Neil first.
