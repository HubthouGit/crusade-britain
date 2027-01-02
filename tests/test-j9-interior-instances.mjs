import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const game = process.env.CB_GAME_PATH;
assert(game, "Set CB_GAME_PATH to the exact HTML build being tested");
const source = path.resolve(game);
readFileSync(source);
const overlay = readFileSync(path.join(root, "docs/team/developer/J9_INTERIOR_INSTANCES.js"), "utf8");
const profile = mkdtempSync(path.join(tmpdir(), "cb-j9-interior-"));
let browser, socket, chromeStderr = "", step = "launch";
const errors = [], consoleErrors = [];
try {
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
      }, 30000);
      pending.set(requestId, { resolve, reject, timer });
      socket.send(JSON.stringify({ id: requestId, method, params }));
    });
  }
  async function evaluate(expression) {
    let result;
    try {
      result = await command("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    } catch (error) {
      throw new Error(`${error.message} evaluating ${expression.slice(0, 180)}`);
    }
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  }
  async function until(expression, label) {
    for (let i = 0; i < 150; i++) {
      if (await evaluate(expression)) return;
      await delay(200);
    }
    throw new Error(`Timed out: ${label}`);
  }
  async function boot(url, width, height) {
    await command("Emulation.setDeviceMetricsOverride", {
      width, height, deviceScaleFactor: 1, mobile: true
    });
    await command("Page.navigate", { url });
    await until(`location.href === ${JSON.stringify(url)} && document.readyState === "complete"`, "HTML load");
    await until("!!(window.CB18 && window.CB19 && window.CBDistrictTemplate && window.CBInteriors && window.CB30Doors)", "game APIs");
    await until("window.CB31InteriorProof && CB31InteriorProof.state.mounted", "J9 overlay");
    await evaluate("document.getElementById('start').click()");
    await until("CB18.state().started", "game start");
  }
  await command("Runtime.enable");
  await command("Page.enable");
  await command("Network.enable");
  await command("Network.setBlockedURLs", { urls: ["http://*", "https://*"] });
  await command("Page.addScriptToEvaluateOnNewDocument", { source: overlay });
  const url = `${pathToFileURL(source).href}?tier=medium&j9-test=1`;
  await boot(url, 740, 360);
  await evaluate("window.__j9OriginalRender = CB19.renderer.render");

  step = "definition validation and district gate";
  const initial = await evaluate(`(() => ({
    validate: CB31InteriorProof.validate(),
    zone: CBDistrictTemplate.state().activeId,
    home: CB31InteriorProof.enter("j9-dot-home")
  }))()`);
  assert.equal(initial.validate.ok, true, JSON.stringify(initial.validate));
  assert.equal(initial.zone, "zone1-st-leonards");
  assert.equal(initial.home.ok, false, "Home must not open outside Hastings Old Town");
  assert.equal(await evaluate("CBInteriors.current()"), null);

  // Visibility expectation model, mirroring the game's actual owners:
  //  - hero group: root always visible; limbs hidden while the CB29
  //    takeover bakes them into the body geometry (CB29Hero.state()).
  //  - enemy groups (CB18.enemies() incl. citizen/guard/mini-boss kinds):
  //    root owned by a_() (<62m, death fade <1.8s); limbs still culled
  //    by CB21 at 26m.
  //  - other figure roots: CB21 distance culling (<52m root, <26m limbs).
  const MISMATCH_EXPR = `(() => {
    const heroGroup = CB19.heroMesh && CB19.heroMesh.group;
    const enemyByGroup = new Map();
    (CB18.enemies() || []).forEach(e => { if (e.mesh && e.mesh.group) enemyByGroup.set(e.mesh.group, e); });
    const takeoverOn = !!(window.CB29Hero && CB29Hero.state().enabled);
    return window.__j9Visibility.flatMap(([object, visible]) => {
      if (object.userData && object.userData.boneName === "Hips") {
        const dx = object.position.x - CB18.hero.x, dz = object.position.z - CB18.hero.z;
        const distance2 = dx * dx + dz * dz;
        let expectedRoot, expectedLimbs;
        if (object === heroGroup) {
          expectedRoot = true;
          expectedLimbs = !takeoverOn;
        } else if (enemyByGroup.has(object)) {
          const e = enemyByGroup.get(object);
          expectedRoot = e.dead ? (e.deathT || 0) < 1.8 : distance2 < 62 * 62;
          expectedLimbs = distance2 < 26 * 26;
        } else {
          expectedRoot = distance2 < 52 * 52;
          expectedLimbs = distance2 < 26 * 26;
        }
        return [
          ...(object.visible === expectedRoot ? [] : [{name: "figure root", expected: expectedRoot, actual: object.visible}]),
          ...object.children.slice(1).flatMap(kid => kid.visible === expectedLimbs ? [] : [
            {name: "figure limbs", expected: expectedLimbs, actual: kid.visible}])
        ].map(row => ({...row, uuid: object.uuid, data: object.userData}));
      }
      return object.visible === visible ? [] : [{uuid: object.uuid, name: object.name || object.type,
        data: object.userData, expected: visible, actual: object.visible}];
    });
  })()`;
  async function settledVisibilityMismatches() {
    // CB21 culling ticks at 5Hz and a_() rewrites enemy roots per frame,
    // so poll until visibility settles instead of sampling one instant.
    let mismatches = [];
    for (let i = 0; i < 24; i++) {
      mismatches = await evaluate(MISMATCH_EXPR);
      if (!mismatches.length) break;
      await delay(250);
    }
    return mismatches;
  }

  step = "home wary threshold and interior rendering";
  const swap = await evaluate("CBDistrictTemplate.swapTo('hastings-old-town', null, Date.now() + 2000).ok");
  assert.equal(swap, true, "Could not activate Hastings Old Town");
  await evaluate("CB18.setHeroPos(-31.5, 14)");
  const threshold = await evaluate("CB31InteriorProof.enter('j9-dot-home')");
  assert.equal(threshold.ok, false);
  assert.match(threshold.reason, /wary threshold/i);
  const card = await evaluate(`(() => ({
    width: document.getElementById('cb31-threshold').getBoundingClientRect().width,
    buttons: [...document.querySelectorAll('#cb31-threshold button')].map(b => b.getBoundingClientRect().height)
  }))()`);
  assert.equal(card.buttons.length, 2);
  assert(card.width <= 740);
  assert(card.buttons.every((height) => height >= 44));
  await evaluate("document.querySelector('#cb31-threshold [data-choice=enter]').click()");
  await until("CB31InteriorProof.state.current === 'j9-dot-home' && CB31InteriorProof.state.rooms['j9-dot-home']?.visible", "home room entry");
  await delay(400);
  const inside = await evaluate(`(() => ({
    manager: CBInteriors.current(),
    room: CBInteriors.room(),
    visibleMeshes: (() => { let n = 0; CB31InteriorProof.state.rooms['j9-dot-home'].traverse(o => { if (o.isMesh && o.visible) n++; }); return n; })(),
    pausedEnemies: CB18.enemies().filter(e => !e.dead && e.active).length,
    hiddenExterior: CB31InteriorProof.state.roots.filter(r => r.object.visible === false).length,
    saved: !!localStorage.getItem('cb31-interior-instance-v1'),
    fade: document.getElementById('cb31-fade').style.opacity,
    cardWidth: document.getElementById('cb31-threshold').getBoundingClientRect().width,
    cardButtonHeight: [...document.querySelectorAll('#cb31-threshold button')].map(b => b.getBoundingClientRect().height)
  }))()`);
  assert.equal(inside.manager, "j9-dot-home");
  assert.equal(inside.room, "front-room");
  assert(inside.visibleMeshes > 0, "Interior room has no visible 3D meshes");
  assert.equal(inside.pausedEnemies, 0, "Enemies remain active indoors");
  assert(inside.hiddenExterior > 0, "Exterior scene roots were not culled");
  assert.equal(inside.saved, true, "Interior entry was not persisted");
  assert.equal(inside.fade, "0", "Fade did not return to clear");
  const exteriorRender = await evaluate(`(() => {
    const records = CB31InteriorProof.state.roots;
    const watched = [];
    let leaked = 0;
    records.forEach(rec => rec.object.traverse(object => {
      if (!object.isMesh) return;
      const previous = object.onBeforeRender;
      object.onBeforeRender = function (...args) {
        if (CB31InteriorProof.state.current &&
            args[1] === CB19.scene && args[2] === CB19.camera) leaked++;
        if (previous) previous.apply(this, args);
      };
      watched.push([object, previous]);
    }));
    window.__j9RestoreWatch = () => watched.forEach(([object, previous]) => {
      object.onBeforeRender = previous;
    });
    window.__j9ReadLeaked = () => leaked;
    return { watched:watched.length, guardInstalled:!!CB31InteriorProof.state.current &&
      CB19.renderer.render!==window.__j9OriginalRender };
  })()`);
  assert(exteriorRender.watched > 0, "No exterior meshes were available for the interior render guard check");
  assert.equal(exteriorRender.guardInstalled, true, "Interior renderer isolation guard was not active");
  await delay(250);
  const leakedExteriorMeshes = await evaluate("window.__j9ReadLeaked()");
  await evaluate(`window.__j9RestoreWatch(); delete window.__j9ReadLeaked; true`);
  assert.equal(leakedExteriorMeshes, 0, "Exterior meshes rendered through the interior pocket");
  await evaluate("window.__j9Visibility = CB31InteriorProof.state.roots.map(r => [r.object, r.visible]); true");
  const shot = await command("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  const shotDir = process.env.CB_SCREENSHOT_DIR || path.join(root, "docs/team/qa/shots");
  mkdirSync(shotDir, { recursive: true });
  writeFileSync(path.join(shotDir, "j9-home-740x360.png"), Buffer.from(shot.data, "base64"), { flag: "wx" });

  step = "interior exit and exact culling restoration";
  await evaluate("CB31InteriorProof.exit()");
  await until("CB31InteriorProof.state.current === null && CBInteriors.current() === null && !CB31InteriorProof.state.transition", "interior exit");
  await evaluate("new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))");
  const visibilityMismatches = await settledVisibilityMismatches();
  assert.deepEqual(visibilityMismatches, [], "Exterior visibility was not restored exactly");
  assert.equal(await evaluate("CB19.renderer.render===window.__j9OriginalRender"), true,
    "Interior render guard was not removed on exit");
  assert.equal(await evaluate("localStorage.getItem('cb31-interior-instance-v1')"), null);

  step = "prepare persisted reload case";
  await evaluate("CB31InteriorProof.state.swayed = true; CB18.setHeroPos(-31.5, 14); CB31InteriorProof.enter('j9-dot-home').ok");
  await until("CB31InteriorProof.state.current === 'j9-dot-home' && CB31InteriorProof.state.rooms['j9-dot-home']?.visible", "second home entry");
  await delay(400);

  step = "reload and restore";
  await boot(url, 915, 412);
  await until("CB31InteriorProof.state.current === 'j9-dot-home' && CB31InteriorProof.state.rooms['j9-dot-home']?.visible", "saved interior restore");
  await delay(350);
  const restored = await evaluate(`({
    district: CBDistrictTemplate.state().activeId,
    inside: CBInteriors.current(),
    visible: CB31InteriorProof.state.rooms['j9-dot-home'].visible,
    saveErrors: CB31InteriorProof.state.errors
  })`);
  assert.equal(restored.district, "hastings-old-town");
  assert.equal(restored.inside, "j9-dot-home");
  assert.equal(restored.visible, true);
  assert.deepEqual(restored.saveErrors, []);
  const responsive = await evaluate(`({
    width: document.getElementById('cb31-threshold').getBoundingClientRect().width,
    fade: getComputedStyle(document.getElementById('cb31-fade')).transitionDuration
  })`);
  assert(responsive.width <= 915);
  assert.match(responsive.fade, /0.16s/);

  step = "exit and visibility restoration";
  await evaluate("window.__j9Visibility = CB31InteriorProof.state.roots.map(r => [r.object, r.visible]); true");
  await evaluate("CB31InteriorProof.exit()");
  await until("CB31InteriorProof.state.current === null && CBInteriors.current() === null && !CB31InteriorProof.state.transition", "interior exit");
  assert.equal(await evaluate("localStorage.getItem('cb31-interior-instance-v1')"), null);
  await evaluate("new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))");
  const restoredVisibilityMismatches = await settledVisibilityMismatches();
  assert.deepEqual(restoredVisibilityMismatches, [], "Exterior visibility was not restored exactly");
  assert.deepEqual(errors, [], "Browser page exceptions");
  assert.deepEqual(consoleErrors, [], "Browser console errors");
  console.log("PASS J9 definitions, Hastings gate, wary entry, procedural 3D room, culling, enemy pause, save/reload, fade, responsive sizing and exit");
} catch (error) {
  console.error(`FAIL ${step}: ${error.stack || error}`);
  process.exitCode = 1;
} finally {
  console.log("Browser page errors:", JSON.stringify(errors));
  console.log("Browser console errors:", JSON.stringify(consoleErrors));
  socket?.close();
  if (browser) {
    browser.kill("SIGTERM");
    const closed = await Promise.race([
      new Promise((resolve) => browser.once("close", () => resolve(true))),
      delay(2500).then(() => false)
    ]);
    if (!closed) {
      browser.kill("SIGKILL");
      await Promise.race([
        new Promise((resolve) => browser.once("close", resolve)),
        delay(3000)
      ]);
    }
  }
  // Chrome child processes can hold the profile briefly after exit;
  // retry the removal instead of failing an otherwise-green run.
  for (let attempt = 0; attempt < 12; attempt++) {
    try { rmSync(profile, { recursive: true, force: true }); break; }
    catch (error) {
      if (attempt === 11) throw error;
      await delay(250);
    }
  }
}
