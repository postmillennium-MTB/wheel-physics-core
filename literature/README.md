# Literature

Wheel-mechanics academic papers by authors other than Matthew Ford. Kept
separate from `papers/` on purpose — that folder is specifically Ford's own
work (the source of this engine's method), and mixing other authors in
would blur that at a glance. See `papers/README.md` for his papers and
`CREDITS.md` for the full attribution picture.

| File | Citation |
|---|---|
| [`brandt-1981-the-bicycle-wheel.pdf`](./brandt-1981-the-bicycle-wheel.pdf) | Brandt, J. (1981). *The Bicycle Wheel.* Avocet, Inc. Book, not a peer-reviewed paper — see the copyright note below. |
| [`gavin-1996-spoke-patterns-and-spoke-fatigue.pdf`](./gavin-1996-spoke-patterns-and-spoke-fatigue.pdf) | Gavin, H.P. (1996). "Bicycle-Wheel Spoke Patterns and Spoke Fatigue." *ASCE Journal of Engineering Mechanics*, 122(8), pp. 736-742. |
| [`minguez-vogwell-2008-analytical-model-radial-stiffness.pdf`](./minguez-vogwell-2008-analytical-model-radial-stiffness.pdf) | Mínguez, J.M., Vogwell, J. (2008). "An analytical model to study the radial stiffness and spoke load distribution in a modern racing bicycle wheel." *Proceedings of the Institution of Mechanical Engineers, Part C: Journal of Mechanical Engineering Science*, 222(4), pp. 563-576. [DOI: 10.1243/09544062JMES802](https://doi.org/10.1243/09544062jmes802). Self-archived via University of Bath's Opus repository. |
| [`bike-tech-archive/bike-tech-v4n3-jun1985.pdf`](./bike-tech-archive/bike-tech-v4n3-jun1985.pdf) | Price, D., Akers, A. (1985). "Stiffness Characteristics of Bicycle Wheels." *Bike Tech*, 4(3), pp. 1-7, Rodale Press, Emmaus, PA. Widely cited (e.g. by Gavin 1996 above); see `bike-tech-archive/README.md` for the full periodical run it came from. |
| [`bike-tech-archive/bike-tech-v3n4-aug1984.pdf`](./bike-tech-archive/bike-tech-v3n4-aug1984.pdf) | Allen, J.S. (1984). "A Musical Test for Correct Spoke Tension." *Bike Tech*, 3(4), Aug. 1984, Rodale Press. Inside the archived issue. |
| [`redfield-sutela-2012-mtb-wheel-endurance-testing.pdf`](./redfield-sutela-2012-mtb-wheel-endurance-testing.pdf) | Redfield, R.C., Sutela, C. (2012). "Mountain bike wheel endurance testing and modeling." *Procedia Engineering*, 34, pp. 658–663 (9th Conference of the International Sports Engineering Association). [DOI: 10.1016/j.proeng.2012.04.112](https://doi.org/10.1016/j.proeng.2012.04.112). U.S. government work; open access, CC BY-NC-ND. |
| [`meijaard-2007-bicycle-balance-and-steer-benchmark.pdf`](./meijaard-2007-bicycle-balance-and-steer-benchmark.pdf) | Meijaard, J.P., Papadopoulos, J.M., Ruina, A., Schwab, A.L. (2007). "Linearized dynamics equations for the balance and steer of a bicycle: a benchmark and review." Author-generated preprint, final revision 9 June 2007. Bike handling, not wheel strength; see below. |

## Copyright note on the Brandt book

Unlike the self-archived academic PDFs above (author manuscripts the
authors themselves distribute freely), *The Bicycle Wheel* is a
commercially published, still-in-print book with no author-granted
self-archiving permission. It's kept here because it's the foundational
practical/engineering text modern wheel theory builds on — Ford's own
thesis and papers cite it, and it's the common reference wheelbuilders and
researchers both work from — but its copyright status is materially
different from everything else in this repo. Treat it as internal
reference only, not something to link publicly or redistribute outside
this org.

## What's in the Brandt book, briefly

The practitioner's counterpart to the academic papers here: tension
symmetry, "stress-relieving" a new build, radial elasticity from a
wheelbuilder's rather than a theorist's perspective, spoke pattern and
lacing practice. Where a paper's formula needs grounding in *why* a
wheelbuilder does something a certain way (rather than just what the math
says), this is the reference — Ford's own thesis treats it as the
starting practical framing his theoretical work formalizes.

## What's in the Gavin paper, briefly

Strain-gauge instrumented three rear wheels with different spoke lacing
patterns (radial, cross patterns) and measured spoke strain under both
lab radial loads and actual road riding. Models the wheel as a circular
beam on a prestressed elastic foundation (the interlaced spokes smeared
into a continuous radial stiffness) — a precursor to the "smeared spoke"
treatment `wheel-physics-core` also uses (see the main README's "Model
settings": Smith-Pippard smeared spokes). Headline finding: **spoke
lacing pattern has little effect on spoke strain or fatigue life** under
radial load — the pattern matters much less than commonly assumed for
this failure mode. Cited as prior work ("Gavin [9]") in Ford's 2018
acoustic-testing paper regarding the coupling between a rim's out-of-plane
bending and torsional stiffness.

## What's in the Mínguez & Vogwell paper, briefly

An independent analytical treatment of radial stiffness and spoke-load
distribution, considering spoke pretension's effect on load distribution
and strength — a different derivation path than Ford's Mode Matrix method,
worth having as a cross-check on the radial-stiffness side rather than
taking Ford's approach as the only treatment in the literature. Not yet
compared line-by-line against `js/engine.js`'s radial-stiffness output —
if that comparison gets done, record the result here.

## What's in the Price & Akers paper, briefly

Built five otherwise-identical rear wheels (36h Normandy hi-flange hubs,
DT 15-gauge/1.8mm straight-gauge spokes, AVA aluminum 700c tubular rims,
~420g, all standardized to 136 lb/605N spoke tension) differing only in
lacing pattern — radial, 1-cross, 2-cross, 3-cross, 4-cross — and measured
torsional and lateral/radial stiffness on an MTS electro-hydraulic test
machine at Iowa State University. Per the authors: results "generally
confirm some long-standing articles of faith of the wheelbuilding trade"
but "raise certain questions about wheel stiffness that builders should
know about." Also directly compares their measured values against the
calculated predictions in two contemporary wheelbuilding books — worth
reading for anyone using this repo's rim/spoke betas who wants a second,
independently-measured (not modeled) stiffness dataset from a different
lacing-pattern angle than Gavin (1996) above.

Its torsional measurements are the measured counterpart to the engine's
wind-up stiffness, `K_tor` (Ford's `theory.calc_tor_stiff`), which the
Lab's TORSION tab shows. They have not been compared with `K_tor`: the
test wheels (36 spokes, 700c tubular rim, five lacing patterns) differ from
the engine's fixed 3-cross MTB setup, so any comparison would have to
rebuild those wheels in the engine first. If that is done, record the
result here.

## What's in the Allen article, briefly

John S. Allen treats a plucked spoke as a string: its pitch depends on the
stress in the spoke, not its gauge, so a pitch pipe can check tension. His
Table 1 gives the measured pitch for each spoke length at one stress. The
Lab's INSIGHTS tab uses that table for its spoke-pitch chart and keyboard.
It is not part of `js/engine.js`; the engine supplies only the drive- and
non-drive-side tensions the chart turns into notes.

## What's in the Redfield & Sutela paper, briefly

A model of a bump-drum endurance rig (the machine that spins a loaded
wheel against a drum with bumps on it to wear it out), checked against
data recorded during a wheel test, written at the U.S. Air Force Academy
with SRAM's Colorado Springs development centre. It is about making
accelerated durability tests repeatable, not about predicting a given
wheel's strength or stiffness, so nothing in `js/engine.js` comes from it.
It names the failure modes MTB wheel testing sees (loss of lateral
stability, spoke breakage, rim or hub cracking) and cites Gavin (1996) and
Mínguez & Vogwell (2008), both above. Relevant background for any future
fatigue or Simulation-tab work, alongside Gavin's S-N data.

## What's in the Meijaard et al. benchmark, briefly

The standard benchmark for the linearized equations of a bicycle's balance
and steering (the "Whipple" model), the equations JBike6 implements. The
wheels in it are rigid discs, so it says nothing about spokes, rim
stiffness or wheel strength, and nothing in `js/engine.js` comes from it.
It is kept because Jim Papadopoulos, a co-author here, is also Ford's
co-author on the 2016 buckling paper and 2017 radial-collapse slides in
`papers/`, and holds the wheel-truing patent below.

## Patents (`patents/`)

Patents on wheel truing and tensioning machines. They describe how wheels
are built and trued, not the wheel mechanics the engine computes, and
nothing in `js/engine.js` comes from them. Named
`<inventor>-<year>-<patent number>-<slug>.pdf`, with the year of grant or
publication.

| File | Citation |
|---|---|
| [`patents/jaumes-1970-us3507027-centering-spoked-wheels.pdf`](./patents/jaumes-1970-us3507027-centering-spoked-wheels.pdf) | Jaumes, E. US Patent 3,507,027, "Process of and machine for centering spoked wheels." Filed 26 Feb 1968, granted 21 Apr 1970. Scanned copy; the inventor's name is read from a poor scan. |
| [`patents/buckley-1986-us4585046-wheel-truing-apparatus.pdf`](./patents/buckley-1986-us4585046-wheel-truing-apparatus.pdf) | Buckley, R.E. US Patent 4,585,046 A, "Apparatus for truing a spoked wheel." Priority 24 Oct 1984, granted 29 Apr 1986. Google Patents printout. |
| [`patents/papadopoulos-1992-us5103414-method-for-trueing-spoked-wheels.pdf`](./patents/papadopoulos-1992-us5103414-method-for-trueing-spoked-wheels.pdf) | Papadopoulos, J.J.M. US Patent 5,103,414, "Method for trueing spoked wheels." Filed 23 Jan 1990, granted 7 Apr 1992. Assignee: Steel Search Foundation, Inc. Measures runout and tension all round the wheel, then uses each spoke's influence on the rim to work out every adjustment for a single-pass true. |
| [`patents/wessels-2011-wo2011084052-automated-tensioning-machine.pdf`](./patents/wessels-2011-wo2011084052-automated-tensioning-machine.pdf) | Wessels, J.J. (inventor); Holland Mechanics B.V. (applicant). WO 2011/084052 A9, "Automated tensioning machine for spoke wheels." Filed 30 Dec 2010, published 14 Jul 2011 (corrected version). |

The Papadopoulos patent's per-spoke "influence functions" are the same idea
as the engine's per-spoke tension changes (`validation/spokes/`): how much
each spoke moves the rim and the other spokes. It has not been compared
with the engine.

## Cited by the tools, no PDF here

The Wheel Strength Lab's INSIGHTS tab and ISO notes cite these. They are
not archived (books, a 1901 proceedings paper, a paid standard), so they
are listed here to keep the attribution in one place. The citations below
are copied from the Lab's INSIGHTS tab; they have not been re-checked
against the originals.

| Citation | Where it is used |
|---|---|
| Smith, B.A. (1901). "The Bicycle Wheel." *Report of the Meeting of the Australasian Association for the Advancement of Science*, 8, pp. 197–203. | Origin of the smeared-spoke idea Ford's stiffness formulas use; INSIGHTS "spokes sharing a hit" chart |
| Pippard, A.J.S., Francis, W.E. (1931). "On a Theoretical and Experimental Investigation of the Stresses in a Radially Spoked Wire Wheel under Loads Applied to the Rim." *Philosophical Magazine*, 11(69), pp. 233–285. [DOI: 10.1080/14786443109461681](https://doi.org/10.1080/14786443109461681) | Same (the "Smith–Pippard" smeared-spoke approximation) |
| Hetényi, M. (1946). *Beams on Elastic Foundation.* University of Michigan Press. | Deflection shape and affected length behind `nSP_rad` / `nSP_lat` |
| ISO 4210-7:2023, *Cycles — Safety requirements for bicycles — Part 7: Wheels and rims test methods*, §4.2 static strength test. | Text notes under the lateral-strength charts in both tools. The ISO test checks for permanent bending; `F_lat` (first spoke slack) is an earlier, elastic limit, so the two are not the same threshold |

## Adding more

Same convention as `papers/`: `<first-author>-<year>-<slug>.pdf`, plus a
citation row and a short summary above. For a new addition, commit the PDF
only when its licence or its author allows redistribution; otherwise add the
citation alone. If a paper here ends up directly
relevant to a specific assumption or beta in `MTB-wheel-lab`'s regression
or `js/engine.js`'s model, cite it there too rather than leaving it only
listed here unreferenced.
