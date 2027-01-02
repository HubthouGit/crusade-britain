import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const game = process.env.CB_GAME_PATH;
assert(game && path.isAbsolute(game), "CB_GAME_PATH must be an absolute path to the exact HTML");
const profile = mkdtempSync(path.join(tmpdir(), "cb-j8-render-"));
let browser, socket;
try {
  browser = spawn(process.env.CHROME_BIN || "google-chrome", [
    "--headless=new", "--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader",
    "--enable-webgl", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader",
    "--disable-extensions", "--remote-debugging-port=0",
    `--user-data-dir=${profile}`, "about:blank"
  ], { stdio: "ignore" });
  let port;
  for (let i = 0; i < 300 && !port; i++) {
    try { [port] = readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").trim().split("\n"); }
    catch {
      if (browser.exitCode !== null) throw new Error(`Chrome exited: ${browser.exitCode}`);
      await delay(100);
    }
  }
  assert(port, "DevTools did not start");
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  socket = new WebSocket(targets.find(t => t.type === "page").webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  let id = 0;
  const pending = new Map(), errors = [];
  socket.addEventListener("message", event => {
    const m = JSON.parse(event.data);
    if (m.method === "Runtime.exceptionThrown")
      errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    const entry = pending.get(m.id);
    if (entry) {
      pending.delete(m.id);
      clearTimeout(entry.timer);
      m.error ? entry.reject(new Error(m.error.message)) : entry.resolve(m.result);
    }
  });
  function command(method, params = {}) {
    return new Promise((resolve, reject) => {
      const requestId = ++id;
      const timer = setTimeout(() => {
        pending.delete(requestId);
        reject(new Error(`CDP timeout: ${method}`));
      }, 180000);
      pending.set(requestId, { resolve, reject, timer });
      socket.send(JSON.stringify({ id: requestId, method, params }));
    });
  }
  async function evaluate(expression) {
    const r = await command("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  }
  await command("Runtime.enable");
  await command("Page.enable");
  await command("Emulation.setDeviceMetricsOverride", {
    width: 740, height: 360, deviceScaleFactor: 1, mobile: true
  });
  await command("Page.navigate", { url: new URL(`file://${game}`).href });
  let ready = false;
  for (let i = 0; i < 150 && !ready; i++) {
    ready = await evaluate("!!(window.CB18 && window.CB28Potato && window.CB26Systems)");
    if (!ready) await delay(200);
  }
  assert(ready, "Game APIs did not boot");
  assert(await evaluate("CB26Systems.tiers.set('medium').ok"), "Medium selection failed");
  await delay(2000);
  await evaluate("document.getElementById('start').click()");
  await delay(1500);
  assert(await evaluate("CB18.state().started"), "Game did not start");
  assert(await evaluate("CB26Systems.tiers.set('potato').ok"), "Potato selection failed");
  await delay(2500);
  assert(await evaluate("CB28Potato.state().active"), "Potato failed to activate");
  await evaluate(`(() => {
    const renderer = CB19.renderer, render = renderer.render, direct = renderer.renderBufferDirect;
    function descendants(root, object) {
      for (let o = object; o; o = o.parent) if (o === root) return true;
      return false;
    }
    function enemyRoot(enemy) {
      const values = Object.values(enemy);
      for (const value of values) {
        if (value?.isObject3D) return value;
        if (value && typeof value === 'object' && value.group?.isObject3D) return value.group;
      }
      return null;
    }
    function category(object) {
      if (object.userData?.cb28Chunk) return 'chunks';
      if (descendants(CB19.heroMesh.group, object)) return 'hero';
      for (const enemy of CB18.enemies()) {
        const root = enemyRoot(enemy);
        if (root && descendants(root, object)) return 'enemies';
      }
      for (let p = object; p && p.parent; p = p.parent) {
        if (p.parent === CB19.scene && p.isGroup && p.children.length === 4 &&
            p.children[0].isMesh && p.children.slice(1).every(c => c.isGroup))
          return 'other-figure-rig';
      }
      return 'other-world';
    }
    renderer.render = function(...args) {
      if (!window.j8Capture) return render.apply(this, args);
      window.j8Frame = [];
      const result = render.apply(this, args);
      const heroParts = [];
      CB19.heroMesh.group.traverse(o => {
        if (o.isMesh) {
          let visible = true;
          for (let p = o; p; p = p.parent) visible = visible && p.visible;
          heroParts.push({id:o.id, ownVisible:o.visible, effectiveVisible:visible,
            parentVisible:o.parent?.visible, frustumCulled:o.frustumCulled});
        }
      });
      window.j8FrameResult = { draws: window.j8Frame, ledger: {...renderer.info.render},
        state:CB28Potato.state(), heroParts, enemies:CB18.enemies().map(e => ({
          keys:Object.keys(e), kind:e.kind, dead:e.dead, active:e.active,
          roots:Object.entries(e).filter(([k,v])=>v?.isObject3D || v?.group?.isObject3D)
            .map(([k,v])=>({key:k, id:(v.group || v).id, name:(v.group || v).name, type:(v.group || v).type}))
        })) };
      window.j8Capture = false;
      return result;
    };
    renderer.renderBufferDirect = function(camera, scene, geometry, material, object, group) {
      if (!window.j8Capture) return direct.apply(this, arguments);
      const before = {...renderer.info.render};
      const result = direct.apply(this, arguments);
      const after = renderer.info.render;
      window.j8Frame.push({
        pass: camera === CB19.camera ? 'main' : 'shadow-or-other',
        category:category(object), calls:after.calls-before.calls,
        tris:after.triangles-before.triangles, name:object.name,
        type:object.type, parent:object.parent?.type, material:material.type,
        transparent:material.transparent, instanced:!!object.isInstancedMesh,
        visible:object.visible, objectId:object.id,
        vertices:geometry.attributes.position?.count,
        geometryId:geometry.id, materialId:material.id,
        ancestors:(() => {let a=[],p=object; while(p && !p.isScene) {
          a.push({id:p.id,type:p.type,name:p.name,visible:p.visible,
            world:p.matrixWorld.elements.slice(12,15), children:p.children.length});p=p.parent;
        } return a;})(),
        userData:object.userData
      });
      return result;
    };
  })()`);
  const samples = [];
  for (const [width, height] of [[740, 360], [915, 412]]) {
    await command("Emulation.setDeviceMetricsOverride", {
      width, height, deviceScaleFactor: 1, mobile: true
    });
    await evaluate("CB18.setHeroPos(30, 0)");
    await delay(5000);
    const frame = await evaluate(`new Promise(resolve => {
      window.j8Capture = true;
      function wait() { if (window.j8Capture) requestAnimationFrame(wait);
        else resolve(window.j8FrameResult); }
      requestAnimationFrame(wait);
    })`);
    const calls = frame.draws.reduce((sum, d) => sum + d.calls, 0);
    const tris = frame.draws.reduce((sum, d) => sum + d.tris, 0);
    assert.equal(calls, frame.ledger.calls, "Submission attribution must reconcile with renderer calls");
    assert.equal(tris, frame.ledger.triangles, "Submission attribution must reconcile with triangles");
    frame.queueProbe = await evaluate(`(() => {
      const queue = CB24.state().queue;
      const roots = queue.map(q => CB19.scene.children.find(g =>
        g.isGroup && g.children.length === 4 && g.children[0].isMesh &&
        g.children.slice(1).every(c => c.isGroup) &&
        Math.abs(g.position.x-q.x)<0.02 && Math.abs(g.position.z-q.z)<0.02));
      function part(root, i) {return i ? root?.children[i]?.children[0] : root?.children[0];}
      function eqArray(a,b) {if (!a || !b) return a === b;
        if (a.length !== b.length) return false;
        for(let i=0;i<a.length;i++) if(a[i]!==b[i]) return false;
        return true;
      }
      function eqGeometry(a,b) {
        if(!a || !b) return false;
        const x=a.geometry, y=b.geometry, keys=Object.keys(x.attributes).sort();
        return JSON.stringify(keys)===JSON.stringify(Object.keys(y.attributes).sort()) &&
          keys.every(k=>x.attributes[k].itemSize===y.attributes[k].itemSize &&
            eqArray(x.attributes[k].array,y.attributes[k].array)) &&
          eqArray(x.index?.array,y.index?.array) &&
          JSON.stringify(x.groups)===JSON.stringify(y.groups) &&
          x.drawRange.start===y.drawRange.start && x.drawRange.count===y.drawRange.count;
      }
      return {state:CB24.state().queueState, rootsFound:roots.filter(Boolean).length,
        rigs:roots.map((root,i)=>({queue:queue[i], id:root?.id,
          parts:[0,1,2,3].map(p=>{const o=part(root,p); return o ? {
            id:o.id, geometryId:o.geometry.id, materialId:o.material.id,
            visible:o.visible, parentVisible:o.parent.visible,
            sameGeometryAsFirst:eqGeometry(o,part(roots[0],p)),
            vertices:o.geometry.attributes.position.count
          } : null;})})),
        firstLegsSameGeometry:eqGeometry(part(roots[0],2),part(roots[0],3))};
    })()`);
    samples.push({ viewport: `${width}x${height}`, ...frame });
  }
  console.log(JSON.stringify({ game, samples, errors }, null, 2));
  assert.equal(errors.length, 0, "Browser exceptions");
  assert(samples.every(s => s.state.errors.length === 0), "Potato errors");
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
