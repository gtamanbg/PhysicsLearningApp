# Project handover

## 1. What exists

- **Hosted, private:** https://claude.ai/artifact/G8YwGkscMEB5yrG7NSQNF2 (Version 1). Private by default; only the owner of this claude.ai account can open it after signing in. Nobody else can see it unless you share it from the page’s Share menu.
- **Source:** this repository, branch `claude/laughing-brown-14q2z1`.
- **Content:** 12 learner-ready physics lessons (6 Track A, 4 Track B, 2 Track C), 13 maths units, 12 interactive simulators, a 112-item curriculum map (25 written, 87 planned), a 123-term EN/BG glossary, 33 formulas with validity conditions, a 15-item diagnostic, and a source registry.
- **Learner features:** dashboard with rule-based recommendations and their reasons, three routes, prerequisite warnings (never locks), return-to-lesson after maths detours (survives reloads), learning vs assessment modes, four-level hints with support recorded as independent / hinted / revealed, confidence ratings, readiness checks, spaced review (Leitner boxes 1–3–7–16–35–80 days) with mixed retrieval, notes, bookmarks, difficulties notebook (manual and automatic), syllabus mapping for Track B, preferences (theme, text size, reduced motion, decimal display), export/import/reset with backups, and a “Copy question & context” button in place of an AI tutor.

## 2. Architecture

| Layer | Location | Notes |
|---|---|---|
| Content (data) | `src/content/` | Typed TS objects (`types.ts` is the schema). Lessons, maths units, map, routes, glossary, formulas, sources, diagnostic. Inline markup is a tiny safe language (`$tex$`, `**b**`, `_em_`, `{g:term|…}`, `{l:node|…}`); raw HTML from content is never rendered. |
| Models | `src/models/` | Pure functions: kinematics, block-on-surface with Coulomb friction, ohm/series/parallel, scoped series–parallel solver with open/short faults, AC and numerical RMS, Riemann sums, spring work, conceptual protection scenarios. |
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
- **Simulations scoped honestly:** the circuit lab supports only six fixed configurations; the protection lab is a conceptual scenario model with stated, unverified, round numbers.
- **Comma always decimal:** the only unambiguous rule for Bulgarian-style input; the app echoes its interpretation.
- **Bulgarian alignment provisional** because the official documents could not be inspected; Track B preparatory until you supply your syllabus.

## 4. Content coverage

See CURRICULUM.md and `docs/curriculum-map.generated.md`. Planned (not written) highlights: Track A pressure/fluids, thermal physics, waves/sound, magnetism/induction, optics, atomic/nuclear; Track B conductor resistance and voltage drop, Kirchhoff networks, instruments, capacitance/inductance, impedance and power factor, single- and three-phase, transformers, machines, earthing systems, nameplates, fault-finding, Bulgarian rules; Track C projectiles, Newtonian models, rotation, gravitation, SHM, thermodynamics, fields, induction, AC phasors, optics, optional modern physics; Maths simultaneous equations, quadratics, exponentials/logs, differential equations, complex numbers.

## 5. Unresolved issues and known limitations

1. **Sources not verified online.** The network blocked openstax.org, phet.colorado.edu, mon.bg and navet.government.bg. Locators were recorded from knowledge and are marked unverified.
2. **Account storage untested.** The `db` code path has not run in a real signed-in viewer. Check the header pill after your first visit.
3. **Cross-device sync untested and not claimed.** A reset on one device can be partially undone by an older copy on another device being merged back in. Reset each device, or import a clean export everywhere.
4. **No human expert review** of physics or electrical-safety content.
5. **IEC trip characteristics** are commonly published summaries, unverified against the standards.
6. **Bulgarian glossary** translations are not reviewed by a native-speaking subject specialist.
7. On phones the circuit diagrams are small; the readings table carries the same numbers.
8. The JS bundle is about 0.9 MB (0.28 MB gzipped). Acceptable for one user; code-splitting is possible later.
9. Testing covered Chromium desktop and iPhone-sized emulation only; no screen-reader testing.

## 6. Next steps (suggested order)

1. Open the hosted link, check the header says “Saved to account”, answer one exercise, then open it in a second browser or device to see whether progress appears. Tell me the result so the test report can be updated.
2. Approve network access for openstax.org, phet.colorado.edu, www.mon.bg and navet.government.bg in this environment’s settings so a session can verify the source registry and, if possible, inspect the Bulgarian curricula. Change requests like this need your approval.
3. When you have your electrician-course syllabus, enter it on *Syllabus mapping* (or send it to me) so Track B can be aligned and `el-regulations-bg` built from it.
4. Write the next Track B lessons (conductor resistance and illustrative voltage drop, Kirchhoff networks, instruments, capacitance/inductance, impedance and power factor) and the maths units they need (simultaneous equations, exponentials).
5. Have a qualified physics teacher and a qualified electrician review the delivered lessons; record reviews in the content status.
6. Optional later: a live AI tutor, only after checking integration, cost, privacy and limits, and with your explicit approval.

## 7. Backup and restore

- **Backup:** *My data → Export progress (JSON)*. Inside claude.ai a download prompt appears; if it is declined or unavailable, copy the export text shown on the page into a `.json` file. The file contains `kind: "physics-learning-app/export"`, `exportVersion: 1` and your full data (`schema: "physics-learning-app/progress"`, `version: 1`).
- **Restore:** *My data → Import* — choose the file or paste its text. It is validated first (wrong format, newer version and malformed records are reported). *Merge* keeps everything from both; *Replace* requires typing REPLACE. Both make an automatic backup in the browser first (the last three are listed under *Automatic backups* with a Restore button).
- **Reset:** type RESET; a browser backup is made first.
- **Code backup:** the repository holds the complete source. Rebuild with `npm install && npm run build:artifact` and republish `dist-artifact/physics-workbench.html` to the same Artifact URL.
- **Data model changes:** add a migration to `MIGRATIONS` in `src/storage/validate.ts` and bump `DATA_VERSION`; never delete old migrations. Bump a lesson’s `version` when its exercises change meaningfully; attempts record the version they were made against.
