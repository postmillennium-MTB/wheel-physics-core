// usage: node make_cases.mjs <hub_catalogue.json from extract_tools.mjs> <out.json>
// Same build plan as ../tool-check-2026-10-24/ and ../29in-hub-check-2026-10-24/,
// moved to the tools' current ERDs (538/567/605/649 mm) and rim (TK540).
//   grid   180 = 30 hubs x 6 setups, 2.0 mm spokes, stock rim
//   random 200 = seeded spread over the ranges the tools' controls reach,
//               rim stiffness scaled 0.6-1.6x
//   29in   900 = 30 hubs x 28/32/36 spokes x DS 80-125 kgf (5 kgf steps), ERD 605
import fs from 'fs';
const cat = JSON.parse(fs.readFileSync(process.argv[2])); const R = cat.rim_constants;
const cases = [];
const add = (tag, hub, erd, Ns, tDS, dDS, dNDS, s) => cases.push({ tag, hub, erd, Ns, tDS, dDS, dNDS, rim_scale: s,
  EIL: R.EIL * s, EIR: R.EIR * s, GJ: R.GJ * s, EA: R.EA_rim * s });
for (const [erd, Ns, t] of [[605,32,100],[605,28,120],[538,32,120],[649,32,100],[605,32,120],[567,28,110]])
  for (const h of cat.hubs) add('grid', h, erd, Ns, t, 2, 2, 1);
let seed = 20261214; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const pick = a => a[Math.floor(rnd() * a.length)];
for (let k = 0; k < 200; k++)
  add('random', pick(cat.hubs), pick([538,567,605,649]), pick([28,32,36]), pick([80,90,100,110,120,125]),
      pick([1.8,2.0]), pick([1.5,1.6,1.8,2.0]), +(0.6 + rnd()).toFixed(2));
for (const h of cat.hubs) for (const Ns of [28,32,36]) for (let t = 80; t <= 125; t += 5) add('29in', h, 605, Ns, t, 2, 2, 1);
fs.writeFileSync(process.argv[3], JSON.stringify(cases));
console.log(cases.length, 'cases');
