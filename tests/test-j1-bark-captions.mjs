import assert from "node:assert/strict";
import { writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { open } from "./lib/cdp-game.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const game = process.env.CB_GAME_PATH ? path.resolve(process.env.CB_GAME_PATH)
  : path.join(root, "game/Crusade_Britain_v73_EnemyBarkCaptions.html");
const shots = path.join(root, "docs/team/qa/shots");
mkdirSync(shots, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, d = "") => { ok ? pass++ : fail++; console.log(`${ok ? "PASS" : "FAIL"} ${name}${d ? " — " + d : ""}`); };

const b = await open(game);
try {
  await b.until("!!(window.CBJ1 && CB66._j1)", "J1 overlay");
  const slot = `(document.getElementById('cb69-caption-slot')||{}).className||''`;
  const slotText = `(document.getElementById('cb69-caption-slot')||{}).textContent||''`;
  const hidden = (id) => `(()=>{const e=document.getElementById('${id}');return !e||getComputedStyle(e).display==='none'})()`;
  const reset = () => b.evaluate(`CB66.reset();CB69.clearActive('silence');CB69.setSilenceActive(false);document.getElementById('qdlg').style.display='none';CB18.hero.silenceT=0;CB18.hero.silenceGraceT=0;CB18.enemies().forEach(e=>{e.telegraph=null;e.aggro=false;e._j1done=false;e._j1t=0});true`);

  // 1. Live bark from a real chasing enemy
  await reset();
  await b.evaluate(`(()=>{const h=CB18.hero,e=CB18.enemies().find(x=>x.kind==='shambler');h.x=e.x-4;h.z=e.z;e.active=true;e.aggro=true;CB18.enemies().filter(x=>x.kind==='heckler').forEach(x=>{x.active=false;x.aggro=false;});})()`);
  await b.until(`CBJ1.state().live>=1`, "live bark fired");
  check("live chasing enemy bark routed into CB69", (await b.evaluate("CBJ1.state().routed.cb66")) >= 1 && (await b.evaluate("CBJ1.state().caption.initialized")), await b.evaluate(slotText));
  check("old #cb66-caption stays hidden", await b.evaluate(hidden("cb66-caption")));
  check("live counter incremented", (await b.evaluate("CBJ1.state().live")) >= 1);
  await b.command("Page.captureScreenshot", {}).then(r => writeFileSync(path.join(shots, "j1-live-bark-740x360.png"), Buffer.from(r.data, "base64")));

  // 2. CB24 pill reroute
  await reset();
  await b.evaluate(`(()=>{const p=document.getElementById('cb24bark');p.textContent='Dot: Kettle is on, love.';p.style.display='block';})()`);
  await b.until(`${slotText}.includes('Kettle')`, "CB24 pill reroute");
  check("CB24 bark rerouted to shared slot", true);
  check("#cb24bark pill hidden", await b.evaluate(hidden("cb24bark")));
  check("no overlap: only one caption visible", (await b.evaluate(`[...document.querySelectorAll('#cb24bark,#cb66-caption,#cb69-caption-slot')].filter(e=>getComputedStyle(e).display!=='none').length`)) === 1);

  // 3. Silence lock suppresses barks and clears queue
  await reset();
  await b.evaluate(`CB18.silence(2)`);
  await delay(400);
  const s1 = await b.evaluate(`CB66.bark('zombie',{enemyId:'t1',encounterId:'t'}).status`);
  check("bark suppressed during Silence lock", s1 === "suppressed-silence", s1);
  await b.evaluate(`(()=>{const p=document.getElementById('cb24bark');p.textContent='Dot: nope';p.style.display='block';})()`);
  await delay(300);
  check("CB24 pill dropped during Silence", !(await b.evaluate(slotText)).includes("nope") && await b.evaluate(hidden("cb24bark")));
  check("CB69 slot hidden during Silence", !(await b.evaluate(slot)).includes("visible"));

  // 4. Silence telegraph
  await reset();
  await b.evaluate(`CB18.forceTelegraph('silence')`);
  await delay(400);
  const s2 = await b.evaluate(`CB66.bark('zombie',{enemyId:'t2',encounterId:'t'}).status`);
  check("bark suppressed during Silence telegraph", s2 === "suppressed-silence", s2);

  // 5. Talk Screen
  await reset();
  await b.evaluate(`document.getElementById('qdlg').style.display='block'`);
  const s3 = await b.evaluate(`CB66.bark('zombie',{enemyId:'t3',encounterId:'t'}).status`);
  check("bark suppressed during Talk Screen", s3 === "suppressed-talk", s3);
  await delay(300);
  check("CB69 blocked while Talk open", (await b.evaluate(`CB69.getState().silenceActive`)) === true);

  // 6. Boss intro high priority; suppressed in Silence
  await reset();
  const bi = await b.evaluate(`CB66.bossIntro('queue_warden').status`);
  check("boss intro routed", bi === "boss-intro" && (await b.evaluate(slot)).includes("visible"), bi);
  await reset();
  await b.evaluate(`CB18.silence(2)`);
  await delay(400);
  const bi2 = await b.evaluate(`CB66.bossIntro('queue_warden').status`);
  check("boss intro suppressed during Silence", bi2 === "suppressed-silence", bi2);

  // 7. Recovery after Silence clears
  await reset();
  await delay(400);
  const ok = await b.evaluate(`CB66.bark('heckler',{enemyId:'t4',encounterId:'t'}).status`);
  check("barks resume after Silence/Talk clear", ok === "bark", ok);

  // 8. Silence rules untouched
  check("Silence invariant still holds", await b.evaluate(`CB66.assertSilence()`));
  check("overlay never wrote silenceT", await b.evaluate(`(()=>{CB18.hero.silenceT=0;CBJ1.tick();return CB18.hero.silenceT===0})()`));
  check("no page errors", b.errors.length === 0, b.errors.join("|"));
} catch (err) {
  fail++; console.error("FAIL harness —", err.message);
} finally { b.close(); }
console.log(`${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
