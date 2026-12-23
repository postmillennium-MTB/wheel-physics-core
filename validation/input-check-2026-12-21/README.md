# Input check, 2026-12-21

Matthew Ford's Mode Matrix method is the math behind every number the tools
show (Ford, M.T. (2018), *Reinventing the Wheel*, PhD thesis, Northwestern
University; reference code `third-party/dashdotrobot/bike-wheel-calc`). A
formulas check (`../tool-check-2026-12-21/`) shows the tools reproduce
Ford's code for the same inputs; it cannot say whether the inputs are
right. This check traces every input constant the tools feed the engine to
a source, repeating `../input-check-2026-11-10/` and, this time, reading
the hub dimensions against manufacturer pages where they could be reached.

> **Update, 2026-12-23:** the tools moved to the product page's figures after
> this check, and have since moved back to 28.8 / 40.3. Chris King's own Gen 4
> manual gives those, and so do four shops and a hub chart. See
> `../hub-double-check-2026-12-22/`.

## In plain words

**What was checked.** Where every number fed into the calculation comes
from: the rim's stiffness, the rim size (ERD), the spoke material, and
each hub's flange measurements.

**Result.** The rim, spoke and model settings all trace to Ford's own
published work or code, and three of the four rim sizes were re-confirmed
on the manufacturer's page today. One hub measurement does not match its
maker's page: Chris King's own page for the CK Centerlock 157x12 lists the
non-drive flange 42.6 mm from the hub centre and the drive flange 28.6 mm;
the tools use 40.3 and 28.8. This hub is half of the default comparison on
both pages. With Chris King's figures the default build's 157 lead in
lateral strength would be about 15% instead of 20%, and its lead in
lateral stiffness about 32% instead of 24%. The tools have not been
changed; that is Jon's decision. 14 of the 30 hubs still have no
manufacturer document on record.

## At a glance

| | |
|---|---|
| Question | Where does each input the tools feed the engine come from, and does each still match its source today? |
| Type | Inputs (what is fed in, not whether the formulas match) |
| Rim used | Measured DT Swiss TK540 (260 / 211 / 75 N·m², EA 7.2 MN) |
| Engine commit | `js/engine.js` at 4aff90a (this repo at 775a301) |
| Ford's code commit | bike-wheel-calc 6fc380c; wheel-app de409eb |
| Verdict | Finding: one hub (CK Centerlock 157x12) differs from its maker's published dimensions by 2.3 mm on the non-drive flange; with the published figures the default pair's strength lead goes from 19.6% to 15.0%. Rim, spoke and model settings trace to Ford. ERDs re-confirmed for 27.5″, 29″ and 32″; the 26″ source page no longer shows the figure (a retailer listing still gives 538 mm). 14 hubs have no source document. |
| Re-run | `node hub_doc_check.mjs ../../js/engine.js ../tool-check-2026-12-21/hub_catalogue.json` (engine runs only; the source pages are read by hand) |

## Inputs, and where each comes from

"Checked today" means the source was opened on 2026-12-21 and the value
read off it.

| Input | Value in the tools | Source | Checked today |
|---|---|---|---|
| Rim EI_lat / EI_rad / GJ | 260 / 211 / 75 N·m² | Ford, Peng & Balogun 2018 (`papers/ford-peng-balogun-2018-acoustic-modal-testing.pdf`), TK540 row of Ford's [rim stiffness library](https://bicyclewheel.info/rim-stiffness/), recorded 2026-11-10 | No: the library's table is filled in by script and its rows did not load in the fetch. Unchanged in all three code bases. |
| Rim mass, for EA | 550 g | Ford's rim stiffness library (as recorded 2026-11-10) | Not re-read (same reason). A retailer guide ([Vital MTB](https://www.vitalmtb.com/product/guide/Rims,47/DT-Swiss/TK-540-Rim,9340)) lists 540 g. |
| Rim EA | 7.2 MN | Ford's wheel-app formula, `main.py` lines 175-178: area = mass / (2π·r·ρ), with alloy E 69 GPa and ρ 2700 kg/m³ (`helpers.py` line 55) and r = 0.311 m (`helpers.py` line 44, 622 mm) | Yes: recomputed 7.193 MN. At 540 g it would be 7.06 MN; EA from 5 to 8 MN moves every output under 0.7% (`../input-check-2026-11-10/sensitivity.csv`). |
| Spoke Young's modulus | 210 GPa | Ford's stainless preset, wheel-app `helpers.py` line 119 | Yes |
| Mode count | 24 | Ford's `SIM_OPTS_NMODES`, wheel-app `helpers.py` line 31 | Yes |
| Rim radius from ERD | ERD/2 + 3.5 mm (306 mm at 29″) | The radius Ford's live simulator uses for a 622 rim, read from its output in `../simulator-check-2026-11-11/`; Ford's thesis wheel uses 304 mm (Ford 2018, Appendix B, Table B.1) | No: the simulator page does not state the radius in text, and its API takes the radius as an input (`bike-wheel-api/bikewheelapi.py` line 272). |
| ERD 26″ | 538 mm | DT Swiss FR 560 26″ | Partly: DT Swiss's [FR 560 page](https://www.dtswiss.com/en/components/rims-mtb/free-ride/fr-560) no longer lists an ERD. A retailer listing ([bike-components](https://www.bike-components.com/en-eu/p/fr-560-disc-26-rim-74592)) gives 538 mm. |
| ERD 27.5″ / 29″ | 567 / 605 mm | [Tenet Coven AL](https://www.ridetenet.com/products/coven-al-rim) | Yes: "ERD: 567 mm (27.5) / 605 mm (29)" |
| ERD 32″ | 649 mm | [Reserve 30\|XC](https://reservewheels.com/products/30-xc) | Yes: "32" ERD 649mm" (and "29" ERD 599mm", the second 29″ figure the main README cites) |
| Spoke diameter | 2.0 mm DS and NDS | A default, not a measurement | n/a |
| Spoke count | 32 | A default (menu 28/32/36) | n/a |
| DS spoke tension | 120 kgf | A user setting. The widget README cites one 32″ rim spec (Nextie Alpha 32, 110-130 kgf). | n/a |
| Lacing | 3-cross | Ford's `lace_cross`, as in the validation setup | Yes (unchanged) |
| Hub flange offsets and diameters | per hub, 30 hubs | See next section | Partly |

`../tool-check-2026-12-21/inputs_report.json` confirms the Lab, the widget
and this repo's catalogue hold the same 30 hubs, rim and ERDs. Their hub
dimensions also match the 2026-11-04 hub spec sheet value for value (0 of
30 differ).

## Hub dimensions against manufacturer documents

| Status | Hubs | Notes |
|---|---|---|
| Match a manufacturer document | 13 | The 12 recorded in the Lab's `HUB_SOURCES` (KOM 2, Hope 2, DT Swiss 2, DMR 2, OneUp 2, e*thirteen 2), plus CK Centerlock 148x12, newly found: [chrisking.com](https://chrisking.com/products/boost-centerlock-rear) lists flange 57.4 mm, DS 24 mm, NDS 36.3 mm, as the tools use. Re-read today: OneUp 148 and 157 and DMR Zone 157 product pages, exact match. Not re-read: the Hope PDF (host blocked from this session), the e*thirteen article (table did not load), the KOM PDF, the DT calculator and the DMR 148 page. |
| Differ from the maker's page | 1 | CK Centerlock 157x12. [chrisking.com](https://chrisking.com/products/superboost-centerlock-rear): flange 57.4 mm, DS 28.6 mm, NDS 42.6 mm. Tools: 57.4, 28.8, 40.3. The tools' source was never recorded, so it is not known whether they came from an older hub revision or an error. |
| Only a different model's document found | 2 | I9 Hydra Centerlock 148x12 and 157x12. Industry Nine's [Hydra2 CL rear sheet](https://www.industrynine.com/documents/hydra2_cl_rear.pdf) gives NDS 38 / 42 mm, DS 24 / 28 mm, flanges 62 DS / 48 NDS mm; the tools have NDS 39 / 43, DS 24 / 28, flanges 60 / 49. Whether the catalogue entries are the original Hydra or the Hydra2 is not recorded. |
| No document found | 14 | Onyx (3), Spank (2), Project 321 (2), I9 Hydra 6-Bolt (2), I9 1/1 (1), Hadley (2), Erase (2). Not searched for in this check. |

### What the differences are worth

`hub_doc_check.mjs` runs the default build (29″, 32H, 2.0 mm, 120 kgf DS)
with each set of dimensions (`hub_doc_check_2026-12-21.json`):

| Hub | Dimensions | F_lat (strength) | K_lat (stiffness) | Tension balance |
|---|---|---|---|---|
| CK Centerlock 157x12 | tools (28.8 / 40.3) | 52.5 kgf | 161.8 N/mm | 71.8 |
| CK Centerlock 157x12 | chrisking.com (28.6 / 42.6) | 50.5 kgf | 172.2 N/mm | 67.5 |
| I9 Hydra Centerlock 148x12 | tools / Hydra2 sheet | 42.5 / 43.2 kgf (+1.5%) | 141.5 / 136.9 N/mm | |
| I9 Hydra Centerlock 157x12 | tools / Hydra2 sheet | 49.1 / 49.8 kgf (+1.4%) | 171.2 / 166.4 N/mm | |

For the default CK pair (148 at 43.9 kgf, 130.2 N/mm):

| | Tools today | With chrisking.com 157 figures |
|---|---|---|
| 157 lead in lateral strength (F_lat) | +19.6% | +15.0% |
| 157 lead in lateral stiffness (K_lat) | +24.3% | +32.3% |

The published figures move the 157's flanges further apart but put more of
the spread on the non-drive side, so the wheel gets stiffer while the
tension balance drops (71.8 → 67.5) and the first spoke goes slack sooner:
stiffness and strength move in opposite directions. The 157 would still be
the stronger hub of the pair.

## Findings

1. **CK Centerlock 157x12 does not match Chris King's published
   dimensions.** It is half of the default build on both tools and is
   quoted in the same-brand 157 vs 148 table. Changing it is a data
   decision for Jon; nothing was changed here.
2. Rim, spoke modulus, mode count and EA formula trace to Ford's own code
   and paper. The rim mass (550 g library vs 540 g retailer) changes
   nothing visible.
3. ERDs for 27.5″, 29″ and 32″ re-confirmed verbatim. The 26″ figure's
   cited page no longer shows an ERD; the main README's source link could
   point to a page that still shows 538 mm.
4. 14 hubs still have no source document, the same gap noted on
   2026-11-10 (then 18). A 1 mm offset error moves F_lat 3-4%
   (`../input-check-2026-11-10/`); CK 157's 2.3 mm moved it 4%.

## Not checked

- No hub was measured; manufacturer pages were taken as correct.
- The 14 hubs with no document were not searched for.
- Ford's rim stiffness library rows, and the simulator's 306 mm radius,
  were not re-read (both are filled in by script on his site).
- Hope, e*thirteen, KOM, DT Swiss and DMR 148 documents were not re-read.

## Follow-up, 2026-12-21

Jon chose to move the CK Centerlock 157x12 to Chris King's published
figures (DS 28.6, NDS 42.6 mm). `validation/hub_catalogue.json` now
carries them, the core checks were re-run on it (new baselines
`validation_baseline_2026-12-21.csv` and
`spokes/spokes_baseline_2026-12-21.csv`, all rows pass, worst 1.68e-10%),
and the Lab, the widget and the site's Lab copy take the same values in
their own pull requests. The tool-check in `../tool-check-2026-12-21/`
records the tools as they were before this change.
