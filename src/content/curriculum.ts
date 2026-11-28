import type { Module, PlannedNode, Route, Track } from './types';

/**
 * The navigable curriculum map. Every node has a stable id. Delivered
 * lessons / math units are defined in ./lessons and ./math; everything else
 * appears here as a PlannedNode (no body, excluded from completed counts).
 */

export const TRACKS: Track[] = [
  {
    id: 'hs', letter: 'A', title: 'High-School Physics', bgTitle: 'Физика за средното училище',
    summary: 'A coherent school-level course from measurement to modern physics, with everyday examples: walking, cycling, household energy, weather, simple machines and electrical devices.',
    scope: [
      'Level: broadly upper-secondary (high-school) physics. Alignment with the official Bulgarian curriculum is PROVISIONAL: the Ministry of Education documents could not be inspected from this build environment, so no grade assignments, official outcomes or examination coverage are claimed.',
      'Foundational lessons are marked; extensions are marked optional.',
    ],
    mathOverview: ['math-arithmetic', 'math-fractions-ratios', 'math-powers', 'math-units', 'math-rearranging', 'math-proportionality', 'math-graphs-slope', 'math-geometry', 'math-trig', 'math-vectors', 'math-sine'],
    modules: ['hs-m1', 'hs-m2', 'hs-m3', 'hs-m4', 'hs-m5', 'hs-m6', 'hs-m7', 'hs-m8', 'hs-m9', 'hs-m10', 'hs-m11'],
  },
  {
    id: 'el', letter: 'B', title: 'Physics for Electrician Training', bgTitle: 'Физика за електротехници',
    summary: 'The physics underlying an electrician’s work — preparatory, not matched to a specific qualification, and not an authorisation to perform electrical installation work.',
    scope: [
      'Preparatory track, mapped (on the Syllabus mapping page) to the general national standard for the profession 071302 „Електрически инсталации“ (Наредба № 82/2025). That mapping shows which learning outcomes the app supports and which belong only to practical training. Your chosen provider’s syllabus may differ; you can replace or extend the mapping.',
      'Each lesson separates universal physical principles, simplified educational calculations, jurisdiction-dependent installation rules, and tasks that require supervised practical instruction.',
      'All experiments are simulations. Nothing in this track instructs you to work on energised circuits.',
      'Complex-number (phasor) analysis is optional here, never a hidden prerequisite.',
    ],
    mathOverview: ['math-arithmetic', 'math-fractions-ratios', 'math-powers', 'math-units', 'math-proportionality', 'math-rearranging', 'math-geometry', 'math-trig', 'math-sine'],
    modules: ['el-m1', 'el-m2', 'el-m3', 'el-m4', 'el-m5', 'el-m6', 'el-m7'],
  },
  {
    id: 'col', letter: 'C', title: 'First-Year College Physics', bgTitle: 'Физика за първи курс във висше училище',
    summary: 'School topics revisited with explicit models and assumptions, stronger mathematics and problem-solving. An algebra-based route with clearly marked calculus-based extensions.',
    scope: [
      'Represents a typical introductory university sequence; it does not claim to match any particular university’s first year.',
      'Every advanced lesson names its school-level foundation and what the advanced treatment adds.',
      'Modern-physics introductions are optional extensions.',
    ],
    mathOverview: ['math-rearranging', 'math-graphs-slope', 'math-trig', 'math-vectors', 'math-derivatives', 'math-integrals'],
    modules: ['col-m1', 'col-m2', 'col-m3', 'col-m4', 'col-m5', 'col-m6', 'col-m7', 'col-m8', 'col-m9', 'col-m10', 'col-m11', 'col-m12', 'col-m13'],
  },
  {
    id: 'math', letter: 'M', title: 'Mathematics Workshop', bgTitle: 'Математическа работилница',
    summary: 'Targeted refreshers from signed numbers to introductory calculus. Use it on its own, or jump in from the “Mathematics for this lesson” box in any physics lesson and return to the same place.',
    scope: ['Every unit has an explanation, a visual, worked examples, practice with feedback, and a short readiness check that lets you skip it with evidence.'],
    mathOverview: [],
    modules: ['math-m1', 'math-m2', 'math-m3', 'math-m4', 'math-m5', 'math-m6'],
  },
];

export const MODULES: Module[] = [
  // ---------------- Track A
  { id: 'hs-m1', track: 'hs', title: 'Measurement and quantities', bgTitle: 'Измерване и физични величини', summary: 'SI units, prefixes, conversions, estimation and uncertainty, density, scalars and vectors.', nodes: ['hs-measurement', 'hs-uncertainty', 'hs-density', 'hs-scalars-vectors'] },
  { id: 'hs-m2', track: 'hs', title: 'Motion', bgTitle: 'Движение', summary: 'Position, speed and velocity, acceleration, and the graphs that describe them.', nodes: ['hs-speed-graphs', 'hs-acceleration', 'hs-free-fall', 'hs-projectiles'] },
  { id: 'hs-m3', track: 'hs', title: 'Forces', bgTitle: 'Сили', summary: 'Newton’s laws, free-body diagrams, friction, equilibrium and gravitation.', nodes: ['hs-forces', 'hs-friction', 'hs-equilibrium', 'hs-gravitation', 'hs-circular-motion'] },
  { id: 'hs-m4', track: 'hs', title: 'Work, energy, power and momentum', bgTitle: 'Работа, енергия, мощност и импулс', summary: 'Energy transfers, conservation, power, momentum and simple machines.', nodes: ['hs-work-energy-power', 'hs-energy-conservation', 'hs-momentum', 'hs-simple-machines'] },
  { id: 'hs-m5', track: 'hs', title: 'Pressure and fluids', bgTitle: 'Налягане и флуиди', summary: 'Pressure, hydrostatics, atmospheric pressure and buoyancy.', nodes: ['hs-pressure', 'hs-fluid-pressure', 'hs-buoyancy'] },
  { id: 'hs-m6', track: 'hs', title: 'Thermal physics', bgTitle: 'Топлинни явления', summary: 'Temperature and heat, heat transfer, gases and elementary thermodynamics.', nodes: ['hs-temperature-heat', 'hs-heat-transfer', 'hs-gases', 'hs-thermodynamics-intro'] },
  { id: 'hs-m7', track: 'hs', title: 'Oscillations, waves and sound', bgTitle: 'Трептения, вълни и звук', summary: 'Periodic motion, wave properties and sound.', nodes: ['hs-oscillations', 'hs-waves', 'hs-sound'] },
  { id: 'hs-m8', track: 'hs', title: 'Electricity', bgTitle: 'Електричество', summary: 'Charge, fields, potential difference, current, resistance, circuits, electrical energy and power.', nodes: ['hs-charge-field', 'hs-electrical-quantities', 'hs-simple-circuits', 'hs-household-energy'] },
  { id: 'hs-m9', track: 'hs', title: 'Magnetism and induction', bgTitle: 'Магнетизъм и индукция', summary: 'Magnets and magnetic fields, forces on currents, electromagnetic induction.', nodes: ['hs-magnetism', 'hs-induction'] },
  { id: 'hs-m10', track: 'hs', title: 'Light and optics', bgTitle: 'Светлина и оптика', summary: 'Reflection, refraction, mirrors and lenses.', nodes: ['hs-light-reflection', 'hs-refraction', 'hs-lenses'] },
  { id: 'hs-m11', track: 'hs', title: 'Atomic, nuclear and modern physics', bgTitle: 'Атомна, ядрена и съвременна физика', summary: 'Atoms, radioactivity and an introduction to quantum ideas.', nodes: ['hs-atoms', 'hs-nuclear', 'hs-quantum-intro'] },
  // ---------------- Track B
  { id: 'el-m1', track: 'el', title: 'Electrical foundations', bgTitle: 'Основи на електротехниката', summary: 'Charge, current, voltage, resistance and resistivity; Ohm’s law and its limits; conductors and insulators.', nodes: ['hs-electrical-quantities', 'el-ohms-law-power', 'el-conductors-insulators', 'el-conductor-resistance'] },
  { id: 'el-m2', track: 'el', title: 'Circuits and measurement', bgTitle: 'Вериги и измерване', summary: 'Series and parallel circuits, Kirchhoff’s laws, instruments, diagrams, power, efficiency and heating.', nodes: ['el-series-parallel', 'el-kirchhoff', 'el-instruments', 'el-circuit-diagrams', 'el-power-efficiency'] },
  { id: 'el-m3', track: 'el', title: 'Capacitance, magnetism and inductance', bgTitle: 'Капацитет, магнетизъм и индуктивност', summary: 'Capacitors, magnetic fields of currents, induction and inductors.', nodes: ['el-capacitance', 'el-magnetism-induction', 'el-inductance'] },
  { id: 'el-m4', track: 'el', title: 'Alternating current', bgTitle: 'Променлив ток', summary: 'Frequency, amplitude, phase and RMS values; basic impedance and power factor.', nodes: ['el-ac-rms', 'el-impedance', 'el-power-factor', 'el-phasors'] },
  { id: 'el-m5', track: 'el', title: 'Supply systems and machines (conceptual)', bgTitle: 'Захранващи системи и машини', summary: 'Single-phase and three-phase systems, transformers, generators and motors — conceptual introductions.', nodes: ['el-energy-system', 'el-single-phase', 'el-three-phase', 'el-transformers', 'el-generators-motors'] },
  { id: 'el-m6', track: 'el', title: 'Protection principles and fault scenarios', bgTitle: 'Принципи на защитата и аварийни режими', summary: 'Earthing, bonding, insulation, protective conductors, overcurrent and residual-current protection; nameplates; simulated faults.', nodes: ['el-protection', 'el-earthing-systems', 'el-nameplates', 'el-fault-finding', 'el-regulations-bg'] },
  { id: 'el-m7', track: 'el', title: 'Loads, control and modern installations (conceptual)', bgTitle: 'Товари, управление и съвременни инсталации', summary: 'Load estimation, relays and contactors, EV charging, batteries and small renewable systems — the physics behind them, not installation practice.', nodes: ['el-load-estimation', 'el-automation-basics', 'el-ev-storage-res'] },
  // ---------------- Track C
  { id: 'col-m1', track: 'col', title: 'Tools: models, dimensions and vectors', bgTitle: 'Инструменти: модели, размерности и вектори', summary: 'Dimensional analysis, estimation, vectors in two and three dimensions.', nodes: ['col-dimensional-analysis', 'col-vectors'] },
  { id: 'col-m2', track: 'col', title: 'Kinematics', bgTitle: 'Кинематика', summary: 'Motion described with derivatives and integrals; motion in two dimensions.', nodes: ['col-calculus-motion', 'col-projectiles', 'col-relative-motion'] },
  { id: 'col-m3', track: 'col', title: 'Newtonian dynamics', bgTitle: 'Нютонова динамика', summary: 'Models, free-body diagrams, constraints, friction and drag, circular motion.', nodes: ['col-newton-models', 'col-friction-drag', 'col-circular-dynamics'] },
  { id: 'col-m4', track: 'col', title: 'Energy and momentum', bgTitle: 'Енергия и импулс', summary: 'Work by variable forces, potential energy, conservation laws, collisions.', nodes: ['col-variable-force-work', 'col-potential-energy', 'col-momentum-collisions'] },
  { id: 'col-m5', track: 'col', title: 'Rotation', bgTitle: 'Въртеливо движение', summary: 'Rotational kinematics, torque, moment of inertia, angular momentum.', nodes: ['col-rotation', 'col-torque', 'col-angular-momentum'] },
  { id: 'col-m6', track: 'col', title: 'Gravitation', bgTitle: 'Гравитация', summary: 'Newton’s law of gravitation, fields and orbits.', nodes: ['col-gravitation'] },
  { id: 'col-m7', track: 'col', title: 'Oscillations and waves', bgTitle: 'Трептения и вълни', summary: 'Simple harmonic motion as a differential-equation model; mechanical waves.', nodes: ['col-shm', 'col-waves'] },
  { id: 'col-m8', track: 'col', title: 'Thermodynamics', bgTitle: 'Термодинамика', summary: 'First law, kinetic theory, second law.', nodes: ['col-first-law', 'col-kinetic-theory', 'col-second-law'] },
  { id: 'col-m9', track: 'col', title: 'Electric fields and circuits', bgTitle: 'Електрично поле и вериги', summary: 'Fields, potential, capacitance, DC and RC circuits.', nodes: ['col-electric-field', 'col-potential', 'col-capacitance', 'col-rc-circuits'] },
  { id: 'col-m10', track: 'col', title: 'Magnetism and induction', bgTitle: 'Магнетизъм и индукция', summary: 'Magnetic forces, sources of field, Faraday’s law.', nodes: ['col-magnetic-force', 'col-faraday'] },
  { id: 'col-m11', track: 'col', title: 'AC behaviour', bgTitle: 'Променливотокови вериги', summary: 'Reactance, impedance and phasors.', nodes: ['col-ac-circuits'] },
  { id: 'col-m12', track: 'col', title: 'Optics', bgTitle: 'Оптика', summary: 'Geometric and wave optics.', nodes: ['col-geometric-optics', 'col-wave-optics'] },
  { id: 'col-m13', track: 'col', title: 'Modern physics (optional extension)', bgTitle: 'Съвременна физика (по избор)', summary: 'Optional introductions beyond a typical first-year scope.', nodes: ['col-relativity-intro', 'col-quantum-intro'], optional: true },
  // ---------------- Math workshop
  { id: 'math-m1', track: 'math', title: 'Numbers', bgTitle: 'Числа', summary: 'Signed numbers, fractions, decimals, ratios, percentages, powers, roots and scientific notation.', nodes: ['math-arithmetic', 'math-fractions-ratios', 'math-powers'] },
  { id: 'math-m2', track: 'math', title: 'Quantities and relationships', bgTitle: 'Величини и зависимости', summary: 'Units and conversions, proportionality, rearranging formulas and solving equations.', nodes: ['math-units', 'math-proportionality', 'math-rearranging'] },
  { id: 'math-m3', track: 'math', title: 'Graphs and geometry', bgTitle: 'Графики и геометрия', summary: 'Coordinates, functions, slopes; areas, volumes and Pythagoras.', nodes: ['math-graphs-slope', 'math-geometry'] },
  { id: 'math-m4', track: 'math', title: 'Angles, vectors and waves', bgTitle: 'Ъгли, вектори и вълни', summary: 'Right-triangle trigonometry, radians, vectors and components, sine functions.', nodes: ['math-trig', 'math-vectors', 'math-sine'] },
  { id: 'math-m5', track: 'math', title: 'Further algebra', bgTitle: 'Допълнителна алгебра', summary: 'Simultaneous equations, quadratics, exponential and logarithmic functions.', nodes: ['math-simultaneous', 'math-quadratics', 'math-exp-log'] },
  { id: 'math-m6', track: 'math', title: 'Calculus and complex numbers', bgTitle: 'Математически анализ и комплексни числа', summary: 'Derivatives as rates of change, integrals as accumulation; later, differential equations and complex numbers.', nodes: ['math-derivatives', 'math-integrals', 'math-diff-eq', 'math-complex'] },
];

const P = (id: string, track: PlannedNode['track'], module: string, title: string, summary: string, required: string[] = [], optional: string[] = [], extra: Partial<PlannedNode> = {}): PlannedNode =>
  ({ kind: 'planned', id, track, module, title, summary, status: 'planned', prerequisites: { required, optional }, ...extra });

export const PLANNED: PlannedNode[] = [
  // Track A
  P('hs-uncertainty', 'hs', 'hs-m1', 'Estimation, uncertainty and significant figures', 'Order-of-magnitude estimates, measurement uncertainty, precision versus accuracy, and significant figures.', ['hs-measurement']),
  P('hs-density', 'hs', 'hs-m1', 'Density', 'Mass per unit volume, measuring density, and why ice floats.', ['hs-measurement', 'math-geometry']),
  P('hs-scalars-vectors', 'hs', 'hs-m1', 'Scalars and vectors', 'Quantities with and without direction; adding displacements.', ['hs-measurement', 'math-vectors']),
  P('hs-free-fall', 'hs', 'hs-m2', 'Free fall', 'Motion under gravity with and without air resistance.', ['hs-acceleration']),
  P('hs-projectiles', 'hs', 'hs-m2', 'Projectile motion (extension)', 'Independent horizontal and vertical motion.', ['hs-free-fall', 'math-vectors'], [], { optional: true }),
  P('hs-friction', 'hs', 'hs-m3', 'Friction', 'Static and kinetic friction, and when the simple friction model fails.', ['hs-forces']),
  P('hs-equilibrium', 'hs', 'hs-m3', 'Equilibrium and moments', 'Balanced forces and turning effects; levers.', ['hs-forces']),
  P('hs-gravitation', 'hs', 'hs-m3', 'Gravitation', 'Newton’s law of gravitation; weight on other planets.', ['hs-forces', 'math-powers']),
  P('hs-circular-motion', 'hs', 'hs-m3', 'Circular motion (extension)', 'Centripetal acceleration and force.', ['hs-forces'], [], { optional: true }),
  P('hs-energy-conservation', 'hs', 'hs-m4', 'Conservation of energy', 'Energy stores and transfers; dissipation; efficiency.', ['hs-work-energy-power']),
  P('hs-momentum', 'hs', 'hs-m4', 'Momentum and impulse', 'Momentum conservation in collisions; impulse and safety design.', ['hs-forces']),
  P('hs-simple-machines', 'hs', 'hs-m4', 'Simple machines', 'Levers, pulleys and inclines; mechanical advantage and efficiency.', ['hs-work-energy-power', 'hs-equilibrium']),
  P('hs-pressure', 'hs', 'hs-m5', 'Pressure', 'Force per area; why knives cut and snowshoes work.', ['hs-forces', 'math-geometry']),
  P('hs-fluid-pressure', 'hs', 'hs-m5', 'Pressure in fluids and the atmosphere', 'Hydrostatic pressure, barometers, weather.', ['hs-pressure']),
  P('hs-buoyancy', 'hs', 'hs-m5', 'Buoyancy', 'Archimedes’ principle; floating and sinking.', ['hs-fluid-pressure', 'hs-density']),
  P('hs-temperature-heat', 'hs', 'hs-m6', 'Temperature and heat', 'Temperature scales, internal energy, specific heat capacity — and why heat is not temperature.', ['hs-work-energy-power']),
  P('hs-heat-transfer', 'hs', 'hs-m6', 'Heat transfer', 'Conduction, convection and radiation; insulating a house.', ['hs-temperature-heat']),
  P('hs-gases', 'hs', 'hs-m6', 'Gases', 'Pressure, volume and temperature of a gas; the ideal-gas model.', ['hs-temperature-heat', 'hs-pressure']),
  P('hs-thermodynamics-intro', 'hs', 'hs-m6', 'Elementary thermodynamics', 'Heat engines, refrigerators and heat pumps; efficiency limits.', ['hs-gases', 'hs-energy-conservation']),
  P('hs-oscillations', 'hs', 'hs-m7', 'Oscillations', 'Pendulums and springs; period, frequency and amplitude.', ['hs-forces', 'math-sine']),
  P('hs-waves', 'hs', 'hs-m7', 'Waves', 'Transverse and longitudinal waves; wavelength, frequency and speed.', ['hs-oscillations']),
  P('hs-sound', 'hs', 'hs-m7', 'Sound', 'Sound as a pressure wave; pitch, loudness, echoes.', ['hs-waves']),
  P('hs-charge-field', 'hs', 'hs-m8', 'Electric charge and electric fields', 'Charging, Coulomb’s law qualitatively, field patterns.', ['hs-forces']),
  P('hs-simple-circuits', 'hs', 'hs-m8', 'Simple circuits', 'Series and parallel at school level; see the electrician track for a deeper treatment.', ['hs-electrical-quantities'], ['el-series-parallel']),
  P('hs-household-energy', 'hs', 'hs-m8', 'Electrical energy at home', 'Appliance ratings, energy bills, and saving energy.', ['hs-electrical-quantities', 'hs-work-energy-power']),
  P('hs-magnetism', 'hs', 'hs-m9', 'Magnetism', 'Magnets, magnetic fields of currents, the motor effect.', ['hs-electrical-quantities']),
  P('hs-induction', 'hs', 'hs-m9', 'Electromagnetic induction', 'Generators and transformers qualitatively.', ['hs-magnetism']),
  P('hs-light-reflection', 'hs', 'hs-m10', 'Light and reflection', 'Rays, the law of reflection, plane mirrors.', ['math-geometry']),
  P('hs-refraction', 'hs', 'hs-m10', 'Refraction', 'Bending of light, refractive index, total internal reflection.', ['hs-light-reflection', 'math-trig']),
  P('hs-lenses', 'hs', 'hs-m10', 'Mirrors and lenses', 'Ray diagrams, focal length, the eye and cameras.', ['hs-refraction']),
  P('hs-atoms', 'hs', 'hs-m11', 'Atoms', 'Atomic structure, isotopes, spectra.', ['hs-charge-field']),
  P('hs-nuclear', 'hs', 'hs-m11', 'Radioactivity and nuclear energy', 'Decay, half-life, fission and fusion — conceptual, no practical activities.', ['hs-atoms', 'math-exp-log']),
  P('hs-quantum-intro', 'hs', 'hs-m11', 'Introducing quantum ideas (extension)', 'Photons and the photoelectric effect, qualitatively.', ['hs-atoms'], [], { optional: true }),
  // Track B
  P('el-capacitance', 'el', 'el-m3', 'Capacitance', 'Storing charge and energy; capacitor safety (stored energy).', ['el-series-parallel'], ['math-exp-log']),
  P('el-magnetism-induction', 'el', 'el-m3', 'Magnetism and induction for electricians', 'Fields of currents, electromagnets, Faraday’s law qualitatively.', ['el-ohms-law-power']),
  P('el-inductance', 'el', 'el-m3', 'Inductance', 'Self-induction, inductors in circuits, why switching inductive loads causes sparks.', ['el-magnetism-induction']),
  P('el-impedance', 'el', 'el-m4', 'Basic impedance', 'Reactance of inductors and capacitors; impedance magnitude without complex numbers.', ['el-ac-rms', 'el-inductance', 'el-capacitance']),
  P('el-power-factor', 'el', 'el-m4', 'Power factor', 'Real, reactive and apparent power; why power factor matters.', ['el-impedance']),
  P('el-phasors', 'el', 'el-m4', 'Phasors with complex numbers (optional)', 'Optional complex-number treatment of AC circuits.', ['el-impedance', 'math-complex'], [], { optional: true }),
  P('el-single-phase', 'el', 'el-m5', 'Single-phase supply (conceptual)', 'Line, neutral and protective conductors; 230 V / 50 Hz.', ['el-ac-rms']),
  P('el-three-phase', 'el', 'el-m5', 'Three-phase systems (conceptual)', 'Three phase-shifted voltages; 230/400 V; balanced loads.', ['el-single-phase', 'math-sine']),
  P('el-transformers', 'el', 'el-m5', 'Transformers (conceptual)', 'Turns ratio, isolation, losses.', ['el-magnetism-induction', 'el-ac-rms']),
  P('el-generators-motors', 'el', 'el-m5', 'Generators and motors (conceptual)', 'Induction and the motor effect in machines; nameplate quantities.', ['el-magnetism-induction', 'el-three-phase']),
  P('el-energy-system', 'el', 'el-m5', 'The electric power system (conceptual)', 'Generation, transmission and distribution; HV/MV/LV; power-station types; energy transition and smart grids (ДОС 071302, ЕРУ 4).', ['hs-work-energy-power', 'el-ac-rms']),
  P('el-automation-basics', 'el', 'el-m7', 'Relays, contactors and control circuits', 'Electromagnets in switching devices, control versus power circuits, sensors and signalling (ДОС 071302, РУ 13.2).', ['el-magnetism-induction']),
  P('el-ev-storage-res', 'el', 'el-m7', 'EV charging, batteries and small renewable systems', 'Energy, power and efficiency of chargers, battery storage and photovoltaics; stored-energy hazards (ДОС 071302, РУ 4.5).', ['el-power-efficiency', 'el-capacitance']),
  P('el-earthing-systems', 'el', 'el-m6', 'Earthing systems (conceptual)', 'TN-C, TN-C-S, TN-S and TT systems and how they change fault paths.', ['el-protection']),
  P('el-nameplates', 'el', 'el-m6', 'Device nameplates and ratings', 'Reading rated voltage, current, power, IP and protection-class markings.', ['el-ohms-law-power', 'el-ac-rms']),
  P('el-regulations-bg', 'el', 'el-m6', 'Bulgarian rules and your course syllabus', 'A placeholder for jurisdiction-specific material, to be built only from documents you supply or that are verified. No rules are stated until then.', ['el-protection']),
  // Track C
  P('col-dimensional-analysis', 'col', 'col-m1', 'Dimensional analysis and estimation', 'Checking and guessing relationships from units; Fermi estimates.', ['hs-measurement']),
  P('col-vectors', 'col', 'col-m1', 'Vectors in two and three dimensions', 'Components, unit vectors, dot product.', ['math-vectors']),
  P('col-projectiles', 'col', 'col-m2', 'Motion in two dimensions', 'Projectiles with vectors; range and limiting cases.', ['col-calculus-motion', 'col-vectors']),
  P('col-relative-motion', 'col', 'col-m2', 'Relative motion (optional)', 'Reference frames and velocity addition.', ['col-projectiles'], [], { optional: true }),
  P('col-newton-models', 'col', 'col-m3', 'Newtonian models', 'Free-body diagrams with constraints, systems of objects, tension.', ['hs-forces', 'col-vectors']),
  P('col-friction-drag', 'col', 'col-m3', 'Friction and drag', 'Drag forces and terminal speed via a differential-equation model.', ['col-newton-models', 'math-diff-eq']),
  P('col-circular-dynamics', 'col', 'col-m3', 'Circular motion dynamics', 'Centripetal force, banked curves.', ['col-newton-models']),
  P('col-potential-energy', 'col', 'col-m4', 'Potential energy and conservation', 'Conservative forces, F = −dU/dx, energy diagrams.', ['col-variable-force-work', 'math-derivatives']),
  P('col-momentum-collisions', 'col', 'col-m4', 'Momentum and collisions', 'Impulse as an integral; elastic and inelastic collisions.', ['col-newton-models', 'math-integrals']),
  P('col-rotation', 'col', 'col-m5', 'Rotational kinematics', 'Angular quantities, radians, rolling.', ['col-calculus-motion', 'math-trig']),
  P('col-torque', 'col', 'col-m5', 'Torque and moment of inertia', 'Rotational form of Newton’s second law.', ['col-rotation', 'col-newton-models']),
  P('col-angular-momentum', 'col', 'col-m5', 'Angular momentum', 'Conservation of angular momentum.', ['col-torque']),
  P('col-gravitation', 'col', 'col-m6', 'Gravitation and orbits', 'Inverse-square law, gravitational potential energy, circular orbits.', ['col-circular-dynamics', 'col-potential-energy']),
  P('col-shm', 'col', 'col-m7', 'Simple harmonic motion', 'The oscillator differential equation and its sine solution.', ['col-potential-energy', 'math-diff-eq', 'math-sine']),
  P('col-waves', 'col', 'col-m7', 'Mechanical waves', 'Wave functions, speed on a string, superposition.', ['col-shm']),
  P('col-first-law', 'col', 'col-m8', 'First law of thermodynamics', 'Work in gas processes as an integral; internal energy.', ['math-integrals', 'hs-gases']),
  P('col-kinetic-theory', 'col', 'col-m8', 'Kinetic theory of gases', 'Pressure and temperature from molecular motion.', ['col-first-law']),
  P('col-second-law', 'col', 'col-m8', 'Second law and entropy', 'Heat engines, efficiency limits, entropy.', ['col-first-law', 'math-exp-log']),
  P('col-electric-field', 'col', 'col-m9', 'Electric fields', 'Coulomb’s law, field of point charges and simple distributions.', ['hs-charge-field', 'col-vectors']),
  P('col-potential', 'col', 'col-m9', 'Electric potential', 'Potential as work per charge; V from E by integration.', ['col-electric-field', 'math-integrals']),
  P('col-capacitance', 'col', 'col-m9', 'Capacitance and dielectrics', 'Parallel-plate capacitor, energy stored.', ['col-potential']),
  P('col-rc-circuits', 'col', 'col-m9', 'DC and RC circuits', 'Kirchhoff’s laws, charging a capacitor as a differential equation.', ['col-capacitance', 'el-series-parallel', 'math-diff-eq', 'math-exp-log']),
  P('col-magnetic-force', 'col', 'col-m10', 'Magnetic forces and fields', 'Force on moving charges and currents; Biot–Savart and Ampère qualitatively.', ['col-electric-field', 'col-vectors']),
  P('col-faraday', 'col', 'col-m10', 'Faraday’s law and inductance', 'Flux, induced emf, Lenz’s law, self-inductance.', ['col-magnetic-force', 'math-derivatives']),
  P('col-ac-circuits', 'col', 'col-m11', 'AC circuits and phasors', 'Reactance, impedance, resonance with phasors and complex numbers.', ['col-faraday', 'el-ac-rms', 'math-complex']),
  P('col-geometric-optics', 'col', 'col-m12', 'Geometric optics', 'Refraction, thin-lens equation, optical instruments.', ['hs-lenses']),
  P('col-wave-optics', 'col', 'col-m12', 'Wave optics', 'Interference and diffraction.', ['col-geometric-optics', 'col-waves']),
  P('col-relativity-intro', 'col', 'col-m13', 'Special relativity (optional introduction)', 'Postulates, time dilation — beyond typical first-year scope.', ['col-momentum-collisions'], [], { optional: true }),
  P('col-quantum-intro', 'col', 'col-m13', 'Quantum physics (optional introduction)', 'Photons, wave–particle duality, energy levels.', ['col-wave-optics'], [], { optional: true }),
  // Math
  P('math-quadratics', 'math', 'math-m5', 'Quadratic equations', 'Factorising and the quadratic formula (used for kinematics problems with two times).', ['math-rearranging', 'math-powers']),
  P('math-exp-log', 'math', 'math-m5', 'Exponential and logarithmic functions', 'Growth, decay, half-life, time constants; logarithms as inverse functions.', ['math-powers', 'math-graphs-slope']),
  P('math-diff-eq', 'math', 'math-m6', 'Introductory differential equations', 'dy/dt = −ky and the oscillator equation as models; checking solutions.', ['math-derivatives', 'math-exp-log']),
  P('math-complex', 'math', 'math-m6', 'Complex numbers', 'Complex numbers, polar form and phasors for AC (optional for trade preparation).', ['math-trig', 'math-sine', 'math-quadratics'], [], { optional: true }),
];

export const ROUTES: Route[] = [
  {
    id: 'route-school', title: 'High-school path',
    summary: 'The school sequence with mathematics refreshers placed just before they are first needed.',
    nodes: ['math-arithmetic', 'math-fractions-ratios', 'math-powers', 'math-units', 'hs-measurement', 'math-rearranging', 'math-graphs-slope', 'hs-speed-graphs', 'hs-acceleration', 'math-geometry', 'math-trig', 'math-vectors', 'hs-forces', 'math-proportionality', 'hs-work-energy-power', 'hs-electrical-quantities'],
  },
  {
    id: 'route-electrician', title: 'Electrician-preparation route',
    summary: 'Only the foundations electrical work needs, without first finishing unrelated school topics (motion, forces): quantities and Ohm’s law, conductors, circuits, power, efficiency and loads, diagrams, instruments, Kirchhoff’s laws, AC, protection, and simulated fault finding.',
    nodes: ['math-arithmetic', 'math-fractions-ratios', 'math-powers', 'math-units', 'hs-measurement', 'math-proportionality', 'math-rearranging', 'hs-electrical-quantities', 'el-ohms-law-power', 'el-conductors-insulators', 'math-geometry', 'el-conductor-resistance', 'el-series-parallel', 'el-power-efficiency', 'el-load-estimation', 'el-circuit-diagrams', 'el-instruments', 'math-simultaneous', 'el-kirchhoff', 'math-graphs-slope', 'math-trig', 'math-sine', 'el-ac-rms', 'el-protection', 'el-fault-finding'],
  },
  {
    id: 'route-college', title: 'Calculus-based college path',
    summary: 'For revisiting mechanics with derivatives and integrals. Assumes the school motion and energy lessons (or equivalent knowledge).',
    nodes: ['math-graphs-slope', 'math-rearranging', 'hs-acceleration', 'math-derivatives', 'math-integrals', 'col-calculus-motion', 'hs-work-energy-power', 'col-variable-force-work'],
  },
];
