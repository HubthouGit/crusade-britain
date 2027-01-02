import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { pathToFileURL } from "node:url";

const game = process.env.CB_GAME_PATH;
assert(game, "Set CB_GAME_PATH to the exact HTML build to measure");
const profile = mkdtempSync(path.join(os.tmpdir(), "cb-j8-"));
let browser;
let socket;
try {
  const html = readFileSync(game, "utf8");
  const fixture = path.join(profile, "game.html");
  writeFileSync(fixture, html);
  browser = spawn(process.env.CHROME_BIN || "google-chrome", [
    "--headless=new", "--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader",
    "--enable-webgl", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader",
    "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"
  ], { stdio: "ignore" });
  let port;
  for (let i = 0; i < 150 && !port; i++) {
    try { [port] = readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").trim().split("\n"); }
    catch {
      if (browser.exitCode !== null) throw new Error(`Chrome exited: ${browser.exitCode}`);
      await delay(100);
    }
  }
  assert(port, "Chrome DevTools did not start");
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
  const errors = [];
  const consoleErrors = [];
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.method === "Runtime.exceptionThrown") {
      errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
    }
    if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") {
      consoleErrors.push(message.params.args.map((arg) => arg.value ?? arg.description).join(" "));
    }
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
      }, 120000);
      pending.set(requestId, { resolve, reject, timer });
      socket.send(JSON.stringify({ id: requestId, method, params }));
    });
  }
  async function evaluate(expression) {
    const result = await command("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  }
  await command("Runtime.enable");
  await command("Page.enable");
  await command("Network.enable");
  await command("Network.setBlockedURLs", { urls: ["http://*", "https://*"] });
  await command("Emulation.setDeviceMetricsOverride", {
    width: 740, height: 360, deviceScaleFactor: 1, mobile: true
  });
  await command("Page.navigate", { url: `${pathToFileURL(fixture).href}?tier=medium` });
  let ready = false;
  for (let i = 0; i < 150 && !ready; i++) {
    ready = await evaluate("!!(window.CB18 && window.CB28Potato && window.CB26Systems)");
    if (!ready) await delay(200);
  }
  assert(ready, "Game APIs did not boot from the unmodified source");
  assert(await evaluate("CB26Systems.tiers.set('medium').ok"), "Could not select Medium");
  await delay(1000);
  await evaluate("document.getElementById('start').click()");
  await delay(1500);
  assert(await evaluate("CB18.state().started"), "Game did not start");
  const start = await evaluate("({x:CB18.hero.x, z:CB18.hero.z})");
  assert(await evaluate("CB26Systems.tiers.set('potato').ok"), "Could not select Potato");
  await delay(2500);
  assert(await evaluate("CB28Potato.state().active"), "Potato overlay did not activate");
  const samples = [];
  for (const [width, height] of [[740, 360], [915, 412]]) {
    await command("Emulation.setDeviceMetricsOverride", {
      width, height, deviceScaleFactor: 1, mobile: true
    });
    for (const [label, x, z] of [
      ["initial", start.x, start.z], ["central junction", 0, 0],
      ["west", -35, -20], ["centre", 0, -20],
      ["east", 30, 0], ["south", 0, 40]
    ]) {
      await evaluate(`CB18.setHeroPos(${x}, ${z})`);
      await delay(2500);
      const result = await evaluate(`new Promise(resolve => {
        const data = [];
        function sample() {
          const s = CB18.state();
          data.push({calls:s.calls, tris:s.tris});
          if (data.length < 6) requestAnimationFrame(sample);
          else resolve({data, potato:CB28Potato.state()});
        }
        requestAnimationFrame(sample);
      })`);
      assert(result.data.every((s) => Number.isFinite(s.calls) && s.calls > 0 &&
        Number.isFinite(s.tris) && s.tris > 0), "Renderer counters unavailable");
      samples.push({ viewport: `${width}x${height}`, label, x, z,
        maxCalls: Math.max(...result.data.map((s) => s.calls)),
        maxTris: Math.max(...result.data.map((s) => s.tris)), escalation: result.potato.escalation,
        potatoErrors: result.potato.errors });
    }
  }
  console.log(JSON.stringify({ game, samples, errors, consoleErrors }, null, 2));
  assert(samples.every((s) => s.maxCalls <= 40 && s.maxTris <= 60000), "Potato budget exceeded");
  assert(samples.every((s) => s.potatoErrors.length === 0), "Potato reported errors");
  assert(errors.length === 0, "Browser reported errors");
  assert(consoleErrors.length === 0, "Browser reported console errors");
} finally {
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
