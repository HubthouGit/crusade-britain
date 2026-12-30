import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const builds = [
  ["v69", "game/Crusade_Britain_v69_StadeHUDQueue.html"],
  ["v70", "game/Crusade_Britain_v70_FreeCoders.html"],
  ["v71", "game/Crusade_Britain_v71_BeaconPhoneHUD.html"]
];
const chrome = process.env.CHROME_BIN || "google-chrome";
const overlay = readFileSync(path.join(repoRoot, "docs/team/developer/J2_CAPTION_OVERLAP_FIX.css"), "utf8");
const screenshots = path.join(repoRoot, "docs/team/qa/shots");
mkdirSync(screenshots, { recursive: true });
let passed = 0;
let failed = 0;

function check(name, condition, details = "") {
  if (condition) {
    passed += 1;
    console.log(`PASS ${name}${details ? ` — ${details}` : ""}`);
  } else {
    failed += 1;
    console.error(`FAIL ${name}${details ? ` — ${details}` : ""}`);
  }
}

function intersects(a, b) {
  if (!a || !b) return false;
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

async function openBuild(name, relativeFile) {
  const profile = mkdtempSync(path.join(os.tmpdir(), `cb-j2-${name}-`));
  const source = readFileSync(path.join(repoRoot, relativeFile), "utf8");
  const brokenBoundary = "</script>\n</body>, either inlined in a script tag";
  assert(source.includes(brokenBoundary), `${name} missing expected stray body boundary`);
  const fixtureFile = path.join(profile, path.basename(relativeFile));
  writeFileSync(fixtureFile, source.replace(
    brokenBoundary,
    "</script>\n<script>/*\n</body>, either inlined in a script tag"
  ));
  const browser = spawn(chrome, [
    "--headless=new",
    "--no-sandbox",
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-webgl",
    "--ignore-gpu-blocklist",
    "--enable-unsafe-swiftshader",
    "--hide-scrollbars",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    `file://${fixtureFile}`
  ], { stdio: "ignore" });
  let socket;

  try {
    const activePortFile = path.join(profile, "DevToolsActivePort");
    let activePort;
    for (let attempt = 0; attempt < 150; attempt += 1) {
      try {
        [activePort] = readFileSync(activePortFile, "utf8").trim().split("\n");
        break;
      } catch {
        if (browser.exitCode !== null) throw new Error(`${name} Chrome exited with ${browser.exitCode}`);
        await delay(100);
      }
    }
    if (!activePort) throw new Error(`${name} Chrome DevTools did not start`);

    let targets;
    for (let attempt = 0; attempt < 100; attempt += 1) {
      try {
        targets = await (await fetch(`http://127.0.0.1:${activePort}/json/list`)).json();
        if (targets.some((target) => target.type === "page")) break;
      } catch {
        await delay(100);
      }
    }
    const page = targets?.find((target) => target.type === "page");
    if (!page) throw new Error(`${name} Chrome page target did not appear`);

    socket = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      socket.addEventListener("open", resolve, { once: true });
      socket.addEventListener("error", reject, { once: true });
    });

    let nextId = 0;
    const pending = new Map();
    socket.addEventListener("message", (event) => {
      const response = JSON.parse(event.data);
      const resolve = pending.get(response.id);
      if (resolve) {
        pending.delete(response.id);
        resolve(response);
      }
    });

    const command = (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++nextId;
      const timeout = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`${name} CDP timed out: ${method}`));
      }, 10000);
      pending.set(id, (response) => {
        clearTimeout(timeout);
        if (response.error) reject(new Error(response.error.message));
        else resolve(response);
      });
      socket.send(JSON.stringify({ id, method, params }));
    });

    const evaluate = async (expression) => {
      const response = await command("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true
      });
      if (response.result.exceptionDetails) {
        throw new Error(response.result.exceptionDetails.exception?.description
          || response.result.exceptionDetails.text);
      }
      return response.result.result.value;
    };

    await command("Page.enable");
    await command("Runtime.enable");
    const pageHandle = {
      command,
      evaluate,
      close: async () => {
        socket?.close();
        browser.kill("SIGTERM");
        await Promise.race([
          new Promise((resolve) => browser.once("close", resolve)),
          delay(3000)
        ]);
        rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
      }
    };
    for (let attempt = 0; attempt < 100; attempt += 1) {
      const ready = await evaluate("document.readyState === 'complete' && !!window.CB69");
      if (ready) return pageHandle;
      await delay(200);
    }
    await pageHandle.close();
    throw new Error(`${name} page did not finish loading CB69`);
  } catch (error) {
    socket?.close();
    browser.kill("SIGTERM");
    rmSync(profile, { recursive: true, force: true });
    throw error;
  }
}

for (const [name, relativeFile] of builds) {
  const integrated = name === "v71";
  let page;
  try {
    page = await openBuild(name, relativeFile);
    const identity = JSON.parse(await page.evaluate(`JSON.stringify({
      title: document.title,
      hasQueue: !!window.CB69,
      hasFreeCoderOverlay: !!window.CB70,
      hasSilenceGate: !!(window.CB69 && typeof CB69.setSilenceActive === "function")
    })`));
    check(`${name} boot/title`, identity.title.includes(name) && identity.hasQueue,
      `${identity.title}; CB69=${identity.hasQueue}; CB70=${identity.hasFreeCoderOverlay}`);
    check(`${name} silence API`, identity.hasSilenceGate);
    check(`${name} allocation module`,
      name !== "v69" ? identity.hasFreeCoderOverlay : !identity.hasFreeCoderOverlay);
    if (integrated) {
      check("v71 HUD/CSS graft marker and silence invariant",
        await page.evaluate(`!!window.CB71 && CB71.version === "v71-beacon-phone-hud" && CB71.assertSilence()`));
    }
    const sourceLeak = await page.evaluate("document.body.innerText.includes('SILENCE FAIRNESS')");
    check(`${name} fixture hides source spill`, !sourceLeak);

    await page.command("Emulation.setDeviceMetricsOverride", {
      width: 740, height: 360, deviceScaleFactor: 1, mobile: true
    });
    const silence = JSON.parse(await page.evaluate(`(() => {
      const before = CB69.enqueueCaption({ text: "Clear on Silence", durationMs: 20000 }).ok;
      CB69.setSilenceActive(true);
      const hidden = getComputedStyle(document.getElementById("cb69-caption-slot")).display === "none";
      const suppressed = CB69.enqueueCaption({ text: "Must stay hidden" }).reason === "suppressed-during-silence";
      CB69.setSilenceActive(false);
      return JSON.stringify({ before, hidden, suppressed });
    })()`));
    check(`${name} Silence caption suppression`,
      silence.before && silence.hidden && silence.suppressed,
      JSON.stringify(silence));

    if (integrated) {
      await page.evaluate(`document.getElementById("start")?.click()`);
      await delay(4000);
    }
    await page.evaluate(`document.getElementById("menu")?.style.setProperty("display", "none", "important")`);
    if (integrated) {
      const hudLite = JSON.parse(await page.evaluate(`(() => {
        const objective = document.getElementById("objective");
        const bars = document.getElementById("bars");
        const location = document.getElementById("loc");
        const map = document.getElementById("map22");
        const dock = document.getElementById("dock22");
        return JSON.stringify({
          objective: objective.textContent,
          objectiveLabel: getComputedStyle(objective, "::before").content,
          objectiveDisplay: getComputedStyle(objective).display,
          barsTop: bars.getBoundingClientRect().top,
          locationBottom: location.getBoundingClientRect().bottom,
          mapDisplay: getComputedStyle(map).display,
          dockDisplay: getComputedStyle(dock).display
        });
      })()`));
      check("v71 HUD-lite objective and dock render",
        hudLite.objective.trim().length > 0 &&
        hudLite.objectiveLabel.includes("OBJECTIVE") &&
        hudLite.objectiveDisplay !== "none" &&
        hudLite.barsTop < 40 &&
        hudLite.locationBottom < 240 &&
        hudLite.mapDisplay !== "none" &&
        hudLite.dockDisplay !== "none",
        JSON.stringify(hudLite));
      const hudShot = await page.command("Page.captureScreenshot", {
        format: "png", fromSurface: true
      });
      writeFileSync(path.join(screenshots, "hud-lite-v71-740x360.png"),
        Buffer.from(hudShot.result.data, "base64"));
    }

    const setup = JSON.stringify(overlay);
    const baseline = JSON.parse(await page.evaluate(`(() => {
      CB69.enqueueCaption({
        text: "Sweetheart, your resistance has been noted and filed.",
        speaker: "caseworker",
        durationMs: 20000
      });
      let heckle = document.getElementById("cb24bark");
      if (!heckle) {
        heckle = document.createElement("div");
        heckle.id = "cb24bark";
        document.body.appendChild(heckle);
      }
      heckle.textContent = "Problematic! The heckle is coming.";
      heckle.style.cssText = "position:fixed;z-index:8;left:50%;transform:translateX(-50%);bottom:calc(64px + env(safe-area-inset-bottom));background:rgba(6,10,16,.78);border:1px solid rgba(255,211,92,.55);border-radius:8px;padding:5px 12px;color:#f2ead8;font:13px Georgia,serif;display:block;pointer-events:none;text-shadow:0 1px 3px #000";
      let panel = document.getElementById("cb29panel");
      if (!panel) {
        panel = document.createElement("div");
        panel.id = "cb29panel";
        document.body.appendChild(panel);
      }
      panel.innerHTML = "<h3>Hastings Old Town</h3><p>District identity and local landmarks.</p><p>Quest progress and liberation status.</p><p>More district information for the full panel state.</p>";
      panel.style.display = "block";
      const rect = (id) => {
        const element = document.getElementById(id);
        if (!element) return null;
        const r = element.getBoundingClientRect();
        return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height};
      };
      return JSON.stringify({
        caption: rect("cb69-caption-slot"),
        heckle: rect("cb24bark"),
        panel: rect("cb29panel")
      });
    })()`));

    console.log(`BASELINE ${name}: caption/heckle=${intersects(baseline.caption, baseline.heckle)}; caption/Hastings=${intersects(baseline.caption, baseline.panel)}`);

    if (!integrated) {
      await page.evaluate(`(() => {
        const style = document.createElement("style");
        style.id = "j2-caption-layout-fix";
        style.textContent = ${setup};
        document.head.appendChild(style);
      })()`);
    } else {
      check("v71 caption overlap CSS is in-build",
        await page.evaluate("!!document.getElementById('cb71-j2-caption-overlap')"));
    }

    const fixed = JSON.parse(await page.evaluate(`(() => {
      const rect = (id) => {
        const r = document.getElementById(id).getBoundingClientRect();
        return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height};
      };
      return JSON.stringify({
        caption: rect("cb69-caption-slot"),
        heckle: rect("cb24bark"),
        panel: rect("cb29panel"),
        display: getComputedStyle(document.getElementById("cb69-caption-slot")).display
      });
    })()`));
    check(`${name} heckle separation`, !intersects(fixed.caption, fixed.heckle),
      `caption=${JSON.stringify(fixed.caption)}; heckle=${JSON.stringify(fixed.heckle)}`);
    check(`${name} Hastings separation`, !intersects(fixed.caption, fixed.panel),
      `caption=${JSON.stringify(fixed.caption)}; panel=${JSON.stringify(fixed.panel)}`);
    check(`${name} landscape caption visible`, fixed.display !== "none");

    if (integrated) {
      const screenshot = await page.command("Page.captureScreenshot", {
        format: "png", fromSurface: true
      });
      writeFileSync(path.join(screenshots, "j2-v71-740x360.png"),
        Buffer.from(screenshot.result.data, "base64"));
    }

    await page.command("Emulation.setDeviceMetricsOverride", {
      width: 390, height: 844, deviceScaleFactor: 1, mobile: true
    });
    const portrait = JSON.parse(await page.evaluate(`JSON.stringify({
      display: getComputedStyle(document.getElementById("cb69-caption-slot")).display,
      gateDisplay: getComputedStyle(document.getElementById("rotate")).display,
      captionZ: getComputedStyle(document.getElementById("cb69-caption-slot")).zIndex,
      gateZ: getComputedStyle(document.getElementById("rotate")).zIndex
    })`));
    check(`${name} portrait caption hidden`, portrait.display === "none", portrait.display);
    check(`${name} portrait rotation gate visible`, portrait.gateDisplay !== "none", portrait.gateDisplay);
  } catch (error) {
    failed += 1;
    console.error(`FAIL ${name} run — ${error.message}`);
  } finally {
    await page?.close();
  }
}

console.log(`J2 result: ${passed} PASS / ${failed} FAIL`);
if (failed > 0) process.exitCode = 1;
