// usage (from this folder): node compare_sources.mjs
// Compares the 16 hubs that had no recorded source with the dimensions read
// off the documents in hub_sources.csv, then runs the default build (29",
// ERD 605, 32H, 2.0 mm, 120 kgf drive side, TK540 rim) both ways for each hub
// that differs. Writes summary.json.
// Physics: Matthew Ford's Mode Matrix method (js/engine.js, validated against
// his bike-wheel-calc).
import fs from 'fs'; import vm from 'vm';
const mod = { exports: {} };
vm.runInNewContext(fs.readFileSync('../../js/engine.js', 'utf8'), { module: mod, exports: mod.exports, Math, Number, Infinity, NaN, Array, Object, Float64Array, Int32Array, Map, Set, console });
const { calc } = mod.exports;
const cat = JSON.parse(fs.readFileSync('../tool-check-2026-12-22/hub_catalogue.json')), R = cat.rim_constants;
const hub = id => cat.hubs.find(h => h.name.startsWith(id + ' '));
const run = h => calc(605, h, 2, 2, 120, R.EIL, R.EIR, R.GJ, R.EA_rim, 32, 24);
const DIMS = ['nds', 'ds', 'pnds', 'pds'];
const split = line => [...line.matchAll(/("([^"]*)"|[^,]*)(,|$)/g)].map(m => m[2] ?? m[1]);
const [head, ...rows] = fs.readFileSync('hub_sources.csv', 'utf8').trim().split('\n').map(split);
const docs = rows.map(r => Object.fromEntries(head.map((k, i) => [k, r[i]])));

const STRENGTH = ["F_lat", "F_rad"], STIFFNESS = ["K_lat", "K_rad", "K_tor"];
const effect = (a, b, keys) => Object.fromEntries(keys.map(k => [k, { tools: +a[k].toFixed(2), document: +b[k].toFixed(2), change_pct: +((b[k] / a[k] - 1) * 100).toFixed(2) }]));
const lead = (a, b, k) => +((b[k] / a[k] - 1) * 100).toFixed(1);
const out = { hubs: docs.length, match: 0, differ: [] }, fixed = {};
for (const d of docs) {
  const t = hub(d.id), src = Object.fromEntries(DIMS.map(k => [k, +d[k]]));
  if (DIMS.some(k => !Number.isFinite(src[k]))) throw new Error('bad row ' + d.id);
  fixed[d.id] = { ...t, ...src };
  const diff = DIMS.filter(k => t[k] !== src[k]);
  console.log(diff.length ? 'DIFFERS' : 'match  ', t.name, diff.map(k => `${k}: tools ${t[k]}, document ${src[k]}`).join('; '));
  if (!diff.length) { out.match++; continue; }
  const a = run(t), b = run(fixed[d.id]);
  out.differ.push({ hub: t.name, dims: Object.fromEntries(diff.map(k => [k, { tools: t[k], document: src[k] }])),
    strength: effect(a, b, STRENGTH), stiffness: effect(a, b, STIFFNESS), balance_pct: { tools: +a.ratio.toFixed(1), document: +b.ratio.toFixed(1) } });
}
out.lead_157_over_148_pct = {};
for (const [name, lo, hi] of [['I9 Hydra Centerlock', 'h12', 'h13'], ['Erase MTB IS V2', 'h17', 'h18']]) {
  const t = [run(hub(lo)), run(hub(hi))], s = [run(fixed[lo]), run(fixed[hi])];
  out.lead_157_over_148_pct[name] = Object.fromEntries(['F_lat', 'K_lat'].map(k => [k, { tools: lead(...t, k), document: lead(...s, k) }]));
}
fs.writeFileSync('summary.json', JSON.stringify(out, null, 1) + '\n');
console.log(JSON.stringify(out, null, 1));
