import { writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { open } from "./lib/cdp-game.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const game = process.env.CB_GAME_PATH ? path.resolve(process.env.CB_GAME_PATH)
  : path.join(root, "game/Crusade_Britain_v76_EnemyFreeze.html");
const shots = path.join(root, "docs/team/qa/shots");
mkdirSync(shots, { recursive: true });
let pass = 0, fail = 0;
const check = (n, ok, d = "") => { ok ? pass++ : fail++; console.log(`${ok ? "PASS" : "FAIL"} ${n}${d ? " — " + d : ""}`); };
const shot = async (b, name) => { const r = await b.command("Page.captureScreenshot", {}); writeFileSync(path.join(shots, name), Buffer.from(r.data, "base64")); };

const VIS = `const vis=e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&r.width>0&&r.height>0&&r.right>0&&r.bottom>0&&r.left<innerWidth&&r.top<innerHeight};`;
const SMALL = `(()=>{${VIS}
  return [...document.querySelectorAll('button,[role=button],a,input,select')].filter(vis).filter(e=>e.id!=='bpHomeBar').map(e=>{
    const r=e.getBoundingClientRect(); let w=r.width,h=r.height;
    const a=getComputedStyle(e,'::after');
    if(a.content!=='none'&&a.position==='absolute'){const i=parseFloat(a.top)||0;w+=2*Math.abs(i);h+=2*Math.abs(i);}
    return {id:e.id||e.className||e.tagName,w:Math.round(w),h:Math.round(h)};}).filter(x=>x.w<44||x.h<44);})()`;

for (const [w, h] of [[740, 360], [915, 412]]) {
  const b = await open(game, w, h, { start: false });
  try {
    await b.until("!!(window.CBUX1&&document.getElementById('cbux-title-btn'))", "UX overlay");
    check(`[${w}x${h}] title version line is current`, await b.evaluate(`document.querySelector('#menu h2').textContent.includes('${process.env.CB_EXPECT_VER || "v76"}')`));
    check(`[${w}x${h}] title has How to play & Settings button >=44px`, await b.evaluate(`(()=>{const r=document.getElementById('cbux-title-btn').getBoundingClientRect();return r.height>=44&&r.width>=44})()`));
    await new Promise(r => setTimeout(r, 400));
    const over = await b.evaluate(`(()=>{const cards=[...document.querySelectorAll('#menu .classRow > *, #menu h1, #menu h2, #start, #cbux-title-btn')];
      return [...document.body.querySelectorAll('*')].filter(e=>!e.closest('#menu')&&!e.closest('#cbux-panel')&&e.id!=='cbOsmCredit'&&e.tagName!=='CANVAS'&&e.tagName!=='svg'&&!e.closest('svg')).filter(e=>{const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0&&['fixed','absolute'].includes(s.position)&&e.getBoundingClientRect().width>20&&e.getBoundingClientRect().height>20&&!/^(grade|amber|vig|grain|hurt)21$|^floaters$|fade$/.test(e.id)}).filter(e=>{const a=e.getBoundingClientRect();return cards.some(c=>{const r=c.getBoundingClientRect();return a.left<r.right&&a.right>r.left&&a.top<r.bottom&&a.bottom>r.top})}).map(e=>e.id||e.className||e.tagName)})()`);
    check(`[${w}x${h}] nothing overlaps title cards/logo/buttons`, over.length === 0, JSON.stringify(over));
    if (w === 740) await shot(b, "ux2-title-clean-740x360.png");
    await b.evaluate("document.getElementById('cbux-title-btn').click()");
    check(`[${w}x${h}] settings open from title`, await b.evaluate(`document.getElementById('cbux-panel').className==='open'`));
    if (w === 740) await shot(b, "ux1-settings-740x360.png");
    await b.evaluate("CBUX1.close()");
    await b.evaluate("document.getElementById('start').click()");
    await b.until("CB18.state().started", "start");
    await b.until("document.getElementById('cbux-panel').className==='open'", "first-run guide");
    check(`[${w}x${h}] first-run guide opens once started`, await b.evaluate(`document.getElementById('cbux-card').textContent.includes('HOW TO PLAY')`));
    check(`[${w}x${h}] guide states Silence rules plainly`, await b.evaluate(`/only locks skills 2.3/.test(document.getElementById('cbux-card').textContent)`));
    if (w === 740) await shot(b, "ux1-guide-740x360.png");
    check(`[${w}x${h}] guide card fits the screen`, await b.evaluate(`(()=>{const r=document.getElementById('cbux-card').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth})()`));
    await b.evaluate("CBUX1.close()");
    check(`[${w}x${h}] guide remembered (seen)`, await b.evaluate(`CBUX1.config().guideSeen===true`));
    check(`[${w}x${h}] gear button >=44px`, await b.evaluate(`(()=>{const r=document.getElementById('cbux-gear').getBoundingClientRect();return r.width>=44&&r.height>=44})()`));
    check(`[${w}x${h}] gear is the topmost element at its centre`, await b.evaluate(`(()=>{const g=document.getElementById('cbux-gear'),r=g.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===g})()`));
    const small = await b.evaluate(SMALL);
    check(`[${w}x${h}] no visible touch target under 44px`, small.length === 0, JSON.stringify(small));
    check(`[${w}x${h}] covered Fullscreen/Low FX buttons removed from HUD`, await b.evaluate(`getComputedStyle(document.getElementById('btnFs')).display==='none'&&getComputedStyle(document.getElementById('btnFx')).display==='none'`));
    // settings: text size, reduced motion
    await b.evaluate("CBUX1.open('settings')");
    for (let i = 0; i < 4; i++) await b.evaluate("document.getElementById('cbux-tp').click()");
    check(`[${w}x${h}] text size reaches 150%`, await b.evaluate(`CBUX1.config().text===1.5`));
    await b.evaluate("CBUX1.close()");
    await new Promise(r => setTimeout(r, 1200));
    const clip = await b.evaluate(`(()=>{${VIS}return ['objective','stats','bars','loc'].map(id=>document.getElementById(id)).filter(e=>e&&vis(e)).map(e=>{const r=e.getBoundingClientRect();return {id:e.id,ok:r.left>=-1&&r.top>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1,r:[r.left,r.top,r.right,r.bottom].map(Math.round)}}).filter(x=>!x.ok)})()`);
    check(`[${w}x${h}] 150% text keeps main HUD on screen`, clip.length === 0, JSON.stringify(clip));
    if (w === 740) await shot(b, "ux1-text150-740x360.png");
    await b.evaluate("CBUX1.open('settings');document.getElementById('cbux-rm').click()");
    check(`[${w}x${h}] reduced motion toggles class`, await b.evaluate(`document.documentElement.classList.contains('cbux-rm')===CBUX1.config().reducedMotion`));
    await b.evaluate("CBUX1.close()");
    check(`[${w}x${h}] Fullscreen/Low FX reachable from Settings`, await b.evaluate(`(()=>{CBUX1.open('settings');return !!document.getElementById('cbux-fs')&&!!document.getElementById('cbux-fx')})()`));
    check(`[${w}x${h}] Silence invariant untouched`, await b.evaluate(`CB66.assertSilence()`));
    check(`[${w}x${h}] no page errors`, b.errors.length === 0, b.errors.join("|"));
  } catch (err) { fail++; console.error("FAIL harness —", err.message); }
  finally { b.close(); }
}
console.log(`${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
