// usage: node page_numbers.mjs <Lab page .html> <widget page .html> <work dir with cases.json and ford_0..7.json> <out.csv>
// Opens both pages in Chromium (Playwright) at the 180 grid builds (15 hub pairs
// x 6 setups; every one of the 30 hubs at every setup), through the same #links
// the tools share, and checks each strength, stiffness and tension-balance
// number the page prints against Matthew Ford's own code, rounded the way the
// page rounds it. Reads only the rendered text, so it covers the whole path from
// link to engine to screen, which compare.mjs (engine only) does not.
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [labFile, widgetFile, dir, outCsv] = process.argv.slice(2);
const cases = JSON.parse(fs.readFileSync(path.join(dir, 'cases.json')));
const ford = [];
for (let k = 0; k < 8; k++) for (const f of JSON.parse(fs.readFileSync(path.join(dir, `ford_${k}.json`)))) ford[f.i] = f;
const SIZE = { 538: '26', 567: '27.5', 605: '29', 649: '32' };
// Pair hub n of the 148 list with hub n of the 157 list, at each setup.
const jobs = [];
for (let s = 0; s < 180; s += 30) {
  const idx = [...Array(30).keys()].map(k => s + k), a = idx.filter(i => cases[i].hub.std === 148), b = idx.filter(i => cases[i].hub.std === 157);
  a.forEach((i, k) => jobs.push({ i, j: b[k] }));
}
const lead = (a, b) => (b / a - 1) * 100, id = c => c.hub.name.split(' ')[0];
const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html'); r.end(fs.readFileSync(q.url.startsWith('/lab') ? labFile : widgetFile)); }).listen(0);
const port = await new Promise(r => srv.on('listening', () => r(srv.address().port)));
const browser = await chromium.launch(), rows = [];
const need = (t, re, what) => { const m = t.match(re); if (!m) throw new Error(`${what}: not found on page`); return m.slice(1); };
async function check(ctx, { i, j }) {
  const c = cases[i], d = cases[j], A = ford[i], B = ford[j];
  const hash = `h1=${id(c)}&h2=${id(d)}&w1=${SIZE[c.erd]}&w2=${SIZE[c.erd]}&td1=${c.tDS}&td2=${c.tDS}&ns=${c.Ns}`;
  const rec = (tool, what, shown, expected) => rows.push({ tool, hub_148: c.hub.name, hub_157: d.hub.name, wheel: SIZE[c.erd], spokes: c.Ns, tDS: c.tDS, number: what, shown, ford: expected, match: shown === expected });
  const open = async p => { const page = await ctx.newPage(); await page.route(u => u.hostname !== 'localhost', r => r.abort());
    await page.goto(`http://localhost:${port}/${p}?n=${i}#${hash}`); await page.waitForTimeout(400);
    const t = await page.evaluate(() => document.body.innerText); await page.close(); return t; };
  const L = await open('lab');
  const [ld] = need(L, /THIS BUILD\s+([+\-−]?\d+)%?\s+/, 'Lab lead');
  rec('Lab', 'strength lead %', ld.replace('−', '-').replace('+', ''), lead(A.F_lat, B.F_lat).toFixed(0));
  const fl = [...L.matchAll(/LATERAL STRENGTH\s+([\d.]+)\s+kgf\s+([\d.]+)°\s+([\d.]+)°/g)];
  if (fl.length !== 2) throw new Error('Lab hub cards');
  // The diagram's text runs drive-side angle first, though it is drawn on the right.
  [[fl[0], A, 148], [fl[1], B, 157]].forEach(([m, F, n]) => { rec('Lab', `F_lat strength ${n}`, m[1], F.F_lat.toFixed(1));
    rec('Lab', `bracing DS ${n}`, m[2], F.brace_ds.toFixed(1)); rec('Lab', `bracing NDS ${n}`, m[3], F.brace_nds.toFixed(1)); });
  const bal = [...L.matchAll(/100 = balanced\)\s+(\d+)/g)];
  rec('Lab', 'tension balance 148', bal[0][1], A.ratio.toFixed(0)); rec('Lab', 'tension balance 157', bal[1][1], B.ratio.toFixed(0));
  const fr = need(L, /radial strength\s+[\d.]+×\s+148 · (\d+) kgf\s+[\d.]+×\s+157 · (\d+) kgf/i, 'Lab F_rad');
  rec('Lab', 'F_rad strength 148', fr[0], A.F_rad.toFixed(0)); rec('Lab', 'F_rad strength 157', fr[1], B.F_rad.toFixed(0));
  const kl = [...L.matchAll(/stiffness (\d+) N\/mm/g)];
  rec('Lab', 'K_lat stiffness 148', kl[0][1], A.K_lat.toFixed(0)); rec('Lab', 'K_lat stiffness 157', kl[1][1], B.K_lat.toFixed(0));
  const W = await open('widget');
  for (const [name, re, k, dp] of [['F_lat strength', /Lateral strength F_lat[\s\S]*?([\d.]+)%? (?:stronger|weaker)[\s\S]*?\n([\d.]+)\s+kgf · 148\s+([\d.]+)\s+kgf · 157/, 'F_lat', 1],
    ['F_rad strength', /Radial strength F_rad[\s\S]*?([\d.]+)%? (?:stronger|weaker)[\s\S]*?\n([\d.]+)\s+kgf · 148\s+([\d.]+)\s+kgf · 157/, 'F_rad', 0],
    ['K_lat stiffness', /Lateral stiffness K_lat[\s\S]*?([\d.]+)%? (?:stiffer|softer)[\s\S]*?\n([\d.]+)\s+N\/mm · 148\s+([\d.]+)\s+N\/mm · 157/, 'K_lat', 1]]) {
    const m = W.match(re);
    if (!m) { rec('widget', name, 'NOT FOUND', A[k].toFixed(dp)); continue; }
    rec('widget', `${name} 148`, m[2], A[k].toFixed(dp)); rec('widget', `${name} 157`, m[3], B[k].toFixed(dp));
    rec('widget', `${name} lead %`, m[1], lead(Math.min(A[k], B[k]), Math.max(A[k], B[k])).toFixed(1));
  }
  const tb = need(W, /([\d.]+)\s+NDS\/DS · 148\s+([\d.]+)\s+NDS\/DS · 157/, 'widget balance');
  rec('widget', 'tension balance 148', tb[0], A.ratio.toFixed(1)); rec('widget', 'tension balance 157', tb[1], B.ratio.toFixed(1));
}
const errs = [];
await Promise.all([...Array(8).keys()].map(async w => { const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  for (let k = w; k < jobs.length; k += 8) try { await check(ctx, jobs[k]); } catch (e) { errs.push(`${JSON.stringify(jobs[k])} ${e.message}`); } }));
await browser.close(); srv.close();
const h = Object.keys(rows[0]);
rows.sort((a, b) => h.map(k => String(a[k]).localeCompare(String(b[k]))).find(x => x) || 0);
fs.writeFileSync(outCsv, [h.join(','), ...rows.map(r => h.map(k => r[k]).join(','))].join('\n') + '\n');
const bad = rows.filter(r => !r.match);
for (const t of ['Lab', 'widget']) { const s = rows.filter(r => r.tool === t); console.log(`${t}: ${s.filter(r => r.match).length}/${s.length} printed numbers match Ford's code`); }
console.log(`${jobs.length} builds per tool, ${errs.length} pages not read`); errs.slice(0, 5).forEach(e => console.log(e)); bad.slice(0, 20).forEach(r => console.log(JSON.stringify(r)));
process.exitCode = bad.length || errs.length ? 1 : 0;
