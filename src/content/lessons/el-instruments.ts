import type { Lesson } from '../types';

const r = String.raw;

export const elInstruments: Lesson = {
  kind: 'lesson',
  id: 'el-instruments',
  version: 1,
  track: 'el',
  module: 'el-m2',
  title: 'Measuring instruments: how they work and how they mislead (simulated)',
  bgTitle: 'Електроизмервателни уреди: принцип на действие и грешки при измерване',
  status: 'learner-ready',
  summary: 'What is inside an ammeter, a voltmeter and an ohmmeter; why every real meter slightly changes the circuit it measures; how to read an accuracy specification; how a clamp meter measures current without breaking the circuit; and why instrument ratings (measurement categories) matter. All measurements here are simulated.',
  minutes: 55,
  objectives: [
    'Explain how a sensitive meter becomes an ammeter (parallel shunt) or a voltmeter (series multiplier), and calculate the resistances needed.',
    'Predict loading and insertion errors from the meter’s resistance, and state when they are negligible.',
    'Explain why resistance and continuity are measured only on isolated, de-energised parts, and why parallel paths distort an in-circuit reading.',
    'Turn an accuracy specification ±(% of reading + digits) into an uncertainty, and distinguish resolution from accuracy.',
    'Explain the clamp-meter principle, including why clamping line and neutral together reads only the residual current, and what measurement categories (CAT) are for.',
  ],
  prerequisites: { required: ['el-series-parallel'], optional: ['el-circuit-diagrams'] },
  math: [
    { skill: 'Parallel resistances and the voltage divider', why: 'A voltmeter is a resistance in parallel with what it measures.', unit: 'math-fractions-ratios' },
    { skill: 'Rearranging formulas', why: 'Shunt and multiplier resistances are found by rearranging Ohm’s law.', unit: 'math-rearranging' },
    { skill: 'Percentages', why: 'Errors and accuracy specifications are percentages.', unit: 'math-fractions-ratios' },
    { skill: 'Prefixes: µA, mA, kΩ, MΩ', why: 'Meter quantities span many powers of ten.', unit: 'math-powers' },
  ],
  opening: {
    question: 'Two resistors of 1 MΩ are connected in series across 12 V, so each should have 6 V across it. A multimeter reads 5.7 V; an old analogue meter reads 1.7 V. Is one of them broken?',
    body: [
      r`Neither is broken. Every meter becomes part of the circuit while it measures, and in this circuit the meters’ own resistances are not negligible. Knowing how instruments work lets you recognise when a reading tells you about the meter rather than the circuit. That is the difference between measuring and merely looking at numbers.`,
      r`The national standard asks for knowledge of how voltmeters, ammeters and ohmmeters work, their ranges and accuracy, and for using them (РУ 3.3, 9.1). This lesson covers the physics with simulated instruments. Handling real instruments on installations — including checking the instrument and proving that a circuit is dead — is learned under supervision.`,
    ],
  },
  sections: [
    {
      id: 'inside',
      title: 'Inside an ammeter and a voltmeter',
      blocks: [
        { t: 'p', text: r`A classic moving-coil meter G gives full-scale deflection at a tiny current $I_g$ (for example 50 µA) and has its own resistance $R_g$. To measure a larger current, most of it is diverted through a low-resistance **shunt** (шунт) in parallel. To measure a voltage, a large **multiplier** (добавъчно съпротивление) is placed in series, so that the full-scale voltage drives exactly $I_g$ through the movement. A digital multimeter measures a small voltage electronically, but the ideas are the same: it measures current as the voltage across an internal shunt, and it has a high input resistance (typically about 10 MΩ) on its voltage ranges.` },
        { t: 'figure', figure: { fig: 'meter-internals', caption: 'An ammeter is a meter with a parallel shunt (very low total resistance); a voltmeter is a meter with a series multiplier (very high total resistance).', alt: 'Left: current I enters a node and splits; a small share Ig flows through the meter G and the rest through the shunt R_sh in parallel. Right: the meter G in series with a large resistor R_m; the pair is connected across two points.' } },
        { t: 'eq', tex: r`R_\text{sh} = \frac{I_g R_g}{I - I_g}, \qquad R_m = \frac{V_\text{fs}}{I_g} - R_g`, kind: 'consequence', formula: 'f-shunt-multiplier', symbols: [{ s: 'R_\\text{sh}', name: 'shunt resistance', unit: '\\Omega' }, { s: 'I', name: 'full-scale current of the ammeter', unit: '\\mathrm{A}' }, { s: 'I_g', name: 'full-scale current of the meter movement', unit: '\\mathrm{A}' }, { s: 'R_g', name: 'meter movement resistance', unit: '\\Omega' }, { s: 'R_m', name: 'multiplier resistance', unit: '\\Omega' }, { s: 'V_\\text{fs}', name: 'full-scale voltage of the voltmeter', unit: '\\mathrm{V}' }], conditions: 'Ohm’s law and the parallel/series rules applied to an ideal meter movement.' },
        { t: 'derivation', title: 'Where the shunt formula comes from', blocks: [{ t: 'p', text: r`G and the shunt are in parallel, so they have the same voltage: $I_g R_g = (I - I_g) R_\text{sh}$. Solving for $R_\text{sh}$ gives the formula. For the voltmeter, the full-scale voltage across $R_m + R_g$ must drive $I_g$: $V_\text{fs} = I_g (R_m + R_g)$.` }] },
      ],
    },
    {
      id: 'loading',
      title: 'Loading and insertion errors',
      blocks: [
        { t: 'p', text: r`An ideal voltmeter has infinite resistance and an ideal ammeter zero resistance. Real ones do not, so the circuit you measure is not quite the circuit you had. A voltmeter connected across a resistor puts its own resistance in parallel with it and lowers the voltage there (**loading**). An ammeter inserted in series adds its resistance and lowers the current (**insertion error**); the voltage it takes is called its burden voltage.` },
        { t: 'eq', tex: r`V_\text{read} = V \frac{R_2 \parallel R_V}{R_1 + R_2 \parallel R_V}, \qquad I_\text{read} = \frac{V}{R + R_A}`, kind: 'consequence', formula: 'f-divider', conditions: 'Ideal source; voltmeter of resistance R_V across R₂ of a two-resistor divider; ammeter of resistance R_A in series with a single load R.' },
        { t: 'interactive', id: 'meter-loading-lab', intro: 'Predict first. Then switch between meters on the 1 MΩ divider, and try the same meters on a 1 kΩ divider, where the effect almost disappears.' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — loading a high-resistance divider',
            situation: r`$R_1 = R_2 = 1.0\ \mathrm{M\Omega}$ in series across an ideal 12 V source. A digital multimeter with 10 MΩ input resistance is connected across $R_2$. What does it read, and what is the error?`,
            known: [r`$V = 12\ \mathrm{V}$`, r`$R_1 = R_2 = 1.0\ \mathrm{M\Omega}$`, r`$R_V = 10\ \mathrm{M\Omega}$`],
            unknown: r`$V_\text{read}$ and the error`,
            model: 'The meter is a 10 MΩ resistance in parallel with R₂; ideal source.',
            relations: [r`R_2 \parallel R_V = \frac{R_2 R_V}{R_2 + R_V}`, r`V_\text{read} = V\frac{R_2\parallel R_V}{R_1 + R_2\parallel R_V}`],
            substitute: [r`R_2 \parallel R_V = \frac{1 \times 10}{11}\ \mathrm{M\Omega} = 0.909\ \mathrm{M\Omega}`, r`V_\text{read} = 12 \times \frac{0.909}{1.909}\ \mathrm{V}`],
            result: r`V_\text{read} \approx 5.71\ \mathrm{V} \quad (\text{true } 6.00\ \mathrm{V};\ \text{error} \approx -4.8\,\%)`,
            interpret: 'The meter is working correctly; the circuit is simply not much lower in resistance than the meter. In ordinary installation circuits (resistances of ohms to kilohms) the same meter’s loading error is negligible.',
            check: r`Limiting cases: $R_V \to \infty$ gives 6 V ✓; $R_V \to 0$ gives 0 V ✓. With a 200 kΩ analogue meter: $R_2 \parallel R_V = 0.167\ \mathrm{M\Omega}$, reading $\approx 1.7\ \mathrm{V}$ — the second meter in the opening.`,
          },
        },
      ],
    },
    {
      id: 'ohmmeter',
      title: 'Ohmmeters, continuity and insulation testers',
      blocks: [
        { t: 'p', text: r`An ohmmeter drives its own small test current through the component and measures the resulting voltage: $R = V/I$. Two consequences follow. First, the component must be **isolated and de-energised**: an external voltage would corrupt the reading and can damage the meter. Second, any other path between the probes, for instance another component in parallel, is measured too, so an in-circuit reading is the parallel combination, lower than the component alone. A continuity test is a low-resistance measurement with a beep. An insulation-resistance tester applies a much higher DC test voltage (hundreds of volts) to measure resistances of megaohms, and is used only on isolated circuits as part of supervised test procedures.` },
        { t: 'callout', kind: 'supervised', title: 'Real measurements are supervised work', body: [r`Using instruments on installations includes procedures this app does not teach: choosing a correctly rated instrument and leads, checking the instrument before and after use, isolating and proving dead, and recording results. These are practised under qualified supervision and follow the safety rules that apply in Bulgaria.`] },
      ],
    },
    {
      id: 'accuracy',
      title: 'Range, resolution and accuracy',
      blocks: [
        { t: 'p', text: r`**Resolution** is the smallest change the display can show (one digit in the last place, for example 0.1 V). **Accuracy** says how close the reading is guaranteed to be to the true value. Digital meters state it as $\pm(a\,\%\ \text{of reading} + n\ \text{digits})$, valid on a given range and under stated conditions. A display with more digits is not necessarily more accurate. Choose the lowest range that does not overload, because the “digits” term is fixed in absolute size.` },
        { t: 'eq', tex: r`u = \frac{a}{100}\,|x| + n \cdot \text{(resolution)}`, kind: 'definition', formula: 'f-meter-uncertainty', symbols: [{ s: 'u', name: 'stated uncertainty of the reading', unit: '\\text{units of } x' }, { s: 'x', name: 'reading', unit: '\\text{V, A, }\\Omega\\text{ …}' }, { s: 'a', name: 'percentage term', unit: '\\%' }, { s: 'n', name: 'number of digits', unit: '1' }], conditions: 'Interpretation of a manufacturer’s specification; the true value is expected within x ± u under the stated conditions.' },
        {
          t: 'example', example: {
            title: 'Worked example 2 — what a mains reading really says',
            style: 'faded',
            situation: r`On its 600 V AC range (resolution 0.1 V) a meter is specified ±(0.8 % + 3 digits). In a supervised training exercise it reads 230.4 V. Within what interval does the true voltage lie?`,
            known: [r`$x = 230.4\ \mathrm{V}$`, r`$a = 0.8\,\%$`, r`$n = 3$, resolution $0.1\ \mathrm{V}$`],
            unknown: r`$u$ and the interval`,
            model: 'Manufacturer’s accuracy specification, within its stated conditions.',
            relations: [r`u = \frac{a}{100}|x| + n \times \text{resolution}`],
            substitute: [r`u = 0.008 \times 230.4 + 3 \times 0.1\ \mathrm{V} = 1.84 + 0.3\ \mathrm{V}`],
            result: r`u \approx 2.1\ \mathrm{V}: \quad 228.3\ \mathrm{V} \le V \le 232.5\ \mathrm{V}`,
            interpret: 'The display shows tenths of a volt, but the reading only says “about 230 V ± 2 V”.',
            check: 'The percentage term dominates at high readings; the digits term dominates near the bottom of a range ✓.',
          },
        },
      ],
    },
    {
      id: 'clamp',
      title: 'Clamp meters and measurement categories',
      blocks: [
        { t: 'p', text: r`A current in a conductor produces a magnetic field around it. A **clamp meter** (токови клещи) closes a magnetic core around the conductor and measures that field, so the current is measured without breaking the circuit. Clamp around a whole two-core cable and the line and neutral currents, equal and opposite, cancel: the reading is near zero, or equal to whatever current leaks away by another path. That is exactly the residual current an RCD detects. A leakage clamp uses this deliberately.` },
        { t: 'figure', figure: { fig: 'clamp-meter', caption: 'Clamping one conductor measures its current; clamping line and neutral together measures only their difference (the residual current).', alt: 'Two clamp jaws seen end-on. Left: the jaw surrounds only the line conductor carrying 8.7 A; the meter reads 8.7 A. Right: the jaw surrounds both line (current towards the viewer) and neutral (current away); the reading is about zero, only leakage.' } },
        { t: 'p', text: r`Meters and leads are also rated for **where** they may be used. Measurement categories (CAT II, III, IV, defined in IEC 61010-1) describe how large the transient overvoltages at a location can be. CAT II covers appliances plugged into socket outlets, CAT III the fixed installation and distribution boards, and CAT IV the origin of the supply. A meter used on a distribution board needs a suitable CAT III (or higher) rating at the relevant voltage, because a transient can make an under-rated meter fail violently in the user’s hands.` },
        { t: 'callout', kind: 'jurisdiction', title: 'Instrument requirements', body: [r`Which instruments, ratings and test procedures are required for which tasks is set by standards, employers and Bulgarian safety rules, and is taught in your course. This app has not consulted IEC 61010-1 itself; the category descriptions above are the widely published summary.`] },
      ],
    },
  ],
  practice: [
    { id: 'in-q1', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:shunt'], prompt: r`A meter movement has $I_g = 50\ \mathrm{\mu A}$ and $R_g = 2.0\ \mathrm{k\Omega}$. What shunt resistance turns it into an ammeter with a full scale of 1.0 A?`, label: 'R_sh =', answer: { value: 0.1, unit: 'Ω', relTol: 0.01 }, misconceptions: [{ value: 198000, unit: 'Ω', tag: 'model', message: 'That is a series multiplier for a voltmeter. An ammeter needs a parallel shunt.' }],
      hints: { concept: 'G and the shunt are in parallel: equal voltages.', relation: r`$I_g R_g = (I - I_g) R_\text{sh}$`, partial: r`$I_g R_g = 50\times10^{-6} \times 2000 = 0.1\ \mathrm{V}$`, solution: r`$R_\text{sh} = 0.1\ \mathrm{V} / 0.99995\ \mathrm{A} \approx 0.100\ \Omega$` } },
    { id: 'in-q2', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:multiplier'], prompt: r`The same movement ($I_g = 50\ \mathrm{\mu A}$, $R_g = 2.0\ \mathrm{k\Omega}$) is to become a 10 V voltmeter. What series multiplier resistance is needed?`, label: 'R_m =', answer: { value: 198000, unit: 'Ω', relTol: 0.005 }, misconceptions: [{ value: 200000, unit: 'Ω', tag: 'rounding', relTol: 0.002, message: '200 kΩ is the TOTAL resistance; subtract the movement’s own 2 kΩ.' }] , hints: { concept: 'At full scale, 10 V must drive exactly Ig through R_m + R_g.', relation: r`$R_m = V_\text{fs}/I_g - R_g$`, partial: r`$10/50\times10^{-6} = 200\ \mathrm{k\Omega}$`, solution: '198 kΩ' } },
    { id: 'in-q3', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:loading'], prompt: r`Two 100 kΩ resistors are in series across an ideal 10 V source. A voltmeter of resistance 1.0 MΩ is connected across one of them. What does it read?`, label: 'V =', answer: { value: 4.7619, unit: 'V' }, misconceptions: [{ value: 5, unit: 'V', tag: 'model', message: '5 V is the true value without the meter. The meter’s 1 MΩ is in parallel with the 100 kΩ.' }],
      hints: { concept: 'The voltmeter is a resistance in parallel with what it measures.', relation: r`$R_\parallel = \frac{100 \times 1000}{1100}\ \mathrm{k\Omega} = 90.9\ \mathrm{k\Omega}$`, partial: r`$V = 10 \times \frac{90.9}{100 + 90.9}$`, solution: '≈ 4.76 V' } },
    { id: 'in-q4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:insertion-error'], prompt: 'Ammeter insertion error (numbers change each time).', label: 'I_read =', params: { R: { min: 5, max: 30, step: 5 }, Ra: { min: 0.5, max: 2, step: 0.5 } },
      generate: ({ R, Ra }) => ({ prompt: r`An ideal 12 V source drives a ${R} Ω load. An ammeter with internal resistance ${Ra} Ω is inserted in series. What current does it read?`, answer: { value: 12 / (R + Ra), unit: 'A' },
        misconceptions: [{ value: 12 / R, unit: 'A', tag: 'model', message: 'That is the current without the meter. The meter adds its resistance in series.' }],
        hints: { concept: 'The ammeter adds its resistance to the circuit.', relation: r`$I = V/(R + R_A)$`, partial: r`$12 / (${R} + ${Ra})$`, solution: `${(12 / (R + Ra)).toFixed(3)} A` }, valid: Ra / R > 0.015 }),
      hints: { concept: 'The ammeter adds its resistance to the circuit.', relation: 'I = V/(R + R_A)', partial: 'Add the resistances first.', solution: 'I = V/(R + R_A)' } },
    { id: 'in-q5', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:accuracy'], prompt: r`A meter reads 12.00 V on a range with resolution 0.01 V and accuracy ±(0.5 % + 2 digits).`, steps: [
      { id: 's1', prompt: 'Stated uncertainty u', label: 'u =', answer: { value: 0.08, unit: 'V' }, errorIfWrong: 'model', misconceptions: [{ value: 0.06, unit: 'V', tag: 'model', message: 'You included only the percentage term. Add 2 digits × 0.01 V.' }, { value: 2.06, unit: 'V', tag: 'unit', message: '“2 digits” means 2 × the resolution (0.02 V), not 2 V.' }] },
      { id: 's2', prompt: 'Lowest value the true voltage could have', label: 'V_min =', answer: { value: 11.92, unit: 'V', relTol: 0.0005 }, errorIfWrong: 'arithmetic' },
    ], hints: { concept: 'Percentage of the reading plus a fixed number of least-significant digits.', relation: r`$u = 0.005 \times 12.00 + 2 \times 0.01$`, partial: '0.06 + 0.02', solution: 'u = 0.08 V; 11.92 V to 12.08 V' } },
    { id: 'in-q6', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:ohmmeter'], prompt: 'A 1 kΩ resistor is measured with an ohmmeter while still soldered into a board, where a 1 kΩ resistor is also connected between the same two points (circuit unpowered). What does the ohmmeter show?', options: [
      { id: 'a', text: '1 kΩ', correct: false, explain: 'The ohmmeter also drives current through the parallel path.' },
      { id: 'b', text: 'About 500 Ω', correct: true, explain: 'It measures 1 kΩ ∥ 1 kΩ = 500 Ω. Isolate one end to measure the component alone.' },
      { id: 'c', text: '2 kΩ', correct: false, explain: 'Parallel paths lower the resistance; they do not add.' },
      { id: 'd', text: 'Nothing: ohmmeters only work when the circuit is powered', correct: false, explain: 'The opposite: resistance is measured on de-energised parts.' },
    ], hints: { concept: 'What does the ohmmeter’s test current see between its probes?', relation: 'Two paths in parallel.', partial: '1 kΩ ∥ 1 kΩ', solution: '500 Ω' } },
    { id: 'in-q7', kind: 'mcq', format: 'prediction', difficulty: 2, skills: ['phys:clamp-meter'], prompt: 'Predict: a clamp meter is closed around a whole two-core flex (line and neutral) feeding a working 2 kW kettle with no fault. What does it read?', figure: { fig: 'clamp-meter', caption: 'Clamping one or two conductors.', alt: 'Left: jaw around one conductor; right: jaw around line and neutral.' }, options: [
      { id: 'a', text: 'About 8.7 A', correct: false, explain: 'That is what it reads around ONE conductor.' },
      { id: 'b', text: 'About 17 A (both currents added)', correct: false, explain: 'The currents flow in opposite directions, so their fields cancel.' },
      { id: 'c', text: 'Almost zero', correct: true, explain: 'Equal and opposite currents cancel; only a leakage (residual) current would show — the RCD principle.' },
      { id: 'd', text: 'It cannot measure AC', correct: false, explain: 'Clamp meters are mainly used on AC.' },
    ], hints: { concept: 'What is the net current through the jaw?', relation: 'Line out, neutral back.', partial: 'I_L − I_N', solution: 'Almost zero.' } },
    { id: 'in-q8', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:cat-rating'], prompt: 'Which measurement category describes measurements on a building’s fixed installation, such as at a distribution board?', options: [
      { id: 'a', text: 'CAT II', correct: false, explain: 'CAT II is for equipment connected through socket outlets.' },
      { id: 'b', text: 'CAT III', correct: true, explain: 'Fixed installation and distribution boards.' },
      { id: 'c', text: 'CAT IV', correct: false, explain: 'CAT IV is the origin of the installation (supply side, meters, service entrance).' },
      { id: 'd', text: 'Category does not matter if the voltage is 230 V', correct: false, explain: 'Category concerns transient overvoltages, which depend on location, not just the nominal voltage.' },
    ], hints: { concept: 'Categories rise as you move closer to the supply.', relation: 'Sockets → board → origin.', partial: 'Board = middle.', solution: 'CAT III.' } },
    { id: 'in-q9', kind: 'open', format: 'explanation', difficulty: 2, skills: ['phys:loading'], prompt: 'Explain why a voltmeter should have a very high resistance and an ammeter a very low one. Use the idea that a meter becomes part of the circuit.', rubric: ['States that a voltmeter is connected in parallel and an ammeter in series.', 'Explains that a voltmeter’s finite resistance in parallel lowers the resistance (and voltage) of what it measures, so it must be much larger than the circuit resistance.', 'Explains that an ammeter’s resistance in series adds to the circuit and lowers the current (and takes a burden voltage), so it must be much smaller than the circuit resistance.'], modelAnswer: 'A meter is part of the circuit while it measures. A voltmeter is connected in parallel, so its resistance combines with the resistance it is across; if it is not much larger, it draws current and lowers the voltage it is trying to measure. An ammeter is inserted in series, so its resistance adds to the circuit; if it is not much smaller than the rest, it reduces the current and itself takes some of the voltage. High-resistance voltmeters and low-resistance ammeters keep these disturbances negligible.',
      hints: { concept: 'Where is each meter connected?', relation: 'Parallel resistance lowers; series resistance adds.', partial: 'Compare the meter’s resistance with the circuit’s.', solution: 'See the model answer.' } },
  ],
  review: {
    points: [
      'Ammeter = meter + parallel shunt (very low resistance, in series). Voltmeter = meter + series multiplier (very high resistance, in parallel).',
      'Loading: a voltmeter lowers the voltage it measures; insertion: an ammeter lowers the current. Negligible when the meter is ~100× better than the circuit.',
      'Ohmmeters and insulation testers only on isolated, de-energised parts; parallel paths are measured too.',
      'Accuracy ±(a % + n digits) ≠ resolution. Use the lowest range that is not overloaded.',
      'Clamp meters sense the magnetic field; around L and N together they read only the residual current. Instruments must be rated for the location (CAT II–IV).',
    ],
  },
  connections: [
    { id: 'el-series-parallel', relation: 'foundation', note: 'Meters as series and parallel resistances.' },
    { id: 'el-protection', relation: 'application', note: 'The residual-current principle behind RCDs and leakage clamps.' },
    { id: 'el-fault-finding', relation: 'application', note: 'Using (simulated) readings to locate faults.' },
    { id: 'el-magnetism-induction', relation: 'extension', note: 'Planned: the magnetic field around a current, which the clamp meter senses.' },
    { id: 'hs-measurement', relation: 'foundation', note: 'Uncertainty and significant figures.' },
  ],
  sources: [
    { source: 'osx-cp2e', locator: 'Chapter 21 “Circuits and DC Instruments”, section 21.4 “DC Voltmeters and Ammeters”', usedFor: 'Galvanometer-based meters, shunts, multipliers, loading.' },
    { source: 'osx-up2', locator: 'Chapter 10 “Direct-Current Circuits”, section 10.4 “Electrical Measuring Instruments”', usedFor: 'Meter resistance and its effect on measurements.' },
    { source: 'bg-dos-071302', locator: 'Section 3.2, ЕРУ 3 (РУ 3.3) and ЕРУ 9 (РУ 9.1, 9.3)', usedFor: 'Scope: instrument principles, ranges, accuracy, measurement of V, I, R, P and energy.' },
    { source: 'iec-61010-1', locator: 'Measurement categories — named only; not consulted', usedFor: 'Origin of the CAT II/III/IV classification.' },
  ],
  glossary: ['ammeter', 'voltmeter', 'multimeter', 'shunt', 'multiplier-resistor', 'loading-effect', 'resolution', 'accuracy-spec', 'clamp-meter', 'measurement-category', 'insulation-resistance', 'continuity'],
  formulas: ['f-shunt-multiplier', 'f-divider', 'f-meter-uncertainty'],
  scopeNote: 'Universal: meter principles, loading, accuracy, clamp principle. Jurisdiction/standards: instrument ratings, test procedures and records. Supervised only: every measurement on a real installation.',
};
