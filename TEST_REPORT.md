# Test report

Date: 2026-11-28. Environment: Linux container, Node 22, Chromium via the pre-installed Playwright. Fonts from Google were blocked in tests (no network access), so system fonts were used.

## Summary

| Check | Command | Result |
|---|---|---|
| TypeScript typecheck | `npm run typecheck` | **passed** (0 errors) |
| Content validator | `npm run validate` | **passed**: 25 written items (12 lessons, 13 maths units), 87 planned; 0 errors, 0 warnings (now 91 planned; also checks the ДОС 071302 syllabus mapping links) |
| Unit tests (Vitest) | `npm test` | **72 / 72 passed** |
| End-to-end tests (Playwright, production build) | `npm run build && npm run e2e` | **39 / 39 passed** |
| Visual QA sweep | ad-hoc script (44 routes) | 0 KaTeX errors, 0 missing figures/interactives, 0 console errors, no horizontal overflow at 1280 px; every figure and lab inspected by screenshot |
| Artifact fragment smoke test | wrapped `dist-artifact/physics-workbench.html` loaded in Chromium | **passed** (renders, 53 KaTeX formulas on the AC lesson, no errors) |
| Hosted privacy: unauthenticated request | `curl https://claude.ai/artifact/G8YwGkscMEB5yrG7NSQNF2` | HTTP 200 with a 41 KB generic “Claude Artifact” shell containing **none** of the app’s content (no lesson text, no inlined fonts, no app code). Consistent with sign-in being required; see “not tested” for the remaining gap. |

## Validator coverage

Broken prerequisite / module / route / connection / glossary / link references; prerequisite cycles (required + optional edges); written items with planned required prerequisites; routes that place an item before its prerequisites; required lesson sections (objectives, maths box, opening, ≥2 worked examples, ≥6 varied practice items not all multiple choice, review, connections, sources, ≥1 visual); maths-unit sections (visual, example, ≥4 practice, ≥3 readiness); exercise data (MCQ correctness and explanations, hint completeness, units that parse, misconception units dimensionally consistent with the answer and not within tolerance of the right answer, expressIn units consistent); 300 seeds of every parameterised exercise (ranges, physical validity flags, finite answers, reproducibility); every TeX string compiles; every figure has a caption and a full text description.

During development the validator caught: an optional-prerequisite cycle (proportionality ↔ graphs), several misconception units inconsistent with their answers, a wrong-answer signature equal to the correct answer, and parameter ranges where a learner’s typical mistake would have been indistinguishable from the right answer (all fixed).

## Independent numerical fixtures (unit tests)

Expected values are literals computed by hand, not by the code under test:

- Ideal 12 V across 6 Ω → **2 A** and **24 W** (also graded as learner input “2 A”, “24 W”).
- 1 kW for 2 h → **2 kWh = 7 200 000 J**; the grader accepts “7,2 MJ”.
- From rest, a = 2 m/s² for 3 s → **v = 6 m/s, x = 9 m**.
- Series 6 Ω + 3 Ω on 12 V → 1.333 A, 8 V, 4 V; parallel → 2 A + 4 A = 6 A, 2 Ω; 4 Ω + (6 ∥ 12) → I₃ = 0.5 A; open fault → 0 A and 12 V across the break; short across source flagged rather than given a number.
- RMS of a 325 V-peak sinusoid ≈ 229.8 V by formula **and** by 2000-sample numerical averaging; square wave RMS = amplitude (√2 rule correctly not applied).
- Spring k = 200 N/m: 0→0.1 m = 1 J, 0.1→0.2 m = 3 J; midpoint Riemann sum exact for a line; left sums converge to 9 m for v = 2t on [0, 3].
- Protection model: L–case fault 287.5 A → magnetic MCB trip + RCD trip; broken PE + person ≈ 153 mA → RCD only; L–N through a person → RCD does not trip; 5 mA leakage → no trip; overload → thermal trip.
- Boundary / invalid cases: R = 0 and zero-resistance parallel branches throw; crate lift-off detected; empty, non-numeric, mixed-separator and ambiguous numbers rejected; °C and unknown units rejected; missing units are format requests, not wrong attempts.
- Content self-consistency: every numerical answer key (and 4 seeds of every parameterised item) is accepted by the grader with both a decimal point and a decimal comma.

**Bugs found by these tests and fixed:** (1) the overload scenario used 22 A on a 16 A breaker — inside the 1.13–1.45 × In band where tripping is not guaranteed — while the text claimed a thermal trip; changed to 25 A. (2) The unit parser swallowed the space after an exponent (“m^2/(s^2 K)”).

## End-to-end tests

- [x] dashboard loads with recommendation and honest storage notice
- [x] track overview opens: track-hs
- [x] track overview opens: track-el
- [x] track overview opens: track-col
- [x] track overview opens: track-math
- [x] every delivered lesson and maths unit renders without TeX errors
- [x] planned content is labelled and has no exercises
- [x] curriculum map distinguishes written and planned items
- [x] search finds Bulgarian glossary terms (Cyrillic)
- [x] browser back navigation returns to the previous page
- [x] prerequisite warning shown; follow maths link; return to the same lesson section
- [x] “Continue anyway” dismisses the warning without locking
- [x] correct, incorrect (diagnosed) and decimal-comma answers
- [x] equivalent units accepted (21,6 MJ for 6 kWh); missing unit is a format request
- [x] incompatible unit is marked wrong with explanation
- [x] progressive hints are recorded as hinted support
- [x] revealing the solution shows the full solution and marks support as revealed
- [x] multi-step item locates the first differing step
- [x] assessment mode hides feedback until the set is finished
- [x] readiness check records a pass and the unit shows as provisionally mastered
- [x] parameterised “New numbers” keeps earlier attempts
- [x] Ohm lab: changing V updates current, power and the graph label together
- [x] Circuit lab: open R2 in series → full source voltage across R2
- [x] Prediction must be locked in before the explanation appears
- [x] Sine/RMS lab: formula and numerical RMS agree after changing amplitude
- [x] Protection lab: L–N contact through a person does not trip the RCD
- [x] Motion lab: Play/Pause present, time slider moves the object; reduced motion hides Play
- [x] Keyboard: slider responds to arrow keys; Enter submits an answer
- [x] Keyboard: skip link moves focus to the main content
- [x] progress, notes and bookmarks survive a reload
- [x] export produces a versioned JSON file
- [x] invalid import is rejected without changing progress
- [x] reset needs typed confirmation, then import restores the data
- [x] spaced review: an imported due item can be reviewed and rescheduled
- [x] general electrician syllabus (ДОС 071302) is mapped and can be copied into my syllabus
- [x] diagnostic accepts “I do not know” and separates maths from physics
- [x] mobile: no horizontal scrolling on key pages; menu button works
- [x] dark colour scheme renders lesson and figures with theme tokens
- [x] no unexpected console errors during the whole run

Screenshots: `tests/e2e/screenshots/` (mobile menu, mobile circuit lab, dark-theme figure).

## Found and fixed during visual QA

A global regex in the inline-markup renderer was reset by recursive calls (infinite loop on bold text); fixed-width SVG plots overflowed lab columns; the responsive-SVG rule hid KaTeX square-root signs; the position–time panel of the stacked kinematics figure clipped its peak; several figure labels were clipped or overlapping; the protection lab’s readouts revealed the answer before the prediction. All fixed and re-checked.

## Not run / not verified (do not read these as passed)

- **Account storage and cross-device synchronisation**: not testable from this environment, but **reported working by the learner on 2026-11-28**: progress appears across devices when the site is opened in the claude.ai Artifacts app. This is a user observation, not an automated test; concurrent editing on two devices at once has not been tried.
- **Signed-out browser visit to the hosted URL**: not run; only the raw HTTP check above.
- **Downloads capability** (export as a file inside claude.ai): not testable here; the export text area and copy button are the tested fallback. Locally, the browser download path was not asserted (headless).
- **Other browsers** (Firefox, Safari/iOS WebKit) and **tablet** layouts: not run (Chromium desktop + iPhone 13 emulation only).
- **Screen readers**: not tested. Keyboard operation, focus order of the skip link, labelled controls and figure text descriptions were tested or inspected.
- **Source verification**: done on 2026-11-28 after network access was approved: OpenStax locators and licences confirmed (licences corrected to CC BY-NC-SA for six of seven books); PhET URLs confirmed, licence unconfirmed; mon.bg refused access (HTTP 403); НАПОО standard read.
- **Review by a qualified physics educator or electrician**: not done.
