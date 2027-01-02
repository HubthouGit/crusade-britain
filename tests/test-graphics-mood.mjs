import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import vm from "node:vm";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const game = process.env.CB_GAME_PATH || path.join(root, "game/Crusade_Britain_v72_PhoneHUD.html");
const source = path.resolve(game);
const expectedHash = "c7395d3d0db00b39d809f80e9cabbd1376fd0c889a09a2983bd165a3456db307";
assert.equal(createHash("sha256").update(readFileSync(source)).digest("hex"), expectedHash,
  "This verification requires the exact v72 PhoneHUD build");
const overlay = readFileSync(path.join(root, "docs/team/developer/GRAPHICS_MOOD_PASS.js"), "utf8");
const profile = mkdtempSync(path.join(tmpdir(), "cb-mood-"));
const screenshotPrefix = `graphics-mood-${Date.now().toString(36)}-${process.pid}`;
let browser, socket, chromeStderr = "", step = "launch";
const errors = [], consoleErrors = [], screenshots = [];
{
  let timerId = 0;
  const timers = new Map();
  const mockRoot = {
    document: { body: { children: [] }, getElementById() { return null; } },
    setTimeout(fn) { const id = ++timerId; timers.set(id, fn); return id; },
    clearTimeout(id) { timers.delete(id); }
  };
  vm.runInNewContext(overlay, { window: mockRoot, document: mockRoot.document });
  assert.equal(timers.size, 1, "Unready mood pass should wait for graphics APIs");
  const queuedRetry = [...timers.values()][0];
  mockRoot.CB32WorldMood.stop();
  assert.equal(timers.size, 0, "stop() must cancel the readiness retry");
  queuedRetry();
  assert.equal(mockRoot.CB32WorldMood.state.active, false,
    "A queued readiness retry must not reactivate a stopped overlay");
}
try {
  step = "domain setup";
  browser = spawn(process.env.CHROME_BIN || "google-chrome", [
    "--headless=new", "--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader",
    "--enable-webgl", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader",
    "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"
  ], { stdio: ["ignore", "ignore", "pipe"], env: { ...process.env,
    TMPDIR: profile, XDG_CACHE_HOME: profile, XDG_CONFIG_HOME: profile } });
  browser.stderr.on("data", (chunk) => { chromeStderr = (chromeStderr + chunk).slice(-6000); });
  let port;
  for (let i = 0; i < 150 && !port; i++) {
    try { [port] = readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").trim().split("\n"); }
    catch {
      if (browser.exitCode !== null) throw new Error(`Chrome exited: ${browser.exitCode}`);
      await delay(100);
    }
  }
  assert(port, `Chrome DevTools did not start: ${chromeStderr}`);
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const page = targets.find((target) => target.type === "page");
  assert(page, "Chrome page not found");
  socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  let id = 0;
  const pending = new Map();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.method === "Runtime.exceptionThrown")
      errors.push({ step, error: message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text });
    if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error")
      consoleErrors.push({ step, error: message.params.args.map((a) => a.value ?? a.description).join(" ") });
    const entry = pending.get(message.id);
    if (entry) {
      pending.delete(message.id);
      clearTimeout(entry.timer);
      if (message.error) entry.reject(new Error(message.error.message));
      else entry.resolve(message.result);
    }
  });
  function command(method, params = {}) {
    return new Promise((resolve, reject) => {
      const requestId = ++id;
      const timer = setTimeout(() => {
        pending.delete(requestId);
        reject(new Error(`CDP timeout: ${method}`));
      }, 90000);
      pending.set(requestId, { resolve, reject, timer });
      socket.send(JSON.stringify({ id: requestId, method, params }));
    });
  }
  async function evaluate(expression) {
    const result = await command("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  }
  async function until(expression, label, attempts = 150) {
    for (let i = 0; i < attempts; i++) {
      if (await evaluate(expression)) return;
      await delay(200);
    }
    throw new Error(`Timed out: ${label}`);
  }
  async function capture(name) {
    const shot = await command("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
    screenshots.push({ name, data: Buffer.from(shot.data, "base64") });
  }
  async function cameraSnapshot() {
    return evaluate(`(() => {
      const c = CB19.camera;
      return { position:[c.position.x,c.position.y,c.position.z],
        quaternion:[c.quaternion.x,c.quaternion.y,c.quaternion.z,c.quaternion.w],
        fov:c.fov, zoom:c.zoom, aspect:c.aspect,
        regions:Object.fromEntries([
          ["norman",[-32,-26]],["mercatoria",[-47,10]]
        ].map(([name,[x,z]]) => {
          const p=c.position.clone().set(x,0,z).project(c);
          return [name,{x:p.x,y:p.y,z:p.z,inside:p.x>=-1&&p.x<=1&&p.y>=-1&&p.y<=1&&p.z>=-1&&p.z<=1}];
        }))
      };
    })()`);
  }
  async function viewport(width, height, shotName) {
    await command("Emulation.setDeviceMetricsOverride", {
      width, height, deviceScaleFactor: 1, mobile: true
    });
    await delay(300);
    await capture(shotName);
    await evaluate(`(() => {
      window.__moodFrameSamples = [];
      function frame(now) {
        window.__moodFrameSamples.push(now);
        if (window.__moodFrameSamples.length < 61) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    })()`);
    await delay(1200);
    return await evaluate(`(() => {
      const deltas = window.__moodFrameSamples.slice(1)
        .map((t, i) => t - window.__moodFrameSamples[i]).sort((a, b) => a - b);
      return { samples:window.__moodFrameSamples.length,
        medianFrameMs:deltas.length ? deltas[Math.floor(deltas.length * 0.5)] : null,
        p95FrameMs:deltas.length ? deltas[Math.floor(deltas.length * 0.95)] : null };
    })()`);
  }

  await command("Runtime.enable");
  await command("Page.enable");
  await command("Network.enable");
  await command("Network.setBlockedURLs", { urls: ["http://*", "https://*"] });
  const url = `${pathToFileURL(source).href}?tier=medium&tex=proc&gfx=full&graphics-test=1`;
  step = "v72 navigation";
  await command("Emulation.setDeviceMetricsOverride", {
    width: 740, height: 360, deviceScaleFactor: 1, mobile: true
  });
  await command("Page.navigate", { url });
  await until(`location.href === ${JSON.stringify(url)} && document.readyState === "complete"`, "HTML load");
  step = "graphics API startup";
  await until("!!(window.CB18 && window.CB19 && window.CB29Graphics)", "graphics APIs");
  await evaluate("document.getElementById('start').click()");
  await until("CB18.state().started", "game start");
  await delay(500);

  step = "baseline capture";
  const baseline = await evaluate(`(() => {
    const scene = CB19.scene, renderer = CB19.renderer, materials = [];
    const seen = new Set(), lights = [];
    let objects = 0, meshes = 0;
    let hemiIntensity = null;
    scene.traverse(o => {
      objects++;
      if (o.isMesh) meshes++;
      if (o.isHemisphereLight && hemiIntensity === null) hemiIntensity = o.intensity;
      if (o.isLight) lights.push(o.uuid);
      const list = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of list) if (m && !seen.has(m.uuid)) {
        seen.add(m.uuid);
        materials.push({ id: m.uuid, type: m.type, roughness: m.roughness,
          metalness: m.metalness, color: m.color?.getHex(),
          envMapIntensity: m.envMapIntensity, map: !!m.map,
          hook: typeof m.customProgramCacheKey === 'function' ? m.customProgramCacheKey() : null,
          localAreaHook: typeof m.onBeforeCompile === 'function' &&
            m.onBeforeCompile.toString().includes("uLibAreas") });
      }
    });
    return {
      calls: CB18.state().calls, tris: CB18.state().tris, objects, meshes,
      textures: renderer.info.memory.textures, programs: renderer.info.programs.length,
      lights, materials, lib: CB18.liberation(), exposure:renderer.toneMappingExposure,
      hemiIntensity,
      wetTuned: CB29Graphics.state().wetTuned,
      grade: Object.fromEntries(Object.entries(CB29Graphics.GRADE)
        .map(([k, v]) => [k, Array.isArray(v) ? v.slice() : v])),
      amber: document.getElementById("amber21")?.style.opacity ?? "",
      lift:[...document.body.children].find(e =>
        e.style?.background?.includes("255, 205, 140"))?.style.opacity ?? "",
      graphics: CB29Graphics.state(), silence: CB29Graphics.assertSilence()
    };
  })()`);
  assert(baseline.wetTuned > 0, "v72 CB29 asphalt/paving signatures were not applied");
  const asphalt = baseline.materials.filter((m) => m.map && m.type === "MeshStandardMaterial" &&
    Math.abs(m.metalness - 0.08) < 0.011);
  const paving = baseline.materials.filter((m) => m.map && m.type === "MeshStandardMaterial" &&
    Math.abs(m.metalness - 0.02) < 0.011);
  assert(asphalt.length > 0, "v72 has no mapped asphalt signature (.08 metalness)");
  assert(paving.length > 0, "v72 has no mapped paving signature (.02 metalness)");
  assert(asphalt.every((m) => m.roughness >= 0.6 && m.roughness <= 0.8),
    "v72 mapped asphalt roughness is outside the non-mirror sheen range");
  assert(paving.every((m) => m.roughness >= 0.6 && m.roughness <= 0.8),
    "v72 mapped paving roughness is outside the non-mirror sheen range");
  assert(asphalt.every((m) => Math.abs(m.envMapIntensity - 0.45) < 0.001) &&
    paving.every((m) => Math.abs(m.envMapIntensity - 0.45) < 0.001),
    "v72 mapped asphalt/paving envMapIntensity differs from its source-tuned sheen value");
  const localAreaHooks = baseline.materials.filter((m) => m.localAreaHook).length;

  await evaluate(`window.__moodOriginalRender = CB19.renderer.render;
    window.__moodOriginalSetEnabled = CB29Graphics.setEnabled`);
  await evaluate(overlay);
  await until("CB32WorldMood && CB32WorldMood.state.ready", "mood overlay");
  await delay(700);
  const cadence = await evaluate(`(() => ({
    health:CB32WorldMood.state.healthChecks,
    scans:CB32WorldMood.state.layerScans
  }))()`);

  step = "weather grade, local warmth and writer-order isolation";
  const grey = await evaluate(`(() => {
    const s = CB19.scene, renderer = CB19.renderer;
    const values = {};
    s.traverse(o => {
      if (o.isHemisphereLight && !values.hemi)
        values.hemi = { sky:o.color.getHex(), ground:o.groundColor.getHex(), intensity:o.intensity };
      if (o.isDirectionalLight && !values.dir)
        values.dir = { color:o.color.getHex(), intensity:o.intensity };
    });
    const lift = [...document.body.children].find(e =>
      e.style?.background?.includes("255, 205, 140")) || null;
    return { grade0: CB29Graphics.gradeAt(0), grade1: CB29Graphics.gradeAt(1),
      fog: { color:s.fog.color.getHex(), near:s.fog.near, far:s.fog.far },
      background:s.background.getHex(), exposure:renderer.toneMappingExposure,
      ...values, amber:document.getElementById("amber21")?.style.opacity,
      lift:lift?.style.opacity ?? null, liftFound:!!lift,
      active:CB32WorldMood.state.active, wetTuned:CB29Graphics.state().wetTuned,
      renderGuard:CB19.renderer.render!==window.__moodOriginalRender,
      lifecycleGuard:CB29Graphics.setEnabled!==window.__moodOriginalSetEnabled,
      calls:CB18.state().calls, tris:CB18.state().tris,
      textures:renderer.info.memory.textures, programs:renderer.info.programs.length };
  })()`);
  for (const key of ["exposure", "hemiSky", "hemiGround", "hemiInt", "dirColour",
    "dirInt", "fogColour", "fogNear", "fogFar", "bg", "heroInt", "windowEmissive"])
    assert.deepEqual(grey.grade0[key], grey.grade1[key], `Global weather ${key} must not follow liberation`);
  assert.equal(grey.fog.color, 0x323f4f);
  assert.equal(grey.fog.near, 38);
  assert.equal(grey.fog.far, 122);
  assert.equal(grey.background, 0x1f2a38);
  assert.equal(grey.exposure, 1.14);
  assert.equal(grey.grade0.heroInt, 9, "Global hero-light intensity must stay at its occupied-weather value");
  assert.equal(grey.grade0.windowEmissive, 0.95,
    "Global window-emissive intensity must not follow maximum area liberation");
  assert.equal(grey.renderGuard, true,
    "Global grade must be applied immediately before the existing renderer draws");
  assert.equal(grey.lifecycleGuard, true,
    "Mood must observe CB29 disable synchronously so it cannot overwrite the disabled state");
  assert.deepEqual(grey.hemi, { sky:0x5c6f84, ground:0x262a2e, intensity:1.35 });
  assert.deepEqual(grey.dir, { color:0xb4c2cf, intensity:2.6 });
  assert.equal(grey.active, true);
  assert.equal(grey.amber, "0.18");
  assert.equal(grey.liftFound, true, "v22 warm lift selector must match the actual inline layer");
  assert.equal(grey.lift, "0", "Global warm lift must not wash out the local liberation cue");
  assert.equal(grey.textures, baseline.textures, "Mood pass added textures");
  assert(grey.programs <= baseline.programs, "Mood pass increased shader program count");

  const renderOwnership = await evaluate(`(() => {
    const scene=CB19.scene, renderer=CB19.renderer;
    let hemi=null,dir=null;
    scene.traverse(o=>{
      if(o.isHemisphereLight&&!hemi)hemi=o;
      if(o.isDirectionalLight&&!dir)dir=o;
    });
    scene.fog.color.setHex(0x46586a);scene.fog.near=46;scene.fog.far=136;
    scene.background.setHex(0x2c4258);
    hemi.color.setHex(0x7d94ad);hemi.groundColor.setHex(0x4a3d30);hemi.intensity=1.6;
    dir.color.setHex(0xffd9a8);dir.intensity=3.7;
    renderer.toneMappingExposure=1.28;
    renderer.render(scene,CB19.camera);
    return {fog:scene.fog.color.getHex(),near:scene.fog.near,far:scene.fog.far,
      background:scene.background.getHex(),hemi:hemi.intensity,dir:dir.color.getHex(),
      dirIntensity:dir.intensity,exposure:renderer.toneMappingExposure};
  })()`);
  assert.deepEqual(renderOwnership, {fog:0x323f4f,near:38,far:122,
    background:0x1f2a38,hemi:1.35,dir:0xb4c2cf,dirIntensity:2.6,exposure:1.14},
  "The render-order guard did not reclaim global weather values before drawing");

  const materialState = await evaluate(`(() => {
    const scene = CB19.scene, materials = [], seen = new Set(), lights = [];
    let objects = 0, meshes = 0;
    scene.traverse(o => {
      objects++;
      if (o.isMesh) meshes++;
      if (o.isLight) lights.push(o.uuid);
      for (const m of (Array.isArray(o.material) ? o.material : [o.material]))
        if (m && !seen.has(m.uuid)) {
          seen.add(m.uuid);
          materials.push({ id:m.uuid, type:m.type, roughness:m.roughness,
            metalness:m.metalness, color:m.color?.getHex(),
            envMapIntensity:m.envMapIntensity, map:!!m.map,
            hook:typeof m.customProgramCacheKey === 'function' ? m.customProgramCacheKey() : null,
            localAreaHook:typeof m.onBeforeCompile === 'function' &&
              m.onBeforeCompile.toString().includes("uLibAreas") });
        }
    });
    return { materials, lights, objects, meshes, programs:CB19.renderer.info.programs.length,
      textures:CB19.renderer.info.memory.textures };
  })()`);
  assert.deepEqual(materialState.materials, baseline.materials,
    "Mood pass changed v29 wet material values, CC0 maps, or shader hooks");
  assert.deepEqual(materialState.lights, baseline.lights, "Mood pass added/removed lights");
  assert.equal(materialState.objects, baseline.objects, "Mood pass added/removed scene objects");
  assert.equal(materialState.meshes, baseline.meshes, "Mood pass added/removed meshes");
  assert.equal(materialState.programs, baseline.programs, "Mood pass changed shader program count");
  assert.equal(materialState.textures, baseline.textures, "Mood pass changed texture count");
  assert.equal(materialState.materials.filter((m) => m.hook === "liberation").length,
    baseline.materials.filter((m) => m.hook === "liberation").length,
    "Mood pass changed local uLibAreas shader-hook count");
  assert(cadence.health >= 1 && cadence.health <= 6,
    `Mood lifecycle polling is not throttled (~250ms): ${cadence.health} checks`);
  assert.equal(cadence.scans, 1, "DOM overlays should be located once per activation");
  const moodSelfTest = await evaluate("CB29Graphics.selfTest()");
  assert.deepEqual(moodSelfTest.checks.filter((check) => !check.pass).map((check) => check.name),
    ["exposure grey<freed, bible band", "freed brighter/warmer",
      "fog opens when freed", "hero light eases when freed"],
    "v29 self-test expectations should expose its known conflict with Neil's weather-only global grade");

  const localWarmthBefore = await evaluate(`CB18.liberation()`);
  assert.equal(localWarmthBefore.norman.amount, 0, "Expected the Norman area to start occupied");
  assert(Object.values(localWarmthBefore).some((area) => area.amount === 0),
    "Expected at least one occupied local area");
  await command("Emulation.setDeviceMetricsOverride", {
    width: 915, height: 412, deviceScaleFactor: 1, mobile: true
  });
  await evaluate("CB18.setHeroPos(-40, -7)");
  await delay(1400);
  const cameraBefore = await cameraSnapshot();
  await capture(`${screenshotPrefix}-915x412-occupied.png`);

  step = "settled liberation beside occupied areas";
  await evaluate("CB18.liberate('norman')");
  await until("CB18.liberation().norman.amount > 0.99", "Norman liberation transition", 100);
  await delay(800);
  const localWarmthAfter = await evaluate(`(() => {
    const lib = CB18.liberation();
    return { lib, max:Math.max(...Object.values(lib).map(a => a.amount)),
      grey:Object.entries(lib).filter(([name,a]) => name !== "norman" && a.amount < 0.01)
        .map(([name]) => name) };
  })()`);
  assert(localWarmthAfter.lib.norman.amount > 0.99, "Norman liberation did not settle");
  assert(localWarmthAfter.grey.length > 0, "No still-occupied area remained beside the liberated area");
  assert(localWarmthAfter.lib.mercatoria.amount < 0.01,
    "Mercatoria did not remain occupied beside liberated Norman Road");
  const cameraAfter = await cameraSnapshot();
  const cameraDelta = await evaluate(`(() => {
    const a=${JSON.stringify(cameraBefore)}, b=${JSON.stringify(cameraAfter)};
    const position=Math.hypot(...a.position.map((v,i)=>v-b.position[i]));
    const dot=Math.abs(a.quaternion.reduce((sum,v,i)=>sum+v*b.quaternion[i],0));
    return {position,angleDegrees:2*Math.acos(Math.min(1,dot))*180/Math.PI,
      fov:Math.abs(a.fov-b.fov),zoom:Math.abs(a.zoom-b.zoom),
      aspect:Math.abs(a.aspect-b.aspect)};
  })()`);
  assert(cameraDelta.position < 0.35, `Camera position changed between same-camera captures: ${JSON.stringify(cameraDelta)}`);
  assert(cameraDelta.angleDegrees < 1.0, `Camera rotation changed between same-camera captures: ${JSON.stringify(cameraDelta)}`);
  assert(cameraDelta.fov < 0.01 && cameraDelta.zoom < 0.01 && cameraDelta.aspect < 0.01,
    `Camera lens changed between same-camera captures: ${JSON.stringify(cameraDelta)}`);
  await capture(`${screenshotPrefix}-915x412-freed.png`);
  const warmed = await evaluate(`(() => ({
    grade0:CB29Graphics.gradeAt(0), grade1:CB29Graphics.gradeAt(1),
    fog:CB19.scene.fog.color.getHex(), background:CB19.scene.background.getHex(),
    dir:CB19.scene.children.find(o => o.isDirectionalLight)?.color.getHex(),
    exposure:CB19.renderer.toneMappingExposure,
    amber:document.getElementById("amber21").style.opacity,
    lift:[...document.body.children].find(e =>
      e.style?.background?.includes("255, 205, 140"))?.style.opacity
  }))()`);
  for (const key of ["exposure", "hemiSky", "hemiGround", "hemiInt", "dirColour",
    "dirInt", "fogColour", "fogNear", "fogFar", "bg", "heroInt", "windowEmissive"])
    assert.deepEqual(warmed.grade0[key], warmed.grade1[key],
      `Global weather ${key} changed after local liberation`);
  assert.equal(warmed.fog, 0x323f4f, "v21/v29 writer overwrote fixed blue-hour fog");
  assert.equal(warmed.background, 0x1f2a38, "v21/v29 writer overwrote fixed background");
  assert.equal(warmed.dir, 0xb4c2cf, "v21/v29 writer overwrote fixed key light");
  assert.equal(warmed.exposure, 1.14, "Liberation changed global exposure");
  assert.equal(warmed.amber, "0.18", "v21 callback overwrote fixed ambient horizon warmth");
  assert.equal(warmed.lift, "0", "Warm lift was not held at the global neutral value");

  step = "restoration and idempotence";
  const beforeRestart = await evaluate(`({
    grade:Object.fromEntries(Object.entries(CB29Graphics.GRADE)
      .map(([k,v]) => [k,Array.isArray(v)?v.slice():v])),
    wetTuned:CB29Graphics.state().wetTuned
  })`);
  assert.equal(await evaluate("CB32WorldMood.stop()"), true);
  const stopped = await evaluate(`({
    active:CB32WorldMood.state.active,
    renderRestored:CB19.renderer.render===window.__moodOriginalRender,
    lifecycleRestored:CB29Graphics.setEnabled===window.__moodOriginalSetEnabled,
    exposure:CB19.renderer.toneMappingExposure,
    amber:document.getElementById("amber21").style.opacity,
    lift:[...document.body.children].find(e =>
      e.style?.background?.includes("255, 205, 140"))?.style.opacity,
    grade:Object.fromEntries(Object.entries(CB29Graphics.GRADE)
      .map(([k,v]) => [k,Array.isArray(v)?v.slice():v]))
  })`);
  assert.equal(stopped.active, false);
  assert.equal(stopped.renderRestored, true, "stop() failed to restore the original renderer function");
  assert.equal(stopped.lifecycleRestored, true, "stop() failed to restore CB29 setEnabled");
  assert.deepEqual(stopped.grade, baseline.grade, "stop() failed to restore the original v29 grade table");
  assert.equal(stopped.exposure, baseline.exposure,
    "stop() failed to restore the pre-activation exposure while it still owned the value");
  assert.equal(stopped.amber, baseline.amber, "stop() failed to restore inline amber opacity");
  assert.notEqual(stopped.lift, "0", "stop() failed to restore the warm lift opacity");
  await evaluate("CB32WorldMood.start()");
  await until("CB32WorldMood.state.active", "mood restart");
  await evaluate("CB32WorldMood.start()");
  assert.deepEqual(await evaluate(`Object.fromEntries(Object.entries(CB29Graphics.GRADE)
    .map(([k,v]) => [k,Array.isArray(v)?v.slice():v]))`), beforeRestart.grade,
  "Repeated start() compounded or changed the grade");

  step = "external changes between activations";
  await evaluate("CB32WorldMood.stop()");
  const cycleResult = await evaluate(`(() => {
    const g=CB29Graphics.GRADE;
    const lift=[...document.body.children].find(e =>
      e.style?.background?.includes("255, 205, 140"));
    let hemi=null; CB19.scene.traverse(o=>{if(o.isHemisphereLight&&!hemi)hemi=o;});
    const values=[];
    for(const [a,b,opacity,intensity] of [[2.22,2.44,"0.37",7],[3.22,3.44,"0.47",8]]) {
      g.exposure[0]=a;g.exposure[1]=b;lift.style.opacity=opacity;hemi.intensity=intensity;
      const start=CB32WorldMood.start(), repeatedStart=CB32WorldMood.start();
      const activeGrade=g.exposure.slice(), renderGuard=CB19.renderer.render!==window.__moodOriginalRender;
      const lifecycleGuard=CB29Graphics.setEnabled!==window.__moodOriginalSetEnabled;
      const stop=CB32WorldMood.stop(), renderRestored=CB19.renderer.render===window.__moodOriginalRender;
      const lifecycleRestored=CB29Graphics.setEnabled===window.__moodOriginalSetEnabled;
      values.push({start,repeatedStart,stop,activeGrade,renderGuard,renderRestored,
        lifecycleGuard,lifecycleRestored,grade:g.exposure.slice(),
        opacity:lift.style.opacity,intensity:hemi.intensity});
    }
    g.exposure[0]=4.22;g.exposure[1]=4.44;lift.style.opacity="0.57";hemi.intensity=9;
    const repeatedStop=CB32WorldMood.stop();
    return {values,repeatedStop:{stopped:repeatedStop,grade:g.exposure.slice(),
      opacity:lift.style.opacity,intensity:hemi.intensity}};
  })()`);
  const expectedCycles = [[2.22,2.44,"0.37",7],[3.22,3.44,"0.47",8]];
  assert(cycleResult.values.every((v,i) => v.start && v.repeatedStart && v.stop &&
    v.renderGuard && v.renderRestored && v.lifecycleGuard && v.lifecycleRestored &&
    JSON.stringify(v.activeGrade) === "[1.14,1.14]" &&
    JSON.stringify(v.grade) === JSON.stringify(expectedCycles[i].slice(0,2)) &&
    v.opacity === expectedCycles[i][2] && v.intensity === expectedCycles[i][3]),
  `Each activation must restore only its own snapshot: ${JSON.stringify(cycleResult)}`);
  assert(cycleResult.repeatedStop.stopped &&
    JSON.stringify(cycleResult.repeatedStop.grade) === "[4.22,4.44]" &&
    cycleResult.repeatedStop.opacity === "0.57" && cycleResult.repeatedStop.intensity === 9,
  `Repeated stop must not overwrite newer owner values: ${JSON.stringify(cycleResult.repeatedStop)}`);
  await evaluate(`(() => {
    const g=CB29Graphics.GRADE, lift=[...document.body.children].find(e =>
      e.style?.background?.includes("255, 205, 140"));
    const original=${JSON.stringify(baseline.grade)};
    for(const key of Object.keys(original)) if(Array.isArray(g[key])) {
      g[key][0]=original[key][0];g[key][1]=original[key][1];
    }
    lift.style.opacity=${JSON.stringify(baseline.lift)};
    CB19.scene.traverse(o=>{if(o.isHemisphereLight)o.intensity=${baseline.hemiIntensity};});
  })()`);
  await evaluate("CB32WorldMood.start()");
  await until("CB32WorldMood.state.active", "mood reactivation after ownership test");

  step = "viewport capture and smoke timing";
  const timings = [];
  timings.push({ viewport:"740x360", ...(await viewport(740, 360, `${screenshotPrefix}-740x360-final.png`)) });
  timings.push({ viewport:"915x412", ...(await viewport(915, 412, `${screenshotPrefix}-915x412-final.png`)) });
  const finalState = await evaluate(`({
    silence:CB32WorldMood.assertSilence(),
    graphicsErrors:CB29Graphics.state().errors,
    moodErrors:CB32WorldMood.state.errors,
    calls:CB18.state().calls, tris:CB18.state().tris,
    textures:CB19.renderer.info.memory.textures,
    programs:CB19.renderer.info.programs.length
  })`);
  assert.equal(finalState.silence, true);
  assert.deepEqual(finalState.graphicsErrors, []);
  assert.deepEqual(finalState.moodErrors, []);
  assert.equal(finalState.textures, baseline.textures);
  assert.equal(finalState.programs, baseline.programs);
  assert.deepEqual(errors, [], "Browser page exceptions");
  assert.deepEqual(consoleErrors, [], "Browser console errors");

  step = "CB29 disable lifecycle";
  const disableImmediate = await evaluate(`(() => {
    const enabled=CB29Graphics.setEnabled(false);
    return {enabled,exposure:CB19.renderer.toneMappingExposure};
  })()`);
  await until("CB32WorldMood.state.active === false", "mood cleanup after CB29 disable");
  const disabled = await evaluate(`({
    ready:CB32WorldMood.state.ready,
    renderRestored:CB19.renderer.render===window.__moodOriginalRender,
    lifecycleRestored:CB29Graphics.setEnabled===window.__moodOriginalSetEnabled,
    exposure:CB19.renderer.toneMappingExposure,
    grade:Object.fromEntries(Object.entries(CB29Graphics.GRADE)
      .map(([k,v]) => [k,Array.isArray(v)?v.slice():v])),
    amber:document.getElementById("amber21")?.style.opacity ?? "",
    amberPriority:document.getElementById("amber21")?.style.getPropertyPriority("opacity") ?? "",
    lift:[...document.body.children].find(e =>
      e.style?.background?.includes("255, 205, 140"))?.style.opacity
  })`);
  assert.equal(disabled.ready, false);
  assert.equal(disabled.renderRestored, true,
    "CB29 disable did not restore the original renderer function");
  assert.equal(disabled.lifecycleRestored, true,
    "CB29 disable did not restore the original setEnabled function");
  assert.equal(disabled.exposure, disableImmediate.exposure,
    "Mood teardown overwrote CB29's exposure restoration after graphics were disabled");
  assert.deepEqual(disabled.grade, baseline.grade,
    "CB29 disable did not restore the pre-activation grade table");
  assert.notEqual(disabled.amberPriority, "important",
    "CB29 disable left the mood-owned amber priority active");
  assert.notEqual(disabled.lift, "0",
    "CB29 disable left the mood-owned lift override active");

  const screenshotDir = path.join(root, "docs/team/qa/shots");
  const localComparisonVisible = cameraBefore.regions.norman.inside &&
    cameraBefore.regions.mercatoria.inside && cameraAfter.regions.norman.inside &&
    cameraAfter.regions.mercatoria.inside;
  if (localComparisonVisible) {
    mkdirSync(screenshotDir, { recursive: true });
    for (const shot of screenshots)
      assert.equal(existsSync(path.join(screenshotDir, shot.name)), false,
        `Refusing to overwrite screenshot: ${shot.name}`);
    for (const shot of screenshots)
      writeFileSync(path.join(screenshotDir, shot.name), shot.data);
  } else {
    screenshots.length = 0;
  }
  console.log("PASS v72 headless smoke: weather-only grade, settled Norman/Mercatoria data, v21/v29 writer order, unchanged materials/hooks/resources, lifecycle restoration, Silence spec invariant.");
  console.log("Viewport RAF samples (headless diagnostics only):", JSON.stringify(timings));
  console.log("Same-camera comparison:", JSON.stringify({ cameraBefore, cameraAfter, cameraDelta }));
  console.log("Local area data and pre-existing uLibAreas source-hook inventory:",
    JSON.stringify({ norman:localWarmthAfter.lib.norman.amount,
      mercatoria:localWarmthAfter.lib.mercatoria.amount, hooks:localAreaHooks }));
  console.log("Visual QA capture gate:", localComparisonVisible
    ? "same-camera area centers fit; screenshots saved for review"
    : "area centers do not both fit this phone viewport; screenshots withheld");
  console.log("v29 selfTest intentional contract mismatch:", JSON.stringify(moodSelfTest.checks.filter((check) => !check.pass).map((check) => check.name)));
  console.log("Rendered call/triangle snapshots (volatile; not a reference-phone measurement):",
    JSON.stringify({ baseline:[baseline.calls,baseline.tris], final:[finalState.calls,finalState.tris] }));
  console.log("CB29 disabled exposure ownership:", JSON.stringify(disableImmediate));
} catch (error) {
  console.error(`FAIL ${step}: ${error.stack || error}`);
  process.exitCode = 1;
} finally {
  console.log("Browser page errors:", JSON.stringify(errors));
  console.log("Browser console errors:", JSON.stringify(consoleErrors));
  try { socket?.send(JSON.stringify({ id:2147483647, method:"Browser.close" })); } catch {}
  socket?.close();
  if (browser) {
    browser.kill("SIGTERM");
    await Promise.race([new Promise((resolve) => browser.once("close", resolve)), delay(3000)]);
  }
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}
