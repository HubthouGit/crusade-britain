/* Beacon Phone shortcut graft for the floating content launchers.
   Coordinator integrates this into a newly versioned build; never patch a
   released build in place. */
(function (root) {
  "use strict";
  if (root.CBPhoneShortcuts) return;

  var SHORTCUTS = [
    { id: "packs", icon: "📦", label: "Packs", api: "CBPacks", method: "open" },
    { id: "shop", icon: "🏪", label: "Shop", api: "CB26World", method: "enterShop" },
    { id: "townhall", icon: "🏛️", label: "Town Hall", api: "CB31", method: "open" },
    { id: "history", icon: "📜", label: "History+", api: "CBShortWire", method: "openHistory" },
    { id: "codex", icon: "🏰", label: "1066 Trail", api: "CB29Codex", method: "open" },
    { id: "old-town", icon: "⚓", label: "Old Town", api: "CB28", method: "open" },
    { id: "old-town-3d", icon: "🌊", label: "Old Town 3D", api: "CB29District", method: "enter" },
    { id: "resistance", icon: "▦", label: "Resistance", api: "CBPhoneShortcuts", method: "toggleResistance" }
  ];
  var FLOATING_IDS = [
    "cbPacksBtn", "cb31Btn", "cbShortHistBtn",
    "cb29CodexBtn", "cb28-launch", "cb29-launch", "cb26door",
    "cb26pill", "buildBtn"
  ];
  var observer = null;

  function hideFloatingButtons() {
    FLOATING_IDS.forEach(function (id) {
      var button = root.document.getElementById(id);
      if (button) {
        button.setAttribute("aria-hidden", "true");
        button.tabIndex = -1;
      }
    });
  }

  function reportUnavailable(shortcut) {
    var body = root.document.getElementById("bpBody");
    if (!body) return;
    var error = root.document.createElement("div");
    error.className = "bpCard";
    error.setAttribute("role", "alert");
    error.textContent = shortcut.label + " is not available yet. Close the phone and try again.";
    body.insertBefore(error, body.firstChild);
  }

  function openShortcut(shortcut) {
    var api = root[shortcut.api];
    if (!api || typeof api[shortcut.method] !== "function") {
      reportUnavailable(shortcut);
      return false;
    }
    root.CB23.close();
    api[shortcut.method]();
    return true;
  }

  function toggleResistance() {
    var button = root.document.getElementById("cb26pill");
    if (!button) return false;
    button.click();
    return true;
  }

  function injectTiles() {
    var grid = root.document.getElementById("bpGrid");
    if (!grid) return;

    for (var i = SHORTCUTS.length - 1; i >= 0; i -= 1) {
      var shortcut = SHORTCUTS[i];
      if (grid.querySelector('[data-cb-phone-shortcut="' + shortcut.id + '"]')) continue;

      var tile = root.document.createElement("button");
      tile.type = "button";
      tile.className = "bpApp";
      tile.setAttribute("data-cb-phone-shortcut", shortcut.id);
      tile.setAttribute("aria-label", shortcut.label);
      tile.innerHTML = '<span class="ic" aria-hidden="true">' + shortcut.icon +
        '</span><span>' + shortcut.label + "</span>";
      tile.addEventListener("click", function (item) {
        return function () { openShortcut(item); };
      }(shortcut));
      grid.insertBefore(tile, grid.firstChild);
    }
  }

  function init() {
    if (!root.document || !root.CB23 || !root.CB23.isOpen) return false;

    var style = root.document.createElement("style");
    style.id = "cb-phone-shortcuts-css";
    style.textContent = FLOATING_IDS.map(function (id) {
      return "#" + id + "{display:none!important;pointer-events:none!important}";
    }).join("\n");
    root.document.head.appendChild(style);

    hideFloatingButtons();
    if (typeof MutationObserver !== "undefined") {
      observer = new MutationObserver(function () {
        hideFloatingButtons();
        injectTiles();
      });
      observer.observe(root.document.body, { childList: true, subtree: true });
    }
    injectTiles();
    return true;
  }

  root.CBPhoneShortcuts = {
    version: "beacon-phone-shortcuts",
    shortcuts: SHORTCUTS.map(function (shortcut) { return shortcut.id; }),
    toggleResistance: toggleResistance,
    init: init,
    refresh: injectTiles,
    state: function () {
      return {
        injected: SHORTCUTS.filter(function (shortcut) {
          return !!root.document.querySelector(
            '[data-cb-phone-shortcut="' + shortcut.id + '"]');
        }).map(function (shortcut) { return shortcut.id; }),
        floatingVisible: FLOATING_IDS.filter(function (id) {
          var button = root.document.getElementById(id);
          return !!button && root.getComputedStyle(button).display !== "none";
        })
      };
    },
    disconnect: function () {
      if (!observer) return false;
      observer.disconnect();
      observer = null;
      return true;
    }
  };
  init();
})(typeof window !== "undefined" ? window : globalThis);
