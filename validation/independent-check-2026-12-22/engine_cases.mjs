// usage: node engine_cases.mjs <cases.json from ../tool-check-2026-12-22/make_cases.mjs> <out.json> <start> <step>
// js/engine.js (Matthew Ford's Mode Matrix method) on the 180 grid and 200
// random builds of the tool check, at the tools' 24 rim modes and again at 96,
// for compare_frame.py. More modes = a finer description of the rim's shape.
import fs from 'node:fs';
import { calc } from '../../js/engine.js';
const pick = r => Object.fromEntries(['ratio', 'F_lat', 'F_rad', 'K_lat', 'K_rad', 'T_c'].map(k => [k, r[k]]));
const out = JSON.parse(fs.readFileSync(process.argv[2])).map((c, i) => ({ i, ...c }))
  .filter(c => c.tag !== '29in' && c.i % +process.argv[5] === +process.argv[4]).map(c => {
  const run = N => pick(calc(c.erd, c.hub, c.dDS, c.dNDS, c.tDS, c.EIL, c.EIR, c.GJ, c.EA, c.Ns, N));
  return { ...c, n24: run(24), n96: run(96) };
});
fs.writeFileSync(process.argv[3], JSON.stringify(out));
console.log(out.length, 'builds');
