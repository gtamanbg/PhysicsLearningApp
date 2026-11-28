import type { Lesson } from '../types';

const r = String.raw;

export const elKirchhoff: Lesson = {
  kind: 'lesson',
  id: 'el-kirchhoff',
  version: 1,
  track: 'el',
  module: 'el-m2',
  title: 'Kirchhoff’s laws for networks with more than one source',
  bgTitle: 'Законите на Кирхоф за вериги с повече от един източник',
  status: 'learner-ready',
  summary: 'When a network cannot be reduced to series and parallel parts — for example two sources feeding one load — Kirchhoff’s current and voltage laws give enough equations to find every current. Assumed directions, sign conventions, a systematic method, and the quicker node-voltage method.',
  minutes: 60,
  objectives: [
    'Explain Kirchhoff’s current law as conservation of charge and the voltage law as conservation of energy per unit charge, and state their conditions.',
    'Apply a consistent sign convention: assumed current directions and the signs of voltage rises and drops around a loop.',
    'Write and solve the equations for a two-loop network with two sources, and interpret negative results.',
    'Use the node-voltage method as a faster check, and recognise when a source is delivering or absorbing energy.',
  ],
  prerequisites: { required: ['el-series-parallel', 'math-simultaneous'], optional: ['el-circuit-diagrams'] },
  math: [
    { skill: 'Solving two simultaneous linear equations', why: 'A two-loop network gives two equations in two unknown currents.', unit: 'math-simultaneous' },
    { skill: 'Signed numbers', why: 'Currents against the assumed direction come out negative.', unit: 'math-arithmetic' },
    { skill: 'Rearranging V = IR', why: 'Each branch is expressed with Ohm’s law.', unit: 'math-rearranging' },
  ],
  opening: {
    question: 'A 12 V battery and a 6 V battery are connected through resistors to the same load. Which way does current flow through the 6 V battery — and can a battery be “pushed backwards”?',
    body: [
      r`Series and parallel rules only work when the circuit can be broken into chains and pairs between two terminals. Two sources feeding one load cannot, and neither can a bridge. Kirchhoff’s two laws, stated in 1845, cover every lumped circuit. They provide one equation per junction and one per loop, enough to find every current.`,
      r`They are listed among the basic outcomes of the electrician standard (РУ 3.1). In practice they explain parallel battery banks, chargers, photovoltaic systems feeding an installation, and why one source can end up absorbing energy from another.`,
    ],
  },
  sections: [
    {
      id: 'laws',
      title: 'Two laws, two conservation principles',
      blocks: [
        { t: 'eq', tex: r`\textstyle\sum I_\text{in} = \sum I_\text{out}`, kind: 'law', formula: 'f-kcl', conditions: 'At any junction (node), for steady currents: charge does not pile up at a point of a conductor.' },
        { t: 'eq', tex: r`\textstyle\sum_\text{closed loop} \Delta V = 0`, kind: 'law', formula: 'f-kvl', conditions: 'Around any closed path in a lumped circuit: the energy gained per coulomb equals the energy lost. Fails when a changing magnetic flux threads the loop (then induction must be included).' },
        { t: 'p', text: r`The **current law** is bookkeeping for charge: whatever flows into a junction per second must flow out. The **voltage law** is bookkeeping for energy: a coulomb that goes once around a loop and returns to its starting point is back at the same potential, so the rises in potential (through sources) equal the drops (across resistances).` },
        { t: 'callout', kind: 'note', title: 'Sign conventions', body: [
          r`**Assume** a direction for each unknown current and draw an arrow. You do not need to guess correctly: a negative answer simply means the current flows the other way.`,
          r`Going around a loop in your chosen direction: crossing a resistor **with** the assumed current is a drop $-IR$; **against** it, a rise $+IR$. Crossing a source from − to + is a rise $+E$; from + to −, a drop $-E$.`,
        ] },
      ],
    },
    {
      id: 'method',
      title: 'A systematic method',
      blocks: [
        { t: 'list', ordered: true, items: [
          'Label every node and assume a direction for each branch current.',
          r`Write the current law at all nodes but one (with $n$ nodes, $n - 1$ equations are independent).`,
          'Write the voltage law around enough independent loops to have as many equations as unknown currents (each new loop must include at least one branch not yet used).',
          'Solve the simultaneous equations; then check with the equation you did not use, and with a power balance.',
        ] },
        { t: 'interactive', id: 'kirchhoff-lab', intro: 'Predict first. Then raise E₂ step by step and watch I₂ change sign at the moment E₂ equals the voltage of node A.' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — two sources, branch-current method',
            situation: r`Source 1 ($E_1 = 12\ \mathrm{V}$, in series with $R_1 = 2\ \Omega$) and source 2 ($E_2 = 6\ \mathrm{V}$, with $R_2 = 3\ \Omega$) both connect between nodes A and B, as does a load $R_3 = 6\ \Omega$. Both + terminals face A. Find all three currents.`,
            known: [r`$E_1 = 12\ \mathrm{V}$, $R_1 = 2\ \Omega$`, r`$E_2 = 6\ \mathrm{V}$, $R_2 = 3\ \Omega$`, r`$R_3 = 6\ \Omega$`],
            unknown: r`$I_1$, $I_2$ (assumed up through each source into A), $I_3$ (assumed down through $R_3$)`,
            model: 'Ideal sources and wires; ohmic resistors; two nodes, three branches, two independent loops.',
            diagram: { fig: 'two-source-circuit', caption: 'The network with assumed current directions.', alt: 'Three vertical branches between top node A and bottom node B: on the left E1 12 V with R1 2 ohms, in the middle E2 6 V with R2 3 ohms, on the right R3 6 ohms. Arrows show I1 and I2 assumed upward into A and I3 downward through R3.' },
            relations: [r`\text{node A: } I_1 + I_2 = I_3`, r`\text{loop 1 (}E_1, R_1, R_3\text{): } E_1 - I_1 R_1 - I_3 R_3 = 0`, r`\text{loop 2 (}E_2, R_2, R_3\text{): } E_2 - I_2 R_2 - I_3 R_3 = 0`],
            rearrange: [r`12 = 2I_1 + 6(I_1 + I_2) = 8I_1 + 6I_2`, r`6 = 3I_2 + 6(I_1 + I_2) = 6I_1 + 9I_2`],
            substitute: [r`3\times\text{(first)} - 2\times\text{(second)}:\ 36 - 12 = 24 I_1 - 12 I_1 \Rightarrow I_1 = 2\ \mathrm{A}`, r`6 = 12 + 9I_2 \Rightarrow I_2 = -\tfrac{2}{3}\ \mathrm{A}`],
            result: r`I_1 = 2\ \mathrm{A},\quad I_2 \approx -0.667\ \mathrm{A},\quad I_3 = I_1 + I_2 \approx 1.33\ \mathrm{A}`,
            interpret: 'I₂ is negative: 0.667 A actually flows DOWN through source 2, entering its + terminal. Source 2 absorbs 6 × 0.667 = 4 W (a rechargeable battery would be charged). Source 1 delivers 24 W, which supplies source 2 and the resistors.',
            check: r`Power balance: $I_1^2R_1 + I_2^2R_2 + I_3^2R_3 = 8 + 1.33 + 10.67 = 20\ \mathrm{W}$ = $24 - 4$ ✓. Voltage of A: $I_3R_3 = 8\ \mathrm{V}$ = $E_1 - I_1R_1 = 12 - 4$ ✓.`,
            commonMistakes: ['Treating a negative current as an error and flipping signs until it is positive — the sign is the answer.', 'Writing the current law at both nodes: the second equation repeats the first.'],
          },
        },
      ],
    },
    {
      id: 'node-voltage',
      title: 'The node-voltage shortcut',
      blocks: [
        { t: 'p', text: r`When all branches connect the same two nodes, choose B as 0 V and let the unknown be the voltage $V_A$ of node A. Each branch current follows from Ohm’s law, and the current law at A gives one equation in one unknown. In larger networks the same idea (nodal analysis) is how circuit-simulation software works.` },
        { t: 'eq', tex: r`\frac{E_1 - V_A}{R_1} + \frac{E_2 - V_A}{R_2} = \frac{V_A}{R_3} \;\Rightarrow\; V_A = \frac{E_1/R_1 + E_2/R_2}{1/R_1 + 1/R_2 + 1/R_3}`, kind: 'consequence', formula: 'f-node-voltage', conditions: 'Two-node network with ideal sources; B taken as 0 V.' },
        {
          t: 'example', example: {
            title: 'Worked example 2 — the same network, one equation',
            style: 'faded',
            situation: r`Repeat Worked example 1 with the node-voltage method.`,
            known: [r`$E_1 = 12\ \mathrm{V}$, $R_1 = 2\ \Omega$; $E_2 = 6\ \mathrm{V}$, $R_2 = 3\ \Omega$; $R_3 = 6\ \Omega$`],
            unknown: r`$V_A$, then the currents`,
            model: 'Node B at 0 V; current law at A.',
            relations: [r`V_A = \frac{E_1/R_1 + E_2/R_2}{1/R_1 + 1/R_2 + 1/R_3}`],
            substitute: [r`V_A = \frac{6 + 2}{\tfrac12 + \tfrac13 + \tfrac16} = \frac{8\ \mathrm{A}}{1\ \mathrm{S}}`],
            result: r`V_A = 8\ \mathrm{V}: \quad I_1 = \frac{12 - 8}{2} = 2\ \mathrm{A},\ I_2 = \frac{6 - 8}{3} \approx -0.667\ \mathrm{A},\ I_3 = \frac{8}{6} \approx 1.33\ \mathrm{A}`,
            interpret: 'The same currents with one equation instead of two. Node A sits above E₂, which is why current is pushed backwards through source 2.',
            check: r`Units: (V/Ω)/(1/Ω) = V ✓. With $E_2 = 9\ \mathrm{V}$ the formula gives $V_A = (6 + 3)/1 = 9\ \mathrm{V} = E_2$, so $I_2 = 0$: the circuit then behaves as if source 2 were absent ($E_1R_3/(R_1 + R_3) = 9\ \mathrm{V}$) ✓.`,
          },
        },
        { t: 'callout', kind: 'limits', title: 'What these models leave out', body: [r`Real batteries and supplies have internal resistance, which appears as an extra series resistor in their branch, and many sources are not ideal at all (current-limited chargers, inverters with control electronics). Connecting sources in parallel in practice involves protection and equipment-specific rules; this lesson concerns only the circuit laws.`] },
      ],
    },
  ],
  practice: [
    { id: 'kl-q1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:kcl'], prompt: r`At a junction, 3.0 A and 1.5 A flow in through two conductors and 2.0 A flows out through a third. What current flows out through the fourth conductor?`, label: 'I =', answer: { value: 2.5, unit: 'A' }, misconceptions: [{ value: 6.5, unit: 'A', tag: 'sign', message: 'Currents flowing out must balance currents flowing in; do not add the outgoing 2.0 A to the incoming ones.' }],
      hints: { concept: 'Total in = total out.', relation: r`$3.0 + 1.5 = 2.0 + I$`, partial: r`$4.5 - 2.0$`, solution: '2.5 A' } },
    { id: 'kl-q2', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:kvl'], prompt: r`A single loop contains a 9 V source and three resistors. The voltages across two of them are 2.5 V and 4.0 V. What is the voltage across the third?`, label: 'V =', answer: { value: 2.5, unit: 'V' }, misconceptions: [{ value: 15.5, unit: 'V', tag: 'sign', message: 'Drops must add up to the rise (9 V), not to more than it.' }],
      hints: { concept: 'Around the loop, rises equal drops.', relation: r`$9 = 2.5 + 4.0 + V$`, partial: r`$9 - 6.5$`, solution: '2.5 V' } },
    { id: 'kl-q3', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:sign-convention'], prompt: 'You solve a network and find I₂ = −0.4 A. What does the minus sign mean?', options: [
      { id: 'a', text: 'You made an algebra mistake', correct: false, explain: 'Not necessarily: the assumed direction was arbitrary.' },
      { id: 'b', text: 'The current is 0.4 A, flowing opposite to the direction you assumed', correct: true, explain: 'Assumed directions are guesses; the sign corrects them.' },
      { id: 'c', text: 'The branch carries no current', correct: false, explain: 'Its size is 0.4 A.' },
      { id: 'd', text: 'Negative currents are impossible, so the circuit cannot exist', correct: false, explain: 'Sign only describes direction relative to the arrow you drew.' },
    ], hints: { concept: 'What did you choose before solving?', relation: 'A direction for each current.', partial: 'The solution corrects that choice.', solution: 'Opposite direction, 0.4 A.' } },
    { id: 'kl-q4', kind: 'multistep', format: 'multi-step', difficulty: 3, skills: ['phys:kirchhoff-network'], prompt: r`Same layout as the worked example, new values: $E_1 = 10\ \mathrm{V}$, $R_1 = 1\ \Omega$; $E_2 = 5\ \mathrm{V}$, $R_2 = 1\ \Omega$; $R_3 = 2\ \Omega$ (both + terminals face node A).`, figure: { fig: 'two-source-circuit', props: { E1: 10, R1: 1, E2: 5, R2: 1, R3: 2 }, caption: 'The two-source network with these values.', alt: 'Three branches between A and B: E1 10 V with R1 1 ohm; E2 5 V with R2 1 ohm; R3 2 ohms.' }, steps: [
      { id: 's1', prompt: 'Voltage of node A (B = 0 V)', label: 'V_A =', answer: { value: 6, unit: 'V' }, errorIfWrong: 'model', misconceptions: [{ value: 7.5, unit: 'V', tag: 'model', message: 'That ignores R₃. Include V_A/R₃ in the current law at A.' }] },
      { id: 's2', prompt: 'Current I₁ (up through source 1)', label: 'I₁ =', answer: { value: 4, unit: 'A' }, errorIfWrong: 'arithmetic' },
      { id: 's3', prompt: 'Current I₂ (assumed up through source 2)', label: 'I₂ =', answer: { value: -1, unit: 'A' }, errorIfWrong: 'sign', misconceptions: [{ value: 1, unit: 'A', tag: 'sign', message: 'Check the sign: E₂ − V_A = 5 − 6 is negative.' }] },
      { id: 's4', prompt: 'Current I₃ through R₃', label: 'I₃ =', answer: { value: 3, unit: 'A' }, errorIfWrong: 'arithmetic' },
    ], hints: { concept: 'Use the node-voltage formula, then Ohm’s law per branch.', relation: r`$V_A = \frac{E_1/R_1 + E_2/R_2}{1/R_1 + 1/R_2 + 1/R_3}$`, partial: r`$V_A = \frac{10 + 5}{1 + 1 + 0.5}$`, solution: 'V_A = 6 V; I₁ = 4 A; I₂ = −1 A; I₃ = 3 A (4 − 1 = 3 ✓)' } },
    { id: 'kl-q5', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:kcl'], prompt: 'Current law at a distribution junction (numbers change each time).', label: 'I =', params: { a: { min: 4, max: 16, step: 1 }, b: { min: 1, max: 10, step: 1 }, c: { min: 0.5, max: 4.5, step: 0.5 } },
      generate: ({ a, b, c }) => ({ prompt: r`A conductor brings $${a + b + c}\ \mathrm{A}$ into a junction. Three conductors leave it: two carry $${a}\ \mathrm{A}$ and $${b}\ \mathrm{A}$. What does the third carry?`, answer: { value: c, unit: 'A' },
        misconceptions: [{ value: a + b, unit: 'A', tag: 'model', message: 'That is the sum of the known outgoing currents. Subtract it from the incoming current.' }],
        hints: { concept: 'In = out.', relation: r`$${a + b + c} = ${a} + ${b} + I$`, partial: r`$I = ${a + b + c} - ${a + b}$`, solution: `${c} A` }, valid: Math.abs(a + b - c) > 0.05 * c }),
      hints: { concept: 'In = out.', relation: 'I_in = ΣI_out', partial: 'Subtract the known outgoing currents.', solution: 'I = I_in − (others)' } },
    { id: 'kl-q6', kind: 'mcq', format: 'prediction', difficulty: 3, skills: ['phys:kirchhoff-network'], prompt: 'Predict: in the network of the worked example, node A is at 8 V. E₂ is now raised from 6 V to 8 V, equal to that node voltage. What happens to the current through source 2?', options: [
      { id: 'a', text: 'It becomes zero, because E₂ now equals V_A', correct: false, explain: 'V_A does not stay at 8 V: raising E₂ raises it too, to (6 + 8/3)/1 ≈ 8.67 V. So I₂ = (8 − 8.67)/3 ≈ −0.22 A.' },
      { id: 'b', text: 'A smaller current still flows backwards, because V_A rises as well', correct: true, explain: 'V_A ≈ 8.67 V and I₂ ≈ −0.22 A: source 2 still absorbs, but less. I₂ reaches zero only at E₂ = 9 V, when V_A = E₁R₃/(R₁ + R₃) = 9 V, as if source 2 were absent. Check both values in the lab.' },
      { id: 'c', text: 'It reverses, and source 2 now delivers energy', correct: false, explain: 'That needs E₂ above 9 V.' },
      { id: 'd', text: 'Nothing changes', correct: false, explain: 'E₂ − V_A changes, so I₂ changes.' },
    ], hints: { concept: 'I₂ = (E₂ − V_A)/R₂ — but V_A depends on E₂ too.', relation: r`$V_A = \frac{E_1/R_1 + E_2/R_2}{1/R_1 + 1/R_2 + 1/R_3}$`, partial: r`$V_A = (6 + 8/3)/1 \approx 8.67\ \mathrm{V}$`, solution: 'I₂ ≈ −0.22 A: still backwards, but smaller. Zero needs E₂ = 9 V.' } },
    { id: 'kl-q7', kind: 'open', format: 'explanation', difficulty: 2, skills: ['phys:kirchhoff-laws'], prompt: 'Explain, without equations, why Kirchhoff’s current law must be true in a steady circuit, and why the voltage law expresses conservation of energy.', rubric: ['Current law: charge is conserved and does not accumulate at a junction in a steady state, so charge per second in equals charge per second out.', 'Voltage law: potential is energy per unit charge; going round a closed loop returns to the same point and potential, so energy gained per coulomb in sources equals energy lost in loads.', 'Mentions a condition or limit (steady currents; no changing magnetic flux through the loop / lumped circuits).'], modelAnswer: 'Charge is conserved, and in a steady circuit it cannot pile up at a junction, so the charge arriving each second must equal the charge leaving: the current law. Voltage is energy per coulomb. A charge that goes round a closed loop ends where it started, at the same potential, so all the energy it gained per coulomb in sources must have been given up in the resistances: the voltage law. Both assume steady, lumped circuits; with changing magnetic flux through a loop, induced emf must be included.',
      hints: { concept: 'Which conserved quantity does each law track?', relation: 'Current law: charge. Voltage law: energy per charge.', partial: 'Closed loop → back to the same potential.', solution: 'See the model answer.' } },
  ],
  review: {
    points: [
      'Current law: Σ I in = Σ I out at a node (conservation of charge).',
      'Voltage law: Σ ΔV = 0 around any closed loop (conservation of energy per charge) — lumped circuits, no changing flux through the loop.',
      'Assume directions; a negative result means the opposite direction. Use n − 1 node equations plus independent loops.',
      'Node-voltage method: one unknown potential for a two-node network.',
      'A source can absorb energy (be charged) when the network pushes current into its + terminal.',
    ],
  },
  connections: [
    { id: 'math-simultaneous', relation: 'foundation', note: 'Solving the resulting equations.' },
    { id: 'el-series-parallel', relation: 'foundation', note: 'Series and parallel rules are special cases.' },
    { id: 'el-ev-storage-res', relation: 'application', note: 'Planned: batteries, chargers and PV sources sharing a network.' },
    { id: 'col-rc-circuits', relation: 'extension', note: 'Planned college treatment with capacitors and differential equations.' },
  ],
  sources: [
    { source: 'osx-cp2e', locator: 'Chapter 21 “Circuits and DC Instruments”, section 21.3 “Kirchhoff’s Rules”', usedFor: 'The two rules, sign conventions, worked approach.' },
    { source: 'osx-up2', locator: 'Chapter 10 “Direct-Current Circuits”, section 10.3 “Kirchhoff’s Rules”', usedFor: 'Systematic method and independence of equations.' },
    { source: 'bg-dos-071302', locator: 'Section 3.2, ЕРУ 3, РУ 3.1', usedFor: 'Scope: Ohm’s and Kirchhoff’s laws; circuits with one and more loads.' },
  ],
  glossary: ['kirchhoff-current', 'kirchhoff-voltage', 'junction', 'emf', 'simultaneous-equations'],
  formulas: ['f-kcl', 'f-kvl', 'f-node-voltage'],
  scopeNote: 'Universal physics: Kirchhoff’s laws. Simplified: ideal sources. Jurisdiction and equipment rules: connecting real sources in parallel (batteries, PV, generators) requires protection and is taught and supervised in training.',
};
