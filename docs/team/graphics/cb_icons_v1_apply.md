# CB Icons v1: find/replace instructions for the developer (proposal)

Module: `/workspace/cb-icons/patches/cb_icons_v1.js` (10.5 KB, self-authored SVG, passes `node --check`).
Preview: `preview.html` / `preview.png`.
Base: v67 HUDTidy, sha256 `84b3f09d…d119`. **Apply only to a copy, and only when CB Developer builds the next version on Neil's go.** Nothing here has been applied.
Do-not-touch areas are not involved: Silence timing and rings, Silence audio, CB66 suppression, core liberation, arena markings.

## 0. Insert the module
Insert the whole of `cb_icons_v1.js` in its own `<script>` just before the v24 HUD icons overlay (`/* Crusade Britain v24 HUD icons overlay`, line 7012). It defines `window.CBIcons` and changes nothing by itself.

Optional CSS, in the same insertion:
```css
.cbi{color:#d8d0bc}
```

## 1. Minimap markers (priority 1–2)
In `drawMap()` (lines 6001–6004), replace the three circle blocks:

FIND:
```js
  if(st){c.fillStyle="#ffd27a";c.beginPath();c.arc(X(st.x),Z(st.z),7,0,7);c.fill()}
  c.fillStyle="#ff9ab0";c.beginPath();c.arc(X(30),Z(53),5,0,7);c.fill();
  c.fillStyle="#fff";c.beginPath();c.arc(X(h.x),Z(h.z),6,0,7);c.fill();
```
REPLACE WITH:
```js
  var mk=[];
  mk.push({kind:"helper",x:30,z:53}); /* Dot, shown from the start as in v67 */
  try{ if(window.CB26World&&window.CB26World.marksForMap)window.CB26World.marksForMap().forEach(function(p){mk.push({kind:"chalk",x:p.x,z:p.z})}); }catch(e){}
  mk.push({kind:"player",x:h.x,z:h.z,heading:(h.facing||0)});
  if(st)mk.push({kind:"quest",x:st.x,z:st.z}); /* drawn last: never hidden under Dot */
  if(window.CBIcons)window.CBIcons.paintMinimap(c,mk,function(x,z){return [X(x),Z(z)]},7);
  else{ if(st){c.fillStyle="#ffd27a";c.beginPath();c.arc(X(st.x),Z(st.z),7,0,7);c.fill()}
        c.fillStyle="#fff";c.beginPath();c.arc(X(h.x),Z(h.z),6,0,7);c.fill(); }
```
Notes: `h.facing` was not found on the hero object in v67 (a `facing` field exists only in the v26 traction helper, line 7704), so the player chevron points up until the developer wires the real heading. Enemy, beacon and stronghold markers need data sources from their owners; the marker kinds `enemy`, `beacon`, `stronghold` and `shop` already exist in the module. The minimap is redrawn every 12th frame (line 6014), so the extra shapes cost little.

## 2. Bag rows (priority 4)
In the v23 phone Bag (lines 6156–6160), replace the emoji prefixes:
- `🪙 Gold` → `CBIcons.svg("coin")+" Gold"`
- `🧪 Potions` → `CBIcons.svg("potion")+" Potions"`
- `🔩 Scrap` → `CBIcons.svg("scrap")+" Scrap"`
- `🧱 Barricades` → `CBIcons.svg("barricade")+" Barricades"`
- `🏠 House repair` → `CBIcons.svg("house")+" House repair"`
- heading `🎒 Bag` → `Bag` (the dock already has an SVG bag), or a drawn bag later.

Because the strings are built with `+`, wrap each as `(window.CBIcons?CBIcons.svg("coin"):"")`.
Artefacts line 6161: prefix each artefact name with its icon: "Stamped Form 27B" → `form_stamped`, "Bandstand Lantern" → `lantern`, boat bell → `boat_bell`.

## 3. Shop stock (priority 3)
At lines 9036–9038, change
`">" + esc(i.name) + " · " + i.price + " gold</button>"`
to
`">" + (window.CBIcons?CBIcons.svg({potion:"potion",tea:"tea",supplies:"bandage"}[i.id]||"coin",{size:20})+" ":"") + esc(i.name) + " · " + i.price + " gold</button>"`.

## 4. Class cards and class name (priority 5)
- Lines 91–94: replace the leading emoji in each `.classBtn` with `<span data-cbi="cls_breakwater"></span>` and so on.
- After load, run `document.querySelectorAll("[data-cbi]").forEach(function(s){ if(window.CBIcons) s.innerHTML = CBIcons.svg(s.dataset.cbi,{size:22}); });`
- `#className` (set in core, line 4512 offset ~23941, `t.icon+" "+t.name`): prepend the class SVG instead of `t.icon`. This is core code, so the safer route is a small post-pass in the glue that swaps a leading emoji for the SVG.

## 5. Build HUD, interact prompt (priority 6–7)
- Line 4856: `🔩` → scrap SVG, `🧱` → barricade SVG, `🏠` → house SVG.
- Lines 4720–4727: `🔨`/`🧱`/`🏠`/`🛠` → SVG.
- Line 4651 and step actions 4541–4556: `💬` → `talk`, `🔥` → `brazier`. **Keep 🔔** (allowed). `📄`/`✉`/`🕯` need new drawings (form, envelope, candle).

## 6. Leave alone
- 🔇 on the silence status text stays (allowed). The doubled lock (CSS line 31 `::after` 🔇 plus the SVG padlock) is a consistency choice for Neil or the HUD lead.
- Existing game-icons SVG combat icons stay until a restyle pass. If they are replaced by self-authored SVG, remove the game-icons credit only when no game-icons path remains.

## Verify after applying (on a copy)
`node --check` on extracted scripts; boot at 740×360 and 915×412; Bag, shop, class select and minimap screenshots; confirm the quest diamond is visible over Dot at the start of Dot's Bell; silence still locks only skills 2–3.
