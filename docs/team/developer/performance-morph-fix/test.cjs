const {chromium}=require('/usr/local/lib/pnpm/5/.pnpm/playwright-core@1.59.1/node_modules/playwright-core');
const fs=require('fs');
const file=process.argv[2], tier=process.argv[3], [w,h]=process.argv[4].split('x').map(Number), tag=process.argv[5];
(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const ctx=await browser.newContext({viewport:{width:w,height:h},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 await ctx.route(/^https?:/,r=>r.abort());
 const page=await ctx.newPage(); const out={file,tier,viewport:w+'x'+h,pageErrors:[],consoleErrors:[],consoleWarnings:[],snaps:{}}; let step='load';
 page.on('pageerror',e=>out.pageErrors.push({step,msg:e.message,stack:e.stack}));
 page.on('console',m=>{if(m.type()==='error')out.consoleErrors.push({step,t:m.text().slice(0,300)}); if(m.type()==='warning')out.consoleWarnings.push(m.text().slice(0,200))});
 const snap=async(label,wait=2500)=>{step=label; await page.waitForTimeout(wait);
  out.snaps[label]=await page.evaluate(()=>{const o={};const st=CB18.state();o.started=st.started;o.calls=st.calls;o.tris=st.tris;
   try{const t=CB26Systems&&CB26Systems.tiers?CB26Systems.tiers.state():null;o.tier=t&&t.active}catch(e){}
   let nullGeo=0,emptyGeo=0,chunks=0,visChunks=0;CB19.scene.traverse(x=>{if((x.isMesh||x.isPoints||x.isLine||x.isSprite)&&!x.geometry)nullGeo++; if(x.name==='cb28-chunk'){chunks++; if(x.visible)visChunks++; if(x.geometry&&x.geometry.attributes.position&&x.geometry.attributes.position.count===0)emptyGeo++;}});
   o.nullGeo=nullGeo;o.emptyPlaceholderChunks=emptyGeo;o.chunkMeshes=chunks;o.visibleChunkMeshes=visChunks;
   try{const p=CB28Potato.state();o.potato={active:p.active,chunks:p.chunks,chunkLodTris:p.chunkLodTris,errors:p.errors,ledger:p.ledger}}catch(e){}
   try{o.silenceAssert=CB28Potato.assertSilence()}catch(e){}
   o.hero={x:+st.heroX.toFixed(1),z:+st.heroZ.toFixed(1)};
   return o;});
  console.log(tag,label,JSON.stringify(out.snaps[label]));};
 await page.goto('file://'+file+'?tier='+tier,{waitUntil:'load',timeout:120000});
 await snap('boot',3000);
 step='start'; await page.evaluate(()=>document.getElementById('start').click());
 await snap('afterStart');
 await snap('afterStart+5s',5000);
 step='move'; for (const k of ['w','d','s','a']) { await page.keyboard.down(k); await page.waitForTimeout(1500); await page.keyboard.up(k); }
 await snap('afterMove',500);
 if (tier==='potato') {
   step='switchTier'; await page.evaluate(()=>{ try{ CB26Systems.tiers.set('medium') }catch(e){ window.__sw=String(e) } });
   await snap('switchToMedium',3000);
   step='switchBack'; await page.evaluate(()=>{ try{ CB26Systems.tiers.set('potato') }catch(e){} });
   await snap('switchBackToPotato',3000);
   step='compileAgain'; const c=await page.evaluate(()=>{try{CB19.renderer.compile(CB19.scene,CB19.camera);return 'ok'}catch(e){return e.message}}); out.manualCompile=c; console.log(tag,'manualCompile',c);
 }
 await page.screenshot({path:'/workspace/cb-perf/morph-fix/'+tag+'.png'});
 out.pageErrorCount=out.pageErrors.length; out.consoleErrorCount=out.consoleErrors.length;
 fs.writeFileSync('/workspace/cb-perf/morph-fix/'+tag+'.json',JSON.stringify(out,null,1));
 console.log(tag,'pageErrors',out.pageErrors.length, JSON.stringify(out.pageErrors.map(e=>e.step+': '+e.msg)),'consoleErrors',out.consoleErrors.length, JSON.stringify(out.consoleErrors));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
