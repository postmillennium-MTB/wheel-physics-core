# Tool accuracy check, 2026-12-21

A check of the two live wheel tools against Matthew Ford's own Python
(`third-party/dashdotrobot/bike-wheel-calc`, MIT), the reference
implementation of his Mode Matrix method (Ford, M.T. (2018), *Reinventing
the Wheel: Stress Analysis, Stability, and Optimization of the Bicycle
Wheel*, PhD thesis, Northwestern University). All of the physics being
checked is Ford's; this folder only records whether the tools reproduce it.
It repeats `../tool-check-2026-12-14/` with the same scripts and the same
1,280 builds, so the two can be compared line for line. The inputs
themselves (rim, ERDs, spokes, hub dimensions) are traced in the companion
check, `../input-check-2026-12-21/`.

> **The CK Centerlock 157x12 changed twice after this check, and is back
> where it was.** This check ran with the entry at 28.8 / 40.3 mm (DS / NDS).
> Later on 2026-12-21 the tools moved to the figures on Chris King's product
> page (28.6 / 42.6; core #35, Lab #51, widget #33), which put the default
> pair at 43.9 / 50.5 kgf (+15.0%) and K_lat at 130.2 / 172.2 N/mm (+32.3%).
> The same 1,280 builds re-run on 2026-12-22 with that entry still passed in
> both tools, worst 9.6e-10% (discrete T_c); only the CK 157 row of
> `accuracy_29in_by_hub.csv` changed. The tools have since gone back to
> 28.8 / 40.3, the figures in Chris King's Gen 4 manual (core #42, see
> `../hub-double-check-2026-12-22/`), so the default-pair figures below
> (52.5 kgf, +19.6% lateral strength, K_lat 161.8 N/mm) are current again.

## In plain words

**What was checked.** The Wheel Strength Lab and the 148 vs 157 comparison
widget both work out wheel stiffness and strength with Matthew Ford's
method, rewritten in JavaScript so it runs in a web page. This check asks
whether that rewrite still gives the same answers as Ford's own program,
in the versions live today, including the copy of the Lab on
postmillenniumrenaissance.com.

**Result.** It does. All 1,280 test wheels came out the same in both tools
as in Ford's program, and the results file is byte-for-byte identical to
the one from 2026-12-14. The largest difference anywhere is about one
billionth of a percent (computer rounding). The two tools agree with each
other exactly, the site's copy of the Lab is identical to the Lab, and the
widget's pasted engine still matches this repo. The numbers each page
prints for its default build are the ones Ford's math gives.

**What changed since the last checks.** Nothing in the physics. Since
2026-12-14 only wording changed (a widget note about 32″ tension). Since
the 2026-11-11 baseline the one change to numbers was the rim-radius fix
of 2026-12-11 (lateral strength up about 3%, stiffness up about 8% on
every hub; the 148 vs 157 gaps unchanged). See "Changes since earlier
checks".

**Reading the tables.** Differences are written like `9.6e-10`, which
means 9.6 × 10⁻¹⁰ percent, or 0.00000000096%.

## At a glance

| | |
|---|---|
| Question | Do the Wheel Strength Lab, the 148 vs 157 widget and the PMR site's copies, as they are live today, reproduce Ford's code on 1,280 builds, and do their pages show the engine's numbers? |
| Type | Tool accuracy (formulas, same inputs on both sides) |
| Rim used | Measured DT Swiss TK540: EI lateral 260, EI radial 211, GJ 75 N·m², EA 7.2 MN, 24 modes; R = ERD/2 + 3.5 mm |
| Engine commit | `js/engine.js` at 4aff90a (unchanged since 2026-12-11; this repo at 775a301), as imported by the Lab and as pasted into the widget |
| Ford's code commit | bike-wheel-calc 6fc380c |
| Verdict | Pass: 1,280/1,280 builds in both tools, worst difference from Ford 9.6e-10% (discrete T_c), every other output below 4e-13%. Results byte-identical to 2026-12-14. Tools agree with each other exactly. Both default pages show Ford's numbers. |
| Re-run | See "Method". Same commands as 2026-12-14. |

## Versions tested

| Tool | Commit | Engine |
| --- | --- | --- |
| Wheel Strength Lab | MTB-wheel-lab `main` 67dbd43 (unchanged since the 2026-12-14 re-run). `npm ci && npm run test:all`: 42 tests and the smoke test pass; the rebuilt `index.html` is identical to the committed one. | imports this repo at 4aff90a |
| Lab on the PMR site | pmr-website `main` d682f62. `wheel-lab/index.html` last changed 2026-12-11 (af902b6); running `wheel-lab/sync-from-lab.mjs` on the Lab's `index.html` gives a byte-identical file. Later site commits touch other pages only. | same as the Lab |
| 148 vs 157 widget | wheel-comparison-widget2 `main` 948f7a4 (since 2026-12-14: PR #32, the 32″ tension note, text only). The PMR site page is an iframe of the widget's GitHub Pages build of `main`. | pasted copy of `js/engine.js`; `tools/check-core-sync.mjs` against this repo at 775a301: PASS, 780 builds (30 hubs x 26), 0 differences; build link, share text and "my wheel" identical |

Core checks re-run at 775a301 the same day: `reference.py` + `run.mjs` 120
rows, worst 1.68e-10% (discrete T_c), byte-identical to
`validation_baseline_2026-12-11.csv`; `spokes/` byte-identical to its
2026-12-11 baseline; `insights/` 1,740 comparisons, worst 1.67e-13%;
`npm test` 27 pass. No new baseline files were written, since they would
duplicate the 2026-12-11 ones.

## Method

Identical to `../tool-check-2026-12-14/` (the scripts here are unchanged
copies):

1. `extract_tools.mjs` reads each tool's own hub list, rim constants and
   ERDs and fails if they differ from each other or from this repo's
   catalogue. Result: 30 hubs, rim and ERDs (538 / 567 / 605 / 649 mm)
   identical in all three; `hub_catalogue.json` and `inputs_report.json`
   identical to 2026-12-14.
2. `make_cases.mjs` builds the same 1,280 wheels (same seed, 20261214):
   180 grid builds (30 hubs x 6 setups), 200 random builds (rim stiffness
   0.6-1.6x, mixed gauges), 900 29″ builds (30 hubs x 28/32/36 spokes x
   80-125 kgf). `cases.json` came out byte-identical to the 2026-12-14
   copy (sha256 6207c5fc…), so it is not stored again here.
3. `ford_cases.py` computes each build with bike-wheel-calc.
4. `compare.mjs` runs the Lab's `computeWheelStrength` / `bracingAngleDeg`
   and the widget's `calc` / `bracingAngle` on every build.
   `accuracy_1280_builds.csv` came out byte-identical to the 2026-12-14
   file (sha256 d9feae1f…) and is not stored again; `summary.json` and
   `accuracy_29in_by_hub.csv` are kept here.
5. `page_text.mjs` mounts each built page in jsdom with its default build
   (the Lab, the site's Lab copy, the widget) and prints the text around
   the headline numbers. jsdom runs the page's code but does no layout and
   draws no canvas charts.
6. `readme_figures.mjs` recomputes the figures each README quotes as
   engine output (`readme_figures.json`, byte-identical to 2026-12-14).
7. `same_brand_pairs.mjs` re-runs the 2026-11-21 same-brand 157 vs 148
   table on today's engine (see "Changes since earlier checks").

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
node same_brand_pairs.mjs same_brand_157_vs_148_29in_<date>.csv
```

## Results: engine

All 1,280 builds pass in both tools; no build is past buckling. The Lab
and the widget gave identical results to each other on every output of
every build. Worst difference from Ford, percent (same as 2026-12-14):

| Output | Grid (180) | Random (200) | 29" (900) | All, Lab | All, widget |
| --- | --- | --- | --- | --- | --- |
| Tension ratio | 4.4e-14 | 4.4e-14 | 8.9e-14 | 8.9e-14 | 8.9e-14 |
| K_lat (stiffness) | 1.6e-13 | 1.4e-13 | 1.6e-13 | 1.6e-13 | 1.6e-13 |
| K_rad (stiffness) | 7.8e-14 | 1.1e-13 | 8.9e-14 | 1.1e-13 | 1.1e-13 |
| T_c (discrete) | 4.1e-10 | 9.6e-10 | 1.6e-10 | 9.6e-10 | 9.6e-10 |
| T_c (smeared) | 1.3e-13 | 1.1e-13 | 1.1e-13 | 1.3e-13 | 1.3e-13 |
| F_lat (strength) | 1.6e-13 | 2.0e-13 | 2.2e-13 | 2.2e-13 | 2.2e-13 |
| F_rad (strength) | 3.8e-13 | 3.6e-13 | 3.8e-13 | 3.8e-13 | 3.8e-13 |
| Bracing angle, DS | 5.6e-14 | 5.6e-14 | 5.6e-14 | 4.4e-14 | 5.6e-14 |
| Bracing angle, NDS | 6.7e-14 | 6.7e-14 | 5.6e-14 | 6.7e-14 | 6.7e-14 |

The 30-hub table (Ford's F_lat strength, K_lat stiffness and T_c at 29″,
32H, 120 kgf, with each hub's 30/30 builds passed) is unchanged from
`../tool-check-2026-12-14/README.md`; `accuracy_29in_by_hub.csv` here is
byte-identical to that one.

## Results: what the pages show

Default build on both pages: CK Centerlock 148x12 vs 157x12, 29″, 32
spokes, 2.0 mm, 120 kgf DS. The Lab and the site's Lab copy printed the
same text.

| Page | Shown | Ford / engine |
| --- | --- | --- |
| Lab and site copy, bottom line | +20% lateral strength; 8% more symmetrical, 72 vs 66 tension balance | F_lat 52.52 / 43.92 kgf (+19.6%); ratio 71.78 / 66.39 |
| Lab and site copy, hub cards | lateral strength 43.9 / 52.5 kgf; symmetry 66 / 72; bracing 4.6° / 7.0° (148), 7.7° NDS (157) | 43.92 / 52.52; 66.39 / 71.78; 4.632° / 6.987° |
| Widget, cards | strength F_lat 43.9 / 52.5 kgf, 19.6% stronger; stiffness K_lat 130.2 / 161.8 N/mm, 24.3% stiffer; tension balance 66.4 / 71.8 (+5.4 pp) | 43.92 / 52.52; 130.18 / 161.80; 24.28% |
| Widget, "Where the gap comes from" | +5.0 kgf flange spread, +3.6 offset split, 43.9 → 52.5 kgf | 4.95 + 3.64 = 8.59 |
| Widget, tension sweep | lead +19% at 90 kgf to +20% at 140 | 18.9% to 20.2% |
| Widget, DS tension note | "Defaults to 120 at every wheel size, 32″ included." | matches `defaultTensionFor` (PR #32 fixed the old 100 kgf wording) |

No script errors except jsdom's missing canvas on the widget.

## Results: READMEs

`readme_figures.json` is byte-identical to 2026-12-14. The out-of-date
README figures that check listed were fixed by widget PR #30 and Lab
PR #50, and the current READMEs carry the new values. One item remains
from that list: the comment on `peakLateralTension` in the Lab's
`src/physics.js` still says the peak sits at "about 0.7 T_c"; the engine
gives 0.64 for the default pair. It is a code comment, not something the
page shows.

## Changes since earlier checks

| Since | Change | Effect on numbers |
|---|---|---|
| 2026-11-11 baseline | Rim radius ERD/2 + 11 mm → ERD/2 + 3.5 mm (core #31, Lab #47, widget #28, site af902b6; 2026-12-11) | Lateral strength about +3%, lateral stiffness about +8%, buckling tension about +5% on every hub. Default pair 42.5 / 50.9 → 43.9 / 52.5 kgf; 157 lead 19.8% → 19.6%. |
| 2026-11-11 baseline | Offset-rim caveat: Lab banner and InfoTip wording (Lab #46, site 288d7c4; 2026-11-23) | None. Text only; the rim-offset control and its maths were already there and are unchanged. |
| 2026-11-11 baseline | Widget 32″ default tension 100 → 120 kgf (widget #31) and its note (widget #32) | No engine change. Changes which build a 32″ visitor sees first (CK pair at 32″: 39.8 / 47.9 kgf). |
| 2026-11-21 study | Same-brand 157 vs 148 table (project files, not a tool) was run before the rim-radius fix | Re-run here (`same_brand_157_vs_148_29in_2026-12-21.csv`): 157 still stronger in all 14 pairs; median +18.5% (was +18.7%), range +15.5% to +27.2% (was +15.6% to +27.2%); 157 stiffer in 13 of 14 (OneUp 157 still the exception). Absolute F_lat about 1.3-1.8 kgf higher. Any article text quoting the 42.5 / 50.9 kgf CK figures should now use 43.9 / 52.5. |
| 2026-12-14 check | Widget PR #32 (text) | None. |

## Not covered

- The inputs themselves: see `../input-check-2026-12-21/`, which found the
  CK Centerlock 157x12's published flange offsets differ from the tools'.
- Real browsers and phones. The pages were read in jsdom (no layout, no
  canvas charts). The live URLs on postmillenniumrenaissance.com and
  github.io were not opened; the files those URLs serve were checked from
  the repos.
- The widget's GitHub Actions history (its weekly drift check) was not
  viewable from this session; the same script was run here instead and
  passed.
- Rim settings other than 24 modes, spoke gauges above 2.0 mm, 24-spoke
  wheels, and the widget's typed-in rim values beyond the 0.6-1.6x range.
- The average-tension output `T_avg`, checked only through the core's
  `F_taco` comparison.
- The Lab's SIMULATION tab ride loads and fatigue figures, which are
  illustrative and not Ford's model.
- The Lab's `analysis/wheel-strength-regression/` study, which pins this
  repo at 33ed149 (before the measured rim). A separate study, not the
  live tool.
