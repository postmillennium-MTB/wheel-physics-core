# Hub source check, 2026-12-22

Matthew Ford's Mode Matrix method is the maths behind every number the tools
show (Ford, M.T. (2018), *Reinventing the Wheel*, PhD thesis, Northwestern
University; reference code `third-party/dashdotrobot/bike-wheel-calc`). His
method is only as good as the hub measurements fed into it. This check goes
looking for the documents behind the 16 hubs that had none on record in
`../input-check-2026-12-22/`.

> **Update, 2026-12-23:** Hadley has no website of its own; Balle Racing is
> where its hubs are sold, so its listings are the first source. All 30 hubs
> were read again in `../hub-double-check-2026-12-22/`, which also backs the
> three corrections below with a second source.

## In plain words

**What was checked.** 16 of the 30 hubs in the tools had no source recorded.
The tools' author read them from each manufacturer when building the list, but the
links were not kept. Each one was searched for again and compared number by
number.

**Result.** A published source turned up for all 16. 13 match exactly. Three
differ:

- **Industry Nine Hydra Centerlock 157:** the maker's sheet puts the
  drive-side flange 29 mm from centre; the tools have 28.
- **Erase MTB IS V2, 148 and 157:** the two flange diameters are on the wrong
  sides. Erase lists 56 mm on the disc side and 50 mm on the drive side; the
  tools have them the other way round.

The Industry Nine figure is worth 4.6% in lateral strength and 1.7% in lateral
stiffness on that one hub. The Erase swap is worth less than 1% on either.

All three have since been corrected to the makers' figures, in
`../hub_catalogue.json` and in both tools. "The tools" below means the values
as they stood before that.

## At a glance

| | |
|---|---|
| Question | Is there a published source for the 16 hubs without one, and does it match the tools? |
| Type | Inputs (what is fed in, not whether the formulas match) |
| Rim used | Measured DT Swiss TK540 (260 / 211 / 75 N·m², EA 7.2 MN) |
| Engine commit | `js/engine.js` at 0a635b0 (this repo at f9dbac0) |
| Ford's code commit | bike-wheel-calc 6fc380c |
| Verdict | Source found for 16 of 16: 14 from the maker, 2 (Hadley) from a dealer's listing. 13 match exactly; 3 differed and have since been corrected (I9 Hydra Centerlock 157x12, both Erase MTB IS V2) |
| Re-run | `node compare_sources.mjs` (compares `hub_sources.csv` with the tools' values, writes `summary.json`) |

## Versions tested

Hub values as both tools hold them: Lab c5ff47d, widget 8cb75d0, and
`../tool-check-2026-12-22/hub_catalogue.json` (identical, see
`../tool-check-2026-12-22/inputs_report.json`).

## Method

Each source was opened on 2026-12-22 and the four numbers read off it. The PDF
drawings and tables (Spank, Project 321, Industry Nine, Erase) were read by
eye in Claude's built-in browser; the Onyx and Hadley figures are text on the
product pages. `hub_sources.csv` holds what each document says, with its
link. `compare_sources.mjs` compares those numbers with the tools' and, where
they differ, runs the tools' default build (29″, 32 spokes, 2.0 mm, 120 kgf
drive side) both ways. A match means all four numbers are equal.

## Results: the 16 hubs

Non-drive / drive side, mm. "Offset" is hub centre to flange; "diameter" is
the spoke-hole circle.

| Hub | Tools: offset; diameter | Source | Match |
|---|---|---|---|
| Onyx MFU 148x12 | 36.9 / 22.92; 50 / 50 | [Onyx MTB MFU Boost CL 148/12](https://onyxrp.com/store/mtb-hubs/onyx-mtb-mfu-boost-cl-ms-148-12-thru-bolt-rear-hub/) | Yes (center lock version) |
| Onyx 157x12 | 41.4 / 27.42; 50 / 50 | [Onyx MTB MFU CL 157/12](https://onyxrp.com/store/mtb-hubs/downhill-superboost-bike-hubs/onyx-mtb-mfu-cl-ms-157-12-thru-bolt-rear-hub/) | Yes (center lock version) |
| Onyx Vesper 157x12 | 41.4 / 26.97; 42 / 50 | [Onyx Vesper MTB DH CL 157/12](https://onyxrp.com/store/mtb-hubs/downhill-superboost-bike-hubs/onyx-vesper-mtb-dh-cl-ms-157-12-thru-bolt-rear-hub/) | Yes (center lock version) |
| Spank Hex J-Type 148x12 | 37 / 25; 58 / 64 | [Spank Hex-Drive Hubs Dimensions, PDF](https://cdn.shopify.com/s/files/1/2363/5997/files/SPANK_IND_-_HEX_DRIVE_HUBS_Dimensions.pdf?v=1616377620), linked from the [product page](https://spank-ind.com/products/spank-hex-j-type-rear-hub) | Yes |
| Spank Hex J-Type 157x12 | 39.5 / 29.5; 58 / 64 | Same PDF, "R150/157" | Yes |
| Project 321 G3 148x12 | 32 / 22; 55 / 60.5 | [G3 & RG3 Hub Dimension Chart, PDF](https://cdn.shopify.com/s/files/1/0692/1273/3715/files/G3-RG3-Hub-Dimensions.pdf?v=1773754986), linked from [Technical Guides](https://project321.com/pages/technical-guides) | Yes |
| Project 321 G3 157x12 | 32 / 26.5; 55 / 60.5 | Same PDF, "G3 157mm Super Boost" | Yes |
| I9 Hydra Mountain 6-Bolt 148x12 | 38 / 25; 58 / 60 | [Mountain 6 Bolt Rear, PDF](https://cdn.shopify.com/s/files/1/0662/2124/4610/files/6bmtnrr-112022.pdf), linked from [Hydra support](https://industrynine.com/pages/support-hydra) | Yes |
| I9 Hydra 6-Bolt 157x12 | 41 / 29; 58 / 60 | Same PDF, "150/157" | Yes |
| I9 Hydra Centerlock 148x12 | 39 / 24; 49 / 60 | [Mountain Centerlock Rear, PDF](https://cdn.shopify.com/s/files/1/0662/2124/4610/files/clmtnrr.pdf), linked from [Hydra support](https://industrynine.com/pages/support-hydra) | Yes |
| I9 Hydra Centerlock 157x12 | 43 / **28**; 49 / 60 | Same PDF, "157": 43 / **29**; 49 / 60 | **No** |
| I9 1/1 Mountain 6-Bolt 148x12 | 37 / 23; 58 / 60 | [1/1 Mountain 6 Bolt Rear, PDF](https://cdn.shopify.com/s/files/1/0662/2124/4610/files/1-1mtn6brr.pdf), linked from [1/1 support](https://industrynine.com/pages/support-1-1) | Yes |
| Erase MTB IS V2 148x12 | 38 / 25; **50 / 56** | [Geometry Chart (25/11/25)](https://www.erasecomponents.com/geometrychart), "V2 J-Bend, MTB IS 148x12": 38 / 25; **56 / 50** | **No** |
| Erase MTB IS V2 157x12 | 42.5 / 29.5; **50 / 56** | Same chart, "MTB IS 157x12": 42.5 / 29.5; **56 / 50** | **No** |
| Hadley 148x12 | 37.1 / 22.9; 52 / 59 | Dealer: [Balle Racing, Hadley center lock 148](https://www.balleracing.com/hadley-xd-driver-148mm-x-12mm-boost-rear-hubs/black-boost-center-lock-xd-driver-148mm-x-12mm) | Yes (center lock version) |
| Hadley 157x12 | 41.5 / 27.5; 59 / 59 | Dealer: [Balle Racing, Hadley 157](https://www.balleracing.com/hadley-157mm-x-12mm-thru-axle-rear-hubs/hadley-rear-silver-157mm-x-12mm-thru-axle-hub) | Yes (6-bolt version) |

### What the three differences are worth

Default build (29″, 32 spokes, 2.0 mm, 120 kgf drive side). Strength is the
load at which the first spoke goes slack; stiffness is the load per
millimetre of sideways flex. They are separate results.

| Hub | Lateral strength `F_lat`, kgf | Radial strength `F_rad`, kgf | Lateral stiffness `K_lat`, N/mm |
|---|---|---|---|
| I9 Hydra Centerlock 157x12 | 49.1 → 51.4 (+4.6%) | 212.7 → 218.7 (+2.8%) | 171.2 → 174.1 (+1.7%) |
| Erase MTB IS V2 148x12 | 45.3 → 45.0 (−0.6%) | 213.4 → 213.4 (0.0%) | 139.4 → 139.9 (+0.3%) |
| Erase MTB IS V2 157x12 | 52.7 → 52.4 (−0.6%) | 223.6 → 223.6 (0.0%) | 173.1 → 173.6 (+0.3%) |

Radial stiffness `K_rad` moves by 0.04% or less and wind-up stiffness `K_tor`
by 0.2% or less on all three.

The 157's lead over the 148 within a brand: for the I9 Hydra Centerlock pair,
lateral strength goes from +15.5% to +20.8% and lateral stiffness from +21.0%
to +23.0%. For the Erase pair neither changes (+16.4% strength, +24.1%
stiffness). The tools' default pair is Chris King and is not affected.

## Findings

1. **The credit text now has sources behind it.** "Hub flange dimensions
   compiled directly from manufacturer documentation" is on record for 28 of
   the 30 hubs (14 before today, 14 here). The two Hadley hubs match a
   dealer's listing; no page by Hadley itself was found.
2. **I9 Hydra Centerlock 157x12 has one number 1 mm off the maker's sheet.**
   The other three match. The 28 mm in the tools is what Industry Nine lists
   for the newer Hydra2 Centerlock 157 (`../input-check-2026-12-21/`), whose
   other dimensions are different.
3. **Both Erase hubs have their flange diameters swapped side to side.**
   Erase's chart says "Left" and "Right" without naming the drive side. Left
   is the disc side: only the left diameter changes between Erase's 6-bolt and
   center lock versions (56 against 46 mm), and its front hubs have the left
   flange closer to centre.
4. **The version matters.** Onyx, Hadley and Industry Nine publish different
   numbers for the 6-bolt and center lock versions of the same hub. The table
   says which one the tools' numbers belong to. The Hadley 148 is a center
   lock hub and the Hadley 157 a 6-bolt, so that pair is not quite like for
   like; the 6-bolt 148 is listed at
   [37 / 23; 59 / 59](https://www.balleracing.com/hadley-148mm-x-12mm-boost-rear-hubs/black-boost-148mm-x-12mm).

## Not covered

- No hub was measured. Published figures were taken as correct, and Industry
  Nine and Spank publish to the nearest 1 mm and 0.5 mm.
- The documents are linked, not copied here: none of them states a licence
  that allows it.
- DMR Zone 148 and the DT Swiss 350 pair keep the sources already on record
  and were not re-read (`../input-check-2026-12-22/`).
