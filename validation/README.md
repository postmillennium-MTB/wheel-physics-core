# validation/

Every check here compares `js/engine.js`, or the two tools built on it,
with Matthew Ford's own code (`third-party/dashdotrobot/bike-wheel-calc`,
Ford 2018, *Reinventing the Wheel*, PhD thesis, Northwestern University),
works the same wheels out a second way, or traces what is fed into it.
The physics is Ford's.

Three kinds of question get mixed up, so each check names its type:

- **Formulas:** do the engine and Ford's code give the same answer for the
  same inputs? This says nothing about whether the inputs are right.
- **Model:** does a calculation that shares neither Ford's code nor his method
  give the same answer? A formulas check would miss a mistake the engine and
  the library share.
- **Inputs:** where does each number fed in come from? (The placeholder rim
  used until 2026-11-10 passed every formulas check.)

A **tool accuracy** check is a formulas check run on the tools' own builds.

## Index

| Check | Date | Type | Verdict |
|---|---|---|---|
| Core check: `reference.py` + `run.mjs`, baselines `validation_baseline_*.csv` (see the main README's Validation section; also `npm test`) | per baseline, latest 2026-12-23, re-run 2026-12-25 with identical results (CK Centerlock 157x12 moved to Chris King's manual, DT Swiss 350 6-Bolt 148x12 to its 2021 version; the other 28 hubs' rows are unchanged from 2026-12-22) | Formulas | Pass: 120 hub-setup rows, worst 1.7e-10% (discrete T_c) |
| [`spokes/`](spokes/) | 2026-12-23 baseline (after the CK Centerlock 157x12 and DT Swiss 350 148 changes) | Formulas | Pass |
| [`insights/`](insights/) | 2026-12-23 re-run (2026-12-25 re-run identical) | Formulas | Pass: 1,740 comparisons, worst 1.8e-13% |
| [`tool-check-2026-10-24/`](tool-check-2026-10-24/) | 2026-10-24 | Tool accuracy | Pass on 380 builds; page issues listed |
| [`29in-hub-check-2026-10-24/`](29in-hub-check-2026-10-24/) | 2026-10-24 | Tool accuracy | Pass: 900/900 builds |
| [`strength/`](strength/) | 2026-10-24 | Strength model | Pass vs Ford; discrete vs smeared differences documented |
| [`input-check-2026-11-10/`](input-check-2026-11-10/) | 2026-11-10 | Inputs | Rim was the only large error (fixed); ERD unsourced until 2026-11-11 (now sourced, see main README) |
| [`simulator-check-2026-11-11/`](simulator-check-2026-11-11/) | 2026-11-11 | Tool accuracy (vs Ford's live simulator) | Matches at the simulator's 306 mm rim radius; radial stiffness differs by a coupling setting; strength figures are different quantities |
| [`tool-check-2026-12-14/`](tool-check-2026-12-14/) | 2026-12-14 | Tool accuracy | Pass: 1,280/1,280 builds in both tools, worst 9.6e-10% (discrete T_c); pages match; README figures out of date (listed, since fixed). Re-run the same day after the widget's 32″ default moved to 120 kgf: identical |
| [`tool-check-2026-12-21/`](tool-check-2026-12-21/) | 2026-12-21 | Tool accuracy | Pass: 1,280/1,280 builds in both tools, byte-identical to 2026-12-14; site's Lab copy identical to the Lab; pages match; core checks identical to 2026-12-11 baselines. The CK Centerlock 157x12 moved to the product page's figures later that day (re-run 2026-12-22: still pass) and back to Chris King's manual since, so this check's default-pair figures (+19.6%) are current |
| [`input-check-2026-12-21/`](input-check-2026-12-21/) | 2026-12-21 | Inputs | Finding: CK Centerlock 157x12 differs from chrisking.com (NDS 40.3 vs 42.6 mm); with the published figures the default pair's F_lat lead is 15.0%, not 19.6%. Rim, spoke and model settings trace to Ford; 14 hubs undocumented |
| [`tool-check-2026-12-22/`](tool-check-2026-12-22/) | 2026-12-22 | Tool accuracy | Pass: 1,280/1,280 builds in both tools (only the corrected CK Centerlock 157x12 changed since 2026-12-21); 2,160/2,160 numbers printed on the two pages match Ford's code; live addresses serve the tested files; Ford's live simulator agrees |
| [`independent-check-2026-12-22/`](independent-check-2026-12-22/) | 2026-12-22 | Strength and stiffness model | Pass: a separate frame calculation, without Ford's code or method, agrees on 380/380 builds (lateral strength and lateral stiffness within 0.02%). Finding: a side mix-up in one minor term of the library's buckling tension, at most 0.24% |
| [`input-check-2026-12-22/`](input-check-2026-12-22/) | 2026-12-22 | Inputs | Pass for every source that could be opened: rim, rim radius, ERDs and 11 hubs; 3 hubs not re-read; 16 hubs had no matching document on record (found later the same day, next row) |
| [`hub-source-check-2026-12-22/`](hub-source-check-2026-12-22/) | 2026-12-22 | Inputs | Published source found for all 16 hubs that had none; 13 matched exactly. Findings, all since corrected: I9 Hydra Centerlock 157x12 drive-side offset was 28 mm in the tools, 29 on the maker's sheet (+4.6% lateral strength, +1.7% lateral stiffness); both Erase hubs had their flange diameters swapped side to side (under 1%) |
| [`hub-double-check-2026-12-22/`](hub-double-check-2026-12-22/) | 2026-12-22 | Inputs | All 30 hubs read again off the live tools and at their sources: Lab = widget 30/30; first source read for 27, all match; second source agrees on 22 (17 on all four figures), not found for 7. Findings, both since changed: Chris King publishes two sets of figures for the 157 (tools now use its manual, 28.8 / 40.3 mm DS / NDS; default pair's F_lat lead 19.6%, K_lat lead 24.3%); the DT Swiss 350 148 was the pre-2021 hub (under 0.5%) |
| [`audit-check-2026-12-25/`](audit-check-2026-12-25/) | 2026-12-25 | Tool accuracy (outside review checked) | Review's "no maths errors" confirmed; standing checks identical to 2026-12-23. Finding: the Lab opens 32″ wheels at 100 kgf, the widget at 120 kgf (lateral strength 14-17% apart on a fresh visit); the Lab default dates from the placeholder rim. Lab moved to 120 (MTB-wheel-lab #59). Defaults now reviewed in every tool check |
| [`tool-check-2026-12-25/`](tool-check-2026-12-25/) | 2026-12-25 | Tool accuracy, with defaults reviewed | Pass: 1,280/1,280 builds in both tools, worst 4.1e-10% (discrete T_c); 2,160/2,160 printed numbers match Ford's code; live addresses serve the tested files; Ford's live simulator agrees (default pair re-run at the current CK 157 figures). Defaults identical in both tools at every wheel size (120 kgf, 32″ included). Minor finding: the widget's "Copy result" link uses the pre-move address `/wheel-comparison-widget2`, which still redirects with the build |

The two 2026-10-24 tool checks and `strength/` ran on the placeholder rim
(50 / 150 / 22 N·m²); their pass/fail results hold, their absolute strength
numbers do not describe a real rim.

## Format for a new check

Folder name `<what>-check-<date>/` (or `<what>/` for a standing check), with
a `README.md` in this order:

1. `# <Title>, <date>`, then one paragraph crediting Ford's method.
2. `## At a glance`: a table with Question, Type (Formulas, Inputs, Tool
   accuracy, Strength model), Rim used, Engine commit, Ford's code commit,
   Verdict, Re-run.
3. `## Versions tested`, `## Method`, `## Results` (tables, pass rule
   stated), `## Not covered`.
4. Scripts and dated CSVs next to the README; rename a CSV with a new date
   rather than overwriting it.
5. A **tool accuracy** check also reviews what a visitor gets, not only the
   maths: a `## Defaults and site functions reviewed` section with a table of
   each tool's opening defaults (hubs, wheel size, spoke count, tension at
   every wheel size, spoke diameter, rim, modes, rim offset, ranges offered),
   read from the pages themselves, side by side for the Lab and the widget;
   the controls checked; and what was not reviewed. A check that only sets
   every input itself cannot see a wrong default (the 32″ tension in
   `audit-check-2026-12-25/` went unnoticed through four checks that way).

Add a row to the index above.
