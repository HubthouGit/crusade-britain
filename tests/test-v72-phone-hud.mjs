import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const buildPath = path.join(root, "game/Crusade_Britain_v72_PhoneHUD.html");
const shotPath = path.join(root, "docs/team/qa/shots/hud-phone-shortcuts-v72-740x360.png");
const chrome = process.env.CHROME_BIN || "google-chrome";
const shortcuts = [
  ["packs", "cbPacksBtn", "CBPacks", "open", "cbPacksPanel"],
  ["shop", "cb26door", "CB26World", "enterShop", "cb26shop"],
  ["townhall", "cb31Btn", "CB31", "open", "cb31Panel"],
  ["history", "cbShortHistBtn", "CBShortWire", "openHistory", "cbShortHistPanel"],
  ["codex", "cb29CodexBtn", "CB29Codex", "open", "cb29Codex"],
  ["old-town", "cb28-launch", "CB28", "open", "cb28"],
  ["old-town-3d", "cb29-launch", "CB29District", "enter", null],
  ["resistance", "cb26pill", "CBPhoneShortcuts", "toggleResistance", "toast"],
  ["dot", "cb24dot", "CBPhoneShortcuts", "toggleDot", null]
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
  const fixturePath = path.join(profile, "v72-phone-shortcuts-test.html");
  writeFileSync(fixturePath, html);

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
  check("v72 build and integrated shortcut APIs boot",
    ready && await evaluate("!!window.CB72 && CB72.version === 'v72-phone-hud'"));
  if (!ready) throw new Error("Beacon Phone or shortcut overlay did not boot");
  check("actual build does not expose source text",
    await evaluate("!document.body.innerText.includes('SILENCE FAIRNESS (invariant')"));
  await evaluate('document.getElementById("start").click()');
  await delay(4000);
  const gameplayScreenshot = await command("Page.captureScreenshot", {
    format: "png", fromSurface: true
  });
  writeFileSync(path.join(root, "docs/team/qa/shots/hud-lite-v72-740x360.png"),
    Buffer.from(gameplayScreenshot.result.data, "base64"));
  check("attack and direction controls remain visible",
    await evaluate(`["joy", "btnAtk", "btnSk1", "btnSk2", "btnSk3", "btnPot"]
      .every(id => getComputedStyle(document.getElementById(id)).display !== "none")`));

  const status = JSON.parse(await evaluate(`(() => {
    CB23.open("home");
    return JSON.stringify({
      floating: CBPhoneShortcuts.state().floatingVisible,
      phoneOpen: CB23.isOpen()
    });
  })()`));
  const injected = await evaluate("CBPhoneShortcuts.state().injected");
  check("nine shortcuts injected into phone home", injected.length === 9,
    injected.join(", "));
  check("floating launch buttons removed", status.floating.length === 0,
    status.floating.join(", "));
  check("phone opens normally", status.phoneOpen);
  check("v72 HUD-lite integration validates",
    await evaluate("!!(CB72.validate && CB72.validate().ok)"));
  const gridOrder = await evaluate(`Array.from(document.querySelectorAll("#bpGrid [data-cb-phone-shortcut]"))
    .map((tile) => tile.dataset.cbPhoneShortcut).join(",")`);
  check("shortcuts appear first in the phone grid",
    gridOrder === shortcuts.map(([id]) => id).join(","),
    gridOrder);

  await delay(350);
  const swipe = await evaluate(`(() => {
    const body = document.getElementById("bpBody");
    body.scrollTop = 0;
    const rect = body.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, from: rect.bottom - 12, to: rect.top + 12 };
  })()`);
  await command("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: swipe.x, y: swipe.from }] });
  for (let step = 1; step <= 8; step += 1) {
    await command("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: swipe.x, y: swipe.from + (swipe.to - swipe.from) * step / 8 }]
    });
    await delay(30);
  }
  await command("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await delay(250);
  check("phone grid scrolls by touch", await evaluate("document.getElementById('bpBody').scrollTop > 0"));
  await evaluate("document.getElementById('bpBody').scrollTop = 0");

  mkdirSync(path.dirname(shotPath), { recursive: true });
  const screenshot = await command("Page.captureScreenshot", {
    format: "png", fromSurface: true
  });
  writeFileSync(shotPath, Buffer.from(screenshot.result.data, "base64"));

  for (const [tile, floatingId, api, method, panel] of shortcuts.filter(([id]) => id !== "dot")) {
    await evaluate(`CB23.open("home")`);
    await delay(350);
    const resistanceMode = tile === "resistance"
      ? await evaluate(`(() => {
          CB26World.earnArmband("phone-test");
          return CB26World.armband().mode;
        })()`)
      : null;
    const target = await evaluate(`(() => {
      const button = document.querySelector('[data-cb-phone-shortcut="${tile}"]');
      if (!button) return null;
      button.scrollIntoView({ block: "center" });
      const rect = button.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    })()`);
    await delay(350);
    if (target) {
      await command("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [target] });
      await command("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    }
    await delay(tile === "shop" ? 800 : 250);
    const panelOpen = tile === "shop"
      ? `CB26World.shop().mode !== "closed"`
      : tile === "resistance"
        ? `CB26World.armband().mode !== ${JSON.stringify(resistanceMode)}`
        : panel
        ? `(() => { const element = document.getElementById(${JSON.stringify(panel)}); return !!element && getComputedStyle(element).display !== "none"; })()`
        : "!!CB29District.state().entered";
    const result = JSON.parse(await evaluate(`JSON.stringify({
      invoked: ${JSON.stringify(!!target)},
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
  const dotUnavailable = await evaluate(`(() => {
    document.getElementById("cb24dot").style.display = "none";
    document.querySelector('[data-cb-phone-shortcut="dot"]').click();
    return CB23.isOpen() && !!document.querySelector('#bpBody [role="alert"]');
  })()`);
  check("Dot shortcut preserves availability gate", dotUnavailable);
  const dotAvailable = await evaluate(`(() => {
    const button = document.getElementById("cb24dot");
    button.style.display = "block";
    let clicked = false;
    button.addEventListener("click", () => { clicked = true; }, { once: true });
    document.querySelector('[data-cb-phone-shortcut="dot"]').click();
    return clicked && !CB23.isOpen() && getComputedStyle(button).display === "none";
  })()`);
  check("available Dot action runs without a floating button", dotAvailable);
  await evaluate('CB23.open("home")');
  await delay(250);
  const kent = await evaluate(`(() => {
    const tile = document.querySelector("[data-cb27-tile]");
    if (!tile) return false;
    tile.click();
    const ok = CB27.isOpen() && !CB23.isOpen() &&
      getComputedStyle(document.getElementById("cb27-launch")).display === "none";
    CB27.close();
    return ok;
  })()`);
  check("Kent opens from phone without floating launcher", kent);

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
  check("Build dock button is hidden",
    await evaluate('getComputedStyle(document.getElementById("dBuild")).display === "none"'));
  await evaluate("document.getElementById('buildBtn').click()");

  await evaluate(`(() => {
    CB23.open("quests");
    CB23.open("home");
  })()`);
  await delay(250);
  const refreshed = await evaluate("CBPhoneShortcuts.state()");
  check("shortcuts survive phone home re-render",
    refreshed.injected.length === 9 && refreshed.floatingVisible.length === 0);
  await command("Emulation.setDeviceMetricsOverride", {
    width: 915, height: 412, deviceScaleFactor: 1, mobile: true
  });
  check("launchers stay hidden at 915x412",
    (await evaluate("CBPhoneShortcuts.state()")).floatingVisible.length === 0);
  await command("Emulation.setDeviceMetricsOverride", {
    width: 390, height: 844, deviceScaleFactor: 1, mobile: true
  });
  check("portrait rotation gate remains visible",
    await evaluate('getComputedStyle(document.getElementById("rotate")).display !== "none"'));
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
