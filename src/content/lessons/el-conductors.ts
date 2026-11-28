import type { Lesson } from '../types';

const r = String.raw;

export const elConductorsInsulators: Lesson = {
  kind: 'lesson',
  id: 'el-conductors-insulators',
  version: 1,
  track: 'el',
  module: 'el-m1',
  title: 'Conductors, insulators and the effect of temperature',
  bgTitle: 'Проводници, изолатори и влияние на температурата',
  status: 'learner-ready',
  summary: 'Why metals conduct and plastics do not, what resistivity measures, why copper and aluminium are used, how resistance changes with temperature (and how that is used to estimate winding temperature), and what insulation resistance and breakdown mean.',
  minutes: 55,
  objectives: [
    'Distinguish resistance (a property of an object) from resistivity (a property of a material), and place conductors, semiconductors and insulators on the resistivity scale.',
    'Explain the choice of copper and aluminium for conductors, nichrome for heating elements and constantan for measurement resistors.',
    'Use R = R₂₀(1 + αΔT) to predict resistance at another temperature and, inversely, to estimate a temperature rise from a resistance measurement, stating the model’s range.',
    'Explain insulation resistance (and why it falls with cable length and moisture) and dielectric breakdown, as physical ideas.',
  ],
  prerequisites: { required: ['el-ohms-law-power'], optional: ['math-powers'] },
  math: [
    { skill: 'Powers of ten and scientific notation', why: 'Resistivities span more than twenty powers of ten.', unit: 'math-powers' },
    { skill: 'Rearranging a formula', why: 'Solving R = R₂₀(1 + αΔT) for ΔT.', unit: 'math-rearranging' },
    { skill: 'Inverse proportion', why: 'Insulation resistance halves when the length doubles.', unit: 'math-proportionality' },
  ],
  opening: {
    question: 'A filament lamp draws about 0.26 A when it is glowing. Why can the current at the instant you switch it on be more than ten times larger?',
    body: [
      r`The {l:el-ohms-law-power|Ohm’s law lesson} treated resistance as fixed and introduced $R = \rho L/A$. Two facts were set aside there. Materials differ enormously: copper and PVC are ten-to-the-twenty-odd times apart, which is what makes a cable possible at all. And the resistance of a metal changes with temperature, sometimes dramatically.`,
      r`In the electrician standard this supports the outcomes on basic electrical quantities and laws (ДОС 071302, РУ 3.1) and on conductor calculations (РУ 12.1). It explains the physics behind the materials an electrician works with every day.`,
    ],
  },
  sections: [
    {
      id: 'resistivity',
      title: 'Resistivity: the material’s part of resistance',
      blocks: [
        { t: 'p', text: r`Resistance belongs to an object: this cable, that heating element. **Resistivity** $\rho$ belongs to a material, and is the resistance of a piece 1 m long with 1 m² cross-section. In $R = \rho L/A$ the shape enters through $L$ and $A$, the material only through $\rho$. Two cables of the same copper have the same resistivity, but very different resistances if one is ten times longer.` },
        { t: 'figure', figure: { fig: 'resistivity-scale', caption: 'Resistivities of common materials (orders of magnitude, Ω·m). Each tick is a factor of 100.', alt: 'Logarithmic scale of resistivity from 10⁻⁹ to 10¹⁷ Ω·m: silver, copper and aluminium near 10⁻⁸, nichrome 10⁻⁶ (conductors); pure silicon near 10³ (semiconductors); glass from 10⁹ and rubber from 10¹³ (insulators).' } },
        { t: 'p', text: r`In a metal, each atom releases one or more outer electrons that are free to drift through the whole crystal, so there are about $10^{28}$–$10^{29}$ mobile carriers per cubic metre. In a good insulator almost all electrons are bound to their atoms or molecules; the few carriers that exist come from impurities, moisture and surface contamination. A **semiconductor** such as silicon sits between: few carriers at room temperature, but their number rises steeply with temperature and with deliberately added impurities (doping), which is what makes diodes and transistors possible.` },
        { t: 'table', head: ['Material', 'ρ at 20 °C (Ω·m)', 'ρ (Ω·mm²/m)', 'α (per K)', 'Typical use'], rows: [
          ['silver', '1.59 × 10⁻⁸', '0.0159', '0.0038', 'contacts (too costly for wiring)'],
          ['copper', '1.72 × 10⁻⁸', '0.0172', '0.0039', 'installation cables, windings'],
          ['aluminium', '2.65 × 10⁻⁸', '0.0265', '0.0039', 'large cables, overhead lines'],
          ['tungsten', '5.6 × 10⁻⁸', '0.056', '0.0045', 'lamp filaments'],
          ['nichrome', '1.0 × 10⁻⁶', '1.0', '0.0004', 'heating elements'],
          ['constantan', '4.9 × 10⁻⁷', '0.49', '0.000002', 'shunts, precision resistors'],
        ], caption: 'Textbook values (OpenStax College Physics 2e, section 20.3). Data sheets and normative tables may use slightly different figures, for example 0.0175–0.0179 Ω·mm²/m for copper conductors.' },
        { t: 'callout', kind: 'note', title: 'Why these materials', body: [
          r`**Copper** combines very low resistivity with ductility (it can be drawn into wire and bent), good resistance to corrosion and easy jointing. **Aluminium** has about 1.5 times copper’s resistivity but less than a third of its density, so for the same resistance an aluminium conductor is thicker yet roughly half the mass, and cheaper; its joints need particular care because of oxide films and creep.`,
          r`**Nichrome** has high resistivity (a short element gives the wanted resistance) and forms a protective oxide at red heat. **Constantan** has an almost zero temperature coefficient, so a shunt made from it gives the same reading cold or warm.`,
        ] },
      ],
    },
    {
      id: 'temperature',
      title: 'How temperature changes resistance',
      blocks: [
        { t: 'p', text: r`In a metal the number of free electrons hardly changes with temperature, but the atoms vibrate more strongly, and the drifting electrons are scattered more often. Resistance therefore rises. Over moderate temperature ranges the rise is close to linear:` },
        { t: 'eq', tex: r`R_T = R_{20}\,\bigl(1 + \alpha\,(T - 20\ ^\circ\mathrm{C})\bigr)`, kind: 'approximation', formula: 'f-resistance-temperature', symbols: [{ s: 'R_{20}', name: 'resistance at 20 °C', unit: '\\Omega' }, { s: '\\alpha', name: 'temperature coefficient of resistance', unit: '\\mathrm{K^{-1}}' }, { s: 'T', name: 'conductor temperature', unit: '^\\circ\\mathrm{C}' }], conditions: 'Metals, roughly −20 °C to +150 °C; α is the value referred to 20 °C. A temperature difference of 1 K equals a difference of 1 °C.' },
        { t: 'interactive', id: 'resistance-temperature-lab', intro: 'Predict first. Then compare copper, tungsten, nichrome and constantan over the same temperature range.' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — a winding at working temperature',
            situation: r`A copper motor winding measures $R_{20} = 4.80\ \Omega$ at 20 °C. What is its resistance at a working temperature of 75 °C?`,
            known: [r`$R_{20} = 4.80\ \Omega$`, r`$\alpha_\text{Cu} = 0.0039\ \mathrm{K^{-1}}$`, r`$\Delta T = 75 - 20 = 55\ \mathrm{K}$`],
            unknown: r`$R_{75}$`,
            model: 'Linear temperature model for copper; uniform winding temperature.',
            relations: [r`R_T = R_{20}(1 + \alpha\,\Delta T)`],
            substitute: [r`R_{75} = 4.80 \times (1 + 0.0039 \times 55) = 4.80 \times 1.2145`],
            result: r`R_{75} \approx 5.83\ \mathrm{\Omega}`,
            interpret: 'About 21 % higher than cold. The same winding therefore draws a little less current and has a slightly larger voltage drop when hot; resistance measurements must state the temperature at which they were taken.',
            check: r`Rule of thumb for copper: about 0.4 % per kelvin, so 55 K gives about 22 % ✓.`,
            commonMistakes: ['Multiplying R₂₀ by αΔT only (that gives the increase, 1.03 Ω, not the new resistance).', 'Using the absolute temperature 75 instead of the difference 75 − 20.'],
          },
        },
        {
          t: 'example', example: {
            title: 'Worked example 2 — resistance as a thermometer',
            style: 'faded',
            situation: r`After a load test, the winding of Worked example 1 measures $5.52\ \Omega$. Estimate its average temperature rise above 20 °C.`,
            known: [r`$R_{20} = 4.80\ \Omega$`, r`$R_T = 5.52\ \Omega$`, r`$\alpha = 0.0039\ \mathrm{K^{-1}}$`],
            unknown: r`$\Delta T$`,
            model: 'Invert the linear model.',
            relations: [r`\Delta T = \frac{R_T / R_{20} - 1}{\alpha}`],
            substitute: [r`\Delta T = \frac{5.52/4.80 - 1}{0.0039} = \frac{0.150}{0.0039}`],
            result: r`\Delta T \approx 38\ \mathrm{K} \quad (\text{about } 58\ ^\circ\mathrm{C})`,
            interpret: 'This “resistance method” gives the average temperature of the whole winding, including the parts no thermometer can reach. It is how winding temperature rise is commonly determined in machine testing.',
            check: r`Forward: $4.80 \times (1 + 0.0039 \times 38.5) = 5.52\ \Omega$ ✓.`,
          },
        },
        { t: 'callout', kind: 'misconception', title: '“Resistance always rises with temperature”', body: [
          r`True for metals. In semiconductors, carbon and **NTC thermistors** the number of carriers rises with temperature, so resistance **falls**, often steeply and non-linearly; NTC thermistors are used as temperature sensors and to limit inrush currents. PTC thermistors rise sharply above a switching temperature and are used as self-resetting protection elements.`,
        ] },
        { t: 'callout', kind: 'limits', title: 'The filament lamp: where the line breaks down', body: [
          r`A 60 W, 230 V lamp has a hot resistance of $230^2/60 \approx 880\ \Omega$. Measured cold with an ohmmeter it may read around 60–70 Ω, so the first half-cycle of current after switch-on can be more than ten times the running current. The linear formula with α = 0.0045 would place the filament at roughly 2600–3000 °C — the right order of magnitude, but α itself changes over such a range, so the formula is only a rough guide there.`,
        ] },
      ],
    },
    {
      id: 'insulation',
      title: 'Insulators, insulation resistance and breakdown',
      blocks: [
        { t: 'p', text: r`Cable insulation (PVC, cross-linked polyethylene, rubber), porcelain and glass insulators work because their resistivity is enormous, not infinite. A small **leakage current** always flows through and across them. The **{g:insulation-resistance|insulation resistance}** of a cable — between its conductors, or between a conductor and earth — is typically measured in megohms.` },
        { t: 'p', text: r`Think of the insulation of a long cable as many short pieces of insulation side by side, each providing its own leakage path. They are in **parallel**, so a longer cable has a **lower** insulation resistance: doubling the length roughly halves it. This is the opposite of conductor resistance, which rises with length. Moisture, dirt on surfaces, high temperature and ageing also lower insulation resistance.` },
        { t: 'p', text: r`Every insulator also has a **dielectric strength**: above a certain electric field (voltage per unit thickness) it suddenly conducts, by an arc or a punch-through. Damage, thinning, moisture and contamination lower the voltage at which this happens, which is why damaged insulation is dangerous even when it still “looks” intact.` },
        { t: 'callout', kind: 'supervised', title: 'Insulation testing is supervised work', body: [
          r`Insulation resistance is measured with a dedicated insulation tester that applies a test voltage (often hundreds of volts DC) to an isolated circuit. The test itself can give a shock and can damage connected equipment, and the circuit must be proved dead and isolated first. The permitted minimum values and test voltages come from the normative documents of your installation and course; none are stated here. Do this only in training, under supervision.`,
        ] },
      ],
    },
  ],
  practice: [
    { id: 'ci-q1', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:resistivity'], prompt: 'Two copper cables have the same cross-section; one is 10 m long, the other 100 m. Which statement is correct?', options: [
      { id: 'a', text: 'They have the same resistance and the same resistivity', correct: false, explain: 'Resistance depends on length.' },
      { id: 'b', text: 'They have the same resistivity; the longer one has ten times the resistance', correct: true, explain: 'ρ is a material property; R = ρL/A grows with L.' },
      { id: 'c', text: 'The longer one has ten times the resistivity', correct: false, explain: 'Resistivity does not depend on the shape.' },
      { id: 'd', text: 'The shorter one has the higher resistance', correct: false, explain: 'Resistance increases with length.' },
    ], hints: { concept: 'Which quantity belongs to the material?', relation: 'R = ρL/A', partial: 'Same copper → same ρ.', solution: 'Same ρ, ten times R.' } },
    { id: 'ci-q2', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:temperature-coefficient'], prompt: r`A copper coil measures $12.0\ \Omega$ at 20 °C. What does it measure at 60 °C? ($\alpha = 0.0039\ \mathrm{K^{-1}}$)`, label: 'R =', answer: { value: 13.872, unit: 'Ω' }, misconceptions: [{ value: 1.872, unit: 'Ω', tag: 'model', message: 'That is only the increase. Add it to the 12.0 Ω: R = R₂₀(1 + αΔT).' }, { value: 14.808, unit: 'Ω', tag: 'model', message: 'Use the temperature difference (60 − 20 = 40 K), not 60.' }],
      hints: { concept: 'Resistance of copper rises about 0.4 % per kelvin.', relation: r`$R = R_{20}(1 + \alpha\,\Delta T)$`, partial: r`$12.0 \times (1 + 0.0039 \times 40)$`, solution: '≈ 13.9 Ω' } },
    { id: 'ci-q3', kind: 'numeric', format: 'numerical', difficulty: 3, skills: ['phys:temperature-coefficient', 'math:math-rearranging'], prompt: r`A copper transformer winding reads $8.00\ \Omega$ cold (20 °C) and $9.25\ \Omega$ immediately after a load test. Estimate the average temperature **rise** of the winding, in kelvin. ($\alpha = 0.0039\ \mathrm{K^{-1}}$)`, label: 'ΔT =', answer: { value: 40.06, unit: 'K' }, misconceptions: [{ value: 320.5, unit: 'K', tag: 'algebra', message: 'Divide the fractional change (9.25/8.00 − 1 = 0.156) by α, not the change in ohms (1.25 Ω).' }],
      hints: { concept: 'Invert the linear model.', relation: r`$\Delta T = (R_T/R_{20} - 1)/\alpha$`, partial: r`$(1.15625 - 1)/0.0039$`, solution: '≈ 40 K (about 60 °C)' } },
    { id: 'ci-q4', kind: 'mcq', format: 'prediction', difficulty: 2, skills: ['phys:temperature-coefficient'], prompt: 'Predict: a 100 W filament lamp is switched on. Compared with the steady current once it glows, the current in the first few milliseconds is…', options: [
      { id: 'a', text: 'much larger, because the cold filament has a much lower resistance', correct: true, explain: 'Tungsten’s resistance rises roughly tenfold or more between room and working temperature.' },
      { id: 'b', text: 'smaller, because the filament needs time to warm up before it conducts', correct: false, explain: 'A cold metal conducts better, not worse.' },
      { id: 'c', text: 'the same, because resistance is constant', correct: false, explain: 'Only at constant temperature.' },
      { id: 'd', text: 'zero, until the filament glows', correct: false, explain: 'Current flows immediately; that is what heats the filament.' },
    ], hints: { concept: 'How does a metal’s resistance depend on temperature?', relation: 'Cold tungsten: low R.', partial: 'I = V/R with small R.', solution: 'Much larger (inrush current).' } },
    { id: 'ci-q5', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:insulation', 'math:math-proportionality'], prompt: r`A 100 m length of a cable has an insulation resistance of 400 MΩ between its conductors. Treating the insulation along the cable as leakage paths in parallel, estimate the insulation resistance of 250 m of the same cable in the same conditions.`, label: 'R_ins =', answer: { value: 160, unit: 'MΩ' }, misconceptions: [{ value: 1000, unit: 'MΩ', tag: 'model', message: 'Leakage paths add in parallel, so more length means LOWER insulation resistance: R ∝ 1/L.' }],
      hints: { concept: 'More length = more parallel leakage paths.', relation: r`$R_\text{ins} \propto 1/L$`, partial: r`$400 \times 100/250$`, solution: '160 MΩ' } },
    { id: 'ci-q6', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:materials'], prompt: 'Which material is the best choice for an ammeter shunt that must give the same reading when cold and when warm?', options: [
      { id: 'a', text: 'copper', correct: false, explain: 'Copper changes by about 0.4 % per kelvin.' },
      { id: 'b', text: 'tungsten', correct: false, explain: 'Even more temperature-dependent than copper.' },
      { id: 'c', text: 'constantan', correct: true, explain: 'Its temperature coefficient is about 2 × 10⁻⁶ per K: practically constant.' },
      { id: 'd', text: 'an NTC thermistor', correct: false, explain: 'Its resistance changes strongly with temperature: the opposite of what is needed.' },
    ], hints: { concept: 'Which property should be small?', relation: 'The temperature coefficient α.', partial: 'Look at the table.', solution: 'Constantan.' } },
    { id: 'ci-q7', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:temperature-coefficient'], prompt: 'Copper conductor at another temperature (numbers change each time).', label: 'R =', params: { R0: { min: 0.5, max: 25, step: 0.5 }, T: { min: 30, max: 90, step: 5 } },
      generate: ({ R0, T }) => {
        const R = R0 * (1 + 0.0039 * (T - 20));
        return { prompt: r`A copper conductor has $R_{20} = ${R0}\ \Omega$. Estimate its resistance at ${T} °C ($\alpha = 0.0039\ \mathrm{K^{-1}}$).`, answer: { value: R, unit: 'Ω' },
          misconceptions: [{ value: R0 * 0.0039 * (T - 20), unit: 'Ω', tag: 'model', message: 'That is the increase only. Add R₂₀.' }],
          hints: { concept: 'About +0.4 % per kelvin.', relation: r`$R = R_{20}(1 + \alpha\,\Delta T)$`, partial: r`$${R0} \times (1 + 0.0039 \times ${T - 20})$`, solution: `≈ ${R.toPrecision(3)} Ω` }, valid: R0 > 0 && T > 20 };
      },
      hints: { concept: 'About +0.4 % per kelvin.', relation: 'R = R₂₀(1 + αΔT)', partial: 'ΔT = T − 20', solution: 'Substitute.' } },
    { id: 'ci-q8', kind: 'open', format: 'explanation', difficulty: 2, skills: ['phys:materials'], prompt: 'Explain why the resistance of a copper conductor rises with temperature, while the resistance of an NTC thermistor falls.', rubric: ['Metal: number of free electrons practically constant; stronger lattice vibrations scatter the drifting electrons more → resistance rises.', 'Semiconductor/NTC: the number of charge carriers increases strongly with temperature, outweighing the extra scattering → resistance falls.', 'Uses the idea that resistance depends on both the number of carriers and how freely they move.'], modelAnswer: 'Resistance depends on how many mobile charge carriers there are and how freely they move. In copper the number of free electrons is fixed by the atoms and hardly changes, but hotter atoms vibrate more and scatter the drifting electrons more often, so resistance rises. In a semiconductor such as an NTC thermistor very few carriers are free at low temperature; heating releases many more, and that increase outweighs the extra scattering, so resistance falls.',
      hints: { concept: 'Two factors: number of carriers and how easily they move.', relation: 'Which factor changes most in each material?', partial: 'Metal: scattering. Semiconductor: carrier number.', solution: 'See the model answer.' } },
  ],
  review: {
    points: [
      'Resistance belongs to an object; resistivity ρ to a material. R = ρL/A.',
      'Conductors ~10⁻⁸ Ω·m, insulators 10⁹ Ω·m and far above: a range of more than 20 powers of ten.',
      'Metals: R = R₂₀(1 + αΔT), α ≈ 0.0039 /K for copper and aluminium (≈ 0.4 % per K). Inverting it estimates winding temperature.',
      'Semiconductors and NTC thermistors: resistance falls with temperature. Constantan: almost constant.',
      'Insulation resistance falls with length (parallel leakage paths), moisture and age; above the dielectric strength insulation breaks down. Insulation testing is supervised work.',
    ],
  },
  connections: [
    { id: 'el-ohms-law-power', relation: 'foundation', note: 'R = ρL/A and the limits of Ohm’s law.' },
    { id: 'el-conductor-resistance', relation: 'extension', note: 'Practical conductor calculations and illustrative voltage drop.' },
    { id: 'el-instruments', relation: 'application', note: 'Shunts, and what an ohmmeter or insulation tester measures.' },
    { id: 'el-protection', relation: 'application', note: 'Insulation as basic protection.' },
  ],
  sources: [
    { source: 'osx-cp2e', locator: 'Chapter 20 “Electric Current, Resistance, and Ohm’s Law”, section 20.3 “Resistance and Resistivity” (resistivity and temperature-coefficient tables; temperature variation)', usedFor: 'Resistivity values, α values, the linear temperature model, the filament example idea.' },
    { source: 'osx-up2', locator: 'Chapter 9 “Current and Resistance”, section 9.3 “Resistivity and Resistance”', usedFor: 'Microscopic picture of conduction and temperature dependence.' },
    { source: 'bg-dos-071302', locator: 'Section 3.2, ЕРУ 3 (РУ 3.1) and ЕРУ 12 (РУ 12.1)', usedFor: 'Scope: resistance among the basic quantities; conductor calculations.' },
  ],
  glossary: ['resistivity', 'conductor', 'insulator', 'semiconductor', 'temperature-coefficient', 'thermistor', 'insulation-resistance', 'leakage-current', 'dielectric-strength'],
  formulas: ['f-resistivity', 'f-resistance-temperature'],
  scopeNote: 'Universal physics: resistivity and its temperature dependence. Simplified: linear temperature model, textbook values. Jurisdiction-dependent and supervised: insulation test voltages and minimum insulation-resistance values come from your course and the applicable normative documents.',
};

export const elConductorResistance: Lesson = {
  kind: 'lesson',
  id: 'el-conductor-resistance',
  version: 1,
  track: 'el',
  module: 'el-m1',
  title: 'Conductor resistance and illustrative voltage drop',
  bgTitle: 'Съпротивление на проводници и пад на напрежение (илюстративно)',
  status: 'learner-ready',
  summary: 'Practical conductor calculations: the unit Ω·mm²/m, cross-section from diameter, why a two-wire circuit has twice the conductor length, voltage drop and power lost in a cable, the effect of temperature, and copper versus aluminium — explicitly NOT a cable-selection procedure.',
  minutes: 55,
  objectives: [
    'Calculate conductor resistance with R = ρL/A using ρ in Ω·mm²/m, and convert between diameter and cross-section.',
    'Explain why the conductor length of a single-phase two-wire circuit is twice the cable length.',
    'Calculate an illustrative voltage drop, its percentage of the supply voltage, and the power dissipated in the cable, including the effect of conductor temperature.',
    'Compare copper and aluminium conductors of equal resistance, and state what a real cable selection must consider beyond this calculation.',
  ],
  prerequisites: { required: ['el-conductors-insulators', 'math-geometry'], optional: ['math-units', 'math-proportionality'] },
  math: [
    { skill: 'Area of a circle', why: 'Cross-section from conductor diameter.', unit: 'math-geometry' },
    { skill: 'mm² and unit conversion', why: 'Practical resistivity units mix mm² and m.', unit: 'math-units' },
    { skill: 'Percentages', why: 'Voltage drop is quoted as a percentage of the supply voltage.', unit: 'math-fractions-ratios' },
    { skill: 'Direct and inverse proportion', why: 'R ∝ L and R ∝ 1/A.', unit: 'math-proportionality' },
  ],
  opening: {
    question: 'A kettle is plugged into a socket at the end of a 25 m circuit. Does it receive the full 230 V?',
    body: [
      r`Not quite. The cable conductors have resistance, the load current flows through them, and by Ohm’s law part of the supply voltage is “used up” along the way and turned into heat in the cable. Designers limit this **voltage drop**, because equipment works less well at low voltage and the lost power heats the cable.`,
      r`The electrician standard asks for calculations of loads and conductor cross-sections (ДОС 071302, РУ 12.1). This lesson covers the physics and arithmetic of conductor resistance and voltage drop. It is **not** a cable-sizing method: real selection follows normative tables and procedures that your course will teach.`,
    ],
  },
  sections: [
    {
      id: 'practical-units',
      title: 'R = ρL/A in practical units',
      blocks: [
        { t: 'figure', figure: { fig: 'wire-geometry', caption: 'Length adds resistance like resistors in series; cross-section reduces it like resistors in parallel.', alt: 'A cylindrical conductor with length L, cross-section A and diameter d marked. Notes: doubling L means two pieces in series and doubles R; doubling A means two pieces in parallel and halves R.' } },
        { t: 'p', text: r`Conductor cross-sections are given in mm² and lengths in metres, so it is convenient to express resistivity in **Ω·mm²/m**: the resistance of a 1 m length with 1 mm² cross-section. Since $1\ \mathrm{mm^2} = 10^{-6}\ \mathrm{m^2}$, the conversion is $1\ \Omega\,\mathrm{mm^2/m} = 10^{-6}\ \Omega\,\mathrm{m}$, so copper’s $1.72 \times 10^{-8}\ \Omega\,\mathrm{m}$ becomes $0.0172\ \Omega\,\mathrm{mm^2/m}$. Then $R = \rho L/A$ can be used with $L$ in m and $A$ in mm² directly.` },
        { t: 'eq', tex: r`A = \frac{\pi d^2}{4}`, kind: 'identity', symbols: [{ s: 'A', name: 'cross-sectional area', unit: '\\mathrm{mm^2}' }, { s: 'd', name: 'diameter of a solid round conductor', unit: '\\mathrm{mm}' }], conditions: 'Solid round conductor. Stranded conductors are specified by a nominal cross-section and a maximum resistance per kilometre rather than by a simple diameter.' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — from diameter to resistance',
            situation: r`A solid copper conductor has a diameter of 1.78 mm. Find its cross-section and the resistance of 40 m at 20 °C.`,
            known: [r`$d = 1.78\ \mathrm{mm}$`, r`$L = 40\ \mathrm{m}$`, r`$\rho = 0.0172\ \Omega\,\mathrm{mm^2/m}$`],
            unknown: r`$A$, $R$`,
            model: 'Uniform solid conductor at 20 °C.',
            relations: [r`A = \pi d^2/4`, r`R = \rho L / A`],
            substitute: [r`A = \pi \times 1.78^2 / 4 \approx 2.49\ \mathrm{mm^2}`, r`R = 0.0172 \times 40 / 2.49`],
            result: r`A \approx 2.5\ \mathrm{mm^2}, \qquad R \approx 0.276\ \Omega`,
            interpret: 'This is a 2.5 mm² conductor. 40 m of it has about a quarter of an ohm: small, but with 16 A flowing that is a drop of over 4 V.',
            check: r`Units: $(\Omega\,\mathrm{mm^2/m}) \times \mathrm{m} / \mathrm{mm^2} = \Omega$ ✓.`,
            commonMistakes: ['Using the radius formula πr² with the diameter (four times too large).', 'Mixing Ω·m with mm² (an error of a factor of a million).'],
          },
        },
      ],
    },
    {
      id: 'voltage-drop',
      title: 'Voltage drop on a two-wire circuit',
      blocks: [
        { t: 'p', text: r`In a single-phase circuit the load current flows out along the line conductor and back along the neutral. Both conductors carry the full current, and both have resistance, so the conductor length in the loop is **twice the cable length**. For a resistive load drawing current $I$:` },
        { t: 'eq', tex: r`\Delta V = I\,R_\text{loop} = I\,\frac{2\rho L}{A}, \qquad P_\text{cable} = I^2 R_\text{loop}`, kind: 'model', formula: 'f-voltage-drop', conditions: 'Single-phase two-wire circuit, resistive load, resistance only (no reactance), L = one-way cable length. Illustrative; not a cable-selection method.' },
        { t: 'interactive', id: 'voltage-drop-lab', intro: 'Predict first. Then vary length, cross-section, current, material and conductor temperature, and watch the drop and the heat in the cable.' },
        {
          t: 'example', example: {
            title: 'Worked example 2 — a 16 A circuit 25 m long',
            situation: r`A resistive load drawing 16 A is supplied at 230 V through 25 m of cable with 2.5 mm² copper conductors. Estimate the voltage drop (at 20 °C and at a conductor temperature of 70 °C), the voltage at the load and the power lost in the cable.`,
            known: [r`$I = 16\ \mathrm{A}$`, r`$L = 25\ \mathrm{m}$ (one way)`, r`$A = 2.5\ \mathrm{mm^2}$`, r`$\rho = 0.0172\ \Omega\,\mathrm{mm^2/m}$, $\alpha = 0.0039\ \mathrm{K^{-1}}$`],
            unknown: r`$\Delta V$, $V_\text{load}$, $P_\text{cable}$`,
            model: 'Two-wire loop, resistance only, uniform conductor temperature, current fixed at 16 A.',
            diagram: { fig: 'wire-geometry', caption: 'R = ρL/A applies to each conductor; the loop contains two.', alt: 'Conductor geometry: length L, cross-section A.' },
            relations: [r`R_\text{loop} = \frac{2\rho L}{A}`, r`\Delta V = I R_\text{loop}`, r`P = I^2 R_\text{loop}`],
            substitute: [r`R_\text{loop} = \frac{2 \times 0.0172 \times 25}{2.5} = 0.344\ \Omega`, r`\Delta V = 16 \times 0.344 = 5.50\ \mathrm{V} \;(2.39\,\%\ \text{of } 230\ \mathrm{V})`, r`\text{at } 70\ ^\circ\mathrm{C}: \ R_\text{loop} = 0.344 \times (1 + 0.0039 \times 50) = 0.411\ \Omega \Rightarrow \Delta V \approx 6.58\ \mathrm{V}`],
            result: r`\Delta V \approx 5.5\ \mathrm{V}\ (20\ ^\circ\mathrm{C}) \text{ to } 6.6\ \mathrm{V}\ (70\ ^\circ\mathrm{C});\quad V_\text{load} \approx 224\ \mathrm{V};\quad P_\text{cable} \approx 88\text{–}105\ \mathrm{W}`,
            interpret: 'The cable turns roughly 90–105 W into heat along its length, which is part of why current-carrying capacity limits matter. A loaded cable is warm, so its drop is larger than the 20 °C value; practical calculations therefore use resistances at working temperature.',
            check: r`Proportion: twice the length → twice the drop; twice the area → half ✓. Power: $\Delta V \times I = 5.50 \times 16 = 88\ \mathrm{W}$ = $I^2R$ ✓.`,
            commonMistakes: ['Using the one-way length only (half the true drop).', 'Taking the percentage of the load voltage instead of the supply voltage, or comparing with a limit without knowing which normative limit applies.'],
          },
        },
        { t: 'callout', kind: 'jurisdiction', title: 'This is not cable selection', body: [
          r`A real choice of conductor cross-section must satisfy several separate requirements: the current-carrying capacity for the installation method, ambient temperature and grouping; coordination with the protective device; disconnection times, which depend on fault-loop impedance; the permitted voltage drop; and mechanical strength. Each is set out in the normative documents for the installation (for Bulgaria, those your course specifies). Larger cables and AC circuits also involve reactance, which this lesson ignores. The calculation above shows the physics only; no permitted limits are stated in this app.`,
        ] },
      ],
    },
    {
      id: 'materials',
      title: 'Copper or aluminium?',
      blocks: [
        { t: 'p', text: r`For the same resistance and length, $A \propto \rho$. Aluminium needs $2.65/1.72 \approx 1.54$ times copper’s cross-section. But aluminium’s density (2.70 g/cm³) is only 30 % of copper’s (8.96 g/cm³), so the aluminium conductor has mass $1.54 \times 2.70/8.96 \approx 0.46$ of the copper one: thicker, but less than half as heavy. That is why overhead lines and large supply cables are often aluminium, while small installation cables are copper (easier terminations, smaller size, better tolerance of repeated bending).` },
      ],
    },
  ],
  practice: [
    { id: 'cr-q1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:resistivity'], prompt: r`Find the resistance of 50 m of copper conductor with cross-section 1.5 mm² at 20 °C ($\rho = 0.0172\ \Omega\,\mathrm{mm^2/m}$).`, label: 'R =', answer: { value: 0.57333, unit: 'Ω' }, misconceptions: [{ value: 1.29, unit: 'Ω', tag: 'algebra', message: 'Divide by the area, do not multiply: R = ρL/A.' }],
      hints: { concept: 'Practical units: L in m, A in mm².', relation: r`$R = \rho L/A$`, partial: r`$0.0172 \times 50 / 1.5$`, solution: '≈ 0.573 Ω' } },
    { id: 'cr-q2', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['math:math-geometry'], prompt: r`A solid conductor has a diameter of 1.38 mm. What is its cross-sectional area?`, label: 'A =', answer: { value: 1.4957, unit: 'mm^2' }, misconceptions: [{ value: 5.983, unit: 'mm^2', tag: 'model', message: 'πd² is four times too large: use πd²/4 (or πr² with r = d/2).' }],
      hints: { concept: 'Area of a circle from its diameter.', relation: r`$A = \pi d^2/4$`, partial: r`$\pi \times 1.38^2 / 4$`, solution: '≈ 1.50 mm²' } },
    { id: 'cr-q3', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:resistivity', 'math:math-proportionality'], prompt: 'A conductor is replaced by one of the same material that is twice as long and has twice the cross-section. Its resistance…', options: [
      { id: 'a', text: 'doubles', correct: false, explain: 'The doubled area cancels the doubled length.' },
      { id: 'b', text: 'is unchanged', correct: true, explain: 'R = ρ(2L)/(2A) = ρL/A.' },
      { id: 'c', text: 'halves', correct: false, explain: 'Length doubles too.' },
      { id: 'd', text: 'becomes four times larger', correct: false, explain: 'Area is in the denominator.' },
    ], hints: { concept: 'R ∝ L and R ∝ 1/A.', relation: 'R = ρL/A', partial: 'ρ(2L)/(2A)', solution: 'Unchanged.' } },
    { id: 'cr-q4', kind: 'multistep', format: 'multi-step', difficulty: 3, skills: ['phys:voltage-drop'], prompt: r`Illustrative calculation: a resistive load draws 10 A at the end of 30 m of cable with 1.5 mm² copper conductors (single-phase two-wire, 230 V supply, 20 °C, $\rho = 0.0172\ \Omega\,\mathrm{mm^2/m}$).`, steps: [
      { id: 's1', prompt: 'Loop resistance (line + neutral)', label: 'R_loop =', answer: { value: 0.688, unit: 'Ω' }, errorIfWrong: 'model', misconceptions: [{ value: 0.344, unit: 'Ω', tag: 'model', message: 'That is one conductor. The current goes out and back: use 2L = 60 m.' }] },
      { id: 's2', prompt: 'Voltage drop', label: 'ΔV =', answer: { value: 6.88, unit: 'V' }, errorIfWrong: 'arithmetic' },
      { id: 's3', prompt: 'Drop as a percentage of 230 V', label: 'drop =', answer: { value: 2.9913, unit: '%', requireUnit: false }, errorIfWrong: 'arithmetic' },
      { id: 's4', prompt: 'Power dissipated in the cable', label: 'P =', answer: { value: 68.8, unit: 'W' }, errorIfWrong: 'arithmetic', misconceptions: [{ value: 2300, unit: 'W', tag: 'model', message: 'That is the power supplied to the load circuit (230 V × 10 A). The cable loss is I²R_loop.' }] },
    ], hints: { concept: 'Loop resistance, then Ohm’s law, then I²R.', relation: r`$R_\text{loop} = 2\rho L/A$, $\Delta V = IR$, $P = I^2R$`, partial: r`$R_\text{loop} = 2 \times 0.0172 \times 30/1.5$`, solution: '0.688 Ω; 6.88 V; ≈ 3.0 %; 68.8 W' } },
    { id: 'cr-q5', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:resistivity', 'math:math-proportionality'], prompt: r`What cross-section of aluminium ($\rho = 0.0265\ \Omega\,\mathrm{mm^2/m}$) has the same resistance per metre as a 10 mm² copper conductor ($\rho = 0.0172\ \Omega\,\mathrm{mm^2/m}$)?`, label: 'A =', answer: { value: 15.407, unit: 'mm^2' }, misconceptions: [{ value: 6.49, unit: 'mm^2', tag: 'algebra', message: 'Aluminium conducts less well, so it needs a LARGER area: A_Al = A_Cu × ρ_Al/ρ_Cu.' }],
      hints: { concept: 'Equal resistance → ρ/A equal.', relation: r`$A_\text{Al} = A_\text{Cu}\,\rho_\text{Al}/\rho_\text{Cu}$`, partial: r`$10 \times 0.0265/0.0172$`, solution: '≈ 15.4 mm²' } },
    { id: 'cr-q6', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:voltage-drop'], prompt: 'Illustrative voltage drop (numbers change each time).', label: 'ΔV =', params: { I: { min: 2, max: 20, step: 1 }, L: { min: 5, max: 60, step: 5 }, k: { min: 0, max: 3, step: 1 } },
      generate: ({ I, L, k }) => {
        const A = [1.5, 2.5, 4, 6][k];
        const dV = (I * 2 * 0.0172 * L) / A;
        return { prompt: r`A resistive load draws ${I} A through ${L} m of two-wire cable with ${A} mm² copper conductors ($\rho = 0.0172\ \Omega\,\mathrm{mm^2/m}$, 20 °C). Estimate the voltage drop.`, answer: { value: dV, unit: 'V' },
          misconceptions: [{ value: dV / 2, unit: 'V', tag: 'model', message: 'You used one conductor only. Line and neutral both carry the current: use 2L.' }],
          hints: { concept: 'Loop length is twice the cable length.', relation: r`$\Delta V = I \cdot 2\rho L/A$`, partial: r`$${I} \times 2 \times 0.0172 \times ${L} / ${A}$`, solution: `≈ ${dV.toPrecision(3)} V` }, valid: dV > 0.05 };
      },
      hints: { concept: 'Loop length is twice the cable length.', relation: 'ΔV = I·2ρL/A', partial: 'Substitute.', solution: 'Compute.' } },
    { id: 'cr-q7', kind: 'mcq', format: 'prediction', difficulty: 2, skills: ['phys:voltage-drop'], prompt: 'Predict: on the same cable, the load current is doubled. What happens to the power turned into heat in the cable?', options: [
      { id: 'a', text: 'It doubles', correct: false, explain: 'The voltage drop doubles; the power depends on I².' },
      { id: 'b', text: 'It becomes four times larger', correct: true, explain: 'P = I²R: doubling I multiplies P by 4 (and the cable gets warmer, raising R a little more).' },
      { id: 'c', text: 'It stays the same', correct: false, explain: 'More current, more heating.' },
      { id: 'd', text: 'It halves', correct: false, explain: 'More current means more heating, not less.' },
    ], hints: { concept: 'Which formula gives the cable’s heating?', relation: 'P = I²R', partial: '(2I)² = 4I²', solution: 'Four times.' } },
    { id: 'cr-q8', kind: 'open', format: 'explanation', difficulty: 2, skills: ['phys:voltage-drop'], prompt: 'Your calculation shows that a 2.5 mm² cable gives an acceptable-looking voltage drop for a circuit. Explain why that alone does not show the cable is a correct choice.', rubric: ['Names current-carrying capacity (heating) as a separate requirement, depending on installation method, ambient temperature and grouping.', 'Names coordination with the protective device and/or fault-loop impedance / disconnection time.', 'States that the permitted limits and procedures come from the applicable normative documents, not from this calculation; mentions a simplification (no reactance, assumed temperature).'], modelAnswer: 'Voltage drop is only one requirement. The cable must also carry the current without overheating, which depends on how and where it is installed, the ambient temperature and how many cables are grouped together. It must be coordinated with its protective device, and the fault-loop impedance must be low enough for the device to disconnect in the required time. The permitted drop itself, and all of these checks, come from the normative documents for the installation. The calculation also ignored reactance and assumed a conductor temperature.',
      hints: { concept: 'What else can go wrong with an undersized cable?', relation: 'Heating; protection; fault disconnection.', partial: 'Who sets the limits?', solution: 'See the model answer.' } },
  ],
  review: {
    points: [
      'ρ in Ω·mm²/m: copper ≈ 0.0172, aluminium ≈ 0.0265 (textbook values at 20 °C). R = ρL/A with L in m and A in mm².',
      'A = πd²/4 for a solid round conductor.',
      'Two-wire circuit: R_loop = 2ρL/A; ΔV = I·R_loop; P_cable = I²R_loop. Express ΔV as a percentage of the supply voltage.',
      'Hot conductors have higher resistance: use R(1 + αΔT).',
      'Aluminium needs ≈ 1.54 × the area of copper for the same resistance, but weighs ≈ 0.46 as much.',
      'This is illustrative arithmetic, not cable selection: capacity, protection, fault-loop impedance and permitted drop come from normative documents.',
    ],
  },
  connections: [
    { id: 'el-conductors-insulators', relation: 'foundation', note: 'Resistivity and the temperature model.' },
    { id: 'el-load-estimation', relation: 'extension', note: 'Planned: adding load currents (illustrative).' },
    { id: 'el-protection', relation: 'application', note: 'Why fault-loop impedance and protective devices also constrain conductor choice.' },
    { id: 'el-power-efficiency', relation: 'extension', note: 'Planned: losses and efficiency.' },
  ],
  sources: [
    { source: 'osx-cp2e', locator: 'Chapter 20, section 20.3 “Resistance and Resistivity”', usedFor: 'R = ρL/A, resistivity values, temperature coefficient.' },
    { source: 'bg-dos-071302', locator: 'Section 3.2, ЕРУ 12, РУ 12.1', usedFor: 'Scope: calculations of loads and conductor cross-sections (here only the physics and arithmetic).' },
    { source: 'iec-60364', locator: 'Parts on selection of wiring systems (named only; not consulted)', usedFor: 'Identifying that real cable selection follows separate normative procedures. No requirement is quoted.' },
  ],
  glossary: ['resistivity', 'cross-section', 'voltage-drop', 'loop-resistance', 'current-carrying-capacity', 'temperature-coefficient'],
  formulas: ['f-resistivity', 'f-resistance-temperature', 'f-voltage-drop'],
  scopeNote: 'Universal physics: R = ρL/A, Ohm’s law, I²R heating. Simplified educational calculation: resistance only, single-phase two-wire, textbook resistivity, uniform temperature. Jurisdiction-dependent: conductor sizing, permitted voltage drop, current-carrying capacity and protection coordination — taught from the normative documents in your course.',
};
