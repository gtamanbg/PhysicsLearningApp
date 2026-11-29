Written: 35 physics lessons, 18 mathematics units. Planned: 63 items.

### Track A: High-School Physics (Физика за средното училище)

**Measurement and quantities** `hs-m1`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-measurement` | Measurement, quantities and SI units | learner-ready | math-powers, math-units | math-fractions-ratios |
| `hs-uncertainty` | Estimation, uncertainty and significant figures | planned | hs-measurement | — |
| `hs-density` | Density | planned | hs-measurement, math-geometry | — |
| `hs-scalars-vectors` | Scalars and vectors | planned | hs-measurement, math-vectors | — |

**Motion** `hs-m2`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-speed-graphs` | Position, speed, velocity and position–time graphs | learner-ready | hs-measurement, math-graphs-slope, math-rearranging | math-arithmetic |
| `hs-acceleration` | Acceleration and velocity–time graphs | learner-ready | hs-speed-graphs | math-geometry |
| `hs-free-fall` | Free fall | planned | hs-acceleration | — |
| `hs-projectiles` | Projectile motion (extension) (optional extension) | planned | hs-free-fall, math-vectors | — |

**Forces** `hs-m3`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-forces` | Forces, Newton’s laws and free-body diagrams | learner-ready | hs-acceleration, math-vectors | math-trig |
| `hs-friction` | Friction | planned | hs-forces | — |
| `hs-equilibrium` | Equilibrium and moments | planned | hs-forces | — |
| `hs-gravitation` | Gravitation | planned | hs-forces, math-powers | — |
| `hs-circular-motion` | Circular motion (extension) (optional extension) | planned | hs-forces | — |

**Work, energy, power and momentum** `hs-m4`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-work-energy-power` | Work, energy and power | learner-ready | hs-forces | math-proportionality |
| `hs-energy-conservation` | Conservation of energy | planned | hs-work-energy-power | — |
| `hs-momentum` | Momentum and impulse | planned | hs-forces | — |
| `hs-simple-machines` | Simple machines | planned | hs-work-energy-power, hs-equilibrium | — |

**Pressure and fluids** `hs-m5`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-pressure` | Pressure | planned | hs-forces, math-geometry | — |
| `hs-fluid-pressure` | Pressure in fluids and the atmosphere | planned | hs-pressure | — |
| `hs-buoyancy` | Buoyancy | planned | hs-fluid-pressure, hs-density | — |

**Thermal physics** `hs-m6`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-temperature-heat` | Temperature and heat | planned | hs-work-energy-power | — |
| `hs-heat-transfer` | Heat transfer | planned | hs-temperature-heat | — |
| `hs-gases` | Gases | planned | hs-temperature-heat, hs-pressure | — |
| `hs-thermodynamics-intro` | Elementary thermodynamics | planned | hs-gases, hs-energy-conservation | — |

**Oscillations, waves and sound** `hs-m7`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-oscillations` | Oscillations | planned | hs-forces, math-sine | — |
| `hs-waves` | Waves | planned | hs-oscillations | — |
| `hs-sound` | Sound | planned | hs-waves | — |

**Electricity** `hs-m8`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-charge-field` | Electric charge and electric fields | planned | hs-forces | — |
| `hs-electrical-quantities` | Charge, current, voltage and resistance | learner-ready | hs-measurement, math-rearranging | math-proportionality, hs-work-energy-power |
| `hs-simple-circuits` | Simple circuits | planned | hs-electrical-quantities | el-series-parallel |
| `hs-household-energy` | Electrical energy at home | planned | hs-electrical-quantities, hs-work-energy-power | — |

**Magnetism and induction** `hs-m9`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-magnetism` | Magnetism | planned | hs-electrical-quantities | — |
| `hs-induction` | Electromagnetic induction | planned | hs-magnetism | — |

**Light and optics** `hs-m10`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-light-reflection` | Light and reflection | planned | math-geometry | — |
| `hs-refraction` | Refraction | planned | hs-light-reflection, math-trig | — |
| `hs-lenses` | Mirrors and lenses | planned | hs-refraction | — |

**Atomic, nuclear and modern physics** `hs-m11`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `hs-atoms` | Atoms | planned | hs-charge-field | — |
| `hs-nuclear` | Radioactivity and nuclear energy | planned | hs-atoms, math-exp-log | — |
| `hs-quantum-intro` | Introducing quantum ideas (extension) (optional extension) | planned | hs-atoms | — |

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
| `col-dimensional-analysis` | Dimensional analysis and estimation | planned | hs-measurement | — |
| `col-vectors` | Vectors in two and three dimensions | planned | math-vectors | — |

**Kinematics** `col-m2`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-calculus-motion` | Motion with calculus: velocity and acceleration as derivatives | learner-ready | hs-acceleration, math-derivatives, math-integrals | — |
| `col-projectiles` | Motion in two dimensions | planned | col-calculus-motion, col-vectors | — |
| `col-relative-motion` | Relative motion (optional) (optional extension) | planned | col-projectiles | — |

**Newtonian dynamics** `col-m3`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-newton-models` | Newtonian models | planned | hs-forces, col-vectors | — |
| `col-friction-drag` | Friction and drag | planned | col-newton-models, math-diff-eq | — |
| `col-circular-dynamics` | Circular motion dynamics | planned | col-newton-models | — |

**Energy and momentum** `col-m4`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-variable-force-work` | Work done by a position-dependent force | learner-ready | hs-work-energy-power, math-integrals | col-calculus-motion |
| `col-potential-energy` | Potential energy and conservation | planned | col-variable-force-work, math-derivatives | — |
| `col-momentum-collisions` | Momentum and collisions | planned | col-newton-models, math-integrals | — |

**Rotation** `col-m5`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-rotation` | Rotational kinematics | planned | col-calculus-motion, math-trig | — |
| `col-torque` | Torque and moment of inertia | planned | col-rotation, col-newton-models | — |
| `col-angular-momentum` | Angular momentum | planned | col-torque | — |

**Gravitation** `col-m6`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-gravitation` | Gravitation and orbits | planned | col-circular-dynamics, col-potential-energy | — |

**Oscillations and waves** `col-m7`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-shm` | Simple harmonic motion | planned | col-potential-energy, math-diff-eq, math-sine | — |
| `col-waves` | Mechanical waves | planned | col-shm | — |

**Thermodynamics** `col-m8`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-first-law` | First law of thermodynamics | planned | math-integrals, hs-gases | — |
| `col-kinetic-theory` | Kinetic theory of gases | planned | col-first-law | — |
| `col-second-law` | Second law and entropy | planned | col-first-law, math-exp-log | — |

**Electric fields and circuits** `col-m9`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-electric-field` | Electric fields | planned | hs-charge-field, col-vectors | — |
| `col-potential` | Electric potential | planned | col-electric-field, math-integrals | — |
| `col-capacitance` | Capacitance and dielectrics | planned | col-potential | — |
| `col-rc-circuits` | DC and RC circuits | planned | col-capacitance, el-series-parallel, math-diff-eq, math-exp-log | — |

**Magnetism and induction** `col-m10`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-magnetic-force` | Magnetic forces and fields | planned | col-electric-field, col-vectors | — |
| `col-faraday` | Faraday’s law and inductance | planned | col-magnetic-force, math-derivatives | — |

**AC behaviour** `col-m11`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-ac-circuits` | AC circuits and phasors | planned | col-faraday, el-ac-rms, math-complex | — |

**Optics** `col-m12`

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-geometric-optics` | Geometric optics | planned | hs-lenses | — |
| `col-wave-optics` | Wave optics | planned | col-geometric-optics, col-waves | — |

**Modern physics (optional extension)** `col-m13` (optional)

| id | title | status | required prerequisites | optional |
|---|---|---|---|---|
| `col-relativity-intro` | Special relativity (optional introduction) (optional extension) | planned | col-momentum-collisions | — |
| `col-quantum-intro` | Quantum physics (optional introduction) (optional extension) | planned | col-wave-optics | — |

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

- **High-school path** (`route-school`): math-arithmetic → math-fractions-ratios → math-powers → math-units → hs-measurement → math-rearranging → math-graphs-slope → hs-speed-graphs → hs-acceleration → math-geometry → math-trig → math-vectors → hs-forces → math-proportionality → hs-work-energy-power → hs-electrical-quantities
- **Electrician-preparation route** (`route-electrician`): math-arithmetic → math-fractions-ratios → math-powers → math-units → hs-measurement → math-proportionality → math-rearranging → hs-electrical-quantities → el-ohms-law-power → el-conductors-insulators → math-geometry → el-conductor-resistance → el-series-parallel → el-power-efficiency → el-load-estimation → el-circuit-diagrams → el-instruments → math-simultaneous → el-kirchhoff → math-graphs-slope → math-trig → math-sine → el-ac-rms → el-protection → el-magnetism-induction → el-inductance → el-capacitance → el-impedance → el-power-factor → el-automation-basics → el-transformers → el-energy-system → el-single-phase → math-vectors → el-three-phase → el-generators-motors → el-earthing-systems → el-nameplates → el-ev-storage-res → el-fault-finding
- **Calculus-based college path** (`route-college`): math-graphs-slope → math-rearranging → hs-acceleration → math-derivatives → math-integrals → col-calculus-motion → hs-work-energy-power → col-variable-force-work
