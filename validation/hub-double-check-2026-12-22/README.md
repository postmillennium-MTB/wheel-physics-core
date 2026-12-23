# Hub double check, 2026-12-22

Matthew Ford's Mode Matrix method is the maths behind every number the tools
show (Ford, M.T. (2018), *Reinventing the Wheel*, PhD thesis, Northwestern
University; reference code `third-party/dashdotrobot/bike-wheel-calc`). This
check is about the hub measurements fed into it. It reads all 30 hubs again
after the corrections in `../hub-source-check-2026-12-22/` went live, and
looks for a second source for each.

## In plain words

**What was checked.** The four measurements of every hub, read off the live
Lab and the live comparison widget, against the maker's own page or drawing.
Then a second place that publishes the same hub: a hub chart, a spoke
calculator or a shop.

**Result.** The two tools agree with each other on all 30 hubs, and with the
first source on all 27 that could be opened. A second source agrees on 22
hubs, 17 of them on all four measurements and 5 on the flange diameters only.
Seven hubs have no second source. Two entries needed a decision:

- **Chris King 157:** Chris King publishes two different sets of figures. Its
  product page, used here since 2026-12-21, says 28.6 mm drive side and
  42.6 mm non-drive side. Its Gen 4 manual says 28.8 and 40.3, and so do four
  shops and a hub chart. The tools' author chose the manual's figures.
- **DT Swiss 350 148:** the entry was the version made before 2021, while the
  157 beside it is the 2021 one. The 148 now uses the 2021 figures too. The
  effect is under half a percent.

## At a glance

| | |
|---|---|
| Question | Do all 30 hubs still match their sources, and does a second source agree? |
| Type | Inputs (what is fed in, not whether the formulas match) |
| Rim used | Measured DT Swiss TK540 (260 / 211 / 75 N·m², EA 7.2 MN) |
| Engine commit | `js/engine.js` at 0a635b0 (this repo at 14e91ab) |
| Ford's code commit | bike-wheel-calc 6fc380c |
| Verdict | Lab = widget on 30 of 30. First source read again for 27, all match. Second source: 17 match on all four figures, 5 on diameters, 1 disagrees (Chris King 157), 7 not found. Two entries changed: CK Centerlock 157x12 and DT Swiss 350 6-Bolt 148x12 |
| Re-run | `node compare_readings.mjs` (compares `live_values.json` with `readings.csv`, writes `summary.json`) |

## Versions tested

The live pages on 2026-12-22 after that day's corrections were published: Lab
4e72e88 (served by the site at 28f1c43) and widget 0a934a6.
`live_values.json` holds the values as read off both pages, before the two
changes below.

## Method

Every first source was opened again in Claude's built-in browser and its four
numbers written down fresh, not copied from the earlier check. PDFs without
text were read by eye. Second sources were then searched for by hub name and
read the same way or as page text. `readings.csv` lists every reading with its
link; `kind` is `first`, `second`, or `newer` for a later version of the same
hub. A match means the figures are equal.

Most second sources repeat what the maker published. Agreement shows that a
number was copied correctly and belongs to the right version of the hub. It is
not a separate measurement.

## Results: all 30 hubs

Non-drive / drive side, mm. "Offset" is hub centre to flange; "diameter" is
the spoke-hole circle. Values as the tools held them during the check.

| Hub | Offset; diameter | First source | Second source |
|---|---|---|---|
| CK Centerlock 148x12 | 36.3 / 24; 57.4 / 57.4 | [Chris King product page](https://chrisking.com/products/boost-centerlock-rear): match | [Chris King's Gen 4 manual, p. 22](https://cdn.shopify.com/s/files/1/2920/2114/files/Chrisking_Boost_manual_r2.pdf?v=1738712697), [Travers Bikes](https://www.traversbikes.com/spoke-calculator/hub/ck-boost-cl-r148): match |
| CK Centerlock 157x12 | 42.6 / 28.6; 57.4 / 57.4 | [Chris King product page](https://chrisking.com/products/superboost-centerlock-rear): match | **Disagrees**, see below |
| DT Swiss 350 6-Bolt 148x12 | 36.6 / 23.3; 58 / 52 | Not opened | [Velodrop (row without a year)](https://velodrop.com/resources/hubs/dt-swiss-mtb-classic-hub-dimensions/): match for the version before 2021, see below |
| DT Swiss 350 6-Bolt 157x12 | 41.1 / 27.9; 60 / 50.5 | Not opened | [Velodrop (2021+ row)](https://velodrop.com/resources/hubs/dt-swiss-mtb-classic-hub-dimensions/), [Freespoke](https://kstoerz.com/freespoke/hub/1026): match |
| DMR Zone Centerlock 148x12 | 38 / 21; 56 / 56 | Not opened | [Winstanleys Bikes](https://winstanleysbikes.co.uk/dmr-zone-rear-hub), [Tredz](https://www.tredz.co.uk/.DMR-Zone-MTB-Boost-Hubs_122777.htm), [Cycle Solutions](https://www.cyclesolutions.co.uk/components/wheels/dmr-zone-wheel-hub--rear-boost__40227): match |
| DMR Zone Centerlock 157x12 | 41 / 25; 56 / 56 | [DMR product page](https://dmrbikes.com/products/dmr-zone-super-boost-rear-hub): match | [Winstanleys Bikes](https://winstanleysbikes.co.uk/dmr-zone-rear-hub), [Tredz](https://www.tredz.co.uk/.DMR-Zone-MTB-Boost-Hubs_122777.htm): match |
| e*thirteen Sidekick 148x12 | 38 / 21; 60 / 60 | [e*thirteen support article](https://support.ethirteen.com/hc/en-us/articles/29875435477787-Sidekick-Hub-Dimensions-for-Wheelbuilding): match | [Travers Bikes](https://www.traversbikes.com/spoke-calculator/hub/e13-sidekick-r148): match |
| e*thirteen Sidekick Pro 157x12 | 42.5 / 25.5; 60 / 60 | [e*thirteen support article](https://support.ethirteen.com/hc/en-us/articles/29875435477787-Sidekick-Hub-Dimensions-for-Wheelbuilding): match | [Travers Bikes](https://www.traversbikes.com/spoke-calculator/hub/e13-sidekick-r157): match |
| Erase MTB IS V2 148x12 | 38 / 25; 56 / 50 | [Erase geometry chart PDF](https://www.erasecomponents.com/geometrychart): match | [LoamLabs](https://loamlabsusa.com/pages/wheel-component-library): diameters match |
| Erase MTB IS V2 157x12 | 42.5 / 29.5; 56 / 50 | [Erase geometry chart PDF](https://www.erasecomponents.com/geometrychart): match | [LoamLabs](https://loamlabsusa.com/pages/wheel-component-library): diameters match |
| Hadley 148x12 | 37.1 / 22.9; 52 / 59 | [Balle Racing (Hadley's retail site)](https://www.balleracing.com/hadley-148mm-x-12mm-boost-rear-hubs/silver-boost-center-lock-148mm-x-12mm-shimano-hg): match | None found |
| Hadley 157x12 | 41.5 / 27.5; 59 / 59 | [Balle Racing (Hadley's retail site)](https://www.balleracing.com/hadley-157mm-x-12mm-thru-axle-rear-hubs/hadley-rear-silver-157mm-x-12mm-thru-axle-hub): match | [Vital MTB product guide](https://www.vitalmtb.com/product/guide/rear-hubs/hadley/super-boost-157mm-x-12mm-thru-axle-48206): match |
| Hope Pro5 6-Bolt 148x12 | 35 / 22.6; 57 / 59 | [Hope Pro5 PCD J-Bend PDF](https://www.hopetech.com/webtop/modules/_repository/1/documents/Pro5_PCD_J_Bend_2025.pdf): match | [Velodrop](https://velodrop.com/resources/hubs/hope-hub-dimensions-and-flange-measurements-chart/), [Travers Bikes](https://www.traversbikes.com/spoke-calculator/hub/hope-pro5-r148-6b): match |
| Hope Pro5 6-Bolt 157x12 | 39.6 / 27; 57 / 59 | [Hope Pro5 PCD J-Bend PDF](https://www.hopetech.com/webtop/modules/_repository/1/documents/Pro5_PCD_J_Bend_2025.pdf): match | [Velodrop](https://velodrop.com/resources/hubs/hope-hub-dimensions-and-flange-measurements-chart/), [Travers Bikes](https://www.traversbikes.com/spoke-calculator/hub/hope-pro5-r157): match |
| I9 1/1 Mountain 6-Bolt 148x12 | 37 / 23; 58 / 60 | [Industry Nine PDF](https://cdn.shopify.com/s/files/1/0662/2124/4610/files/1-1mtn6brr.pdf): match | [Velodrop](https://velodrop.com/resources/hubs/industry-nine-hub-dimensions-chart-measurements-for-i9-wheels/): match |
| I9 Hydra Mountain 6-Bolt 148x12 | 38 / 25; 58 / 60 | [Industry Nine PDF](https://cdn.shopify.com/s/files/1/0662/2124/4610/files/6bmtnrr-112022.pdf): match | [Velodrop](https://velodrop.com/resources/hubs/industry-nine-hub-dimensions-chart-measurements-for-i9-wheels/): match |
| I9 Hydra 6-Bolt 157x12 | 41 / 29; 58 / 60 | [Industry Nine PDF](https://cdn.shopify.com/s/files/1/0662/2124/4610/files/6bmtnrr-112022.pdf): match | [Velodrop](https://velodrop.com/resources/hubs/industry-nine-hub-dimensions-chart-measurements-for-i9-wheels/): match |
| I9 Hydra Centerlock 148x12 | 39 / 24; 49 / 60 | [Industry Nine PDF](https://cdn.shopify.com/s/files/1/0662/2124/4610/files/clmtnrr.pdf): match | [Velodrop](https://velodrop.com/resources/hubs/industry-nine-hub-dimensions-chart-measurements-for-i9-wheels/): match |
| I9 Hydra Centerlock 157x12 | 43 / 29; 49 / 60 | [Industry Nine PDF](https://cdn.shopify.com/s/files/1/0662/2124/4610/files/clmtnrr.pdf): match | [Velodrop](https://velodrop.com/resources/hubs/industry-nine-hub-dimensions-chart-measurements-for-i9-wheels/): match |
| KOM Xeno 148x12 | 30.5 / 23.5; 46 / 46 | [KOM 2023v8.0 PDF](https://a57737a1-faee-44f3-9d3e-369eef96078a.filesusr.com/ugd/f3b2d6_b44b975756194f24bea35c5b5da6b68a.pdf?index=true): match | None found |
| KOM Xeno 157x12 | 35 / 28; 46 / 46 | [KOM 2023v8.0 PDF](https://a57737a1-faee-44f3-9d3e-369eef96078a.filesusr.com/ugd/f3b2d6_b44b975756194f24bea35c5b5da6b68a.pdf?index=true): match | None found |
| OneUp 148x12 | 38 / 23; 52 / 48 | [OneUp product page](https://www.oneupcomponents.com/products/rear-hub): match | [Velodrop](https://velodrop.com/resources/hubs/oneup-hub-dimensions-and-flange-measurements/): match |
| OneUp 157x12 | 35 / 26; 52.5 / 48 | [OneUp product page](https://www.oneupcomponents.com/products/rear-hub-157x12): match | [Steed Cycles](https://steedcycles.com/products/oneup-157mm-rear-hub): match |
| Onyx MFU 148x12 | 36.9 / 22.92; 50 / 50 | [Onyx product page](https://onyxrp.com/store/mtb-hubs/onyx-mtb-mfu-boost-cl-ms-148-12-thru-bolt-rear-hub/): match | [LoamLabs](https://loamlabsusa.com/pages/wheel-component-library): diameters match |
| Onyx 157x12 | 41.4 / 27.42; 50 / 50 | [Onyx product page](https://onyxrp.com/store/mtb-hubs/downhill-superboost-bike-hubs/onyx-mtb-mfu-cl-ms-157-12-thru-bolt-rear-hub/): match | [LoamLabs](https://loamlabsusa.com/pages/wheel-component-library): diameters match |
| Onyx Vesper 157x12 | 41.4 / 26.97; 42 / 50 | [Onyx product page](https://onyxrp.com/store/mtb-hubs/downhill-superboost-bike-hubs/onyx-vesper-mtb-dh-cl-ms-157-12-thru-bolt-rear-hub/): match | [LoamLabs](https://loamlabsusa.com/pages/wheel-component-library): diameters match |
| Project 321 G3 148x12 | 32 / 22; 55 / 60.5 | [Project 321 dimension chart PDF](https://cdn.shopify.com/s/files/1/0692/1273/3715/files/G3-RG3-Hub-Dimensions.pdf?v=1773754986): match | None found |
| Project 321 G3 157x12 | 32 / 26.5; 55 / 60.5 | [Project 321 dimension chart PDF](https://cdn.shopify.com/s/files/1/0692/1273/3715/files/G3-RG3-Hub-Dimensions.pdf?v=1773754986): match | None found |
| Spank Hex J-Type 148x12 | 37 / 25; 58 / 64 | [Spank hub dimensions PDF](https://cdn.shopify.com/s/files/1/2363/5997/files/SPANK_IND_-_HEX_DRIVE_HUBS_Dimensions.pdf?v=1616377620): match | None found |
| Spank Hex J-Type 157x12 | 39.5 / 29.5; 58 / 64 | [Spank hub dimensions PDF](https://cdn.shopify.com/s/files/1/2363/5997/files/SPANK_IND_-_HEX_DRIVE_HUBS_Dimensions.pdf?v=1616377620): match | None found |

Links for every reading are in `readings.csv`.

### Chris King 157: two figures from the same maker

| Says 28.6 DS / 42.6 NDS | Says 28.8 DS / 40.3 NDS |
|---|---|
| Chris King [Center Lock page](https://chrisking.com/products/superboost-centerlock-rear) | Chris King [Boost Gen4 Hubsets manual, p. 21](https://cdn.shopify.com/s/files/1/2920/2114/files/Chrisking_Boost_manual_r2.pdf?v=1738712697#page=21), from its [support page](https://chrisking.com/pages/support) |
| Chris King [6-bolt page](https://chrisking.com/products/superboost-6-bolt-rear) | Shops: [AVT](https://avt.bike/products/chris-king-centerlock-superboost-gen-4-rear-hub), [Steed Cycles](https://steedcycles.com/products/chris-king-super-boost-centerlock-stainless-steel-bearing-rear-hub-157x12), [LoamLabs](https://loamlabsusa.com/products/chris-king-superboost-rear-hub-centerlock-12x157mm), [RBikes](https://www.rbikes.com/product/chris-king-superboost-centerlock-rear-steel-576929-1.htm) |
| Shop: [LordGun, 6-bolt version](https://www.lordgun.com.au/chris-king-rear-superboost-6-holes-rear-hub-2) | [Velodrop hub chart](https://velodrop.com/resources/hubs/chris-king-hub-dimensions-and-flange-measurements/) |

The flange diameter is 57.4 mm in all of them.

The shape of the hub also points to the manual. Going from a 148 to a 157
moves each end of the axle out by 4.5 mm. In the other 13 pairs here the
non-drive flange moves out by 4.6 mm at most. With the product page's figure
Chris King's would move 6.3 mm; with the manual's it moves 4.0. This is a
pattern, not proof.

Every other listing found that gives figures for the Center Lock hub has the
manual's, and the only other listing with 42.6 is for the
6-bolt hub. The Center Lock page may be showing the 6-bolt hub's numbers. That
is a guess: Chris King was not asked, and no hub was measured.

Default build (29″, 32 spokes, 2.0 mm, 120 kgf drive side). Strength is the
load at which the first spoke goes slack; stiffness is the load per millimetre
of sideways flex. They are separate results, and here they move in opposite
directions.

| CK Centerlock 157x12 | Product page | Manual (now used) |
|---|---|---|
| Lateral strength `F_lat` | 50.5 kgf | 52.5 kgf |
| Radial strength `F_rad` | 217.6 kgf | 228.1 kgf |
| Lateral stiffness `K_lat` | 172.2 N/mm | 161.8 N/mm |
| Tension balance | 67.5% | 71.8% |
| Lead over the CK 148, lateral strength | +15.0% | +19.6% |
| Lead over the CK 148, lateral stiffness | +32.3% | +24.3% |

### DT Swiss 350 148: two generations of the same hub

| | Offset NDS / DS | Diameter NDS / DS |
|---|---|---|
| 148 before 2021 (in the tools until now) | 36.6 / 23.3 | 58 / 52 |
| 148 from 2021 (now used) | 36.6 / 23.4 | 60 / 50.5 |
| 157 from 2021 (already in the tools) | 41.1 / 27.9 | 60 / 50.5 |

The 2021 figures for the 148 are in Velodrop's
[chart](https://velodrop.com/resources/hubs/dt-swiss-mtb-classic-hub-dimensions/),
which lists both versions, and in
[Fair Wheel Bikes' listing](https://www.fairwheelbikes.com/dt-swiss-350-j-bend-boost-disc-rear-hub.html);
bike-components gives the same diameters for the 2021 model. The change moves
the 148 from 41.98 to 42.14 kgf in lateral strength and from 129.6 to
130.0 N/mm in lateral stiffness. The 157's lead over it goes from 18.2% to
17.8% in strength and from 25.7% to 25.3% in stiffness.

## Findings

1. **The three corrections made earlier the same day hold up.** A second
   source gives 29 mm for the I9 Hydra Centerlock 157x12 drive side and 56 /
   50 mm for the Erase V2 6-bolt flanges.
2. **The Chris King 157 now uses the manual's figures.** This reverses the
   change made after `../input-check-2026-12-21/`, which had found only the
   product page.
3. **The DT Swiss 350 pair is now one generation.**
4. **Left is the disc side in the e\*thirteen table.** Its front hub rows put
   the left flange closer to centre (22.5 against 36 mm), which is only right
   if left is the disc side. That confirms the side mapping, which was an
   assumption until now.
5. **Project 321's 157 really does keep the 148's non-drive offset.** 32 mm on
   both looked like a slip in the chart. An
   [older Project 321 sheet](https://cdn.shopify.com/s/files/1/0692/1273/3715/files/P321-hub-specifications-and-wheelbuilding-info.pdf?v=1677724148)
   for the previous hubs does the same: 34 mm on both, with the drive side
   4.5 mm wider on the 157.
6. **Hadley has no website of its own.** Balle Racing is where its hubs are
   sold, so its listings are the first source for both Hadley hubs. The pair
   still compares a Center Lock 148 with a 6-bolt 157; the 6-bolt 148 is
   listed at 37 / 23; 59 / 59, which would change the 148 by about half a
   percent.
7. **One shop has the DMR hubs mixed up.** Cycle Solutions repeats the 148's
   offsets on its 157 listing. DMR's own 157 page, Winstanleys and Tredz all
   say 41 / 25.

## Not covered

- No hub was measured. A caliper reading of a Chris King Super Boost Center
  Lock hub, or an answer from Chris King, would settle that one.
- Three first sources were not opened. DMR no longer lists the Zone 148; three
  shops agree on it. DT Swiss publishes the 350's figures in a spoke
  calculator that asks for its terms of use to be accepted first.
- No second source was found for both Spank hubs, both Project 321 hubs, both
  KOM hubs and the Hadley Center Lock 148.
- The Freespoke hub database holds more of these hubs, but its site asks
  visitors to pass a "verify you are human" check, so only stored copies of
  its pages could be read.
- The documents are linked, not copied here: none of them states a licence
  that allows it.
