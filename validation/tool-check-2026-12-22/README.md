# Tool accuracy check, 2026-12-22

A check of the two live wheel tools against Matthew Ford's own Python
(`third-party/dashdotrobot/bike-wheel-calc`, MIT), the reference
implementation of his Mode Matrix method (Ford, M.T. (2018), *Reinventing
the Wheel: Stress Analysis, Stability, and Optimization of the Bicycle
Wheel*, PhD thesis, Northwestern University). All of the physics being
checked is Ford's; this folder only records whether the tools reproduce it.
It repeats `../tool-check-2026-12-21/` with the same scripts and the same
1,280 builds, and adds three things that check could not do: open the live
addresses in a real browser, read every hub's printed numbers off the pages,
and run the default wheels on Ford's own online simulator. Two companion
checks ran the same day: `../independent-check-2026-12-22/` (is the maths
right, not just the same as Ford's?) and `../input-check-2026-12-22/` (are
the numbers fed in right?).

## In plain words

**What was checked.** Whether the Wheel Strength Lab and the 148 vs 157
comparison tool, as they are live on postmillenniumrenaissance.com today,
work out wheel **strength** (the load at which the first spoke goes slack)
and wheel **stiffness** (how hard you must push to move the rim) the way
Matthew Ford's program does.

**Result.** They do, for both. All 1,280 test wheels match Ford's program in
both tools; the largest difference anywhere is about one billionth of a
percent. The files the two live addresses serve are identical to the files
tested. The headline strength, stiffness, tension-balance and spoke-angle
figures the pages print, read for all 30 hubs at six wheel setups (2,160
numbers), are Ford's numbers, correctly rounded. Ford's own online simulator gives the same
lateral stiffness for the default pair: 130.2 and 172.2 N/mm.

**What changed since 2026-12-21.** One hub: the CK Centerlock 157x12 now uses
Chris King's published dimensions, so the default comparison reads 43.9 vs
50.5 kgf in lateral strength (157 is 15.0% stronger) and 130.2 vs 172.2 N/mm
in lateral stiffness (157 is 32.3% stiffer). It was 43.9 vs 52.5 (19.6%) and
130.2 vs 161.8 (24.3%). The other 29 hubs are unchanged to the last digit.

**Reading the tables.** Differences are written like `9.6e-10`, which
means 9.6 × 10⁻¹⁰ percent, or 0.00000000096%.

## At a glance

| | |
|---|---|
| Question | Do the Wheel Strength Lab and the 148 vs 157 widget, as served live today, reproduce Ford's code on 1,280 builds, and do their pages print Ford's numbers for every hub? |
| Type | Tool accuracy (formulas, same inputs on both sides) |
| Rim used | Measured DT Swiss TK540: EI lateral 260, EI radial 211, GJ 75 N·m², EA 7.2 MN, 24 modes; R = ERD/2 + 3.5 mm |
| Engine commit | `js/engine.js` at 0a635b0 (this repo at e25e6da), as imported by the Lab and as pasted into the widget. The code is unchanged since 4aff90a, the version checked on 2026-12-21; only Ford's licence notice was added at the top. |
| Ford's code commit | bike-wheel-calc 6fc380c |
| Verdict | Pass. Builds: 1,280/1,280 in both tools, worst difference from Ford 9.6e-10% (discrete T_c), every other output below 4e-13%; the two tools agree with each other exactly. Printed numbers: 1,170/1,170 (Lab) and 990/990 (widget). Lab peak-tension line: 30/30 hubs. Ford's live simulator: 24/24 like-for-like values within 0.2%. |
| Re-run | See "Method". Steps 1-6 are the 2026-12-21 commands; 8-11 are new. |

## Versions tested

| Tool | Commit | Engine | Same as the live address? |
| --- | --- | --- | --- |
| Wheel Strength Lab | MTB-wheel-lab `main` c5ff47d. `npm ci && npm run test:all`: 47 tests and the smoke test pass; the built page is identical to the committed `index.html`. | imports this repo at 0a635b0 | n/a (the site serves the copy below) |
| Lab on the PMR site | pmr-website `main` ceea6cf. `wheel-lab/sync-from-lab.mjs` on the Lab's `index.html` gives a byte-identical file. | same as the Lab | Yes: postmillenniumrenaissance.com/wheel-lab/ served 805,263 bytes, sha256 8c99466b…, equal to the repo file |
| 148 vs 157 widget | wheel-comparison-widget2 `main` 8cb75d0 | pasted copy of `js/engine.js`; `tools/check-core-sync.mjs`: PASS, 780 builds (30 hubs x 26), 0 differences; build link, share text and "my wheel" identical. `tools/check-readme-numbers.mjs`: 161 README figures match. | Yes: the GitHub Pages address served 277,038 bytes, sha256 a2baa9bc…, equal to the repo file. The site page (`/wheel-compare/` since 2026-12-22; the old `/wheel-comparison-widget2/` address redirects to it) is an iframe of that address. |
| Regression page on the PMR site | pmr-website `main` ceea6cf | dataset built by the Lab from this repo at 0a635b0; the Lab's own tests check it against the engine | Yes: sha256 239e97bd…, equal to the repo file, which is the Lab's file plus one web-analytics line |

Core checks re-run at e25e6da the same day: `reference.py` + `run.mjs` 120
rows, worst 1.68e-10% (discrete T_c), byte-identical to
`validation_baseline_2026-12-21.csv`; `spokes/` byte-identical to its
2026-12-21 baseline; `insights/` 1,740 comparisons, worst 1.67e-13%;
`npm test` 28 pass. No new baseline files were written, since they would
duplicate the 2026-12-21 ones.

## Method

Steps 1-6 use unchanged copies of the 2026-12-21 scripts.

1. `extract_tools.mjs` reads each tool's own hub list, rim constants and
   ERDs and fails if they differ from each other or from this repo's
   catalogue. Result: 30 hubs, rim and ERDs (538 / 567 / 605 / 649 mm)
   identical in all three.
2. `make_cases.mjs` builds the same 1,280 wheels (same seed, 20261214): 180
   grid builds (30 hubs x 6 setups), 200 random builds (rim stiffness
   0.6-1.6x, mixed gauges), 900 29″ builds (30 hubs x 28/32/36 spokes x
   80-125 kgf). The only difference from the 2026-12-14 `cases.json` is the
   CK Centerlock 157x12's dimensions, in its 40 builds, so the file is not
   stored again here (sha256 1c62ed97…).
3. `ford_cases.py` computes each build with bike-wheel-calc.
4. `compare.mjs` runs the Lab's `computeWheelStrength` / `bracingAngleDeg`
   and the widget's `calc` / `bracingAngle` on every build. In
   `accuracy_1280_builds.csv` the same 40 rows changed and the other 1,240
   are identical to 2026-12-14, so this file replaces that one as the
   current record.
5. `readme_figures.mjs` recomputes the figures the widget's README quotes.
6. `same_brand_pairs.mjs` re-runs the same-brand 157 vs 148 table.
7. The 2026-12-21 step that read a few numbers in a simulated page
   (`page_text.mjs`) is replaced by step 8.
8. **New.** `page_numbers.mjs` opens both pages in Chromium at the 180 grid
   builds (15 hub pairs x 6 setups, so all 30 hubs at every setup) through
   the tools' own share links, reads the printed numbers and compares each
   with Ford's value rounded to the same number of decimals.
9. **New.** `ford_peaks.py` + `peaks.mjs` check the Lab's "lateral strength
   peaks at … kgf" line, which no earlier check covered: Ford's library is
   scanned every 1 kgf up to the rim's buckling tension for all 30 hubs.
10. **New.** The live addresses were opened in a real browser (Claude's
    built-in browser on Jon's computer), the served files hashed, and the
    default build plus one other (DMR Zone pair, 32″, 32 spokes, 100 kgf)
    read off the screen.
11. **New.** The default pair and the DMR Zone pair were run on Ford's live
    simulator, bicyclewheel.info/wheel-simulator (`simulator_runs.json`), and
    `simulator_compare.mjs` compares the results with the engine.

Pass rules. Steps 3-4, as in `../run.mjs`: every output within 1e-9% of Ford,
1e-7% for discrete T_c (Ford's function uses scipy `eig()` where the engine
uses a symmetric solver); bracing angles 1e-9%. Step 8: printed text equal
to Ford's rounded value. Step 9: tension within 2 kgf and strength within
0.01%. Step 11: 0.2% (the simulator uses 20 rim modes, the engine 24).

To re-run (from this folder; `numpy` and `scipy` for Python, Playwright's
Chromium for step 8):

```
node extract_tools.mjs <MTB-wheel-lab checkout> <wheel-comparison-widget2>/index.html ../hub_catalogue.json <work>/tools
node make_cases.mjs <work>/tools/hub_catalogue.json <work>/cases.json
for k in 0 1 2 3 4 5 6 7; do OMP_NUM_THREADS=1 python3 -I ford_cases.py ../../third-party/dashdotrobot/bike-wheel-calc <work>/cases.json <work>/ford_$k.json $k 8 & done; wait
LAB_PHYSICS=<MTB-wheel-lab>/src/physics.js WIDGET_ENGINE=<work>/tools/widget_engine.cjs WIDGET_HTML=<wheel-comparison-widget2>/index.html node compare.mjs <work>
node readme_figures.mjs ../../js/engine.js hub_catalogue.json
node same_brand_pairs.mjs same_brand_157_vs_148_29in_<date>.csv
NODE_PATH=$(npm root -g) node page_numbers.mjs <pmr-website>/wheel-lab/index.html <wheel-comparison-widget2>/index.html <work> page_numbers.csv
python3 -I ford_peaks.py ../../third-party/dashdotrobot/bike-wheel-calc hub_catalogue.json <work>/ford_peaks.json
LAB_PHYSICS=<MTB-wheel-lab>/src/physics.js node peaks.mjs hub_catalogue.json <work>/ford_peaks.json lab_peak_tension.csv
node simulator_compare.mjs hub_catalogue.json simulator_runs.json simulator_compare.csv
```

## Results: engine

All 1,280 builds pass in both tools; no build is past buckling. The Lab
and the widget gave identical results to each other on every output of
every build. Worst difference from Ford, percent (`summary.json` is
identical to 2026-12-21):

| Output | All builds, Lab | All builds, widget |
| --- | --- | --- |
| Tension ratio | 8.9e-14 | 8.9e-14 |
| K_lat (stiffness) | 1.6e-13 | 1.6e-13 |
| K_rad (stiffness) | 1.1e-13 | 1.1e-13 |
| T_c (discrete) | 9.6e-10 | 9.6e-10 |
| T_c (smeared) | 1.3e-13 | 1.3e-13 |
| F_lat (strength) | 2.2e-13 | 2.2e-13 |
| F_rad (strength) | 3.8e-13 | 3.8e-13 |
| Bracing angle, DS | 4.4e-14 | 5.6e-14 |
| Bracing angle, NDS | 6.7e-14 | 6.7e-14 |

`accuracy_29in_by_hub.csv` has Ford's strength, stiffness, T_c and tension
ratio for each hub at 29″, 32 spokes, 120 kgf.

## Results: what the pages print

`page_numbers.csv`, 90 builds (180 wheels) per tool:

| Number | Lab | Widget |
| --- | --- | --- |
| F_lat, lateral strength (kgf) | 180/180 | 180/180 |
| F_rad, radial strength (kgf) | 180/180 | 180/180 |
| K_lat, lateral stiffness (N/mm) | 180/180 | 180/180 |
| Tension balance | 180/180 | 180/180 |
| Bracing angles, DS and NDS | 360/360 | not printed |
| Strength lead, % | 90/90 | 180/180 (lateral, radial) |
| Stiffness lead, % | not printed | 90/90 |
| **Total** | **1,170/1,170** | **990/990** |

Read off the live addresses in a real browser:

| Build | Quantity | Lab, live | Widget, live | Ford |
| --- | --- | --- | --- | --- |
| Default: CK Centerlock 148 vs 157, 29″, 32H, 120 kgf | Lateral strength (kgf) | 43.9 / 50.5, +15% | 43.9 / 50.5, 15.0% | 43.92 / 50.50, 14.98% |
| | Radial strength (kgf) | 214 / 218 | 214 / 218 | 213.7 / 217.6 |
| | Lateral stiffness (N/mm) | 130 / 172 | 130.2 / 172.2, 32.3% | 130.18 / 172.18, 32.26% |
| | Tension balance | 66 / 68 | 66.4 / 67.5 | 66.39 / 67.51 |
| DMR Zone 148 vs 157, 32″, 32H, 100 kgf | Lateral strength (kgf) | 28.4 / 34.0, +20% | 28.4 / 34.0, 19.6% | 28.42 / 33.99, 19.6% |
| | Lateral stiffness (N/mm) | 106 / 126 | not read | 106.4 / 125.7 |

The Lab's "lateral strength peaks at" line (247 and 305 kgf for the default
pair) agrees with Ford's library on all 30 hubs: tension within 1 kgf,
strength at the peak within 0.01% (`lab_peak_tension.csv`).

## Results: Ford's live simulator

Same rim (his TK540 preset), 29″, 32 spokes, 120 kgf. `simulator_compare.csv`
has all four hubs; the default pair:

| Quantity | Simulator, 148 / 157 | Engine, 148 / 157 | Difference |
| --- | --- | --- | --- |
| Lateral stiffness (N/mm) | 130.19 / 172.20 | 130.18 / 172.18 | 0.01% |
| Wind-up stiffness (N·m per degree) | 1044.3 / 1039.8 | 1045.0 / 1040.3 | 0.06% |
| Maximum average tension, smeared (kgf) | 337.40 / 430.87 | 337.40 / 430.87 | 0.000% |
| Radial stiffness (N/mm) | 5204 / 5185 | 5257 / 5233 | 1.0%, a setting (below) |
| "Lateral force to buckle spokes" (kgf) | 46.8 / 53.9 | 43.9 / 50.5 (F_lat) | different calculation (below) |
| "Radial force to buckle spokes" (kgf) | 208 / 212 | 214 / 218 (F_rad) | different calculation (below) |

This also closes the open questions in `../simulator-check-2026-11-11/`:

- **The strength boxes.** The page's script (`js/wheel-app.js`,
  `calc_P_sb_lat` and `calc_P_sb_rad`) estimates them from one spoke:
  stiffness x spoke tension / (spoke stiffness x spoke direction). It is the
  same *definition* the tools use, the load at which a spoke loses its
  tension, worked out by a shortcut; the tools solve the whole wheel. The
  script also turns the hub hole by twice the angle his library uses for the
  same lacing (`4π/n x crosses` with `n` already the spokes per side; the
  library's `lace_cross` uses `2π/n`), which makes these two boxes about 21%
  (lateral) and 10% (radial) higher than his formula gives with the library's
  angle: 38.6 / 44.5 kgf lateral, equal to the engine's own smeared figure
  (38.6 / 44.4). Neither affects his stiffness or tension results, and the
  tools do not use this script. On either version the 157's lateral lead is
  15.1-15.2%, against 15.0% on the pages.
- **The 157 run.** The DMR Zone 157, not run in November, matches too
  (lateral stiffness 154.29 vs 154.28 N/mm).
- **Radial stiffness.** The gap is the library's `coupling` setting, which
  links up-down movement to *side-to-side* movement (the November README
  called it radial-tangential). The simulator has it on for radial and off
  for lateral, the library's defaults; the engine has it off for both.
  Radial stiffness is not printed on either page.

## Results: READMEs and the same-brand table

The widget README's 161 checked figures match the engine. In the same-brand
157 vs 148 table (`same_brand_157_vs_148_29in_2026-12-22.csv`; 29″, 32
spokes, 120 kgf) the 157 is still stronger in all 14 pairs; median +18.3%
(was +18.5%), range +15.0% to +27.2%. It is stiffer in 13 of 14 (the OneUp
157 is 4.3% less stiff while 21.8% stronger). Only the Chris King row changed.

One known item is still open from 2026-12-14: the comment on
`peakLateralTension` in the Lab's `src/physics.js` says the peak sits at
"about 0.7 T_c"; the engine and Ford's library give 0.64 for the default 148.
It is a code comment, not shown on the page (Lab PR #54 corrects it).

## Changes since earlier checks

| Since | Change | Effect on numbers |
|---|---|---|
| 2026-12-21 check | CK Centerlock 157x12 moved to Chris King's published flange offsets (28.8 / 40.3 → 28.6 / 42.6 mm; core #35, Lab #51, widget #33) | That hub only. Default pair: strength lead 19.6% → 15.0%, stiffness lead 24.3% → 32.3%. |
| 2026-12-21 check | Ford's MIT notice added to the engine; regression page rebuilt; new Ford credit text; comparison tool moved to `/wheel-compare/` (all 2026-12-22) | None in either tool. |

## Not covered

- Whether Ford's method is itself right: see
  `../independent-check-2026-12-22/`. Whether the inputs are right: see
  `../input-check-2026-12-22/`.
- Physical test wheels. No calculated number here was compared with a
  measured wheel.
- Phones. The pages were read at 1280 px; the numbers come from the same
  code at any width.
- Charts were not measured point by point. The spoke ring, load envelope,
  torsion and insight outputs behind them are covered by `../spokes/` and
  `../insights/`.
- Rim settings other than 24 modes, spoke gauges above 2.0 mm, 24-spoke
  wheels, and the widget's typed-in rim values beyond the 0.6-1.6x range.
- The Lab's rim-offset control, SIMULATION tab ride loads and fatigue
  figures. The last two are illustrative and not Ford's model.
