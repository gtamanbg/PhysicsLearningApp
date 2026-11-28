import type { Lesson } from '../types';

const r = String.raw;

export const elFaultFinding: Lesson = {
  kind: 'lesson',
  id: 'el-fault-finding',
  version: 1,
  track: 'el',
  module: 'el-m6',
  title: 'Fault finding by reasoning: simulated scenarios',
  bgTitle: 'Откриване на неизправности чрез разсъждение: симулирани ситуации',
  status: 'learner-ready',
  summary: 'A systematic method for moving from symptoms to a located fault: what voltmeter readings mean along a series path, open circuits, high-resistance joints, changed brightness in parallel branches, and what protective-device operation tells you. Practised on a simulated 12 V training board with hidden faults.',
  minutes: 60,
  objectives: [
    'Follow a systematic fault-finding sequence: symptoms, hypotheses, a test chosen to discriminate between them, a conclusion, and verification.',
    'Predict voltmeter readings across healthy and faulty elements of a series path, and use them to locate an open circuit, including on the return conductor.',
    'Recognise and quantify a high-resistance joint from voltage readings, and explain why it is a fire hazard.',
    'Explain why a protective device that operates is reporting a fault, not causing one, and why up-rating it is wrong.',
  ],
  prerequisites: { required: ['el-protection', 'el-series-parallel'], optional: ['el-instruments', 'el-circuit-diagrams', 'el-kirchhoff'] },
  math: [
    { skill: 'Rearranging V = IR', why: 'Finding a current from one reading and a resistance from another.', unit: 'math-rearranging' },
    { skill: 'Signed differences', why: 'A voltmeter shows the difference of two potentials.', unit: 'math-arithmetic' },
  ],
  opening: {
    question: 'Three lamps on a 12 V board are all dark. The battery reads 12 V. Where is the fault, and what is the smallest number of measurements that could tell you?',
    body: [
      r`Fault finding is not trying parts until something works. It is reasoning: each symptom rules some causes in and others out, and each measurement should be chosen because its result will split the remaining possibilities. The physics needed is already familiar — Ohm’s law, the {l:el-series-parallel|series and parallel rules} and {l:el-kirchhoff|Kirchhoff’s voltage law} — applied to readings instead of to given values.`,
      r`The electrician standard requires locating faulty elements and diagnosing installations (ДОС 071302, РУ 9.2 and 13.1). Those are practical skills, learned on real equipment under supervision. This lesson trains the reasoning on a **simulated** extra-low-voltage board, where a wrong guess costs nothing.`,
    ],
  },
  sections: [
    {
      id: 'method',
      title: 'A method, not guesswork',
      blocks: [
        { t: 'list', ordered: true, items: [
          '**Gather symptoms.** What works, what does not, what changed, what the protective devices did. Look and smell before measuring (scorching, loose covers, water).',
          '**Form hypotheses.** Use the circuit diagram to list every fault that could produce exactly these symptoms — and those it cannot.',
          '**Choose a discriminating test.** Pick the measurement whose result splits the remaining hypotheses into roughly equal halves (the **half-split** method), not the one that is easiest to reach.',
          '**Conclude, then verify.** Repair or replace only what the evidence points to, and check that the original symptoms are gone and nothing new has appeared. Ask why the fault happened.',
          '**Record.** Readings, conclusion, repair. The next person to work on the circuit relies on it.',
        ] },
        { t: 'callout', kind: 'supervised', title: 'Real installations: isolate first, live tests only under supervision', body: [
          r`On real installations, work is done on isolated circuits that have been proved dead with an approved tester. Some diagnostic measurements need the circuit energised; these are carried out only by qualified persons, or by trainees under direct supervision, using instruments of a suitable measurement category and the procedures of your training. Nothing in this lesson is a procedure for live mains work. The 12 V board here is simulated.`,
        ] },
      ],
    },
    {
      id: 'voltages',
      title: 'What a voltmeter tells you along a series path',
      blocks: [
        { t: 'figure', figure: { fig: 'fault-board', caption: 'The simulated training board. Test points P, A, B, B′, C, D and N; every potential is measured against N (battery −).', alt: 'Circuit: 12 V battery with + at P. Fuse F from P to A, switch S from A to B, terminal joint J from B to B′, lamp L1 from B′ to C, lamps L2 and L3 in parallel from C to D, and the return conductor W from D back to N at the battery − terminal.' } },
        { t: 'p', text: r`Three rules follow from Ohm’s law and the voltage law. **(1)** Across a healthy closed contact, fuse or conductor carrying current, the voltage is close to zero, because its resistance is tiny: $V = IR \approx 0$. **(2)** If the path is **open** anywhere, no current flows; then no resistor anywhere drops any voltage, so every point on the battery’s + side of the break sits at +12 V and every point on the − side at 0 V. The **whole** supply voltage appears across the break. **(3)** With current flowing, a voltage across an element means it has resistance, and the reading divided by the current gives that resistance.` },
        { t: 'callout', kind: 'misconception', title: '“There is voltage here, so this part is fine”', body: [
          r`Voltage at a point (against N) only shows that the point is connected to the + terminal. A lamp can have 12 V on **both** of its terminals and still be dark: if the return path is broken, there is no voltage **across** it and no current through it. Always ask what the meter is measuring **between**.`,
        ] },
        {
          t: 'example', example: {
            title: 'Worked example 1 — all lamps dark, voltage everywhere',
            situation: r`On the board, all three lamps are dark. Measurements against N (black probe on N): P reads 12 V, C reads 12 V, D reads 12 V.`,
            known: [r`$V_{PN} = 12\ \mathrm{V}$`, r`$V_{CN} = 12\ \mathrm{V}$`, r`$V_{DN} = 12\ \mathrm{V}$`, 'All lamps dark (no current).'],
            unknown: 'The location and type of the fault.',
            model: 'One open-circuit fault; ideal voltmeter; rule (2).',
            diagram: { fig: 'fault-board', props: { probes: { red: 'D', black: 'N' } }, caption: 'Red probe on D, black on N.', alt: 'The training board with the red probe on point D and the black probe on N.' },
            relations: [r`\text{no current} \Rightarrow \text{every point on the + side of the break is at } +12\ \mathrm{V}`],
            substitute: [r`D \text{ is at } 12\ \mathrm{V}, \; N \text{ at } 0\ \mathrm{V} \Rightarrow \text{the break lies between } D \text{ and } N`],
            result: r`\text{The return conductor } W \text{ (between D and N) is open.}`,
            interpret: 'Everything up to D is connected to the + terminal; the only element between D and N is W. The battery, fuse, switch, joint and lamps are all consistent with being healthy.',
            check: r`Prediction to verify: across the lamps, $V_{CD} = 12 - 12 = 0\ \mathrm{V}$ ✓ (they are dark). After repairing W, expect $V_C \approx 6\ \mathrm{V}$ with all lamps lit.`,
            commonMistakes: ['Concluding that the lamps are faulty because they are dark although “they have voltage”.', 'Measuring point after point from the + end when one reading at D would have split the circuit in half.'],
          },
        },
      ],
    },
    {
      id: 'partial',
      title: 'Partial faults: changed brightness and hot joints',
      blocks: [
        { t: 'p', text: r`Not every fault stops the current. A **{g:high-resistance-joint|high-resistance joint}** — a loose screw terminal, a corroded connection, a damaged conductor — adds resistance in series. Everything still works, but less well, and the joint itself turns electrical energy into heat at the rate $P = I^2 R_J$, concentrated in a very small volume. An open lamp in one parallel branch changes the others: the total resistance rises, the series current falls, and the voltage shared out changes.` },
        {
          t: 'example', example: {
            title: 'Worked example 2 — all lamps dim',
            style: 'faded',
            situation: r`All three lamps glow, but dimly. Readings: $V_{PN} = 12\ \mathrm{V}$; across the joint $V_{BB'} = 6.0\ \mathrm{V}$; across L1 $V_{B'C} = 3.0\ \mathrm{V}$. L1 has a resistance of 4 Ω.`,
            known: [r`$V_{BB'} = 6.0\ \mathrm{V}$`, r`$V_{B'C} = 3.0\ \mathrm{V}$`, r`$R_{L1} = 4\ \Omega$`],
            unknown: r`Current $I$, joint resistance $R_J$, power dissipated in the joint`,
            model: 'Series path; lamps as fixed resistances; rule (3).',
            relations: [r`I = V_{B'C}/R_{L1}`, r`R_J = V_{BB'}/I`, r`P_J = V_{BB'}\,I`],
            substitute: [r`I = 3.0/4 = 0.75\ \mathrm{A}`, r`R_J = 6.0/0.75`],
            result: r`I = 0.75\ \mathrm{A}, \quad R_J = 8\ \Omega, \quad P_J = 6.0 \times 0.75 = 4.5\ \mathrm{W}`,
            interpret: 'Half the supply voltage is lost in one terminal, and 4.5 W is heating a few cubic millimetres of metal. On the board that is a dim lamp; at mains currents even a small joint resistance is serious: 0.5 Ω carrying 16 A dissipates 16² × 0.5 = 128 W at one terminal, which can char insulation and start a fire. This is one reason terminations must be made exactly as specified.',
            check: r`Voltage law: $6.0 + 3.0 + V_{CD} = 12 \Rightarrow V_{CD} = 3.0\ \mathrm{V}$, and L2 ∥ L3 (4 Ω) at 0.75 A gives 3.0 V ✓.`,
          },
        },
        { t: 'interactive', id: 'fault-finder-lab', intro: 'A fault is hidden on the board. Look at the lamps, form hypotheses, then measure. Try to diagnose each fault with as few recorded readings as possible; use “New hidden fault” to practise again.' },
      ],
    },
    {
      id: 'protection',
      title: 'When a protective device operates',
      blocks: [
        { t: 'p', text: r`A fuse that has blown, or a circuit-breaker or RCD that has tripped, is a **symptom**, not the fault. An overcurrent device operates because the current was too large: an overload or a {g:short-circuit|short circuit} somewhere downstream. An RCD operates because current is returning by another path, such as an insulation fault to earth (see {l:el-protection|protective devices}). Replacing a fuse or resetting a breaker without finding the cause invites the same event again, possibly with more damage.` },
        { t: 'callout', kind: 'safety', title: 'Never up-rate a protective device to “fix” tripping', body: [
          r`A fuse or breaker is matched to the conductors and equipment it protects. Fitting a larger one removes that protection: the cable can then overheat without anything disconnecting it. Repeated operation means: isolate, find the cause, and report it, within the limits of your training and authorisation.`,
        ] },
      ],
    },
  ],
  practice: [
    { id: 'ff-q1', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:fault-voltages'], prompt: 'On the working board (all lamps lit normally), a voltmeter is connected across the closed switch S. It reads about…', options: [
      { id: 'a', text: '0 V', correct: true, explain: 'A closed, healthy contact has almost no resistance, so V = IR ≈ 0.' },
      { id: 'b', text: '12 V', correct: false, explain: 'That would mean the switch is open (rule 2).' },
      { id: 'c', text: '6 V', correct: false, explain: 'The voltage divides between components that have resistance; a good contact has almost none.' },
      { id: 'd', text: 'It cannot be measured while current flows', correct: false, explain: 'A voltmeter is connected across an element and can be used with current flowing.' },
    ], hints: { concept: 'V = IR for the switch.', relation: 'R of a closed contact ≈ 0.', partial: 'I × 0 = 0', solution: '≈ 0 V' } },
    { id: 'ff-q2', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:fault-voltages'], prompt: 'All lamps are dark. Red probe on P, black probe on A: the meter reads 12 V. What does this show?', options: [
      { id: 'a', text: 'The fuse F is open', correct: true, explain: 'The full supply voltage across one element means the break is there (rule 2).' },
      { id: 'b', text: 'The fuse is healthy, because it has voltage', correct: false, explain: 'A healthy fuse would have ≈ 0 V across it.' },
      { id: 'c', text: 'The return conductor is open', correct: false, explain: 'Then A would be at +12 V too, and the reading across F would be 0 V.' },
      { id: 'd', text: 'The battery is flat', correct: false, explain: 'A flat battery could not produce 12 V across the fuse.' },
    ], hints: { concept: 'Where does the whole supply voltage appear?', relation: 'Across the break.', partial: 'P–A spans only F.', solution: 'F is open.' } },
    { id: 'ff-q3', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:fault-voltages'], prompt: 'All lamps are dark. Against N: B′ reads 12 V and C reads 0 V. Where is the fault?', options: [
      { id: 'a', text: 'Lamp L1 is open', correct: true, explain: 'The potential jumps from 12 V to 0 V across L1 (between B′ and C): the break is there.' },
      { id: 'b', text: 'The return conductor W is open', correct: false, explain: 'Then C would also be at 12 V.' },
      { id: 'c', text: 'The fuse is open', correct: false, explain: 'Then B′ would be at 0 V.' },
      { id: 'd', text: 'Lamp L2 is open', correct: false, explain: 'L3 would still complete the circuit and the lamps would light.' },
    ], hints: { concept: 'Find where the potential changes from 12 V to 0 V.', relation: 'With no current, it changes only across the break.', partial: 'Between B′ and C lies L1.', solution: 'L1 open.' } },
    { id: 'ff-q4', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:fault-voltages'], prompt: r`In a series circuit, a lamp of resistance 6 Ω has 4.2 V across it, and a suspect terminal has 1.8 V across it. Estimate the resistance of the terminal joint.`, label: 'R_J =', answer: { value: 2.5714, unit: 'Ω' }, misconceptions: [{ value: 0.3, unit: 'Ω', tag: 'algebra', message: 'Find the current first (I = 4.2/6 = 0.7 A), then R_J = 1.8/0.7.' }],
      hints: { concept: 'Same current through both (series).', relation: r`$I = V_L/R_L$, then $R_J = V_J/I$`, partial: r`$I = 0.7\ \mathrm{A}$`, solution: '≈ 2.57 Ω' } },
    { id: 'ff-q5', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:joule-heating'], prompt: r`A terminal in a circuit carrying 16 A has developed a resistance of 0.5 Ω. At what rate is heat produced at the terminal?`, label: 'P =', answer: { value: 128, unit: 'W' }, misconceptions: [{ value: 8, unit: 'W', tag: 'model', message: 'That is I × R. Power is I²R (or V × I with V = IR = 8 V).' }],
      hints: { concept: 'Heating in a resistance.', relation: r`$P = I^2 R$`, partial: r`$16^2 \times 0.5$`, solution: '128 W' } },
    { id: 'ff-q6', kind: 'mcq', format: 'prediction', difficulty: 2, skills: ['phys:series-parallel'], prompt: 'Predict: the filament of L2 breaks (open). What happens to the other lamps on the board?', options: [
      { id: 'a', text: 'L1 dimmer, L3 brighter', correct: true, explain: 'Without L2 the parallel part is 8 Ω instead of 4 Ω: total current falls (L1 dimmer) but L3 gets a larger share of the voltage (8 V instead of 6 V).' },
      { id: 'b', text: 'Both go out', correct: false, explain: 'L3 still completes the circuit.' },
      { id: 'c', text: 'Both unchanged', correct: false, explain: 'The total resistance changes, so the current and the voltage shares change.' },
      { id: 'd', text: 'Both brighter', correct: false, explain: 'Total resistance rises, so the series current through L1 falls.' },
    ], hints: { concept: 'What happens to the parallel pair’s resistance?', relation: '8 ∥ 8 = 4 Ω → 8 Ω alone.', partial: 'Total: 8 Ω → 12 Ω.', solution: 'L1 dimmer, L3 brighter.' } },
    { id: 'ff-q7', kind: 'multistep', format: 'multi-step', difficulty: 3, skills: ['phys:series-parallel', 'phys:fault-voltages'], prompt: r`On the board (12 V, L1 = 4 Ω, L2 = L3 = 8 Ω), lamp L2 is open. Calculate:`, figure: { fig: 'fault-board', caption: 'The training board.', alt: 'The training board with test points P, A, B, B′, C, D, N.' }, steps: [
      { id: 's1', prompt: 'the current from the battery', label: 'I =', answer: { value: 1, unit: 'A' }, errorIfWrong: 'model', misconceptions: [{ value: 1.5, unit: 'A', tag: 'model', message: 'That is the healthy board. With L2 open, the parallel part is L3 alone (8 Ω): total 12 Ω.' }] },
      { id: 's2', prompt: 'the voltage across L1', label: 'V_L1 =', answer: { value: 4, unit: 'V' }, errorIfWrong: 'arithmetic' },
      { id: 's3', prompt: 'the voltage across L3', label: 'V_L3 =', answer: { value: 8, unit: 'V' }, errorIfWrong: 'arithmetic' },
    ], hints: { concept: 'Series total, then Ohm’s law per part.', relation: r`$R = 4 + 8 = 12\ \Omega$`, partial: r`$I = 12/12$`, solution: '1 A; 4 V; 8 V' } },
    { id: 'ff-q8', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:fault-voltages'], prompt: 'Locating a high-resistance joint (numbers change each time).', label: 'R_J =', params: { RL: { min: 2, max: 15, step: 1 }, I: { min: 0.2, max: 2, step: 0.1 }, RJ: { min: 1, max: 10, step: 0.5 } },
      generate: ({ RL, I, RJ }) => {
        const VL = I * RL, VJ = I * RJ, E = VL + VJ;
        const f = (x: number) => Number(x.toFixed(2));
        return { prompt: r`A ${f(E)} V supply feeds a lamp of resistance ${RL} Ω through a suspect joint. A voltmeter reads ${f(VL)} V across the lamp and ${f(VJ)} V across the joint. Estimate the joint’s resistance.`, answer: { value: f(VJ) / (f(VL) / RL), unit: 'Ω' },
          misconceptions: [{ value: (f(VJ) * RL) / f(E), unit: 'Ω', tag: 'model', message: 'You used the current the lamp would draw on its own (E/R_L). The actual current is V_lamp/R_lamp.' }],
          hints: { concept: 'Same current through lamp and joint.', relation: r`$I = V_L/R_L$; $R_J = V_J/I$`, partial: r`$I = ${f(VL)}/${RL}$`, solution: `≈ ${(f(VJ) / (f(VL) / RL)).toPrecision(3)} Ω` }, valid: VL > 0.1 && VJ > 0.1 };
      },
      hints: { concept: 'Same current through lamp and joint.', relation: 'I = V_L/R_L', partial: 'R_J = V_J/I', solution: 'Compute.' } },
    { id: 'ff-q9', kind: 'open', format: 'explanation', difficulty: 2, skills: ['phys:fault-method'], prompt: 'A fuse in a circuit has blown twice in one day. Someone suggests fitting a larger fuse. Explain why this is wrong, and outline a systematic approach instead.', rubric: ['The fuse operating is a symptom of excessive current (overload or short circuit), not the fault itself.', 'A larger fuse no longer protects the conductors/equipment it was matched to: cable can overheat, fire risk.', 'Systematic approach: isolate; gather symptoms (when it blows, what is connected); form hypotheses; test to split them; repair the cause; verify; record — within the limits of training/supervision.'], modelAnswer: 'The fuse blowing tells you the current exceeded what the circuit is designed for, through an overload or a fault such as a short circuit. A larger fuse would stop it blowing but leave the cause in place and remove the protection matched to the cable, which could then overheat. Instead: isolate the circuit, note when the fuse blows and what is connected, list the possible causes, disconnect loads or sections to split them (for example, does it still blow with all loads unplugged?), find and repair the cause, verify with the correct fuse, and record what was found — doing only what your training and supervision permit.',
      hints: { concept: 'What is the fuse telling you?', relation: 'Current was too large — why?', partial: 'What does the fuse protect?', solution: 'See the model answer.' } },
  ],
  review: {
    points: [
      'Symptoms → hypotheses → discriminating test (half-split) → conclude → verify → record.',
      'Healthy closed contact or conductor carrying current: ≈ 0 V across it. Open circuit: no current, and the whole supply voltage appears across the break.',
      'A point can be at full voltage against N and still have no voltage across the load: check what you are measuring between.',
      'High-resistance joint: voltage across it while current flows; R_J = V_J/I; heats at I²R_J — a fire hazard at mains currents.',
      'A tripped or blown protective device is a symptom. Never up-rate it; find the cause within your authorisation.',
    ],
  },
  connections: [
    { id: 'el-series-parallel', relation: 'foundation', note: 'The rules that predict healthy readings.' },
    { id: 'el-protection', relation: 'foundation', note: 'What makes protective devices operate.' },
    { id: 'el-instruments', relation: 'application', note: 'Voltmeter loading and measurement categories.' },
    { id: 'el-conductor-resistance', relation: 'application', note: 'Resistance and heating of conductors and joints.' },
    { id: 'el-earthing-systems', relation: 'extension', note: 'Planned: fault paths in TN and TT systems.' },
  ],
  sources: [
    { source: 'osx-cp2e', locator: 'Chapter 21, sections 21.1 “Resistors in Series and Parallel” and 21.4 “DC Voltmeters and Ammeters”', usedFor: 'Series–parallel behaviour and voltmeter use underlying the fault rules.' },
    { source: 'bg-dos-071302', locator: 'Section 3.2, ЕРУ 9 (РУ 9.1, 9.2) and ЕРУ 13 (РУ 13.1)', usedFor: 'Scope: checking by measurement, locating faults, diagnosing installations.' },
    { source: 'iec-61010-1', locator: 'Measurement categories (named only; standard not consulted)', usedFor: 'Pointing out that instruments must suit the circuit they are used on.' },
  ],
  glossary: ['open-circuit', 'short-circuit', 'continuity', 'high-resistance-joint', 'half-split-method', 'voltmeter'],
  formulas: ['f-ohm', 'f-elec-power', 'f-kvl'],
  scopeNote: 'Universal physics: Ohm’s law, voltage law, I²R heating. Simplified: simulated ELV board with one fault at a time, lamps as fixed resistances, ideal meter. Practical and supervised: isolation, proving dead, live testing and repair on real installations are taught and supervised in training.',
};
