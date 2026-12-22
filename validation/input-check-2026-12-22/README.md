# Input check, 2026-12-22

Matthew Ford's Mode Matrix method is the maths behind every number the tools
show (Ford, M.T. (2018), *Reinventing the Wheel*, PhD thesis, Northwestern
University; reference code `third-party/dashdotrobot/bike-wheel-calc`). The
formula checks of the same day (`../tool-check-2026-12-22/`,
`../independent-check-2026-12-22/`) cannot say whether the numbers fed in are
right. This one repeats `../input-check-2026-12-21/` and, with a real browser
available this time, reads the sources that check could not open.

> **Update, later the same day:** sources were then found for all 16 hubs
> listed below as having none. See `../hub-source-check-2026-12-22/`.

## In plain words

**What was checked.** Where each number the tools feed into the calculation
comes from: the rim's stiffness, the rim size, the spokes and each hub's
measurements.

**Result.** Every input that has a recorded source and could be opened today
matches it. That now includes Ford's own table for the rim, the rim radius
(read from his simulator's code), and Chris King's page for the default 157
hub, corrected yesterday. The open gap is the same as before: 16 of the 30
hubs have no manufacturer document on record that matches them, so their
measurements cannot be confirmed. The credit text on both sites, new today,
says hub flange dimensions are "compiled directly from manufacturer
documentation"; for those 16 hubs that is not on record.

## At a glance

| | |
|---|---|
| Question | Does each input the tools feed the engine still match its source, and can the ones left unread on 2026-12-21 be read? |
| Type | Inputs (what is fed in, not whether the formulas match) |
| Rim used | Measured DT Swiss TK540 (260 / 211 / 75 N·m², EA 7.2 MN) |
| Engine commit | `js/engine.js` at 0a635b0 (this repo at e25e6da) |
| Ford's code commit | bike-wheel-calc 6fc380c; bicyclewheel.info page scripts as served 2026-12-22 |
| Verdict | Pass for everything with a source that could be opened: rim stiffness and mass, rim radius, all four ERDs, 11 hubs. Not re-read: 3 hubs (DT Swiss 350 pair, DMR Zone 148). No matching document on record: 16 hubs. |
| Re-run | Read by hand; `../tool-check-2026-12-22/extract_tools.mjs` confirms both tools and this repo hold the same values |

## Versions tested

The live tools as listed in `../tool-check-2026-12-22/`. Both tools and
`../hub_catalogue.json` hold the same 30 hubs, rim and ERDs
(`../tool-check-2026-12-22/inputs_report.json`).

## Method

Each source page was opened on 2026-12-22 and the value read off it. Pages
that fill themselves in by script, PDFs without text and tables published as
pictures were read in Claude's built-in browser.

## Results: rim, spokes, wheel size

| Input | Value in the tools | Source | Read today |
|---|---|---|---|
| Rim EI_lat / EI_rad / GJ | 260 / 211 / 75 N·m² | Ford's [rim stiffness library](https://bicyclewheel.info/rim-stiffness/), DT Swiss TK540 row; method in Ford, Peng & Balogun 2018 (`papers/`) | **Yes, match** (not readable on 2026-12-21): "DT Swiss TK540, 700C/29er (622), 550, 211, 260, 75" for mass, radial, lateral, torsional. Ford measured ten other rims in the same table. |
| Rim mass, for EA | 550 g | Same row | **Yes, match** |
| Rim EA | 7.2 MN | Ford's wheel-app formula (see 2026-12-21) | Not repeated. His simulator's script uses the same formula at a 306 mm radius, which gives 7.31 MN; EA from 5 to 8 MN moves every output under 0.7% (`../input-check-2026-11-10/`). |
| Rim radius | ERD/2 + 3.5 mm = 306 mm at 29″ | Ford's simulator script, `js/wheel-app.js`: radius = bead-seat diameter / 2 − 5 mm, so 622 / 2 − 5 = 306 mm | **Yes, match at 29″** (known before only from the simulator's output). At other sizes the tools use each size's ERD: 272.5 mm at 26″ (his rule: 559 / 2 − 5 = 274.5) and 287 mm at 27.5″ (584 / 2 − 5 = 287). |
| Spoke Young's modulus | 210 GPa | Ford's simulator constants, "Steel" (also wheel-app `helpers.py`) | Yes, match |
| ERD 26″ | 538 mm | [DT Swiss FR 560](https://www.dtswiss.com/en/components/rims-mtb/free-ride/fr-560) | **Yes, match**: "Reference diameter ERD 538 mm". The 2026-12-21 note that the page no longer lists it was wrong; the figure sits in a table that a plain page fetch can miss. |
| ERD 27.5″ / 29″ | 567 / 605 mm | [Tenet Coven AL](https://www.ridetenet.com/products/coven-al-rim) | Yes, match |
| ERD 32″ | 649 mm | [Reserve 30\|XC](https://reservewheels.com/products/30-xc) | Yes, match |

## Results: hubs

Flange offsets and spoke-circle diameters, non-drive / drive side, mm.

| Hub | Tools: offset; diameter | Source, read today | Match |
|---|---|---|---|
| CK Centerlock 148x12 | 36.3 / 24; 57.4 / 57.4 | [chrisking.com](https://chrisking.com/products/boost-centerlock-rear) | Yes |
| CK Centerlock 157x12 | 42.6 / 28.6; 57.4 / 57.4 | [chrisking.com](https://chrisking.com/products/superboost-centerlock-rear) | Yes (corrected 2026-12-21) |
| Hope Pro5 6-Bolt 148x12 | 35 / 22.6; 57 / 59 | Hope *Pro5 PCD, J-Bend* [PDF](https://www.hopetech.com/webtop/modules/_repository/1/documents/Pro5_PCD_J_Bend_2025.pdf), "PRO5 Rear 148 6 Bolt" | Yes |
| Hope Pro5 6-Bolt 157x12 | 39.6 / 27; 57 / 59 | Same PDF, "PRO5 Rear 157 SB 6 Bolt" | Yes |
| KOM Xeno 148x12 | 30.5 / 23.5; 46 / 46 | KOM 2023v8.0 [PDF](https://a57737a1-faee-44f3-9d3e-369eef96078a.filesusr.com/ugd/f3b2d6_b44b975756194f24bea35c5b5da6b68a.pdf?index=true) | Yes |
| KOM Xeno 157x12 | 35 / 28; 46 / 46 | Same PDF, "Super Boost 157mm" | Yes |
| OneUp 148x12 | 38 / 23; 52 / 48 | [oneupcomponents.com](https://www.oneupcomponents.com/products/rear-hub) | Yes |
| OneUp 157x12 | 35 / 26; 52.5 / 48 | [oneupcomponents.com](https://www.oneupcomponents.com/products/rear-hub-157x12) | Yes |
| DMR Zone Centerlock 157x12 | 41 / 25; 56 / 56 | [dmrbikes.com](https://dmrbikes.com/products/dmr-zone-super-boost-rear-hub) | Yes |
| e*thirteen Sidekick 148x12 | 38 / 21; 60 / 60 | [ethirteen support](https://support.ethirteen.com/hc/en-us/articles/29875435477787-Sidekick-Hub-Dimensions-for-Wheelbuilding), "Sidekick Rear MTB Hub V2 148X12" | Yes |
| e*thirteen Sidekick Pro 157x12 | 42.5 / 25.5; 60 / 60 | Same table, "Sidekick Pro Rear MTB Hub V2 157X12" | Yes |
| DMR Zone Centerlock 148x12 | 38 / 21; 56 / 56 | DMR product page (no link recorded; the page a search finds did not load) | Not re-read |
| DT Swiss 350 6-Bolt 148x12, 157x12 | 36.6 / 23.3, 41.1 / 27.9 | DT Swiss spoke calculator (interactive) | Not re-read |
| I9 Hydra Centerlock 148x12, 157x12 | 39 / 24, 43 / 28 | Only the newer Hydra2 sheet is known, 1 mm different on the non-drive side (2026-12-21) | No matching document |
| Onyx (3), Spank (2), Project 321 (2), I9 Hydra 6-Bolt (2), I9 1/1 (1), Hadley (2), Erase (2) | see `../hub_catalogue.json` | None on record | 14 hubs, unconfirmed |

## Findings

1. **No input was found to be wrong.** Three sources that could not be read
   on 2026-12-21 (Ford's rim table, the Hope PDF, the e*thirteen table) and
   the FR 560's ERD now have been, and match.
2. **16 of 30 hubs have no matching document on record,** as before. A 1 mm
   error in a flange offset moves lateral strength 3-4%
   (`../input-check-2026-11-10/`), more than every formula difference in
   these checks put together, and Chris King's correction moved the default
   strength lead from 19.6% to 15.0%. These hubs are the largest remaining
   uncertainty in the tools' numbers.
3. **The new credit text goes further than the record.** Both sites' footers
   say "Hub flange dimensions compiled directly from manufacturer
   documentation", while the Lab's HUB SPECS tab says "source file not
   recorded" for the same 16 hubs. Either the documents or the sentence could
   be brought into line; nothing was changed here.

## Not covered

- No hub was measured; manufacturer pages were taken as correct.
- The 14 hubs with no document were not searched for.
- One rim and one ERD stand in for every wheel of a size; how much that
  matters is in `../input-check-2026-11-10/`.
