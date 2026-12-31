/* UX2 (v75): clean title screen. Hides the in-game HUD, minimap and bottom dock
   while the title menu is showing, so nothing overlaps the class cards, logo or
   credits. Display-only: no gameplay, Silence or save state is touched.
   The OpenStreetMap credit (#cbOsmCredit) stays visible. */
(function () {
  "use strict";
  var ids = ["loc","objective","stats","bars","joy","btnAtk","btnSk1","btnSk2","btnSk3","btnPot",
    "dock22","map22","qtracker","buffs","toast","cb24bark","cb66-caption","cb69-caption-slot","qmarker","bp"];
  var css = document.createElement("style");
  css.textContent = "body.cbux2-title " + ids.map(function (i) { return "#" + i; }).join(",body.cbux2-title ") +
    ",body.cbux2-title .smallbtn{display:none!important}";
  document.head.appendChild(css);
  function sync() {
    var m = document.getElementById("menu");
    var on = !!m && getComputedStyle(m).display !== "none";
    document.body.classList.toggle("cbux2-title", on);
    var h2 = document.querySelector("#menu h2");
    if (h2 && /v74/.test(h2.textContent)) h2.textContent = h2.textContent.replace("v74", "v75");
  }
  sync();
  setInterval(sync, 150);
  window.CBUX2 = { sync: sync };
})();
