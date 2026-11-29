import type { Lesson } from '../types';

const r = String.raw;

export const elEarthingSystems: Lesson = {
  kind: 'lesson',
  id: 'el-earthing-systems',
  version: 1,
  track: 'el',
  module: 'el-m6',
  title: 'Earthing systems: TN-S, TN-C, TN-C-S, TT and IT',
  bgTitle: 'Системи на заземяване: TN-S, TN-C, TN-C-S, TT и IT',
  status: 'learner-ready',
  summary: 'What the letters of TN-S, TN-C, TN-C-S, TT and IT mean; how each system connects the supply’s star point and the installation’s exposed metal to earth; how this changes the path, size and duration of fault current and the touch voltage; why TT installations depend on RCDs; and why a broken PEN conductor — or a neutral bridged to the protective terminal in a socket — is so dangerous.',
  minutes: 60,
  objectives: [
    'Decode the earthing-system letters (first letter: supply to earth; second: exposed parts; then S, C or C-S) and draw TN-S, TN-C, TN-C-S and TT arrangements.',
    'Trace the fault-current path for a line-to-case fault in TN and TT systems, and estimate fault current and touch voltage from illustrative impedances.',
    'Explain why a circuit-breaker clears a TN fault quickly but generally not a TT fault, and why RCDs are essential in TT.',
    'Explain the hazards of a broken PEN conductor and of bridging N to PE, and describe the purpose of IT systems.',
  ],
  prerequisites: { required: ['el-protection', 'el-single-phase'], optional: ['el-three-phase', 'el-fault-finding', 'el-energy-system'] },
  math: [
    { skill: 'Ohm’s law and series resistances', why: 'Fault current = U₀ divided by the sum of impedances in the loop.', unit: 'math-rearranging' },
    { skill: 'Ratios', why: 'Touch voltage is the share of U₀ across the protective path.', unit: 'math-fractions-ratios' },
  ],
  opening: {
    question: 'Two houses have the same appliance with the same insulation fault. In one, the circuit-breaker trips instantly; in the other, nothing happens and the metal case stays at over 200 V. What is different — and what would have saved the second house?',
    body: [
      r`The {l:el-protection|protection lesson} showed the idea of fault protection: connect exposed metal to earth so that an insulation fault causes a large current and a quick disconnection. How large that current is depends on the path it must take back to the transformer’s star point — and that path is set by the **earthing system** of the supply and installation.`,
      r`Older and newer Bulgarian buildings are supplied through different systems, and which one is present changes what protection is required. The rules belong to your course; this lesson explains the physics behind them (ДОС 071302, РУ 3.4, 4.2).`,
    ],
  },
  sections: [
    {
      id: 'letters',
      title: 'What the letters mean',
      blocks: [
        { t: 'table', head: ['Position', 'Letter', 'Meaning'], rows: [
          ['1st: the supply', 'T', 'a point of the supply (usually the star point) is connected directly to earth'],
          ['', 'I', 'the supply is isolated from earth, or earthed through a high impedance'],
          ['2nd: the exposed metal of the installation', 'T', 'connected to its own earth electrode, independent of the supply earth'],
          ['', 'N', 'connected by conductors to the supply’s earthed point'],
          ['Further letters (TN only)', 'S', 'separate neutral (N) and protective (PE) conductors'],
          ['', 'C', 'combined: one PEN conductor serves as both'],
          ['', 'C-S', 'combined in part of the system (usually the supply), separate in the rest'],
        ], caption: 'Letter code used in IEC 60364 (named only; rules not quoted).' },
        { t: 'figure', figure: { fig: 'earthing-diagram', props: { system: 'TN-C-S' }, caption: 'TN-C-S: a PEN conductor in the supply cable is split into N and PE at the origin of the installation.', alt: 'Supply transformer with its star point earthed. Line L and a combined PEN conductor run to the origin of the installation, where the PEN is split into a neutral N and a protective conductor PE; the appliance’s load is between L and N and its metal case is on PE.' } },
        { t: 'p', text: r`**TN-S**: N and PE are separate all the way from the transformer. **TN-C**: one PEN conductor all the way, with exposed metal connected to it — found in older installations with two-wire final circuits. **TN-C-S**: PEN in the supply network, split into N and PE at the building’s origin (main earthing terminal), separate from there on; common for newer connections to networks with PEN conductors. **TT**: the supply’s star point is earthed at the transformer, but the installation’s exposed metal is connected to the **consumer’s own earth electrode**; the only link between the two earths is the soil. **IT**: the supply is not directly earthed, so a first insulation fault causes almost no current and need not disconnect — used where continuity is vital (for example in some medical and industrial settings), with insulation monitoring to report the first fault.` },
      ],
    },
    {
      id: 'tn',
      title: 'Faults in TN systems: a metal path back to the transformer',
      blocks: [
        { t: 'p', text: r`In every TN system a line-to-case fault current flows through metal: line conductor → case → PE (or PEN) → the transformer’s star point. The loop impedance is small, typically below about an ohm or two, so the fault current is hundreds of amperes and the circuit-breaker trips magnetically in a fraction of a second. While it flows, the case is at the voltage across the protective conductor — a substantial touch voltage, but only for a very short time.` },
        { t: 'eq', tex: r`I_f = \frac{U_0}{Z_s}, \qquad U_\text{touch} \approx I_f R_{PE}\ (\text{TN}), \quad U_\text{touch} \approx I_f R_A\ (\text{TT})`, kind: 'model', formula: 'f-fault-current', conditions: 'U₀ = nominal voltage to earth (230 V); Z_s = total impedance of the fault loop; resistances only. Illustrative arithmetic — real loop impedances are measured, and required values come from the rules.' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — a fault in a TN-S installation',
            situation: r`In a TN-S installation the line conductor touches the metal case of an appliance. Illustrative impedances: supply 0.10 Ω, circuit line conductor 0.35 Ω, protective conductor 0.35 Ω. The circuit has a 16 A type B circuit-breaker (magnetic trip at 5 × 16 = 80 A or more). Estimate the fault current and the touch voltage.`,
            known: [r`$U_0 = 230\ \mathrm{V}$`, r`$Z_s = 0.10 + 0.35 + 0.35 = 0.80\ \Omega$`, r`$R_{PE} = 0.35\ \Omega$`],
            unknown: r`$I_f$, $U_\text{touch}$`,
            model: 'Resistive loop, bolted fault, illustrative values.',
            diagram: { fig: 'earthing-diagram', props: { system: 'TN-S', fault: 'line-case' }, caption: 'The fault path in TN-S, highlighted.', alt: 'TN-S diagram with the fault path from the line conductor through the metal case and the protective conductor back to the transformer highlighted.' },
            relations: [r`I_f = U_0/Z_s`, r`U_\text{touch} = I_f R_{PE}`],
            substitute: [r`I_f = 230/0.80 = 287.5\ \mathrm{A}`, r`U_\text{touch} = 287.5 \times 0.35`],
            result: r`I_f \approx 290\ \mathrm{A} \ (> 80\ \mathrm{A}:\ \text{magnetic trip}), \qquad U_\text{touch} \approx 100\ \mathrm{V}\ \text{for a fraction of a second}`,
            interpret: 'The protective conductor turns a dangerous fault into a large current that the breaker clears almost at once. The same arithmetic applies to TN-C and TN-C-S, because the return path is metal in all three.',
            check: r`$287.5 \times 0.80 = 230$ ✓; touch voltage less than half of 230 V because the protective conductor is about half of the loop.`,
          },
        },
      ],
    },
    {
      id: 'tt',
      title: 'Faults in TT systems: the soil in the loop',
      blocks: [
        { t: 'p', text: r`In a TT system the fault current must leave through the consumer’s earth electrode, cross the soil and return through the supply’s electrode. Electrode resistances are measured in ohms to tens or hundreds of ohms, depending on soil and moisture. The fault current is therefore only a few amperes — far too small to trip an ordinary circuit-breaker — while almost all of the 230 V appears between the case and the ground under your feet.` },
        {
          t: 'example', example: {
            title: 'Worked example 2 — the same fault in a TT installation',
            style: 'faded',
            situation: r`The same appliance fault occurs in a TT installation whose earth electrode has $R_A = 50\ \Omega$; the supply electrode has $R_B = 2\ \Omega$; supply and line conductor together 0.45 Ω (illustrative).`,
            known: [r`$U_0 = 230\ \mathrm{V}$`, r`$Z_s = 0.45 + 50 + 2 = 52.45\ \Omega$`, r`$R_A = 50\ \Omega$`],
            unknown: r`$I_f$, $U_\text{touch}$`,
            model: 'Resistive loop through two electrodes and the soil.',
            relations: [r`I_f = U_0/Z_s`, r`U_\text{touch} = I_f R_A`],
            substitute: [r`I_f = 230/52.45 \approx 4.39\ \mathrm{A}`, r`U_\text{touch} = 4.39 \times 50`],
            result: r`I_f \approx 4.4\ \mathrm{A}\ (\text{no trip of a 16 A breaker}),\quad U_\text{touch} \approx 219\ \mathrm{V}\ \text{indefinitely}`,
            interpret: 'Without an RCD this is lethal and silent. To an RCD, however, 4.4 A of current leaving through earth instead of returning on N is an enormous residual current — about 150 times 30 mA — so it disconnects quickly. TT installations rely on RCDs for fault protection.',
            check: r`Lower $R_A$ helps but cannot reach TN-like currents: even $R_A = 1\ \Omega$ gives only about $230/3.45 \approx 67\ \mathrm{A}$ ✓.`,
          },
        },
        { t: 'interactive', id: 'earthing-lab', intro: 'Predict first. Then compare the systems for a line-to-case fault, vary R_A in TT, add an RCD, and try a neutral/PEN break.' },
      ],
    },
    {
      id: 'pen',
      title: 'Broken PEN conductors and bridged neutrals',
      blocks: [
        { t: 'p', text: r`In TN-C, the PEN conductor is also the protective conductor. If it breaks while a load is switched on, everything connected to it beyond the break — including metal cases — is joined to the line through that load and rises to about 230 V, and no current flows that could trip anything. The same can happen in the whole building if a supply PEN breaks in TN-C-S. That is why PEN conductors are subject to strict requirements (minimum sizes, no switching, repeated earthing in networks), and why newer final circuits use separate N and PE conductors.` },
        { t: 'callout', kind: 'safety', title: 'Never bridge N to the protective terminal', body: [r`In installations without a protective conductor, it may seem convenient to link a socket’s earth terminal to its neutral. This turns the socket into a miniature TN-C system with a single, unprotected path: if that neutral breaks or line and neutral are swapped anywhere upstream, the metal cases of connected appliances become live — with no fault current to warn anyone. The proper remedy is the one your course and the applicable rules prescribe (for example, adding a protective conductor and RCD protection), carried out by authorised persons.`] },
        { t: 'callout', kind: 'jurisdiction', title: 'Which system, which rules', body: [r`Which earthing systems are used, what loop impedances and electrode resistances are acceptable, where RCDs are required, and how existing installations without protective conductors are dealt with are set by the standards and regulations in force in Bulgaria and taught in your course. None of those requirements is stated here; the numbers in this lesson are illustrations.`] },
      ],
    },
  ],
  practice: [
    { id: 'es2-q1', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:earthing-systems'], prompt: 'What does “TN-C-S” describe?', options: [
      { id: 'a', text: 'Supply earthed; exposed metal connected to the supply’s earthed point; N and PE combined (PEN) in part of the system and separate in the rest', correct: true, explain: 'Usually PEN in the supply, split at the origin.' },
      { id: 'b', text: 'Exposed metal on the consumer’s own earth electrode', correct: false, explain: 'That is TT.' },
      { id: 'c', text: 'Supply isolated from earth', correct: false, explain: 'That is IT.' },
      { id: 'd', text: 'Separate N and PE all the way from the transformer', correct: false, explain: 'That is TN-S.' },
    ], hints: { concept: 'Read the letters in order.', relation: 'T, N, then C-S.', partial: 'C-S: combined, then separate.', solution: 'Answer a.' } },
    { id: 'es2-q2', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:fault-current'], prompt: r`Illustrative: in a TN system the fault-loop impedance for a line-to-case fault is 1.2 Ω at 230 V. Estimate the fault current.`, label: 'I_f =', answer: { value: 191.67, unit: 'A' }, misconceptions: [{ value: 276, unit: 'A', tag: 'algebra', message: 'Divide the voltage by the impedance: I = U₀/Z_s.' }],
      hints: { concept: 'Ohm’s law for the fault loop.', relation: r`$I_f = U_0/Z_s$`, partial: r`$230/1.2$`, solution: '≈ 192 A' } },
    { id: 'es2-q3', kind: 'multistep', format: 'multi-step', difficulty: 3, skills: ['phys:fault-current', 'phys:earthing-systems'], prompt: r`Illustrative TT installation: consumer electrode $R_A = 80\ \Omega$, supply electrode $R_B = 2\ \Omega$, supply and line conductor 0.5 Ω. A line-to-case fault occurs.`, figure: { fig: 'earthing-diagram', props: { system: 'TT', fault: 'line-case' }, caption: 'TT fault path through two electrodes and the soil.', alt: 'TT diagram with the fault path highlighted from the line conductor through the case, the PE, the consumer electrode, the soil and the supply electrode back to the transformer.' }, steps: [
      { id: 's1', prompt: 'Fault current', label: 'I_f =', answer: { value: 2.7879, unit: 'A' }, errorIfWrong: 'model', misconceptions: [{ value: 2.875, unit: 'A', tag: 'model', message: 'Include every part of the loop: 0.5 + 80 + 2 Ω.' }] },
      { id: 's2', prompt: 'Touch voltage of the metal case (across R_A)', label: 'U_touch =', answer: { value: 223.03, unit: 'V' }, errorIfWrong: 'arithmetic' },
    ], hints: { concept: 'The soil and both electrodes are in the loop.', relation: r`$I_f = U_0/(0.5 + R_A + R_B)$; $U = I_f R_A$`, partial: r`$230/82.5$`, solution: '≈ 2.79 A; ≈ 223 V — a 16 A breaker will not trip; an RCD will' } },
    { id: 'es2-q4', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:earthing-systems'], prompt: 'Why are RCDs essential for fault protection in TT installations?', options: [
      { id: 'a', text: 'Earth-fault currents through two electrodes and the soil are only a few amperes — too small for circuit-breakers — but huge compared with an RCD’s 30 mA', correct: true, explain: 'The RCD responds to current that does not return on the neutral.' },
      { id: 'b', text: 'Because TT has no neutral', correct: false, explain: 'TT has a neutral; it is the exposed metal that has its own electrode.' },
      { id: 'c', text: 'Because circuit-breakers do not work on AC', correct: false, explain: 'They do; the current is simply too small.' },
      { id: 'd', text: 'Because the touch voltage in TT is always low', correct: false, explain: 'It can be close to 230 V.' },
    ], hints: { concept: 'How big is the fault current in TT?', relation: 'U₀/(R_A + R_B + …).', partial: 'Compare with 80 A and with 30 mA.', solution: 'Answer a.' } },
    { id: 'es2-q5', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:pen'], prompt: 'In a TN-C installation the PEN conductor breaks while a kettle is switched on. What is the main hazard?', options: [
      { id: 'a', text: 'Metal cases connected to the PEN beyond the break rise to about 230 V, and nothing trips', correct: true, explain: 'They are joined to the line through the kettle; no current flows to cause a disconnection.' },
      { id: 'b', text: 'The kettle draws a very large current and the breaker trips', correct: false, explain: 'With the return path broken, no current flows.' },
      { id: 'c', text: 'The RCD trips immediately', correct: false, explain: 'An RCD cannot be used on a combined PEN.' },
      { id: 'd', text: 'There is no hazard; the kettle just stops', correct: false, explain: 'The protective function was carried by the broken conductor.' },
    ], hints: { concept: 'What else is connected to the PEN?', relation: 'The metal cases.', partial: 'What potential does a broken PEN take?', solution: 'Answer a.' } },
    { id: 'es2-q6', kind: 'mcq', format: 'prediction', difficulty: 2, skills: ['phys:earthing-systems'], prompt: 'Predict: in a TN-S installation the neutral (not the PE) breaks upstream of an appliance that is switched on. What happens to the appliance’s metal case?', options: [
      { id: 'a', text: 'It stays at earth potential: PE is separate and intact; the appliance simply stops', correct: true, explain: 'Separating N and PE is exactly what protects against this.' },
      { id: 'b', text: 'It rises to 230 V', correct: false, explain: 'That happens when the broken conductor is also the protective conductor (PEN).' },
      { id: 'c', text: 'The breaker trips', correct: false, explain: 'No current flows: nothing trips.' },
      { id: 'd', text: 'It rises to 400 V', correct: false, explain: 'No conductor in a single-phase circuit is at 400 V to earth.' },
    ], hints: { concept: 'Is the case connected to N or to PE?', relation: 'In TN-S, to PE.', partial: 'Is PE intact?', solution: 'Stays at earth.' } },
    { id: 'es2-q7', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:pen'], prompt: 'Why is linking a socket’s protective terminal to its neutral terminal dangerous?', options: [
      { id: 'a', text: 'If the neutral breaks or L and N are swapped upstream, the appliance case becomes live with nothing to disconnect it', correct: true, explain: 'The case depends on a current-carrying conductor that can be lost or reversed.' },
      { id: 'b', text: 'It makes the appliance consume more energy', correct: false, explain: 'Energy use is unaffected.' },
      { id: 'c', text: 'It always trips the circuit-breaker', correct: false, explain: 'It usually trips nothing — that is the danger.' },
      { id: 'd', text: 'It is safe as long as the neutral is earthed at the transformer', correct: false, explain: 'Only while the neutral path is intact and correctly connected.' },
    ], hints: { concept: 'What would the case be connected to?', relation: 'A current-carrying neutral.', partial: 'What if it breaks?', solution: 'Answer a.' } },
    { id: 'es2-q8', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:fault-current'], prompt: 'Touch voltage in a TT fault (numbers change each time).', label: 'U_touch =', params: { RA: { min: 10, max: 150, step: 10 } },
      generate: ({ RA }) => {
        const I = 230 / (RA + 2.5), U = I * RA;
        return { prompt: r`Illustrative TT fault: consumer electrode $R_A = ${RA}\ \Omega$; supply electrode and conductors together $2.5\ \Omega$. What is the touch voltage of the faulty case (the voltage across R_A)?`, answer: { value: U, unit: 'V' },
          misconceptions: [{ value: I, unit: 'V', tag: 'model', message: 'That is the fault current in amperes. Multiply it by R_A.' }],
          hints: { concept: 'Series circuit: share of 230 V across R_A.', relation: r`$U = 230 \times R_A/(R_A + 2.5)$`, partial: r`$I = 230/${RA + 2.5}$`, solution: `≈ ${U.toPrecision(3)} V` }, valid: U < 0.99 * 230 };
      },
      hints: { concept: 'Voltage divider.', relation: 'U = 230 R_A/(R_A + 2.5)', partial: 'Find the current first.', solution: 'Compute.' } },
    { id: 'es2-q9', kind: 'open', format: 'explanation', difficulty: 2, skills: ['phys:earthing-systems'], prompt: 'Compare what happens during a line-to-case fault in a TN-S and in a TT installation, and explain why the protective measures differ.', rubric: ['TN-S: metal return path via PE to the star point; low loop impedance; fault current of hundreds of amperes; the circuit-breaker trips quickly; touch voltage brief.', 'TT: return path through the consumer electrode, soil and supply electrode; loop impedance of tens of ohms; a few amperes; breaker does not trip; touch voltage near 230 V persists.', 'Hence TT relies on RCDs (residual current ≫ 30 mA), while TN can use overcurrent devices for fault protection (with RCDs for additional protection as required).'], modelAnswer: 'In TN-S the fault current returns to the transformer through the protective conductor, a metal path of low impedance, so it is hundreds of amperes and the circuit-breaker trips magnetically almost at once; the touch voltage on the case lasts only a moment. In TT it must flow through the consumer’s earth electrode, the soil and the supply electrode, adding tens of ohms, so it is only a few amperes: an ordinary breaker does not react, and the case stays close to 230 V. An RCD, however, sees those few amperes as a huge residual current and disconnects. So TN installations can achieve fault protection with overcurrent devices, while TT installations depend on RCDs.',
      hints: { concept: 'Trace both return paths.', relation: 'Metal vs soil.', partial: 'Compare the resulting currents with what each device needs.', solution: 'See the model answer.' } },
  ],
  review: {
    points: [
      'Letters: 1st (supply) T earthed / I isolated; 2nd (exposed metal) T own electrode / N connected to the supply’s earthed point; then S separate, C combined (PEN), C-S combined then separate.',
      'TN: metal fault path → hundreds of amperes → fast breaker trip; touch voltage ≈ I_f R_PE, brief.',
      'TT: fault path through electrodes and soil → a few amperes → breakers do not trip; touch voltage ≈ I_f R_A, near 230 V → RCDs essential.',
      'Broken PEN (TN-C, or supply PEN in TN-C-S): metal cases rise to about 230 V and nothing trips. Never bridge N to PE in a socket.',
      'IT: first fault causes no disconnection; insulation monitoring reports it.',
    ],
  },
  connections: [
    { id: 'el-protection', relation: 'foundation', note: 'Fault protection, circuit-breakers and RCDs.' },
    { id: 'el-single-phase', relation: 'foundation', note: 'L, N and PE; broken neutrals.' },
    { id: 'el-fault-finding', relation: 'application', note: 'Reasoning from symptoms to faults.' },
    { id: 'el-conductor-resistance', relation: 'application', note: 'Conductor resistance adds to the fault loop.' },
    { id: 'el-regulations-bg', relation: 'extension', note: 'Planned: the Bulgarian rules, from verified documents.' },
  ],
  sources: [
    { source: 'osx-cp2e', locator: 'Chapter 23, section 23.8 “Electrical Safety: Systems and Devices”', usedFor: 'Earthing of exposed metal, three-wire systems, ground-fault interrupters (RCDs).' },
    { source: 'iec-60364', locator: 'Types of system earthing (letter code TN-S, TN-C, TN-C-S, TT, IT), named only; Part 4-41 concepts', usedFor: 'The letter code and the general concepts. No requirements, values or tables are quoted.' },
    { source: 'iec-61008-1', locator: 'RCD operating characteristics (named only)', usedFor: 'The 30 mA rated residual operating current used as an example.' },
    { source: 'bg-dos-071302', locator: 'Section 3.2, ЕРУ 3 (РУ 3.4) and ЕРУ 4 (РУ 4.2)', usedFor: 'Scope: hazards and safety measures; components of the power system.' },
  ],
  glossary: ['earthing-system', 'tn-s-system', 'tn-c-system', 'tn-c-s-system', 'tt-system', 'it-system', 'earth-electrode', 'main-earthing-terminal', 'pen-conductor', 'touch-voltage', 'fault-loop', 'rcd'],
  formulas: ['f-fault-current'],
  scopeNote: 'Universal physics: series circuits, Ohm’s law for fault loops, residual current. Simplified: resistive loops, illustrative impedances, one fault at a time. Jurisdiction-dependent: which systems are used, acceptable loop impedances and electrode resistances, RCD requirements, and the treatment of older installations — taught from the rules in your course.',
};
