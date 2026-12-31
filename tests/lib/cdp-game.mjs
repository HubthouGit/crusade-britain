import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { pathToFileURL } from "node:url";
export async function open(game, w = 740, h = 360, opts = {}) {
  const profile = mkdtempSync(path.join(tmpdir(), "cb-j1-"));
  const browser = spawn(process.env.CHROME_BIN||"google-chrome",["--headless=new","--no-sandbox","--use-gl=angle","--use-angle=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--enable-unsafe-swiftshader","--remote-debugging-port=0",`--user-data-dir=${profile}`,"about:blank"],{stdio:["ignore","ignore","ignore"]});
  let port; for(let i=0;i<150&&!port;i++){try{[port]=readFileSync(path.join(profile,"DevToolsActivePort"),"utf8").trim().split("\n");}catch{await delay(100);}}
  const page=(await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t=>t.type==="page");
  const socket=new WebSocket(page.webSocketDebuggerUrl); await new Promise(r=>socket.addEventListener("open",r,{once:true}));
  let id=0; const pending=new Map(); const errors=[];
  socket.addEventListener("message",e=>{const m=JSON.parse(e.data); if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text); const p=pending.get(m.id); if(p){pending.delete(m.id); m.error?p.rej(new Error(m.error.message)):p.res(m.result);}});
  const command=(method,params={})=>new Promise((res,rej)=>{const i=++id;pending.set(i,{res,rej});socket.send(JSON.stringify({id:i,method,params}));});
  const evaluate=async ex=>{const r=await command("Runtime.evaluate",{expression:ex,awaitPromise:true,returnByValue:true}); if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text); return r.result.value;};
  const until=async(ex,label)=>{for(let i=0;i<200;i++){if(await evaluate(ex))return;await delay(200);}throw new Error("Timed out: "+label);};
  await command("Runtime.enable");await command("Page.enable");await command("Network.enable");
  await command("Network.setBlockedURLs",{urls:["http://*","https://*"]});
  await command("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:1,mobile:true});
  const url=`${pathToFileURL(game).href}?tier=medium`;
  await command("Page.navigate",{url});
  await until(`document.readyState==="complete"`,"load");
  await until("!!(window.CB18&&window.CB19&&window.CB66&&window.CB69&&document.getElementById('start'))","apis");
  if (opts.start !== false) { await evaluate("document.getElementById('start').click()"); await until("CB18.state().started","start"); }
  return {evaluate,until,command,errors,close:()=>{socket.close();browser.kill();}};
}
