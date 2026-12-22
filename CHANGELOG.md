# Changelog

The engine implements Matthew Ford's Mode Matrix method (Ford 2018, PhD
thesis, Northwestern). Newest first. Dated check results live under
`validation/`.

## 2026-12-22

- `js/engine.js` now opens with the full MIT notice from `bike-wheel-calc`
  (Copyright 2015 Matthew Ford). No numbers changed: the validation outputs
  are identical to the 2026-12-21 run.
- New checks, no engine change: tools vs Ford
  (`validation/tool-check-2026-12-22/`), strength and stiffness by a separate
  method (`validation/independent-check-2026-12-22/`), inputs re-read at their
  sources (`validation/input-check-2026-12-22/`).
- Published sources found for the 16 hubs that had none on record
  (`validation/hub-source-check-2026-12-22/`). 13 match; the I9 Hydra
  Centerlock 157x12 and both Erase MTB IS V2 hubs differ. No hub values
  changed.
- Corrected the count of Ford repositories with no declared license (five,
  not four), and updated the README to the 2026-12-21 validation results.
