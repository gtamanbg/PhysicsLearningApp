# Curriculum

Three connected physics tracks and a shared Mathematics Workshop, organised **track → module → lesson → activity**. Every module, lesson, maths unit and exercise has a stable identifier (lowercase, hyphenated). Exercise records in your progress data store the node id, exercise id and content version, so curriculum improvements do not erase learning history.

## What is delivered in this release

| Track | Learner-ready lessons |
|---|---|
| A High-School Physics | `hs-measurement` Measurement, quantities and SI units · `hs-speed-graphs` Position, speed, velocity and x–t graphs · `hs-acceleration` Acceleration and v–t graphs · `hs-forces` Forces, Newton’s laws and free-body diagrams · `hs-work-energy-power` Work, energy and power · `hs-electrical-quantities` Charge, current, voltage and resistance (shared with Track B) |
| B Physics for Electrician Training | `el-ohms-law-power` Ohm’s law, its limits, and power · `el-series-parallel` Series and parallel circuits with simulated measurements · `el-ac-rms` AC: frequency, amplitude, phase and RMS · `el-protection` Protective principles with simulated faults |
| C First-Year College Physics | `col-calculus-motion` Motion with calculus · `col-variable-force-work` Work done by a position-dependent force |
| M Mathematics Workshop | `math-arithmetic`, `math-fractions-ratios`, `math-powers`, `math-units`, `math-proportionality`, `math-rearranging`, `math-graphs-slope`, `math-geometry`, `math-trig`, `math-vectors`, `math-sine`, `math-derivatives`, `math-integrals` (13 units) |

Every delivered lesson has: objectives; required and optional prerequisites; a **Mathematics for this lesson** box (exact skills, why they matter, links that remember your place); an opening question; a substantial explanation with equations whose symbols, units and conditions are stated; labelled diagrams and/or an interactive model; at least two worked examples in a fixed structure (situation → known → model → diagram → relationships → rearrangement → substitution with units → result → interpretation → check → common mistakes; later examples are “faded” so you try the last steps first); 6–7 varied practice items (concept, numerical with units, graph/diagram reading, prediction, multi-step, explanation with a self-check rubric, parameterised items); a review; connections to other tracks; and lesson-level sources. Electrical lessons also end with a scope statement separating universal physics, simplified calculations, jurisdiction-dependent rules and supervised-only tasks.

Every maths unit has an explanation, at least one meaningful visual, at least one worked example, 4–6 practice items with feedback and hints, and a 3–5 item readiness check that lets you skip the unit with evidence.

Interactive simulators (12): unit-conversion explorer; motion lab (velocity / acceleration / calculus modes); free-body-diagram lab; vector-components lab; proportionality explorer; energy meter; Ohm’s-law explorer (resistor and illustrative lamp); series/parallel circuit lab with simulated meters, faults and meter-misuse demonstrations; sine/RMS visualiser (formula and independent numerical RMS); protective-device fault scenarios; secant→tangent lab; accumulation (Riemann-sum) lab. All ask for a prediction before showing the outcome, have Reset, use native keyboard-operable controls, and state their model assumptions. The motion lab has Play/Pause and respects reduced-motion settings.

## Content states (explicit criteria)

- **planned**: title, place in the map, summary and prerequisites only; no body; excluded from all completion counts.
- **draft**: written, but not yet passing the automated checks.
- **source-checked**: passes the structural validator (`npm run validate`), its numbers are checked by independent unit-test fixtures, and it was written against the cited references.
- **learner-ready**: source-checked, and its visuals and interactives render and pass the end-to-end tests.

None of these states means review by a qualified human educator or electrician; that has not happened. Note also that the cited references could not be opened from the build environment (see CONTENT_SOURCES.md), so “written against the cited references” means written from knowledge of those editions, not checked line by line against them in this session.

## Prerequisite graph

Prerequisites are explicit (`required` vs `optional`) and validated to be acyclic over both kinds of edge. Written items never have a *planned* item as a required prerequisite. Prerequisites produce **warnings, never locks**: you can continue past a warning, and the app remembers that you chose to. Maths units are prerequisites of physics lessons where their skills are genuinely used; a short readiness check or a deliberate “skip with warning” clears the warning.

## Routes

- **High-school path**: the school sequence with maths refreshers placed just before first use.
- **Electrician-preparation route**: only what electrical work needs — numbers, units, proportionality, rearranging, electrical quantities, Ohm’s law, circuits, geometry/trig/sine for AC, then protection — without first finishing motion and forces.
- **Calculus-based college path**: derivatives and integrals, then the college mechanics lessons.

## Cross-track connections

Each lesson lists foundation / application / extension / parallel links (e.g. `hs-electrical-quantities` → `el-ohms-law-power` → planned `el-conductor-resistance`; `hs-acceleration` → `col-calculus-motion`). Transferable knowledge is recorded by these links only. Mastering one lesson never marks a connected lesson as mastered.

## Alignment statements

- **Track A** is “broadly high-school level”. Bulgarian curriculum alignment is **provisional**: the Ministry of Education and Science (МОН) documents could not be inspected from the build environment, so no grade assignments, official outcomes, examination coverage or compliance are claimed.
- **Track B** is **preparatory**, not matched to any qualification. The *Syllabus mapping* page lets you enter your actual course topics and link them to lessons; the planned `el-regulations-bg` item is reserved for jurisdiction-specific material built only from documents you provide or that are verified.
- **Track C** represents a typical introductory university sequence, not any particular university’s first year. Modern physics is an optional extension module. Complex-number phasors are optional in Track B and come after `math-complex` in Track C.

## Full map (generated from the content data)

The complete map with every id, status and prerequisite is in [`docs/curriculum-map.generated.md`](docs/curriculum-map.generated.md) (regenerate with `npx tsx scripts/gen-curriculum.ts > docs/curriculum-map.generated.md`). The same map is browsable in the app under *Curriculum map*.
