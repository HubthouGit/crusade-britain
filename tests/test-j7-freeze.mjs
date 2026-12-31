import path from "node:path";
import { fileURLToPath } from "node:url";
import { open } from "./lib/cdp-game.mjs";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const game = process.env.CB_GAME_PATH ? path.resolve(process.env.CB_GAME_PATH) : path.join(root, "game/Crusade_Britain_v76_EnemyFreeze.html");
let pass = 0, fail = 0;
const check = (n, ok, d = "") => { ok ? pass++ : fail++; console.log(`${ok ? "PASS" : "FAIL"} ${n}${d ? " — " + d : ""}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await open(game, 740, 360);
try {
  await b.until("!!window.CBJ7", "J7 overlay");
  const setup = `(()=>{const es=CB18.enemies().filter(e=>!e.dead&&e.kind==='shambler');const e=es[0];window.__e=e;window.__o=es[1];
    e.active=true;e.x=CB18.hero.x+3;e.z=CB18.hero.z;e.special=4;e.atk=0;e.telegraph=null;return true})()`;
  const talkOn = `document.getElementById('qdlg').style.display='block'`;
  const talkOff = `document.getElementById('qdlg').style.display='none'`;

  // control: with no Talk, enemy timers run
  await b.evaluate(setup); await sleep(1500);
  check("control: enemy timer runs without Talk", await b.evaluate(`window.__e.special<4`));

  // Talk freeze
  await b.evaluate(setup);
  const before = await b.evaluate(`(()=>{const e=window.__e;return {x:e.x,z:e.z,sp:e.special,hp:CB18.state().heroHp}})()`);
  await b.evaluate(`window.__cap=null;CBJ7.onThaw=()=>{const e=window.__e;window.__cap={x:e.x,z:e.z,sp:e.special,hp:CB18.state().heroHp}}`);
  await b.evaluate(talkOn); await sleep(300);
  check("Talk freezes enemies (parked)", await b.evaluate(`CBJ7.state().frozen&&CBJ7.state().reason==='talk'`));
  await sleep(1500);
  await b.evaluate(talkOff);
  await b.until(`!!window.__cap`, "thaw after Talk");
  const rest = await b.evaluate(`window.__cap`);
  check("enemy position restored exactly after Talk", rest.x === before.x && rest.z === before.z, JSON.stringify([before, rest]));
  check("enemy timer did not advance during Talk", Math.abs(rest.sp - before.sp) < 1e-9, `${before.sp} -> ${rest.sp}`);
  check("hero HP unchanged during Talk", rest.hp === before.hp);
  check("thawed after Talk", await b.evaluate(`!CBJ7.state().frozen`));

  // boss intro window
  await b.evaluate(setup);
  const bi = await b.evaluate(`(()=>{const r=CB66.bossIntro('queue_warden');return {r:r&&r.status,fr:CBJ7.state().frozen,why:CBJ7.state().reason}})()`);
  if (bi.r === "boss-intro") check("boss intro freezes enemies", bi.fr && bi.why === "boss-intro", JSON.stringify(bi));
  else check("boss intro id accepted", false, JSON.stringify(bi));
  await sleep(4600); await b.evaluate(`CBJ7.sync()`);

  // Silence: no new casts by other enemies
  await b.evaluate(`(()=>{const e=window.__e;e.special=0;e.active=true;e.x=CB18.hero.x+3;e.z=CB18.hero.z;e.telegraph=null;CB18.silence(2);CBJ7.sync();})()`);
  let casts = 0, minSp = 9;
  for (let i = 0; i < 12; i++) {
    const s = await b.evaluate(`({t:!!window.__e.telegraph,sp:window.__e.special,sil:CB18.state().silenceT>0})`);
    if (s.t) casts++; if (s.sil) minSp = Math.min(minSp, s.sp); await sleep(80);
  }
  check("no second cast starts during Silence lock", casts === 0 && minSp > 0, `casts=${casts} minSp=${minSp}`);
  check("hero Silence values untouched (still lock only from CB18.silence)", await b.evaluate(`CB18.state().silenceT<=2`));
  check("no page errors", b.errors.length === 0, b.errors.join("|"));
} catch (err) { fail++; console.error("FAIL harness —", err.message); }
finally { b.close(); }
console.log(`${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
