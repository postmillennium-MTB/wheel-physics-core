// usage (from this folder): node compare_readings.mjs
// Compares the hub dimensions read off the live tools (live_values.json) with
// each maker's document and with second sources (readings.csv). Then runs the
// default build (29", ERD 605, 32H, 2.0 mm, 120 kgf drive side, TK540 rim) with
// the alternative figures found for two hubs. Writes summary.json.
// Physics: Matthew Ford's Mode Matrix method (js/engine.js, validated against
// his bike-wheel-calc).
import fs from 'fs'; import vm from 'vm';
const mod = { exports: {} };
vm.runInNewContext(fs.readFileSync('../../js/engine.js', 'utf8'), { module: mod, exports: mod.exports, Math, Number, Infinity, NaN, Array, Object, Float64Array, Int32Array, Map, Set, console });
const { calc } = mod.exports;
const R = JSON.parse(fs.readFileSync('../hub_catalogue.json')).rim_constants;
const live = JSON.parse(fs.readFileSync('live_values.json')).hubs;
const DIMS = ['nds', 'ds', 'pnds', 'pds'];
const [head, ...rows] = fs.readFileSync('readings.csv', 'utf8').trim().split('\n').map(l => l.split(','));
const readings = rows.map(r => {
  if (r.length !== head.length) throw new Error('bad row: ' + r.join(','));
  const o = Object.fromEntries(head.map((k, i) => [k, r[i]]));
  for (const k of DIMS) o[k] = o[k] === '' ? null : +o[k];
  return o;
});
const same = (hub, d) => DIMS.every(k => d[k] === null || d[k] === hub[k]);
const full = d => DIMS.every(k => d[k] !== null);

const out = { hubs: 0, lab_equals_widget: 0, first_source: { match: [], differ: [], not_opened: [] },
  second_source: { all_four_match: [], diameters_match: [], disagree: [], none: [] } };
for (const [id, h] of Object.entries(live)) {
  out.hubs++;
  if (same(h.lab, h.widget)) out.lab_equals_widget++;
  const of = kind => readings.filter(r => r.id === id && r.kind === kind);
  const first = of('first'), second = of('second'), label = `${id} ${h.name}`;
  out.first_source[!first.length ? 'not_opened' : first.every(r => same(h.lab, r)) ? 'match' : 'differ'].push(label);
  const bad = second.filter(r => !same(h.lab, r)), ok = second.filter(r => same(h.lab, r));
  out.second_source[!second.length ? 'none' : bad.length ? 'disagree' : ok.some(full) ? 'all_four_match' : 'diameters_match'].push(label);
  console.log(label.padEnd(36), first.length ? 'first source read' : 'first source not opened', '| second sources:', ok.length, 'agree,', bad.length, 'disagree');
}

const run = h => { const r = calc(605, h, 2, 2, 120, R.EIL, R.EIR, R.GJ, R.EA_rim, 32, 24);
  return { strength: { F_lat: +r.F_lat.toFixed(2), F_rad: +r.F_rad.toFixed(1) }, stiffness: { K_lat: +r.K_lat.toFixed(2), K_rad: +r.K_rad.toFixed(0), K_tor: +r.K_tor.toFixed(0) }, balance_pct: +r.ratio.toFixed(1) }; };
const lead = (a, b) => ({ F_lat_pct: +((b.strength.F_lat / a.strength.F_lat - 1) * 100).toFixed(1), K_lat_pct: +((b.stiffness.K_lat / a.stiffness.K_lat - 1) * 100).toFixed(1) });
const ck148 = run(live.h6.lab), ck157 = run(live.h7.lab), ck157manual = run({ ...live.h7.lab, nds: 40.3, ds: 28.8 });
const dt148 = run(live.h28.lab), dt148new = run({ nds: 36.6, ds: 23.4, pnds: 60, pds: 50.5 }), dt157 = run(live.h29.lab);
out.chris_king_157 = { ck148, product_page_as_in_tools: ck157, manual: ck157manual, lead_157_over_148: { product_page: lead(ck148, ck157), manual: lead(ck148, ck157manual) } };
out.dt_swiss_350_148 = { before_2021_as_in_tools: dt148, from_2021: dt148new, dt157, lead_157_over_148: { mixed_generations: lead(dt148, dt157), both_from_2021: lead(dt148new, dt157) } };
const PAIRS = [['h1', 'h2'], ['h5', 'h4'], ['h6', 'h7'], ['h8', 'h9'], ['h10', 'h11'], ['h12', 'h13'], ['h15', 'h16'], ['h17', 'h18'], ['h20', 'h19'], ['h21', 'h22'], ['h23', 'h24'], ['h27', 'h26'], ['h28', 'h29'], ['h30', 'h31']];
out.flange_moves_outward_148_to_157_mm = Object.fromEntries(PAIRS.map(([a, b]) => [live[b].name, { nds: +(live[b].lab.nds - live[a].lab.nds).toFixed(2), ds: +(live[b].lab.ds - live[a].lab.ds).toFixed(2) }]));
fs.writeFileSync('summary.json', JSON.stringify(out, null, 1) + '\n');
console.log(JSON.stringify(out, null, 1));
