// usage: LAB_PHYSICS=<MTB-wheel-lab/src/physics.js> node peaks.mjs <hub_catalogue.json> <ford_peaks.json> <out.csv>
// The Lab's peakLateralTension (the "lateral strength peaks at" line) against
// ford_peaks.py. Pass: tension within 2 kgf (the Lab's search stops at 0.4 kgf
// and rounds; Ford's side scans every 1 kgf; the peak is flat) and strength within 0.01%.
import fs from 'node:fs';
const { peakLateralTension } = await import(process.env.LAB_PHYSICS);
const hubs = JSON.parse(fs.readFileSync(process.argv[2])).hubs, F = JSON.parse(fs.readFileSync(process.argv[3]));
const rows = F.map(f => { const p = peakLateralTension(605, hubs.find(h => h.name === f.hub), 32);
  const d = Math.abs(p.F_lat / f.F_lat_kgf - 1) * 100;
  return { hub: f.hub, lab_peak_tDS: p.tension, ford_peak_tDS: f.peak_tDS_kgf, lab_F_lat: p.F_lat.toFixed(3), ford_F_lat: f.F_lat_kgf.toFixed(3), F_lat_diff_pct: d.toExponential(1), pass: Math.abs(p.tension - f.peak_tDS_kgf) <= 2 && d < 0.01 }; });
const h = Object.keys(rows[0]); fs.writeFileSync(process.argv[4], [h.join(','), ...rows.map(r => h.map(k => r[k]).join(','))].join('\n') + '\n');
console.log(`${rows.filter(r => r.pass).length}/${rows.length} pass; CK:`, rows.filter(r => /CK/.test(r.hub)));
rows.filter(r => !r.pass).forEach(r => console.log(r));
