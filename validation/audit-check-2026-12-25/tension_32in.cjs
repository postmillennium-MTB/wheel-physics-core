// 32" default tension: Lab opens at 100 kgf, widget at 120 kgf.
// Runs every catalogue hub at 32", 32H, 2.0 mm, TK540 rim through js/engine.js
// at both tensions. Writes tension_32in_2026-12-25.csv.
// Run from this folder: node tension_32in.cjs
const fs = require('fs'), path = require('path');
const { calc } = require('../../js/engine.js');
const cat = JSON.parse(fs.readFileSync(path.join(__dirname, '../hub_catalogue.json'), 'utf8'));
const c = cat.rim_constants, ERD = 649, NS = 32;
const run = (h, T) => calc(ERD, h, 2, 2, T, c.EIL, c.EIR, c.GJ, c.EA_rim, NS, c.modes);
const rows = [['hub', 'std', 'F_lat_100', 'F_lat_120', 'F_lat_gain_pct', 'K_lat_100', 'K_lat_120', 'F_rad_100', 'F_rad_120', 'buckling_use_pct_120']];
for (const h of cat.hubs) {
  const a = run(h, 100), b = run(h, 120);
  rows.push([h.name, h.std, a.F_lat.toFixed(3), b.F_lat.toFixed(3), (100 * (b.F_lat / a.F_lat - 1)).toFixed(2),
    a.K_lat.toFixed(3), b.K_lat.toFixed(3), a.F_rad.toFixed(2), b.F_rad.toFixed(2), b.T_safety.toFixed(2)]);
}
fs.writeFileSync(path.join(__dirname, 'tension_32in_2026-12-25.csv'), rows.map(r => r.join(',')).join('\n') + '\n');
const body = rows.slice(1), gains = body.map(r => +r[4]), use = body.map(r => +r[9]);
const med = a => { a = [...a].sort((x, y) => x - y); const m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };
const ck = n => body.find(r => r[0].startsWith(n + ' '));
console.log('CK pair 100 kgf F_lat', ck('h6')[2], ck('h7')[2], ' 120 kgf', ck('h6')[3], ck('h7')[3]);
console.log('F_lat gain 100->120: min', Math.min(...gains), 'max', Math.max(...gains), '%');
console.log('Highest buckling use at 120 kgf:', Math.max(...use), '%');
for (const T of [2, 3]) {
  const m148 = med(body.filter(r => r[1] == 148).map(r => +r[T])), m157 = med(body.filter(r => r[1] == 157).map(r => +r[T]));
  console.log(T == 2 ? '100' : '120', 'kgf median F_lat 148/157', m148.toFixed(2), m157.toFixed(2), '157 lead', (100 * (m157 / m148 - 1)).toFixed(1) + '%');
}
