# Tool accuracy check, 2026-12-25

A check of the two live wheel tools against Matthew Ford's own Python
(`third-party/dashdotrobot/bike-wheel-calc`, MIT), the reference
implementation of his Mode Matrix method (Ford, M.T. (2018), *Reinventing
the Wheel: Stress Analysis, Stability, and Optimization of the Bicycle
Wheel*, PhD thesis, Northwestern University). All of the physics being
checked is Ford's; this folder only records whether the tools reproduce it.
It repeats `../tool-check-2026-12-22/` with the same scripts and the same
1,280 builds, re-runs the default pair on Ford's live simulator, and is the
first tool check to include the defaults review added to
`../README.md` on 2026-12-25 ("Format for a new check", item 5).

## In plain words

**What was checked.** Whether the Wheel Strength Lab and the 148 vs 157
comparison tool, as they are live on postmillenniumrenaissance.com today,
work out wheel **strength** (the load at which the first spoke goes slack)
and wheel **stiffness** (how hard you must push to move the rim) the way
Matthew Ford's program does, and whether a first-time visitor gets the same
starting wheel in both tools.

**Result.** Both pass. All 1,280 test wheels match Ford's program in both
tools; the largest difference anywhere is about four ten-billionths of a
percent. The files the two live addresses serve are byte-identical to the
files tested. All 2,160 strength, stiffness, tension-balance and spoke-angle
figures read off the two pages (30 hubs at six wheel setups) are Ford's
numbers, correctly rounded. Ford's own online simulator gives the same
lateral stiffness for the default pair (130.2 and 161.8 N/mm, within 0.01%).
Both tools now open every wheel size, 32″ included, at 120 kgf; the 32″
mismatch found earlier today is fixed on the live Lab.

**Default comparison on both pages:** CK Centerlock 148 vs 157, 29″, 32
spokes, 120 kgf. Lateral strength 43.9 vs 52.5 kgf (157 is 19.6% stronger).
Lateral stiffness 130.2 vs 161.8 N/mm (157 is 24.3% stiffer). Unchanged
since 2026-12-23.

**Reading the tables.** Differences are written like `4.1e-10`, which
means 4.1 × 10⁻¹⁰ percent, or 0.00000000041%.

## At a glance

| | |
|---|---|
| Question | Do the Wheel Strength Lab and the 148 vs 157 widget, as served live today, reproduce Ford's code on 1,280 builds, do their pages print Ford's numbers for every hub, and do the two tools open on the same wheel? |
| Type | Tool accuracy (formulas, same inputs on both sides), with defaults and site functions reviewed |
| Rim used | Measured DT Swiss TK540: EI lateral 260, EI radial 211, GJ 75 N·m², EA 7.2 MN, 24 modes; R = ERD/2 + 3.5 mm |
| Engine commit | `js/engine.js` at 0a635b0 as imported by the Lab and as pasted into the widget; identical to this repo's `main` at e83dc58 |
| Ford's code commit | bike-wheel-calc 6fc380c |
| Verdict | Pass. Builds: 1,280/1,280 in both tools, worst difference from Ford 4.1e-10% (discrete T_c), every other output below 4e-13%; the two tools agree with each other exactly. Printed numbers: 1,170/1,170 (Lab) and 990/990 (widget). Lab peak-tension line: 30/30 hubs. Ford's live simulator: 24/24 like-for-like values within 0.2%. Defaults: identical in both tools at every wheel size. One minor finding: the widget's "Copy result" link uses the old page address (it still opens the right build). |
| Re-run | See "Method". Steps 1-9 and 11 are the 2026-12-22 commands; 12-13 are new. |

## Versions tested

| Tool | Commit | Engine | Same as the live address? |
| --- | --- | --- | --- |
| Wheel Strength Lab | MTB-wheel-lab `main` 2e7e482. `npm ci && npm run test:all`: 47 tests and the smoke test pass; `npm run build` gives a page identical to the committed `index.html`. | imports this repo at 0a635b0 | n/a (the site serves the copy below) |
| Lab on the PMR site | pmr-website `main` e207545. `wheel-lab/sync-from-lab.mjs` on the Lab's `index.html` gives a byte-identical file. | same as the Lab | Yes: postmillenniumrenaissance.com/wheel-lab/ served 808,139 bytes, sha256 cf329ad0…, equal to the repo file |
| 148 vs 157 widget | wheel-comparison-widget2 `main` 268ea6f | pasted copy of `js/engine.js`; `tools/check-core-sync.mjs`: PASS (engine, build link, share text, "my wheel" and licence notice identical to core). `tools/check-readme-numbers.mjs`: 161 README figures match. | Yes: the GitHub Pages address served 277,280 bytes, sha256 0edc3e71…, equal to the repo file. The site page `/wheel-compare/` is an iframe of that address. |

Core checks re-run at e83dc58 the same day: `reference.py` + `run.mjs` 120
rows, worst 1.68e-10% (discrete T_c), byte-identical to
`validation_baseline_2026-12-23.csv`; `spokes/` byte-identical to its
2026-12-23 baseline; `insights/` 1,740 comparisons, worst 1.78e-13%;
`npm test` 28/28 pass. No new baseline files were written, since they would
duplicate the 2026-12-23 ones.

## Method

Steps 1-9 use unchanged copies of the 2026-12-22 scripts.

1. `extract_tools.mjs` reads each tool's own hub list, rim constants and
   ERDs and fails if they differ from each other or from this repo's
   catalogue. Result: 30 hubs, rim and ERDs (538 / 567 / 605 / 649 mm)
   identical in all three (`inputs_report.json`). `hub_catalogue.json` here
   is the extracted copy; it differs from the 2026-12-22 folder's copy in
   five hubs, all corrections made on 2026-12-22 and 2026-12-23 (see
   "Changes since earlier checks").
2. `make_cases.mjs` builds the same 1,280 wheels (same seed, 20261214): 180
   grid builds (30 hubs x 6 setups), 200 random builds (rim stiffness
   0.6-1.6x, mixed gauges), 900 29″ builds (30 hubs x 28/32/36 spokes x
   80-125 kgf). `cases.json` is not stored (sha256 29d182e9…).
3. `ford_cases.py` computes each build with bike-wheel-calc.
4. `compare.mjs` runs the Lab's `computeWheelStrength` / `bracingAngleDeg`
   and the widget's `calc` / `bracingAngle` on every build
   (`accuracy_1280_builds.csv`, `summary.json`). Compared with 2026-12-22,
   202 rows changed, all of them builds of the five corrected hubs; the other
   1,078 are identical.
5. `readme_figures.mjs` recomputes the figures the widget's README quotes.
6. `same_brand_pairs.mjs` re-runs the same-brand 157 vs 148 table.
7. (Retired on 2026-12-22.)
8. `page_numbers.mjs` opens both pages in Chromium at the 180 grid builds
   (15 hub pairs x 6 setups) through the tools' own share links, reads the
   printed numbers and compares each with Ford's value rounded the same way.
   The Lab page used is the site's copy.
9. `ford_peaks.py` + `peaks.mjs` check the Lab's "lateral strength peaks at
   … kgf" line against Ford's library, scanned every 1 kgf, for all 30 hubs.
10. The live addresses were opened in Claude's built-in browser on the
    owner's computer, the served files hashed, and the default build read
    off the Lab, then 32″ chosen on the live Lab.
11. `simulator_compare.mjs` compares Ford's live simulator,
    bicyclewheel.info/wheel-simulator, with the engine. The CK Centerlock
    157x12 was run again today at the tools' current figures (the 2026-12-22
    run used the product-page figures since withdrawn), with the CK 148 run
    again as a control (identical to 2026-12-22 in every digit). The DMR Zone
    runs are reused from 2026-12-22; those hubs have not changed.
    `simulator_runs.json` records which is which.
12. **New.** `defaults.cjs` loads each tool fresh, with no link, in Chromium
    at 390 px and 1280 px, reads the opening state off the page, then clicks
    each wheel size and reads the tension and result again
    (`defaults.json`; screenshots in the project files, folder
    `tool-check-2026-12-25/`).
13. **New.** `copy.cjs` presses each tool's "Copy result" button and records
    the text, then clicks through every Lab tab and records page errors.

Pass rules. Steps 3-4, as in `../run.mjs`: every output within 1e-9% of Ford,
1e-7% for discrete T_c (Ford's function uses scipy `eig()` where the engine
uses a symmetric solver); bracing angles 1e-9%. Step 8: printed text equal
to Ford's rounded value. Step 9: tension within 2 kgf and strength within
0.01%. Step 11: 0.2% (the simulator uses 20 rim modes, the engine 24).
Step 12: the two tools give the same hubs, size, spokes, tension, spoke
diameter and rim at every wheel size.

To re-run (from this folder; `numpy` and `scipy` for Python, Playwright's
Chromium for steps 8, 12 and 13):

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
NODE_PATH=$(npm root -g) node defaults.cjs <pmr-website>/wheel-lab/index.html <wheel-comparison-widget2>/index.html <out dir>
NODE_PATH=$(npm root -g) node copy.cjs <pmr-website>/wheel-lab/index.html <wheel-comparison-widget2>/index.html
```

## Results: engine

All 1,280 builds pass in both tools; no build is past buckling. The Lab
and the widget gave identical results to each other on every output of
every build. Worst difference from Ford, percent:

| Output | All builds, Lab | All builds, widget |
| --- | --- | --- |
| Tension ratio | 6.7e-14 | 6.7e-14 |
| K_lat (stiffness) | 1.8e-13 | 1.8e-13 |
| K_rad (stiffness) | 1.1e-13 | 1.1e-13 |
| T_c (discrete) | 4.1e-10 | 4.1e-10 |
| T_c (smeared) | 1.3e-13 | 1.3e-13 |
| F_lat (strength) | 2.2e-13 | 2.2e-13 |
| F_rad (strength) | 3.8e-13 | 3.8e-13 |
| Bracing angle, DS | 4.4e-14 | 5.6e-14 |
| Bracing angle, NDS | 6.7e-14 | 6.7e-14 |

The worst discrete T_c difference fell from 9.6e-10% (2026-12-22) to
4.1e-10% because the build that set it was a corrected hub; it is solver
round-off either way.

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

Read off the live Lab in a real browser (the live widget's files were hashed
and its default state read, see the defaults table):

| Build | Quantity | Lab, live | Ford |
| --- | --- | --- | --- |
| Default: CK Centerlock 148 vs 157, 29″, 32H, 120 kgf | Lateral strength (kgf) | 43.9 / 52.5, +20% | 43.92 / 52.52, 19.57% |
| | Tension balance | 66 / 72 | 66.39 / 71.78 |
| | "Peaks at" line | 247 / 286 kgf | 247 / 286 kgf |
| Same pair after choosing 32″ | Spoke tension | 120 kgf | (default) |
| | Lateral strength (kgf) | 39.8 / 47.9 | 39.84 / 47.88 |

The Lab's "lateral strength peaks at" line agrees with Ford's library on all
30 hubs: tension within 1 kgf, strength at the peak within 0.01%
(`lab_peak_tension.csv`).

## Results: Ford's live simulator

Same rim (his TK540 preset), 29″, 32 spokes, 120 kgf. `simulator_compare.csv`
has all four hubs; the default pair:

| Quantity | Simulator, 148 / 157 | Engine, 148 / 157 | Difference |
| --- | --- | --- | --- |
| Lateral stiffness (N/mm) | 130.19 / 161.81 | 130.18 / 161.80 | 0.01% |
| Wind-up stiffness (N·m per degree) | 1044.3 / 1045.4 | 1045.0 / 1045.7 | 0.06% / 0.03% |
| Maximum average tension, smeared (kgf) | 337.40 / 408.69 | 337.40 / 408.69 | 0.000% |
| NDS spoke tension (kgf) | 79.61 / 86.07 | 79.67 / 86.14 | 0.07% / 0.08% |
| Radial stiffness (N/mm) | 5204 / 5210 | 5257 / 5239 | 1.0% / 0.6%, the `coupling` setting |
| "Lateral force to buckle spokes" (kgf) | 46.8 / 56.8 | 43.9 / 52.5 (F_lat) | different calculation |

The last two rows are explained in `../tool-check-2026-12-22/` (radial
stiffness: the simulator turns on the library's `coupling` setting for
radial loads, the engine does not, and radial stiffness is not printed on
either page; the strength boxes: a one-spoke shortcut with a doubled hub
angle, not the whole-wheel solution the tools use). On the simulator's own
boxes the 157's lateral lead is 21.4%, against 19.6% on the pages.

## Results: READMEs and the same-brand table

The widget README's 161 checked figures match the engine. In the same-brand
157 vs 148 table (`same_brand_157_vs_148_29in_2026-12-25.csv`; 29″, 32
spokes, 120 kgf; 16 pairings across 14 brands) the 157 is stronger in all
16; median +19.1% (was +18.3%), range +16.1% to +27.3%. It is stiffer in 15
of 16 (the OneUp 157 is 4.3% less stiff while 21.8% stronger). Only the
Chris King, I9 Hydra Centerlock, Erase and DT Swiss rows changed, from the
hub corrections below.

The `peakLateralTension` code comment noted as open on 2026-12-22 was
corrected by MTB-wheel-lab #54.

## Defaults and site functions reviewed

**Opening defaults**, read from each page after a fresh load with no link,
at 390 px and 1280 px (identical at both widths; `defaults.json`). The live
addresses serve the same files.

| Setting | Lab (site copy, e207545) | Widget (268ea6f) | Match? |
|---|---|---|---|
| Hubs | CK Centerlock 148x12 / 157x12 (h6 / h7) | h6 / h7 | Yes |
| Wheel size | 29″ | 29″ both sides | Yes |
| Spoke count | 32 | 32 | Yes |
| DS tension at 26″, 27.5″, 29″, 32″ (wheel-size buttons clicked in turn) | 120 kgf at all four | 120 kgf at all four, both sides | Yes |
| Lateral strength shown at 26″ / 27.5″ / 29″ / 32″, 148 vs 157 (kgf) | 51.0 / 60.6, 47.8 / 56.9, 43.9 / 52.5, 39.8 / 47.9 | 29″: 43.9 / 52.5; 32″: 39.8 / 47.9 (other sizes covered by step 8) | Yes |
| Spoke diameter | 2.0 mm (fixed) | 2.0 mm all four | Yes |
| Rim | TK540 260 / 211 / 75 N·m², EA 7.2 MN (fixed) | same (editable) | Yes |
| Fourier modes | 24 (fixed) | 24 (8 / 16 / 24 / 48 offered) | Yes |
| Rim offset | 0 mm | none (no control) | Yes at 0 |
| Opening view | COMPARE tab | Simplified mode, DMC-12 theme | Different by design |
| Tension range offered | 80-125 kgf, 5 kgf steps | 95-125 kgf | Different by design; build links snap to each tool's range |
| Rider + bike (SIMULATION, Lab only) | 82 kg (181 lb), 40-140 kg | n/a | n/a |

**Controls reviewed:**

- Wheel-size buttons in both tools: each size opens at 120 kgf and the
  result updates, at both widths. The Lab's address-bar link follows at both
  widths; the widget's follows at 1280 px. At 390 px the widget's size
  buttons sit in the collapsed settings panel of Simplified mode.
- Shared links: an old-style widget link
  (`/wheel-comparison-widget2#…`, DMR Zone pair, 32″, 100 kgf) opened on the
  live site redirects to `/wheel-compare/` and hands the full build to the
  widget. The Lab's build links are covered by its smoke test.
- "Copy result" in both tools (`copy.cjs`): both give the same text for the
  default build, naming lateral strength (52.5 vs 43.9 kgf, 20% stronger)
  and lateral stiffness (162 vs 130 N/mm, 24% stiffer) as different
  properties and crediting Ford's Mode Matrix method.
- All eight Lab tabs opened in turn: no page errors at either width.

**Finding (minor).** The widget's "Copy result" link points at
`https://www.postmillenniumrenaissance.com/wheel-comparison-widget2#…`, the
address used before the page moved to `/wheel-compare/` on 2026-12-22 (widget
`index.html`, `PMR_PAGE`; the same old address is the `widget` entry in this
repo's `js/build-link.js`). The old address redirects with the build intact,
so the link works; it costs one redirect and shows the old address in posts.

**Not reviewed:** themes and colours (last audited in
`colorblind-fixes-2026-12-22`, project files), the SIMULATION hit sizes and the
S-N fatigue curve (labelled illustrative), "My wheel" saving, each tab's
charts beyond the numbers in step 8, and the widget at 390 px beyond its
opening state.

## Changes since earlier checks

| Since | Change | Effect on numbers |
|---|---|---|
| 2026-12-22 check | I9 Hydra Centerlock 157x12 DS offset 28 → 29 mm; both Erase IS V2 hubs' flange diameters swapped back to the maker's sheet (core #41, Lab #57, widget #37, site #172) | Those hubs only: I9 157 lateral strength +4.6%; Erase under 1% |
| 2026-12-22 check | CK Centerlock 157x12 back to Chris King's manual (28.8 / 40.3 mm); DT Swiss 350 148 to its 2021 version (core #42, Lab #58, widget #38, site #175) | Default pair: strength lead 15.0% → 19.6%, stiffness lead 32.3% → 24.3%; DT Swiss under 0.5% |
| 2026-12-25 audit check | Lab opens 32″ at 120 kgf, not 100 (MTB-wheel-lab #59, site #186) | 32″ on a fresh Lab visit: default pair 34.4 / 41.1 → 39.8 / 47.9 kgf, now equal to the widget |

## Not covered

- Whether Ford's method is itself right: see
  `../independent-check-2026-12-22/`. Whether the inputs are right: see
  `../input-check-2026-12-22/` and `../hub-double-check-2026-12-22/`; no hub
  source was re-read today.
- Physical test wheels. No calculated number here was compared with a
  measured wheel.
- Charts were not measured point by point. The spoke ring, load envelope,
  torsion and insight outputs behind them are covered by `../spokes/` and
  `../insights/`.
- Rim settings other than 24 modes, spoke gauges above 2.0 mm, 24-spoke
  wheels, and the widget's typed-in rim values beyond the 0.6-1.6x range.
- The Lab's rim-offset control, SIMULATION tab ride loads and fatigue
  figures. The last two are illustrative and not Ford's model.
