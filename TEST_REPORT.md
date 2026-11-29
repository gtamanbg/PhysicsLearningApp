# Test report

Date: 2026-11-29 (college track added; earlier rows from 2026-11-28). Environment: Linux container, Node 22, Chromium via the pre-installed Playwright. Fonts from Google were blocked in tests (no network access), so system fonts were used.

## Summary

| Check | Command | Result |
|---|---|---|
| TypeScript typecheck | `npm run typecheck` | **passed** (0 errors) |
| Content validator | `npm run validate` | **passed**: 115 written items (97 lessons, 18 maths units), 1 planned; 0 errors, 0 warnings (also checks the ДОС 071302 syllabus mapping links) |
| Unit tests (Vitest) | `npm test` | **139 / 139 passed** |
| End-to-end tests (Playwright, production build) | `npm run build && npm run e2e` | **76 / 76 passed** |
| Visual QA sweep | ad-hoc script (44 routes) | 0 KaTeX errors, 0 missing figures/interactives, 0 console errors, no horizontal overflow at 1280 px; every figure and lab inspected by screenshot. Second pass for the six lessons added later (diagrams, instruments, Kirchhoff, conductors ×2, fault finding): every figure and lab screenshotted at 1280 px; the four newest pages also checked at 375 px. Third pass: the power/efficiency and load-estimation figures and labs screenshotted at 1280 px; both pages included in the 360 px overflow test. Fourth pass: magnetism and relay figures and labs screenshotted at 1280 px (two label overlaps fixed); both pages in the 360 px test. Fifth pass: inductance, transformer and power-system figures and labs screenshotted (two clipped labels and a colour clash fixed); all three pages in the 360 px test. Sixth pass: single- and three-phase figures and labs screenshotted (clipped labels fixed); both pages in the 360 px test. Seventh pass: machine and earthing figures and labs screenshotted (three clipped texts fixed); both pages in the 360 px test. Eighth pass: capacitance, impedance, power-factor, phasor and complex-number figures and labs screenshotted (number-format bug and a clipped label fixed); all five pages in the 360 px test. Ninth pass: rating-plate and EV/PV figures and labs screenshotted; both pages in the 360 px test. Tenth pass: the three new maths units’ figures and lab screenshotted; all three pages in the 360 px test |
| Artifact fragment smoke test | wrapped `dist-artifact/physics-workbench.html` loaded in Chromium | **passed** (renders, 53 KaTeX formulas on the AC lesson, no errors) |
| Hosted privacy: unauthenticated request | `curl https://claude.ai/artifact/G8YwGkscMEB5yrG7NSQNF2` | HTTP 200 with a 41 KB generic “Claude Artifact” shell containing **none** of the app’s content (no lesson text, no inlined fonts, no app code). Consistent with sign-in being required; see “not tested” for the remaining gap. |

## Validator coverage

Broken prerequisite / module / route / connection / glossary / link references; prerequisite cycles (required + optional edges); written items with planned required prerequisites; routes that place an item before its prerequisites; required lesson sections (objectives, maths box, opening, ≥2 worked examples, ≥6 varied practice items not all multiple choice, review, connections, sources, ≥1 visual); maths-unit sections (visual, example, ≥4 practice, ≥3 readiness); exercise data (MCQ correctness and explanations, hint completeness, units that parse, misconception units dimensionally consistent with the answer and not within tolerance of the right answer, expressIn units consistent); 300 seeds of every parameterised exercise (ranges, physical validity flags, finite answers, reproducibility); every TeX string compiles; every figure has a caption and a full text description. Connection notes may not call a written item “planned” (added after 22 stale notes were found and fixed).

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
- Instruments: 12 V on a 1 MΩ + 1 MΩ divider read by a 10 MΩ meter → **5.714 V** (true 6 V, −4.76 %); 12 V / 6 Ω with a 0.5 Ω ammeter → 1.846 A, 0.923 V burden; shunt for 1 mA/50 Ω → 1 A: 0.05005 Ω; multiplier for 10 V: 9950 Ω; ±(0.5 % + 2 digits) at 230.0 V, 0.1 V resolution → ±1.35 V.
- Kirchhoff two-source network: E₁ 12 V/2 Ω, E₂ 6 V/3 Ω, R₃ 6 Ω → **V_A = 8 V, I₁ = 2 A, I₂ = −0.667 A, I₃ = 1.333 A**, source 2 absorbs 4 W; 10 V/1 Ω, 5 V/1 Ω, 2 Ω → 6 V, 4 A, −1 A, 3 A.
- Conductors: 20 m of 2.5 mm² Cu → 0.1376 Ω; d = 1.78 mm → 2.488 mm²; 4.80 Ω at 20 °C → 5.830 Ω at 75 °C; 8.00 → 9.25 Ω ⇒ 40.06 K rise; 16 A over 25 m of 2.5 mm² Cu (two-wire) → 0.344 Ω loop, **5.504 V (2.393 %)**, 88.06 W; 6.577 V at 70 °C.
- Fault board (12 V; L1 4 Ω; L2 = L3 = 8 Ω): healthy 1.5 A, C at 6 V; L2 open → 1 A, C at 8 V, L1 dim, L3 bright; high-resistance joint (8 Ω) → 0.75 A, 6 V and 4.5 W at the joint; return conductor open → 12 V from D to N, 0 V across the lamps; fuse open → 12 V across the fuse; battery reads 12 V under every fault.
- Energy: 2 kW through 90 % × 95 % × 70 % → 1197 W, losses 200 / 90 / 513 W; 0.92 × 0.95 × 0.80 = 0.6992; 2 kW for 3 h → 6 kWh = 21.6 MJ, €0.90 at an example €0.15/kWh; 2000 W/230 V heater at 207 V → 1620 W; 1.5 kg water +85 K at 2 kW, 90 % → 296.5 s; first-order rise after one time constant = 63.2 % (18.96 K of 30 K).
- Loads: 2200 + 1200 + 900 W at 230 V → 18.70 A. Default household profile → peak 5030 W (18:00–19:00), 12.67 kWh, average 527.9 W, connected 8030 W; moving the water heater to 23:00 (wrapping past midnight) → peak 3030 W, energy unchanged.
- Magnetism: 16 A at 5 cm → 64 µT; 25 A at 2 cm → 250 µT; go-and-return pair 6 mm apart at 5 cm → 7.708 µT (12 % of one conductor); solenoid 1000 turns/0.10 m at 0.20 A → 2.513 mT; 0.5 T × 10 A × 0.2 m → 1.0 N (0 N along the field); 200 turns × 2 × 10⁻⁴ Wb in 0.02 s → 2.0 V; 50 turns × 1.6 × 10⁻³ Wb in 0.05 s → 1.6 V.
- Control logic: Start, release, supply lost, supply back, Stop → on, on, off, off, off; overload trip then reset stays off until Start; Start + Stop together → off (Stop wins); 24 V/480 Ω coil → 50 mA, 1.2 W.
- Inductance: 500 turns, 2 cm², 5 cm air core → 1.2566 mH; 2 H, 0.5 A in 10 ms → 100 V; 0.5 H, 0.24 A in 10 µs → 12 000 V; ½LI² = 14.4 mJ and 0.6 J; τ = 0.8 H/40 Ω = 20 ms; I(τ) = 0.24 (1 − e⁻¹) = 0.1517 A; decay to 0.0883 A after τ.
- Transformers: 1150/60 turns on 230 V → 12 V, 2.5 A into 4.8 Ω, 0.1304 A primary, 30 W; 100 VA at 24 V → 4.167 A; η = 1000/1006 = 99.40 % full load, 500/502.25 = 99.55 % half load; 10 MW over 5 Ω: 500 A and 1.25 MW (12.5 %) at 20 kV, 41.32 kW at 110 kV (ratio 30.25); capacity factor 13 000 MWh / (10 MW × 8760 h) = 14.84 %.
- Grid balance (illustrative model): peak dispatchable 2.595 GW with 2 GW nuclear + 0.4 GW wind and no solar; 5 GW solar lowers it by under 5 % but creates > 5 GWh surplus; 4 GWh storage absorbs exactly 4 GWh and returns 3.2 GWh.
- Single/three-phase: 230 √3 = 398.37 V; the three instantaneous voltages sum to zero at any time; peak 325.27 V; 9 kW → 12.99 A and 15 kW → 21.65 A at 400 V; neutral current 10/10/10 → 0 A, 10/10/4 → 6 A, 20/10/10 → 10 A, 10/0/0 → 10 A; broken neutral with equal loads on two phases → 199.19 V each, with R and 2R → 132.79 V and 265.58 V; neutral rise 16 A × 0.172 Ω = 2.752 V.
- Machines: 100 turns × 0.5 T × 0.04 m² at 3000 rpm → 628.3 V peak; 20 pole pairs at 150 rpm → 50 Hz; synchronous speeds 3000/1500/1000/750 rpm; 1440 rpm on 1500 → 4 % slip; DC motor 230 V, 2 Ω, 210 V back-emf → 10 A running, 115 A starting; 4 kW, 400 V, cos φ 0.82, η 0.86 → 8.187 A; 26.53 N·m at 1440 rpm; the three-winding field has constant magnitude 1.5 and follows θ (reversed with two phases swapped).
- Earthing (illustrative impedances): TN-S Z_s 0.8 Ω → 287.5 A, 100.6 V touch, magnetic trip; TT with R_A = 50 Ω → 52.45 Ω, 4.385 A, 219.3 V, no breaker trip, RCD trips; RCD not possible on TN-C; broken PEN (TN-C) → 230 V on metal; broken N in TN-S → 0 V on metal.
- Capacitors: 0.01 m², 0.1 mm, ε_r 3 → 2.656 nF; 1000 µF at 400 V → 80 J; 4.7 ∥series 10 µF → 3.197 µF; 470 µF × 10 kΩ from 400 V to 50 V → 9.773 s; 330 µF × 100 kΩ after 33 s → 119.56 V.
- Impedance: X_L(0.2 H, 50 Hz) = 62.83 Ω; X_C(47 µF) = 67.73 Ω; f₀(0.1 H, 100 µF) = 50.33 Hz; 10 Ω + 0.1 H on 230 V → Z 32.97 Ω, 6.976 A, 72.34°, V_R 69.76 V, V_L 219.2 V; 100 Ω + 10 µF → 333.65 Ω, −72.56°; 100 Ω ∥ −j100 Ω = 50 − j50 Ω.
- Power: 230 V × 10 A × 0.8 = 1840 W; 2 kW at 0.70 → Q 2040.4 var, I 12.42 A; correction to 0.95 → Q_C 1383 var, C 83.22 µF, I 9.153 A (also obtained by adding complex currents, cos φ = 0.95); 1 kW 0.6 → 0.95 needs 60.45 µF; complex power of the coil P = 486.7 W = I²R, Q = 1528.9 var = I²X_L.
- Ratings and new energy: 630 kVA at 400 V → 909.3 A, u_k 6 % → 15.16 kA (adding 50 mΩ of cable → < 5 kA); 400 kVA, 4 % → 14.43 kA; IP44/IPX4 decoding; 51.2 V × 200 Ah = 10.24 kWh, 97.66 A at 5 kW; 0.5 C; 60 kWh car 20→80 % at 11 kW, 90 % → 36 kWh stored, 40 kWh from grid, 3.636 h (17.39 h at 2.3 kW); 11 kW → 15.94 A per phase, 22 kW → 31.88 A; 5 kWp × 1300 = 6500 kWh; −0.4 %/K at 65 °C → × 0.84; PV-day energy balances hold exactly (direct + battery + export = PV; direct + battery + import = load) and a battery raises self-consumption.
- Maths: roots of x² − 5x + 6 (2, 3), 2x² + 3x − 2 (−2, 0.5), x² + 2x + 5 (none, D = −16), 2x² − 4x + 2 (1); ball at 15 m: 0.9907 s and 3.0866 s; at 20 m (25 m/s): 0.99344 s and 4.10860 s; half-life for k = 0.1 → 6.9315; 400 → 50 with τ = 4.7 → 9.7734; 800 Bq after 3 half-lives → 100; 100× power = 20 dB; Euler h = 0.2 for y′ = −0.5y from 10 → 9, 8.1 (exact 8.187); Euler error falls more than five-fold when h shrinks ten-fold; explicit Euler gains amplitude on the oscillator.
- Content self-consistency: every numerical answer key (and 4 seeds of every parameterised item) is accepted by the grader with both a decimal point and a decimal comma.

**Bugs found by these tests and fixed:** (9) A figure number formatter stripped zeros from whole numbers (2000 W shown as “2 W”, 2040 var as “204 var”); the same pattern in the energy figures would have shown 10 kW as “1 kW”. Both fixed, with a regression test. (10) Seven connection notes still called newly written lessons “planned” — caught by the validator check added in the previous round. (7) “New numbers” could redraw the same numbers on items with small parameter grids (≈ 0.7 % chance for one maths item), which made an end-to-end test fail once; the button now always produces different numbers. (8) The three-phase lab showed floating-point residue for a balanced neutral current; the model now returns exactly 0. (6) The grid model kept counting storage charging after the store was full, so it under-reported surplus; the unit test caught it and the model now tracks the state of charge. (3) In this session, writing the Kirchhoff lab test exposed an error in the lesson: it claimed that raising E₂ to 8 V (the node voltage) would stop the current through source 2, but the node voltage rises with E₂; the current is zero only at E₂ = 9 V. The worked-example check, a practice item and the lab explanation were corrected. (4) The lab displayed floating-point residue (−5.92×10⁻¹⁶ A) instead of 0 A. (5) At 375 px width the storage badge widened the page; fixed, and a 360 px check was added. Earlier: (1) the overload scenario used 22 A on a 16 A breaker — inside the 1.13–1.45 × In band where tripping is not guaranteed — while the text claimed a thermal trip; changed to 25 A. (2) The unit parser swallowed the space after an exponent (“m^2/(s^2 K)”).

- High-school models: five timings 14.2–14.6 s → mean 14.40 s ± 0.20 s; 250 ± 1 g / 92 ± 2 cm³ → 2.57 %; 20 m drop → 2.019 s, 19.81 m/s; 15 m/s up → 1.529 s, 11.47 m; 20 m/s at 30° → 35.31 m (= 60°), h 5.097 m; 25 m/s at 45° → 63.71 m; table 1.25 m at 3 m/s → 1.515 m.
- Mechanics: 40 kg crate, μs 0.5, μk 0.4, 200 N → 1.076 m/s²; slip angle μs 0.6 → 30.96°; 20 m/s, μ 0.8 → 25.48 m; 4 m plank 200 N with 600 N at 1 m → 550 N and 250 N; g(Earth) 9.820 N/kg, Earth–Moon 1.986 × 10²⁰ N, g at 400 km 8.691 N/kg, ISS 7.672 km/s and 92.4 min; 2 kg at 3 m/s sticks to 1 kg → 2 m/s, 9 J → 6 J; equal-mass elastic collision swaps velocities; pulley block MA 3.2, η 80 %.
- Fluids and heat: diver at 20 m in sea water → 201.1 kPa gauge, 302.4 kPa absolute; Al block 0.5 L → 13.24 N, apparent 8.34 N; iceberg 89.46 % submerged; kettle 1.5 kg × 85 K → 533.7 kJ; 0.5 kg Al at 100 °C in 1 kg water at 20 °C → 27.77 °C; brick wall → 672 W; double glazing 10 m² × 21 K → 588 W; tyre 3.2 bar abs at 283 K → 3.539 bar at 313 K; Carnot 840/300 K → 64.29 %; heat-pump Carnot COP 308/273 K → 8.804.
- Waves, charge, optics, atoms: pendulum 1 m → 2.006 s; spring 0.5 kg, 20 N/m → 0.9935 s; echo 1.2 s → 205.8 m; 10⁻⁶ W/m² → 60 dB; +2 µC and −3 µC at 10 cm → −5.394 N; 5 nC at 30 cm → 499.4 N/C; air → glass at 40° → 25.37°; glass critical angle 41.81°; f 10 cm, object 25 cm → 16.67 cm, m −0.667; object 6 cm → −15 cm, m +2.5; 80 MBq after 3 half-lives → 10 MBq; 500 nm photon → 2.481 eV; 400 nm on sodium → 0.802 eV; H lines 3→2 656.7 nm, 4→2 486.6 nm.
- Units added for these lessons: bar, mbar, atm (pressure), eV (and keV, MeV), Bq, D (dioptre); “2.5 bar” = 250 kPa, “1013 mbar” = 101.3 kPa, “1 atm” = 101 325 Pa are graded correct.

- College mechanics (`col1`–`col3`): see the describe blocks in `tests/unit/models.test.ts` (power laws, 3-D vectors, projectiles with drag, incline–pulley, banked curves, energy diagrams, 2-D collisions, rolling, orbits, SHM, standing waves).
- College thermodynamics (`col4`): 1 mol at 300 K doubling isothermally → 1729 J; adiabatic → 1384 J with numerical ∫p dV agreeing; N₂ rms speed at 300 K → 516.8 m/s; Maxwell distribution normalised; 1 kg at 80 °C + 1 kg at 20 °C → +36.2 J/K; C(20, 10) = 184 756.
- College electromagnetism (`col5`): ±2 µC 0.10 m apart → 1.438 × 10⁷ N/C and V = 0 at the midpoint, 2.397 × 10⁵ V at x = −0.05 m; −dV/dx matches Eₓ numerically; zero field 0.20 m from +4 µC towards +1 µC; line 5 nC/m at 0.1 m → 899 N/C; sheet 1 µC/m² → 56 472 N/C; electron through 1 kV → 1.8755 × 10⁷ m/s; 0.01 m², 0.1 mm → 0.8854 nF, 4.427 µJ at 100 V = ½ε₀E² × volume; RC 10 kΩ, 470 µF, 12 V → τ 4.7 s, i₀ 1.2 mA, 90 % at τ ln 10, numerically integrated heat = ½CE²; proton 10⁶ m/s in 0.5 T → r 2.0886 cm, f 7.620 MHz (period independent of speed); solenoid 1000 turns, 0.5 m, 2 A → 5.0265 mT; wires 10 A, 0.1 m → 2 × 10⁻⁴ N/m; rod 0.5 T, 0.2 m, 4 m/s, 2 Ω → 0.4 V, 0.2 A, 0.02 N, 0.08 W = I²R; series RLC 20 Ω, 0.2 H, 47 µF at 50 Hz → 62.83/67.73/20.59 Ω, 11.17 A, −13.76°; f₀ 50.33 Hz, Z = R at resonance, Q 3.162.
- College optics and modern physics (`col6`): mirror f 10, object 30 → 15 cm; lensmaker 1.5, ±20 cm → 20 cm; two lenses (10, 15 cm, 40 cm apart, object 15 cm) → −30 cm, m = −6; fringes 600 nm, 0.2 mm, 2 m → 6 mm; 600 lines/mm at 589 nm → 20.70°, 44.98°, no third order; AR coating 600 nm, n 1.38 → 108.7 nm; Rayleigh 550 nm, 0.1 m → 6.71 µrad; γ(0.6) = 1.25, γ(0.995) = 10.01; 0.5c ⊕ 0.5c = 0.8c; proton at 0.8c → K 625.5 MeV; Wien 5800 K → 499.7 nm; σT⁴ at 1000 K → 56 700 W/m²; ∫Planck × π = σT⁴ within 1 %; Compton 180° → 4.853 pm; electron through 100 V → 0.1227 nm.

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
- [x] Meter-loading lab: 10 MΩ meter on a 1 MΩ + 1 MΩ divider reads 5.714 V
- [x] Kirchhoff lab: default network gives V_A = 8 V and source 2 absorbing; E₂ = 9 V gives I₂ = 0
- [x] Voltage-drop lab: 16 A, 25 m, 2,5 mm² Cu → 5.5 V; doubling length doubles the drop
- [x] Fault finder: probes give readings, a wrong diagnosis is rejected and the right one accepted
- [x] Energy-chain lab: three stages at 90 % give 72.9 % overall
- [x] Load-profile lab: moving the water heater to 23:00 lowers the peak, not the energy
- [x] Field lab: 16 A at 5 cm gives 64 µT; the return conductor cuts it to about 12 %
- [x] Latching lab: self-holding keeps the motor running; no restart after a supply cut
- [x] RL lab: 24 V, 100 Ω, 0.5 H → 240 mA, τ = 5 ms; no diode gives a large switch-off voltage
- [x] Transformer lab: 1150/60 turns on 230 V → 12 V; 110 kV cuts losses ~30× vs 20 kV
- [x] Grid lab: more solar creates surplus; storage absorbs some and lowers the dispatchable peak
- [x] Socket lab: a broken neutral reads 0 V L–N but 230 V N–PE
- [x] Three-phase lab: balanced → 0 A neutral; 10/10/4 → 6 A; broken neutral over-voltages the light phase
- [x] Motor lab: 4-pole on 50 Hz → 1500 rpm field, 1440 rpm rotor; 2-pole → 3000 rpm
- [x] Earthing lab: TN-S fault trips at once; TT does not without an RCD and does with one
- [x] RC lab: 470 µF, 10 kΩ, 400 V → τ 4.7 s, 80 J… and 9.77 s to fall to 50 V
- [x] Impedance lab: 10 Ω + 0.1 H on 230 V → 6.976 A lagging 72.3°; voltages sum to 288.9 V
- [x] Power-factor lab: 83 µF corrects 2 kW at 0.70 to about 0.95 and the current falls
- [x] Phasor lab: complex Z and I in rectangular and polar form; parallel R ∥ C
- [x] Rating lab: 630 kVA, u_k 6 % → about 15 kA; a 6 kA breaker is insufficient, 25 kA is enough; IP decoder
- [x] EV/PV lab: 36 kWh at 11 kW → 3 h 38 min, 15.9 A per phase; a battery raises PV self-consumption
- [x] Euler lab: smaller steps reduce the error
- [x] Free-fall lab: 20 m drop takes 2.02 s; a 10 m/s upward throw returns after 2.04 s
- [x] Projectile lab: 45° gives 40.8 m at 20 m/s; 30° and 60° land together at 35.3 m
- [x] Friction lab: a 40 N push leaves the block at rest; 80 N makes it slide at 3.59 m/s²
- [x] Moment lab: 30 kg at 2 m balances 40 kg at 1.5 m
- [x] Collision lab: momentum conserved; sticking loses kinetic energy, an elastic bounce keeps it
- [x] Ramp energy lab: speed independent of mass; dissipation lowers it
- [x] Thermal and fluid labs: depth pressure, floating, mixing, U-value loss, ideal gas, Carnot limits
- [x] Wave and charge labs: pendulum period, v = fλ, sound in water, Coulomb force; induction lesson opens the coil experiment
- [x] Optics and atomic labs: refraction and TIR, lens images, half-life, photoelectric threshold
- [x] Dot/cross lab: (3,1,0)·(1,2,0) = 5 at 45°, cross (0,0,5); perpendicular gives 0
- [x] Dynamics labs: incline–pulley 0.43 m/s², drag terminal 43.2 m/s, banked ideal 16.2 m/s, energy turning points
- [x] Rotation and wave labs: sphere beats hoop, skater 2.5 rev/s, circular orbit 92 min, SHM period 0.993 s, guitar string 203.5 Hz
- [x] Thermodynamics labs: isothermal vs adiabatic work, N₂ rms speed 517 m/s, mixing entropy +36 J/K
- [x] EM labs: dipole midpoint 1.44×10⁷ N/C, proton orbit 20.9 mm at 7.62 MHz, rod 0.08 W, RLC f₀ 50.33 Hz
- [x] Optics and modern labs: 6 mm fringes, grating 21.1°, muon 6.57 km at γ 10.01, Sun peak 499.7 nm
- [x] progress, notes and bookmarks survive a reload
- [x] export produces a versioned JSON file
- [x] invalid import is rejected without changing progress
- [x] reset needs typed confirmation, then import restores the data
- [x] spaced review: an imported due item can be reviewed and rescheduled
- [x] general electrician syllabus (ДОС 071302) is mapped and can be copied into my syllabus
- [x] diagnostic accepts “I do not know” and separates maths from physics
- [x] mobile: no horizontal scrolling on key pages (390 and 360 px); menu button works
- [x] dark colour scheme renders lesson and figures with theme tokens
- [x] no unexpected console errors during the whole run

Screenshots: `tests/e2e/screenshots/` (mobile menu, mobile circuit lab, dark-theme figure, syllabus, fault finder).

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
