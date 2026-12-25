// Sensitivity only: 2-cross vs the engine's fixed 3-cross, default CK pair
// (29", 32H, 120 kgf, 2.0 mm, TK540). Makes a temporary copy of engine.js with
// nCross = 2; nothing in the tools changes. Run from this folder: node cross_2v3.cjs
const fs = require('fs'), os = require('os'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../../js/engine.js'), 'utf8');
const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'x2-')), 'engine2x.js');
fs.writeFileSync(tmp, src.replace(/nCross = 3/g, 'nCross = 2'));
const e3 = require('../../js/engine.js'), e2 = require(tmp);
const cat = JSON.parse(fs.readFileSync(path.join(__dirname, '../hub_catalogue.json'), 'utf8')), c = cat.rim_constants;
for (const id of ['h6', 'h7']) {
  const h = cat.hubs.find(x => x.name.startsWith(id + ' '));
  const go = e => e.calc(605, h, 2, 2, 120, c.EIL, c.EIR, c.GJ, c.EA_rim, 32, c.modes);
  const a = go(e3), b = go(e2);
  console.log(h.name, '| K_lat 3x', a.K_lat.toFixed(1), '2x', b.K_lat.toFixed(1), '(' + (100 * (b.K_lat / a.K_lat - 1)).toFixed(1) + '%)',
    '| F_lat 3x', a.F_lat.toFixed(2), '2x', b.F_lat.toFixed(2), '(' + (100 * (b.F_lat / a.F_lat - 1)).toFixed(1) + '%)',
    '| ratio 3x', a.ratio.toFixed(2), '2x', b.ratio.toFixed(2));
}
