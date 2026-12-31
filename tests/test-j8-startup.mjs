import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const game = process.env.CB_GAME_PATH;
assert(game, "Set CB_GAME_PATH to the actual HTML to test");
const source = path.resolve(game);
readFileSync(source);
const profile = mkdtempSync(path.join(tmpdir(), "cb-j8-start-"));
let browser, socket, chromeStderr = "";
let step = "launch";
const errors = [], consoleErrors = [];
try {
  browser = spawn(process.env.CHROME_BIN || "google-chrome", [
    "--headless=new", "--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader",
    "--enable-webgl", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader",
    "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"
  ], { stdio: ["ignore", "ignore", "pipe"], env: { ...process.env, TMPDIR: profile, XDG_CACHE_HOME: profile,
    XDG_CONFIG_HOME: profile } });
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
    const result = await command("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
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
  async function snapshot(label) {
    const state = await evaluate(`(() => {
      const p = CB28Potato.state(), t = CB26Systems.tiers.state();
      let nullGeometry = 0, chunks = 0, placeholders = 0, visiblePlaceholders = 0;
      CB19.scene.traverse(o => {
        if ((o.isMesh || o.isPoints || o.isLine || o.isSprite) && !o.geometry) nullGeometry++;
        if (o.name === "cb28-chunk") {
          chunks++;
          if (o.geometry && !o.geometry.attributes.position) {
            placeholders++;
            if (o.visible) visiblePlaceholders++;
          }
        }
      });
      return { started: CB18.state().started, tier: t.active, active: p.active, chunks,
        nullGeometry, placeholders, visiblePlaceholders, potatoErrors: p.errors,
        silence: CB28Potato.assertSilence() };
    })()`);
    console.log(label, JSON.stringify(state));
    return state;
  }
  function healthy(state, active) {
    assert.equal(state.nullGeometry, 0, "Scene has null geometry");
    assert.equal(state.active, active, "Unexpected Potato activation");
    assert.deepEqual(state.potatoErrors, [], "Potato overlay reported errors");
    assert.equal(state.silence, true, "Silence invariant failed");
    assert.equal(state.visiblePlaceholders, 0, "Placeholder unexpectedly visible");
  }
  await command("Runtime.enable");
  await command("Page.enable");
  await command("Network.enable");
  await command("Network.setBlockedURLs", { urls: ["http://*", "https://*"] });
  await command("Emulation.setDeviceMetricsOverride", {
    width: 740, height: 360, deviceScaleFactor: 1, mobile: true
  });
  step = "boot";
  const url = `${pathToFileURL(source).href}?tier=potato`;
  await command("Page.navigate", { url });
  await until(`location.href === ${JSON.stringify(url)} && document.readyState === "complete"`, "HTML load");
  await until("!!(window.CB18 && window.CB19 && window.CB28Potato && window.CB26Systems && document.getElementById('start'))", "game APIs");
  await until("CB28Potato.state().active", "Potato activation");
  await delay(1200);
  const boot = await snapshot("boot");
  assert.equal(boot.tier, "potato");
  assert(boot.chunks > 0, "No Potato chunks built");
  step = "start";
  await evaluate("document.getElementById('start').click()");
  await delay(1500);
  const started = await snapshot("start");
  assert.equal(started.started, true, "Game did not start");
  if (process.env.CB_EXPECT_INTEGRATED_MOOD === "1") {
    step = "integrated mood";
    await until("!!(window.CB32WorldMood && CB32WorldMood.state.ready)", "built-in mood overlay");
    const mood = await evaluate(`(() => {
      const scene=CB19.scene, grade0=CB29Graphics.gradeAt(0), grade1=CB29Graphics.gradeAt(1);
      return { title:document.title, active:CB32WorldMood.state.active,
        grade0, grade1, fog:scene.fog.color.getHex(),
        exposure:CB19.renderer.toneMappingExposure, errors:CB32WorldMood.state.errors };
    })()`);
    assert.match(mood.title, /Mood and Startup Preview/);
    assert.equal(mood.active, true);
    for (const key of ["exposure", "hemiSky", "hemiGround", "hemiInt", "dirColour",
      "dirInt", "fogColour", "fogNear", "fogFar", "bg", "heroInt", "windowEmissive"])
      assert.deepEqual(mood.grade0[key], mood.grade1[key], `Global grade differs for ${key}`);
    assert.equal(mood.fog, 0x323f4f);
    assert.equal(mood.exposure, 1.14);
    assert.deepEqual(mood.errors, []);
    await evaluate("CB18.liberate('norman')");
    await until("CB18.liberation().norman.amount > 0.99", "settled Norman liberation");
    const liberated = await evaluate(`({
      norman:CB18.liberation().norman.amount, mercatoria:CB18.liberation().mercatoria.amount,
      fog:CB19.scene.fog.color.getHex(), exposure:CB19.renderer.toneMappingExposure,
      grade0:CB29Graphics.gradeAt(0), grade1:CB29Graphics.gradeAt(1)
    })`);
    assert(liberated.norman > 0.99 && liberated.mercatoria < 0.01,
      "Expected Norman freed and Mercatoria occupied");
    assert.equal(liberated.fog, 0x323f4f);
    assert.equal(liberated.exposure, 1.14);
    for (const key of ["exposure", "hemiSky", "hemiGround", "hemiInt", "dirColour",
      "dirInt", "fogColour", "fogNear", "fogFar", "bg", "heroInt", "windowEmissive"])
      assert.deepEqual(liberated.grade0[key], liberated.grade1[key], `Global grade changed for ${key}`);
    const disabled = await evaluate(`(() => {
      CB29Graphics.setEnabled(false);
      return { active:CB32WorldMood.state.active, enabled:CB29Graphics.state().enabled,
        exposure:CB19.renderer.toneMappingExposure };
    })()`);
    assert.equal(disabled.active, false);
    assert.equal(disabled.enabled, false);
    assert.equal(disabled.exposure, 1.28);
    await evaluate("CB29Graphics.setEnabled(true)");
    assert.equal(await evaluate("CB32WorldMood.start()"), true, "Mood failed to restart");
    assert.equal(await evaluate("CB32WorldMood.state.active"), true);
    console.log("PASS integrated mood boot, local liberation data, global grade and disable/restart");
  }
  const watched = await evaluate(`(() => {
    window.__j8Disposal = { disposed: 0, replacements: [] };
    let count = 0;
    CB19.scene.traverse(o => {
      if (o.name !== "cb28-chunk" || !o.geometry || o.geometry.attributes.position) return;
      const original = o.geometry;
      original.addEventListener("dispose", () => window.__j8Disposal.disposed++);
      const replacement = new original.constructor();
      window.__j8Disposal.replacements.push(replacement);
      o.geometry = replacement;
      count++;
    });
    return count;
  })()`);
  step = "medium";
  assert(await evaluate("CB26Systems.tiers.set('medium').ok"), "Could not select medium");
  await until("!CB28Potato.state().active", "Potato deactivation");
  await delay(500);
  const medium = await snapshot("medium");
  const disposed = await evaluate(`(() => {
    const result = window.__j8Disposal.disposed;
    window.__j8Disposal.replacements.forEach(g => g.dispose());
    delete window.__j8Disposal;
    return result;
  })()`);
  console.log("placeholder disposal", JSON.stringify({ watched, disposed }));
  assert.equal(disposed, watched, "Swapped-out placeholders were not disposed");
  step = "potato-again";
  assert(await evaluate("CB26Systems.tiers.set('potato').ok"), "Could not select potato");
  await until("CB28Potato.state().active", "Potato reactivation");
  await delay(1000);
  const again = await snapshot("potato-again");
  assert(again.chunks > 0, "No chunks after round trip");
  step = "compile";
  await evaluate("CB19.renderer.compile(CB19.scene, CB19.camera); true");
  await delay(250);
  healthy(boot, true);
  healthy(started, true);
  healthy(medium, false);
  healthy(again, true);
  assert.equal(medium.tier, "medium");
  assert.equal(again.tier, "potato");
  assert.deepEqual(errors, [], "Browser page errors");
  assert.deepEqual(consoleErrors, [], "Browser console errors");
  console.log("PASS actual HTML Potato start, medium/Potato round trip and compile");
} catch (error) {
  console.error(`FAIL ${step}: ${error.stack || error}`);
  process.exitCode = 1;
} finally {
  console.log("Browser page errors:", JSON.stringify(errors));
  console.log("Browser console errors:", JSON.stringify(consoleErrors));
  socket?.close();
  if (browser) {
    browser.kill("SIGTERM");
    await Promise.race([new Promise((resolve) => browser.once("close", resolve)), delay(3000)]);
  }
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}
