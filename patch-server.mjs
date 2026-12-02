import {readFile,writeFile} from 'node:fs/promises';
const p='roundroom-v6/server.mjs';
let s=await readFile(p,'utf8');
s=s.replace('async function openrouter(model,messages,maxTokens){','async function openrouterNow(model,messages,maxTokens){');
const marker='function historyMessages(history){';
if(!s.includes(marker)) throw new Error('historyMessages marker missing');
s=s.replace(marker, `let openRouterQueue=Promise.resolve();
function openrouter(model,messages,maxTokens){
 const job=openRouterQueue.then(async()=>{
  try{return await openrouterNow(model,messages,maxTokens);}
  finally{await new Promise(resolve=>setTimeout(resolve,1500));}
 });
 openRouterQueue=job.catch(()=>{});
 return job;
}
${marker}`);
s=s.replace('Math.min(3000,Number(input.maxTokens)||1200)','Math.min(700,Number(input.maxTokens)||700)');
await writeFile(p,s,'utf8');
