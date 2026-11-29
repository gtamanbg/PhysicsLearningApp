# Physics Workbench

A private, interactive learning site for one adult learner: three connected physics tracks — **High-School Physics**, **Physics for Electrician Training** (preparatory) and **First-Year College Physics** — plus a **Mathematics Workshop** that can be used on its own or entered from the “Mathematics for this lesson” box of any lesson, with automatic return to the same place.

- **Hosted (private):** https://claude.ai/artifact/G8YwGkscMEB5yrG7NSQNF2 — a claude.ai Artifact that only its owner can open (requires signing in to claude.ai). Nobody else can open it unless the owner shares it from the page’s Share menu.
- **Local:** see below. Works offline except for the optional Google Fonts (system fonts are used instead).

Current release: 97 learner-ready physics lessons (39 high-school, 27 electrician, 31 college — all three tracks complete), 18 maths units (the complete Mathematics Workshop), 72 interactive simulators, the full curriculum map (one item still planned and clearly marked: the Bulgarian-rules section, to be built only from documents you supply), the national electrician standard (ДОС 071302) mapped as a general syllabus, a bilingual EN/BG glossary of 434 terms, a formula reference with validity conditions, spaced review, a starting diagnostic, notes, bookmarks, a difficulties notebook, syllabus mapping for your electrician course, and versioned export/import.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:5173/. For the production build:

```bash
npm run build
```

```bash
npm run preview
```

Then open http://localhost:4173/. Locally, progress is kept in the browser’s localStorage only; use **My data → Export** for backups.

## Checks

```bash
npm run check
```

This runs the TypeScript typecheck, the content validator (prerequisite cycles and links, required lesson sections, exercise data incl. 300 seeds of every parameterised item, unit consistency, TeX, figure/glossary references), and the unit tests (independent numerical fixtures). End-to-end browser tests (needs a build first; uses the Playwright Chromium in this environment):

```bash
npm run build && npm run e2e
```

## Publish / update the hosted copy

```bash
npm run build:artifact
```

This writes `dist-artifact/physics-workbench.html` (a single 1.2 MB page with all JS, CSS and KaTeX fonts inlined). It is published with Claude’s Artifact tool to the same URL, with capabilities `db` (rules: read/write owner only), `user` and `downloads`.

## Answer input

- Decimal comma or point: `2,5 A` = `2.5 A`. A comma is always a decimal separator (`1,234` means 1.234), and the app shows how it read your number. Mixing `.` and `,` in one number is rejected as ambiguous. Thousands may be grouped with spaces in threes: `7 200 000 J`.
- Scientific notation: `3e8`, `3×10^8`, `1,6e-19`.
- Units: SI symbols, case-sensitive, with prefixes (`mA`, `kΩ`/`kohm`, `kWh`, `km/h`, `m/s^2` or `m/s²`, `mm2`), and Bulgarian Cyrillic symbols (`м/с`, `кВт·ч`, `Ом`, `мА`). Equivalent units are accepted (7,2 MJ for 2 kWh). Speeds may be given in `rpm`, `min^-1` or `об/мин`; reactive power in `var`/`kvar`.

## Project layout

```
src/content/      curriculum data (typed): lessons/, math/, curriculum.ts (map, routes), glossary, formulas, sources, diagnostic
src/models/       pure physics/maths models (kinematics, forces, circuits solver, two-source network, instruments, conductors, fault board, energy chains and load profiles, magnetic fields and induction, start/stop control logic, RL circuits, transformers and transmission, a one-day grid balance, single- and three-phase supply with phasors and broken-neutral voltages, rotating fields and motors, earthing-system fault loops, capacitors, impedance, power factor and complex phasors, fault levels, batteries, EV charging and PV, AC, protection scenarios)
src/grading/      number + unit parsing, dimensional analysis, numeric/multi-step/MCQ grading, cautious diagnosis
src/progress/     data model, mastery rules, spaced review
src/storage/      persistence (localStorage + claude.ai per-user db), validation, export/import, merge
src/app/          router, state actions, rule-based recommendations, app shell
src/ui/           components (safe markup renderer, exercises), figures (SVG), interactives, pages
scripts/          validate-content.ts, build-artifact.mjs, gen-curriculum.ts, gen-sources.ts (regenerates CONTENT_SOURCES.md)
tests/unit/       Vitest: grading, models with independent fixtures, progress/storage/content consistency
tests/e2e/        Playwright acceptance script + results.json + screenshots
```

See **CURRICULUM.md**, **CONTENT_SOURCES.md**, **TEST_REPORT.md** and **PROJECT_HANDOVER.md**.

## Important limits

Simulations and calculations only. This site is not an electrical qualification and does not authorise anyone to work on electrical installations. It has not been reviewed by a qualified human educator or electrician. Track A’s alignment with the Bulgarian school curricula is provisional (the МОН site refused automated access); Track B is mapped to the national electrician standard ДОС 071302, covering only its physics. Voltage-drop and conductor calculations are illustrative and are not a cable-selection method.
