#!/usr/bin/env node
/* Read-only v70 atlas inventory. No asset licence is inferred. */
const fs=require('fs');
const file=process.argv[2];
if(!file){console.error('Usage: node Job5_Texture_Audit.js game.html');process.exit(2)}
const s=fs.readFileSync(file,'utf8');
const terms=['brick','stucco','roof','asphalt','paving','shingle','wood','hedge','atlas','procedural','provenance'];
const lines=s.split('\n');
for(const term of terms){
 const hits=[];
 lines.forEach((line,i)=>{if(new RegExp('\\b'+term+'\\b','i').test(line)) hits.push({line:i+1,excerpt:line.trim().slice(0,350)});});
 console.log(JSON.stringify({term,count:hits.length,sample:hits.slice(0,12)}));
}
