// Fresh-load defaults of both tools, read off the rendered page, at 390 and 1280 px.
const { chromium } = require('playwright'); const fs=require('fs'); const http=require('http');
const [lab, wid, out] = process.argv.slice(2);
const srv=http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync(q.url.startsWith('/lab')?lab:wid));}).listen(0);
(async()=>{ await new Promise(r=>srv.on('listening',r)); const port=srv.address().port;
 const b=await chromium.launch(); const res={};
 for (const w of [390,1280]) {
  const ctx=await b.newContext({viewport:{width:w,height:900},deviceScaleFactor:2}); 
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
  await p.route(u=>u.hostname!=='localhost',r=>r.abort());
  await p.goto(`http://localhost:${port}/lab`); await p.waitForTimeout(800);
  const L={hash:await p.evaluate(()=>location.hash), text:(await p.evaluate(()=>document.body.innerText)).match(/Spokes[\s\S]{0,260}/)[0], bottom:(await p.evaluate(()=>document.body.innerText)).match(/THE BOTTOM LINE[\s\S]{0,170}/)[0]};
  await p.screenshot({path:`${out}/lab-${w}.png`});
  L.sizes={};
  for (const s of ['26"','27.5"','32"','29"']) { await p.evaluate(s=>[...document.querySelectorAll('button')].find(x=>x.innerText.trim()===s).click(),s); await p.waitForTimeout(300);
    const t=await p.evaluate(()=>document.body.innerText); L.sizes[s]={hash:await p.evaluate(()=>location.hash), tension:t.match(/Spoke tension\n([^\n]+)/)[1], bottom:t.match(/\((\d+\.\d) kgf\) vs 148mm Boost \((\d+\.\d) kgf\)/).slice(1)}; }
  const rng=await p.evaluate(()=>[...document.querySelectorAll('input[type=range]')].map(i=>[i.min,i.max,i.step,i.value]));
  L.ranges=rng; L.errors=errs; res['lab_'+w]=L;
  const q=await ctx.newPage(); const e2=[]; q.on('pageerror',e=>e2.push(String(e)));
  await q.route(u=>u.hostname!=='localhost',r=>r.abort());
  await q.goto(`http://localhost:${port}/w`); await q.waitForTimeout(800);
  const W={hash:await q.evaluate(()=>location.hash), selects:await q.evaluate(()=>[...document.querySelectorAll('select')].map(s=>s.id+'='+s.value)), inputs:await q.evaluate(()=>[...document.querySelectorAll('input')].filter(i=>i.id).map(i=>i.id+'='+i.value))};
  const wt=await q.evaluate(()=>document.body.innerText);
  W.verdict=(wt.match(/[^\n]*kgf[^\n]*\n?[^\n]*/g)||[]).slice(0,8);
  await q.screenshot({path:`${out}/widget-${w}.png`});
  W.sizes={};
  for (const s of ['26','27.5','32','29']) { const r=await q.evaluate(s=>{const bs=[...document.querySelectorAll('button')].filter(x=>x.innerText.trim()===s+'″');bs.forEach(x=>x.click());return bs.length},s); await q.waitForTimeout(300);
    W.sizes[s]={buttons:r, hash:await q.evaluate(()=>location.hash), tds:await q.evaluate(()=>[document.getElementById('tds148').value,document.getElementById('tds157').value])}; }
  W.errors=e2; res['widget_'+w]=W; await ctx.close(); }
 fs.writeFileSync(out+'/defaults.json',JSON.stringify(res,null,1)); await b.close(); srv.close(); })();
