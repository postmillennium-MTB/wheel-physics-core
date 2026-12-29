# Changelog

The engine implements Matthew Ford's Mode Matrix method (Ford 2018, PhD
thesis, Northwestern). Newest first. Dated check results live under
`validation/`.

## 2026-12-29

- README "License": the work written for this repo now carries the all rights
  reserved notice used across Post Millennium Renaissance's repos. `LICENSE` and
  `js/engine.js` keep Matthew Ford's MIT terms. No engine change.

## 2026-12-25

- `js/build-link.js`: links to the comparison widget now use its current page,
  `postmillenniumrenaissance.com/wheel-compare/`, instead of
  `/wheel-comparison-widget2/`, the address before the page moved on
  2026-12-22. The old address still redirects with the build intact, so links
  already shared keep working. No engine change.
- Tool accuracy check recorded (`validation/tool-check-2026-12-25/`).

## 2026-12-23

- All 30 hubs read again at their sources, with a second source for 23 of them
  (`validation/hub-double-check-2026-12-22/`). Two entries in
  `validation/hub_catalogue.json` change:
  - CK Centerlock 157x12: 28.6 / 42.6 → 28.8 / 40.3 mm DS / NDS. Chris King's
    Gen 4 manual gives these figures; its product page gives the ones used
    since 2026-12-21.
  - DT Swiss 350 6-Bolt 148x12: 23.3 / 36.6 mm, flanges 52 / 58 → 23.4 / 36.6,
    50.5 / 60 DS / NDS, the 2021 version, to match the 157 beside it.
- New 2026-12-23 baselines; only those two hubs' rows change. No engine change.

## 2026-12-22

- `js/engine.js` now opens with the full MIT notice from `bike-wheel-calc`
  (Copyright 2015 Matthew Ford). No numbers changed: the validation outputs
  are identical to the 2026-12-21 run.
- New checks, no engine change: tools vs Ford
  (`validation/tool-check-2026-12-22/`), strength and stiffness by a separate
  method (`validation/independent-check-2026-12-22/`), inputs re-read at their
  sources (`validation/input-check-2026-12-22/`).
- Published sources found for the 16 hubs that had none on record
  (`validation/hub-source-check-2026-12-22/`). 13 match. The other
  three move to their makers' figures in `validation/hub_catalogue.json`: I9
  Hydra Centerlock 157x12 drive-side offset 28 → 29 mm, and both Erase MTB IS
  V2 hubs' flange diameters 50 NDS / 56 DS → 56 / 50. New 2026-12-22
  baselines; only those hubs' rows change. No engine change.
- Corrected the count of Ford repositories with no declared license (five,
  not four), and updated the README to the 2026-12-21 validation results.
