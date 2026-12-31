(function (root) {
  "use strict";
  if (root.CB71HUDObjective) return;

  function update() {
    var target = root.document.getElementById("objective");
    if (!target) return false;

    var questApi = root.CB19Q;
    var quest = questApi && typeof questApi.quest === "function" ? questApi.quest() : null;
    var step = questApi && typeof questApi.step === "function" ? questApi.step() : null;
    var label = step && step.label || quest && quest.title || "Follow the marker";
    target.textContent = String(label).replace(/\s+/g, " ").trim();
    return true;
  }

  root.CB71HUDObjective = { version: "v71-hud-lite-objective", update: update };
  update();
  root.setInterval(update, 1000);
})(window);
