// usage (from this folder): node hub_doc_check.mjs ../../js/engine.js ../tool-check-2026-12-21/hub_catalogue.json
// Runs the default build (29", ERD 605, 32H, 2.0 mm, 120 kgf DS, TK540 rim)
// with the tools' hub dimensions and with the dimensions read from a
// manufacturer page on 2026-12-21, for the hubs where the two differ.
// Ford's Mode Matrix physics (js/engine.js, validated against bike-wheel-calc).
import fs from 'fs'; import vm from 'vm';
const mod = { exports: {} };
vm.runInNewContext(fs.readFileSync(process.argv[2], 'utf8'), { module: mod, exports: mod.exports, Math, Number, Infinity, NaN, Array, Object, Float64Array, Int32Array, Map, Set, console });
const { calc } = mod.exports;
const cat = JSON.parse(fs.readFileSync(process.argv[3])); const R = cat.rim_constants;
const hub = id => cat.hubs.find(h => h.name.startsWith(id + ' '));
const run = h => calc(605, h, 2, 2, 120, R.EIL, R.EIR, R.GJ, R.EA_rim, 32, 24);
const f = m => ({ F_lat: +m.F_lat.toFixed(2), K_lat: +m.K_lat.toFixed(1), F_rad: +m.F_rad.toFixed(1), ratio: +m.ratio.toFixed(2), T_pct_of_Tc: +m.T_safety.toFixed(1) });
const docs = [
  ['h7', { ds: 28.6, nds: 42.6 }, 'chrisking.com/products/superboost-centerlock-rear'],
  ['h12', { nds: 38, pds: 62, pnds: 48 }, 'industrynine.com/documents/hydra2_cl_rear.pdf (Hydra2)'],
  ['h13', { nds: 42, pds: 62, pnds: 48 }, 'industrynine.com/documents/hydra2_cl_rear.pdf (Hydra2)'],
];
const out = { ck148_tools: f(run(hub('h6'))) };
for (const [id, d, src] of docs) out[id] = { hub: hub(id).name, source: src, tools: f(run(hub(id))), doc: f(run({ ...hub(id), ...d })) };
const a = run(hub('h6')).F_lat, ka = run(hub('h6')).K_lat;
out.default_pair_lead_pct = { tools: +((out.h7.tools.F_lat / a - 1) * 100).toFixed(1), ck_page: +((out.h7.doc.F_lat / a - 1) * 100).toFixed(1) };
out.default_pair_stiffer_pct = { tools: +((out.h7.tools.K_lat / ka - 1) * 100).toFixed(1), ck_page: +((out.h7.doc.K_lat / ka - 1) * 100).toFixed(1) };
console.log(JSON.stringify(out, null, 1));
