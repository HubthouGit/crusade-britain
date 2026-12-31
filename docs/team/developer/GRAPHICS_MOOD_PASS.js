/* Weather-only blue-hour grade; graft after CB29Graphics. */
(function () {
  "use strict";
  var root = typeof window !== "undefined" ? window : globalThis;
  if (root.CB32WorldMood) return;

  var PRESET = {
    exposure: [1.14, 1.14],
    hemiSky: [0x5c6f84, 0x5c6f84],
    hemiGround: [0x262a2e, 0x262a2e],
    hemiInt: [1.35, 1.35],
    dirColour: [0xb4c2cf, 0xb4c2cf],
    dirInt: [2.6, 2.6],
    fogColour: [0x323f4f, 0x323f4f],
    fogNear: [38, 38],
    fogFar: [122, 122],
    bg: [0x1f2a38, 0x1f2a38],
    heroInt: [9, 9],
    windowEmissive: [0.95, 0.95]
  };
  var state = {
    active: false, ready: false, errors: [],
    addedDrawCalls: 0, addedTextures: 0, addedLights: 0,
    healthChecks: 0, layerScans: 0
  };
  var gradeOriginal = null, sceneOriginal = null, cssOriginal = [];
  var frameHandle = null, bootTimer = null, autoBoot = true;
  var amberElement = null, liftElement = null, nextHealthCheck = 0;
  var renderTarget = null, renderOriginal = null, renderWrapper = null;
  var graphicsApi = null, setEnabledOriginal = null, setEnabledWrapper = null;

  function gameReady() {
    state.healthChecks++;
    return !!(root.CB18 && root.CB19 && root.CB19.scene &&
      root.CB29Graphics && root.CB29Graphics.GRADE && root.CB29Graphics.state().enabled);
  }
  function rememberOriginals() {
    gradeOriginal = {};
    Object.keys(PRESET).forEach(function (key) {
      var value = root.CB29Graphics.GRADE[key];
      if (Array.isArray(value)) gradeOriginal[key] = value.slice();
    });
    var scene = root.CB19.scene, hemi = null, dir = null;
    scene.traverse(function (object) {
      if (object.isHemisphereLight && !hemi) hemi = object;
      if (object.isDirectionalLight && !dir) dir = object;
    });
    sceneOriginal = {
      fog: scene.fog ? { color: scene.fog.color.getHex(),
        near: scene.fog.near, far: scene.fog.far } : null,
      background: scene.background && scene.background.getHex
        ? scene.background.getHex() : null,
      hemi: hemi ? { object: hemi, sky: hemi.color.getHex(),
        ground: hemi.groundColor && hemi.groundColor.getHex(),
        intensity: hemi.intensity } : null,
      dir: dir ? { object: dir, color: dir.color.getHex(),
        intensity: dir.intensity } : null,
      exposure: root.CB19.renderer ? root.CB19.renderer.toneMappingExposure : null
    };
    amberElement = root.document && root.document.getElementById("amber21");
    liftElement = root.document && Array.prototype.slice.call(root.document.body.children).find(function (element) {
      var style = element.style;
      return style && style.position === "fixed" && style.pointerEvents === "none" &&
        style.mixBlendMode === "screen" && style.zIndex === "3" &&
        style.backgroundImage.indexOf("radial-gradient") >= 0 &&
        style.backgroundImage.indexOf("255, 205, 140") >= 0;
    });
    state.layerScans++;
    if (amberElement) cssOriginal.push({ element: amberElement, property: "opacity", applied: "0.18",
      value: amberElement.style.getPropertyValue("opacity"),
      priority: amberElement.style.getPropertyPriority("opacity") });
    if (liftElement) cssOriginal.push({ element: liftElement, property: "opacity", applied: "0",
      value: liftElement.style.opacity, priority: "" });
  }
  function tuneGrade() {
    var grade = root.CB29Graphics.GRADE;
    Object.keys(PRESET).forEach(function (key) {
      if (!grade[key] || !Array.isArray(grade[key])) return;
      grade[key][0] = PRESET[key][0];
      grade[key][1] = PRESET[key][1];
    });
  }
  function setHex(color, value) {
    if (color && color.getHex() !== value) color.setHex(value);
  }
  function tuneScreenLayers() {
    if (amberElement && (amberElement.style.opacity !== "0.18" ||
        amberElement.style.getPropertyPriority("opacity") !== "important"))
      amberElement.style.setProperty("opacity", "0.18", "important");
    if (liftElement && liftElement.style.opacity !== "0") liftElement.style.opacity = "0";
  }
  function applyFrame() {
    if (!state.active) return;
    tuneScreenLayers();
    var scene = root.CB19.scene, grade = PRESET;
    var hemi = sceneOriginal && sceneOriginal.hemi && sceneOriginal.hemi.object;
    var dir = sceneOriginal && sceneOriginal.dir && sceneOriginal.dir.object;
    if (hemi) {
      setHex(hemi.color, grade.hemiSky[0]);
      if (hemi.groundColor) setHex(hemi.groundColor, grade.hemiGround[0]);
      if (hemi.intensity !== grade.hemiInt[0]) hemi.intensity = grade.hemiInt[0];
    }
    if (dir) {
      setHex(dir.color, grade.dirColour[0]);
      if (dir.intensity !== grade.dirInt[0]) dir.intensity = grade.dirInt[0];
    }
    if (scene.fog) {
      setHex(scene.fog.color, grade.fogColour[0]);
      if (scene.fog.near !== grade.fogNear[0]) scene.fog.near = grade.fogNear[0];
      if (scene.fog.far !== grade.fogFar[0]) scene.fog.far = grade.fogFar[0];
    }
    if (scene.background && scene.background.setHex)
      setHex(scene.background, grade.bg[0]);
    if (root.CB19.renderer &&
        root.CB19.renderer.toneMappingExposure !== grade.exposure[0])
      root.CB19.renderer.toneMappingExposure = grade.exposure[0];
  }
  function guardRenderOrder() {
    renderTarget = root.CB19.renderer;
    if (!renderTarget || typeof renderTarget.render !== "function") return false;
    renderOriginal = renderTarget.render;
    renderWrapper = function () {
      if (state.active) applyFrame();
      return renderOriginal.apply(this, arguments);
    };
    renderTarget.render = renderWrapper;
    return true;
  }
  function guardGraphicsLifecycle() {
    graphicsApi = root.CB29Graphics;
    if (!graphicsApi || typeof graphicsApi.setEnabled !== "function") return;
    setEnabledOriginal = graphicsApi.setEnabled;
    setEnabledWrapper = function (enabled) {
      var result = setEnabledOriginal.apply(this, arguments);
      if (!enabled && state.active) {
        if (sceneOriginal && root.CB19.renderer)
          sceneOriginal.exposure = root.CB19.renderer.toneMappingExposure;
        stop();
      }
      return result;
    };
    graphicsApi.setEnabled = setEnabledWrapper;
  }
  function tick(now) {
    if (!state.active) return;
    if (now >= nextHealthCheck) {
      nextHealthCheck = now + 250;
      if (!gameReady()) {
        stop();
        return;
      }
    }
    applyFrame();
    frameHandle = root.requestAnimationFrame(tick);
  }
  function start() {
    if (state.active) return true;
    if (!gameReady()) return false;
    try {
      rememberOriginals();
      tuneGrade();
      state.active = true;
      state.ready = true;
      nextHealthCheck = 0;
      if (!guardRenderOrder()) throw new Error("Renderer render hook unavailable");
      guardGraphicsLifecycle();
      applyFrame();
      frameHandle = root.requestAnimationFrame(tick);
      return true;
    } catch (error) {
      state.errors.push(String(error && error.message || error));
      stop();
      return false;
    }
  }
  function stop() {
    autoBoot = false;
    if (bootTimer !== null) root.clearTimeout(bootTimer);
    bootTimer = null;
    if (!state.active && !gradeOriginal && !sceneOriginal && cssOriginal.length === 0)
      return true;
    state.active = false;
    state.ready = false;
    if (frameHandle) root.cancelAnimationFrame(frameHandle);
    frameHandle = null;
    if (renderTarget && renderWrapper && renderTarget.render === renderWrapper)
      renderTarget.render = renderOriginal;
    renderTarget = null;
    renderOriginal = null;
    renderWrapper = null;
    if (graphicsApi && setEnabledWrapper && graphicsApi.setEnabled === setEnabledWrapper)
      graphicsApi.setEnabled = setEnabledOriginal;
    graphicsApi = null;
    setEnabledOriginal = null;
    setEnabledWrapper = null;
    if (gradeOriginal && root.CB29Graphics) {
      Object.keys(gradeOriginal).forEach(function (key) {
        var current = root.CB29Graphics.GRADE[key], expected = PRESET[key];
        if (current && expected && current[0] === expected[0] && current[1] === expected[1]) {
          current[0] = gradeOriginal[key][0];
          current[1] = gradeOriginal[key][1];
        }
      });
    }
    cssOriginal.forEach(function (record) {
      var current = record.element.style.getPropertyValue(record.property);
      var priority = record.element.style.getPropertyPriority(record.property);
      if (current !== record.applied ||
          (record.element === amberElement && priority !== "important")) return;
      if (record.value)
        record.element.style.setProperty(record.property, record.value, record.priority);
      else record.element.style.removeProperty(record.property);
    });
    cssOriginal = [];
    amberElement = null;
    liftElement = null;
    if (sceneOriginal) {
      var scene = root.CB19.scene;
      if (sceneOriginal.fog && scene.fog) {
        if (scene.fog.color.getHex() === PRESET.fogColour[0])
          scene.fog.color.setHex(sceneOriginal.fog.color);
        if (scene.fog.near === PRESET.fogNear[0]) scene.fog.near = sceneOriginal.fog.near;
        if (scene.fog.far === PRESET.fogFar[0]) scene.fog.far = sceneOriginal.fog.far;
      }
      if (sceneOriginal.background !== null && scene.background && scene.background.setHex &&
          scene.background.getHex() === PRESET.bg[0])
        scene.background.setHex(sceneOriginal.background);
      if (sceneOriginal.hemi) {
        if (sceneOriginal.hemi.object.color.getHex() === PRESET.hemiSky[0])
          sceneOriginal.hemi.object.color.setHex(sceneOriginal.hemi.sky);
        if (sceneOriginal.hemi.ground !== null &&
            sceneOriginal.hemi.object.groundColor.getHex() === PRESET.hemiGround[0])
          sceneOriginal.hemi.object.groundColor.setHex(sceneOriginal.hemi.ground);
        if (sceneOriginal.hemi.object.intensity === PRESET.hemiInt[0])
          sceneOriginal.hemi.object.intensity = sceneOriginal.hemi.intensity;
      }
      if (sceneOriginal.dir) {
        if (sceneOriginal.dir.object.color.getHex() === PRESET.dirColour[0])
          sceneOriginal.dir.object.color.setHex(sceneOriginal.dir.color);
        if (sceneOriginal.dir.object.intensity === PRESET.dirInt[0])
          sceneOriginal.dir.object.intensity = sceneOriginal.dir.intensity;
      }
      if (sceneOriginal.exposure !== null && root.CB19.renderer &&
          root.CB19.renderer.toneMappingExposure === PRESET.exposure[0])
        root.CB19.renderer.toneMappingExposure = sceneOriginal.exposure;
    }
    gradeOriginal = null;
    sceneOriginal = null;
    return true;
  }
  function boot() {
    if (!autoBoot) return;
    bootTimer = null;
    if (start()) return;
    if (typeof document !== "undefined" && autoBoot && !state.active)
      bootTimer = root.setTimeout(boot, 200);
  }
  root.CB32WorldMood = {
    version: "world-mood-pass-2",
    PRESET: PRESET, state: state, start: start, stop: stop,
    assertSilence: function () {
      return !!(root.CB18 && root.CB18.state &&
        root.CB18.state().silenceT >= 0 &&
        root.CB29Graphics && root.CB29Graphics.assertSilence());
    }
  };
  if (typeof document !== "undefined") boot();
})();
