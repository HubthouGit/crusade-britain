/* J9 interior instance proof, graft after CB61/CB62 and CB30Doors.
   Proposal only: Dot's home is mapped to the authored George Street
   doorway; the church door uses the authored All Saints location.
   No story/canon state is changed. */
(function () {
  "use strict";
  var root = typeof window !== "undefined" ? window : globalThis;
  if (root.CB31InteriorProof) return;

  var KEY = "cb31-interior-instance-v1";
  var POCKET = { x: 58, z: -24 };
  var ROOM = { w: 9, d: 7, doorX: 1.8, doorZ: 3.15 };
  var EXIT_RADIUS = 0.62;
  var FADE_MS = 320;
  var definitions = {
    "proof-pub": {
      door: null,
      layout: "pub",
      title: "The Proof Arms",
      parts: [
        ["box", 0, -0.03, 0, 9, 0.08, 7, 0, 0x51483e],
        ["box", 0, 1.5, -3.55, 9, 3, 0.15, 0, 0x5a5550],
        ["box", 4.55, 1.5, 0, 0.15, 3, 7, 0, 0x474744],
        ["box", 0, 0.48, 3.55, 2.5, 0.96, 0.14, 0, 0x61564b],
        ["box", 2.75, 0.98, -1.75, 4.2, 1.05, 0.7, 0, 0x513b2c],
        ["box", 2.75, 1.65, -1.75, 4.3, 0.12, 0.82, 0, 0x876039],
        ["cyl", -2.5, 0.62, -1.8, 0.3, 1.1, 0.3, 0, 0x49372c],
        ["box", -3.25, 0.42, -2, 1.35, 0.12, 0.8, 0, 0x75563d],
        ["box", -2.8, 1.18, 1.4, 1.7, 0.14, 0.6, 0, 0x4b4038],
        ["box", -2.8, 1.55, 1.4, 1.7, 0.1, 0.6, 0, 0xb17a42],
        ["box", 0, 2.25, -2.8, 2.2, 0.05, 0.05, 0, 0xffb45e]
      ]
    },
    "j9-dot-home": {
      door: { x: -31.5, z: 14 },
      layout: "terrace front room",
      title: "Dot's front room",
      parts: [
        ["box", 0, -0.03, 0, 9, 0.08, 7, 0, 0x51483e],
        ["box", 0, 1.48, -3.55, 9, 2.96, 0.15, 0, 0x65615a],
        ["box", 4.55, 1.48, 0, 0.15, 2.96, 7, 0, 0x4b4b46],
        ["box", -4.55, 0.52, 0, 0.15, 1.04, 7, 0, 0x6a655d],
        ["box", -2.3, 0.48, -1.6, 2.2, 0.96, 0.18, 0, 0x4c5558],
        ["box", -2.3, 0.98, -1.6, 2.35, 0.12, 0.92, 0, 0x697276],
        ["box", -2.3, 1.32, -1.22, 2.1, 0.15, 0.16, 0, 0x5d6263],
        ["box", 2.35, 0.5, -2.8, 1.55, 0.9, 0.64, 0, 0x675741],
        ["cyl", 2.35, 1.04, -2.8, 0.08, 0.25, 0.08, 0, 0x303438],
        ["box", 3.8, 1.55, -1.1, 0.04, 1.15, 1.25, 0, 0x84684a],
        ["box", 3.8, 1.55, -1.08, 0.03, 0.88, 0.96, 0, 0x4d565a],
        ["cyl", -3.3, 1.45, 2.5, 0.03, 0.72, 0.03, 0, 0x9aa0a4],
        ["cyl", -3.3, 1.04, 2.5, 0.19, 0.08, 0.19, 0, 0x78705f],
        ["box", 0.1, 0.1, 3.48, 0.8, 0.2, 0.08, 0, 0x3e4448],
        ["box", 0.1, 0.38, 3.48, 0.62, 0.1, 0.1, 0, 0xb28b4f]
      ]
    },
    "j9-all-saints-church": {
      door: { x: 14, z: -19 },
      layout: "All Saints nave",
      title: "All Saints — sanctuary",
      parts: [
        ["box", 0, -0.03, 0, 12, 0.08, 10, 0, 0x666058],
        ["box", 0, 2.35, -5.05, 12, 4.7, 0.15, 0, 0x716f69],
        ["box", 6.05, 2.35, 0, 0.15, 4.7, 10, 0, 0x65635e],
        ["box", -6.05, 0.52, 0, 0.15, 1.04, 10, 0, 0x6f6b63],
        ["box", -0.2, 0.45, -3.25, 2.2, 0.9, 0.44, 0, 0x493e34],
        ["box", -0.2, 0.92, -3.25, 2.24, 0.08, 0.48, 0, 0x78624a],
        ["box", -0.2, 0.45, -1.65, 2.2, 0.9, 0.44, 0, 0x493e34],
        ["box", -0.2, 0.92, -1.65, 2.24, 0.08, 0.48, 0, 0x78624a],
        ["box", -0.2, 0.45, 0, 2.2, 0.9, 0.44, 0, 0x493e34],
        ["box", -0.2, 0.92, 0, 2.24, 0.08, 0.48, 0, 0x78624a],
        ["box", -0.2, 0.45, 1.65, 2.2, 0.9, 0.44, 0, 0x493e34],
        ["box", -0.2, 0.92, 1.65, 2.24, 0.08, 0.48, 0, 0x78624a],
        ["box", 3.9, 0.65, -3.3, 2.2, 0.18, 0.86, 0, 0x625548],
        ["cyl", 4.45, 0.3, -3.3, 0.1, 0.52, 0.1, 0, 0x8f8b80],
        ["cyl", 4.45, 0.88, -3.3, 0.11, 0.25, 0.11, 0, 0xd8cba6],
        ["box", 0, 0.03, 4.95, 2.2, 0.08, 0.1, 0, 0x454744]
      ]
    }
  };
  var SILENCE = Object.freeze({
    indoorCasters: 0, indoorEnemies: 0, combat: false,
    transition: "fade", fadeMs: FADE_MS
  });
  var state = {
    mounted: false, current: null, transition: null, returnPos: null,
    roots: [], enemies: [], rooms: Object.create(null), doors: [],
    card: null, errors: []
  };
  var frameHandle = null;
  var cssAdded = false;
  var renderTarget = null, renderOriginal = null, renderWrapper = null;

  function gameReady() {
    return !!(root.CB18 && root.CB19 && root.CB19.scene &&
      root.CBInteriors && root.CB30Doors);
  }
  function zone2Active() {
    try {
      return !!(root.CBDistrictTemplate &&
        root.CBDistrictTemplate.state().activeId === "hastings-old-town");
    } catch (e) { return false; }
  }
  function appendCss() {
    if (cssAdded || typeof document === "undefined" || !document.head) return;
    var style = document.createElement("style");
    style.id = "cb31-interiors-style";
    style.textContent =
      "#cb31-fade{position:fixed;inset:0;background:#05070a;opacity:0;" +
      "z-index:1000;pointer-events:none;transition:opacity 160ms linear}" +
      "#cb31-threshold{position:fixed;left:50%;top:calc(66px + env(safe-area-inset-top));" +
      "transform:translateX(-50%);z-index:81;width:min(440px,94vw);display:none;" +
      "padding:10px 12px;border:1px solid #c59b55;border-radius:10px;" +
      "background:rgba(8,12,16,.94);color:#f2ead8;font:14px Georgia,serif}" +
      "#cb31-threshold button{min-height:44px;margin:4px;padding:7px 10px}";
    document.head.appendChild(style);
    var fade = document.createElement("div");
    fade.id = "cb31-fade";
    document.body.appendChild(fade);
    var card = document.createElement("div");
    card.id = "cb31-threshold";
    document.body.appendChild(card);
    state.card = card;
    cssAdded = true;
  }
  function fadeSwap(fn) {
    if (state.transition) return false;
    var reduce = false;
    try {
      reduce = root.matchMedia &&
        root.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {}
    state.transition = { at: Date.now(), phase: "fade-in" };
    var el = typeof document !== "undefined" && document.getElementById("cb31-fade");
    if (!el || reduce) {
      try { fn(); }
      finally { state.transition = null; }
      return true;
    }
    el.style.opacity = "1";
    setTimeout(function () {
      try {
        fn();
        state.transition.phase = "fade-out";
        setTimeout(function () {
          el.style.opacity = "0";
          setTimeout(function () { state.transition = null; }, FADE_MS / 2);
        }, FADE_MS / 2);
      } catch (e) {
        state.errors.push(String(e && e.message || e));
        el.style.opacity = "0";
        state.transition = null;
      }
    }, FADE_MS / 2);
    return true;
  }
  function makeDef(id) {
    if (id === "proof-pub") return root.CBInteriors.get(id);
    var common = {
      id: id, district: "hastings-old-town", kind: id === "j9-all-saints-church" ? "sacred" : "building",
      label: id === "j9-dot-home" ? "Dot's front room" : "All Saints — sanctuary",
      door: { seamless: true, state: id === "j9-dot-home" ? "wary" : "open" },
      transition: "fade", fadeMs: FADE_MS,
      transitionReason: "Neil approved a brief fade for J9 building/sacred instances.",
      rooms: id === "j9-dot-home"
        ? [{ id: "front-room", links: ["kitchen"] }, { id: "kitchen", links: ["front-room"] }]
        : [{ id: "nave", links: ["porch"] }, { id: "porch", links: ["nave"] }],
      entryRoom: id === "j9-dot-home" ? "front-room" : "nave",
      exitRoom: id === "j9-dot-home" ? "front-room" : "nave",
      npcs: id === "j9-dot-home" ? ["dot-dover"] : [],
      services: id === "j9-dot-home" ? ["rested", "save", "noticeboard"] : ["rested", "save"],
      sanctuary: true, silenceCasters: 0, enemies: [],
      dressing: {
        grey: { lamps: "cold", windows: "curtained" },
        freed: { lamps: "warm", windows: "open" }
      },
      budget: { drawCalls: id === "j9-dot-home" ? 18 : 20, tris: 12000 },
      saveKey: id === "j9-dot-home" ? "cb-interior-dot-home" : "cb-interior-all-saints"
    };
    return common;
  }
  function registerDefinitions() {
    var issues = [];
    ["j9-dot-home", "j9-all-saints-church"].forEach(function (id) {
      if (root.CBInteriors.get(id)) return;
      var r = root.CBInteriors.register(makeDef(id));
      if (!r.ok) issues.push(id + ": " + (r.errors || []).join("; "));
    });
    if (issues.length) throw new Error(issues.join(" | "));
  }
  function makeParts(id) {
    var def = definitions[id], parts = def.parts.map(function (part) {
      var copy = part.slice();
      copy[1] += POCKET.x;
      copy[3] += POCKET.z;
      return copy;
    });
    var width = id === "j9-all-saints-church" ? 12 : ROOM.w;
    var depth = id === "j9-all-saints-church" ? 10 : ROOM.d;
    var halfW = width / 2, halfD = depth / 2;
    var dx = ROOM.doorX, doorW = 0.762, wall = id === "j9-all-saints-church" ? 4.2 : 2.85;
    parts.push(["box", POCKET.x, 0, POCKET.z - halfD, width, 0.12, 0.14, 0, 0x615c54]);
    parts.push(["box", POCKET.x - halfW, wall / 2, POCKET.z,
      0.14, wall, depth, 0, id === "j9-all-saints-church" ? 0x716f69 : 0x65615a]);
    parts.push(["box", POCKET.x + halfW, wall / 2, POCKET.z,
      0.14, wall, depth, 0, id === "j9-all-saints-church" ? 0x65635e : 0x4b4b46]);
    parts.push(["box", POCKET.x + (dx - doorW / 2 - halfW) / 2, 1.42,
      POCKET.z + halfD, dx + halfW - doorW / 2, wall * 0.68, 0.14, 0,
      id === "j9-all-saints-church" ? 0x77746d : 0x6a655d]);
    parts.push(["box", POCKET.x + (halfW + dx + doorW / 2) / 2, 1.42,
      POCKET.z + halfD, halfW - dx - doorW / 2, wall * 0.68, 0.14, 0,
      id === "j9-all-saints-church" ? 0x77746d : 0x6a655d]);
    return parts;
  }
  function buildRoom(id) {
    if (state.rooms[id]) return state.rooms[id];
    if (!root.CB19 || !root.CB19.buildParts || !root.CB19.heroMesh)
      throw new Error("CB19 room builder is not ready");
    var mesh = root.CB19.buildParts(makeParts(id), root.CB19.heroMesh.mat);
    if (!mesh) throw new Error("CB19.buildParts failed for " + id);
    mesh.name = "cb31-interior-" + id;
    mesh.visible = false;
    mesh.userData = Object.assign({}, mesh.userData, { cb31Interior: id });
    root.CB19.scene.add(mesh);
    state.rooms[id] = mesh;
    return mesh;
  }
  function restoreRoots() {
    if (renderTarget && renderWrapper && renderTarget.render === renderWrapper)
      renderTarget.render = renderOriginal;
    renderTarget = null;
    renderOriginal = null;
    renderWrapper = null;
    state.roots.forEach(function (rec) {
      if (rec.object) rec.object.visible = rec.visible;
    });
    state.roots = [];
  }
  function guardInteriorRender() {
    var renderer = root.CB19 && root.CB19.renderer;
    if (!renderer || typeof renderer.render !== "function")
      throw new Error("Renderer unavailable while entering interior");
    if (renderTarget === renderer && renderer.render === renderWrapper) return;
    renderTarget = renderer;
    renderOriginal = renderer.render;
    renderWrapper = function () {
      if (!state.current || arguments[0] !== root.CB19.scene)
        return renderOriginal.apply(this, arguments);
      var changed = [];
      state.roots.forEach(function (rec) {
        if (rec.object && rec.object.visible) {
          changed.push({ object: rec.object, visible: rec.object.visible });
          rec.object.visible = false;
        }
      });
      try { return renderOriginal.apply(this, arguments); }
      finally {
        changed.forEach(function (rec) { rec.object.visible = rec.visible; });
      }
    };
    renderer.render = renderWrapper;
  }
  function hideExterior(room) {
    var scene = root.CB19.scene, hero = root.CB19.heroMesh && root.CB19.heroMesh.group;
    var actors = new Set(state.enemies.map(function (rec) { return rec.mesh; }));
    state.roots = [];
    scene.children.slice().forEach(function (object) {
      if (object === hero || object === room || object.isLight || object.isCamera ||
          actors.has(object)) return;
      state.roots.push({ object: object, visible: object.visible });
      object.visible = false;
    });
    guardInteriorRender();
  }
  function pauseEnemies() {
    var enemies = root.CB18.enemies();
    var saved = state.enemies.slice();
    try {
      enemies.forEach(function (enemy) {
        if (!enemy || saved.some(function (rec) { return rec.enemy === enemy; })) return;
        var desc = Object.getOwnPropertyDescriptor(enemy, "active");
        if (!enemy.dead && (!desc || !desc.configurable || desc.get || desc.set))
          throw new Error("Cannot safely pause enemy " + (enemy.id || enemy.kind));
        var mesh = enemy.mesh || (enemy.fig && enemy.fig.group) || null;
        var rec = { enemy: enemy, descriptor: desc, mesh: mesh,
          visible: mesh ? mesh.visible : null };
        saved.push(rec);
        if (!enemy.dead) Object.defineProperty(enemy, "active", {
          configurable: true, enumerable: desc.enumerable,
          get: function () { return false; },
          set: function () {}
        });
        if (mesh) mesh.visible = false;
      });
    } catch (e) {
      saved.slice(state.enemies.length).forEach(function (rec) {
        if (rec.descriptor && !rec.enemy.dead)
          Object.defineProperty(rec.enemy, "active", rec.descriptor);
        if (rec.mesh) rec.mesh.visible = rec.visible;
      });
      throw e;
    }
    state.enemies = saved;
  }
  function resumeEnemies() {
    state.enemies.forEach(function (rec) {
      if (rec.descriptor && !rec.enemy.dead)
        Object.defineProperty(rec.enemy, "active", rec.descriptor);
      if (rec.mesh) rec.mesh.visible = rec.visible;
    });
    state.enemies = [];
  }
  function hero() { return root.CB18 && root.CB18.hero; }
  function setHero(x, z, yaw) {
    var h = hero();
    if (!h) throw new Error("Hero unavailable during interior swap");
    if (root.CB18.setHeroPos) root.CB18.setHeroPos(x, z);
    else { h.x = x; h.z = z; }
    if (typeof yaw === "number") h.yaw = yaw;
  }
  function save() {
    try {
      var h = hero();
      localStorage.setItem(KEY, JSON.stringify({
        v: 1, snapshot: root.CBInteriors.snapshot(),
        districtId: root.CBDistrictTemplate.state().activeId,
        returnPos: state.returnPos,
        hero: h ? { x: h.x, z: h.z, yaw: h.yaw } : null
      }));
    } catch (e) {
      state.errors.push("save: " + String(e && e.message || e));
    }
  }
  function restoreSave() {
    var raw;
    try { raw = JSON.parse(localStorage.getItem(KEY) || "null"); }
    catch (e) {
      state.errors.push("invalid save JSON: " + String(e && e.message || e));
      localStorage.removeItem(KEY);
      return;
    }
    if (!raw || raw.v !== 1) return;
    var pos = raw.returnPos;
    var validDistrict = ["zone1-st-leonards", "hastings-old-town"]
      .indexOf(raw.districtId) >= 0;
    if (pos && Number.isFinite(pos.x) && Number.isFinite(pos.z) &&
        Math.abs(pos.x) <= 100 && Math.abs(pos.z) <= 100 &&
        validDistrict) {
      var district = root.CBDistrictTemplate.state().activeId === raw.districtId
        ? { ok: true }
        : root.CBDistrictTemplate.swapTo(raw.districtId, null, Date.now() + 2000);
      if (!district.ok || !root.CBInteriors.restore(raw.snapshot).ok) {
        state.errors.push("rejected invalid interior save");
        localStorage.removeItem(KEY);
        return;
      }
      state.returnPos = { x: pos.x, z: pos.z,
        yaw: Number.isFinite(pos.yaw) ? pos.yaw : 0 };
      state.restorePending = root.CBInteriors.current();
    } else {
      state.errors.push("rejected invalid interior save");
      localStorage.removeItem(KEY);
    }
  }
  function doorState(id) {
    if (id === "proof-pub") return "open";
    if (!zone2Active()) return "sealed";
    if (id === "j9-dot-home") return "wary";
    return zone2Active() ? "open" : "sealed";
  }
  function renderThreshold(id) {
    if (!state.card) return;
    var def = definitions[id];
    state.card.innerHTML = "<b>" + def.title + "</b><p>“Kettle's cold, " +
      "stranger. Talk quick, and quiet.”</p><button data-choice='enter'>Sway the keeper</button>" +
      "<button data-choice='leave'>Step back</button>";
    state.card.style.display = "block";
    state.card.querySelectorAll("[data-choice]").forEach(function (button) {
      button.addEventListener("click", function () {
        state.card.style.display = "none";
        if (button.dataset.choice === "enter") {
          state.swayed = true;
          setHero(doorDefinitions[id].x, doorDefinitions[id].z + 1.1);
        }
      });
    });
  }
  function beginEnter(id, options) {
    options = options || {};
    if (state.current || state.transition) return { ok: false, reason: "busy or already inside" };
    if (id !== "proof-pub" && !zone2Active())
      return { ok: false, reason: "interior belongs to Hastings Old Town" };
    var door = doorDefinitions[id];
    if (!options.restore && id !== "proof-pub" && doorState(id) === "sealed")
      return { ok: false, reason: "door is sealed until its area is freed" };
    if (!options.restore && id === "j9-dot-home" && !state.swayed) {
      renderThreshold(id);
      return { ok: false, reason: "wary threshold talk shown at the top" };
    }
    var h = hero();
    if (!h) return { ok: false, reason: "hero unavailable" };
    var target = root.CBInteriors.current();
    if (!options.restore && target !== id) {
      var crossing = root.CBInteriors.crossThreshold(id, {
        doorState: id === "j9-dot-home" ? "wary" : "open",
        swayed: id === "j9-dot-home" && !!state.swayed
      });
      if (!crossing.ok) return crossing;
    }
    var previousReturnPos = state.returnPos;
    if (!state.returnPos)
      state.returnPos = { x: h.x, z: h.z, yaw: h.yaw || 0 };
    var room;
    try {
      room = buildRoom(id);
      state.current = id;
      fadeSwap(function () {
        try {
          pauseEnemies();
          hideExterior(room);
          room.visible = true;
          setHero(POCKET.x, POCKET.z + 2.45, Math.PI);
          state.swayed = false;
          save();
        } catch (e) {
          room.visible = false;
          restoreRoots();
          resumeEnemies();
          state.current = null;
          state.returnPos = previousReturnPos;
          if (root.CBInteriors.current()) root.CBInteriors.exitInstance();
          throw e;
        }
      });
    } catch (e) {
      if (target !== id && root.CBInteriors.current() === id)
        root.CBInteriors.exitInstance();
      restoreRoots();
      resumeEnemies();
      var failedRoom = state.rooms[id];
      if (failedRoom) failedRoom.visible = false;
      state.current = null;
      state.returnPos = previousReturnPos;
      state.errors.push("enter " + id + ": " + String(e && e.message || e));
      return { ok: false, reason: String(e && e.message || e) };
    }
    return { ok: true, id: id, transition: "fade", fadeMs: FADE_MS };
  }
  function beginExit() {
    var id = state.current;
    if (!id || state.transition) return { ok: false, reason: "not inside" };
    fadeSwap(function () {
      if (id === "proof-pub" && root.CBPubs && root.CBPubs.close)
        root.CBPubs.close();
      if (root.CBInteriors.current())
        root.CBInteriors.exitInstance();
      var room = state.rooms[id];
      if (room) room.visible = false;
      resumeEnemies();
      var pos = state.returnPos;
      state.current = null;
      state.restorePending = null;
      state.returnPos = null;
      if (pos) setHero(pos.x, pos.z, pos.yaw);
      root.requestAnimationFrame(restoreRoots);
      try { localStorage.removeItem(KEY); } catch (e) {
        state.errors.push("clear save: " + String(e && e.message || e));
      }
    });
    return { ok: true, transition: "fade", fadeMs: FADE_MS };
  }
  var doorDefinitions = {
    "proof-pub": { x: -24, z: -28 },
    "j9-dot-home": { x: -31.5, z: 14 },
    "j9-all-saints-church": { x: 14, z: -19 }
  };
  function registerDoors() {
    ["j9-dot-home", "j9-all-saints-church"].forEach(function (id) {
      var def = doorDefinitions[id];
      var result = root.CB30Doors.register({
        id: "j9-" + id, label: definitions[id].title, kind: "instance",
        ext: { x: def.x, z: def.z, triggerR: 1.7 },
        state: function () { return doorState(id); },
        inside: function () { return state.current === id; },
        enter: function () { return beginEnter(id).ok; },
        exit: function () { return beginExit().ok; }
      });
      if (!result.ok && !/duplicate/.test(result.reason || ""))
        throw new Error("door register " + id + ": " + result.reason);
      state.doors.push(id);
    });
  }
  function syncPub() {
    var legacyInside = root.CB28Interiors && root.CB28Interiors.state &&
      root.CB28Interiors.state().inside;
    if (!state.current && root.CBInteriors.current() === "proof-pub" &&
        !legacyInside)
      beginEnter("proof-pub");
  }
  function tick() {
    if (!state.mounted) return;
    if (gameReady()) {
      syncPub();
    }
    if (gameReady() && state.restorePending && !state.current && root.CB18.state().started) {
      var id = state.restorePending;
      state.current = id;
      var room = buildRoom(id);
      try {
        pauseEnemies(); hideExterior(room); room.visible = true;
        setHero(POCKET.x, POCKET.z + 2.45, Math.PI);
        save();
      } catch (e) { state.errors.push("restore scene: " + String(e && e.message || e)); }
      state.restorePending = null;
    }
    if (gameReady() && state.current && !state.transition) {
      try { pauseEnemies(); }
      catch (e) { state.errors.push("enemy pause: " + String(e && e.message || e)); }
      var h = hero(), def = definitions[state.current];
      if (h && Math.abs(h.x - (POCKET.x + ROOM.doorX)) < EXIT_RADIUS &&
          h.z >= POCKET.z + ROOM.doorZ)
        beginExit();
    }
    frameHandle = root.requestAnimationFrame(tick);
  }
  function start() {
    if (state.mounted || !gameReady()) return false;
    appendCss();
    registerDefinitions();
    registerDoors();
    restoreSave();
    state.mounted = true;
    frameHandle = root.requestAnimationFrame(tick);
    return true;
  }
  function stop() {
    if (frameHandle) root.cancelAnimationFrame(frameHandle);
    state.mounted = false;
    if (state.transition) {
      var finishStop = function () {
        if (state.transition) { setTimeout(finishStop, 16); return; }
        if (state.current) {
          var result = beginExit();
          if (result.ok) { finishStop(); return; }
        }
        disposeRooms();
      };
      finishStop();
      return true;
    }
    if (state.current) {
      var result = beginExit();
      if (!result.ok) return false;
      var waitForExit = function () {
        if (state.transition) { setTimeout(waitForExit, 16); return; }
        disposeRooms();
      };
      waitForExit();
      return true;
    }
    disposeRooms();
    return true;
  }
  function disposeRooms() {
    restoreRoots();
    resumeEnemies();
    Object.keys(state.rooms).forEach(function (id) {
      var room = state.rooms[id];
      if (room.parent) room.parent.remove(room);
      room.traverse(function (object) {
        if (object.geometry && object.geometry.dispose) object.geometry.dispose();
        if (object.material && object.material.dispose) object.material.dispose();
      });
    });
    state.rooms = Object.create(null);
  }
  var api = {
    version: "j9-interior-instances-1",
    SILENCE: SILENCE, definitions: definitions, state: state,
    start: start, stop: stop,
    enter: function (id) { return beginEnter(id); },
    exit: beginExit,
    validate: function () {
      if (!gameReady()) return { ok: false, reason: "game APIs missing" };
      var checks = [];
      ["proof-pub", "j9-dot-home", "j9-all-saints-church"].forEach(function (id) {
        var d = root.CBInteriors.get(id);
        var v = d && root.CBInteriors.validateInstance(d);
        checks.push({ id: id, pass: !!(v && v.ok), errors: v ? v.errors : ["not registered"] });
      });
      return { ok: checks.every(function (c) { return c.pass; }) &&
          SILENCE.indoorCasters === 0 && SILENCE.indoorEnemies === 0,
        checks: checks, fadeMs: FADE_MS,
        proposalOnly: ["Dot's George Street home", "All Saints church entrance"] };
    }
  };
  root.CB31InteriorProof = api;
  if (typeof document !== "undefined") {
    var boot = function () {
      var attempts = 0;
      function poll() {
        if (start()) return;
        if (++attempts < 120) setTimeout(poll, 250);
        else state.errors.push("J9 prerequisites not ready");
      }
      poll();
    };
    if (document.readyState === "loading")
      document.addEventListener("DOMContentLoaded", boot, { once: true });
    else boot();
  }
})();
