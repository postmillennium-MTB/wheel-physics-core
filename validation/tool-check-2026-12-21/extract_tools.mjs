// usage: node extract_tools.mjs <MTB-wheel-lab checkout> <wheel-comparison-widget2 index.html> <core hub_catalogue.json> <outdir>
// Pulls out of each tool what it actually feeds the engine: hub list, rim
// constants, ERD by wheel size; saves the widget's pasted engine block as
// CommonJS. Fails if the two tools' hub lists or rims differ from each other
// or from the core catalogue. (Ford's method; this only reads the tools.)
import fs from 'fs'; import vm from 'vm'; import path from 'path';
const [labDir, widgetHtml, coreCat, out] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const labSrc = fs.readFileSync(path.join(labDir, 'src/data.js'), 'utf8');
const lab = vm.runInNewContext('(()=>{' + labSrc.replace(/export const /g, 'var ').replace(/^export .*$/gm, '') +
  ';return {HUBS_148,HUBS_157,PHYS_CONSTANTS,RIM_ERD_BY_SIZE};})()');
const html = fs.readFileSync(widgetHtml, 'utf8');
const grab = n => { const i = html.indexOf('const ' + n + ' = '); const j = html.indexOf(';', html.indexOf(n.startsWith('HUBS') ? '];' : '}', i));
  return vm.runInNewContext('(' + html.slice(i + ('const ' + n + ' = ').length, j) + ')'); };
const W = { HUBS_148: grab('HUBS_148'), HUBS_157: grab('HUBS_157'), WHEEL_ERDS: grab('WHEEL_ERDS'), RIM_DEFAULTS: grab('RIM_DEFAULTS') };
fs.writeFileSync(path.join(out, 'widget_engine.cjs'), html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]);
const norm = (a, b) => [...a.map(h => ({ ...h, std: 148 })), ...b.map(h => ({ ...h, std: 157 }))]
  .map(h => ({ name: h.id + ' ' + h.name, std: h.std, ds: h.ds, nds: h.nds, pds: h.pds, pnds: h.pnds }));
const labHubs = norm(lab.HUBS_148, lab.HUBS_157), widgetHubs = norm(W.HUBS_148, W.HUBS_157);
const core = JSON.parse(fs.readFileSync(coreCat));
const geom = hs => JSON.stringify(hs.map(h => [h.name, h.std, h.ds, h.nds, h.pds, h.pnds]).sort());
const rimLab = lab.PHYS_CONSTANTS, rimW = W.RIM_DEFAULTS;
const report = {
  hubs: { lab: labHubs.length, widget: widgetHubs.length, core: core.hubs.length,
    lab_eq_widget: geom(labHubs) === geom(widgetHubs), lab_eq_core: geom(labHubs) === geom(core.hubs) },
  rim: { lab: rimLab, widget: rimW, core: core.rim_constants,
    same: rimLab.EIL === rimW.eil && rimLab.EIR === rimW.eir && rimLab.GJ === rimW.gj && rimLab.EA_rim === rimW.ea * 1e6 &&
          rimLab.EIL === core.rim_constants.EIL && rimLab.EIR === core.rim_constants.EIR && rimLab.GJ === core.rim_constants.GJ && rimLab.EA_rim === core.rim_constants.EA_rim },
  erd: { lab: lab.RIM_ERD_BY_SIZE, widget: W.WHEEL_ERDS, same: JSON.stringify(Object.entries(lab.RIM_ERD_BY_SIZE).map(([k, v]) => [String(k), v]).sort()) === JSON.stringify(Object.entries(W.WHEEL_ERDS).sort()) },
};
fs.writeFileSync(path.join(out, 'hub_catalogue.json'), JSON.stringify({ rim_constants: rimLab, hubs: labHubs }, null, 1));
fs.writeFileSync(path.join(out, 'inputs_report.json'), JSON.stringify(report, null, 1));
console.log(JSON.stringify(report, null, 1));
if (!report.hubs.lab_eq_widget || !report.hubs.lab_eq_core || !report.rim.same || !report.erd.same) process.exit(1);
