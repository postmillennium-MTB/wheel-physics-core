// usage: LAB_PHYSICS=<MTB-wheel-lab/src/physics.js> WIDGET_ENGINE=<widget_engine.cjs> WIDGET_HTML=<widget index.html> node compare.mjs <workdir>
// Reads <workdir>/cases.json and ford_0..7.json; runs the Lab's computeWheelStrength,
// the widget's calc and both tools' bracing-angle functions on every build; writes
// accuracy_1280_builds.csv, accuracy_29in_by_hub.csv and summary.json to the cwd.
// Pass rule = ../run.mjs: every output within 1e-9% of Ford, 1e-7% for T_c.
// Bracing angles are a display quantity: pass rule 1e-9% too.
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const dir = process.argv[2];
const lab = await import(process.env.LAB_PHYSICS);
const widget = require(process.env.WIDGET_ENGINE).calc;
const html = fs.readFileSync(process.env.WIDGET_HTML, 'utf8');
const i0 = html.indexOf('function bracingAngle(erd_mm, ds, pds, Ns)'); const i1 = html.indexOf('\n}', i0) + 2;
if (i0 < 0) throw new Error('widget bracingAngle(erd_mm, ds, pds, Ns) not found');
const wBrace = new Function(html.slice(i0, i1) + '; return bracingAngle;')();
const cases = JSON.parse(fs.readFileSync(path.join(dir, 'cases.json')));
const ford = [].concat(...[0,1,2,3,4,5,6,7].map(k => JSON.parse(fs.readFileSync(path.join(dir, `ford_${k}.json`))))).sort((a, b) => a.i - b.i);
if (ford.length !== cases.length) throw new Error(`ford ${ford.length} vs cases ${cases.length}`);
const keys = ['ratio', 'K_lat', 'K_rad', 'T_c', 'T_c_smeared', 'F_lat', 'F_rad'];
const tol = k => k === 'T_c' ? 1e-7 : 1e-9;
const pct = (a, b) => Math.abs(a / b - 1) * 100;
const csv = (f, rows) => { const h = Object.keys(rows[0]); fs.writeFileSync(f, [h.join(','), ...rows.map(r => h.map(k => JSON.stringify(r[k])).join(','))].join('\n') + '\n'); };
const rows = [], hubs = new Map();
const worst = { lab: {}, widget: {} }, worstBelow = { lab: {}, widget: {} }, labVsWidget = {};
for (const f of ford) {
  const c = cases[f.i];
  const args = [c.erd, c.hub, c.dDS, c.dNDS, c.tDS, c.EIL, c.EIR, c.GJ, c.EA, c.Ns, 24];
  const L = lab.computeWheelStrength(...args), W = widget(...args);
  const r = { i: f.i, tag: c.tag, hub: c.hub.name, std: c.hub.std, erd: c.erd, Ns: c.Ns, tDS: c.tDS, dDS: c.dDS, dNDS: c.dNDS,
    rim_scale: c.rim_scale, buckling_pct: L.T_safety };
  let pass = true;
  for (const k of keys) {
    const dl = pct(L[k], f[k]), dw = pct(W[k], f[k]);
    r[`ford_${k}`] = f[k]; r[`lab_${k}`] = L[k]; r[`widget_${k}`] = W[k];
    r[`lab_${k}_diff_pct`] = dl; r[`widget_${k}_diff_pct`] = dw;
    worst.lab[k] = Math.max(worst.lab[k] || 0, dl); worst.widget[k] = Math.max(worst.widget[k] || 0, dw);
    if (L.T_safety < 100) { worstBelow.lab[k] = Math.max(worstBelow.lab[k] || 0, dl); worstBelow.widget[k] = Math.max(worstBelow.widget[k] || 0, dw); }
    labVsWidget[k] = Math.max(labVsWidget[k] || 0, pct(L[k], W[k]));
    if (!(Math.max(dl, dw) <= tol(k))) pass = false;
  }
  for (const side of ['ds', 'nds']) {
    const off = side === 'ds' ? c.hub.ds : c.hub.nds, pcd = side === 'ds' ? c.hub.pds : c.hub.pnds;
    const lb = lab.bracingAngleDeg(c.erd, off, pcd, c.Ns), wb = wBrace(c.erd, off, pcd, c.Ns), fb = f[`brace_${side}`];
    r[`ford_brace_${side}`] = fb; r[`lab_brace_${side}`] = lb; r[`widget_brace_${side}`] = wb;
    for (const [n, v] of [['lab', lb], ['widget', wb]]) { const d = pct(v, fb); worst[n][`brace_${side}`] = Math.max(worst[n][`brace_${side}`] || 0, d); if (!(d <= 1e-9)) pass = false; }
  }
  r.pass = pass; rows.push(r);
  if (c.tag === '29in') {
    const h = hubs.get(r.hub) || { hub: r.hub, std: r.std, builds: 0, pass: 0, past_buckling: 0 };
    h.builds++; if (pass) h.pass++; if (!(L.T_safety < 100)) h.past_buckling++;
    for (const k of ['F_lat', 'F_rad', 'T_c']) h[`max_diff_pct_${k}`] = Math.max(h[`max_diff_pct_${k}`] || 0, r[`lab_${k}_diff_pct`], r[`widget_${k}_diff_pct`]);
    if (c.Ns === 32 && c.tDS === 120) Object.assign(h, { ford_F_lat_32H_120: f.F_lat, ford_F_rad_32H_120: f.F_rad, ford_K_lat_32H_120: f.K_lat, ford_T_c_32H: f.T_c, ford_ratio: f.ratio });
    hubs.set(r.hub, h);
  }
}
csv('accuracy_1280_builds.csv', rows); csv('accuracy_29in_by_hub.csv', [...hubs.values()]);
const by = t => { const s = rows.filter(r => r.tag === t); return { builds: s.length, pass: s.filter(r => r.pass).length, past_buckling: s.filter(r => !(r.buckling_pct < 100)).length }; };
const summary = { grid: by('grid'), random: by('random'), '29in': by('29in'), worst_pct: worst, worst_pct_below_buckling: worstBelow, lab_vs_widget_pct: labVsWidget,
  past_buckling_builds: rows.filter(r => !(r.buckling_pct < 100)).map(r => `${r.tag} ${r.hub} ERD ${r.erd} ${r.Ns}H ${r.tDS} kgf (${r.buckling_pct.toFixed(1)}%)`) };
fs.writeFileSync('summary.json', JSON.stringify(summary, null, 1));
console.log(JSON.stringify(summary, (k, v) => typeof v === 'number' && v < 1e-3 && v > 0 ? +v.toExponential(1) : v, 1));
