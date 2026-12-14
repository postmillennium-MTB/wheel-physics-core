# Tool accuracy check, 2026-12-14

A check of the two live wheel tools against Matthew Ford's own Python
(`third-party/dashdotrobot/bike-wheel-calc`, MIT), the reference
implementation of his Mode Matrix method (Ford, M.T. (2018), *Reinventing
the Wheel: Stress Analysis, Stability, and Optimization of the Bicycle
Wheel*, PhD thesis, Northwestern University). All of the physics being
checked is Ford's; this folder only records whether the tools reproduce it.
It repeats the two 2026-10-24 tool checks on the measured rim and the
corrected rim radius (R = ERD/2 + 3.5 mm, core 4aff90a, 2026-12-11).

## In plain words

**What was checked.** The Wheel Strength Lab and the 148 vs 157 comparison
widget both work out wheel stiffness and strength with Matthew Ford's
method, rewritten in JavaScript so it runs in a web page. This check asks
one question: does that rewrite give the same answers as Ford's own
program?

**How.** 1,280 different wheels (all 30 hubs, four wheel sizes, 28 to 36
spokes, a range of spoke tensions and spoke gauges) were run through both
tools and through Ford's program. For each wheel the answers were
compared: stiffness, strength (the sideways or downward load at which the
first spoke goes slack), the tension at which the wheel would buckle, how
evenly the two sides share tension, and the spoke bracing angles.

**Result.** Every one of the 1,280 wheels came out the same in both tools
as in Ford's program. The largest difference anywhere was about one
billionth of a percent, which is computer rounding and far too small to
show on a page that prints one decimal place. The two tools agree with
each other exactly, and the numbers on their pages are the ones the math
produces. A second run, after the widget's 32″ default tension changed
from 100 to 120 kgf, gave identical results.

**What this does not cover.** It checks the math, not the inputs: whether
the hub measurements and rim data are right is covered in
`../input-check-2026-11-10/`. It also does not test how closely Ford's
model matches real wheels on the trail.

**Reading the tables below.** Differences are written like `9.6e-10`,
which means 9.6 × 10⁻¹⁰ percent, or 0.00000000096%.

## At a glance

| | |
|---|---|
| Question | Do the Wheel Strength Lab and the 148 vs 157 widget, as they are live today, reproduce Ford's code on 1,280 builds, and do their pages and READMEs show the engine's numbers? |
| Type | Tool accuracy (formulas, same inputs on both sides) |
| Rim used | Measured DT Swiss TK540: EI lateral 260, EI radial 211, GJ 75 N·m², EA 7.2 MN, 24 modes; R = ERD/2 + 3.5 mm |
| Engine commit | `js/engine.js` at 4aff90a, as imported by the Lab and as pasted into the widget |
| Ford's code commit | bike-wheel-calc 6fc380c |
| Verdict | Pass: 1,280/1,280 builds in both tools, worst difference from Ford 9.6e-10% (discrete T_c), every other output below 4e-13%. The two tools agree with each other exactly. Both default pages show Ford's numbers. Some README figures are out of date (listed under Results: READMEs); they are text, not what the tools compute. |
| Re-run | Re-run the same day after the widget's 32″ default moved from 100 to 120 kgf: identical results (see "Re-run after the 32″ default change"). To repeat it, see "Method". |

## Versions tested

| Tool | Commit | Engine |
| --- | --- | --- |
| Wheel Strength Lab | MTB-wheel-lab `main` 7f7f5e2. `npm ci && npm run test:all`: 42 tests and the smoke test pass, and the rebuilt `index.html` is identical to the committed one. The live copy (pmr-website `wheel-lab/index.html`, 27ce8b0) is byte-identical to the Lab's `index.html` passed through `wheel-lab/sync-from-lab.mjs`. | imports this repo at 4aff90a (= `main`) |
| 148 vs 157 widget | wheel-comparison-widget2 `main` f2158c6; the PMR site page embeds the widget's GitHub Pages build of `main`. | pasted copy of `js/engine.js`; `tools/check-core-sync.mjs` passes (780 builds, 0 differences; build link, share text and "my wheel" identical) |

The core checks were re-run at 4aff90a the same day: `reference.py` +
`run.mjs` 120 rows, worst 1.7e-10% (discrete T_c), identical to
`validation_baseline_2026-12-11.csv`; `spokes/` identical to its
2026-12-11 baseline; `insights/` 1,740 comparisons, worst 1.7e-13%;
`npm test` 27 pass.

## Method

1. `extract_tools.mjs` reads each tool's own inputs: the Lab's
   `src/data.js` (`HUBS_148`, `HUBS_157`, `PHYS_CONSTANTS`,
   `RIM_ERD_BY_SIZE`) and the widget's `index.html` (`HUBS_148`,
   `HUBS_157`, `WHEEL_ERDS`, `RIM_DEFAULTS`, and its `<script id="engine">`
   block, saved as `widget_engine.cjs`). It writes `hub_catalogue.json` and
   `inputs_report.json`, and fails if the two tools' hubs, rim or ERDs differ
   from each other or from this repo's catalogue. Result: 30 hubs, rim and
   ERDs (538 / 567 / 605 / 649 mm) identical in all three.
2. `make_cases.mjs` builds 1,280 wheels (`cases.json`, kept here), 2.0 mm spokes
   unless stated:
   - 180 grid builds: all 30 hubs x 6 setups (ERD / spokes / DS tension):
     605/32/100, 605/28/120, 538/32/120, 649/32/100, 605/32/120,
     567/28/110.
   - 200 random builds (seed 20261214): ERD 538/567/605/649, 28/32/36
     spokes, 80-125 kgf, DS 1.8/2.0 mm, NDS 1.5/1.6/1.8/2.0 mm, rim
     stiffness scaled 0.6-1.6x.
   - 900 29" builds: all 30 hubs x 28/32/36 spokes x 80-125 kgf in 5 kgf
     steps, as in `../29in-hub-check-2026-10-24/`.
3. `ford_cases.py` computes each build with bike-wheel-calc, with the rim
   at R = ERD/2 + 3.5 mm. Outputs as in `../tool-check-2026-10-24/`
   (tension ratio, smeared `K_lat` / `K_rad` with no coupling, discrete and
   smeared buckling tension, first-spoke-slack `F_lat` / `F_rad` from the
   discrete `ModeMatrix`), plus each side's bracing angle, taken from the
   direction of the first spoke on that side in Ford's own wheel geometry.
4. `compare.mjs` runs the Lab's `computeWheelStrength` and
   `bracingAngleDeg`, and the widget's `calc` and `bracingAngle`, on every
   build. It writes `accuracy_1280_builds.csv` (one row per build;
   `*_diff_pct` columns are |tool / Ford - 1| x 100),
   `accuracy_29in_by_hub.csv` and `summary.json`.
5. `page_text.mjs` mounts each tool's built page in jsdom with its default
   build and prints the text around the headline numbers. jsdom is not a
   real browser: it shows the numbers the page computes and writes, not the
   layout, and the widget's canvas charts do not draw in it.
6. `readme_figures.mjs` recomputes, with the engine, the figures each
   README quotes as engine output (`readme_figures.json`). The Lab
   README's figures were recomputed with the Lab's own `physics.js`
   functions (`peakLateralTension`, `symmetryBuild`).

Pass rule, as in `../run.mjs`: every output within 1e-9% of Ford, 1e-7%
for discrete T_c (Ford's function uses scipy `eig()` where the engine
uses a symmetric solver). Bracing angles: 1e-9%.

To re-run (from this folder; `numpy` and `scipy` for Python):

```
node extract_tools.mjs <MTB-wheel-lab checkout> <wheel-comparison-widget2>/index.html ../hub_catalogue.json <work>/tools
node make_cases.mjs <work>/tools/hub_catalogue.json <work>/cases.json
for k in 0 1 2 3 4 5 6 7; do OMP_NUM_THREADS=1 python3 -I ford_cases.py ../../third-party/dashdotrobot/bike-wheel-calc <work>/cases.json <work>/ford_$k.json $k 8 & done; wait
LAB_PHYSICS=<MTB-wheel-lab>/src/physics.js WIDGET_ENGINE=<work>/tools/widget_engine.cjs WIDGET_HTML=<wheel-comparison-widget2>/index.html node compare.mjs <work>
node readme_figures.mjs ../../js/engine.js hub_catalogue.json
JSDOM=<MTB-wheel-lab>/node_modules/jsdom/lib/api.js node page_text.mjs <page>.html "<keyword>|<keyword>"
```

## Results: engine

All 1,280 builds pass in both tools. The Lab and the widget gave identical
results to each other on every output of every build (difference 0). No
build is past buckling. Worst difference from Ford, percent:

| Output | Grid (180) | Random (200) | 29" (900) | All, Lab | All, widget |
| --- | --- | --- | --- | --- | --- |
| Tension ratio | 4.4e-14 | 4.4e-14 | 8.9e-14 | 8.9e-14 | 8.9e-14 |
| K_lat | 1.6e-13 | 1.4e-13 | 1.6e-13 | 1.6e-13 | 1.6e-13 |
| K_rad | 7.8e-14 | 1.1e-13 | 8.9e-14 | 1.1e-13 | 1.1e-13 |
| T_c (discrete) | 4.1e-10 | 9.6e-10 | 1.6e-10 | 9.6e-10 | 9.6e-10 |
| T_c (smeared) | 1.3e-13 | 1.1e-13 | 1.1e-13 | 1.3e-13 | 1.3e-13 |
| F_lat | 1.6e-13 | 2.0e-13 | 2.2e-13 | 2.2e-13 | 2.2e-13 |
| F_rad | 3.8e-13 | 3.6e-13 | 3.8e-13 | 3.8e-13 | 3.8e-13 |
| Bracing angle, DS | 5.6e-14 | 5.6e-14 | 5.6e-14 | 4.4e-14 | 5.6e-14 |
| Bracing angle, NDS | 6.7e-14 | 6.7e-14 | 5.6e-14 | 6.7e-14 | 6.7e-14 |

The closest build to buckling is at 51% of its buckling tension (a random
build with a softened rim). The bracing-angle label the 2026-10-24 check
found 9-14% high in the widget now uses the same formula as the Lab and
matches Ford's geometry.

### 29" builds, by hub

900 builds (28/32/36 spokes x 80-125 kgf). Ford's values are for 32
spokes at 120 kgf DS; T_c is the average tension at buckling.

| Hub | Builds passed | Ford F_lat at 32H, 120 kgf | Ford K_lat | Ford T_c (average) | Worst diff F_lat / F_rad / T_c (%) |
|---|---|---|---|---|---|
| Onyx MFU 148x12 | 30/30 | 41.0 kgf | 128.9 N/mm | 310 kgf | 2.2e-13 / 2.2e-13 / 5.2e-11 |
| Spank Hex J-Type 148x12 | 30/30 | 46.0 kgf | 136.4 N/mm | 330 kgf | 1.1e-13 / 2.9e-13 / 2.1e-11 |
| CK Centerlock 148x12 | 30/30 | 43.9 kgf | 130.2 N/mm | 316 kgf | 1.0e-13 / 1.6e-13 / 8.4e-11 |
| Project 321 G3 148x12 | 30/30 | 42.0 kgf | 106.4 N/mm | 272 kgf | 1.8e-13 / 2.9e-13 / 1.2e-10 |
| I9 Hydra Mountain 6-Bolt 148x12 | 30/30 | 45.3 kgf | 140.7 N/mm | 337 kgf | 1.8e-13 / 3.8e-13 / 8.2e-11 |
| I9 Hydra Centerlock 148x12 | 30/30 | 42.5 kgf | 141.5 N/mm | 335 kgf | 1.6e-13 / 3.3e-13 / 1.4e-10 |
| I9 1/1 Mountain 6-Bolt 148x12 | 30/30 | 41.3 kgf | 131.1 N/mm | 315 kgf | 1.1e-13 / 2.7e-13 / 5.8e-11 |
| Hope Pro5 6-Bolt 148x12 | 30/30 | 41.5 kgf | 121.0 N/mm | 297 kgf | 1.6e-13 / 2.9e-13 / 8.4e-11 |
| Erase MTB IS V2 148x12 | 30/30 | 45.3 kgf | 139.4 N/mm | 334 kgf | 1.3e-13 / 2.0e-13 / 4.8e-11 |
| Hadley 148x12 | 30/30 | 41.1 kgf | 130.4 N/mm | 313 kgf | 1.3e-13 / 3.1e-13 / 3.6e-11 |
| OneUp 148x12 | 30/30 | 40.5 kgf | 134.2 N/mm | 318 kgf | 1.3e-13 / 2.0e-13 / 2.4e-11 |
| KOM Xeno 148x12 | 30/30 | 46.4 kgf | 102.1 N/mm | 268 kgf | 1.4e-13 / 1.8e-13 / 5.0e-11 |
| DMR Zone Centerlock 148x12 | 30/30 | 36.3 kgf | 130.6 N/mm | 306 kgf | 1.1e-13 / 2.0e-13 / 7.1e-11 |
| DT Swiss 350 6-Bolt 148x12 | 30/30 | 42.0 kgf | 129.6 N/mm | 313 kgf | 1.6e-13 / 2.6e-13 / 7.9e-11 |
| e*thirteen Sidekick 148x12 | 30/30 | 36.4 kgf | 131.3 N/mm | 308 kgf | 1.3e-13 / 2.3e-13 / 1.6e-10 |
| Onyx 157x12 | 30/30 | 48.5 kgf | 161.4 N/mm | 379 kgf | 1.6e-13 / 2.9e-13 / 5.9e-11 |
| Onyx Vesper 157x12 | 30/30 | 47.6 kgf | 158.8 N/mm | 373 kgf | 1.3e-13 / 3.1e-13 / 1.1e-11 |
| Spank Hex J-Type 157x12 | 30/30 | 55.0 kgf | 160.7 N/mm | 386 kgf | 1.3e-13 / 2.1e-13 / 1.1e-11 |
| CK Centerlock 157x12 | 30/30 | 52.5 kgf | 161.8 N/mm | 385 kgf | 1.3e-13 / 2.2e-13 / 9.1e-11 |
| Project 321 G3 157x12 | 30/30 | 53.4 kgf | 118.1 N/mm | 303 kgf | 1.6e-13 / 2.7e-13 / 2.4e-11 |
| I9 Hydra 6-Bolt 157x12 | 30/30 | 52.6 kgf | 166.0 N/mm | 394 kgf | 1.6e-13 / 2.1e-13 / 2.8e-11 |
| I9 Hydra Centerlock 157x12 | 30/30 | 49.1 kgf | 171.2 N/mm | 399 kgf | 2.0e-13 / 2.0e-13 / 2.7e-11 |
| Hope Pro5 6-Bolt 157x12 | 30/30 | 48.9 kgf | 153.4 N/mm | 365 kgf | 1.3e-13 / 3.3e-13 / 1.3e-11 |
| Erase MTB IS V2 157x12 | 30/30 | 52.7 kgf | 173.1 N/mm | 407 kgf | 1.6e-13 / 2.4e-13 / 6.4e-12 |
| Hadley 157x12 | 30/30 | 48.7 kgf | 164.1 N/mm | 385 kgf | 1.6e-13 / 2.2e-13 / 7.5e-11 |
| OneUp 157x12 | 30/30 | 49.3 kgf | 128.5 N/mm | 319 kgf | 1.6e-13 / 2.4e-13 / 1.3e-10 |
| KOM Xeno 157x12 | 30/30 | 54.4 kgf | 133.1 N/mm | 332 kgf | 1.6e-13 / 1.6e-13 / 5.6e-11 |
| DMR Zone Centerlock 157x12 | 30/30 | 43.4 kgf | 154.3 N/mm | 359 kgf | 1.3e-13 / 2.9e-13 / 2.5e-11 |
| DT Swiss 350 6-Bolt 157x12 | 30/30 | 49.6 kgf | 162.9 N/mm | 384 kgf | 1.6e-13 / 2.7e-13 / 7.6e-11 |
| e*thirteen Sidekick Pro 157x12 | 30/30 | 43.8 kgf | 163.7 N/mm | 377 kgf | 2.0e-13 / 2.7e-13 / 2.1e-11 |

## Results: what the pages show

Default build on both pages: CK Centerlock 148x12 vs 157x12, 29", 32
spokes, 2.0 mm, 120 kgf DS.

| Page | Shown | Ford / engine |
| --- | --- | --- |
| Lab, bottom line | +20% stronger, 52.5 vs 43.9 kgf; 8% more symmetrical, 72 vs 66 | F_lat 52.52 / 43.92 kgf; ratio 71.78 / 66.39 |
| Lab, bracing diagram | 4.6° / 7.0° (148 DS / NDS) | 4.632° / 6.987° |
| Widget, cards | F_lat 43.9 / 52.5 kgf; K_lat 130.2 / 161.8 N/mm, 24.3% stiffer; NDS tension 79.7 kgf | 43.92 / 52.52; 130.18 / 161.80; 24.28% |
| Widget, "Where the gap comes from" | +5.0 kgf flange spread, +3.6 offset split, of an 8.6 kgf gap | 4.95 + 3.64 = 8.59 |
| Widget, tension sweep | lead +19% at 90 kgf to +20% at 140 | 18.9% to 20.2% |
| Widget, "Copy result" example in its README | 20% stronger, 52.5 vs 43.9 kgf; 24% stiffer, 162 vs 130 N/mm | as above |

## Results: READMEs

The figures each README quotes as engine output were recomputed
(`readme_figures.json`). These match today's engine:

- Widget: the 30-row catalogue table (ratio, K_lat, K_rad, T_c), the
  K_lat ranges (148: 105.9-144.8, 157: 122.1-176.7 N/mm), the
  ratio-by-wheel-size table, the thinner-NDS figures (37.6 / 40.5 / 43.3
  kgf; 133.6 / 97.9 / 80.5 N/mm), the 4.63° / 5.55° DS angles, and the
  Copy-result example.
- Lab: the default build (F_lat 43.9 / 52.5 kgf, K_lat 130.2 / 161.8 N/mm,
  F_rad 214 / 228 kgf) and the ratio-by-wheel-size table.

These were out of date when this check first ran; all but the `physics.js` comment were fixed the same day (widget PR #30 and #31, Lab PR #50). Most date from before the 2026-11-10 rim change or
the 2026-12-11 rim-radius correction; the tools themselves compute the
current values.

| README | Says | Engine today |
| --- | --- | --- |
| Widget, "Where the gap comes from" | flange spread about 4.0 kgf, offset split about 1.6, of a 5.6 kgf gap | 5.0 and 3.6 of 8.6 kgf (what the page shows) |
| Widget, "Tension sweep" | lead runs from about +23% at 90 kgf to +34% at 140; the 148 peaks near 130 kgf | +19% to +20%; F_lat rises the whole way (34.3 to 49.7 kgf for the 148), no peak |
| Widget, "Past buckling" (and the matching comment in `index.html`) | a 32" KOM Xeno 148 goes past buckling above about 121 kgf DS | its buckling tension is now about 263 kgf DS at 32H; with the stock rim no catalogue build reaches buckling at any tension the menus or the sweep offer (closest: KOM Xeno 148, 32", 36H, 140 kgf, at 53%) |
| Widget, DH-hub table | K_lat 144.4 / 136.4 / 105.7 | 156.5 / 148.0 / 114.9 (ratios 97.2 / 100.2 / 100.2 still match) |
| Widget, per-side tension | 120 kgf at 32" pushes most of the catalogue close to buckling, hence the 100 kgf default | at 32", 32H, 120 kgf the closest hub is at 46%. This is a design reason, not a figure; it is for the author to decide whether the 100 kgf default still stands. |
| Lab, "Ford's model" | closest build, 32" 36H at 125 kgf, at 50% of buckling | 48% (KOM Xeno 148x12) |
| Lab, "The tension slider's ticks" | peaks at 246 kgf (148) and 283 kgf (157) | 247 and 286 kgf, the values the page's caption shows |
| Lab, "The SYMMETRY tab's tension" | a centred wheel at the slider value would sit at 40% of buckling | 38% at the default 120 kgf |
| Lab, `src/physics.js` comment on `peakLateralTension` | peak at about 0.7 T_c | 0.64 for the default pair; the README's "nearer 0.65" is right |

## Re-run after the 32″ default change

Re-run on 2026-12-14, after widget PR #31 changed the widget's default
DS tension at 32″ from 100 to 120 kgf (`defaultTensionFor` now returns
120 at every size), and after the README fixes in widget PR #30 and Lab
PR #50.

| | |
| --- | --- |
| Lab | MTB-wheel-lab `main` 67dbd43. Only `README.md` changed since 7f7f5e2. `npm ci && npm run test:all`: 42 tests and the smoke test pass; the rebuilt `index.html` is identical to the committed one. |
| Widget | wheel-comparison-widget2 `main` 3fa25f3. `index.html` changed only in `defaultTensionFor` and its comment; `tools/check-core-sync.mjs` passes (780 builds, 0 differences). |
| Engine | 4aff90a, unchanged. This repo at 6aa7a77. |
| Ford's code | bike-wheel-calc 6fc380c, unchanged. |

Results:

- Inputs: `extract_tools.mjs` found the same 30 hubs, rim and ERDs in both
  tools; `hub_catalogue.json` and `cases.json` came out byte-identical.
- Engine: all 1,280 builds pass in both tools. `accuracy_1280_builds.csv`,
  `accuracy_29in_by_hub.csv` and `summary.json` came out byte-identical
  to the first run, so every figure in "Results: engine" stands. The two
  tools still agree with each other exactly.
- README figures: `readme_figures.json` came out byte-identical.
- Core checks: `run.mjs` 120 rows, worst 1.7e-10%, identical to
  `validation_baseline_2026-12-11.csv`; `spokes/` identical to its
  2026-12-11 baseline; `insights/` 1,740 comparisons, worst 1.7e-13%;
  `npm test` 27 pass.
- Pages (jsdom): the default 29″ builds show the same numbers as in
  "Results: what the pages show". With both widget wheels set to 32″,
  both DS tension menus move to 120 kgf and the cards show F_lat 39.8
  kgf (CK Centerlock 148x12) and 47.9 kgf (CK Centerlock 157x12), 20.2%
  apart, at 32″, 32H, 120 kgf. No script errors other than jsdom's
  missing canvas.

One thing on the page was out of date: the note under both widget DS
tension menus still read "Defaults to 100 at 32″ (lower buckling margin
at that size), 120 otherwise". Widget PR #32 changes it to say 120 kgf at
every size. It is text only; the menus already default to 120.

## Not covered

- The inputs themselves: hub geometry, ERDs and the rim. A formulas
  check says nothing about whether they are right; see
  `../input-check-2026-11-10/`.
- Real browsers and phones. The pages were read in jsdom, which runs the
  page's code but does no layout and draws no canvas charts.
- Rim settings other than 24 modes, spoke gauges above 2.0 mm, 24-spoke
  wheels, and the widget's typed-in rim values beyond the 0.6-1.6x scale
  of the random builds.
- The average-tension output `T_avg`, checked only through the core's
  `F_taco` comparison.
- The Lab's SIMULATION tab ride loads and fatigue figures, which are
  illustrative and not Ford's model.
- The Lab's `analysis/wheel-strength-regression/` study, which still pins
  this repo at 33ed149 (before the measured rim). It is a separate study,
  not the live tool.
