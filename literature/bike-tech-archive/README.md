# Bike Tech index

*Bike Tech: Bicycling Magazine's Newsletter for the Technical Enthusiast*,
published by Rodale Press, Emmaus, PA. A complete run: the 1982 pilot
issue plus all 5 volumes through the newsletter's last issue (Winter
1986) — 24 issues total. Scanned and hosted by
[bulgier.net](http://bulgier.net/pics/bike/Articles/Bike_Tech/) (scanning
credited there to Truls Erik Johnsen), which keeps one folder per volume,
plus the pilot issue.

The scans are not stored in this repository: it is public, and no
permission to redistribute them is recorded. This page is the index only.

This is a full periodical run, not a set of discrete academic citations —
kept separate from the individually-cited papers in `papers/` and the rest
of `literature/` for that reason. If an article turns out directly
relevant to something in this engine or `MTB-wheel-lab`'s regression, cite
it properly in the relevant README rather than leaving the reference only
here (see "Directly wheel-relevant issues" below for the ones already
worth that treatment).

## Full index

| Issue | Date | Lead article | Author(s) |
|---|---|---|---|
| pilot | 1982 (pilot) | The Ultimate Titanium Frame? As Stiff as Steel at Half the Weight | Fred DeLong, Craig Miller |
| v1n1 | June 1982 | A Frame for Rigidity | Crispin Mount Miller |
| v1n2 | Aug 1982 | The Metallurgy of Brazing, Part 1 | Mario Emiliani |
| v1n3 | Oct 1982 | Special Report: The View from Japan | Gary Fisher |
| v1n4 | Dec 1982 | Testing for Aerodynamic Drag: A New Method | Crispin Mount Miller |
| v2n1 | Feb 1983 | Special HPV Section: Streamlined Human-Powered Vehicle Aerodynamics | Crispin Mount Miller |
| v2n2 | Apr 1983 | The Metallurgy of Brazing, Part 4: The Effect of Temperature on Steels | Mario Emiliani |
| v2n3 | June 1983 | Ergonomics: The Optimum Pedaling Rate | Han Kroon |
| v2n4 | Aug 1983 | In the Lab: Designing Chainwheels to Optimize the Human Engine | Shimpei Ohgima |
| v2n5 | Oct 1983 | Special Report: "Heat-Treated" Rims — Are They Worth the Money? | *(staff/uncredited)* |
| v2n6 | Dec 1983 | Test Results: The Royal Wheel — How Much Faster? | Fiete Engel |
| v3n1 | Feb 1984 | Can Surface Finish Affect the Strength of Your Frame? Particle Blasting, Part II | Mario Emiliani |
| v3n2 | Apr 1984 | Design Criteria: The Aluminum Rim: Design and Function | Chris Juden |
| v3n3 | June 1984 | Mathematical Analysis: The Effect of Winds on a Bicyclist's Speed | Osman Isvan |
| v3n4 | Aug 1984 | Aerodynamics: The True Hour Record Holder... Is Bracke! (also: "Spoke Drag," Glen Brown; "A Musical Test for Correct Spoke Tension," John S. Allen) | Claude Genzling |
| v3n5 | Oct 1984 | Who Will Win the DuPont Prize? Drag vs. Power at 65 Mi/hr | Douglas J. Malewicki |
| v4n1 | Feb 1985 | Shop Talk: Why Do Cranks Break? Back to the Drawing Board | John Forester |
| v4n2 | Apr 1985 | Biomechanics of Shifting Performance: Design of the Shimano New Dura-Ace Shifting System | Shigeo Okajima |
| v4n3 | June 1985 | **Stiffness Characteristics of Bicycle Wheels** | Dan Price, Arthur Akers |
| v4n4 | Fall 1985 | The Next Unfair Advantage: The Browning Bicycle Transmission | Angel Rodriguez |
| v4n5 | Winter 1985 | Mechanics of Braking Performance, Part I: Design of the Shimano New Dura-Ace Braking System | Shigeo Okajima |
| v5n1 | Spring 1986 | Molded Composites: The Next Step in Frame Design? | *Bike Tech* Editors |
| v5n3 | Fall 1986 | Human-Powered Utility Vehicles: Trucks and Trailers of the Cycling World | Jan VanderTuin |
| v5n4 | Winter 1986 | Fundamentals of the New Training | Peter Van Handel, Ph.D. |

Vol. 5, No. 2 does not appear in the source archive — either never
scanned or never published; the run otherwise looks complete (pilot issue
through Vol. 5 No. 4, Winter 1986, its last issue).

Titles/authors above were read directly off each issue's cover/table of
contents, not inferred from filenames — the filenames on the original
scans didn't reliably correspond to these (e.g. Vol. 1 numbered its files
`1_1`-`1_4`, Vol. 3 onward switched to `vol_3_1` etc.). Read from
moderate-resolution cover scans, not OCR'd or independently verified word
for word — a title in this table caught one transcription error already
(Vol. 3 No. 4's title was initially misread; fixed after re-checking at
higher resolution). Treat the index as a reliable *finding aid*, but
re-check the scan itself before formally citing a title or author from
here. The "Lead article" column is also only the cover headline for most
issues — several issues carry other wheel-relevant pieces inside that
wouldn't show up from the cover alone (Vol. 3 No. 4 above is one example);
worth a full table-of-contents pass if this archive gets used for
anything beyond casual reading.

## Directly wheel-relevant issues

- **Vol. 4 No. 3 (June 1985) — "Stiffness Characteristics of Bicycle
  Wheels," Dan Price & Arthur Akers.** This is the paper cited widely in
  the wheel-mechanics literature (Gavin 1996 compares against it
  directly). Cite as: Price, D. and Akers, A. (1985). "Stiffness Characteristics of Bicycle Wheels."
  *Bike Tech*, 4(3), Rodale Press, Emmaus, PA. Cross-referenced from the
  main `literature/README.md` citation table.
- **Vol. 3 No. 2 (April 1984) — "The Aluminum Rim: Design and Function,"
  Chris Juden.** Rim cross-section anatomy and design terminology
  (flange, bead seat, well, brake track, stagger) directly relevant to
  how `MTB-wheel-lab`'s rim catalogue and `rim_stiffness_index` estimate
  describe rim geometry.
- **Vol. 2 No. 5 (October 1983) — "Heat-Treated Rims — Are They Worth the
  Money?"** Uncredited/staff piece; worth a read if the regression ever
  adds a rim heat-treatment or alloy-temper beta.
- **Vol. 3 No. 4 (August 1984) — "A Musical Test for Correct Spoke
  Tension," John S. Allen** (Shop Talk section, not the cover article).
  An acoustic tension-check method predating Ford's 2018 acoustic
  rim-stiffness paper by over 30 years — worth reading alongside
  `papers/ford-peng-balogun-2018-acoustic-modal-testing.pdf` for how the
  same basic idea (pluck it, listen to the pitch) was already established
  practice for individual spoke tension long before it was formalized for
  whole-rim stiffness. Same issue's "Spoke Drag" (Glen Brown) looks at
  wheel choice's effect on aerodynamic drag.

## Adding a missing issue

If Vol. 5 No. 2 (or anything else) turns up, add a row to the index in
volume/issue order, and read the actual cover/TOC for the title and author
rather than guessing from the source filename. Add the row only, not the
scan.
