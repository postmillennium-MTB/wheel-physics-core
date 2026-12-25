const { chromium } = require('playwright'); const fs=require('fs'); const http=require('http');
const [lab, wid] = process.argv.slice(2);
const srv=http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync(q.url.startsWith('/lab')?lab:wid));}).listen(0);
(async()=>{ await new Promise(r=>srv.on('listening',r)); const port=srv.address().port;
 const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1280,height:900}});
 await ctx.addInitScript(()=>{window.__c=[];Object.defineProperty(navigator,'clipboard',{value:{writeText:t=>{window.__c.push(t);return Promise.resolve()}}});});
 for (const [u,lbl] of [['lab','Copy'],['w','Copy result']]) { const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
  await p.route(x=>x.hostname!=='localhost',r=>r.abort()); await p.goto(`http://localhost:${port}/${u}`); await p.waitForTimeout(800);
  const n=await p.evaluate(l=>{const bs=[...document.querySelectorAll('button')].filter(x=>(x.innerText+' '+(x.getAttribute('aria-label')||'')+' '+(x.title||'')).toLowerCase().includes('copy'));bs[0]&&bs[0].click();return bs.map(x=>(x.innerText||x.getAttribute('aria-label')||x.title).trim())},lbl);
  await p.waitForTimeout(400); console.log(u, n, JSON.stringify(await p.evaluate(()=>window.__c)), errs);
  if(u==='lab'){ const tabs=['SYMMETRY','SIMULATION','DEEP DIVE','TENSION BALANCE','HUB SPECS','TORSION','INSIGHTS','COMPARE'];
   for(const t of tabs){await p.evaluate(t=>[...document.querySelectorAll('button')].find(x=>x.innerText.trim()===t).click(),t);await p.waitForTimeout(300);} console.log('tabs errors',errs);}
 }
 await b.close(); srv.close(); })();
