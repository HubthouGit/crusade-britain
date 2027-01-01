import path from "node:path";
import { fileURLToPath } from "node:url";
import { open } from "./lib/cdp-game.mjs";
// Smoke test for the LIVE build. The live build is the repo-root index.html,
// which is the currently-hosted game build. This test guards it against the
// most basic breakage (API load, start flow, title version, core invariants)
// so a regression in the served build is caught before it ships. Override the
// target with CB_GAME_PATH and the expected version with CB_EXPECT_VER.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const game = process.env.CB_GAME_PATH ? path.resolve(process.env.CB_GAME_PATH)
  : path.join(root, "index.html");
const expectVer = process.env.CB_EXPECT_VER || "v76";
let pass = 0, fail = 0;
const check = (n, ok, d = "") => { ok ? pass++ : fail++; console.log(`${ok ? "PASS" : "FAIL"} ${n}${d ? " — " + d : ""}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const b = await open(game, 740, 360);
try {
  // core APIs present (the harness already waits for these; assert explicitly)
  await b.until("!!(window.CB18&&window.CB19&&window.CB66&&window.CB69&&document.getElementById('start'))", "core APIs");
  check("core APIs loaded (CB18/CB19/CB66/CB69)", await b.evaluate("!!(window.CB18&&window.CB19&&window.CB66&&window.CB69)"));

  // title version line matches the live build
  check(`title version line is ${expectVer}`, await b.evaluate(`document.querySelector('#menu h2').textContent.includes('${expectVer}')`), await b.evaluate(`document.querySelector('#menu h2').textContent`));

  // start button present and startable
  check("start button present", await b.evaluate("!!document.getElementById('start')"));
  await b.evaluate("document.getElementById('start').click()");
  await b.until("CB18.state().started", "start");
  check("game starts from title", await b.evaluate("CB18.state().started===true"));

  // core game state sanity after start
  check("hero object present", await b.evaluate("!!window.CB18.hero"));
  check("enemy list non-empty", await b.evaluate("CB18.enemies().length>0"));

  // Silence invariant holds on the live build
  check("Silence invariant holds (CB66.assertSilence)", await b.evaluate("!!window.CB66.assertSilence && (window.CB66.assertSilence(), true)"));

  // no page errors during load/start
  check("no page errors", b.errors.length === 0, b.errors.join("|"));
} catch (err) {
  fail++;
  console.error("FAIL harness —", err.message);
} finally {
  b.close();
}
console.log(`${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
