/* Crusade Britain UX1 — first-run guide + Settings (accessibility first slice of L7).
 * Overlay only: no base code edited, no new draw calls, no audio, canon and Silence rules untouched.
 *  - Title: accurate version line, "How to play & Settings" button (>=44px).
 *  - Settings: text size (5 steps), reduced motion (defaults to the OS preference),
 *    bigger touch targets, Fullscreen / Low FX (moved here: the floating buttons were
 *    covered by the minimap and could not be tapped).
 *  - First run: one skippable, untimed How to play card; reopen any time from Settings.
 *  - Settings never change gameplay timing, Silence values or fairness. */
(function (root) {
  "use strict";
  if (root.CBUX1) return;
  var KEY = "cb74-ux-v1", VERSION_LINE = "v74 \u00b7 UX & ONBOARDING \u00b7 ZONE 1 \u2014 ST LEONARDS";
  var STEPS = [0.85, 1, 1.15, 1.3, 1.5];
  var ZOOM_IDS = ["objective", "stats", "bars", "loc", "toast", "qdlg", "qtracker", "cb24bark", "cb66-caption", "cb69-caption-slot", "buffs"];
  var prefersRM = false;
  try { prefersRM = root.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  var cfg = { text: 1, reducedMotion: prefersRM, bigTargets: true, guideSeen: false };
  try { var s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s) for (var k in cfg) if (k in s) cfg[k] = s[k]; } catch (e2) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (e) {} }

  var CSS = [
    "#cbux-gear{position:fixed;z-index:60;top:calc(8px + env(safe-area-inset-top));right:calc(136px + env(safe-area-inset-right));width:48px;height:48px;",
    "border-radius:10px;border:1.5px solid rgba(255,211,92,.7);background:rgba(6,10,16,.82);color:#ffd35c;font:22px/1 system-ui;display:none}",
    "body.cbux-playing #cbux-gear{display:block}",
    "#btnFs,#btnFx{display:none!important}",
    "#cbux-title-btn{display:block;margin:10px auto 0;min-width:44px;min-height:48px;padding:8px 18px;border-radius:10px;border:1.5px solid rgba(255,211,92,.7);background:rgba(6,10,16,.6);color:#ffd35c;font:600 15px system-ui}",
    "#cbux-panel{position:fixed;z-index:100;inset:0;display:none;align-items:center;justify-content:center;background:rgba(4,6,10,.7)}",
    "#cbux-panel.open{display:flex}",
    "#cbux-card{box-sizing:border-box;width:min(560px,94vw);max-height:calc(100vh - 16px);overflow:auto;background:#10151c;color:#f2ead8;border:1.5px solid rgba(255,211,92,.6);border-radius:12px;padding:12px 16px;font:14px/1.4 system-ui}",
    "#cbux-card h3{margin:0 0 6px;color:#ffd35c;font-size:16px;letter-spacing:1px}",
    "#cbux-card .row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:6px 0}",
    "#cbux-card button{min-width:48px;min-height:48px;padding:6px 14px;border-radius:10px;border:1.5px solid rgba(255,211,92,.6);background:#1a222c;color:#f2ead8;font:600 14px system-ui}",
    "#cbux-card button[aria-pressed=true]{background:#ffd35c;color:#10151c}",
    "#cbux-card ul{margin:4px 0 8px;padding-left:18px}#cbux-card li{margin:3px 0}",
    "#cbux-card .acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}",
    "#cbux-card .acts button{flex:1 1 120px}",
    "html.cbux-rm *,html.cbux-rm *::before,html.cbux-rm *::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;scroll-behavior:auto!important}",
    "html.cbux-big #bpBack::after,html.cbux-big #bpClose::after,html.cbux-big .smallbtn::after{content:'';position:absolute;inset:-9px}",
    "html.cbux-big #bpBack,html.cbux-big #bpClose,html.cbux-big .smallbtn{position:relative}"
  ].join("\n");

  var GUIDE = '<h3>HOW TO PLAY</h3><ul>' +
    '<li><b>Move:</b> left thumb joystick, or WASD. <b>Look:</b> drag the screen.</li>' +
    '<li><b>Main weapon</b> (big button) and <b>Skill 1</b> always work, even when Silenced.</li>' +
    '<li><b>Potion</b> heals and cleanses Silence.</li>' +
    '<li><b>Silence</b> only locks skills 2\u20133 for 2 seconds, after a ring you can walk out of. No HP loss, no slow.</li>' +
    '<li><b>Quests:</b> follow the objective at the top. Bottom bar: Phone, Bag, Quests, Map.</li>' +
    '<li>Nothing here is timed. Skip or reopen this from \u2699 Settings any time.</li></ul>';

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }
  function applyZoom() {
    ZOOM_IDS.forEach(function (id) { var e = document.getElementById(id); if (e) e.style.zoom = cfg.text === 1 ? "" : String(cfg.text); });
  }
  function apply() {
    var h = document.documentElement;
    h.classList.toggle("cbux-rm", !!cfg.reducedMotion);
    h.classList.toggle("cbux-big", !!cfg.bigTargets);
    applyZoom();
  }

  var panel, card;
  function render(mode) {
    var idx = STEPS.indexOf(cfg.text); if (idx < 0) idx = 1;
    var html = mode === "guide" ? GUIDE : '<h3>\u2699 SETTINGS</h3>' +
      '<div class="row"><span>Text size: <b id="cbux-tv">' + Math.round(cfg.text * 100) + '%</b></span><span>' +
      '<button id="cbux-tm" aria-label="Smaller text">A\u2212</button> <button id="cbux-tp" aria-label="Larger text">A+</button></span></div>' +
      '<div class="row"><span>Reduced motion</span><button id="cbux-rm" aria-pressed="' + !!cfg.reducedMotion + '">' + (cfg.reducedMotion ? "On" : "Off") + '</button></div>' +
      '<div class="row"><span>Bigger touch areas</span><button id="cbux-bt" aria-pressed="' + !!cfg.bigTargets + '">' + (cfg.bigTargets ? "On" : "Off") + '</button></div>' +
      '<div class="acts"><button id="cbux-fs">\u26f6 Fullscreen</button><button id="cbux-fx">Low FX</button><button id="cbux-hp">How to play</button></div>' +
      '<p style="margin:8px 0 0;font-size:12px;opacity:.8">These settings never change Silence rules, timings or damage.</p>';
    card.innerHTML = html + '<div class="acts"><button id="cbux-close">Done</button></div>';
    card.setAttribute("aria-label", mode === "guide" ? "How to play" : "Settings");
    var $ = function (id) { return card.querySelector("#" + id); };
    $("cbux-close").onclick = close;
    if (mode === "guide") { cfg.guideSeen = true; save(); return; }
    $("cbux-tm").onclick = function () { setText(STEPS[Math.max(0, STEPS.indexOf(cfg.text) - 1)]); };
    $("cbux-tp").onclick = function () { setText(STEPS[Math.min(STEPS.length - 1, STEPS.indexOf(cfg.text) + 1)]); };
    $("cbux-rm").onclick = function () { cfg.reducedMotion = !cfg.reducedMotion; commit(); };
    $("cbux-bt").onclick = function () { cfg.bigTargets = !cfg.bigTargets; commit(); };
    $("cbux-fs").onclick = function () { var b = document.getElementById("btnFs"); if (b) b.click(); };
    $("cbux-fx").onclick = function () { var b = document.getElementById("btnFx"); if (b) b.click(); };
    $("cbux-hp").onclick = function () { render("guide"); };
  }
  function setText(v) { cfg.text = v || 1; commit(); }
  function commit() { save(); apply(); render("settings"); }
  function open(mode) { render(mode || "settings"); panel.className = "open"; }
  function close() { panel.className = ""; }

  function build() {
    if (document.getElementById("cbux-panel")) return;
    var st = el("style", { id: "cbux-style" }); st.textContent = CSS; document.head.appendChild(st);
    panel = el("div", { id: "cbux-panel", role: "dialog", "aria-modal": "true" });
    card = el("div", { id: "cbux-card" }); panel.appendChild(card); document.body.appendChild(panel);
    panel.addEventListener("click", function (e) { if (e.target === panel) close(); });
    var gear = el("button", { id: "cbux-gear", "aria-label": "Settings and how to play" }, "\u2699");
    gear.onclick = function () { open("settings"); };
    document.body.appendChild(gear);
    var menu = document.getElementById("menu");
    if (menu) {
      var h2 = menu.querySelector("h2"); if (h2) h2.textContent = VERSION_LINE;
      var tb = el("button", { id: "cbux-title-btn" }, "\u2699 How to play &amp; Settings");
      tb.onclick = function () { open("settings"); };
      var start = document.getElementById("start");
      if (start) start.parentNode.insertBefore(tb, start.nextSibling); else menu.appendChild(tb);
    }
    var startBtn = document.getElementById("start");
    if (startBtn) startBtn.addEventListener("click", function () {
      document.body.classList.add("cbux-playing");
      if (!cfg.guideSeen) setTimeout(function () { open("guide"); }, 700);
    }, true);
    apply();
  }
  function boot() { build(); setInterval(applyZoom, 1000); }

  root.CBUX1 = {
    version: "ux1-onboarding-settings",
    config: function () { return JSON.parse(JSON.stringify(cfg)); },
    open: open, close: close, steps: STEPS
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})(window);
