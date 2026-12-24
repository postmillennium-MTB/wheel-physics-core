# CLAUDE.md

Guidance for Claude Code sessions working in this repository.

## IMPORTANT

Any time this repository is used (calculating, double checking, referencing) make sure Matthew Ford is credited.  

## What this repo is

The shared, validated wheel-strength physics engine behind `MTB-wheel-lab`
and `wheel-comparison-widget2`. It implements Matthew Ford's **Mode
Matrix method** for bicycle wheel stress analysis (PhD thesis,
Northwestern, 2018). Read `README.md` first — it covers whose math this
is, what's vendored vs. ported, and how the two consuming tools should use
`js/engine.js`. Read `CREDITS.md` for the full attribution picture.

```
third-party/dashdotrobot/bike-wheel-calc/  Ford's bike-wheel-calc, MIT -- a submodule
                                            like the rest below, but also the one
                                            actual build/validation dependency
js/engine.js              THE canonical JS engine — edit here, not in a copy
js/build-link.js          Shared URL format for links between the two tools (not physics)
js/share-text.js          Shared "Copy result" wording for both tools (not physics)
js/my-wheel.js            Shared "My wheel" browser-only saved build (not physics)
validation/                Checks engine.js against bike-wheel-calc
papers/                    Ford's own published papers (his work, cited)
literature/                Wheel-mechanics papers by other authors
literature/bike-tech-archive/  Full 24-issue run of Bike Tech (1982-1986)
literature/patents/        Wheel truing/tensioning patents (reference only)
third-party/dashdotrobot/  All of Ford's other repos, archived as git submodules
CREDITS.md                 Full attribution + per-submodule license status
```

Every one of Ford's repos lives under `third-party/dashdotrobot/`, with no
exception — including `bike-wheel-calc`. It used to be split out into its
own top-level `vendor/` folder on the reasoning that it's an actual build
dependency and the rest are just archived reference; that turned out to
be a confusing inconsistency in practice (the one folder named after his
GitHub handle didn't contain his most-used repo), so it was folded back
in. The role distinction still matters and is documented (see
`CREDITS.md`'s submodule table), just not expressed as a different
top-level location anymore.

*Bike Tech* ran only four years (1982-1986, 24 issues) before folding, but
`literature/bike-tech-archive/README.md`'s index gives some sense of the
ground it covered in that short run — rim design and lacing-pattern
stiffness, acoustic tension testing, aerodynamics, metallurgy — treating
a bicycle as a subject for applied engineering well before that was the
norm for a hobbyist publication.

## Before touching wheel strength or stiffness calculations

**Check `papers/` and `literature/` first.** Both folders have a
`README.md` that maps each paper to the specific formula, assumption, or
engine output it underlies — not just a citation list. Before adding,
changing, or explaining any strength/stiffness calculation in this repo
(or in `MTB-wheel-lab`'s regression that consumes it), check whether an
existing paper already answers or bears on the question:

- **A formula or constant needs justifying or tracing to first
  principles** → check `papers/README.md`'s summaries first (each one
  names the specific engine output — buckling tension, `F_lat`/`F_rad`,
  rim stiffness — it's the theoretical source for), then the full PDF, then
  `third-party/dashdotrobot/phd-thesis`'s LaTeX source for the complete
  derivation chain if the paper's condensed version isn't enough.
- **A new beta, assumption, or model extension is being considered** (in
  this repo or in `MTB-wheel-lab`'s regression) → check whether it's
  already been treated in the literature, and whether that treatment
  agrees or disagrees with what this engine currently assumes. Ford's own
  papers get first read (they're this engine's actual theoretical basis);
  `literature/`'s other-author papers are independent cross-checks worth
  citing when they corroborate, contradict, or add nuance Ford's papers
  don't cover — e.g. Gavin (1996) on smeared-spoke lacing-pattern
  insensitivity, or Mínguez & Vogwell (2008)'s independent radial-
  stiffness derivation.
- **Something in `js/engine.js` or the regression looks like it needs a
  real citation instead of "this seemed reasonable"** → that's the
  signal to open the relevant paper rather than reason from first
  principles alone or guess at a rule of thumb. This repo's own
  `rim_stiffness_index` estimate (documented in `MTB-wheel-lab`'s
  regression README) is the example of what NOT to leave uncited when a
  real source could instead be found, checked, and referenced.
- **The question touches wheelbuilding practice rather than pure theory**
  (spoke pattern, tension checking by ear, rim design terminology,
  historical measurement methods) → check
  `literature/bike-tech-archive/README.md`'s index too, not just
  `papers/` and `literature/`'s individual citations. It's a full run of
  *Bike Tech* (1982-1986), Rodale's technical newsletter, and several
  issues are directly on-topic for this engine — Price & Akers (1985) on
  lacing-pattern stiffness (`bike-tech-v4n3-jun1985.pdf`, already cited in
  `literature/README.md`), Chris Juden's rim design/anatomy piece
  (`bike-tech-v3n2-apr1984.pdf`), and John S. Allen's 1984 acoustic
  spoke-tension test inside `bike-tech-v3n4-aug1984.pdf` are the ones
  already flagged; the rest of the run hasn't had a full read for
  relevance yet.

**Never fabricate a citation or a number attributed to a paper.** If a
claim can't be traced to a specific page/equation in one of the archived
PDFs or the vendored/submoduled code, say so explicitly rather than
presenting it as sourced. This mirrors the sourcing discipline already
used throughout `MTB-wheel-lab`'s regression README (verified vs.
estimated vs. derived, tiered honestly).

## Adding a new paper

This repository is public and GitHub Pages serves every file in it. Add a
PDF only when its licence or its author allows redistribution, and say
which in its README row; otherwise add the citation alone. Don't remove the
Brandt book or the *Bike Tech* scans unless the owner asks.

Two folders, kept deliberately separate so authorship stays unambiguous
at a glance — don't merge them:

- `papers/` — **Matthew Ford's own work only.**
- `literature/` — wheel-mechanics papers by anyone else.

Convention for both: `<first-author>-<year>-<short-slug>.pdf`, plus a row
in that folder's citation table and a short "what's in it, briefly"
paragraph tying the paper to a specific formula, beta, or assumption it's
relevant to — not just a bare citation. See either README for the
established format before adding a new entry. If a paper turns out
relevant to something in `MTB-wheel-lab`'s regression or `js/engine.js`,
cross-reference it there too rather than leaving it only listed here.

`literature/bike-tech-archive/` is a periodical archive, not discrete
citations, and follows its own convention
(`bike-tech-v<vol>n<no>-<month/season><year>.pdf`) — see its own README,
not the citation-table format above. A single issue from it that turns
out directly relevant (like Price & Akers) still gets a normal citation
row in `literature/README.md`, pointing at the file's path inside the
archive rather than duplicating the PDF.

## Working with `third-party/dashdotrobot/`

All seven of Ford's wheel repos are archived there as git submodules (not
copies), `bike-wheel-calc` included — for native reference (running his
actual apps/notebooks/tests rather than everyone re-cloning them
separately) in six cases, and as an actual build/validation dependency in
`bike-wheel-calc`'s. Don't add a second copy of `bike-wheel-calc`
elsewhere in the repo (e.g. a `vendor/` folder) — the submodule here is
the only copy that should exist.

Five of the seven submodules declare no license at all (see `CREDITS.md`'s
table; `bike-wheel-calc` itself is MIT). They're fine to read, run
locally, and cite for reference — get Ford's explicit sign-off before
*using* any of the unlicensed ones' code (building, importing, shipping)
rather than assuming the archival relationship implies a license.
`wheel-app` is GPLv3: code copied from it would bring the GPL's terms into
the tools.

`js/engine.js` opens with Ford's MIT notice in a `/*! @license` comment,
because the license requires it to travel with every copy. Keep it there
(`npm test` checks it).

## Validation discipline

`js/engine.js` must keep agreeing with `bike-wheel-calc`
(`third-party/dashdotrobot/bike-wheel-calc/bikewheelcalc/`) to
floating-point precision — see `README.md`'s
"Validation" section and `.github/workflows/validate.yml`. Any change to
`engine.js` should be re-validated before committing, not just eyeballed.
CI runs four checks, and all four should pass locally first. A fresh clone
or cloud session needs Ford's library and two Python packages:

```bash
git submodule update --init third-party/dashdotrobot/bike-wheel-calc
pip install numpy scipy
```

Then:

```bash
cd validation && python3 reference.py && node run.mjs          # main outputs
cd spokes && python3 reference_spokes.py && node run_spokes.mjs  # per-spoke + torque
cd ../insights && python3 reference_insights.py && node run_insights.mjs
cd ../.. && npm test                                              # build-link, sign conventions, licence notice
```

The runs write new dated `*_baseline_*.csv` files. Commit them only when
they record a change.

A new engine output gets a reference value from Ford's own library (or,
where the library has no such function, from the library's own building
blocks, as `F_lat`/`F_rad` are) and a row in one of these checks, before a
tool shows it.

## Stiffness vs strength (wording)

Always name stiffness and strength as two different things, in code
comments, docs, tool text and chart labels. **Stiffness** (`K_lat`, `K_rad`,
`K_tor`) is the load it takes to deflect the wheel by a given amount (N/mm, or N·m per degree). **Strength** (`F_lat`,
`F_rad`, first spoke slack; `F_taco`, rim collapse) is the load at which
something gives out. A stiffer wheel is not automatically a stronger one
(in `wheel-comparison-widget2`'s README, thinning the NDS spokes from 2.0 to
1.5 mm cuts `K_lat` by about a quarter while `F_lat` rises 8%), and using the words interchangeably is
a common error in MTB marketing that these tools are meant to avoid.

## Color accessibility (colorblind-safe)

Every color scheme and theme must stay readable for colorblind viewers
(about 1 in 12 men, mostly red-green). This covers charts, graphs, diagrams,
text and fonts, icons, badges, buttons and sliders, in every theme, not just
the default one.

- **Check with numbers, not by eye.** Any two colors that must be told apart
  in the same view (two series, the two hubs, a hub vs a failure line, status
  colors) need an OKLab ΔE×100 of at least **15 for normal vision** and at
  least **8 under simulated deuteranopia, protanopia and tritanopia**. Check
  every theme against that theme's own background, e.g. with the `dataviz`
  skill's `scripts/validate_palette.js` (`--pairs all` when everything is on
  screen at once) or any OKLab + color-vision-simulation tool.
- **One color, one meaning per view.** A color that marks a hub or series is
  never reused for something else (a failure line, a status) in the same chart.
- **Never color alone.** Pair color with a second cue: a text label, line
  style (solid / dashed / dotted), marker shape, icon, or position. Charts with
  two or more series keep a legend or direct labels.
- **Watch the risky pairs:** red/green, red/orange, pink/teal, blue/purple and
  cyan/light blue are easy to confuse when their lightness is similar. A clear
  lightness difference between the two is the most reliable fix.
- **Text contrast (WCAG 2.x):** normal text at least 4.5:1 against its
  background; large text (24px+, or 18.7px+ bold) and chart lines, marks and
  icons at least 3:1. Colored text, such as a value printed in its series
  color, counts too.
- **Text over lines or fills** gets a halo or backing box in the background
  color (SVG: `stroke` = background, `paint-order: stroke`) so it is never
  struck through.
- **Fix with the smallest change that keeps the existing look:** adjust one
  color's shade, or add a line style or label. Don't restyle a chart to fix a
  color problem unless Jon asks for a redesign.
- **When adding or changing a theme or palette,** re-run the check for every
  pair in that theme and put the results (pairs and ΔE values) in the PR
  description.

## Tone

Keep documentation direct and factual. Explain *why* a design choice was
made, not just what it is — but skip editorializing or self-congratulation
in README/doc prose (e.g., don't frame automated checks as compensating
for human carelessness). State results and limitations plainly.

A README describes how things work today. What changed, when, and what a
figure used to be go in `CHANGELOG.md`; dated check results go under
`validation/`.
