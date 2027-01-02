# PROPOSAL — Talk Screen fit audit, Crusade Britain v67

**PROPOSAL — proposal, canon locked.** For Neil, via CB Narrative. This replaces the broader first-pass audit in response to the revised scope in `/workspace/cb-producer/LANES_WAVE1.md`. It covers existing dialogue fit only. Verbatim splits are the primary proposal; trims are fallback only. All remain proposals; canon dialogue remains unchanged unless Neil approves. No HTML was edited. £0.

Source: `/workspace/cb-repo/game/Crusade_Britain_v67_HUDTidy.html`. All line numbers below refer to that file.

## Split Proposals

**PROPOSAL — proposal, canon locked.** Splitting is now the primary proposal. This is Q2 in `/workspace/cb-narrative/TALK_SCREEN_STRUCTURE.md` and is still waiting on Neil. The previous trims are retained below as fallback only.

**14 flagged Talk Screen lines are split, from 14 screens to 38 consecutive screens:** all 13 quest lines and the generic legacy aside. The union includes every over-90-character quest line and every line that exceeded two wrapped lines at any of the three viewports. Two further staged Hastings lines, flagged secondarily in the original audit, are also split: **2 screens to 6**. Including those gives **16 lines, 16 → 44 screens**.

All chunks preserve the original words and punctuation; joining the chunks of a line with single spaces reproduces that original exactly. No hero reply was flagged. The applicable limits remain 90 characters for NPC lines and 64 for hero replies; narration is held to the 90-character limit. These are the portrait-safe splits, so some lines use more screens than a split that only meets the 90-character limit would need.

Each chunk below shows **[characters] · wrapped lines at 740×360, 915×412, 390×844**. Each measurement is **CBDialogue/legacy**. Every chunk was remeasured in headless desktop Chrome on v67. Actual wrapping was used as the deciding check because the character budgets (about 67 for CBDialogue and 63 for legacy dialogue in portrait) are approximate.

- **740×360 and 915×412:** 0 chunks exceed two wrapped lines in either renderer.
- **390×844:** **1 chunk** still exceeds two wrapped lines: line 4540. None of the secondary Hastings chunks fail.

### Flag for Neil — proposal, canon locked

**4540**, first chunk: "That official at the London Road junction keeps stamping orders nobody reads." [77]. It fits within 90 characters and fits in two or fewer wrapped lines at both landscape sizes, but takes **3 wrapped lines in both renderers at 390×844**. It is a single sentence with no punctuation or natural clause boundary inside it. The wording is unchanged. Neil can accept three portrait lines for this chunk or decide otherwise. The other two chunks of this line fit.

The same measured-versus-approximate distinction works in the other direction: 4543 has a 67-character chunk and 6331 has a 66-character chunk, and both fit in two portrait lines. Other measured examples also show why character count alone is insufficient: 4557's 64-character combination takes three legacy portrait lines.

### Primary splits — proposal, canon locked

Every row is a **proposal, canon locked**.

| Source | Original [chars] | Consecutive screens — proposal, canon locked |
|---|---|---|
| 4529 — Dot | You took up Mags Rye's fire, then. Nobody anointed you, love. You volunteered. That matters. [92] | **Screen 1:** You took up Mags Rye's fire, then. Nobody anointed you, love. [61] · 1/1, 1/1, 2/2<br>**Screen 2:** You volunteered. That matters. [30] · 1/1, 1/1, 1/1 |
| 4530 — Dot | Bell's been silent since the fog, love. My husband's boat bell is still down by Bottle Alley, east along the prom, past the groynes. The Compliant queue for a ferry that isn't coming. Bring it back and I'll ring this street awake. [230] | **Screen 1:** Bell's been silent since the fog, love. [39] · 1/1, 1/1, 1/2<br>**Screen 2:** My husband's boat bell is still down by Bottle Alley, [53] · 1/1, 1/1, 2/2<br>**Screen 3:** east along the prom, past the groynes. [38] · 1/1, 1/1, 2/2<br>**Screen 4:** The Compliant queue for a ferry that isn't coming. [50] · 1/1, 1/1, 2/2<br>**Screen 5:** Bring it back and I'll ring this street awake. [46] · 1/1, 1/1, 2/2 |
| 4532 — Narration | The bell is cold, green with salt, heavier than it looks. Somebody kept it polished. Somebody always does. [106] | **Screen 1:** The bell is cold, green with salt, heavier than it looks. [57] · 1/1, 1/1, 2/2<br>**Screen 2:** Somebody kept it polished. Somebody always does. [48] · 1/1, 1/1, 2/2 |
| 4534 — Dot | There she is. Listen — that's not a warning. That's a street remembering it's alive. [84] | **Screen 1:** There she is. Listen — that's not a warning. [44] · 1/1, 1/1, 2/2<br>**Screen 2:** That's a street remembering it's alive. [39] · 1/1, 1/1, 2/2 |
| 4535 — Dot | I'll settle here by the prom. Fishing, cooking, and a boat when you're ready. One street restored, love. [104] | **Screen 1:** I'll settle here by the prom. [29] · 1/1, 1/1, 1/1<br>**Screen 2:** Fishing, cooking, and a boat when you're ready. [47] · 1/1, 1/1, 2/2<br>**Screen 3:** One street restored, love. [26] · 1/1, 1/1, 1/1 |
| 4540 — Dot | That official at the London Road junction keeps stamping orders nobody reads. Go and talk to him. Not fight — talk. Watch what paperwork does to a man. [151] | **Screen 1:** That official at the London Road junction keeps stamping orders nobody reads. [77] · 2/1, 1/1, 3/3<br>**Screen 2:** Go and talk to him. Not fight — talk. [37] · 1/1, 1/1, 2/2<br>**Screen 3:** Watch what paperwork does to a man. [35] · 1/1, 1/1, 2/2 |
| 4542 — Official | Form 27B: Application to Resist. Section four. Subsection — oh. Oh no. I wrote this. I wrote all of it. [103] | **Screen 1:** Form 27B: Application to Resist. Section four. [46] · 1/1, 1/1, 2/2<br>**Screen 2:** Subsection — oh. Oh no. I wrote this. I wrote all of it. [56] · 1/1, 1/1, 2/2 |
| 4543 — Official | If I stamp it, it becomes lawful. If it becomes lawful, I become... Take it. Take it before I file myself. [106] | **Screen 1:** If I stamp it, it becomes lawful. If it becomes lawful, I become... [67] · 1/1, 1/1, 2/2<br>**Screen 2:** Take it. Take it before I file myself. [38] · 1/1, 1/1, 1/2 |
| 4545 — Narration | The stamp comes down like a small thunderclap. Somewhere, a filing cabinet gives up. [84] | **Screen 1:** The stamp comes down like a small thunderclap. [46] · 1/1, 1/1, 2/2<br>**Screen 2:** Somewhere, a filing cabinet gives up. [37] · 1/1, 1/1, 2/2 |
| 4547 — Dot | He defected from his own paperwork. First one. Won't be the last — remember that when they look like monsters. Some of them are just tired. [139] | **Screen 1:** He defected from his own paperwork. First one. [46] · 1/1, 1/1, 2/2<br>**Screen 2:** Won't be the last — [19] · 1/1, 1/1, 1/1<br>**Screen 3:** remember that when they look like monsters. [43] · 1/1, 1/1, 2/2<br>**Screen 4:** Some of them are just tired. [28] · 1/1, 1/1, 1/1 |
| 4552 — Dot | Warrior Square. The Compliant are queuing at the bandstand for nothing, in the rain, forever. No fighting, love. Light the braziers and walk them out of the fog. [161] | **Screen 1:** Warrior Square. [15] · 1/1, 1/1, 1/1<br>**Screen 2:** The Compliant are queuing at the bandstand for nothing, [55] · 1/1, 1/1, 2/2<br>**Screen 3:** in the rain, forever. No fighting, love. [40] · 1/1, 1/1, 2/2<br>**Screen 4:** Light the braziers and walk them out of the fog. [48] · 1/1, 1/1, 2/2 |
| 4557 — Narration | One by one they step out of the queue. Some wake up. Some don't. You walk with all of them anyway. [98] | **Screen 1:** One by one they step out of the queue. [38] · 1/1, 1/1, 2/2<br>**Screen 2:** Some wake up. Some don't. You walk with all of them anyway. [59] · 1/1, 1/1, 2/2 |
| 4559 — Dot | Colour's coming back to the Square. Next place will still be grey — that's the job, love. One street, then the next. Kettle's on. [129] | **Screen 1:** Colour's coming back to the Square. [35] · 1/1, 1/1, 2/2<br>**Screen 2:** Next place will still be grey — that's the job, love. [53] · 1/1, 1/1, 2/2<br>**Screen 3:** One street, then the next. Kettle's on. [39] · 1/1, 1/1, 2/2 |
| 6331 — Generic aside | Grey streets speak in forms, love. Freed ones speak in neighbours. You're bringing the neighbours back. [103] | **Screen 1:** Grey streets speak in forms, love. Freed ones speak in neighbours. [66] · 1/1, 1/1, 2/2<br>**Screen 2:** You're bringing the neighbours back. [36] · 1/1, 1/1, 2/2 |

### Secondary Hastings data — proposal, canon locked

These staged lines are not currently displayed by either Talk Screen renderer.

| Source | Original [chars] | Consecutive screens — proposal, canon locked |
|---|---|---|
| 15683 — Dot (Hastings data) | Seventy-one years, lifeboat crew, and I'm holding a door with a paddle. Britain didn't fall, love. It was filed. [112] | **Screen 1:** Seventy-one years, lifeboat crew, [33] · 1/1, 1/1, 1/1<br>**Screen 2:** and I'm holding a door with a paddle. [37] · 1/1, 1/1, 2/2<br>**Screen 3:** Britain didn't fall, love. It was filed. [40] · 1/1, 1/1, 1/2 |
| 15717 — Dot (Hastings data) | Ferry requisitioned, harbour closed — dated before the fog, love. Before. They'd already decided we'd stay put. [111] | **Screen 1:** Ferry requisitioned, harbour closed — [37] · 1/1, 1/1, 2/2<br>**Screen 2:** dated before the fog, love. Before. [35] · 1/1, 1/1, 1/2<br>**Screen 3:** They'd already decided we'd stay put. [37] · 1/1, 1/1, 2/2 |

## 1. Result

- **Physical clipping: 0 of 64** currently displayed Talk Screen lines at each of the three viewports. Neither renderer truncates text with ellipsis or a line clamp; boxes grow and text wraps.
- **More than the documented 2 wrapped lines:** 2 lines at 740×360, 1 at 915×412, and 14 at 390×844, as currently displayed.
- All 50 lines stored in the seven `CBDialogue` scenes stay within 2 wrapped lines at all three sizes.
- 11 of the 13 quest lines exceed the **90-character** limit enforced by `CBDialogue`, even where they visually fit in two landscape lines.

The 64 audited lines are: 50 stored lines in `CBDialogue.SCENES` (26753–26812; 14 openings, 18 hero choices, 18 reactions); 13 quest lines in `QUESTS` (4526–4562); and the generic aside in the legacy wrapper (6331). Normal quest play still uses the legacy `QUESTS` → `#qdlg` → `CB23Cutscene` path. `CBDialogue` is available through the CB61 API and test links (27422–27424). Two long Hastings lines are included as a secondary check because that data is staged outside these two Talk Screen renderers.

## 2. Layout and character budgets

### CSS

| Renderer | Width | Font | Line and overflow rules |
|---|---|---|---|
| `CBDialogue` `#cb-dialogue`, 26949–26972 | Viewport minus 36 px outer padding, 32 px panel padding and 2 px border: **viewport − 70 px**. | 19 px system-ui, line-height 1.4 (26.6 px). Choice buttons 17 px. | No CSS maximum line count, fixed height or truncation. Bottom-aligned fixed overlay; overflow is visible. |
| Legacy `CB23Cutscene` `#cutBox` / `#cutText`, 6293–6304 | Box is 62% of viewport (left 34%, right 4%), minus 28 px padding and 2 px rendered border. It sits inside a stage occupying the middle 78% of the height. | 13.5 px Georgia when height ≤400 px; otherwise 15.5 px. Line-height 1.45. | No CSS maximum line count or truncation. Box grows upwards. |

Documented guidance: `docs/NPC_CUTSCENE.md:192–194` gives one dialogue line at a time, about 90 characters, maximum **2 wrapped lines**. The built validator allows 90 characters for NPC lines and reactions and 64 for hero choices (26845, 26863, 26865). `NPC_CUTSCENE.md:220–221` instead describes choices as one line and ≤48 characters. `V19_QUEST_SPEC.md:33–35` gives about 75 characters for quest bubbles.

### Method

Loaded v67 in desktop headless Chrome with network requests blocked, played every `CBDialogue` scene and choice, and put the legacy lines into the legacy wrapper. Average character width was measured across the combined audited text: **8.685 px** for 19 px system-ui, **5.341 px** for 13.5 px Georgia and **6.133 px** for 15.5 px Georgia. Fontconfig resolved these to Noto Sans and Gelasio.

The budget table gives the median number of characters that wrapped into two lines when successive word sequences from this corpus were placed in the renderer; the range is in brackets. The underlying HTML dialogue box `#qdlg` is hidden while the legacy wrapper is active, so it is not counted separately.

| Viewport | Renderer | Usable text width | Approx. characters per line | Approx. characters in 2 lines | Vertical room before leaving the screen |
|---|---|---:|---:|---:|---|
| **740×360** | CBDialogue | 670 px | 73 | **148** (131–159) | 8 lines; 7 to stay below the Skip button |
| 740×360 | Legacy CB23 | 429 px | 77 | **155** (145–163) | 7 lines; 5 within the central stage |
| **915×412** | CBDialogue | 845 px | 93 | **188** (168–202) | 10 lines; 9 to stay below the Skip button |
| 915×412 | Legacy CB23 | 537 px | 84 | **169** (156–178) | 7 lines; 5 within the central stage |
| **390×844** | CBDialogue | 320 px | 33 | **67** (53–78) | 26 lines; 25 to stay below the Skip button |
| 390×844 | Legacy CB23 | 212 px | 31 | **63** (53–72) | 23 lines; 19 within the central stage |

Legacy text holds slightly more characters than its width alone suggests because its font is smaller. 915×412 uses the larger legacy font because the 13.5 px media query stops at 400 px height.

**Recommended working budget (PROPOSAL):** keep the existing documented **90-character NPC / 64-character hero** limits in landscape. If the Talk Screen must also support 390×844 portrait, use about **53–60 characters** for two portrait lines, or allow more wrapped lines there. These are measured desktop estimates; reference phone fonts and text scaling may differ.

Hero choice buttons have the same usable text width as CBDialogue paragraphs, at 17 px. At 390×844, **2 of 18** choice buttons wrap to two lines; all are one line in both landscape sizes. The buttons grow to fit and all remain on screen.

### Portrait behaviour

The game is landscape-only. At 390×844 the rotate prompt is displayed (`#rotate`, z-index 20). The legacy wrapper is z-index 15, so the rotate prompt covers it. `CBDialogue` is z-index **9999**, and in the test it appeared above the rotate prompt. Portrait layout is the responsibility of CB Graphics HUD; this observation is for that lane and CB Producer. No layout change is proposed here beyond asking which portrait rule applies.

## 3. Overflow counts

| Viewport | Physically clipped or off-screen, of 64 | More than 2 wrapped lines, current display | Affected lines | If the 14 legacy lines were shown in CBDialogue: more than 2 lines |
|---|---:|---:|---|---:|
| 740×360 | 0 | **2** | 4530, 4552 | 3 (4530, 4552, 4540) |
| 915×412 | 0 | **1** | 4530 | 1 (4530) |
| 390×844 | 0 | **14** | All 13 quest lines and the generic aside | 14 |

The 390×844 legacy lines are covered by the rotate prompt during normal use. No current line is truncated mid-text.

Separately from visual wrapping: 11 of 13 quest lines, the generic aside, and the two secondary Hastings lines exceed 90 characters. The remaining two quest lines (4534, 4545) are 84 characters each.

## 4. Legacy quest lines

Bold numbers exceed two wrapped lines. The last column is a simulation using the CBDialogue text style only; the original long strings would be rejected by its 90-character validator.

| Source line | Existing text | Chars | Legacy 740×360 | Legacy 915×412 | Legacy 390×844 | CBDialogue style 740 / 915 / 390 |
|---|---|---:|---:|---:|---:|---|
| 4529 | Dot: You took up Mags Rye's fire, then. Nobody anointed you, love. You volunteered. That matters. | 92 | 2 | 2 | **3** | 2 / 1 / **3** |
| 4530 | Dot: Bell's been silent since the fog, love. My husband's boat bell is still down by Bottle Alley, east along the prom, past the groynes. The Compliant queue for a ferry that isn't coming. Bring it back and I'll ring this street awake. | 230 | **3** | **3** | **7** | **3** / **3** / **7** |
| 4532 | Narration: The bell is cold, green with salt, heavier than it looks. Somebody kept it polished. Somebody always does. | 106 | 2 | 2 | **4** | 2 / 2 / **4** |
| 4534 | Dot: There she is. Listen — that's not a warning. That's a street remembering it's alive. | 84 | 2 | 1 | **3** | 2 / 1 / **3** |
| 4535 | Dot: I'll settle here by the prom. Fishing, cooking, and a boat when you're ready. One street restored, love. | 104 | 2 | 2 | **4** | 2 / 2 / **3** |
| 4540 | Dot: That official at the London Road junction keeps stamping orders nobody reads. Go and talk to him. Not fight — talk. Watch what paperwork does to a man. | 151 | 2 | 2 | **5** | **3** / 2 / **5** |
| 4542 | Official: Form 27B: Application to Resist. Section four. Subsection — oh. Oh no. I wrote this. I wrote all of it. | 103 | 2 | 2 | **4** | 2 / 2 / **3** |
| 4543 | Official: If I stamp it, it becomes lawful. If it becomes lawful, I become... Take it. Take it before I file myself. | 106 | 2 | 2 | **4** | 2 / 2 / **3** |
| 4545 | Narration: The stamp comes down like a small thunderclap. Somewhere, a filing cabinet gives up. | 84 | 2 | 2 | **3** | 2 / 1 / **3** |
| 4547 | Dot: He defected from his own paperwork. First one. Won't be the last — remember that when they look like monsters. Some of them are just tired. | 139 | 2 | 2 | **5** | 2 / 2 / **5** |
| 4552 | Dot: Warrior Square. The Compliant are queuing at the bandstand for nothing, in the rain, forever. No fighting, love. Light the braziers and walk them out of the fog. | 161 | **3** | 2 | **5** | **3** / 2 / **5** |
| 4557 | Narration: One by one they step out of the queue. Some wake up. Some don't. You walk with all of them anyway. | 98 | 2 | 2 | **4** | 2 / 2 / **3** |
| 4559 | Dot: Colour's coming back to the Square. Next place will still be grey — that's the job, love. One street, then the next. Kettle's on. | 129 | 2 | 2 | **4** | 2 / 2 / **4** |
| 6331 | Generic aside: Grey streets speak in forms, love. Freed ones speak in neighbours. You're bringing the neighbours back. | 103 | 2 | 2 | **4** | 2 / 2 / **4** |
| 15683 | Dot (Hastings data): Seventy-one years, lifeboat crew, and I'm holding a door with a paddle. Britain didn't fall, love. It was filed. | 112 | 2 | 2 | **4** | 2 / 2 / **4** |
| 15717 | Dot (Hastings data): Ferry requisitioned, harbour closed — dated before the fog, love. Before. They'd already decided we'd stay put. | 111 | 2 | 2 | **4** | 2 / 2 / **4** |

## 5. Fallback trims — proposal, canon locked

**FALLBACK ONLY.** Use these only if the primary splits above are rejected. **PROPOSAL — every row.** These shorten existing lines to **≤90 characters**, so they could also pass the CBDialogue validator. This target is stricter than the visual two-line capacity of the legacy landscape wrapper. Only a trim is offered; no new dialogue lines are added. Several of the longest lines lose supporting detail when reduced to a single 90-character line. Splitting those originals while preserving their words remains the alternative already described in `docs/DIALOGUE_GRAFT.md:70–73`, and is preferable for canon wording.

Measured wrapped lines are **CBDialogue / legacy**, in viewport order **740×360, 915×412, 390×844**.

| ID | Source | Before [chars] | After — PROPOSAL [chars] | After: wrapped lines | Detail removed or retained |
|---|---|---:|---|---|---|
| P1 — fallback, proposal, canon locked | 4530 | Bell's been silent since the fog, love. My husband's boat bell is still down by Bottle Alley, east along the prom, past the groynes. The Compliant queue for a ferry that isn't coming. Bring it back and I'll ring this street awake. **[230]** | Husband's boat bell: Bottle Alley, east on the prom. Bring it back to wake the street. **[86]** | 2/2, 1/1, 3/3 | Drops the silent-since-fog opening, the groynes, and the Compliant waiting for a ferry. Preserve the original by splitting if those details must remain. Removes existing *love*; no regional change is intended. |
| P2 — fallback, proposal, canon locked | 4552 | Warrior Square. The Compliant are queuing at the bandstand for nothing, in the rain, forever. No fighting, love. Light the braziers and walk them out of the fog. **[161]** | Warrior Square: no fighting, love. Light braziers; walk the Compliant out of the fog. **[85]** | 2/2, 1/1, 3/3 | Drops the bandstand and the description of the Compliant queuing in the rain. Instructions remain: no fighting, light braziers, walk the Compliant out. |
| P3 — fallback, proposal, canon locked | 4540 | That official at the London Road junction keeps stamping orders nobody reads. Go and talk to him. Not fight — talk. Watch what paperwork does to a man. **[151]** | The London Road junction official stamps unread orders. Go talk to him — don't fight. **[85]** | 2/2, 1/2, 3/3 | Drops Dot's closing remark about what paperwork does to a man. |
| P4 — fallback, proposal, canon locked | 4547 | He defected from his own paperwork. First one. Won't be the last — remember that when they look like monsters. Some of them are just tired. **[139]** | He defected from his paperwork. First one. Won't be the last. Some are just tired. **[82]** | 2/2, 1/1, 3/3 | Drops some of the wording about officials looking like monsters. |
| P5 — fallback, proposal, canon locked | 4559 | Colour's coming back to the Square. Next place will still be grey — that's the job, love. One street, then the next. Kettle's on. **[129]** | The Square's getting colour back. Next place is still grey, love. Kettle's on. **[78]** | 1/1, 1/1, 3/3 | Drops "that's the job" and "One street, then the next." |
| P6 — fallback, proposal, canon locked | 4532 | The bell is cold, green with salt, heavier than it looks. Somebody kept it polished. Somebody always does. **[106]** | The bell is cold, green with salt, heavy. Somebody kept it polished. **[68]** | 1/1, 1/1, 2/3 | Drops "Somebody always does." |
| P7 — fallback, proposal, canon locked | 4543 | If I stamp it, it becomes lawful. If it becomes lawful, I become... Take it. Take it before I file myself. **[106]** | If I stamp it, it's lawful. If lawful, I become... Take it before I file myself. **[80]** | 1/1, 1/1, 3/3 | Keeps the official's hesitation and defection. |
| P8 — fallback, proposal, canon locked | 4535 | I'll settle here by the prom. Fishing, cooking, and a boat when you're ready. One street restored, love. **[104]** | I'll settle by the prom. Fishing, cooking, a boat when ready. One street restored, love. **[88]** | 2/2, 1/1, 3/3 | Keeps the existing promenade location; does not settle Dot's location. |
| P9 — fallback, proposal, canon locked | 4542 | Form 27B: Application to Resist. Section four. Subsection — oh. Oh no. I wrote this. I wrote all of it. **[103]** | Form 27B: Application to Resist. Section four — oh no. I wrote all of it. **[73]** | 1/1, 1/1, 3/3 | Drops "Subsection" and repeated hesitation. |
| P10 — fallback, proposal, canon locked | 4557 | One by one they step out of the queue. Some wake up. Some don't. You walk with all of them anyway. **[98]** | One by one they leave the queue. Some wake up. Some don't. You walk with all. **[77]** | 2/2, 1/1, 3/3 | Keeps the meaning. |
| P11 — fallback, proposal, canon locked | 4529 | You took up Mags Rye's fire, then. Nobody anointed you, love. You volunteered. That matters. **[92]** | You took up Mags Rye's fire. Nobody anointed you, love. You volunteered. **[72]** | 1/1, 1/1, 3/3 | Drops the emphasis "That matters." |
| P12 — fallback, proposal, canon locked | 6331 | Grey streets speak in forms, love. Freed ones speak in neighbours. You're bringing the neighbours back. **[103]** | Grey streets speak in forms, love. Freed ones speak in neighbours. **[66]** | 1/1, 1/1, 2/2 | Drops the repeated last sentence. |
| P13 — fallback, proposal, canon locked | 15683 | Seventy-one years, lifeboat crew, and I'm holding a door with a paddle. Britain didn't fall, love. It was filed. **[112]** | Lifeboat crew, holding a door with a paddle. Britain didn't fall, love. It was filed. **[85]** | 2/2, 1/1, 3/3 | Only if this staged Hastings line is moved into a Talk Screen. Drops Dot's age; lifeboat detail remains. |
| P14 — fallback, proposal, canon locked | 15717 | Ferry requisitioned, harbour closed — dated before the fog, love. Before. They'd already decided we'd stay put. **[111]** | Ferry requisitioned, harbour closed before the fog, love. They'd decided we'd stay put. **[87]** | 2/2, 1/1, 3/3 | Only if this staged Hastings line is moved into a Talk Screen. |

Worst five by original length: **4530 (230), 4552 (161), 4540 (151), 4547 (139), 4559 (129)**.

### Optional portrait-only alternatives

**PROPOSAL.** Only relevant if Neil wants two-line portrait dialogue. These are alternatives to, not additions to, the trims above. Portrait measurement is CBDialogue / legacy.

| ID | Source | Shorter existing line — PROPOSAL [chars] | 390×844 |
|---|---|---:|---|
| PP1 — fallback, proposal, canon locked | 4534 | There she is. Not a warning — a street remembering it's alive. **[62]** | 2/2 |
| PP2 — fallback, proposal, canon locked | 4547 | He defected from his paperwork. First, not last. Some are just tired. **[69]** | 2/2 |
| PP3 — fallback, proposal, canon locked | 4542 | Form 27B: Application to Resist — oh no. I wrote all of it. **[59]** | 2/2 |
| PP4 — fallback, proposal, canon locked | 4543 | If I stamp it, it's lawful. If lawful, I become... Take it. **[59]** | 2/2 |
| PP5 — fallback, proposal, canon locked | 4529 | You took up Mags Rye's fire. You volunteered, love. That matters. **[65]** | 2/2 |

The 230-character line 4530 was not reduced to a two-line portrait version: doing so would remove too much of its instructions.

**Regional voice note:** P1 (4530) and P8 (4535) remove an existing Sussex *love* from Dot to save space. Restoring *love* would mean cutting other words. The remaining changes do not intentionally alter regional voice. No CBDialogue line needs a trim for the two-line limit, so none is proposed.

## 6. Silence invariant

From `docs/RULES.md`, the silence invariant is a combat-fairness rule: Enemy Silence causes 0 HP loss and no movement slow; the main weapon, skill 1, movement and potion always work; only skills 2–3 lock for 2.0 s; the 0.9 s telegraph remains honest; and no silence casters are placed indoors. The host-owned Silence cue must not be masked or altered by voice. These text-only trims do not change any of those rules.

## 7. Open questions

1. **For Neil:** do you approve the primary verbatim splits (Q2), and how should the 4540 chunk that remains three lines in portrait be handled? The existing pending decision is recorded in `DIALOGUE_GRAFT.md:70–73`.
2. Should 390×844 portrait be a required dialogue layout at all, given that the game is landscape-only? If not, only two currently displayed lines exceed two wrapped lines at 740×360 and one at 915×412.
3. Is the acceptance criterion the documented two wrapped lines, the 90/64-character validator, or physical containment on screen?
4. Should the portrait overlap between `CBDialogue` and the rotate prompt be passed to CB Graphics HUD and CB Producer?
5. Should the same fit limits be checked on Neil's reference phone, including larger text sizes? The CBDialogue renderer inspected here uses fixed inline font sizes; accessibility at enlarged text was not tested.

## 8. Appendix — all 50 CBDialogue lines

| Scene | Speaker | Existing text | Chars | 740×360 | 915×412 | 390×844 |
|---|---|---|---:|---:|---:|---:|
| dot-bell-talk | NPC | Bell's been silent since the fog, love. | 39 | 1 | 1 | 1 |
| dot-bell-talk | NPC | Ring it, and the whole front remembers it's a town. | 51 | 1 | 1 | 2 |
| dot-bell-talk | YOU | I'll fetch your bell, Dot. Then kettle's on you. | 48 | 1 | 1 | 2 |
| dot-bell-talk | NPC reaction | Cheek. Deal, sweetheart — mind the steps by Bottle Alley. | 57 | 1 | 1 | 2 |
| dot-bell-talk | YOU | Tell me about the fog first. | 28 | 1 | 1 | 1 |
| dot-bell-talk | NPC reaction | It files people, love. Queues them. Bell's louder than forms. | 61 | 1 | 1 | 2 |
| dot-bell-talk | YOU | Not yet — I need supplies first. | 32 | 1 | 1 | 1 |
| dot-bell-talk | NPC reaction | Bell'll keep, love. So will I. Come back ready. | 47 | 1 | 1 | 2 |
| tomos-bach-talk | NPC | Tide's out further than it should be, bach. | 43 | 1 | 1 | 2 |
| tomos-bach-talk | NPC | Something's holding the water back. Forms, probably. | 52 | 1 | 1 | 2 |
| tomos-bach-talk | YOU | Right. I'll go and argue with the sea. | 38 | 1 | 1 | 2 |
| tomos-bach-talk | NPC reaction | Ha! Lovely. Take the planks, bach — shingle eats boots. | 55 | 1 | 1 | 2 |
| tomos-bach-talk | YOU | What did the bay look like before? | 34 | 1 | 1 | 1 |
| tomos-bach-talk | NPC reaction | Loud, lovely. Gulls, kids, chips. Colour everywhere. | 52 | 1 | 1 | 2 |
| tomos-bach-talk | YOU | Give me a bit. I'll be back. | 28 | 1 | 1 | 1 |
| tomos-bach-talk | NPC reaction | Bay's not going anywhere, bach. Neither am I. | 45 | 1 | 1 | 2 |
| ruth-pet-talk | NPC | You came up the hill in this fog, pet? | 38 | 1 | 1 | 2 |
| ruth-pet-talk | NPC | Then you're either lost or rota. Sit down. | 42 | 1 | 1 | 2 |
| ruth-pet-talk | YOU | Rota. And I'll sit if there's tea going. | 40 | 1 | 1 | 2 |
| ruth-pet-talk | NPC reaction | There's always tea, hinny. That's the whole resistance. | 55 | 1 | 1 | 2 |
| ruth-pet-talk | YOU | Rota. Tell me what the town needs. | 34 | 1 | 1 | 2 |
| ruth-pet-talk | NPC reaction | Straight to it. Fair enough, pet. Listen, then. | 47 | 1 | 1 | 2 |
| ruth-pet-talk | YOU | Lost, rota — round here there's a difference? | 45 | 1 | 1 | 2 |
| ruth-pet-talk | NPC reaction | Ha. You'll do, pet. You'll do. | 30 | 1 | 1 | 1 |
| form27b-official-talk | NPC | Sweetheart, your resistance has been noted and filed. | 53 | 1 | 1 | 2 |
| form27b-official-talk | NPC | Form 27B, darling. The queue is that way. | 41 | 1 | 1 | 2 |
| form27b-official-talk | YOU | Don't sweetheart me. Stamp the form. | 36 | 1 | 1 | 2 |
| form27b-official-talk | NPC reaction | ...Very well. Stamp applied. Reluctantly. | 41 | 1 | 1 | 2 |
| form27b-official-talk | YOU | Love's earned round here. You're not. | 37 | 1 | 1 | 2 |
| form27b-official-talk | NPC reaction | Noted. Filed. ...Stamped, darling. | 34 | 1 | 1 | 1 |
| form27b-official-talk | YOU | Not yet. I'll be back with witnesses. | 37 | 1 | 1 | 2 |
| form27b-official-talk | NPC reaction | Witnesses require a form too, sweetheart. | 41 | 1 | 1 | 2 |
| queue-warden-intro | NPC | Sweetheart. The queue does not walk out. It waits. | 50 | 1 | 1 | 2 |
| queue-warden-intro | NPC | Take a number. Take your place. Take the quiet. | 47 | 1 | 1 | 2 |
| queue-warden-intro | YOU | They walk out today. Stamp that. | 32 | 1 | 1 | 1 |
| queue-warden-intro | NPC reaction | ...Non-compliance noted. Enforcement approved. | 46 | 1 | 1 | 2 |
| queue-warden-intro | YOU | Love's earned round here. You're not. | 37 | 1 | 1 | 2 |
| queue-warden-intro | NPC reaction | Rudeness filed. Queue, hold your places. | 40 | 1 | 1 | 2 |
| castle-binder-intro | NPC | Hush now, sweetheart. Hills are for quiet people. | 49 | 1 | 1 | 2 |
| castle-binder-intro | NPC | Your bell, your voice, your little colour — filed. | 50 | 1 | 1 | 2 |
| castle-binder-intro | YOU | You don't get my voice. Or theirs. | 34 | 1 | 1 | 1 |
| castle-binder-intro | NPC reaction | Then we shall see what silence teaches you. | 43 | 1 | 1 | 2 |
| castle-binder-intro | YOU | Try the ring trick. I'll walk out of it. | 40 | 1 | 1 | 1 |
| castle-binder-intro | NPC reaction | ...Confidence. How unfiled of you. | 34 | 1 | 1 | 1 |
| prime-mandator-intro | NPC | I kept you safe. Every queue, every quiet street. | 49 | 1 | 1 | 2 |
| prime-mandator-intro | NPC | Put the Flame down. Nobody has to choose again. | 47 | 1 | 1 | 2 |
| prime-mandator-intro | YOU | Safe isn't the same as free. We choose. | 39 | 1 | 1 | 2 |
| prime-mandator-intro | NPC reaction | ...Then choose, and carry it. | 29 | 1 | 1 | 1 |
| prime-mandator-intro | YOU | Your order's getting stamped VOID. | 34 | 1 | 1 | 2 |
| prime-mandator-intro | NPC reaction | We shall see whose stamp is heavier. | 36 | 1 | 1 | 2 |
