// usage: node readme_figures.mjs <core js/engine.js> <hub_catalogue.json (in this folder, from extract_tools.mjs)>
// Re-runs, with the engine both tools ship (shown identical in compare.mjs),
// the figures wheel-comparison-widget2's README quotes as engine output, so
// each quoted number can be set against today's value. Ford's physics; this
// only recomputes. Shapley split mirrors the widget's DECOMP_FACTORS for two
// hubs that differ in flange spread and offset split only (CK pair).
import fs from 'fs'; import vm from 'vm';
const mod = { exports: {} };
vm.runInNewContext(fs.readFileSync(process.argv[2], 'utf8'), { module: mod, exports: mod.exports, Math, Number, Infinity, NaN, Array, Object, Float64Array, Int32Array, Map, Set, console });
const { calc } = mod.exports;
const cat = JSON.parse(fs.readFileSync(process.argv[3])); const R = cat.rim_constants;
const hub = id => cat.hubs.find(h => h.name.startsWith(id + ' '));
const run = (h, erd = 605, t = 100, Ns = 32, dDS = 2, dNDS = 2) => calc(erd, h, dDS, dNDS, t, R.EIL, R.EIR, R.GJ, R.EA_rim, Ns, 24);
const out = {};
// Catalogue table: 29", 32H, 2.0 mm, 100 kgf
out.catalogue = cat.hubs.map(h => { const m = run(h); return { hub: h.name, ratio: +m.ratio.toFixed(1), K_lat: +m.K_lat.toFixed(1), K_rad: Math.round(m.K_rad), T_c: +m.T_c.toFixed(1) }; });
const s = std => out.catalogue.filter((r, i) => cat.hubs[i].std === std).map(r => r.K_lat);
out.K_lat_range = { 148: [Math.min(...s(148)), Math.max(...s(148))], 157: [Math.min(...s(157)), Math.max(...s(157))] };
// Ratio vs wheel size
out.ratio_by_size = ['h7', 'h9', 'h27'].map(id => ({ hub: hub(id).name, ...Object.fromEntries([538, 567, 605, 649].map(e => [e, +run(hub(id), e).ratio.toFixed(2)])) }));
// Default CK pair, 29", 32H, 120 kgf
const a = hub('h6'), b = hub('h7');
const A = run(a, 605, 120), B = run(b, 605, 120);
out.default_pair = { F_lat: [A.F_lat, B.F_lat], lead_pct: (B.F_lat / A.F_lat - 1) * 100, K_lat: [A.K_lat, B.K_lat], stiffer_pct: (B.K_lat / A.K_lat - 1) * 100 };
// Shapley split: spread (total width) and offset split (share of the width on the drive side)
const mk = (spread, dsShare) => ({ ...a, ds: spread * dsShare, nds: spread * (1 - dsShare) });
const sp = [a.ds + a.nds, b.ds + b.nds], sh = [a.ds / (a.ds + a.nds), b.ds / (b.ds + b.nds)];
const F = (i, j) => run(mk(sp[i], sh[j]), 605, 120).F_lat;
out.shapley = { spread: ((F(1,0) - F(0,0)) + (F(1,1) - F(0,1))) / 2, offset_split: ((F(0,1) - F(0,0)) + (F(1,1) - F(1,0))) / 2, gap: F(1,1) - F(0,0) };
// Tension sweep 90-140 kgf for the CK pair
const sw = []; for (let t = 90; t <= 140; t += 5) { const x = run(a, 605, t), y = run(b, 605, t); sw.push({ t, F148: +x.F_lat.toFixed(2), F157: +y.F_lat.toFixed(2), lead_pct: +((y.F_lat / x.F_lat - 1) * 100).toFixed(1), used148_pct: +x.T_safety.toFixed(1) }); }
out.sweep = sw;
// KOM Xeno 148 at 32": tension where it reaches buckling
const k = hub('h23'); out.kom32_TcDS_kgf = run(k, 649, 100).T_c_DS;
// Thinner NDS spokes, CK 148, 29", 32H, 100 kgf
out.thin_nds = [2.0, 1.5, 1.2].map(d => { const m = run(a, 605, 100, 32, 2, d); return { dNDS: d, F_lat: +m.F_lat.toFixed(1), K_lat: +m.K_lat.toFixed(1) }; });
// Downhill hubs excluded from the catalogue (geometry as the README lists it)
out.dh = [['KOM Xeno DH 157', 34, 35, 46, 46], ['Hope Pro5 150 DH', 33, 33, 64, 60], ['Hope Pro5 148 DH', 28.5, 28.5, 64, 60]]
  .map(([n, ds, nds, pds, pnds]) => { const m = run({ ds, nds, pds, pnds }); return { hub: n, ratio: +m.ratio.toFixed(1), K_lat: +m.K_lat.toFixed(1) }; });
fs.writeFileSync('readme_figures.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify({ ...out, catalogue: `${out.catalogue.length} rows` }, null, 1));
