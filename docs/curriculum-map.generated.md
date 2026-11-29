Written: 97 physics lessons, 18 mathematics units. Planned: 1 items.

### Track A: High-School Physics (Физика за средното училище)

**Measurement and quantities** `hs-m1`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-measurement` | Measurement, quantities and SI units | learner-ready | math-powers, math-units | math-fractions-ratios |
| `hs-uncertainty` | Estimation, uncertainty and significant figures | learner-ready | hs-measurement | math-fractions-ratios |
| `hs-density` | Density | learner-ready | hs-measurement, math-geometry | hs-uncertainty |
| `hs-scalars-vectors` | Scalars and vectors | learner-ready | hs-measurement, math-vectors | math-trig |

**Motion** `hs-m2`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-speed-graphs` | Position, speed, velocity and position–time graphs | learner-ready | hs-measurement, math-graphs-slope, math-rearranging | math-arithmetic |
| `hs-acceleration` | Acceleration and velocity–time graphs | learner-ready | hs-speed-graphs | math-geometry |
| `hs-free-fall` | Free fall | learner-ready | hs-acceleration | math-quadratics |
| `hs-projectiles` | Projectile motion (extension) | learner-ready | hs-free-fall, math-vectors | hs-scalars-vectors, math-trig |

**Forces** `hs-m3`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-forces` | Forces, Newton’s laws and free-body diagrams | learner-ready | hs-acceleration, math-vectors | math-trig |
| `hs-friction` | Friction | learner-ready | hs-forces | math-trig |
| `hs-equilibrium` | Equilibrium and moments | learner-ready | hs-forces | math-rearranging |
| `hs-gravitation` | Gravitation | learner-ready | hs-forces, math-powers | hs-free-fall |
| `hs-circular-motion` | Circular motion (extension) | learner-ready | hs-forces | hs-gravitation, hs-scalars-vectors |

**Work, energy, power and momentum** `hs-m4`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-work-energy-power` | Work, energy and power | learner-ready | hs-forces | math-proportionality |
| `hs-energy-conservation` | Conservation of energy | learner-ready | hs-work-energy-power | hs-free-fall |
| `hs-momentum` | Momentum and impulse | learner-ready | hs-forces | hs-energy-conservation |
| `hs-simple-machines` | Simple machines | learner-ready | hs-work-energy-power, hs-equilibrium | hs-friction |

**Pressure and fluids** `hs-m5`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-pressure` | Pressure | learner-ready | hs-forces, math-geometry | math-units |
| `hs-fluid-pressure` | Pressure in fluids and the atmosphere | learner-ready | hs-pressure | hs-density |
| `hs-buoyancy` | Buoyancy | learner-ready | hs-fluid-pressure, hs-density | hs-forces |

**Thermal physics** `hs-m6`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-temperature-heat` | Temperature and heat | learner-ready | hs-work-energy-power | hs-energy-conservation |
| `hs-heat-transfer` | Heat transfer | learner-ready | hs-temperature-heat | — |
| `hs-gases` | Gases | learner-ready | hs-temperature-heat, hs-pressure | hs-momentum |
| `hs-thermodynamics-intro` | Elementary thermodynamics | learner-ready | hs-gases, hs-energy-conservation | hs-heat-transfer |

**Oscillations, waves and sound** `hs-m7`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-oscillations` | Oscillations | learner-ready | hs-forces, math-sine | math-powers |
| `hs-waves` | Waves | learner-ready | hs-oscillations | — |
| `hs-sound` | Sound | learner-ready | hs-waves | math-exp-log |

**Electricity** `hs-m8`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-charge-field` | Electric charge and electric fields | learner-ready | hs-forces | hs-gravitation, math-powers |
| `hs-electrical-quantities` | Charge, current, voltage and resistance | learner-ready | hs-measurement, math-rearranging | math-proportionality, hs-work-energy-power |
| `hs-simple-circuits` | Simple circuits | learner-ready | hs-electrical-quantities | math-fractions-ratios |
| `hs-household-energy` | Electrical energy at home | learner-ready | hs-electrical-quantities, hs-work-energy-power | hs-simple-circuits |

**Magnetism and induction** `hs-m9`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-magnetism` | Magnetism | learner-ready | hs-electrical-quantities | hs-charge-field |
| `hs-induction` | Electromagnetic induction | learner-ready | hs-magnetism | hs-energy-conservation |
| `hs-light-reflection` | Light and reflection | learner-ready | math-geometry | hs-waves |
| `hs-refraction` | Refraction | learner-ready | hs-light-reflection, math-trig | hs-waves |
| `hs-lenses` | Mirrors and lenses | learner-ready | hs-refraction | math-fractions-ratios |
| `hs-atoms` | Atoms | learner-ready | hs-charge-field | hs-light-reflection |
| `hs-nuclear` | Radioactivity and nuclear energy | learner-ready | hs-atoms, math-exp-log | — |
| `hs-quantum-intro` | Introducing quantum ideas (extension) | learner-ready | hs-atoms | hs-light-reflection |

**Light and optics** `hs-m10`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-light-reflection` | Light and reflection | learner-ready | math-geometry | hs-waves |
| `hs-refraction` | Refraction | learner-ready | hs-light-reflection, math-trig | hs-waves |
| `hs-lenses` | Mirrors and lenses | learner-ready | hs-refraction | math-fractions-ratios |

**Atomic, nuclear and modern physics** `hs-m11`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-atoms` | Atoms | learner-ready | hs-charge-field | hs-light-reflection |
| `hs-nuclear` | Radioactivity and nuclear energy | learner-ready | hs-atoms, math-exp-log | — |
| `hs-quantum-intro` | Introducing quantum ideas (extension) | learner-ready | hs-atoms | hs-light-reflection |

### Track B: Physics for Electrician Training (Физика за електротехници)

**Electrical foundations** `el-m1`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-electrical-quantities` | Charge, current, voltage and resistance (shared with Track A) | learner-ready | hs-measurement, math-rearranging | math-proportionality, hs-work-energy-power |
| `el-ohms-law-power` | Ohm’s law, its limits, and electrical power | learner-ready | hs-electrical-quantities, math-proportionality, math-rearranging | — |
| `el-conductors-insulators` | Conductors, insulators and the effect of temperature | learner-ready | el-ohms-law-power | math-powers |
| `el-conductor-resistance` | Conductor resistance and illustrative voltage drop | learner-ready | el-conductors-insulators, math-geometry | math-units, math-proportionality |

**Circuits and measurement** `el-m2`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `el-series-parallel` | Series and parallel circuits with simulated measurements | learner-ready | el-ohms-law-power, math-fractions-ratios | — |
| `el-kirchhoff` | Kirchhoff’s laws for networks with more than one source | learner-ready | el-series-parallel, math-simultaneous | el-circuit-diagrams |
| `el-instruments` | Measuring instruments: how they work and how they mislead (simulated) | learner-ready | el-series-parallel | el-circuit-diagrams |
| `el-circuit-diagrams` | Reading circuit diagrams: symbols, connections and drawing types | learner-ready | el-series-parallel | hs-electrical-quantities |
| `el-power-efficiency` | Power, efficiency and heating | learner-ready | el-ohms-law-power | hs-work-energy-power, math-fractions-ratios |

**Capacitance, magnetism and inductance** `el-m3`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `el-capacitance` | Capacitance: storing charge and energy | learner-ready | el-series-parallel | el-inductance, math-exp-log, math-powers |
| `el-magnetism-induction` | Magnetism and induction for electricians | learner-ready | el-ohms-law-power | math-powers, math-proportionality, el-instruments |
| `el-inductance` | Inductance: coils that resist change | learner-ready | el-magnetism-induction | el-automation-basics, math-graphs-slope |

**Alternating current** `el-m4`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `el-ac-rms` | Alternating current: frequency, amplitude, phase and RMS | learner-ready | el-ohms-law-power, math-sine | math-powers |
| `el-impedance` | Reactance and impedance | learner-ready | el-ac-rms, el-inductance, el-capacitance | math-vectors, math-trig |
| `el-power-factor` | Real, reactive and apparent power; power factor | learner-ready | el-impedance | el-three-phase, el-load-estimation, el-generators-motors, el-capacitance |
| `el-phasors` | AC circuits with complex phasors (optional) | learner-ready | el-impedance, math-complex | el-power-factor, el-kirchhoff |

**Supply systems and machines (conceptual)** `el-m5`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `el-energy-system` | The electric power system (conceptual) | learner-ready | hs-work-energy-power, el-ac-rms | el-transformers, el-power-efficiency, el-load-estimation |
| `el-single-phase` | Single-phase supply: line, neutral and protective conductor | learner-ready | el-ac-rms | el-protection, el-energy-system, el-conductor-resistance |
| `el-three-phase` | Three-phase supply: 230/400 V, star and delta, and the neutral | learner-ready | el-single-phase, math-sine | math-vectors, math-trig, el-transformers, el-load-estimation |
| `el-transformers` | Transformers: changing AC voltage | learner-ready | el-magnetism-induction, el-ac-rms | el-inductance, el-power-efficiency |
| `el-generators-motors` | Generators and motors | learner-ready | el-magnetism-induction, el-three-phase | el-inductance, el-power-efficiency, el-automation-basics, el-load-estimation |

**Protection principles and fault scenarios** `el-m6`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `el-protection` | Protective principles: earthing, bonding, overcurrent and residual-current protection | learner-ready | el-series-parallel, el-ac-rms | — |
| `el-earthing-systems` | Earthing systems: TN-S, TN-C, TN-C-S, TT and IT | learner-ready | el-protection, el-single-phase | el-three-phase, el-fault-finding, el-energy-system |
| `el-nameplates` | Rating plates and markings: what the numbers and symbols mean | learner-ready | el-ohms-law-power, el-ac-rms | el-protection, el-generators-motors, el-transformers, el-power-factor, el-three-phase |
| `el-fault-finding` | Fault finding by reasoning: simulated scenarios | learner-ready | el-protection, el-series-parallel | el-instruments, el-circuit-diagrams, el-kirchhoff |
| `el-regulations-bg` | Bulgarian rules and your course syllabus | planned | el-protection | — |

**Loads, control and modern installations (conceptual)** `el-m7`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `el-load-estimation` | Loads, load profiles and load estimation (illustrative) | learner-ready | el-series-parallel, el-power-efficiency | el-protection, math-graphs-slope |
| `el-automation-basics` | Relays, contactors and control circuits | learner-ready | el-magnetism-induction | el-circuit-diagrams, el-power-efficiency, el-protection |
| `el-ev-storage-res` | EV charging, batteries and photovoltaic systems | learner-ready | el-power-efficiency, el-capacitance | el-three-phase, el-energy-system, el-load-estimation, el-power-factor |

### Track C: First-Year College Physics (Физика за първи курс във висше училище)

**Tools: models, dimensions and vectors** `col-m1`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-dimensional-analysis` | Dimensional analysis and estimation | learner-ready | hs-measurement | hs-uncertainty, math-powers |
| `col-vectors` | Vectors in two and three dimensions | learner-ready | math-vectors | hs-scalars-vectors, math-trig |

**Kinematics** `col-m2`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-calculus-motion` | Motion with calculus: velocity and acceleration as derivatives | learner-ready | hs-acceleration, math-derivatives, math-integrals | — |
| `col-projectiles` | Motion in two dimensions | learner-ready | col-calculus-motion, col-vectors | hs-projectiles |
| `col-relative-motion` | Relative motion (optional) | learner-ready | col-projectiles | col-vectors |

**Newtonian dynamics** `col-m3`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-newton-models` | Newtonian models | learner-ready | hs-forces, col-vectors | hs-friction, math-simultaneous |
| `col-friction-drag` | Friction and drag | learner-ready | col-newton-models, math-diff-eq | hs-friction, math-exp-log |
| `col-circular-dynamics` | Circular motion dynamics | learner-ready | col-newton-models | hs-circular-motion, math-derivatives |

**Energy and momentum** `col-m4`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-variable-force-work` | Work done by a position-dependent force | learner-ready | hs-work-energy-power, math-integrals | col-calculus-motion |
| `col-potential-energy` | Potential energy and conservation | learner-ready | col-variable-force-work, math-derivatives | hs-energy-conservation |
| `col-momentum-collisions` | Momentum and collisions | learner-ready | col-newton-models, math-integrals | hs-momentum |

**Rotation** `col-m5`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-rotation` | Rotational kinematics | learner-ready | col-calculus-motion, math-trig | col-circular-dynamics |
| `col-torque` | Torque and moment of inertia | learner-ready | col-rotation, col-newton-models | hs-equilibrium, col-vectors |
| `col-angular-momentum` | Angular momentum | learner-ready | col-torque | col-momentum-collisions |

**Gravitation** `col-m6`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-gravitation` | Gravitation and orbits | learner-ready | col-circular-dynamics, col-potential-energy | hs-gravitation, col-angular-momentum |

**Oscillations and waves** `col-m7`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-shm` | Simple harmonic motion | learner-ready | col-potential-energy, math-diff-eq, math-sine | hs-oscillations |
| `col-waves` | Mechanical waves | learner-ready | col-shm | hs-waves |

**Thermodynamics** `col-m8`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-first-law` | First law of thermodynamics | learner-ready | math-integrals, hs-gases | hs-thermodynamics-intro |
| `col-kinetic-theory` | Kinetic theory of gases | learner-ready | col-first-law | col-momentum-collisions |
| `col-second-law` | Second law and entropy | learner-ready | col-first-law, math-exp-log | col-kinetic-theory, hs-thermodynamics-intro |

**Electric fields and circuits** `col-m9`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-electric-field` | Electric fields | learner-ready | hs-charge-field, col-vectors | col-gravitation |
| `col-potential` | Electric potential | learner-ready | col-electric-field, math-integrals | col-potential-energy |
| `col-capacitance` | Capacitance and dielectrics | learner-ready | col-potential | el-capacitance |
| `col-rc-circuits` | DC and RC circuits | learner-ready | col-capacitance, el-series-parallel, math-diff-eq, math-exp-log | el-kirchhoff |

**Magnetism and induction** `col-m10`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-magnetic-force` | Magnetic forces and fields | learner-ready | col-electric-field, col-vectors | col-circular-dynamics, hs-magnetism |
| `col-faraday` | Faraday’s law and inductance | learner-ready | col-magnetic-force, math-derivatives | hs-induction, el-inductance |

**AC behaviour** `col-m11`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-ac-circuits` | AC circuits and phasors | learner-ready | col-faraday, el-ac-rms, math-complex | el-impedance, el-phasors |

**Optics** `col-m12`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-geometric-optics` | Geometric optics | learner-ready | hs-lenses | hs-refraction, hs-light-reflection |
| `col-wave-optics` | Wave optics: interference and diffraction | learner-ready | col-geometric-optics, col-waves | hs-waves |

**Modern physics (optional extension)** `col-m13` (optional)

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-relativity-intro` | Special relativity (optional introduction) | learner-ready | col-momentum-collisions | col-relative-motion, col-waves |
| `col-quantum-intro` | Photons and matter waves (optional introduction) | learner-ready | col-wave-optics | hs-quantum-intro, col-relativity-intro |

### Track M: Mathematics Workshop (Математическа работилница)

**Numbers** `math-m1`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `math-arithmetic` | Arithmetic and signed numbers | learner-ready | — | — |
| `math-fractions-ratios` | Fractions, decimals, ratios and percentages | learner-ready | math-arithmetic | — |
| `math-powers` | Powers, roots and scientific notation | learner-ready | math-arithmetic | math-fractions-ratios |

**Quantities and relationships** `math-m2`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `math-units` | Units and conversions | learner-ready | math-powers, math-fractions-ratios | — |
| `math-proportionality` | Direct and inverse proportionality | learner-ready | math-fractions-ratios | — |
| `math-rearranging` | Rearranging formulas and solving equations | learner-ready | math-fractions-ratios | math-powers |

**Graphs and geometry** `math-m3`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `math-graphs-slope` | Coordinates, graphs, functions and slope | learner-ready | math-arithmetic, math-fractions-ratios | math-proportionality |
| `math-geometry` | Areas, volumes and the Pythagorean theorem | learner-ready | math-powers | math-units |

**Angles, vectors and waves** `math-m4`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `math-trig` | Introductory trigonometry and radians | learner-ready | math-geometry, math-fractions-ratios | — |
| `math-vectors` | Vectors and components | learner-ready | math-trig | — |
| `math-sine` | Sine functions: amplitude, period, frequency and phase | learner-ready | math-trig, math-graphs-slope | — |

**Further algebra** `math-m5`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `math-simultaneous` | Simultaneous linear equations | learner-ready | math-rearranging | math-graphs-slope |
| `math-quadratics` | Quadratic equations | learner-ready | math-rearranging, math-powers | math-graphs-slope |
| `math-exp-log` | Exponential and logarithmic functions | learner-ready | math-powers, math-graphs-slope | math-proportionality |

**Calculus and complex numbers** `math-m6`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `math-derivatives` | Derivatives as rates of change | learner-ready | math-graphs-slope, math-rearranging, math-powers | math-sine |
| `math-integrals` | Integrals as accumulation | learner-ready | math-graphs-slope, math-geometry | math-derivatives |
| `math-diff-eq` | Introductory differential equations | learner-ready | math-derivatives, math-exp-log | math-sine, math-integrals |
| `math-complex` | Complex numbers for AC | learner-ready | math-trig, math-vectors | math-sine, math-quadratics |

### Recommended routes

- **High-school path** (`route-school`): math-arithmetic → math-fractions-ratios → math-powers → math-units → hs-measurement → hs-uncertainty → math-geometry → hs-density → math-rearranging → math-graphs-slope → hs-speed-graphs → hs-acceleration → hs-free-fall → math-trig → math-vectors → hs-scalars-vectors → hs-projectiles → hs-forces → hs-friction → hs-equilibrium → math-proportionality → hs-gravitation → hs-circular-motion → hs-work-energy-power → hs-energy-conservation → hs-momentum → hs-simple-machines → hs-pressure → hs-fluid-pressure → hs-buoyancy → hs-temperature-heat → hs-heat-transfer → hs-gases → hs-thermodynamics-intro → math-sine → hs-oscillations → hs-waves → math-exp-log → hs-sound → hs-charge-field → hs-electrical-quantities → hs-simple-circuits → hs-household-energy → hs-magnetism → hs-induction
- **Electrician-preparation route** (`route-electrician`): math-arithmetic → math-fractions-ratios → math-powers → math-units → hs-measurement → math-proportionality → math-rearranging → hs-electrical-quantities → el-ohms-law-power → el-conductors-insulators → math-geometry → el-conductor-resistance → el-series-parallel → el-power-efficiency → el-load-estimation → el-circuit-diagrams → el-instruments → math-simultaneous → el-kirchhoff → math-graphs-slope → math-trig → math-sine → el-ac-rms → el-protection → el-magnetism-induction → el-inductance → el-capacitance → el-impedance → el-power-factor → el-automation-basics → el-transformers → el-energy-system → el-single-phase → math-vectors → el-three-phase → el-generators-motors → el-earthing-systems → el-nameplates → el-ev-storage-res → el-fault-finding
- **Calculus-based college path** (`route-college`): hs-measurement → col-dimensional-analysis → math-graphs-slope → math-rearranging → math-trig → math-vectors → col-vectors → hs-acceleration → math-derivatives → math-integrals → col-calculus-motion → col-projectiles → col-relative-motion → hs-forces → col-newton-models → math-exp-log → math-diff-eq → col-friction-drag → col-circular-dynamics → hs-work-energy-power → col-variable-force-work → col-potential-energy → col-momentum-collisions → col-rotation → col-torque → col-angular-momentum → col-gravitation → math-sine → col-shm → col-waves → hs-gases → col-first-law → col-kinetic-theory → col-second-law → hs-charge-field → col-electric-field → col-potential → col-capacitance → el-series-parallel → col-rc-circuits → col-magnetic-force → col-faraday → el-ac-rms → math-complex → col-ac-circuits → hs-lenses → col-geometric-optics → col-wave-optics → col-relativity-intro → col-quantum-intro
