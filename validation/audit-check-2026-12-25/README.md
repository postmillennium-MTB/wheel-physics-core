# Outside audit check, 2026-12-25

A check of an outside review of the two wheel tools, written by another AI
model (Grok) and shared by the owner on 2026-12-25. Every calculation the
review looked at is Matthew Ford's Mode Matrix method (Ford, M.T. (2018),
*Reinventing the Wheel: Stress Analysis, Stability, and Optimization of the
Bicycle Wheel*, PhD thesis, Northwestern University), as implemented in his
`bike-wheel-calc` library (`third-party/dashdotrobot/bike-wheel-calc`, MIT)
and ported to `js/engine.js`. This folder records which of the review's
claims hold when checked against the repositories, and which are worth
acting on. The review itself is not stored here.

## At a glance

| | |
|---|---|
| Question | Are the outside review's findings true, and which matter? |
| Type | Tool accuracy (tool defaults), plus a re-run of the standing Formulas checks |
| Rim used | DT Swiss TK540, Ford-measured (EI lat 260, EI rad 211, GJ 75 N·m², EA 7.2 MN) |
| Engine commit | `60f6a5b` (core `main`) |
| Ford's code commit | `6fc380c` |
| Verdict | Review's maths findings confirmed: no calculation errors. One real tool-layer bug confirmed: the Lab opens 32″ wheels at 100 kgf, the widget at 120 kgf (fix: MTB-wheel-lab #59, owner chose 120). Other findings are documented model limits or minor tidying (Lab #59, widget #39). |
| Re-run | `node tension_32in.cjs`, `node cross_2v3.cjs` (from this folder) and the four standing checks in `../README.md` |

## In plain words

**What was checked.** Each finding in the outside review was looked up in
the current code of the Lab, the widget and this repository, and the numbers
it quotes were recomputed.

**Result.** The review's main conclusion holds: both tools reproduce Ford's
program to floating-point precision, and the four standing checks pass again
today with results identical to the 2026-12-23 baselines. The review is right
that the two tools disagree on one default: a fresh visit at 32″ opens the
Lab at 100 kgf spoke tension and the widget at 120 kgf, so the same hub pair
shows lateral strength about 14 to 17% apart between the tools, while the
widget's code comment says the two match.

**Why the Lab is at 100 kgf.** The 100 kgf default was added to both tools in
September 2026 (Lab commit `3052767`, 2026-09-04), when the tools used a
placeholder rim on which 120 kgf brought 32″ wheels close to buckling. On
2026-12-14 the widget moved 32″ back to 120 kgf (widget commit `8e1eb84`,
then #31/#32) because on the measured TK540 rim a 32″ wheel at 120 kgf uses at
most 46% of its buckling tension. The Lab was not changed with it. No later
Lab commit gives a reason to keep 100. The tool checks of 2026-12-14 to
2026-12-22 compared both tools on a fixed list of builds, each with its
tension set explicitly, so a difference in the opening default could not
show up in them.

## Versions tested

| Item | Commit |
|---|---|
| wheel-physics-core | `60f6a5b` (`main`, 2026-12-24) |
| bike-wheel-calc (Ford) | `6fc380c` |
| MTB-wheel-lab | `e64f1a2` (`main`; pins core `0a635b0`, whose `js/engine.js` is identical to `60f6a5b`) |
| wheel-comparison-widget2 | `e1cdd88` (`main`) |

These are the same commits the outside review names.

## Method

1. Standing checks re-run on core `60f6a5b`: `reference.py` + `run.mjs`,
   `spokes/`, `insights/`, `npm test`. Lab `npm test`. Widget
   `tools/check-core-sync.mjs` against core.
2. Each review finding traced to the line of code it describes (Lab
   `src/App.jsx`, `src/data.js`, `src/components/InsightsTab.jsx`; widget
   `index.html`; core `js/engine.js`) and to the commit that introduced it
   (`git log -S`).
3. `tension_32in.cjs`: all 30 catalogue hubs at 32″ (ERD 649 mm), 32H,
   2.0 mm spokes, TK540 rim, at 100 and 120 kgf.
4. `cross_2v3.cjs`: the default pair re-run with the lacing changed from
   3-cross to 2-cross in a temporary copy of the engine, to size the review's
   lacing finding. Nothing in the tools was changed.

Strength below means lateral strength, F_lat, the side load at which the first
spoke goes slack. Stiffness means lateral stiffness, K_lat, the side load per
millimetre of rim deflection. They are different quantities and can move in
opposite directions, as the tension table shows.

## Results

### Standing checks (pass rule: same as `../README.md`)

| Check | Result |
|---|---|
| `reference.py` + `run.mjs` | Pass: 120 hub-setup rows, worst 1.68e-10% (discrete T_c); identical to the 2026-12-23 baseline |
| `spokes/` | Pass; identical to the 2026-12-23 baseline |
| `insights/` | Pass: 1,740 comparisons, worst 1.78e-13% |
| core `npm test` | 28/28 pass |
| Lab `npm test` | 47/47 pass |
| Widget `check-core-sync.mjs` | Pass: engine, build-link, share-text and my-wheel copies identical to core |

No new baseline CSVs are committed, as nothing changed.

### The review's findings

| # | Review finding | Holds? | Worth acting on? |
|---|---|---|---|
| P1 | No maths, unit or implementation bugs | Yes (standing checks above; the review's own independent re-implementation agrees) | Nothing to do |
| P2-1 | 32″ default tension: Lab 100 kgf, widget 120 kgf; widget comment says they match | **Yes.** Lab `App.jsx`: `Dt=U=>U==='32"'?100:120` and the same in the initial state; widget `defaultTensionFor()` returns 120 | **Yes.** Set the Lab's 32″ default to 120 kgf |
| P2-2 | Stiffness uses smeared spokes, strength uses discrete spokes | Yes; both are Ford's library settings and already documented (`strength/`, main README) | Optional: one sentence in tool methodology text |
| P2-3 | 3-cross lacing is fixed | Yes (`nCross = 3` in `engine.js`). 2-cross on the default pair: K_lat +9.2 to +9.5%, F_lat +2.5 to +2.7%, tension balance +0.03 pp. Neither tool README says the lacing is fixed | Yes, as a README note. Adding a lacing control is a separate decision |
| P2-4 | Straight-gauge spokes only | Yes; documented in the widget README | No |
| P2-5 | Lab rim offset moves bracing only, not rim asymmetry | Yes; the Lab already says so on the page | No |
| P2-6 | One rim (TK540) for every wheel size | Yes; the owner's decision (2026-11-10), documented | No |
| P2-7 | Rim-collapse estimate (F_taco) is rough | Yes; Ford & Balogun (2017) call it approximate, and the Lab labels it an estimate | No |
| P3 | 9.81 vs 9.80665 m/s² (0.034%) | Yes; cancels in every ratio | No |
| P3 | Widget's 8-mode option leaves K_rad 12.5% high | Not re-run here; plausible, and the default is 24 | No |
| P3 | Engine spoke length differs from the Lab's cutting length by about 4.7 mm | Yes; they are different quantities (engine to R = ERD/2 + 3.5 mm; Lab pitch chart ERD/2 less 1.2 mm) | No |
| P3 | Lab fallback ERD `600` is dead code and the old unsourced 29″ figure | Yes (`App.jsx`: `RIM_ERD_BY_SIZE[...] ?? 600`) | Small tidy: use 605 |
| P3 | Widget has no `tightSideFirst` guard | Yes; unreachable with the current catalogue (no rim offset in the widget) | No |
| P3 | Chris King 157 has two published figure sets | Yes; already recorded in `../hub-double-check-2026-12-22/` | No |

### 32″ default tension (`tension_32in_2026-12-25.csv`)

32″, 32H, 2.0 mm, TK540 rim, all 30 hubs.

| | 100 kgf (Lab opens here) | 120 kgf (widget opens here) |
|---|---|---|
| CK Centerlock 148 / 157, lateral strength (kgf) | 34.40 / 41.10 | 39.84 / 47.88 |
| CK Centerlock 148 / 157, lateral stiffness (N/mm) | 106.09 / 131.80 | 102.63 / 128.16 |
| Median 148 / median 157 lateral strength (kgf) | 32.91 / 38.84 (157 +18.0%) | 37.70 / 45.30 (157 +20.1%) |
| Lateral strength gain from 100 to 120 kgf, all hubs | | +13.8% to +16.8% |
| Highest share of buckling tension used | | 45.6% |

More tension raises strength and lowers stiffness slightly, so the Lab's
lower 32″ default makes 32″ wheels look weaker than the widget shows them.

### Found in passing

The Lab README's catalogue stiffness range ("29 in, 32H, 2.0 mm spokes,
100 kgf DS tension": 105.9 to 144.8 N/mm for 148, 122.1 to 177.7 for 157) is
correct for 100 kgf, but the tools' default is 120 kgf, where it reads 102.1 to
141.5 and 118.1 to 174.1. Not wrong, but it is not the build a visitor sees.

## Defaults and site functions reviewed

The checks before this one compared the tools on builds whose every input
was set explicitly, which proves the maths but not what a visitor sees on
arrival. From this check on, a tool accuracy check also reviews the tools'
opening defaults and what the visitor-facing controls do (see "Format for a
new check" in `../README.md`).

**Opening defaults**, read from each page's own state after a fresh load
(built pages, headless Chromium):

| Setting | Lab `main` `e64f1a2` | Lab with the fix (MTB-wheel-lab #59) | Widget `e1cdd88` | Match? |
|---|---|---|---|---|
| Hubs | CK Centerlock 148 / 157 (h6 / h7) | same | h6 / h7 | Yes |
| Wheel size | 29″ | 29″ | 29″ both sides | Yes |
| Spoke count | 32 | 32 | 32 | Yes |
| DS tension at 26″, 27.5″, 29″ | 120 kgf | 120 kgf | 120 kgf | Yes |
| DS tension at 32″ (link with no tension, and choosing 32″ on the page) | **100 kgf** | 120 kgf | 120 kgf | **No on `main`**; yes with #59 |
| Spoke diameter | 2.0 mm (fixed) | same | 2.0 mm all four | Yes |
| Rim | TK540 260 / 211 / 75 N·m², EA 7.2 MN (fixed) | same | same (editable) | Yes |
| Fourier modes | 24 (fixed) | same | 24 (8 / 16 / 24 / 48 offered) | Yes |
| Rim offset | 0 mm | same | none (no control) | Yes at 0 |
| Tension range offered | 80–125 kgf | same | 95–125 kgf | Different by design; build links snap to each tool's range |

**Controls reviewed:** the Lab's wheel-size buttons (choosing 26″, 27.5″
and 32″ sets 120 kgf with #59; a tension set by hand or in a link is kept),
build links in both directions (Lab smoke test), the Lab's rim offset and
tight-side swap (outside review, confirmed in code), the widget's spoke
diameter, rim and mode controls (feed the same engine; covered by the drift
check).

**Not reviewed:** the live pages themselves (this environment cannot open
the site; the built files were used), the SIMULATION hit sizes and the S-N
fatigue curve (labelled illustrative), share text, "My wheel", themes and
colours, and each tab's charts beyond COMPARE.

## Not covered

- The review's independent NumPy implementation, Fourier-truncation table,
  butted-spoke series model and smeared-vs-discrete percentages were not
  re-run; the first is covered by `../independent-check-2026-12-22/`.
- Live pages were not opened from this environment; built files from the commits above were used.
- Colour, layout and wording outside the findings above.
