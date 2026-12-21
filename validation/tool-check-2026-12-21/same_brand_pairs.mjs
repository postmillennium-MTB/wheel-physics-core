// usage (from this folder): node same_brand_pairs.mjs same_brand_157_vs_148_29in_2026-12-21.csv
// Re-runs the 2026-11-21 same-brand 157 vs 148 table (project files,
// same-brand-157-vs-148-2026-11-21/pairs.mjs) on the current engine. Ford's physics.
import { readFileSync } from "node:fs";
import { calc } from "../../js/engine.js";
const cat = JSON.parse(readFileSync("../hub_catalogue.json","utf8"));
const R = cat.rim_constants; const H = n => cat.hubs.find(h=>h.name.startsWith(n+" "));
const pairs = [["Onyx","h1","h2","MFU 148 vs Onyx 157 (same 50 mm flanges)"],["Onyx (Vesper)","h1","h3","MFU 148 vs Vesper 157"],
["Spank","h5","h4",""],["Chris King","h6","h7",""],["Project 321","h8","h9",""],["Industry Nine Hydra 6-Bolt","h10","h11",""],
["Industry Nine Hydra Centerlock","h12","h13",""],["Industry Nine 1/1 vs Hydra 6-Bolt","h14","h11","no 1/1 157 in catalogue"],
["Hope","h15","h16",""],["Erase","h17","h18",""],["Hadley","h20","h19",""],["OneUp","h21","h22",""],["KOM","h23","h24",""],
["DMR","h27","h26",""],["DT Swiss","h28","h29",""],["e*thirteen","h30","h31","Sidekick 148 vs Sidekick Pro 157"]];
const builds=[[32,120],[28,120],[32,100],[28,100]];
const out=["brand,hub_148,hub_157,spokes,tension_kgf,F_lat_148_kgf,F_lat_157_kgf,strength_gain_pct,K_lat_148_Nmm,K_lat_157_Nmm,stiffness_gain_pct,F_rad_148_kgf,F_rad_157_kgf,F_rad_gain_pct,note"];
for (const [ns,t] of builds) { console.log(`\n== ${ns}H ${t} kgf ==`);
 for (const [b,a,c,note] of pairs){ const ha=H(a),hc=H(c);
  const r=h=>calc(605,{ds:h.ds,nds:h.nds,pds:h.pds,pnds:h.pnds},2.0,2.0,t,R.EIL,R.EIR,R.GJ,R.EA_rim,ns,24);
  const x=r(ha),y=r(hc); const g=(p,q)=>(q/p-1)*100;
  const row=[b,ha.name.replace(/^h\d+ /,''),hc.name.replace(/^h\d+ /,''),ns,t,x.F_lat.toFixed(1),y.F_lat.toFixed(1),g(x.F_lat,y.F_lat).toFixed(1),x.K_lat.toFixed(1),y.K_lat.toFixed(1),g(x.K_lat,y.K_lat).toFixed(1),x.F_rad.toFixed(1),y.F_rad.toFixed(1),g(x.F_rad,y.F_rad).toFixed(1),note];
  out.push(row.map(s=>String(s).includes(",")?`"${s}"`:s).join(",")); console.log(row.slice(0,1).concat(row.slice(5,11)).join(" | "));
 }}
import { writeFileSync } from "node:fs"; writeFileSync(process.argv[2], out.join("\n")+"\n");
