// usage: node simulator_compare.mjs hub_catalogue.json simulator_runs.json <out.csv>
// js/engine.js against Matthew Ford's own live simulator (bicyclewheel.info/
// wheel-simulator), run on the tools' default pair and the DMR Zone pair.
// The simulator uses 20 rim modes and smeared spokes. Its two strength boxes are
// a one-spoke estimate worked out in the page's own script (wheel-app.js,
// calc_P_sb_lat / calc_P_sb_rad): P = K * T / (k_spoke * n). That script turns
// the hub hole by 4*pi/n * crosses with n already the spokes PER SIDE, twice the
// 2*pi/n * crosses that bike-wheel-calc's lace_cross uses, so a 3-cross spoke
// comes out too long. This file repeats the estimate both ways.
// Pass: rows marked like-for-like within 0.2%.
import fs from 'node:fs';
import { calc } from '../../js/engine.js';
const [catF, simF, out] = process.argv.slice(2);
const cat = JSON.parse(fs.readFileSync(catF)), sim = JSON.parse(fs.readFileSync(simF)), R = cat.rim_constants, rows = [];
for (const [name, s] of Object.entries(sim.runs)) {
  const h = cat.hubs.find(x => x.name === name), m = calc(605, h, 2, 2, 120, R.EIL, R.EIR, R.GJ, R.EA_rim, 32, 24, {});
  const add = (what, a, b, note = '') => rows.push({ hub: name, quantity: what, simulator: a.toFixed(3), engine: b.toFixed(3), diff_pct: ((b / a - 1) * 100).toFixed(3), note });
  const estimate = (turn, K, dir) => {
    const v = ['ds', 'nds'].map(side => { const rh = h[side === 'ds' ? 'pds' : 'pnds'] / 2000, u = h[side] / 1000,
      a = sim.rim_radius_m - rh * Math.cos(turn), b = rh * Math.sin(turn), L = Math.hypot(u, a, b); return { u: u / L, a: a / L, L }; });
    const T = [120, 120 * v[0].u / v[1].u];
    return Math.min(...v.map((x, i) => K * T[i] / (210e9 * Math.PI * 1e-6 / x.L * (dir === 'lat' ? x.u : x.a))));
  };
  const page = 4 * Math.PI / 16 * 3, lib = 2 * Math.PI / 16 * 3, like = 'like-for-like';
  add('rim radius mm', sim.rim_radius_m * 1000, m.R_rim, like);
  add('NDS tension kgf', s.nds_kgf, m.ratio / 100 * 120, like);
  add('K_lat stiffness N/mm', s.K_lat_Nm / 1000, m.K_lat, like);
  add('K_tor wind-up stiffness N m/deg', s.K_tor_Nrad * sim.rim_radius_m * Math.PI / 180, m.K_tor, like);
  add('T_c smeared kgf', s.T_c_N / 9.81, m.T_c_smeared, like);
  add('K_rad stiffness N/mm', s.K_rad_Nm / 1000, m.K_rad, 'simulator couples up-down with side-to-side; engine does not');
  add('strength box lateral vs this file repeating it kgf', s.P_sb_lat_kgf, estimate(page, s.K_lat_Nm, 'lat'), 'shows the formula was read correctly');
  add('strength box radial vs this file repeating it kgf', s.P_sb_rad_kgf, estimate(page, s.K_rad_Nm, 'rad'), 'shows the formula was read correctly');
  add('lateral estimate with the library hub angle vs engine smeared kgf', estimate(lib, s.K_lat_Nm, 'lat'), m.F_lat_smeared, like);
  add('strength box lateral vs F_lat on the pages kgf', s.P_sb_lat_kgf, m.F_lat, 'different calculations');
  add('strength box radial vs F_rad on the pages kgf', s.P_sb_rad_kgf, m.F_rad, 'different calculations');
}
const bad = rows.filter(r => r.note === 'like-for-like' && Math.abs(r.diff_pct) > 0.2);
const h = Object.keys(rows[0]); fs.writeFileSync(out, [h.join(','), ...rows.map(r => h.map(k => r[k]).join(','))].join('\n') + '\n');
console.table(rows.map(({ note, ...r }) => r));
console.log(`${rows.filter(r => r.note === 'like-for-like').length} like-for-like rows, ${bad.length} over 0.2%`);
process.exitCode = bad.length ? 1 : 0;
