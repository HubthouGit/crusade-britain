import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
assert(process.env.CB_GAME_PATH, "Set CB_GAME_PATH to the exact game HTML");
const game = path.resolve(process.env.CB_GAME_PATH);
readFileSync(game);
const profile = mkdtempSync(path.join(tmpdir(), "cb-j8-silence-"));
let browser, socket, stderr = "";
const pageErrors = [], consoleErrors = [];
try {
  browser = spawn(process.env.CHROME_BIN || "google-chrome", [
    "--headless=new", "--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader",
    "--enable-webgl", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader",
    "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"
  ], {
    stdio: ["ignore", "ignore", "pipe"],
    env: { ...process.env, TMPDIR: profile, XDG_CACHE_HOME: profile, XDG_CONFIG_HOME: profile }
  });
  browser.stderr.on("data", (chunk) => { stderr = (stderr + chunk).slice(-6000); });
  let port;
  for (let i = 0; i < 150 && !port; i++) {
    try { [port] = readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").trim().split("\n"); }
    catch {
      if (browser.exitCode !== null) throw new Error(`Chrome exited: ${browser.exitCode}\n${stderr}`);
      await delay(100);
    }
  }
  assert(port, `Chrome DevTools did not start: ${stderr}`);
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
      pageErrors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
    if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error")
      consoleErrors.push(message.params.args.map((arg) => arg.value ?? arg.description).join(" "));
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
      }, 60000);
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
    for (let i = 0; i < 200; i++) {
      if (await evaluate(expression)) return;
      await delay(200);
    }
    throw new Error(`Timed out: ${label}`);
  }
  await command("Runtime.enable");
  await command("Page.enable");
  await command("Network.enable");
  await command("Network.setBlockedURLs", { urls: ["http://*", "https://*"] });
  await command("Emulation.setDeviceMetricsOverride", {
    width: 740, height: 360, deviceScaleFactor: 1, mobile: true
  });
  const url = `${pathToFileURL(game).href}?tier=medium`;
  await command("Page.navigate", { url });
  await until(`location.href === ${JSON.stringify(url)} && document.readyState === "complete"`, "HTML load");
  await until("!!(window.CB18 && window.CB19 && window.CB26Systems && window.CB28Potato && document.getElementById('start'))", "game APIs");
  await evaluate("document.getElementById('start').click()");
  await until("CB18.state().started", "game start");

  for (const tier of ["medium", "potato"]) {
    assert(await evaluate(`CB26Systems.tiers.set(${JSON.stringify(tier)}).ok`), `Could not select ${tier}`);
    await until(`CB26Systems.tiers.state().active === ${JSON.stringify(tier)} && CB28Potato.state().active === ${tier === "potato"}`, `${tier} activation`);
    await delay(2500);
    const result = await evaluate(`(async () => {
      const official = CB18.enemies().find(e => !e.dead && e.kind === "official");
      if (!official) throw new Error("No live official for forced Silence");
      const ringPool = [];
      CB19.scene.traverse(o => {
        const p = o.geometry && o.geometry.parameters;
        if (o.isMesh && o.geometry.type === "RingGeometry" && p &&
            p.innerRadius === 0.86 && p.outerRadius === 1 && p.thetaSegments === 40 &&
            o.material && o.material.transparent && o.renderOrder === 3) ringPool.push(o);
      });
      if (!ringPool.length) throw new Error("Real warning-ring pool not found");
      const timeout = performance.now() + 15000;
      while (ringPool.some(o => o.visible) || official.telegraph) {
        if (performance.now() > timeout) throw new Error("Prior ring or telegraph did not clear");
        await new Promise(resolve => requestAnimationFrame(resolve));
      }

      const groups = { body: official.mesh.body, arms: official.mesh.arms,
        legL: official.mesh.legL, legR: official.mesh.legR };
      const meshes = new Map();
      for (const [part, group] of Object.entries(groups)) {
        let count = 0;
        group.traverse(o => {
          if (o.isMesh) { meshes.set(o, part); count++; }
        });
        if (!count) throw new Error("Caster part has no mesh: " + part);
      }
      const renderer = CB19.renderer, scene = CB19.scene, camera = CB19.camera;
      const originals = new Map();
      const frames = [];
      let frame = null;
      for (const object of [...ringPool, ...meshes.keys()]) {
        const previous = object.onBeforeRender;
        originals.set(object, previous);
        object.onBeforeRender = function (...args) {
          previous.apply(this, args);
          if (!frame || args[2] !== camera) return;
          if (meshes.has(this)) frame.parts[meshes.get(this)] = true;
          else if (this.material.opacity > 0 && this.material.color.getHex() === 0xaa8cff &&
                   Math.abs(this.position.x - frame.tx) < 0.01 &&
                   Math.abs(this.position.z - frame.tz) < 0.01) frame.ring = true;
        };
      }
      const render = renderer.render;
      renderer.render = function (...args) {
        const t = official.telegraph;
        const active = args[0] === scene && args[1] === camera && t && t.kind === "silence";
        frame = active ? { remaining: t.t, tx: t.tx, tz: t.tz, ring: false, parts: {},
          groups:Object.fromEntries(Object.entries(groups).map(([part, group]) => [part, {
            visible:group.visible,
            children:group.children.map(child => ({visible:child.visible,
              meshes:child.children.filter(object => object.isMesh).map(mesh => mesh.visible)}))
          }])) } : null;
        try { return render.apply(this, args); }
        finally {
          if (frame) frames.push(frame);
          frame = null;
        }
      };
      try {
        if (!CB18.forceTelegraph("silence")) throw new Error("Forced Silence failed");
        if (!official.telegraph || official.telegraph.kind !== "silence")
          throw new Error("Forced cast did not use the official");
        const distance = Math.hypot(official.x - CB18.hero.x, official.z - CB18.hero.z);
        const deadline = performance.now() + 45000;
        while (official.telegraph && official.telegraph.kind === "silence") {
          if (performance.now() > deadline) throw new Error("Forced Silence did not finish");
          await new Promise(resolve => requestAnimationFrame(resolve));
        }
        return { tier: CB26Systems.tiers.state().active, potato: CB28Potato.state(),
          distance, frames };
      } finally {
        renderer.render = render;
        originals.forEach((previous, object) => { object.onBeforeRender = previous; });
      }
    })()`);
    console.log(tier, JSON.stringify({
      active: result.potato.active, distance: result.distance, frames: result.frames.length,
      missingRing: result.frames.filter((frame) => !frame.ring).length,
      missingCaster: result.frames.filter((frame) =>
        !["body", "arms", "legL", "legR"].every((part) => frame.parts[part])).length,
      missingCasterFrames: result.frames.filter((frame) =>
        !["body", "arms", "legL", "legR"].every((part) => frame.parts[part])),
      potatoErrors: result.potato.errors
    }));
    assert.equal(result.tier, tier);
    assert.equal(result.potato.active, tier === "potato");
    assert.deepEqual(result.potato.errors, [], "Potato overlay errors");
    assert(result.frames.length > 0, "No rendered frames during Silence");
    assert(result.frames.every((frame) => frame.ring), `${tier}: warning ring was not submitted on every warning frame`);
    assert(result.frames.every((frame) => frame.parts.body),
      `${tier}: caster body was not submitted on every warning frame`);
    assert(result.frames.length > 1 &&
      result.frames.slice(1).every((frame) =>
        ["body", "arms", "legL", "legR"].every((part) => frame.parts[part])),
      `${tier}: caster limbs did not become visible after the first post-teleport culling frame`);
  }
  assert.deepEqual(pageErrors, [], "Browser page errors");
  assert.deepEqual(consoleErrors, [], "Browser console errors");
  console.log("PASS Medium and Potato real forced Silence render submissions");
  console.log("LIMIT: the first forced-cast frame may precede the v72 distance-culling update; the warning ring and caster body remain required in that frame.");
  console.log("LIMIT: render submissions do not establish pixel visibility or exclude occlusion; no screenshots or phone test.");
  console.log("LIMIT: v72's forced cast places the caster 5m away; natural/far-caster protection is not covered.");
} finally {
  if (pageErrors.length) console.error("Browser page errors:", JSON.stringify(pageErrors));
  if (consoleErrors.length) console.error("Browser console errors:", JSON.stringify(consoleErrors));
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
