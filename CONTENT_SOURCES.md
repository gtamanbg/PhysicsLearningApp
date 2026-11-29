# Content sources

## Verification status

Network access to openstax.org, phet.colorado.edu, www.mon.bg / mon.bg and navet.government.bg was approved on 2026-11-28 and the sources were then checked:

- **OpenStax**: licences read from OpenStax's catalogue API; every cited chapter and section number and title matched the current tables of contents (College Physics 2e, University Physics Vol. 1 and 2, Physics, Prealgebra 2e, Algebra and Trigonometry 2e, Calculus Vol. 1). **Correction:** the earlier registry said CC BY 4.0 for most books; OpenStax lists **CC BY-NC-SA 4.0** for all of them except *Physics* (CC BY 4.0). The app only cites them and copies nothing, so no content had to change.
- **PhET**: the two linked simulation URLs return HTTP 200. The licence could not be confirmed: the licensing page is rendered by JavaScript, and the only licence links in the simulation page data (CC BY-NC 4.0, GPL 2.0) sit next to third-party library credits. The app only links to PhET.
- **mon.bg**: the site refused automated requests (HTTP 403), even with network access. The school curricula remain uninspected, so Track A alignment stays provisional.
- **НАПОО**: the list of professions (2024, amended 2026) and the state educational standard for 071302 „Електрически инсталации“ (Наредба № 82/2025) were downloaded and read; see the Syllabus mapping page.
- **IEC standards and BIPM**: not consulted (paid standards / host not allowed).

All explanations, worked examples, exercises, figures and simulations in the app are original.

## Registry

| id | title | author / organisation | edition | URL | accessed | licence / reuse | verification |
|---|---|---|---|---|---|---|---|
| `osx-cp2e` | College Physics 2e | Paul Peter Urone, Roger Hinrichs (senior contributing authors); OpenStax, Rice University | 2nd edition (2022) | https://openstax.org/details/books/college-physics-2e | 2026-11-28 | CC BY-NC-SA 4.0 (Creative Commons Attribution-NonCommercial-ShareAlike), per OpenStax’s catalogue; individual figures may carry other credits | Verified 2026-11-28: licence from the OpenStax catalogue API; every cited chapter/section number and title matched the book’s current table of contents. |
| `osx-up1` | University Physics Volume 1 | Samuel J. Ling, Jeff Sanny, William Moebs (senior contributing authors); OpenStax | 2016 | https://openstax.org/details/books/university-physics-volume-1 | 2026-11-28 | CC BY-NC-SA 4.0, per OpenStax’s catalogue | Verified 2026-11-28: licence from the OpenStax catalogue API; every cited chapter/section number and title matched the book’s current table of contents. |
| `osx-up2` | University Physics Volume 2 | Samuel J. Ling, Jeff Sanny, William Moebs (senior contributing authors); OpenStax | 2016 | https://openstax.org/details/books/university-physics-volume-2 | 2026-11-28 | CC BY-NC-SA 4.0, per OpenStax’s catalogue | Verified 2026-11-28: licence from the OpenStax catalogue API; every cited chapter/section number and title matched the book’s current table of contents. |
| `osx-up3` | University Physics Volume 3 | Samuel J. Ling, Jeff Sanny, William Moebs (senior contributing authors); OpenStax | 2016 | https://openstax.org/details/books/university-physics-volume-3 | 2026-11-29 | CC BY-NC-SA 4.0, per OpenStax’s catalogue | Verified 2026-11-29: licence from the OpenStax catalogue data; table of contents fetched from the OpenStax archive, and every cited chapter/section number and title matched it. |
| `osx-physics` | Physics (high-school level) | OpenStax (authors as listed on the book page) | 2020 | https://openstax.org/details/books/physics | 2026-11-28 | CC BY 4.0 (Creative Commons Attribution), per OpenStax’s catalogue | Verified 2026-11-28: licence from the OpenStax catalogue API; every cited chapter/section number and title matched the book’s current table of contents. |
| `osx-prealg2e` | Prealgebra 2e | Lynn Marecek, MaryAnne Anthony-Smith, Andrea Honeycutt Mathis; OpenStax | 2nd edition (2020) | https://openstax.org/details/books/prealgebra-2e | 2026-11-28 | CC BY-NC-SA 4.0, per OpenStax’s catalogue | Verified 2026-11-28: licence from the OpenStax catalogue API; every cited chapter/section number and title matched the book’s current table of contents. |
| `osx-algtrig2e` | Algebra and Trigonometry 2e | Jay Abramson (senior contributing author); OpenStax | 2nd edition (2021) | https://openstax.org/details/books/algebra-and-trigonometry-2e | 2026-11-28 | CC BY-NC-SA 4.0, per OpenStax’s catalogue | Verified 2026-11-28: licence from the OpenStax catalogue API; every cited chapter/section number and title matched the book’s current table of contents. |
| `osx-calc1` | Calculus Volume 1 | Gilbert Strang, Edwin “Jed” Herman (senior contributing authors); OpenStax | 2016 | https://openstax.org/details/books/calculus-volume-1 | 2026-11-28 | CC BY-NC-SA 4.0, per OpenStax’s catalogue | Verified 2026-11-28: licence from the OpenStax catalogue API; every cited chapter/section number and title matched the book’s current table of contents. |
| `bipm-si` | The International System of Units (SI) — “SI Brochure” | Bureau International des Poids et Mesures (BIPM) | 9th edition (2019) | https://www.bipm.org/en/publications/si-brochure | not accessed | Freely available publication of the BIPM; consult its reuse terms. Cited for definitions only. | Not verified online (host not in the allowed list). Cited for standard SI definitions only. |
| `phet` | PhET Interactive Simulations | University of Colorado Boulder | — | https://phet.colorado.edu | 2026-11-28 | NOT CONFIRMED. The licensing page is rendered by JavaScript and could not be read; the only licence links in the simulation page data were CC BY-NC 4.0 and GPL 2.0, next to third-party library credits. Treat as non-commercial at most. This app only LINKS to two simulations; nothing is embedded or copied. | Simulation URLs for “Ohm’s Law” and “Circuit Construction Kit: DC” confirmed (HTTP 200) on 2026-11-28; licence unconfirmed. |
| `iec-60898-1` | IEC 60898-1: Circuit-breakers for overcurrent protection for household and similar installations | International Electrotechnical Commission | — | https://webstore.iec.ch | not consulted (paid standard) | Copyrighted standard — not reproduced. | The commonly published summary characteristics used here (type B instantaneous trip between 3 and 5 × In; conventional tripping current 1.45 × In) are general knowledge and were NOT checked against the standard text. |
| `iec-61008-1` | IEC 61008-1: Residual current operated circuit-breakers without integral overcurrent protection (RCCBs) | International Electrotechnical Commission | — | https://webstore.iec.ch | not consulted (paid standard) | Copyrighted standard — not reproduced. | Commonly published characteristics (must operate at IΔn; must not operate below 0.5 IΔn; general-type maximum break times 300 ms at IΔn and 40 ms at 5 IΔn) are general knowledge, NOT checked against the standard text. |
| `iec-60364` | IEC 60364 series: Low-voltage electrical installations (incl. Part 4-41: protection against electric shock) | International Electrotechnical Commission | — | https://webstore.iec.ch | not consulted (paid standard) | Copyrighted standard — not reproduced. | Referred to only for the general concepts “basic protection”, “fault protection”, “automatic disconnection of supply” and “additional protection by RCD”. National adoption in Bulgaria (БДС) and its exact requirements were NOT verified. |
| `iec-60617` | IEC 60617: Graphical symbols for diagrams | International Electrotechnical Commission | — | https://webstore.iec.ch | not consulted (paid database standard) | Copyrighted — not reproduced; the app draws its own symbols in the common IEC style. | Named only. Symbol shapes follow general European teaching practice and were not checked against the standard. |
| `en-60445` | EN 60445 (IEC 60445): Identification of equipment terminals, conductor terminations and conductors | CENELEC / IEC; adopted in Bulgaria as a БДС EN standard | — | https://webstore.iec.ch | not consulted (paid standard) | Copyrighted — not reproduced. | Named only. The colours used (L brown/black/grey, N blue, PE green-and-yellow) are the widely published harmonised convention, not checked against the text. |
| `iec-60529` | IEC 60529: Degrees of protection provided by enclosures (IP Code) | International Electrotechnical Commission | — | https://webstore.iec.ch | not consulted (paid standard) | Copyrighted — not reproduced. | Named only. The IP digit meanings used are the widely published summary; not checked against the standard text. |
| `iec-61140` | IEC 61140: Protection against electric shock — Common aspects for installation and equipment | International Electrotechnical Commission | — | https://webstore.iec.ch | not consulted (paid standard) | Copyrighted — not reproduced. | Named only, as the origin of protection classes 0, I, II, III; descriptions are the widely published summary. |
| `iec-61851-1` | IEC 61851-1: Electric vehicle conductive charging system — General requirements | International Electrotechnical Commission | — | https://webstore.iec.ch | not consulted (paid standard) | Copyrighted — not reproduced. | Named only, as the origin of the charging-mode names (Modes 1–4). No requirements quoted. |
| `iec-60038` | IEC 60038: IEC standard voltages | International Electrotechnical Commission | — | https://webstore.iec.ch | not consulted (paid standard) | Copyrighted — not reproduced. | Named only, as the origin of the nominal 230/400 V low-voltage system, which is widely published. No tolerances or other values are quoted from it. |
| `iec-60947-4-1` | IEC 60947-4-1: Low-voltage switchgear and controlgear — Contactors and motor-starters | International Electrotechnical Commission | — | https://webstore.iec.ch | not consulted (paid standard) | Copyrighted — not reproduced. | Named only, as the origin of contactor utilisation categories (e.g. AC-1, AC-3), whose names are widely published. No ratings or definitions are quoted from it. |
| `iec-61010-1` | IEC 61010-1: Safety requirements for electrical equipment for measurement, control and laboratory use | International Electrotechnical Commission | — | https://webstore.iec.ch | not consulted (paid standard) | Copyrighted — not reproduced. | Named only, as the origin of measurement categories CAT II–IV. Category descriptions are the widely published summary. |
| `iec-60479-1` | IEC 60479-1 (IEC TS 60479-1): Effects of current on human beings and livestock | International Electrotechnical Commission | — | https://webstore.iec.ch | not consulted (paid standard) | Copyrighted. | Mentioned only as the reference where body-impedance and current-effect data are defined. The app gives qualitative statements and deliberately avoids quoting threshold tables. |
| `bg-mon` | Учебни програми по физика и астрономия (Ministry of Education and Science, Bulgaria) | Министерство на образованието и науката (МОН) | — | https://www.mon.bg | attempted 2026-11-28: the site refused automated requests (HTTP 403) | Official publication. | NOT INSPECTED (site refused automated access). Track A alignment therefore remains provisional. |
| `bg-sppoo-2024` | Списък на професиите за професионално образование и обучение (СППОО), approved by Order РД09-2230/09.08.2024; amended by Order РД09-30/08.01.2026 | Министерство на образованието и науката; published by НАПОО | — | https://www.navet.government.bg/bg/spisak-na-profesiite-za-poo/ | 2026-11-28 | Official publication. | Read 2026-11-28: profession 071302 „Електрически инсталации“ in field 0713 „Електротехника и енергетика“, qualification levels II and III (НКР/ЕКР 3 and 4); unchanged in the 2026 amendment. The former code 522010 „Електротехник“ belongs to the superseded list. |
| `bg-dos-071302` | Наредба № 82 от 3.12.2025 г. — държавен образователен стандарт за придобиване на квалификация по професията „Електрически инсталации“ (071302) | Министър на образованието и науката; ДВ бр. 105 от 6.12.2025 г. | — | https://www.navet.government.bg/bg/media/naredba-82-ot-3.12.2025-dos-elektricheski-instalaczii-dv-105-06.12.2025.pdf | 2026-11-28 | Official legal text (normative acts are not subject to copyright in Bulgaria under the Copyright Act, art. 4). | Downloaded and read 2026-11-28 (39 pages). Its 14 units and 49 learning outcomes are reproduced by title on the Syllabus mapping page, with this app’s own English glosses and coverage ratings. |
| `bg-naredba3` | Наредба № 3 за устройството на електрическите уредби и електропроводните линии (Bulgarian ordinance on electrical installations) | Republic of Bulgaria | — | https://lex.bg | not accessed | Official legal text. | NOT INSPECTED. Named only as an example of the jurisdiction-specific rules your course will teach. No requirement from it is stated in this app. |

## Lesson-level citations

### Measurement, quantities and SI units (`hs-measurement`)
- `osx-cp2e` — Chapter 1, section 1.2 “Physical Quantities and Units” and section 1.3 “Accuracy, Precision, and Significant Figures”. *Used for:* Scope and conventions of SI units, prefixes and significant figures.
- `bipm-si` — Sections 2 (base units, 2019 definitions) and 3 (prefixes). *Used for:* Base-unit list and prefix values.
- `osx-physics` — Chapter 1 “What is Physics?”, section on the language of physics (units, significant figures). *Used for:* School-level framing.

### Estimation, uncertainty and significant figures (`hs-uncertainty`)
- `osx-cp2e` — Chapter 1 “Introduction: The Nature of Science and Physics”, sections 1.3 “Accuracy, Precision, and Significant Figures” and 1.4 “Approximation”. *Used for:* Accuracy, precision, uncertainty, percentage uncertainty, significant figures and approximation.
- `osx-physics` — Chapter 1 “What is Physics?”, section 1.3 “The Language of Physics: Physical Quantities and Units” (accuracy, precision and significant figures). *Used for:* School-level framing.
- `bipm-si` — SI Brochure, chapter 5 on writing values of quantities. *Used for:* Conventions for writing a value with its unit.

### Density (`hs-density`)
- `osx-cp2e` — Chapter 11 “Fluid Statics”, section 11.2 “Density” (including the table of densities). *Used for:* Definition, units and typical density values.
- `osx-physics` — Chapter 1 “What is Physics?”, section 1.3 “The Language of Physics: Physical Quantities and Units”. *Used for:* School-level framing of derived quantities.

### Scalars and vectors (`hs-scalars-vectors`)
- `osx-cp2e` — Chapter 2 “Kinematics”, section 2.2 “Vectors, Scalars, and Coordinate Systems”; Chapter 3 “Two-Dimensional Kinematics”, sections 3.2 “Vector Addition and Subtraction: Graphical Methods” and 3.3 “Vector Addition and Subtraction: Analytical Methods”. *Used for:* Scalars and vectors; head-to-tail and component addition.
- `osx-physics` — Chapter 5 “Motion in Two Dimensions”, sections 5.1 “Vector Addition and Subtraction: Graphical Methods” and 5.2 “Vector Addition and Subtraction: Analytical Methods”. *Used for:* School-level framing and examples.

### Position, speed, velocity and position–time graphs (`hs-speed-graphs`)
- `osx-cp2e` — Chapter 2 “Kinematics”, sections 2.1 “Displacement”, 2.3 “Time, Velocity, and Speed” and 2.8 “Graphical Analysis of One-Dimensional Motion”. *Used for:* Definitions of displacement, speed, velocity; reading x–t graphs.
- `osx-physics` — Chapter 2 “Motion in One Dimension”, sections on displacement, speed and velocity, and position vs. time graphs. *Used for:* School-level framing.

### Acceleration and velocity–time graphs (`hs-acceleration`)
- `osx-cp2e` — Chapter 2 “Kinematics”, sections 2.4 “Acceleration”, 2.5 “Motion Equations for Constant Acceleration in One Dimension” and 2.8 “Graphical Analysis of One-Dimensional Motion”. *Used for:* Definition of acceleration, constant-acceleration equations, v–t graph interpretation.
- `osx-physics` — Chapter 3 “Acceleration”, sections on acceleration and representing acceleration with equations and graphs. *Used for:* School-level framing.

### Free fall (`hs-free-fall`)
- `osx-cp2e` — Chapter 2 “Kinematics”, section 2.7 “Falling Objects”; Chapter 5 “Further Applications of Newton’s Laws”, section 5.2 “Drag Forces”. *Used for:* Free-fall equations, sign convention, symmetry; drag and terminal velocity.
- `osx-physics` — Chapter 3 “Acceleration”, sections 3.1 “Acceleration” and 3.2 “Representing Acceleration with Equations and Graphs”. *Used for:* School-level framing.

### Projectile motion (extension) (`hs-projectiles`)
- `osx-cp2e` — Chapter 3 “Two-Dimensional Kinematics”, sections 3.1 “Kinematics in Two Dimensions: An Introduction” and 3.4 “Projectile Motion”. *Used for:* Independence of components, projectile equations, range formula.
- `osx-physics` — Chapter 5 “Motion in Two Dimensions”, section 5.3 “Projectile Motion”. *Used for:* School-level framing and examples.

### Forces, Newton’s laws and free-body diagrams (`hs-forces`)
- `osx-cp2e` — Chapter 4 “Dynamics: Force and Newton’s Laws of Motion”, sections 4.2–4.4 (Newton’s three laws), 4.5 “Normal, Tension, and Other Examples of Forces”, 4.6 “Problem-Solving Strategies”; Chapter 5, section 5.1 “Friction”. *Used for:* Laws of motion, free-body diagram method, friction model.
- `osx-physics` — Chapter 4 “Forces and Newton’s Laws of Motion”. *Used for:* School-level framing.

### Friction (`hs-friction`)
- `osx-cp2e` — Chapter 5 “Further Applications of Newton’s Laws: Friction, Drag, and Elasticity”, section 5.1 “Friction” (including the table of coefficients). *Used for:* Static and kinetic friction model, coefficients, slope and braking examples.
- `osx-physics` — Chapter 5 “Motion in Two Dimensions”, section 5.4 “Inclined Planes”. *Used for:* Friction on slopes; school-level framing.

### Equilibrium and moments (`hs-equilibrium`)
- `osx-cp2e` — Chapter 9 “Statics and Torque”, sections 9.1 “The First Condition for Equilibrium”, 9.2 “The Second Condition for Equilibrium”, 9.3 “Stability” and 9.4 “Applications of Statics, Including Problem-Solving Strategies”. *Used for:* Torque (moment), conditions for equilibrium, stability, support-force problems.

### Gravitation (`hs-gravitation`)
- `osx-cp2e` — Chapter 6 “Uniform Circular Motion and Gravitation”, sections 6.5 “Newton’s Universal Law of Gravitation” and 6.6 “Satellites and Kepler’s Laws: An Argument for Simplicity”. *Used for:* Law of gravitation, field strength, weightlessness, the Moon test.
- `osx-physics` — Chapter 7 “Newton’s Law of Gravitation”. *Used for:* School-level framing.

### Circular motion (extension) (`hs-circular-motion`)
- `osx-cp2e` — Chapter 6 “Uniform Circular Motion and Gravitation”, sections 6.1 “Rotation Angle and Angular Velocity”, 6.2 “Centripetal Acceleration”, 6.3 “Centripetal Force” and 6.4 “Fictitious Forces and Non-inertial Frames: The Coriolis Force”. *Used for:* Centripetal acceleration and force, fictitious forces.
- `osx-physics` — Chapter 6 “Circular and Rotational Motion”. *Used for:* School-level framing.

### Work, energy and power (`hs-work-energy-power`)
- `osx-cp2e` — Chapter 7 “Work, Energy, and Energy Resources”, sections 7.1 “Work: The Scientific Definition”, 7.2 “Kinetic Energy and the Work-Energy Theorem”, 7.3 “Gravitational Potential Energy”, 7.6 “Conservation of Energy”, 7.7 “Power”. *Used for:* Definitions of work, energy, power; efficiency; kWh.
- `osx-physics` — Chapter 9 “Work, Energy, and Simple Machines”. *Used for:* School-level framing.

### Conservation of energy (`hs-energy-conservation`)
- `osx-cp2e` — Chapter 7 “Work, Energy, and Energy Resources”, sections 7.3 “Gravitational Potential Energy”, 7.5 “Nonconservative Forces” and 7.6 “Conservation of Energy”. *Used for:* Conservation of mechanical energy, dissipation, efficiency.
- `osx-physics` — Chapter 9 “Work, Energy, and Simple Machines”, section 9.2 “Mechanical Energy and Conservation of Energy”. *Used for:* School-level framing and examples.

### Momentum and impulse (`hs-momentum`)
- `osx-cp2e` — Chapter 8 “Linear Momentum and Collisions”, sections 8.1 “Linear Momentum and Force”, 8.2 “Impulse”, 8.3 “Conservation of Momentum”, 8.4 “Elastic Collisions in One Dimension” and 8.5 “Inelastic Collisions in One Dimension”. *Used for:* Momentum, impulse, conservation, elastic and inelastic collisions.
- `osx-physics` — Chapter 8 “Momentum”. *Used for:* School-level framing, safety examples.

### Simple machines (`hs-simple-machines`)
- `osx-cp2e` — Chapter 9 “Statics and Torque”, section 9.5 “Simple Machines”. *Used for:* Levers, pulleys, inclined planes, mechanical advantage and efficiency.
- `osx-physics` — Chapter 9 “Work, Energy, and Simple Machines”, section 9.3 “Simple Machines”. *Used for:* School-level framing and examples.

### Pressure (`hs-pressure`)
- `osx-cp2e` — Chapter 11 “Fluid Statics”, sections 11.1 “What Is a Fluid?” and 11.3 “Pressure”. *Used for:* Definition of pressure, units, everyday examples.

### Pressure in fluids and the atmosphere (`hs-fluid-pressure`)
- `osx-cp2e` — Chapter 11 “Fluid Statics”, sections 11.4 “Variation of Pressure with Depth in a Fluid”, 11.5 “Pascal’s Principle” and 11.6 “Gauge Pressure, Absolute Pressure, and Pressure Measurement”. *Used for:* Hydrostatic pressure, Pascal’s principle, hydraulics, gauge and absolute pressure, barometers.

### Buoyancy (`hs-buoyancy`)
- `osx-cp2e` — Chapter 11 “Fluid Statics”, section 11.7 “Archimedes’ Principle”. *Used for:* Derivation of the buoyant force, floating, fraction submerged, density measurement.

### Temperature and heat (`hs-temperature-heat`)
- `osx-cp2e` — Chapter 13 “Temperature, Kinetic Theory, and the Gas Laws”, section 13.1 “Temperature”; Chapter 14 “Heat and Heat Transfer Methods”, sections 14.1 “Heat”, 14.2 “Temperature Change and Heat Capacity” and 14.3 “Phase Change and Latent Heat”. *Used for:* Temperature scales, heat, specific heat capacity table, latent heat values.
- `osx-physics` — Chapter 11 “Thermal Energy, Heat, and Work”, sections 11.1 “Temperature and Thermal Energy”, 11.2 “Heat, Specific Heat, and Heat Transfer” and 11.3 “Phase Change and Latent Heat”. *Used for:* School-level framing.

### Heat transfer (`hs-heat-transfer`)
- `osx-cp2e` — Chapter 14 “Heat and Heat Transfer Methods”, sections 14.4 “Heat Transfer Methods”, 14.5 “Conduction”, 14.6 “Convection” and 14.7 “Radiation”. *Used for:* Three modes of heat transfer, conduction equation, conductivities, radiation.
- `osx-physics` — Chapter 11 “Thermal Energy, Heat, and Work”, section 11.2 “Heat, Specific Heat, and Heat Transfer”. *Used for:* School-level framing.

### Gases (`hs-gases`)
- `osx-cp2e` — Chapter 13 “Temperature, Kinetic Theory, and the Gas Laws”, sections 13.3 “The Ideal Gas Law” and 13.4 “Kinetic Theory: Atomic and Molecular Explanation of Pressure and Temperature”. *Used for:* Gas laws, ideal-gas equation, mole, kinetic interpretation.

### Elementary thermodynamics (`hs-thermodynamics-intro`)
- `osx-cp2e` — Chapter 15 “Thermodynamics”, sections 15.1 “The First Law of Thermodynamics”, 15.3 “Introduction to the Second Law of Thermodynamics: Heat Engines and Their Efficiency”, 15.4 “Carnot’s Perfect Heat Engine: The Second Law of Thermodynamics Restated” and 15.5 “Applications of Thermodynamics: Heat Pumps and Refrigerators”. *Used for:* First law and sign convention, heat engines, Carnot efficiency, COP of heat pumps and refrigerators.
- `osx-physics` — Chapter 12 “Thermodynamics”. *Used for:* School-level framing.

### Oscillations (`hs-oscillations`)
- `osx-cp2e` — Chapter 16 “Oscillatory Motion and Waves”, sections 16.1 “Hooke’s Law: Stress and Strain Revisited”, 16.2 “Period and Frequency in Oscillations”, 16.3 “Simple Harmonic Motion: A Special Periodic Motion”, 16.4 “The Simple Pendulum”, 16.7 “Damped Harmonic Motion” and 16.8 “Forced Oscillations and Resonance”. *Used for:* Period and frequency, SHM, pendulum and spring periods, damping, resonance.
- `osx-physics` — Chapter 5 “Motion in Two Dimensions”, section 5.5 “Simple Harmonic Motion”. *Used for:* School-level framing.

### Waves (`hs-waves`)
- `osx-cp2e` — Chapter 16 “Oscillatory Motion and Waves”, sections 16.9 “Waves”, 16.10 “Superposition and Interference” and 16.11 “Energy in Waves: Intensity”. *Used for:* Wave types, v = fλ, superposition, energy transport.
- `osx-physics` — Chapter 13 “Waves and Their Properties”, sections 13.1 “Types of Waves”, 13.2 “Wave Properties: Speed, Amplitude, Frequency, and Period” and 13.3 “Wave Interaction: Superposition and Interference”. *Used for:* School-level framing and examples.

### Sound (`hs-sound`)
- `osx-cp2e` — Chapter 17 “Physics of Hearing”, sections 17.1 “Sound”, 17.2 “Speed of Sound, Frequency, and Wavelength”, 17.3 “Sound Intensity and Sound Level” and 17.7 “Ultrasound”. *Used for:* Nature and speed of sound, decibels, hearing range, ultrasound.
- `osx-physics` — Chapter 14 “Sound”, sections 14.1 “Speed of Sound, Frequency, and Wavelength”, 14.2 “Sound Intensity and Sound Level” and 14.4 “Sound Interference and Resonance”. *Used for:* School-level framing.

### Electric charge and electric fields (`hs-charge-field`)
- `osx-cp2e` — Chapter 18 “Electric Charge and Electric Field”, sections 18.1 “Static Electricity and Charge: Conservation of Charge”, 18.2 “Conductors and Insulators”, 18.3 “Coulomb’s Law”, 18.4 “Electric Field: Concept of a Field Revisited” and 18.5 “Electric Field Lines: Multiple Charges”. *Used for:* Charge, charging by friction and induction, Coulomb’s law, field and field lines.
- `osx-physics` — Chapter 18 “Static Electricity”. *Used for:* School-level framing.

### Charge, current, voltage and resistance (`hs-electrical-quantities`)
- `osx-cp2e` — Chapter 19, section 19.1 “Electric Potential Energy: Potential Difference”; Chapter 20, sections 20.1 “Current”, 20.2 “Ohm’s Law: Resistance and Simple Circuits”, 20.4 “Electric Power and Energy”. *Used for:* Definitions of current, potential difference, resistance and electric power.
- `osx-physics` — Chapter 19 “Electrical Circuits”, sections on current, resistance and power. *Used for:* School-level framing.

### Simple circuits (`hs-simple-circuits`)
- `osx-cp2e` — Chapter 21 “Circuits and DC Instruments”, sections 21.1 “Resistors in Series and Parallel” and 21.4 “DC Voltmeters and Ammeters”. *Used for:* Series and parallel rules, meter placement.
- `osx-physics` — Chapter 19 “Electrical Circuits”, sections 19.2 “Series Circuits” and 19.3 “Parallel Circuits”. *Used for:* School-level framing.

### Electrical energy at home (`hs-household-energy`)
- `osx-cp2e` — Chapter 20 “Electric Current, Resistance, and Ohm’s Law”, sections 20.4 “Electric Power and Energy” and 20.6 “Electric Hazards and the Human Body”. *Used for:* Electrical power and energy, kWh, costs; hazards.
- `osx-physics` — Chapter 19 “Electrical Circuits”, section 19.4 “Electric Power”. *Used for:* School-level framing.

### Magnetism (`hs-magnetism`)
- `osx-cp2e` — Chapter 22 “Magnetism”, sections 22.1 “Magnets”, 22.2 “Ferromagnets and Electromagnets”, 22.3 “Magnetic Fields and Magnetic Field Lines”, 22.7 “Magnetic Force on a Current-Carrying Conductor” and 22.9 “Magnetic Fields Produced by Currents: Ampere’s Law”. *Used for:* Poles, materials, field lines, electromagnets, force on a conductor, field of a current.
- `osx-physics` — Chapter 20 “Magnetism”, sections 20.1 “Magnetic Fields, Field Lines, and Force” and 20.2 “Motors, Generators, and Transformers”. *Used for:* School-level framing.

### Electromagnetic induction (`hs-induction`)
- `osx-cp2e` — Chapter 23 “Electromagnetic Induction, AC Circuits, and Electrical Technologies”, sections 23.1 “Induced Emf and Magnetic Flux”, 23.2 “Faraday’s Law of Induction: Lenz’s Law”, 23.5 “Electric Generators” and 23.7 “Transformers”. *Used for:* Induction, Faraday’s and Lenz’s laws, generators, transformers.
- `osx-physics` — Chapter 20 “Magnetism”, sections 20.2 “Motors, Generators, and Transformers” and 20.3 “Electromagnetic Induction”. *Used for:* School-level framing.

### Light and reflection (`hs-light-reflection`)
- `osx-cp2e` — Chapter 25 “Geometric Optics”, sections 25.1 “The Ray Aspect of Light” and 25.2 “The Law of Reflection”; Chapter 24 “Electromagnetic Waves”, section 24.3 “The Electromagnetic Spectrum”. *Used for:* Ray model, law of reflection, plane mirrors, spectrum.
- `osx-physics` — Chapter 15 “Light”, section 15.1 “The Electromagnetic Spectrum”; Chapter 16 “Mirrors and Lenses”, section 16.1 “Reflection”. *Used for:* School-level framing.

### Refraction (`hs-refraction`)
- `osx-cp2e` — Chapter 25 “Geometric Optics”, sections 25.3 “The Law of Refraction”, 25.4 “Total Internal Reflection” and 25.5 “Dispersion: The Rainbow and Prisms”. *Used for:* Refractive index, Snell’s law, critical angle, fibres, dispersion.
- `osx-physics` — Chapter 16 “Mirrors and Lenses”, section 16.2 “Refraction”. *Used for:* School-level framing.

### Mirrors and lenses (`hs-lenses`)
- `osx-cp2e` — Chapter 25 “Geometric Optics”, sections 25.6 “Image Formation by Lenses” and 25.7 “Image Formation by Mirrors”; Chapter 26 “Vision and Optical Instruments”, sections 26.1 “Physics of the Eye” and 26.2 “Vision Correction”. *Used for:* Ray diagrams, thin-lens equation, magnification, eye and vision correction.
- `osx-physics` — Chapter 16 “Mirrors and Lenses”, section 16.3 “Lenses”. *Used for:* School-level framing.

### Atoms (`hs-atoms`)
- `osx-cp2e` — Chapter 30 “Atomic Physics”, sections 30.1 “Discovery of the Atom” and 30.3 “Bohr’s Theory of the Hydrogen Atom”; Chapter 31 “Radioactivity and Nuclear Physics”, section 31.3 “Substructure of the Nucleus”. *Used for:* Rutherford scattering, nuclear model, Bohr levels and spectra, nuclide notation and isotopes.
- `osx-physics` — Chapter 22 “The Atom”, section 22.1 “The Structure of the Atom”. *Used for:* School-level framing.

### Radioactivity and nuclear energy (`hs-nuclear`)
- `osx-cp2e` — Chapter 31 “Radioactivity and Nuclear Physics”, sections 31.1 “Nuclear Radioactivity”, 31.2 “Radiation Detection and Detectors”, 31.4 “Nuclear Decay and Conservation Laws” and 31.5 “Half-Life and Activity”; Chapter 32 “Medical Applications of Nuclear Physics”, sections 32.5 “Fusion” and 32.6 “Fission”. *Used for:* Radiation types, decay equations, half-life and activity, fission and fusion.
- `osx-physics` — Chapter 22 “The Atom”, sections 22.2 “Nuclear Forces and Radioactivity”, 22.3 “Half Life and Radiometric Dating” and 22.4 “Nuclear Fission and Fusion”. *Used for:* School-level framing.

### Introducing quantum ideas (extension) (`hs-quantum-intro`)
- `osx-cp2e` — Chapter 29 “Quantum Physics”, sections 29.1 “Quantization of Energy”, 29.2 “The Photoelectric Effect”, 29.3 “Photon Energies and the Electromagnetic Spectrum” and 29.6 “The Wave Nature of Matter”. *Used for:* Photons, photoelectric equation, photon energies, wave–particle duality.
- `osx-physics` — Chapter 21 “The Quantum Nature of Light”, sections 21.1 “Planck and Quantum Nature of Light”, 21.2 “Einstein and the Photoelectric Effect” and 21.3 “The Dual Nature of Light”. *Used for:* School-level framing.

### Ohm’s law, its limits, and electrical power (`el-ohms-law-power`)
- `osx-cp2e` — Chapter 20, sections 20.2 “Ohm’s Law: Resistance and Simple Circuits”, 20.3 “Resistance and Resistivity” (incl. temperature variation) and 20.4 “Electric Power and Energy”. *Used for:* Ohm’s law and its limits, resistivity values, power forms.
- `osx-up2` — Chapter 9 “Current and Resistance”, sections 9.3 “Resistivity and Resistance”, 9.4 “Ohm’s Law” and 9.5 “Electrical Energy and Power”. *Used for:* Distinction between the definition R = V/I and ohmic behaviour.
- `phet` — Ohm’s Law simulation (optional external activity, link only). *Used for:* Optional external visualisation.

### Conductors, insulators and the effect of temperature (`el-conductors-insulators`)
- `osx-cp2e` — Chapter 20 “Electric Current, Resistance, and Ohm’s Law”, section 20.3 “Resistance and Resistivity” (resistivity and temperature-coefficient tables; temperature variation). *Used for:* Resistivity values, α values, the linear temperature model, the filament example idea.
- `osx-up2` — Chapter 9 “Current and Resistance”, section 9.3 “Resistivity and Resistance”. *Used for:* Microscopic picture of conduction and temperature dependence.
- `bg-dos-071302` — Section 3.2, ЕРУ 3 (РУ 3.1) and ЕРУ 12 (РУ 12.1). *Used for:* Scope: resistance among the basic quantities; conductor calculations.

### Conductor resistance and illustrative voltage drop (`el-conductor-resistance`)
- `osx-cp2e` — Chapter 20, section 20.3 “Resistance and Resistivity”. *Used for:* R = ρL/A, resistivity values, temperature coefficient.
- `bg-dos-071302` — Section 3.2, ЕРУ 12, РУ 12.1. *Used for:* Scope: calculations of loads and conductor cross-sections (here only the physics and arithmetic).
- `iec-60364` — Parts on selection of wiring systems (named only; not consulted). *Used for:* Identifying that real cable selection follows separate normative procedures. No requirement is quoted.

### Series and parallel circuits with simulated measurements (`el-series-parallel`)
- `osx-cp2e` — Chapter 21 “Circuits and DC Instruments”, sections 21.1 “Resistors in Series and Parallel”, 21.3 “Kirchhoff’s Rules”, 21.4 “DC Voltmeters and Ammeters”. *Used for:* Series/parallel rules, Kirchhoff’s laws, meter connection and loading.
- `phet` — Circuit Construction Kit: DC (optional external activity, link only). *Used for:* Optional free-form exploration beyond this lesson’s scoped simulator.

### Power, efficiency and heating (`el-power-efficiency`)
- `osx-cp2e` — Chapter 7, sections 7.6 “Conservation of Energy” and 7.7 “Power”; Chapter 14, section 14.2 “Temperature Change and Heat Capacity”; Chapter 20, section 20.4 “Electric Power and Energy”. *Used for:* Efficiency, power, specific heat capacity, electrical energy and its cost in kWh.
- `osx-up2` — Chapter 9, section 9.5 “Electrical Energy and Power”. *Used for:* Joule heating in conductors.
- `bg-dos-071302` — Section 3.2, ЕРУ 3 (РУ 3.1) and ЕРУ 12 (РУ 12.1). *Used for:* Scope: electrical power and energy; calculations of loads.

### Loads, load profiles and load estimation (illustrative) (`el-load-estimation`)
- `osx-cp2e` — Chapter 20, section 20.4 “Electric Power and Energy”; Chapter 21, section 21.1 “Resistors in Series and Parallel”. *Used for:* Electrical energy in kWh; parallel loads.
- `bg-dos-071302` — Section 3.2, ЕРУ 4 (РУ 4.4) and ЕРУ 12 (РУ 12.1). *Used for:* Scope: types of loads and load profiles; calculations of loads.

### Kirchhoff’s laws for networks with more than one source (`el-kirchhoff`)
- `osx-cp2e` — Chapter 21 “Circuits and DC Instruments”, section 21.3 “Kirchhoff’s Rules”. *Used for:* The two rules, sign conventions, worked approach.
- `osx-up2` — Chapter 10 “Direct-Current Circuits”, section 10.3 “Kirchhoff’s Rules”. *Used for:* Systematic method and independence of equations.
- `bg-dos-071302` — Section 3.2, ЕРУ 3, РУ 3.1. *Used for:* Scope: Ohm’s and Kirchhoff’s laws; circuits with one and more loads.

### Reading circuit diagrams: symbols, connections and drawing types (`el-circuit-diagrams`)
- `bg-dos-071302` — Section 3.2, ЕРУ 3 (РУ 3.2), ЕРУ 5 (РУ 5.1) and ЕРУ 10 (РУ 10.1–10.4). *Used for:* Scope: symbols, schematic and structural diagrams, installation plans.
- `osx-cp2e` — Chapter 21 “Circuits and DC Instruments”, section 21.1 “Resistors in Series and Parallel”. *Used for:* Reducing networks read from a diagram.
- `iec-60617` — Graphical symbols for diagrams — named only; not consulted. *Used for:* Origin of the European symbol conventions.
- `en-60445` — Identification of conductors by colours — named only; not consulted. *Used for:* Origin of the harmonised colour convention.

### Measuring instruments: how they work and how they mislead (simulated) (`el-instruments`)
- `osx-cp2e` — Chapter 21 “Circuits and DC Instruments”, section 21.4 “DC Voltmeters and Ammeters”. *Used for:* Galvanometer-based meters, shunts, multipliers, loading.
- `osx-up2` — Chapter 10 “Direct-Current Circuits”, section 10.4 “Electrical Measuring Instruments”. *Used for:* Meter resistance and its effect on measurements.
- `bg-dos-071302` — Section 3.2, ЕРУ 3 (РУ 3.3) and ЕРУ 9 (РУ 9.1, 9.3). *Used for:* Scope: instrument principles, ranges, accuracy, measurement of V, I, R, P and energy.
- `iec-61010-1` — Measurement categories — named only; not consulted. *Used for:* Origin of the CAT II/III/IV classification.

### Magnetism and induction for electricians (`el-magnetism-induction`)
- `osx-cp2e` — Chapter 22 “Magnetism”, sections 22.2 “Ferromagnets and Electromagnets”, 22.3 “Magnetic Fields and Magnetic Field Lines”, 22.7 “Magnetic Force on a Current-Carrying Conductor”, 22.9 “Magnetic Fields Produced by Currents: Ampere’s Law”; Chapter 23 “Electromagnetic Induction, AC Circuits, and Electrical Technologies”, sections 23.1 “Induced Emf and Magnetic Flux”, 23.2 “Faraday’s Law of Induction: Lenz’s Law”, 23.4 “Eddy Currents and Magnetic Damping”. *Used for:* Field of a current, solenoid, force on a conductor, flux, Faraday’s and Lenz’s laws, eddy currents.
- `osx-up2` — Chapter 12 “Sources of Magnetic Fields”, sections 12.2 “Magnetic Field Due to a Thin Straight Wire” and 12.6 “Solenoids and Toroids”; Chapter 13 “Electromagnetic Induction”, sections 13.1 “Faraday’s Law” and 13.2 “Lenz's Law”. *Used for:* Derivations and conditions of the field formulas; sign convention of Faraday’s law.
- `bg-dos-071302` — Section 3.2, ЕРУ 3 (РУ 3.1) and ЕРУ 13 (РУ 13.2). *Used for:* Scope: basic electrical laws; physics behind control devices.

### Inductance: coils that resist change (`el-inductance`)
- `osx-cp2e` — Chapter 23, sections 23.9 “Inductance”, 23.10 “RL Circuits” and 23.11 “Reactance, Inductive and Capacitive”. *Used for:* Self-inductance, energy in an inductor, RL time constant, inductive reactance.
- `osx-up2` — Chapter 14 “Inductance”, sections 14.2 “Self-Inductance and Inductors”, 14.3 “Energy in a Magnetic Field”, 14.4 “RL Circuits”. *Used for:* Solenoid inductance and the exponential solutions.
- `bg-dos-071302` — Section 3.2, ЕРУ 3 (РУ 3.1) and ЕРУ 13 (РУ 13.2). *Used for:* Scope: basic electrical laws; behaviour of coils in control devices.

### Capacitance: storing charge and energy (`el-capacitance`)
- `osx-cp2e` — Chapter 19, sections 19.5 “Capacitors and Dielectrics”, 19.6 “Capacitors in Series and Parallel”, 19.7 “Energy Stored in Capacitors”; Chapter 21, section 21.6 “DC Circuits Containing Resistors and Capacitors”. *Used for:* Capacitance, dielectrics, combinations, stored energy, RC charging and discharging.
- `osx-up2` — Chapter 8 “Capacitance”, sections 8.1–8.4; Chapter 10, section 10.5 “RC Circuits”. *Used for:* Derivations and the exponential solutions.
- `bg-dos-071302` — Section 3.2, ЕРУ 3 (РУ 3.1, 3.4). *Used for:* Scope: basic electrical quantities; hazards and safety.

### Alternating current: frequency, amplitude, phase and RMS (`el-ac-rms`)
- `osx-cp2e` — Chapter 20, section 20.5 “Alternating Current versus Direct Current” (RMS values, average power). *Used for:* RMS definition and AC power for resistive loads.
- `osx-up2` — Chapter 15 “Alternating-Current Circuits”, sections 15.1 “AC Sources” and 15.4 “Power in an AC Circuit”. *Used for:* Phase relationships; power with RMS values.

### Reactance and impedance (`el-impedance`)
- `osx-cp2e` — Chapter 23, sections 23.11 “Reactance, Inductive and Capacitive” and 23.12 “RLC Series AC Circuits”. *Used for:* Reactances, phase relations, series impedance, resonance.
- `osx-up2` — Chapter 15 “Alternating-Current Circuits”, sections 15.2 “Simple AC Circuits”, 15.3 “RLC Series Circuits with AC” and 15.5 “Resonance in an AC Circuit”. *Used for:* Phasor treatment and resonance.
- `bg-dos-071302` — Section 3.2, ЕРУ 3 (РУ 3.1). *Used for:* Scope: basic electrical quantities and laws (DC vs AC).

### Real, reactive and apparent power; power factor (`el-power-factor`)
- `osx-cp2e` — Chapter 23, section 23.12 “RLC Series AC Circuits” (power and power factor). *Used for:* Average power and power factor.
- `osx-up2` — Chapter 15, section 15.4 “Power in an AC Circuit”. *Used for:* Average power, power factor.
- `bg-dos-071302` — Section 3.2, ЕРУ 4 (РУ 4.4) and ЕРУ 12 (РУ 12.1). *Used for:* Scope: kinds of loads; calculations of loads.

### AC circuits with complex phasors (optional) (`el-phasors`)
- `osx-up2` — Chapter 15 “Alternating-Current Circuits”, sections 15.2, 15.3 and 15.4. *Used for:* Phasor representation, impedance, power in AC circuits.
- `osx-algtrig2e` — Chapter 10, section 10.5 “Polar Form of Complex Numbers”. *Used for:* Complex arithmetic in polar form.
- `bg-dos-071302` — Section 3.2, ЕРУ 3 (РУ 3.1). *Used for:* Scope: AC laws (optional extension beyond the standard’s level).

### Transformers: changing AC voltage (`el-transformers`)
- `osx-cp2e` — Chapter 23, sections 23.4 “Eddy Currents and Magnetic Damping” and 23.7 “Transformers”. *Used for:* Turns ratio, current ratio, power conservation, transmission at high voltage, eddy currents in cores.
- `osx-up2` — Chapter 14, section 14.1 “Mutual Inductance”; Chapter 15, section 15.6 “Transformers”. *Used for:* Mutual induction and the ideal transformer.
- `osx-physics` — Chapter 20 “Magnetism”, section 20.2 “Motors, Generators, and Transformers”. *Used for:* School-level framing.
- `bg-dos-071302` — Section 3.2, ЕРУ 4 (РУ 4.2). *Used for:* Scope: components of the power system.

### The electric power system (conceptual) (`el-energy-system`)
- `osx-cp2e` — Chapter 7, section 7.9 “World Energy Use”; Chapter 23, sections 23.5 “Electric Generators” and 23.7 “Transformers”. *Used for:* Energy sources, generators, transmission at high voltage.
- `osx-physics` — Chapter 20 “Magnetism”, section 20.2 “Motors, Generators, and Transformers”. *Used for:* School-level framing of generation and transmission.
- `bg-dos-071302` — Section 3.2, ЕРУ 4 (РУ 4.1, 4.2, 4.3, 4.5, 4.6). *Used for:* Scope: energy system structure, power-system components, sources, energy transition, digitalisation and smart grids.

### Single-phase supply: line, neutral and protective conductor (`el-single-phase`)
- `osx-cp2e` — Chapter 20, section 20.5 “Alternating Current versus Direct Current”; Chapter 23, section 23.8 “Electrical Safety: Systems and Devices”. *Used for:* AC supply, three-wire systems, the roles of live, neutral and earth conductors.
- `en-60445` — Conductor identification by colour (named only). *Used for:* Usual colours of L, N and PE; real installations may differ.
- `iec-60038` — Standard voltages (named only). *Used for:* The nominal 230/400 V low-voltage system.
- `bg-dos-071302` — Section 3.2, ЕРУ 3 (РУ 3.1, 3.4) and ЕРУ 9 (РУ 9.1). *Used for:* Scope: basic quantities and safety; checking soundness by measurement.

### Three-phase supply: 230/400 V, star and delta, and the neutral (`el-three-phase`)
- `osx-cp2e` — Chapter 20, section 20.5 “Alternating Current versus Direct Current”; Chapter 23, section 23.5 “Electric Generators”. *Used for:* Sinusoidal AC and generators (OpenStax does not treat three-phase systems in depth; the three-phase relationships here are standard electrical-engineering results).
- `osx-algtrig2e` — Chapter 8 “Periodic Functions”, section “Graphs of the Sine and Cosine Functions”. *Used for:* Phase-shifted sinusoids.
- `iec-60038` — Standard voltages (named only). *Used for:* The nominal 230/400 V three-phase low-voltage system.
- `en-60445` — Identification of L1, L2, L3, N and PE (named only). *Used for:* Conductor designations and colours.
- `bg-dos-071302` — Section 3.2, ЕРУ 4 (РУ 4.2). *Used for:* Scope: structure and components of the power system (three-phase).

### Generators and motors (`el-generators-motors`)
- `osx-cp2e` — Chapter 22, section 22.8 “Torque on a Current Loop: Motors and Meters”; Chapter 23, sections 23.5 “Electric Generators” and 23.6 “Back Emf”. *Used for:* Motor effect and torque, rotating-coil generator emf, back-emf.
- `osx-up2` — Chapter 13, section 13.6 “Electric Generators and Back Emf”. *Used for:* Generator emf and back-emf.
- `osx-physics` — Chapter 20, section 20.2 “Motors, Generators, and Transformers”. *Used for:* School-level framing.
- `bg-dos-071302` — Section 3.2, ЕРУ 4 (РУ 4.3). *Used for:* Scope: electricity sources (generators).

### Protective principles: earthing, bonding, overcurrent and residual-current protection (`el-protection`)
- `osx-cp2e` — Chapter 20, section 20.6 “Electric Hazards and the Human Body”; Chapter 23, section 23.8 “Electrical Safety: Systems and Devices”. *Used for:* Thermal and shock hazards; grounding, GFI/RCD principle; order-of-magnitude body-current effects.
- `iec-60364` — Part 4-41 (protection against electric shock) — concepts only. *Used for:* Terminology: basic, fault and additional protection; automatic disconnection of supply.
- `iec-60898-1` — Type B time–current characteristic — commonly published summary only. *Used for:* Illustrative MCB trip thresholds.
- `iec-61008-1` — Operating characteristics of general-type RCCBs — commonly published summary only. *Used for:* Illustrative RCD operating thresholds.
- `iec-60479-1` — Effects of current on human beings — cited as the reference, not quoted. *Used for:* Pointer for body-current effects.

### Earthing systems: TN-S, TN-C, TN-C-S, TT and IT (`el-earthing-systems`)
- `osx-cp2e` — Chapter 23, section 23.8 “Electrical Safety: Systems and Devices”. *Used for:* Earthing of exposed metal, three-wire systems, ground-fault interrupters (RCDs).
- `iec-60364` — Types of system earthing (letter code TN-S, TN-C, TN-C-S, TT, IT), named only; Part 4-41 concepts. *Used for:* The letter code and the general concepts. No requirements, values or tables are quoted.
- `iec-61008-1` — RCD operating characteristics (named only). *Used for:* The 30 mA rated residual operating current used as an example.
- `bg-dos-071302` — Section 3.2, ЕРУ 3 (РУ 3.4) and ЕРУ 4 (РУ 4.2). *Used for:* Scope: hazards and safety measures; components of the power system.

### Fault finding by reasoning: simulated scenarios (`el-fault-finding`)
- `osx-cp2e` — Chapter 21, sections 21.1 “Resistors in Series and Parallel” and 21.4 “DC Voltmeters and Ammeters”. *Used for:* Series–parallel behaviour and voltmeter use underlying the fault rules.
- `bg-dos-071302` — Section 3.2, ЕРУ 9 (РУ 9.1, 9.2) and ЕРУ 13 (РУ 13.1). *Used for:* Scope: checking by measurement, locating faults, diagnosing installations.
- `iec-61010-1` — Measurement categories (named only; standard not consulted). *Used for:* Pointing out that instruments must suit the circuit they are used on.

### Rating plates and markings: what the numbers and symbols mean (`el-nameplates`)
- `iec-60529` — Degrees of protection provided by enclosures (IP code), named only. *Used for:* IP digit meanings as widely published; no text quoted.
- `iec-61140` — Protection against electric shock — protection classes, named only. *Used for:* Classes I, II, III as widely described; no requirements quoted.
- `iec-60898-1` — Circuit-breaker markings (named only). *Used for:* Characteristic, rated current and boxed breaking capacity as commonly marked.
- `osx-cp2e` — Chapter 23, sections 23.7 “Transformers” and 23.8 “Electrical Safety: Systems and Devices”. *Used for:* Transformer basics; insulation and protective devices.
- `bg-dos-071302` — Section 3.2, ЕРУ 5 (РУ 5.2) and ЕРУ 12 (РУ 12.3). *Used for:* Scope: technical documentation; selecting components.

### Relays, contactors and control circuits (`el-automation-basics`)
- `osx-cp2e` — Chapter 22, sections 22.2 “Ferromagnets and Electromagnets” and 22.11 “More Applications of Magnetism”; Chapter 23, section 23.8 “Electrical Safety: Systems and Devices”. *Used for:* Electromagnets and their applications; safety devices context.
- `iec-60947-4-1` — Utilisation categories for contactors (named only; standard not consulted). *Used for:* Naming the AC-1 and AC-3 categories as examples. No ratings are quoted.
- `en-60445` — Terminal identification (named only). *Used for:* Pointing to the conventions behind A1–A2 and contact numbering; drawings and data sheets are the authority.
- `bg-dos-071302` — Section 3.2, ЕРУ 13, РУ 13.2. *Used for:* Scope: automation, signalling and control systems (here only physics and circuit logic).

### EV charging, batteries and photovoltaic systems (`el-ev-storage-res`)
- `osx-cp2e` — Chapter 21, section 21.2 “Electromotive Force: Terminal Voltage”; Chapter 20, section 20.4 “Electric Power and Energy”. *Used for:* Batteries, internal resistance, energy and power.
- `osx-up2` — Chapter 9, section 9.5 “Electrical Energy and Power”. *Used for:* Energy and power arithmetic.
- `iec-61851-1` — EV conductive charging system — charging modes, named only. *Used for:* Names of charging modes 2, 3 and 4. No requirements quoted.
- `bg-dos-071302` — Section 3.2, ЕРУ 4 (РУ 4.5). *Used for:* Scope: the energy transition and its impact on the power system.

### Motion with calculus: velocity and acceleration as derivatives (`col-calculus-motion`)
- `osx-up1` — Chapter 3 “Motion Along a Straight Line”, sections 3.2 “Instantaneous Velocity and Speed”, 3.3 “Average and Instantaneous Acceleration” and 3.6 “Finding Velocity and Displacement from Acceleration”. *Used for:* Calculus definitions; integration of acceleration with initial conditions.
- `osx-calc1` — Chapter 3 section 3.4 “Derivatives as Rates of Change”; Chapter 5 section 5.4 “Integration Formulas and the Net Change Theorem”. *Used for:* Rates of change; net change theorem (displacement vs distance).

### Dimensional analysis and estimation (`col-dimensional-analysis`)
- `osx-up1` — Chapter 1 “Units and Measurement”, sections 1.4 “Dimensional Analysis” and 1.5 “Estimates and Fermi Calculations”. *Used for:* Dimensions, consistency checks, Fermi estimates.
- `bipm-si` — SI Brochure, section 2.3.3 on dimensions of quantities. *Used for:* Base dimensions and their symbols.

### Vectors in two and three dimensions (`col-vectors`)
- `osx-up1` — Chapter 2 “Vectors”, sections 2.2 “Coordinate Systems and Components of a Vector”, 2.3 “Algebra of Vectors” and 2.4 “Products of Vectors”. *Used for:* Unit-vector notation, dot and cross products, right-hand rule.

### Motion in two dimensions (`col-projectiles`)
- `osx-up1` — Chapter 4 “Motion in Two and Three Dimensions”, sections 4.1 “Displacement and Velocity Vectors”, 4.2 “Acceleration Vector” and 4.3 “Projectile Motion”. *Used for:* Vector kinematics, projectile equations, trajectory, range.

### Relative motion (optional) (`col-relative-motion`)
- `osx-up1` — Chapter 4 “Motion in Two and Three Dimensions”, section 4.5 “Relative Motion in One and Two Dimensions”. *Used for:* Frames, relative position and velocity, Galilean relativity.

### Newtonian models (`col-newton-models`)
- `osx-up1` — Chapter 5 “Newton’s Laws of Motion”, sections 5.6 “Common Forces” and 5.7 “Drawing Free-Body Diagrams”; Chapter 6 “Applications of Newton’s Laws”, section 6.1 “Solving Problems with Newton’s Laws”. *Used for:* Free-body diagrams, tension, systems of bodies, apparent weight.

### Friction and drag (`col-friction-drag`)
- `osx-up1` — Chapter 6 “Applications of Newton’s Laws”, sections 6.2 “Friction” and 6.4 “Drag Force and Terminal Speed”. *Used for:* Friction, drag models, terminal speed, differential-equation solution.

### Circular motion dynamics (`col-circular-dynamics`)
- `osx-up1` — Chapter 4 “Motion in Two and Three Dimensions”, section 4.4 “Uniform and Nonuniform Circular Motion”; Chapter 6 “Applications of Newton’s Laws”, section 6.3 “Centripetal Force”. *Used for:* Centripetal acceleration by differentiation, banked curves, vertical circles.

### Work done by a position-dependent force (`col-variable-force-work`)
- `osx-up1` — Chapter 7 “Work and Kinetic Energy”, sections 7.1 “Work” (work done by a variable force; spring force) and 7.2 “Kinetic Energy”, 7.3 “Work-Energy Theorem”. *Used for:* Work as an integral, spring work, work–energy theorem.
- `osx-calc1` — Chapter 6, section 6.5 “Physical Applications” (work done by a variable force; springs). *Used for:* Integral formulation of work.

### Potential energy and conservation (`col-potential-energy`)
- `osx-up1` — Chapter 8 “Potential Energy and Conservation of Energy”, sections 8.1 “Potential Energy of a System”, 8.2 “Conservative and Non-Conservative Forces”, 8.3 “Conservation of Energy” and 8.4 “Potential Energy Diagrams and Stability”. *Used for:* Conservative forces, F = −dU/dx, energy diagrams, stability.

### Momentum and collisions (`col-momentum-collisions`)
- `osx-up1` — Chapter 9 “Linear Momentum and Collisions”, sections 9.2 “Impulse and Collisions”, 9.3 “Conservation of Linear Momentum”, 9.4 “Types of Collisions”, 9.5 “Collisions in Multiple Dimensions” and 9.6 “Center of Mass”. *Used for:* Impulse integral, conservation, elastic and 2D collisions, centre of mass.

### Rotational kinematics (`col-rotation`)
- `osx-up1` — Chapter 10 “Fixed-Axis Rotation”, sections 10.1 “Rotational Variables”, 10.2 “Rotation with Constant Angular Acceleration”, 10.3 “Relating Angular and Translational Quantities” and 10.4 “Moment of Inertia and Rotational Kinetic Energy”; Chapter 11 “Angular Momentum”, section 11.1 “Rolling Motion”. *Used for:* Angular kinematics, rotational kinetic energy, rolling.

### Torque and moment of inertia (`col-torque`)
- `osx-up1` — Chapter 10 “Fixed-Axis Rotation”, sections 10.5 “Calculating Moments of Inertia”, 10.6 “Torque”, 10.7 “Newton’s Second Law for Rotation” and 10.8 “Work and Power for Rotational Motion”. *Used for:* Torque, moments of inertia, parallel-axis theorem, τ = Iα, rotational power.

### Angular momentum (`col-angular-momentum`)
- `osx-up1` — Chapter 11 “Angular Momentum”, sections 11.2 “Angular Momentum”, 11.3 “Conservation of Angular Momentum” and 11.4 “Precession of a Gyroscope”. *Used for:* Angular momentum, τ = dL/dt, conservation, rotational collisions, precession.

### Gravitation and orbits (`col-gravitation`)
- `osx-up1` — Chapter 13 “Gravitation”, sections 13.3 “Gravitational Potential Energy and Total Energy”, 13.4 “Satellite Orbits and Energy”, 13.5 “Kepler’s Laws of Planetary Motion” and 13.7 “Einstein’s Theory of Gravity”. *Used for:* Potential energy −GMm/r, escape speed, orbital energy, Kepler III, limits.

### Simple harmonic motion (`col-shm`)
- `osx-up1` — Chapter 15 “Oscillations”, sections 15.1 “Simple Harmonic Motion”, 15.2 “Energy in Simple Harmonic Motion”, 15.3 “Comparing Simple Harmonic Motion and Circular Motion”, 15.4 “Pendulums” and 15.5 “Damped Oscillations”. *Used for:* SHM equation and solution, energy, pendulum, damping.

### Mechanical waves (`col-waves`)
- `osx-up1` — Chapter 16 “Waves”, sections 16.2 “Mathematics of Waves”, 16.3 “Wave Speed on a Stretched String”, 16.4 “Energy and Power of a Wave”, 16.5 “Interference of Waves” and 16.6 “Standing Waves and Resonance”. *Used for:* Wave functions, string wave speed, power, superposition, standing waves.

### First law of thermodynamics (`col-first-law`)
- `osx-up2` — Chapter 3 “The First Law of Thermodynamics”, sections 3.2 “Work, Heat, and Internal Energy”, 3.3 “First Law of Thermodynamics”, 3.4 “Thermodynamic Processes”, 3.5 “Heat Capacities of an Ideal Gas” and 3.6 “Adiabatic Processes for an Ideal Gas”. *Used for:* Work integral, first law, processes, heat capacities, adiabatic relations.

### Kinetic theory of gases (`col-kinetic-theory`)
- `osx-up2` — Chapter 2 “The Kinetic Theory of Gases”, sections 2.1 “Molecular Model of an Ideal Gas”, 2.2 “Pressure, Temperature, and RMS Speed”, 2.3 “Heat Capacity and Equipartition of Energy” and 2.4 “Distribution of Molecular Speeds”. *Used for:* Kinetic derivation of pressure, temperature, rms speed, equipartition, Maxwell–Boltzmann distribution.

### Second law and entropy (`col-second-law`)
- `osx-up2` — Chapter 4 “The Second Law of Thermodynamics”, sections 4.1 “Reversible and Irreversible Processes”, 4.4 “Statements of the Second Law of Thermodynamics”, 4.5 “The Carnot Cycle”, 4.6 “Entropy” and 4.7 “Entropy on a Microscopic Scale”. *Used for:* Second-law statements, Carnot cycle, entropy and its statistical interpretation.

### Electric fields (`col-electric-field`)
- `osx-up2` — Chapter 5 “Electric Charges and Fields”, sections 5.3 “Coulomb’s Law”, 5.4 “Electric Field”, 5.5 “Calculating Electric Fields of Charge Distributions”, 5.6 “Electric Field Lines” and 5.7 “Electric Dipoles”. *Used for:* Vector Coulomb law, superposition, fields of line and sheet charges, field lines and dipoles.
- `osx-up2` — Chapter 6 “Gauss’s Law”, sections 6.1 “Electric Flux”, 6.2 “Explaining Gauss’s Law”, 6.3 “Applying Gauss’s Law” and 6.4 “Conductors in Electrostatic Equilibrium”. *Used for:* Flux, Gauss’s law, symmetric charge distributions, conductors.

### Electric potential (`col-potential`)
- `osx-up2` — Chapter 7 “Electric Potential”, sections 7.1 “Electric Potential Energy”, 7.2 “Electric Potential and Potential Difference”, 7.3 “Calculations of Electric Potential”, 7.4 “Determining Field from Potential” and 7.5 “Equipotential Surfaces and Conductors”. *Used for:* Potential energy, potential of point charges, electronvolt, E from V, equipotentials.

### Capacitance and dielectrics (`col-capacitance`)
- `osx-up2` — Chapter 8 “Capacitance”, sections 8.1 “Capacitors and Capacitance”, 8.2 “Capacitors in Series and in Parallel”, 8.3 “Energy Stored in a Capacitor”, 8.4 “Capacitor with a Dielectric” and 8.5 “Molecular Model of a Dielectric”. *Used for:* Parallel-plate capacitance, combinations, energy and energy density, dielectrics.

### DC and RC circuits (`col-rc-circuits`)
- `osx-up2` — Chapter 10 “Direct-Current Circuits”, sections 10.3 “Kirchhoff’s Rules” and 10.5 “RC Circuits”. *Used for:* Loop rule, charging and discharging equations, time constant.

### Magnetic forces and fields (`col-magnetic-force`)
- `osx-up2` — Chapter 11 “Magnetic Forces and Fields”, sections 11.3 “Motion of a Charged Particle in a Magnetic Field”, 11.4 “Magnetic Force on a Current-Carrying Conductor” and 11.5 “Force and Torque on a Current Loop”. *Used for:* Lorentz force, circular orbits, force on wires, torque on coils.
- `osx-up2` — Chapter 12 “Sources of Magnetic Fields”, sections 12.1 “The Biot-Savart Law”, 12.2 “Magnetic Field Due to a Thin Straight Wire”, 12.3 “Magnetic Force between Two Parallel Currents”, 12.4 “Magnetic Field of a Current Loop”, 12.5 “Ampère’s Law” and 12.6 “Solenoids and Toroids”. *Used for:* Fields of wires, loops and solenoids; parallel currents.

### Faraday’s law and inductance (`col-faraday`)
- `osx-up2` — Chapter 13 “Electromagnetic Induction”, sections 13.1 “Faraday’s Law”, 13.2 “Lenz’s Law”, 13.3 “Motional Emf”, 13.4 “Induced Electric Fields”, 13.5 “Eddy Currents” and 13.6 “Electric Generators and Back Emf”. *Used for:* Flux, Faraday and Lenz, motional emf, induced fields, eddy currents, generators.
- `osx-up2` — Chapter 14 “Inductance”, sections 14.2 “Self-Inductance and Inductors”, 14.3 “Energy in a Magnetic Field” and 14.4 “RL Circuits”. *Used for:* Self-inductance of a solenoid, magnetic energy, RL circuits.

### AC circuits and phasors (`col-ac-circuits`)
- `osx-up2` — Chapter 15 “Alternating-Current Circuits”, sections 15.2 “Simple AC Circuits”, 15.3 “RLC Series Circuits with AC”, 15.4 “Power in an AC Circuit” and 15.5 “Resonance in an AC Circuit”. *Used for:* Phase relations, reactance, series RLC, power, resonance and Q.
- `osx-up2` — Chapter 14 “Inductance”, section 14.5 “Oscillations in an LC Circuit”. *Used for:* Energy exchange between L and C behind resonance.

### Geometric optics (`col-geometric-optics`)
- `osx-up3` — Chapter 1 “The Nature of Light”, sections 1.2 “The Law of Reflection”, 1.3 “Refraction” and 1.6 “Huygens’s Principle”. *Used for:* Reflection and refraction from wavefronts.
- `osx-up3` — Chapter 2 “Geometric Optics and Image Formation”, sections 2.2 “Spherical Mirrors”, 2.4 “Thin Lenses”, 2.7 “The Simple Magnifier” and 2.8 “Microscopes and Telescopes”. *Used for:* Mirror and lens equations, lensmaker’s equation, lens systems and instruments.

### Wave optics: interference and diffraction (`col-wave-optics`)
- `osx-up3` — Chapter 3 “Interference”, sections 3.1 “Young’s Double-Slit Interference”, 3.2 “Mathematics of Interference” and 3.4 “Interference in Thin Films”. *Used for:* Two-slit conditions, intensity, thin films.
- `osx-up3` — Chapter 4 “Diffraction”, sections 4.1 “Single-Slit Diffraction”, 4.4 “Diffraction Gratings” and 4.5 “Circular Apertures and Resolution”. *Used for:* Single-slit minima, gratings, Rayleigh criterion.

### Special relativity (optional introduction) (`col-relativity-intro`)
- `osx-up3` — Chapter 5 “Relativity”, sections 5.1 “Invariance of Physical Laws”, 5.2 “Relativity of Simultaneity”, 5.3 “Time Dilation”, 5.4 “Length Contraction”, 5.6 “Relativistic Velocity Transformation”, 5.8 “Relativistic Momentum” and 5.9 “Relativistic Energy”. *Used for:* Postulates, simultaneity, light-clock derivation, contraction, velocity addition, momentum and energy; the muon example.

### Photons and matter waves (optional introduction) (`col-quantum-intro`)
- `osx-up3` — Chapter 6 “Photons and Matter Waves”, sections 6.1 “Blackbody Radiation”, 6.2 “Photoelectric Effect”, 6.3 “The Compton Effect”, 6.4 “Bohr’s Model of the Hydrogen Atom”, 6.5 “De Broglie’s Matter Waves” and 6.6 “Wave-Particle Duality”. *Used for:* Blackbody laws, photons, Compton scattering, Bohr model, matter waves, duality.
- `osx-up3` — Chapter 7 “Quantum Mechanics”, section 7.2 “The Heisenberg Uncertainty Principle”. *Used for:* Statement of the uncertainty principle.

### Arithmetic and signed numbers (`math-arithmetic`)
- `osx-prealg2e` — Chapter 3 “Integers” (introduction to integers; add, subtract, multiply and divide integers). *Used for:* Scope and sequence of signed-number skills.

### Fractions, decimals, ratios and percentages (`math-fractions-ratios`)
- `osx-prealg2e` — Chapters 4 “Fractions”, 5 “Decimals” and 6 “Percents”. *Used for:* Scope of fraction, decimal and percentage skills.

### Powers, roots and scientific notation (`math-powers`)
- `osx-prealg2e` — Chapter 10 “Polynomials”, sections on properties of exponents and integer exponents and scientific notation. *Used for:* Exponent rules and scientific notation conventions.
- `osx-algtrig2e` — Chapter 1 “Prerequisites”, sections “Exponents and Scientific Notation” and “Radicals and Rational Exponents”. *Used for:* Roots and exponent rules.

### Units and conversions (`math-units`)
- `osx-prealg2e` — Chapter 7 “The Properties of Real Numbers” / section “Systems of Measurement” (metric conversions). *Used for:* Unit-conversion method.
- `bipm-si` — Section 5 (writing unit symbols). *Used for:* Symbol conventions.

### Direct and inverse proportionality (`math-proportionality`)
- `osx-algtrig2e` — Chapter 5, section “Modeling Using Variation” (direct and inverse variation). *Used for:* Formal definition of direct and inverse variation.

### Rearranging formulas and solving equations (`math-rearranging`)
- `osx-algtrig2e` — Chapter 2 “Equations and Inequalities”, sections on linear equations and models. *Used for:* Solving linear equations; formula rearrangement.

### Simultaneous linear equations (`math-simultaneous`)
- `osx-algtrig2e` — Chapter 11 “Systems of Equations and Inequalities”, section 11.1 “Systems of Linear Equations: Two Variables”. *Used for:* Substitution, elimination, inconsistent and dependent systems.

### Quadratic equations (`math-quadratics`)
- `osx-algtrig2e` — Chapter 2 “Equations and Inequalities”, section 2.5 “Quadratic Equations”. *Used for:* Factorising, quadratic formula, discriminant.

### Exponential and logarithmic functions (`math-exp-log`)
- `osx-algtrig2e` — Chapter 6 “Exponential and Logarithmic Functions”, sections 6.1 “Exponential Functions”, 6.3 “Logarithmic Functions”, 6.5 “Logarithmic Properties”, 6.6 “Exponential and Logarithmic Equations” and 6.7 “Exponential and Logarithmic Models”. *Used for:* Exponential functions, e, logarithms and their rules, half-life models.

### Coordinates, graphs, functions and slope (`math-graphs-slope`)
- `osx-algtrig2e` — Chapter 4 “Linear Functions”, sections on linear functions and their graphs (slope, intercept). *Used for:* Slope and linear-function conventions.

### Areas, volumes and the Pythagorean theorem (`math-geometry`)
- `osx-prealg2e` — Chapter 9 “Math Models and Geometry” (properties of triangles incl. Pythagorean theorem; area, volume). *Used for:* Geometry formulas and Pythagoras.

### Introductory trigonometry and radians (`math-trig`)
- `osx-algtrig2e` — Chapter 7 “The Unit Circle: Sine and Cosine Functions”, sections “Angles”, “Right Triangle Trigonometry” and “Unit Circle”. *Used for:* Definitions of trigonometric ratios, unit circle, radians.

### Vectors and components (`math-vectors`)
- `osx-cp2e` — Chapter 3 “Two-Dimensional Kinematics”, sections 3.2 “Vector Addition and Subtraction: Graphical Methods” and 3.3 “Vector Addition and Subtraction: Analytical Methods”. *Used for:* Vector addition and components.

### Sine functions: amplitude, period, frequency and phase (`math-sine`)
- `osx-algtrig2e` — Chapter 8 “Periodic Functions”, section “Graphs of the Sine and Cosine Functions”. *Used for:* Amplitude, period and phase shift of sinusoids.

### Derivatives as rates of change (`math-derivatives`)
- `osx-calc1` — Chapter 3 “Derivatives”, sections 3.1 “Defining the Derivative”, 3.2 “The Derivative as a Function”, 3.3 “Differentiation Rules”, 3.5 “Derivatives of Trigonometric Functions”. *Used for:* Definition of the derivative, power rule, trigonometric derivatives.

### Integrals as accumulation (`math-integrals`)
- `osx-calc1` — Chapter 5 “Integration”, sections 5.1 “Approximating Areas”, 5.2 “The Definite Integral”, 5.3 “The Fundamental Theorem of Calculus”. *Used for:* Riemann sums, definite integral and the fundamental theorem.

### Introductory differential equations (`math-diff-eq`)
- `osx-calc1` — Chapter 3, section 3.9 “Derivatives of Exponential and Logarithmic Functions”; Chapter 6, section 6.8 “Exponential Growth and Decay”. *Used for:* Derivative of eˣ; growth and decay models.
- `osx-up1` — Chapter 15 “Oscillations”, section 15.1 “Simple Harmonic Motion”. *Used for:* The oscillator equation and its solution.
- `osx-up2` — Chapter 10, section 10.5 “RC Circuits”; Chapter 14, section 14.5 “Oscillations in an LC Circuit”. *Used for:* Circuit differential equations.

### Complex numbers for AC (`math-complex`)
- `osx-algtrig2e` — Chapter 2 “Equations and Inequalities”, section 2.4 “Complex Numbers”; Chapter 10 “Further Applications of Trigonometry”, section 10.5 “Polar Form of Complex Numbers”. *Used for:* Complex arithmetic, complex plane, polar form, products and quotients in polar form.
