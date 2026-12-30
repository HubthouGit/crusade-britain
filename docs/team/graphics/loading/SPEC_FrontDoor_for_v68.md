# SPEC — Front door for v68 (CB Graphics Loading → CB Graphics lead, 30 Dec 2026)

**Spec only.** Nothing has been applied to any HTML. No version has been minted. Nothing has gone to CB Developer; the lead reports first.
Base: v67 HUDTidy (SHA-256 `84b3f09d…d119`, unchanged). Line numbers are v67.
Status: **wrapped up early on Neil's stop order.** Every snippet below is **unverified**: none was applied or booted. Items marked *unverified* need a headless check by whoever implements them.
Rules kept: £0, no new assets (everything is CSS/inline SVG), text ≥11px, targets ≥44px, no likeness or IP, no Silence or audio code. Line 4512 holds the start handler `cf()` and is on the do-not-touch list, so **no snippet edits line 4512**.

---

## 1. NoobsTech loading screen (builds on the HUD lane mock)

Source: `/workspace/cb-hud-audit/v67-spec/loading-mock.html` (CB Graphics HUD). Keep its design: soot-stained brick, drizzle, the painted "NoobsTech" tag, "CRUSADE BRITAIN", a progress bar, "Loading… NN%" and the OSM credit. Keep its tokens:
`--cb-load-bg:#14181d; --cb-brick:#3a2e2a; --cb-brick-dark:#2a2320; --cb-mortar:#1d1a1a; --cb-slate:#232a31; --cb-paper:#e8e0cc; --cb-mantis:#74C365; --cb-amber:#f0a832`

Changes to the mock for integration:
- Put the mock's `<style>` rules into a `<style id="cbLoadStyle">` placed **before `</head>`** (insert before the first `</head>`), so the overlay is styled on the first paint.
- Put the mock's `<div id="cbLoad">…</div>` straight **after `<body>`**, before `<canvas id="c">`, so it covers everything from the first paint.
- Keep `role="status" aria-live="polite"`. Keep the reduced-motion rule (`#cbLoad .rain{animation:none}`, no fade transition). No audio.
- All text is already ≥11px (`.sub` 12px, `.pct` 11px, `.credit` 11px). Keep it that way.
- The mock's `.sub` colour `#b9c3cc` on brick is fine. Check the contrast on a real phone (*unverified*).

### 1a. Z-order against the portrait gate: put the loading screen ABOVE the gate
`#cbLoad` is z-index **10060**. `#rotate` is 20 today, and §4 raises it to 10050. So the order is **loading (10060) > portrait gate (10050) > launch buttons (≤9998)**.
Why: the brand moment should be the same in every orientation. If the loading screen sat under the gate, a phone held upright would never see NoobsTech. When loading finishes in portrait, it fades to reveal the gate. In landscape it fades to reveal the menu.

### 1b. Timing (mine to set)
Boot facts in v67: the build is a single file with inline scripts and embedded assets, so there are no network asset loads to wait for. The menu is the first screen. The world renders behind the menu through the animation-frame loops. `window.load` fires after every inline script has run, and `#menu` plus the injected overlays exist by then.

- **Show:** immediately, from static HTML (see above). No JS needed to show it.
- **Ready signal:** `window` `load`, then **2 × `requestAnimationFrame`**, so at least one frame of the menu/world has been drawn. Also treat the document as ready if `document.readyState === 'complete'` when the loader script runs.
- **Minimum display: 600 ms** from navigation start (`performance.now()`), so it never flashes.
- **Maximum / failsafe: 8000 ms** from navigation start. Hide it anyway, even if `load` never fires.
- **Hide:** add `.cb-load-done` (opacity 0 over .35s; instant under reduced motion), then **remove `#cbLoad` from the DOM** after 400 ms (or straight away under reduced motion). Set `aria-hidden` while fading.
- **Progress bar:** tie it to real milestones instead of the mock's fixed 62%: 15% at script start, 60% at `DOMContentLoaded`, 90% at `load`, 100% at hide. Drive the width with CSS `transition: width .2s`, turned off under reduced motion.

Insert this loader script just before `</body></html>` (the file ends with `</script></body></html>` at line 29828):
```html
<script>/* CB front door: loading screen timing. No audio, no Silence code. */
(function(){
  var el = document.getElementById('cbLoad'); if(!el) return;
  var MIN = 600, MAX = 8000, done = false, t0 = 0;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bar = el.querySelector('.prog i'), pct = el.querySelector('.pct'), pb = el.querySelector('.prog');
  function prog(n){ if(bar) bar.style.width = n + '%'; if(pct) pct.textContent = 'Loading… ' + n + '%'; if(pb) pb.setAttribute('aria-valuenow', n); }
  function hide(){
    if(done) return; done = true; prog(100);
    var wait = Math.max(0, MIN - performance.now());
    setTimeout(function(){
      el.classList.add('cb-load-done'); el.setAttribute('aria-hidden','true');
      setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, reduce ? 0 : 400);
    }, wait);
  }
  function ready(){ requestAnimationFrame(function(){ requestAnimationFrame(hide); }); }
  prog(15);
  document.addEventListener('DOMContentLoaded', function(){ prog(60); });
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', function(){ prog(90); ready(); });
  setTimeout(hide, MAX);
})();
</script>
```
Acceptance: the loading screen is visible on the first paint at 360x800, 740x360, 800x360 and 1280x720. It stays up for at least 600 ms and never longer than 8 s + 0.4 s. It is gone from the DOM afterwards. There is no drizzle motion under reduced motion. There are 0 console errors. (*unverified*)

### 1c. Tag colour: two options (OPEN DECISION for Neil)
- **Option A, mantis-green brand exception:** keep the mock as is. Tag fill `#74C365`, stroke `#1a2a18`, drips and swash `#74C365`, glow `rgba(116,195,101,.25)`. Used on the NoobsTech tag only, nowhere else.
- **Option B, palette only:** tag in `--cb-paper` `#e8e0cc` (recommended for B: it reads as old painted lettering and keeps green free), **or** a muted slate-green such as `#8a9a86` if a green tag is wanted. Change the glow to `rgba(232,224,204,.18)` and the stroke to `#14181d`.
  Find/replace inside the tag SVG (3 fills): `fill="#74C365"` → `fill="#e8e0cc"`, and `stroke="#74C365"` → `stroke="#e8e0cc"`. In CSS: `rgba(116,195,101,.25)` → `rgba(232,224,204,.18)`.

### 1d. Progress bar colour: two options (OPEN DECISION for Neil)
The mock uses amber `#f0a832`. Amber is otherwise reserved for liberation and the beacon (STYLE_DIRECTION).
- **Option 1, amber bar** (as mocked): `background:linear-gradient(90deg,#b8741f,var(--cb-amber))`.
- **Option 2, paper/slate bar (recommended):** `background:linear-gradient(90deg,#9a8f78,var(--cb-paper))`. This keeps amber sacred for liberation.

---

## 2. Main menu: HUD bleed-through, clipped class cards, text floor

**2a. Hide the HUD and launch buttons while the menu is open.** This is the same rule as the HUD lane's prototype `proto3.css` §F. It is now in this lane's scope, so apply it once only.
Insert before `</head>`:
```html
<style id="cbFrontDoorMenu">
body:has(#menu:not([style*="none"])) :is(#loc,#stats,#bars,#buffs,#qtracker,#map22,#dock22,#joy,#nub,#btnAtk,#btnSk1,#btnSk2,#btnSk3,#btnPot,#btnFs,#btnFx,button.smallbtn,#buildBtn,#sandboxHud,#cb26pill,#cb28-launch,#cb29-launch,#cbPacksBtn,#cb31Btn,#cbShortHistBtn,#cb29CodexBtn,#cbOsmCredit,#cb66-caption){visibility:hidden !important;}
#menu{background:linear-gradient(180deg,rgba(13,18,22,.86),rgba(20,24,29,.96) 80%) !important;}
</style>
```
`cf()` hides the menu with `style.display="none"` (line 4512), so the `:not([style*="none"])` test brings the HUD back when play starts. `:has()` needs Chrome/Safari 105+. Add a fallback class toggled from a separate listener if older WebViews matter (*unverified*). Making the background more opaque stops the world and the z-5 HUD ghosting through.

**2b. Class cards clipped at 740/800 wide.** The four cards plus gaps are wider than the space left beside the right-hand buttons, and the Medic card runs off the edge. Lay the cards out as a grid that always fits, and keep the hero silhouette from covering them:
```css
#menu .classRow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:min(92vw,760px);max-width:none;margin:4px auto 10px;}
#menu .classBtn{max-width:none;min-height:44px;padding:8px 8px;}
#menu .classBtn small{font-size:11px;line-height:1.3;}
@media (max-height:420px){
  #menu{justify-content:flex-start;padding:8px 10px;}
  #menu h1{font-size:28px;}
  #menu .classRow{grid-template-columns:repeat(4,minmax(0,1fr));width:min(96vw,720px);}
  #menu .credits{margin-top:6px;}
  #menuHero22{opacity:.35;}
}
@media (max-width:600px) and (max-height:420px){ #menu .classRow{grid-template-columns:repeat(2,minmax(0,1fr));} }
```
Put this in the same `cbFrontDoorMenu` style block. Target: at 740x360 and 800x360 all four cards are fully visible, none is covered, and the menu fits without scrolling if possible. If it still scrolls, that is acceptable as long as the start button is visible without scrolling (*unverified*).

**2c. Text floor on the menu:**
```css
#menu .credits,#menu details,#menu .classBtn small{font-size:11px !important;}
```

**2d. Subtitle "v24 · GRAFT":** already fixed in v67. The menu shows "v67 · HUDTidy · ZONE 1 — ST LEONARDS" (line 7175). No change. Optional: line 7176 still writes `document.title = "…v24 Graft…"` before line 29825 corrects it. Harmless, so leave it.

**2e. Title treatment:** the Union Jack fill (lines 16190–16207) against the bible's paper title is a Neil decision. No change is specced.

---

## 3. Class select / create-screen layout (UI layout only)

Figure art belongs to Characters (male) and Female. This section covers layout only.

**Now (stand-in):** the menu class cards are the create step. §2 fixes their fit, overlap and text size. Leave a slot at the top ~55% of each card for the class figure or kit silhouette from the Characters brief, which replaces the emoji later. Don't add art in this lane.

**Canon target:** OPENING_SCENE.md line 13 puts creation inside the opening, in the broken house: the kit on the hook is the class, and the cracked hall mirror is appearance. "No menus that break the world."
Proposal, **diegetic framing with a light overlay**:
- **Hook (class):** the player walks to the hook. Four kits hang or lie there, laid out left to right as tappable hotspots of at least 44px. Focusing one lifts it forward. A paper/ticket label strip under the kits shows the class name (≥13px), the role and one line (≥11px), plus a "Take this kit" button (≥44px, amber allowed here because it is the key action, or paper if Neil prefers). The label strip is the only overlay. It is styled as a printed luggage/kit label, not a menu panel.
- **Mirror (appearance):** the cracked hall mirror shows the hero in the chosen kit. If Neil approves a gender/appearance choice, it is offered here as left/right arrows or shards (≥44px). Until he decides, the mirror is view-only. Don't build a gender step.
- **Phone landscape 740x360:** kits in one row across the top 60% of the height, label strip below, confirm button bottom-right in the thumb zone. At 360 px height, keep the label strip to two lines.
- The opening scene is **not built in v67**, so this is a layout proposal for when it is. Whether the menu stays as the stand-in until then is a Neil decision (backlog addendum).

---

## 4. Portrait gate leak (360x800)

`#rotate` is z-index 20 (line 57). The launch buttons are z 30 and 9998. Raise the gate above everything except the loading screen, and hide the launch buttons while it shows:
```css
@media (orientation:portrait){
  #rotate{z-index:10050 !important;}
  body :is(#cb28-launch,#cb29-launch,#cbPacksBtn,#cb31Btn,#cbShortHistBtn,#cb29CodexBtn,#cbOsmCredit,#dock22,#map22){visibility:hidden !important;}
}
```
The HUD lane's proto3 §G raises `#rotate` only. The hide list here also covers the credit. Apply once. Portrait-gate ownership moved to this lane per LANES_GRAPHICS (HUD keeps the in-game portrait layout). Check with CB Graphics.

---

## 5. Shop (brief, lower priority)

**Keep `#cb28panel`** as the single shop UI. It is the trade card for the 3D shop interior, and v30 already moved it to the top ("never bottom"). **Keep `#cb30card`** as well, but only as the door *talk* card. It is a conversation step, not a shop screen, and merging it would change door flow. **Retire `#cb26shop`**: it is the legacy full-screen DOM shop, already force-hidden by `#cb26shop{display:none!important}` (line 19925). Don't delete its creation code in v68, because CB26World still references it (`hideDomShop`, line 15206). Leave it hidden and mark it dead. Remove it in a later cleanup once nothing reads it (*unverified* dependency).

**Touch targets ≥44px:**
```css
#cb28panel button,#cb30card button{min-height:44px !important;min-width:44px !important;font-size:13px;}
```
(Currently 38px at line 15233 and 40px at line 19940.) Shop visuals are *unverified* in this pass.

---

## 6. Lane overlaps
- HUD lane: proto3.css §E (shop 44px), §F (menu HUD hide) and §G (portrait z) overlap this spec. Apply each once. The loading concept came from HUD and is built on here.
- Characters/Female: card figures, hook kits, mirror figures, and the emoji replacement.
- Icons: shop/class icon art.

## 7. Open decisions for Neil
1. **Mantis green** for the NoobsTech tag (Option A) or palette-only paper/muted green (Option B).
2. **Progress bar:** amber (as mocked) or paper/slate, to keep amber for liberation.
3. Gender/appearance choice, and whether creation moves into the canon opening scene or the menu stays as the stand-in.
4. Union Jack title vs paper title.
