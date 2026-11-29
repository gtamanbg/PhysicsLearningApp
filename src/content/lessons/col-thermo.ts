import type { Lesson } from '../types';

const r = String.raw;

export const colFirstLaw: Lesson = {
  kind: 'lesson',
  id: 'col-first-law',
  version: 1,
  track: 'col',
  module: 'col-m8',
  title: 'First law of thermodynamics',
  bgTitle: 'Първи принцип на термодинамиката',
  status: 'learner-ready',
  summary: 'Work done by a gas as the integral ∫p dV; the first law ΔU = Q − W; isothermal, isobaric, isochoric and adiabatic processes of an ideal gas; molar heat capacities C_V and C_P; adiabatic compression in engines.',
  minutes: 55,
  objectives: [
    'Calculate work as ∫p dV and read it as the area under a p–V curve.',
    'Apply ΔU = Q − W with internal energy ΔU = nC_VΔT for an ideal gas.',
    'Analyse the four standard processes, including W = nRT ln(V₂/V₁) and pV^γ = constant.',
    'Explain why C_P = C_V + R and why adiabatic compression heats a gas.',
  ],
  prerequisites: { required: ['math-integrals', 'hs-gases'], optional: ['hs-thermodynamics-intro'] },
  math: [
    { skill: 'Integrals of 1/V', why: '∫nRT/V dV = nRT ln(V₂/V₁).', unit: 'math-integrals' },
    { skill: 'Logarithms and powers', why: 'ln of volume ratios; pV^γ.', unit: 'math-exp-log' },
  ],
  opening: {
    question: 'In a diesel engine there is no spark plug. Air is compressed so quickly that it becomes hot enough — over 700 °C — to ignite the fuel when it is injected. How does compression alone heat a gas?',
    body: [
      r`**School-level foundation.** {l:hs-thermodynamics-intro|Elementary thermodynamics} stated the first law $\Delta U = Q - W$ and {l:hs-gases|Gases} gave $pV = nRT$. **What this lesson adds:** the work done by a gas as an integral, the internal energy of an ideal gas, and the four standard processes worked out exactly — the toolkit for engines, refrigerators and compressors.`,
      r`When a gas is compressed with no time for heat to escape, the work done on it has nowhere to go but internal energy: its temperature rises.`,
    ],
  },
  sections: [
    {
      id: 'work',
      title: 'Work, heat and internal energy',
      blocks: [
        { t: 'p', text: r`A gas pushing a piston of area $A$ through $dx$ does work $dW = pA\,dx = p\,dV$. Over a quasi-static process (slow enough that the gas has a well-defined pressure throughout):` },
        { t: 'eq', tex: r`W = \int_{V_1}^{V_2} p\,dV, \qquad \Delta U = Q - W, \qquad \Delta U = nC_V\Delta T\ \ \text{(ideal gas)}`, kind: 'law', formula: 'f-first-law-integral', symbols: [{ s: 'W', name: 'work done BY the gas', unit: '\\mathrm{J}' }, { s: 'C_V', name: 'molar heat capacity at constant volume (3R/2 monatomic, 5R/2 diatomic)', unit: '\\mathrm{J/(mol\\,K)}' }], conditions: 'Quasi-static processes; W is path-dependent (the area under the path), while ΔU depends only on the end states.' },
        { t: 'p', text: r`Because $W$ is the area under the path, it depends on how the gas gets from state 1 to state 2; so does $Q$. Their difference $\Delta U$ does not: internal energy is a state function. For an ideal gas it depends only on temperature.` },
      ],
    },
    {
      id: 'processes',
      title: 'The four standard processes',
      blocks: [
        { t: 'table', head: ['Process', 'Condition', 'Work by gas W', 'Heat in Q', 'ΔU'], rows: [['isochoric', 'V constant', '0', 'nC_VΔT', 'nC_VΔT'], ['isobaric', 'p constant', 'pΔV = nRΔT', 'nC_PΔT', 'nC_VΔT'], ['isothermal', 'T constant', 'nRT ln(V₂/V₁)', '= W', '0'], ['adiabatic', 'Q = 0', '(p₁V₁ − p₂V₂)/(γ − 1)', '0', '−W']], caption: 'Ideal-gas processes. C_P = C_V + R; γ = C_P/C_V (5/3 monatomic, 7/5 diatomic).' },
        { t: 'eq', tex: r`pV^{\gamma} = \text{const}, \qquad TV^{\gamma - 1} = \text{const} \quad \text{(adiabatic)}`, kind: 'consequence', formula: 'f-adiabatic', conditions: 'Quasi-static adiabatic process of an ideal gas with constant γ.' },
        { t: 'interactive', id: 'pv-process-lab', intro: 'Predict first. Then compare the isothermal and adiabatic expansions to 50 L: where does the difference in work come from?' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — isothermal expansion',
            situation: r`1.0 mol of ideal gas at $300\ \mathrm{K}$ expands slowly and isothermally from $25\ \mathrm{L}$ to $50\ \mathrm{L}$. Find W, Q and ΔU.`,
            known: [r`$n = 1.0\ \mathrm{mol}$`, r`$T = 300\ \mathrm{K}$`, r`$V_2/V_1 = 2$`],
            unknown: r`$W$, $Q$, $\Delta U$`,
            model: 'Ideal gas, quasi-static, in contact with a 300 K reservoir.',
            relations: [r`W = \int_{V_1}^{V_2}\frac{nRT}{V}\,dV = nRT\ln\frac{V_2}{V_1}`, r`\Delta U = 0 \Rightarrow Q = W`],
            substitute: [r`W = 1.0 \times 8.314 \times 300 \times \ln 2\ \mathrm{J}`],
            result: r`W = Q \approx 1.73\ \mathrm{kJ}, \qquad \Delta U = 0`,
            interpret: 'All the heat absorbed leaves again as work: the temperature, and so U, does not change.',
            check: r`$W > 0$ for an expansion ✓.`,
          },
        },
        {
          t: 'example', example: {
            title: 'Worked example 2 — diesel compression',
            style: 'faded',
            situation: r`Air ($\gamma = 1.40$) at $300\ \mathrm{K}$ is compressed adiabatically to one twentieth of its volume. What is its final temperature?`,
            known: [r`$T_1 = 300\ \mathrm{K}$`, r`$V_1/V_2 = 20$`, r`$\gamma = 1.40$`],
            unknown: r`$T_2$`,
            model: 'Quasi-static adiabatic compression of an ideal diatomic gas (real compression is fast enough that little heat escapes).',
            relations: [r`T_2 = T_1\left(\frac{V_1}{V_2}\right)^{\gamma - 1}`],
            substitute: [r`T_2 = 300 \times 20^{0.40}\ \mathrm{K}`],
            result: r`T_2 \approx 994\ \mathrm{K} \approx 720\ \mathrm{°C}`,
            interpret: 'Above the autoignition temperature of diesel fuel (about 210 °C): injected fuel ignites on its own.',
            check: r`A bicycle pump warms noticeably for the same reason ✓.`,
          },
        },
      ],
    },
  ],
  practice: [
    {
      id: 'fl-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:gas-work'],
      prompt: r`A gas expands at a constant $200\ \mathrm{kPa}$ from $2.0\ \mathrm{L}$ to $5.0\ \mathrm{L}$. How much work does it do?`, label: 'W =',
      answer: { value: 600, unit: 'J' },
      misconceptions: [{ value: 600000, unit: 'J', tag: 'unit', message: 'Convert litres to m³: 3.0 L = 3.0 × 10⁻³ m³.' }],
      hints: { concept: 'Isobaric: W = pΔV.', relation: r`$200\,000 \times 3.0 \times 10^{-3}$`, partial: '600', solution: '600 J' },
    },
    {
      id: 'fl-p2', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:internal-energy'],
      prompt: r`By how much does the internal energy of $2.0\ \mathrm{mol}$ of monatomic ideal gas change when it is heated by $50\ \mathrm{K}$?`, label: 'ΔU =',
      answer: { value: 1247.1, unit: 'J' },
      misconceptions: [{ value: 2078.5, unit: 'J', tag: 'model', message: 'Use C_V = 3R/2 (not C_P = 5R/2): U depends only on T.' }],
      hints: { concept: 'ΔU = nC_VΔT.', relation: r`$2.0 \times 1.5 \times 8.314 \times 50$`, partial: 'C_V = 12.47 J/(mol·K)', solution: '1.25 kJ' },
    },
    {
      id: 'fl-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:first-law'],
      prompt: 'A gas in a rigid sealed container is heated. Which is true?',
      options: [
        { id: 'a', text: 'W = 0 and all the heat increases the internal energy', correct: true, explain: 'No volume change, no work: ΔU = Q.' },
        { id: 'b', text: 'Q = 0', correct: false, explain: 'Heat is being added.' },
        { id: 'c', text: 'ΔU = 0', correct: false, explain: 'The temperature rises, so U rises.' },
        { id: 'd', text: 'The gas does work equal to the heat added', correct: false, explain: 'That is the isothermal case.' },
      ],
      hints: { concept: 'W = ∫p dV.', relation: 'dV = 0.', partial: 'ΔU = Q − 0.', solution: 'W = 0, ΔU = Q.' },
    },
    {
      id: 'fl-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:isothermal-work'],
      prompt: 'Work in an isothermal expansion (numbers change each time).', label: 'W =',
      params: { n: { min: 0.5, max: 3, step: 0.5 }, T: { min: 250, max: 600, step: 50 }, k: { min: 1.5, max: 5, step: 0.5 } },
      generate: ({ n, T: Tk, k }) => ({
        prompt: r`$${n}\ \mathrm{mol}$ of ideal gas expands isothermally at $${Tk}\ \mathrm{K}$ to $${k}$ times its initial volume. How much work does it do?`,
        answer: { value: n * 8.314 * Tk * Math.log(k), unit: 'J' },
        misconceptions: [{ value: n * 8.314 * Tk * (k - 1), unit: 'J', tag: 'model', message: 'The pressure falls during the expansion: integrate p = nRT/V to get a logarithm.' }],
        hints: { concept: 'W = nRT ln(V₂/V₁).', relation: r`$${n} \times 8.314 \times ${Tk} \times \ln ${k}$`, partial: r`$\ln ${k} = ${Math.log(k).toFixed(4)}$`, solution: `${(n * 8.314 * Tk * Math.log(k)).toFixed(0)} J` },
        valid: k > 1,
      }),
      hints: { concept: 'W = nRT ln(V₂/V₁).', relation: 'Integrate nRT/V.', partial: 'ln of the ratio.', solution: 'nRT ln k' },
    },
    {
      id: 'fl-p5', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:first-law'],
      prompt: r`1.0 mol of monatomic ideal gas is heated at constant pressure from $300\ \mathrm{K}$ to $400\ \mathrm{K}$.`,
      steps: [
        { id: 's1', prompt: 'Work done by the gas.', label: 'W =', answer: { value: 831.4, unit: 'J' }, errorIfWrong: 'model', misconceptions: [] },
        { id: 's2', prompt: 'Change in internal energy.', label: 'ΔU =', answer: { value: 1247.1, unit: 'J' }, errorIfWrong: 'model', misconceptions: [] },
        { id: 's3', prompt: 'Heat added.', label: 'Q =', answer: { value: 2078.5, unit: 'J' }, errorIfWrong: 'sign', misconceptions: [{ value: 415.7, unit: 'J', tag: 'sign', message: 'Q = ΔU + W, not ΔU − W.' }] },
      ],
      hints: { concept: 'Isobaric: W = nRΔT, ΔU = nC_VΔT, Q = ΔU + W.', relation: r`$Q = nC_P\Delta T$ with $C_P = 5R/2$`, partial: 'W = 8.314 × 100', solution: '831 J; 1247 J; 2079 J' },
    },
    {
      id: 'fl-p6', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:adiabatic'],
      prompt: r`A monatomic ideal gas ($\gamma = 5/3$) at $300\ \mathrm{K}$ is compressed adiabatically to half its volume. What is its final temperature?`, label: 'T₂ =',
      answer: { value: 476.2, unit: 'K' },
      misconceptions: [{ value: 600, unit: 'K', tag: 'model', message: 'That treats T ∝ 1/V. Adiabatic: TV^(γ−1) constant.' }, { value: 952.4, unit: 'K', tag: 'algebra', message: 'The exponent is γ − 1 = 2/3, not γ.' }],
      hints: { concept: 'TV^(γ−1) = constant.', relation: r`$T_2 = 300 \times 2^{2/3}$`, partial: r`$2^{2/3} = 1.587$`, solution: '476 K' },
    },
  ],
  review: {
    points: [
      'W = ∫p dV (area under the p–V path); ΔU = Q − W; for an ideal gas ΔU = nC_VΔT.',
      'Isochoric W = 0; isobaric W = pΔV; isothermal W = Q = nRT ln(V₂/V₁); adiabatic Q = 0, W = −ΔU.',
      'C_P = C_V + R; γ = C_P/C_V; adiabatic pV^γ and TV^(γ−1) constant.',
      'Adiabatic compression heats a gas (diesel engines, pumps).',
    ],
  },
  connections: [
    { id: 'hs-thermodynamics-intro', relation: 'foundation', note: 'The first law and heat engines qualitatively.' },
    { id: 'col-kinetic-theory', relation: 'extension', note: 'Why C_V = 3R/2 for a monatomic gas.' },
    { id: 'col-second-law', relation: 'extension', note: 'Cycles, efficiency limits and entropy.' },
    { id: 'col-variable-force-work', relation: 'parallel', note: 'Work as an integral, again.' },
  ],
  sources: [
    { source: 'osx-up2', locator: 'Chapter 3 “The First Law of Thermodynamics”, sections 3.2 “Work, Heat, and Internal Energy”, 3.3 “First Law of Thermodynamics”, 3.4 “Thermodynamic Processes”, 3.5 “Heat Capacities of an Ideal Gas” and 3.6 “Adiabatic Processes for an Ideal Gas”', usedFor: 'Work integral, first law, processes, heat capacities, adiabatic relations.' },
  ],
  glossary: ['internal-energy', 'first-law-thermodynamics', 'adiabatic-process', 'isothermal-process'],
  formulas: ['f-first-law-integral', 'f-adiabatic'],
};

export const colKineticTheory: Lesson = {
  kind: 'lesson',
  id: 'col-kinetic-theory',
  version: 1,
  track: 'col',
  module: 'col-m8',
  title: 'Kinetic theory of gases',
  bgTitle: 'Молекулно-кинетична теория на газовете',
  status: 'learner-ready',
  summary: 'Deriving gas pressure from molecular collisions; temperature as average molecular kinetic energy; rms speeds; the Maxwell–Boltzmann distribution; equipartition and the heat capacities of gases.',
  minutes: 50,
  objectives: [
    'Derive p = Nm⟨v²⟩/(3V) from the momentum change of molecules hitting a wall.',
    'Combine it with pV = Nk_BT to show ⟨½mv²⟩ = (3/2)k_BT.',
    'Calculate rms speeds and describe the Maxwell–Boltzmann distribution.',
    'Use equipartition to predict C_V for monatomic and diatomic gases.',
  ],
  prerequisites: { required: ['col-first-law'], optional: ['col-momentum-collisions'] },
  math: [
    { skill: 'Averages', why: '⟨v²⟩ and the rms speed.', unit: 'math-arithmetic' },
    { skill: 'Exponential functions', why: 'The Maxwell–Boltzmann factor e^(−mv²/2kT).', unit: 'math-exp-log' },
  ],
  opening: {
    question: 'The air in this room presses on every square metre with 100 000 N. It is made of molecules too small to see, moving at about 500 m/s. Can the pressure be calculated from the molecules?',
    body: [
      r`**School-level foundation.** {l:hs-gases|Gases} described the kinetic model in words: faster molecules hit the walls harder and more often. **What this lesson adds:** the calculation itself, which turns the gas laws into consequences of Newtonian mechanics and reveals what temperature really is.`,
      r`It was one of the first quantitative successes of the atomic hypothesis, decades before atoms could be observed.`,
    ],
  },
  sections: [
    {
      id: 'pressure',
      title: 'Pressure from molecular collisions',
      blocks: [
        { t: 'figure', figure: { fig: 'wall-collision', caption: 'Each elastic collision transfers momentum 2mvₓ to the wall.', alt: 'A molecule approaching a wall with velocity component vₓ and leaving with −vₓ; the box length is L. Notes: Δp = 2mvₓ per hit, one hit every 2L/vₓ, average force mvₓ²/L, so p = Nm⟨v²⟩/(3V).' } },
        { t: 'p', text: r`A molecule of mass $m$ hitting a wall elastically changes its momentum by $2mv_x$ and returns every $2L/v_x$, so its average force on the wall is $mv_x^2/L$. For $N$ molecules with random directions, $\langle v_x^2\rangle = \langle v^2\rangle/3$, and dividing by the wall area $A$ ($AL = V$):` },
        { t: 'eq', tex: r`p = \frac{N m\langle v^2\rangle}{3V} \quad\text{and}\quad pV = Nk_BT \quad\Rightarrow\quad \left\langle\tfrac12 mv^2\right\rangle = \tfrac32 k_BT`, kind: 'consequence', formula: 'f-kinetic-pressure', symbols: [{ s: 'k_B', name: 'Boltzmann constant, 1.381 × 10⁻²³', unit: '\\mathrm{J/K}' }, { s: 'N', name: 'number of molecules', unit: '1' }], conditions: 'Ideal gas: point molecules, elastic collisions, no forces between collisions.' },
        { t: 'p', text: r`So absolute temperature measures the average translational kinetic energy of the molecules. The {g:rms-speed|rms speed} follows as $v_{\text{rms}} = \sqrt{3k_BT/m} = \sqrt{3RT/M}$, with $M$ the molar mass in kg/mol.` },
        {
          t: 'example', example: {
            title: 'Worked example 1 — the speed of nitrogen molecules',
            situation: r`Find the rms speed of nitrogen molecules ($M = 0.0280\ \mathrm{kg/mol}$) at $300\ \mathrm{K}$.`,
            known: [r`$M = 0.0280\ \mathrm{kg/mol}$`, r`$T = 300\ \mathrm{K}$`],
            unknown: r`$v_{\text{rms}}$`,
            model: 'Ideal gas in equilibrium.',
            relations: [r`v_{\text{rms}} = \sqrt{3RT/M}`],
            substitute: [r`v_{\text{rms}} = \sqrt{\frac{3 \times 8.314 \times 300}{0.0280}}\ \mathrm{m/s}`],
            result: r`v_{\text{rms}} \approx 517\ \mathrm{m/s}`,
            interpret: 'Faster than the speed of sound in air (343 m/s), as it must be: sound is carried by these molecules.',
            check: r`$\sqrt{\mathrm{J/kg}} = \mathrm{m/s}$ ✓.`,
          },
        },
      ],
    },
    {
      id: 'distribution',
      title: 'The distribution of speeds and equipartition',
      blocks: [
        { t: 'p', text: r`Not all molecules move at $v_{\text{rms}}$: collisions continually share energy, producing the Maxwell–Boltzmann distribution. Its peak (most probable speed) is $\sqrt{2RT/M}$, the mean is $\sqrt{8RT/\pi M}$ and the rms is $\sqrt{3RT/M}$. Higher temperature spreads it to higher speeds; lighter molecules are faster. The long tail of fast molecules explains evaporation and why hydrogen and helium leak out of the Earth's atmosphere.` },
        { t: 'interactive', id: 'maxwell-lab', intro: 'Predict first. Then compare hydrogen and carbon dioxide at the same temperature.' },
        { t: 'p', text: r`**Equipartition.** Each independent quadratic term in a molecule's energy carries on average $\tfrac12 k_BT$. A monatomic gas has 3 (translation), so $U = \tfrac32 nRT$ and $C_V = \tfrac32 R \approx 12.5\ \mathrm{J/(mol\,K)}$; a diatomic gas at room temperature adds 2 rotations, giving $C_V = \tfrac52 R \approx 20.8\ \mathrm{J/(mol\,K)}$. Measured values agree well — and the failures (vibrations “frozen out” at room temperature) were an early clue to quantum mechanics.` },
        {
          t: 'example', example: {
            title: 'Worked example 2 — the energy in a mole of gas',
            style: 'faded',
            situation: r`Find the average translational kinetic energy of one molecule at $300\ \mathrm{K}$, and the total translational kinetic energy of one mole.`,
            known: [r`$T = 300\ \mathrm{K}$`, r`$k_B = 1.381 \times 10^{-23}\ \mathrm{J/K}$`, r`$N_A = 6.022 \times 10^{23}$`],
            unknown: r`$\bar K$ per molecule and per mole`,
            model: 'Equipartition, three translational degrees of freedom.',
            relations: [r`\bar K = \tfrac32 k_BT`, r`K_{\text{mol}} = \tfrac32 RT`],
            substitute: [r`\bar K = 1.5 \times 1.381 \times 10^{-23} \times 300`, r`K_{\text{mol}} = 1.5 \times 8.314 \times 300`],
            result: r`\bar K \approx 6.2 \times 10^{-21}\ \mathrm{J}, \qquad K_{\text{mol}} \approx 3.7\ \mathrm{kJ}`,
            interpret: 'The same for every gas at 300 K, whatever its molecular mass.',
            check: r`$R = N_Ak_B$: $6.022 \times 10^{23} \times 1.381 \times 10^{-23} = 8.316$ ✓.`,
          },
        },
      ],
    },
  ],
  practice: [
    {
      id: 'kt-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:rms-speed'],
      prompt: r`What is the rms speed of helium atoms ($M = 0.004003\ \mathrm{kg/mol}$) at $300\ \mathrm{K}$?`, label: 'v_rms =',
      answer: { value: 1367, unit: 'm/s' },
      misconceptions: [{ value: 43.24, unit: 'm/s', tag: 'unit', message: 'Use M in kg/mol (0.004003), not g/mol.' }, { value: 1117, unit: 'm/s', tag: 'model', message: 'That is the most probable speed √(2RT/M). The rms uses 3.' }],
      hints: { concept: 'v_rms = √(3RT/M).', relation: r`$\sqrt{3 \times 8.314 \times 300/0.004003}$`, partial: r`$\sqrt{1.869 \times 10^6}$`, solution: '1.37 km/s' },
    },
    {
      id: 'kt-p2', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:kinetic-temperature'],
      prompt: 'According to kinetic theory, the absolute temperature of an ideal gas is proportional to:',
      options: [
        { id: 'a', text: 'the average translational kinetic energy of its molecules', correct: true, explain: '⟨½mv²⟩ = (3/2)k_BT.' },
        { id: 'b', text: 'the average speed of its molecules', correct: false, explain: 'T ∝ ⟨v²⟩, so the speed grows only as √T.' },
        { id: 'c', text: 'the number of molecules', correct: false, explain: 'Temperature is an average per molecule.' },
        { id: 'd', text: 'the mass of the molecules', correct: false, explain: 'At a given T, all gases have the same average KE.' },
      ],
      hints: { concept: 'Combine p = Nm⟨v²⟩/3V with pV = NkT.', relation: '⟨½mv²⟩ = 3kT/2.', partial: 'Energy, not speed.', solution: 'Average translational kinetic energy.' },
    },
    {
      id: 'kt-p3', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:rms-speed'],
      prompt: 'rms speed of nitrogen at a given temperature (numbers change each time).', label: 'v_rms =',
      params: { T: { min: 100, max: 1200, step: 50 } },
      generate: ({ T: Tk }) => ({
        prompt: r`What is the rms speed of nitrogen molecules ($M = 0.0280\ \mathrm{kg/mol}$) at $${Tk}\ \mathrm{K}$?`,
        answer: { value: Math.sqrt((3 * 8.314 * Tk) / 0.028), unit: 'm/s' },
        misconceptions: [{ value: (3 * 8.314 * Tk) / 0.028, unit: 'm/s', tag: 'algebra', message: 'Take the square root.' }],
        hints: { concept: 'v_rms = √(3RT/M).', relation: r`$\sqrt{3 \times 8.314 \times ${Tk}/0.0280}$`, partial: 'Compute inside the root.', solution: `${Math.sqrt((3 * 8.314 * Tk) / 0.028).toFixed(0)} m/s` },
        valid: Tk > 0,
      }),
      hints: { concept: 'v_rms = √(3RT/M).', relation: 'M in kg/mol.', partial: 'Root.', solution: '√(3RT/M)' },
    },
    {
      id: 'kt-p4', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:rms-speed'],
      prompt: r`At the same temperature, by what factor is the rms speed of hydrogen ($M = 2.016\ \mathrm{g/mol}$) larger than that of oxygen ($M = 32.00\ \mathrm{g/mol}$)?`, label: 'ratio =',
      answer: { value: 3.984, unit: '' },
      misconceptions: [{ value: 15.87, unit: '', tag: 'model', message: 'v ∝ 1/√M: take the square root of the mass ratio.' }],
      hints: { concept: 'Same T, same average KE.', relation: r`$\sqrt{32.00/2.016}$`, partial: r`$\sqrt{15.87}$`, solution: '≈ 3.98' },
    },
    {
      id: 'kt-p5', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:equipartition'],
      prompt: r`Use equipartition for an ideal diatomic gas at room temperature (translation + rotation).`,
      steps: [
        { id: 's1', prompt: 'Molar heat capacity at constant volume.', label: 'C_V =', answer: { value: 20.785, unit: 'J/(mol*K)' }, errorIfWrong: 'model', misconceptions: [{ value: 12.471, unit: 'J/(mol*K)', tag: 'model', message: 'That is the monatomic value. Add 2 rotational degrees of freedom: 5R/2.' }] },
        { id: 's2', prompt: 'Ratio γ = C_P/C_V.', label: 'γ =', answer: { value: 1.4, unit: '' }, errorIfWrong: 'algebra', misconceptions: [{ value: 1.667, unit: '', tag: 'model', message: 'That is the monatomic value.' }] },
      ],
      hints: { concept: '½R per degree of freedom per mole.', relation: r`$C_V = \tfrac52 R$, $C_P = C_V + R$`, partial: 'C_P = 7R/2', solution: '20.8 J/(mol·K); 1.40' },
    },
    {
      id: 'kt-p6', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:kinetic-temperature'],
      prompt: r`What is the average translational kinetic energy of a gas molecule at $1000\ \mathrm{K}$?`, label: 'K =',
      answer: { value: 2.0715e-20, unit: 'J' },
      misconceptions: [{ value: 1.381e-20, unit: 'J', tag: 'model', message: 'Include the 3/2: K = (3/2)k_BT.' }],
      hints: { concept: 'K = (3/2)k_BT.', relation: r`$1.5 \times 1.381 \times 10^{-23} \times 1000$`, partial: 'Multiply.', solution: '2.07 × 10⁻²⁰ J' },
    },
  ],
  review: {
    points: [
      'Molecular collisions give p = Nm⟨v²⟩/(3V); with pV = Nk_BT, ⟨½mv²⟩ = (3/2)k_BT.',
      'v_rms = √(3RT/M); lighter molecules move faster at the same T.',
      'Maxwell–Boltzmann: most probable √(2RT/M) < mean √(8RT/πM) < rms √(3RT/M).',
      'Equipartition: ½k_BT per quadratic term; C_V = 3R/2 (monatomic), 5R/2 (diatomic, room temperature).',
    ],
  },
  connections: [
    { id: 'col-first-law', relation: 'foundation', note: 'Internal energy and heat capacities.' },
    { id: 'col-momentum-collisions', relation: 'foundation', note: 'Impulse of elastic collisions.' },
    { id: 'col-second-law', relation: 'extension', note: 'Entropy and the statistics of molecules.' },
    { id: 'hs-sound', relation: 'parallel', note: 'Sound is carried by molecules moving at hundreds of m/s.' },
  ],
  sources: [
    { source: 'osx-up2', locator: 'Chapter 2 “The Kinetic Theory of Gases”, sections 2.1 “Molecular Model of an Ideal Gas”, 2.2 “Pressure, Temperature, and RMS Speed”, 2.3 “Heat Capacity and Equipartition of Energy” and 2.4 “Distribution of Molecular Speeds”', usedFor: 'Kinetic derivation of pressure, temperature, rms speed, equipartition, Maxwell–Boltzmann distribution.' },
  ],
  glossary: ['kinetic-theory', 'rms-speed', 'boltzmann-constant', 'mole'],
  formulas: ['f-kinetic-pressure'],
};

export const colSecondLaw: Lesson = {
  kind: 'lesson',
  id: 'col-second-law',
  version: 1,
  track: 'col',
  module: 'col-m8',
  title: 'Second law and entropy',
  bgTitle: 'Втори принцип и ентропия',
  status: 'learner-ready',
  summary: 'Reversible and irreversible processes; the Kelvin–Planck and Clausius statements; the Carnot cycle and its efficiency; entropy dS = dQ_rev/T; the entropy of the universe never decreases; the statistical meaning S = k_B ln W.',
  minutes: 55,
  objectives: [
    'State the second law in its Kelvin–Planck and Clausius forms and explain their equivalence.',
    'Describe the Carnot cycle and derive its efficiency limit.',
    'Calculate entropy changes for heat transfers, phase changes and mixing.',
    'Interpret entropy statistically and explain why irreversible processes increase it.',
  ],
  prerequisites: { required: ['col-first-law', 'math-exp-log'], optional: ['col-kinetic-theory', 'hs-thermodynamics-intro'] },
  math: [
    { skill: 'Natural logarithms', why: 'ΔS = C ln(T₂/T₁) and S = k ln W.', unit: 'math-exp-log' },
    { skill: 'Integrals of 1/T', why: 'ΔS = ∫dQ/T.', unit: 'math-integrals' },
  ],
  opening: {
    question: 'Mix a cup of hot water with a cup of cold, and you get lukewarm water. Energy is conserved, so why does the reverse — lukewarm water spontaneously separating into hot and cold — never happen?',
    body: [
      r`**School-level foundation.** {l:hs-thermodynamics-intro|Elementary thermodynamics} stated the second law and the Carnot limit $1 - T_c/T_h$. **What this lesson adds:** a quantity, entropy, that the second law says can only grow in an isolated system — and its statistical meaning, which explains *why* it grows.`,
      r`Entropy sets the limits on every engine, refrigerator, heat pump and power station, and gives time its direction.`,
    ],
  },
  sections: [
    {
      id: 'statements',
      title: 'Statements of the second law and the Carnot cycle',
      blocks: [
        { t: 'list', items: [
          r`**Kelvin–Planck:** no cyclic device can take heat from a single reservoir and convert it entirely into work.`,
          r`**Clausius:** no cyclic device can transfer heat from a colder to a hotter body with no other effect.`,
        ] },
        { t: 'p', text: r`The two are equivalent: a device violating one could be combined with an ordinary engine or refrigerator to violate the other. A **reversible** process is one that can be run backwards by an infinitesimal change; real processes (friction, heat flow across a finite temperature difference, free expansion, mixing) are irreversible. The **Carnot cycle** — two isotherms and two adiabats — is the reversible engine between two reservoirs, and no engine can beat it.` },
        { t: 'figure', figure: { fig: 'carnot-cycle', caption: 'A Carnot cycle on a p–V diagram: heat enters on the hot isotherm and leaves on the cold one.', alt: 'A closed loop on a pressure–volume graph: isothermal expansion A to B at 500 K, adiabatic expansion B to C, isothermal compression C to D at 300 K, adiabatic compression D to A.' } },
        { t: 'eq', tex: r`\frac{Q_c}{Q_h} = \frac{T_c}{T_h} \quad\Rightarrow\quad \eta_{\text{Carnot}} = 1 - \frac{T_c}{T_h}`, kind: 'law', formula: 'f-carnot', conditions: 'Reversible cycle between two reservoirs; temperatures in kelvin.' },
      ],
    },
    {
      id: 'entropy',
      title: 'Entropy',
      blocks: [
        { t: 'p', text: r`For the Carnot cycle, $Q_h/T_h = Q_c/T_c$: the quantity $Q/T$ taken in on the hot side equals that given out on the cold side. This motivates the state function {g:entropy|entropy}:` },
        { t: 'eq', tex: r`dS = \frac{dQ_{\text{rev}}}{T}, \qquad \Delta S_{\text{universe}} \ge 0, \qquad S = k_B\ln W`, kind: 'law', formula: 'f-entropy', symbols: [{ s: 'S', name: 'entropy', unit: '\\mathrm{J/K}' }, { s: 'W', name: 'number of microstates consistent with the macrostate', unit: '1' }], conditions: 'ΔS is computed along any reversible path between the same end states; equality holds only for reversible processes.' },
        { t: 'p', text: r`Useful results: heat $Q$ into a large reservoir at $T$, $\Delta S = Q/T$; heating a body of heat capacity $C$, $\Delta S = C\ln(T_2/T_1)$; isothermal ideal-gas expansion, $\Delta S = nR\ln(V_2/V_1)$; a phase change at $T$, $\Delta S = mL/T$.` },
        {
          t: 'example', example: {
            title: 'Worked example 1 — melting ice',
            situation: r`Find the entropy change when $1.0\ \mathrm{kg}$ of ice melts at $0\ \mathrm{°C}$ ($L_f = 334\ \mathrm{kJ/kg}$).`,
            known: [r`$m = 1.0\ \mathrm{kg}$`, r`$L_f = 334\ \mathrm{kJ/kg}$`, r`$T = 273.15\ \mathrm{K}$`],
            unknown: r`$\Delta S$`,
            model: 'Reversible melting at constant temperature.',
            relations: [r`\Delta S = \frac{Q}{T} = \frac{mL_f}{T}`],
            substitute: [r`\Delta S = \frac{334\,000}{273.15}\ \mathrm{J/K}`],
            result: r`\Delta S \approx 1.22\ \mathrm{kJ/K}`,
            interpret: 'Liquid water has many more accessible molecular arrangements than ice: entropy measures that number, logarithmically.',
            check: r`Positive: heat enters the ice ✓.`,
          },
        },
        { t: 'interactive', id: 'entropy-mix-lab', intro: 'Predict first. Then make the two temperatures equal: what is the total entropy change then, and why?' },
        {
          t: 'example', example: {
            title: 'Worked example 2 — mixing hot and cold water',
            style: 'faded',
            situation: r`$1.0\ \mathrm{kg}$ of water at $80\ \mathrm{°C}$ is mixed with $1.0\ \mathrm{kg}$ at $20\ \mathrm{°C}$ in an insulated container. Find the entropy change of each part and of the whole.`,
            known: [r`$T_1 = 353.15\ \mathrm{K}$, $T_2 = 293.15\ \mathrm{K}$`, r`$T_f = 323.15\ \mathrm{K}$`, r`$C = 4186\ \mathrm{J/K}$ each`],
            unknown: r`$\Delta S_1$, $\Delta S_2$, $\Delta S_{\text{total}}$`,
            model: 'Imagine each part heated or cooled reversibly between the same end states.',
            relations: [r`\Delta S = C\ln\frac{T_f}{T_i}`],
            substitute: [r`\Delta S_1 = 4186\ln\frac{323.15}{353.15}`, r`\Delta S_2 = 4186\ln\frac{323.15}{293.15}`],
            result: r`\Delta S_1 \approx -372\ \mathrm{J/K}, \quad \Delta S_2 \approx +408\ \mathrm{J/K}, \quad \Delta S_{\text{total}} \approx +36\ \mathrm{J/K}`,
            interpret: 'The same heat flows out of the hot water and into the cold, but at a lower temperature it is worth more entropy. The net increase marks the process as irreversible.',
            check: r`$\Delta S_{\text{total}} > 0$ ✓.`,
          },
        },
      ],
    },
    {
      id: 'statistical',
      title: 'Why entropy grows: counting microstates',
      blocks: [
        { t: 'p', text: r`Boltzmann's insight: a macrostate (what we measure — temperature, pressure) corresponds to an enormous number $W$ of microstates (exact positions and velocities of all molecules). Systems wander through microstates at random, so they are overwhelmingly likely to be found in macrostates with the most microstates. $S = k_B\ln W$ turns this count into the thermodynamic entropy.` },
        { t: 'figure', figure: { fig: 'microstates', props: { N: 20 }, caption: 'Even with 20 molecules, an even split between two halves is overwhelmingly more likely than all of them on one side.', alt: 'A bell-shaped plot of the number of microstates against the number of molecules in the left half, for 20 molecules: 184 756 ways for an even 10–10 split, and only 1 way for all 20 on one side.' } },
        { t: 'callout', kind: 'limits', title: 'The second law is statistical', body: [r`Nothing forbids the air in a room from gathering in one corner; it is merely so improbable for $10^{27}$ molecules that it will never be observed. For a handful of molecules, fluctuations against the trend are common — which is why the second law is a law of large numbers.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'sl-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:entropy'],
      prompt: r`$1000\ \mathrm{J}$ of heat flows into a large reservoir at $300\ \mathrm{K}$. What is the reservoir’s entropy change?`, label: 'ΔS =',
      answer: { value: 3.333, unit: 'J/K' },
      misconceptions: [{ value: 300000, unit: 'J/K', tag: 'inverted', message: 'ΔS = Q/T, not QT.' }],
      hints: { concept: 'ΔS = Q/T at constant T.', relation: '1000/300', partial: '3.33', solution: '3.33 J/K' },
    },
    {
      id: 'sl-p2', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:entropy'],
      prompt: r`$1000\ \mathrm{J}$ of heat flows directly from a reservoir at $500\ \mathrm{K}$ to one at $300\ \mathrm{K}$.`,
      steps: [
        { id: 's1', prompt: 'Entropy change of the hot reservoir.', label: 'ΔS_h =', answer: { value: -2, unit: 'J/K' }, errorIfWrong: 'sign', misconceptions: [{ value: 2, unit: 'J/K', tag: 'sign', message: 'Heat LEAVES the hot reservoir: negative.' }] },
        { id: 's2', prompt: 'Entropy change of the cold reservoir.', label: 'ΔS_c =', answer: { value: 3.333, unit: 'J/K' }, errorIfWrong: 'arithmetic', misconceptions: [] },
        { id: 's3', prompt: 'Total entropy change.', label: 'ΔS =', answer: { value: 1.333, unit: 'J/K' }, errorIfWrong: 'arithmetic', misconceptions: [{ value: 5.333, unit: 'J/K', tag: 'sign', message: 'Add the signed changes: −2 + 3.33.' }] },
      ],
      hints: { concept: 'ΔS = Q/T for each reservoir.', relation: r`$-1000/500 + 1000/300$`, partial: '−2 + 3.33', solution: '−2.00; +3.33; +1.33 J/K' },
    },
    {
      id: 'sl-p3', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:second-law'],
      prompt: 'A refrigerator makes its interior colder, reducing the entropy inside. Does this violate the second law?',
      options: [
        { id: 'a', text: 'No: it dumps more entropy into the kitchen, so the total still increases', correct: true, explain: 'Q_h = Q_c + W is released at T_h; Q_h/T_h ≥ Q_c/T_c.' },
        { id: 'b', text: 'Yes, but only slightly', correct: false, explain: 'The second law has no small exceptions for machines.' },
        { id: 'c', text: 'No, because entropy is not defined for refrigerators', correct: false, explain: 'Entropy is defined for any system in equilibrium states.' },
        { id: 'd', text: 'Yes, which is why fridges need electricity', correct: false, explain: 'The electricity is what lets it obey the law, not break it.' },
      ],
      hints: { concept: 'Consider the whole system.', relation: 'Fridge + kitchen.', partial: 'Heat released at the higher temperature.', solution: 'Option a.' },
    },
    {
      id: 'sl-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:entropy'],
      prompt: 'Entropy change when water is heated (numbers change each time).', label: 'ΔS =',
      params: { m: { min: 0.5, max: 3, step: 0.5 }, t1: { min: 10, max: 30, step: 5 }, t2: { min: 50, max: 90, step: 10 } },
      generate: ({ m, t1, t2 }) => {
        const dS = m * 4186 * Math.log((t2 + 273.15) / (t1 + 273.15));
        return {
          prompt: r`$${m}\ \mathrm{kg}$ of water is heated from $${t1}\ \mathrm{°C}$ to $${t2}\ \mathrm{°C}$. What is its entropy change?`,
          answer: { value: dS, unit: 'J/K' },
          misconceptions: [{ value: m * 4186 * Math.log(t2 / t1), unit: 'J/K', tag: 'unit', message: 'Use kelvin in the logarithm.' }, { value: (m * 4186 * (t2 - t1)) / (t2 + 273.15), unit: 'J/K', tag: 'model', message: 'The temperature changes during heating: integrate dQ/T to get C ln(T₂/T₁).' }],
          hints: { concept: 'ΔS = mc ln(T₂/T₁).', relation: r`$${m} \times 4186 \times \ln\frac{${t2 + 273.15}}{${t1 + 273.15}}$`, partial: 'Kelvin!', solution: `${dS.toFixed(1)} J/K` },
          valid: t2 > t1,
        };
      },
      hints: { concept: 'ΔS = mc ln(T₂/T₁).', relation: 'Kelvin.', partial: 'Log of the ratio.', solution: 'mc ln(T₂/T₁)' },
    },
    {
      id: 'sl-p5', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:carnot'],
      prompt: r`A Carnot engine absorbs $2000\ \mathrm{J}$ from a reservoir at $500\ \mathrm{K}$ and rejects heat at $300\ \mathrm{K}$. How much work does it do per cycle?`, label: 'W =',
      answer: { value: 800, unit: 'J' },
      misconceptions: [{ value: 1200, unit: 'J', tag: 'model', message: 'That is the heat rejected, Q_c = Q_h T_c/T_h.' }],
      hints: { concept: 'η = 1 − T_c/T_h.', relation: r`$W = 0.40 \times 2000$`, partial: 'η = 40 %', solution: '800 J' },
    },
    {
      id: 'sl-p6', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:statistical-entropy'],
      prompt: r`Four molecules move at random in a box. What is the probability, as a percentage, that all four are found in the left half at a given instant?`, label: 'P =',
      answer: { value: 6.25, unit: '%' },
      misconceptions: [{ value: 25, unit: '%', tag: 'model', message: 'Each molecule has probability ½ independently: (½)⁴.' }, { value: 20, unit: '%', tag: 'model', message: 'There are 16 equally likely microstates, not 5 equally likely macrostates.' }],
      hints: { concept: 'Count microstates: 2⁴ = 16.', relation: r`$(\tfrac12)^4$`, partial: '1/16', solution: '6.25 %' },
    },
  ],
  review: {
    points: [
      'Kelvin–Planck and Clausius statements are equivalent; real processes are irreversible.',
      'Carnot: Q_c/Q_h = T_c/T_h, η = 1 − T_c/T_h, the maximum for any engine.',
      'dS = dQ_rev/T; ΔS = Q/T (reservoir), C ln(T₂/T₁) (heating), mL/T (phase change), nR ln(V₂/V₁) (isothermal).',
      'The entropy of an isolated system never decreases; irreversible processes increase it.',
      'S = k_B ln W: entropy counts microstates; the second law is statistical.',
    ],
  },
  connections: [
    { id: 'hs-thermodynamics-intro', relation: 'foundation', note: 'Heat engines, heat pumps and the Carnot limit.' },
    { id: 'col-first-law', relation: 'foundation', note: 'Processes, heat and work.' },
    { id: 'col-kinetic-theory', relation: 'parallel', note: 'Molecular picture of a gas.' },
    { id: 'el-energy-system', relation: 'application', note: 'Why thermal power stations reject most of their heat.' },
  ],
  sources: [
    { source: 'osx-up2', locator: 'Chapter 4 “The Second Law of Thermodynamics”, sections 4.1 “Reversible and Irreversible Processes”, 4.4 “Statements of the Second Law of Thermodynamics”, 4.5 “The Carnot Cycle”, 4.6 “Entropy” and 4.7 “Entropy on a Microscopic Scale”', usedFor: 'Second-law statements, Carnot cycle, entropy and its statistical interpretation.' },
  ],
  glossary: ['entropy', 'second-law-thermodynamics', 'reversible-process', 'heat-engine'],
  formulas: ['f-carnot', 'f-entropy'],
};
