import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const buildPath = path.join(root, "game/Crusade_Britain_v71_BeaconPhoneHUD.html");
const shotPath = path.join(root, "docs/team/qa/shots/hud-phone-shortcuts-v71-740x360.png");
const chrome = process.env.CHROME_BIN || "google-chrome";
const shortcuts = [
  ["packs", "cbPacksBtn", "CBPacks", "open", "cbPacksPanel"],
  ["shop", "cb26door", "CB26World", "enterShop", "cb26shop"],
  ["townhall", "cb31Btn", "CB31", "open", "cb31Panel"],
  ["history", "cbShortHistBtn", "CBShortWire", "openHistory", "cbShortHistPanel"],
  ["codex", "cb29CodexBtn", "CB29Codex", "open", "cb29Codex"],
  ["old-town", "cb28-launch", "CB28", "open", "cb28"],
  ["old-town-3d", "cb29-launch", "CB29District", "enter", null],
  ["resistance", "cb26pill", "CBPhoneShortcuts", "toggleResistance", "toast"]
];

let passed = 0;
let failed = 0;
function check(name, ok, details = "") {
  if (ok) {
    passed += 1;
    console.log(`PASS ${name}${details ? ` — ${details}` : ""}`);
  } else {
    failed += 1;
    console.error(`FAIL ${name}${details ? ` — ${details}` : ""}`);
  }
}

const profile = mkdtempSync(path.join(os.tmpdir(), "cb-phone-shortcuts-"));
let browser;
let socket;
try {
  const html = readFileSync(buildPath, "utf8");
  const malformedBody = "</script>\n</body>, either inlined in a script tag";
  assert(html.includes(malformedBody), "Expected legacy body-text fragment changed");
  const fixture = html
    .replace(malformedBody, "</script>\n<script>/*\n</body>, either inlined in a script tag");
  const fixturePath = path.join(profile, "v71-phone-shortcuts-test.html");
  writeFileSync(fixturePath, fixture);

  browser = spawn(chrome, [
    "--headless=new",
    "--no-sandbox",
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-webgl",
    "--ignore-gpu-blocklist",
    "--enable-unsafe-swiftshader",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    `file://${fixturePath}`
  ], { stdio: "ignore" });

  const portFile = path.join(profile, "DevToolsActivePort");
  let port;
  for (let attempt = 0; attempt < 150; attempt += 1) {
    try {
      [port] = readFileSync(portFile, "utf8").trim().split("\n");
      break;
    } catch {
      if (browser.exitCode !== null) throw new Error(`Chrome exited with ${browser.exitCode}`);
      await delay(100);
    }
  }
  assert(port, "Chrome DevTools did not start");

  let targets;
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      if (targets.some((target) => target.type === "page")) break;
    } catch {
      await delay(100);
    }
  }
  const page = targets?.find((target) => target.type === "page");
  assert(page, "Chrome page target did not appear");
  socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });

  let nextId = 0;
  const pending = new Map();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    const resolve = pending.get(message.id);
    if (resolve) {
      pending.delete(message.id);
      resolve(message);
    }
  });
  function command(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++nextId;
      const timeout = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`CDP timed out: ${method}`));
      }, 12000);
      pending.set(id, (message) => {
        clearTimeout(timeout);
        if (message.error) reject(new Error(message.error.message));
        else resolve(message);
      });
      socket.send(JSON.stringify({ id, method, params }));
    });
  }
  async function evaluate(expression) {
    const response = await command("Runtime.evaluate", {
      expression, awaitPromise: true, returnByValue: true
    });
    if (response.result.exceptionDetails) {
      throw new Error(response.result.exceptionDetails.exception?.description
        || response.result.exceptionDetails.text);
    }
    return response.result.result.value;
  }

  await command("Page.enable");
  await command("Runtime.enable");
  await command("Emulation.setDeviceMetricsOverride", {
    width: 740, height: 360, deviceScaleFactor: 1, mobile: true
  });

  let ready = false;
  for (let attempt = 0; attempt < 100; attempt += 1) {
    ready = await evaluate("!!(window.CB23 && window.CBPhoneShortcuts && window.CB29District)");
    if (ready) break;
    await delay(200);
  }
  check("v71 build and integrated shortcut APIs boot",
    ready && await evaluate("!!window.CB71 && CB71.version === 'v71-beacon-phone-hud'"));
  if (!ready) throw new Error("Beacon Phone or shortcut overlay did not boot");
  await delay(300);

  const status = JSON.parse(await evaluate(`(() => {
    CB23.open("home");
    return JSON.stringify({
      floating: CBPhoneShortcuts.state().floatingVisible,
      phoneOpen: CB23.isOpen()
    });
  })()`));
  const injected = await evaluate("CBPhoneShortcuts.state().injected");
  check("eight shortcuts injected into phone home", injected.length === 8,
    injected.join(", "));
  check("floating launch buttons removed", status.floating.length === 0,
    status.floating.join(", "));
  check("phone opens normally", status.phoneOpen);
  check("v71 HUD-lite integration validates",
    await evaluate("!!(CB71.validate && CB71.validate().ok)"));
  const gridOrder = await evaluate(`Array.from(document.querySelectorAll("#bpGrid [data-cb-phone-shortcut]"))
    .map((tile) => tile.dataset.cbPhoneShortcut).join(",")`);
  check("shortcuts appear first in the phone grid",
    gridOrder === shortcuts.map(([id]) => id).join(","),
    gridOrder);

  mkdirSync(path.dirname(shotPath), { recursive: true });
  const screenshot = await command("Page.captureScreenshot", {
    format: "png", fromSurface: true
  });
  writeFileSync(shotPath, Buffer.from(screenshot.result.data, "base64"));

  for (const [tile, floatingId, api, method, panel] of shortcuts) {
    await evaluate(`CB23.open("home")`);
    const resistanceMode = tile === "resistance"
      ? await evaluate(`(() => {
          CB26World.earnArmband("phone-test");
          return CB26World.armband().mode;
        })()`)
      : null;
    const invoked = await evaluate(`(() => {
      const button = document.querySelector('[data-cb-phone-shortcut="${tile}"]');
      if (!button) return false;
      button.click();
      return true;
    })()`);
    await delay(tile === "shop" ? 800 : 250);
    const panelOpen = tile === "shop"
      ? `CB26World.shop().mode !== "closed"`
      : tile === "resistance"
        ? `CB26World.armband().mode !== ${JSON.stringify(resistanceMode)}`
        : panel
        ? `(() => { const element = document.getElementById(${JSON.stringify(panel)}); return !!element && getComputedStyle(element).display !== "none"; })()`
        : "!!CB29District.state().entered";
    const result = JSON.parse(await evaluate(`JSON.stringify({
      invoked: ${JSON.stringify(invoked)},
      phoneOpen: CB23.isOpen(),
      panelOpen: ${panelOpen},
      floatingButtonDisplay: (() => {
        const element = document.getElementById(${JSON.stringify(floatingId)});
        return element ? getComputedStyle(element).display : "missing";
      })()
    })`));
    check(`${tile} shortcut opens its existing action`,
      result.invoked && !result.phoneOpen && result.panelOpen,
      JSON.stringify(result));

    await evaluate(`(() => {
      const methods = {
        packs: () => CBPacks.close(),
        townhall: () => CB31.close(),
        history: () => CBShortWire.closeHistory(),
        codex: () => CB29Codex.close(),
        "old-town": () => CB28.close(),
        shop: () => CB26World.exitShop({ instant: true }),
        resistance: () => {},
        "old-town-3d": () => CB29District.exit()
      };
      methods[${JSON.stringify(tile)}]();
    })()`);
  }

  await evaluate("CB23.open('home')");
  const buildAppOpened = await evaluate(`(() => {
    const tile = document.querySelector('#bpGrid [data-app="build"]');
    if (!tile) return false;
    tile.click();
    return !!document.getElementById("bpBuildGo");
  })()`);
  const buildPanelOpened = await evaluate(`(() => {
    const button = document.getElementById("bpBuildGo");
    if (!button) return false;
    button.click();
    return !CB23.isOpen() &&
      getComputedStyle(document.getElementById("buildPanel")).display !== "none";
  })()`);
  check("Build app opens the existing build panel", buildAppOpened && buildPanelOpened);
  check("standalone Build button is hidden",
    await evaluate('getComputedStyle(document.getElementById("buildBtn")).display === "none"'));
  await evaluate("document.getElementById('buildBtn').click()");

  await evaluate(`(() => {
    CB23.open("quests");
    CB23.open("home");
  })()`);
  await delay(250);
  const refreshed = await evaluate("CBPhoneShortcuts.state()");
  check("shortcuts survive phone home re-render",
    refreshed.injected.length === 8 && refreshed.floatingVisible.length === 0);
} catch (error) {
  failed += 1;
  console.error(`FAIL test run — ${error.message}`);
} finally {
  socket?.close();
  if (browser) {
    browser.kill("SIGTERM");
    await Promise.race([
      new Promise((resolve) => browser.once("close", resolve)),
      delay(2500)
    ]);
  }
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}

console.log(`Phone HUD result: ${passed} PASS / ${failed} FAIL`);
if (failed) process.exitCode = 1;
