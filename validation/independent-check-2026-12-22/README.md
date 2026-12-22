# Independent check, 2026-12-22

Every other check here compares the tools with Matthew Ford's own code
(Ford, M.T. (2018), *Reinventing the Wheel*, PhD thesis, Northwestern
University). The strength and stiffness maths is his; if his method or
library had a mistake, those checks would all still pass. This one works the
same wheels out a second way, without his code or his method, and compares.

## In plain words

**What was checked.** Ford's method describes the bent rim as a sum of 24
smooth waves. This check instead builds the wheel in software from short
straight pieces, the way engineers model a bridge or a building frame: the
rim is several hundred small beams joined in a ring, each spoke is a rod
pinned at both ends. It then pushes on the rim and reads off how far the rim
moves (**stiffness**) and when the first spoke goes slack (**strength**).

**Result.** The two methods agree on all 380 test wheels. For lateral
strength and lateral stiffness, the two figures the sites lead with, the
largest gap is 0.02%, far too small to change a printed number by more than
its last digit. When Ford's method is run with 96 waves instead of 24 the
strength and stiffness gaps shrink to about 0.01% or less, which is what should
happen when two correct methods describe the same wheel.

**One small thing found in Ford's library.** In the part that works out the
rim's *buckling* tension, it swaps the drive-side and non-drive-side spoke
tensions in one minor term. The effect on the buckling tension is at most a
quarter of one percent. It does not touch strength or stiffness, and nothing
on the sites needs to change.

## At a glance

| | |
|---|---|
| Question | Does a calculation that shares no code and no method with Ford's give the same strength and stiffness? |
| Type | Strength model and stiffness model (the maths itself, same inputs on both sides) |
| Rim used | Measured DT Swiss TK540 (260 / 211 / 75 N·m², EA 7.2 MN), scaled 0.6-1.6x in the 200 random builds; R = ERD/2 + 3.5 mm |
| Engine commit | `js/engine.js` at 0a635b0 (this repo at e25e6da) |
| Ford's code commit | bike-wheel-calc 6fc380c (used only in `tc_side_check.py`) |
| Verdict | Pass: 380/380 builds within 1% on every output. Worst gap at the tools' 24 modes: lateral strength 0.018%, radial strength 0.27%, lateral stiffness 0.020%, radial stiffness 0.73%, buckling tension 0.22%. |
| Re-run | See "Method" |

## Versions tested

The engine is the one both live tools carry (`../tool-check-2026-12-22/`).
Builds: the 180 grid and 200 random wheels of that check (30 hubs, all four
wheel sizes, 28/32/36 spokes, 80-125 kgf, 1.5-2.0 mm spokes).

## Method

`frame_wheel.py` is a finite-element frame: 16 straight Euler-Bernoulli beam
elements per spoke gap (448 to 576 around the rim), six movements per joint,
textbook 12x12 element matrices, spokes as pinned bars. It keeps the engine's
assumptions so the answers are comparable: rigid hub, spokes meeting the rim
at its centroid, 3-cross lacing, 210 GPa spokes, spoke tension stiffening the
wheel, and the rim's hoop compression softening it sideways.

- **Strength** (`F_lat`, `F_rad`): individual spokes; a unit load at each of
  the first four spokes; the smallest load that brings any spoke to zero.
- **Stiffness** (`K_lat`, `K_rad`): the way the tools define it, each side's
  spokes spread evenly round the rim, with sideways and up-down movement not
  linked.
- **Buckling tension** (`T_c`): individual spokes; the smallest average
  tension at which the wheel has no resistance left.

`engine_cases.mjs` runs `js/engine.js` on the same builds with 24 modes (what
the tools use) and with 96. `compare_frame.py` compares.

Pass rule: every output within 1% at 24 modes. The rule was set after a trial
on the two default hubs. Rounding-level agreement is not expected between two
different descriptions of a rim; the sharper test is whether the gap closes
as modes are added.

```
for k in 0 1 2 3; do node engine_cases.mjs <work>/cases.json <work>/eng_$k.json $k 4 & done; wait
python3 compare_frame.py <work>/eng_ frame_vs_engine_380_builds.csv summary.json
python3 tc_side_check.py <work>/cases.json tc_side_check.json
```

`<work>/cases.json` comes from `../tool-check-2026-12-22/make_cases.mjs`.
Needs numpy and scipy; about 30 seconds in all.

## Results

Largest gap over 380 builds, percent (`summary.json`; average in brackets):

| Output | Engine at 24 modes (the tools) | Engine at 96 modes |
|---|---|---|
| Tension balance | 0.000 | 0.000 |
| F_lat, lateral **strength** | 0.018 (0.006) | 0.0008 (0.0003) |
| F_rad, radial **strength** | 0.27 (0.11) | 0.003 (0.001) |
| K_lat, lateral **stiffness** | 0.020 (0.011) | 0.0015 (0.001) |
| K_rad, radial **stiffness** | 0.73 (0.46) | 0.011 (0.007) |
| T_c, buckling tension | 0.22 (0.04) | 0.24 (0.06), see below |

The default build (29″, 32 spokes, 120 kgf):

| | CK 148, frame | CK 148, engine | CK 157, frame | CK 157, engine |
|---|---|---|---|---|
| F_lat, strength (kgf) | 43.926 | 43.924 | 50.505 | 50.503 |
| F_rad, strength (kgf) | 213.4 | 213.7 | 217.4 | 217.6 |
| K_lat, stiffness (N/mm) | 130.17 | 130.18 | 172.16 | 172.18 |
| K_rad, stiffness (N/mm) | 5230 | 5257 | 5207 | 5233 |
| T_c (kgf) | 316.2 | 316.2 | 402.9 | 403.0 |

The radial figures need more modes because a point load straight down bends
the rim over a shorter length than a sideways one. 24 modes is Ford's own
setting (`wheel-app`, `SIM_OPTS_NMODES`).

## Findings

1. **Strength and stiffness are calculated correctly.** `F_lat` and `F_rad`
   matter most here: Ford's library has no strength function, so until now
   they had been checked only against a version built from his library's
   parts.
2. **T_c did not close at 96 modes, and the reason is in the library.**
   `mode_matrix.py` line 167 (and `calc_kbar_geom`, `bicycle_wheel.py` line
   410) shares the average tension between the two sides in proportion to each
   spoke's *own* sideways angle. The library's `apply_tension`, and the
   physics, use the *other* side's angle: the flatter drive side carries the
   higher tension. The library's own description of the term, "K_spk =
   K_spk_matl + T_avg*K_spk_geom", fails by 18-57% as written and holds to
   1e-10% with the sides exchanged (`tc_side_check.py`, 380 builds). Making the
   same exchange in the frame brings it to within 0.003% of the 96-mode engine
   (tried on 32 of the builds). The effect is small because spoke tension is a minor part of the
   buckling sum: `T_c` would move by -0.04% to +0.24%. `js/engine.js` copies
   the library here on purpose, so it carries the same difference. `T_c` feeds
   the buckling margin and the taco estimate, not `F_lat`, `F_rad`, `K_lat` or
   `K_rad`.
3. **The stiffness figures leave out side-to-side coupling; the strength
   figures include it.** On a dished wheel a sideways push also moves the rim
   slightly up or down. Ford's `calc_lat_stiff` ignores this by default and
   the tools follow it. Counting it lowers `K_lat` by 3.0% (CK 148) and 2.6%
   (CK 157), 0.6-5.6% across the 30 hubs at the default setup, and the
   default stiffness lead becomes 32.7% instead of 32.3%. It is a modelling
   choice, stated here so the figures are not read as exact.

## Not covered

- A mistake in an assumption both methods share: a rigid hub, spokes meeting
  the rim at its centroid, a rim with no spoke-hole or joint weakness, no
  tire, and spokes that stay straight and elastic. Only a measured wheel
  could test those.
- Anything after the first spoke goes slack.
- Per-spoke tension changes, torque and wind-up stiffness (see `../spokes/`
  and `../insights/`, against Ford's code).
- The inputs: see `../input-check-2026-12-22/`.
