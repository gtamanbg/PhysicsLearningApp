# Project handover

## 1. What exists

- **Hosted, private:** https://claude.ai/artifact/G8YwGkscMEB5yrG7NSQNF2 (Version 13). Private by default; only the owner of this claude.ai account can open it after signing in. Nobody else can see it unless you share it from the page’s Share menu.
- **Source:** this repository, branch `claude/laughing-brown-14q2z1`.
- **Content:** 97 learner-ready physics lessons (39 Track A, 27 Track B, 31 Track C — all complete except the Bulgarian-rules section), 18 maths units (Mathematics Workshop complete), 72 interactive simulators, a 116-item curriculum map (115 written, 1 planned), a general electrician syllabus mapping (ДОС 071302), a 434-term EN/BG glossary, 183 formulas with validity conditions, a 15-item diagnostic, and a source registry.
- **Learner features:** dashboard with rule-based recommendations and their reasons, three routes, prerequisite warnings (never locks), return-to-lesson after maths detours (survives reloads), learning vs assessment modes, four-level hints with support recorded as independent / hinted / revealed, confidence ratings, readiness checks, spaced review (Leitner boxes 1–3–7–16–35–80 days) with mixed retrieval, notes, bookmarks, difficulties notebook (manual and automatic), syllabus mapping for Track B, preferences (theme, text size, reduced motion, decimal display), export/import/reset with backups, and a “Copy question & context” button in place of an AI tutor.

## 2. Architecture

| Layer | Location | Notes |
|---|---|---|
| Content (data) | `src/content/` | Typed TS objects (`types.ts` is the schema). Lessons, maths units, map, routes, glossary, formulas, sources, diagnostic. Inline markup is a tiny safe language (`$tex$`, `**b**`, `_em_`, `{g:term|…}`, `{l:node|…}`); raw HTML from content is never rendered. |
| Models | `src/models/` | Pure functions: kinematics, block-on-surface with Coulomb friction, ohm/series/parallel, scoped series–parallel solver with open/short faults, two-source (Kirchhoff) network, meter loading/shunts/uncertainty, conductor resistance with the linear temperature model and two-wire voltage drop, a 12 V fault-finding board with six single faults, efficiency chains, Q = mcΔT heating, first-order conductor heating, 24-hour load profiles (peak, energy, load factor, coincidence), fields of conductors and conductor pairs, solenoids, F = BIL, Faraday’s law, start/stop self-holding logic, solenoid inductance and RL transients, ideal transformers and efficiency, transmission losses, capacity factor, an illustrative 24-hour grid balance with storage, three-phase phasors (line voltage, neutral current, broken-neutral star-point shift by Millman’s theorem), idealised socket readings, generator emf, synchronous speed and slip, back-emf, the rotating field of three windings, rating-plate arithmetic, TN/TT fault loops with illustrative impedances, capacitors and RC transients, reactance and series impedance, complex arithmetic and parallel impedances, AC power and power-factor correction, transformer fault levels, battery energy and C-rate, EV charging time and current, a PV I–V curve and a household PV/battery day, quadratic roots, exponential decay and logarithms, Euler’s method for decay, approach and oscillator equations, AC and numerical RMS, Riemann sums, spring work, conceptual protection scenarios; and for Track C (`hs1`–`hs5`, `col1`–`col6`): power-law fitting, 3-D vector algebra, projectiles with drag, coupled-body dynamics, banked curves, energy diagrams, collisions, rolling bodies, orbits, SHM energy, standing waves, ideal-gas processes, Maxwell distribution, entropy, superposed point-charge fields and potentials, capacitors, RC charging, cyclotron orbits, fields of currents, motional emf, solenoid inductance, series RLC resonance, mirror/lens systems, interference and diffraction intensities, Lorentz factor and relativistic energy, Planck spectrum, Compton shift and de Broglie wavelengths. |
| Grading | `src/grading/` | Number parser (decimal comma rules), table-driven unit parser with dimensions (Latin and Cyrillic), SI normalisation, tolerances, `expressIn` for conversion items, authored misconception signatures, cautious generic diagnosis, multi-step first-divergence diagnosis. No `eval` anywhere. |
| Progress | `src/progress/` | Data model v1, mastery rules, review schedule. |
| Storage | `src/storage/` | `persistence.ts`: localStorage cache always; claude.ai `db` per-user subtree when available; serialised, debounced writes; attempt history chunked (400 per document). `validate.ts`: validation, migrations hook, merge, export format. |
| App / UI | `src/app/`, `src/ui/` | Preact + hash router (plain names, so links survive in the Artifact frame), pages, SVG figures generated from parameters, interactives. |
| Build | `vite.config.ts`, `scripts/` | Vite; KaTeX fonts inlined as woff2 data URIs; `build-artifact.mjs` creates the single-file Artifact page. |
| Quality | `scripts/validate-content.ts`, `tests/` | Validator runs before every build; Vitest unit tests; Playwright E2E script. |

## 3. Decisions and reasons

- **Hosting on a private claude.ai Artifact** (the brief preferred a “private ChatGPT Site”, which does not exist in this environment). The Artifact is private by default, protected by claude.ai sign-in and server-side authorisation, and offers a per-user database. No paid service or external account change was needed. Workspace note: if your claude.ai account belongs to an organisation, organisation administrators may have administrative visibility according to that organisation’s settings; per-person database subtrees are not readable by other viewers, including the artifact owner on someone else’s behalf.
- **Database rules:** root read/write = owner only, the narrowest setting. Even if you later share the page, other people could view lessons but could not read or write anyone’s data.
- **Two storage backends, clearly labelled.** The header pill and the *My data* page always say which is in use. Account storage could not be tested from here (see TEST_REPORT.md), so exports remain the recommended backup.
- **Merge rather than overwrite** when local and account data differ: attempts are unioned by id so no evidence is ever dropped; other fields follow the newer copy.
- **Preact + TypeScript, data-driven content:** small bundle, typed schema, content separate from presentation, easy to validate.
- **Everything bundled (KaTeX included):** lessons work when external sites are down; only fonts come from Google, with system fallbacks.
- **Hash routing with plain names** (`#hs-forces`): the only form that survives in an Artifact link, and it gives reliable Back/Forward.
- **No AI tutor:** a canned chat box would be misleading. Instead, “Copy question & context” copies text to the clipboard and sends nothing.
- **Simulations scoped honestly:** the circuit lab supports only six fixed configurations; the Kirchhoff lab only the two-source, three-branch network; the fault board one fault at a time with lamps as fixed resistances; the voltage-drop lab is resistance-only and labelled as not a cable-selection tool; the protection lab is a conceptual scenario model with stated, unverified, round numbers.
- **Comma always decimal:** the only unambiguous rule for Bulgarian-style input; the app echoes its interpretation.
- **Bulgarian alignment provisional** because the official documents could not be inspected; Track B preparatory until you supply your syllabus.

## 4. Content coverage

See CURRICULUM.md and `docs/curriculum-map.generated.md`. Every track is written. The only planned item is `el-regulations-bg` (Bulgarian rules and your course syllabus), deliberately left empty until you supply verified documents. Track C relativity and quantum lessons are marked as optional extensions beyond a typical first-year course.

## 5. Unresolved issues and known limitations

1. **Sources** verified 2026-11-28 except: PhET licence (unconfirmed), mon.bg (refuses automated access, so Track A alignment is still provisional), IEC standards and BIPM (not consulted).
2. **Account storage / cross-device sync** reported working by the learner (not an automated test).
3. **Resets across devices:** a reset on one device can be partially undone by an older copy on another device being merged back in. Reset each device, or import a clean export everywhere.
4. **No human expert review** of physics or electrical-safety content.
5. **IEC trip characteristics** are commonly published summaries, unverified against the standards.
6. **Bulgarian glossary** translations are not reviewed by a native-speaking subject specialist.
7. On phones the circuit diagrams are small; the readings table carries the same numbers. The fault board keeps a minimum width and scrolls sideways inside its own box.
8. The JS bundle is about 0.9 MB (0.28 MB gzipped). Acceptable for one user; code-splitting is possible later.
9. Testing covered Chromium desktop and iPhone-sized emulation only; no screen-reader testing.
10. **Bulgarian power-system facts** in `el-energy-system` (voltage levels 400/220/110 kV and 20 kV, ЕСО as transmission operator, Kozloduy, Maritsa East, Chaira) are well-known general information, not checked against official documents from this environment; the generation mix is deliberately not quantified. The grid-balance lab uses invented round numbers.

## 6. Next steps (suggested order)

1. Done: cross-device progress confirmed by you; network access approved (new personal environment “PhysicsLearningApp”); sources verified; general syllabus = ДОС 071302.
2. Done in this session: circuit diagrams, instruments, Kirchhoff’s laws (+ maths: simultaneous equations), conductors and insulators, conductor resistance and illustrative voltage drop, fault finding. Then power, efficiency and heating, and loads and load profiles (РУ 4.4, 12.1); then magnetism and induction, and relays, contactors and control circuits (РУ 13.2). Then inductance, transformers and the power system (ЕРУ 4). Then single- and three-phase supply; generators and motors; earthing systems. Then capacitance, impedance, power factor and complex phasors (+ maths: complex numbers). Then rating plates and markings, and EV charging, batteries and PV. Track B is now complete except the Bulgarian-rules section, which should be built only from documents you supply. Every ДОС 071302 outcome is now covered, partly covered (physics) or for the training provider. The Mathematics Workshop is now complete (quadratics, exponentials and logarithms, differential equations added). Then all 33 remaining Track A lessons: measurement and uncertainty, density, vectors, free fall and projectiles; friction, equilibrium, gravitation, circular motion, energy conservation, momentum, simple machines; pressure, fluids and buoyancy; temperature and heat, heat transfer, gases, thermodynamics; oscillations, waves, sound; charge and field, simple circuits, household energy; magnetism and induction; reflection, refraction, lenses; atoms, radioactivity and nuclear energy, and quantum ideas (18 new simulators). Track A is now complete. Then the whole of Track C (29 lessons in six batches, 20 new simulators): dimensional analysis, vectors, projectiles, relative motion; Newtonian models, friction and drag, circular dynamics, potential energy, momentum and collisions; rotation, torque, angular momentum, gravitation, SHM, waves; first law, kinetic theory, second law; electric field, potential, capacitance, RC circuits, magnetic forces, Faraday’s law, AC circuits; geometric optics, wave optics, and optional relativity and quantum introductions (sourced to OpenStax University Physics Vols 1–3). Remaining planned content: only the Bulgarian-rules section. 
3. When you choose a course, add its topics under *Your syllabus*.
4. To inspect the MON school curricula, download the PDFs yourself and give them to a session (the site blocks automated access).
5. Have a qualified physics teacher and a qualified electrician review the delivered lessons; record reviews in the content status.
6. Optional later: a live AI tutor, only after checking integration, cost, privacy and limits, and with your explicit approval.

## 7. Backup and restore

- **Backup:** *My data → Export progress (JSON)*. Inside claude.ai a download prompt appears; if it is declined or unavailable, copy the export text shown on the page into a `.json` file. The file contains `kind: "physics-learning-app/export"`, `exportVersion: 1` and your full data (`schema: "physics-learning-app/progress"`, `version: 1`).
- **Restore:** *My data → Import* — choose the file or paste its text. It is validated first (wrong format, newer version and malformed records are reported). *Merge* keeps everything from both; *Replace* requires typing REPLACE. Both make an automatic backup in the browser first (the last three are listed under *Automatic backups* with a Restore button).
- **Reset:** type RESET; a browser backup is made first.
- **Code backup:** the repository holds the complete source. Rebuild with `npm install && npm run build:artifact` and republish `dist-artifact/physics-workbench.html` to the same Artifact URL.
- **Data model changes:** add a migration to `MIGRATIONS` in `src/storage/validate.ts` and bump `DATA_VERSION`; never delete old migrations. Bump a lesson’s `version` when its exercises change meaningfully; attempts record the version they were made against.
