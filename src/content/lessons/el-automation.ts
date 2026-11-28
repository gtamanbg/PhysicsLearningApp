import type { Lesson } from '../types';

const r = String.raw;

export const elAutomationBasics: Lesson = {
  kind: 'lesson',
  id: 'el-automation-basics',
  version: 1,
  track: 'el',
  module: 'el-m7',
  title: 'Relays, contactors and control circuits',
  bgTitle: 'Релета, контактори и вериги за управление',
  status: 'learner-ready',
  summary: 'How an electromagnet lets a small control current switch a large load: relays and their NO/NC contacts, pull-in and drop-out, contactors with main and auxiliary contacts and overload relays, and the classic start/stop circuit with a self-holding contact — why it does not restart after a power cut, why Stop is normally closed, and how interlocks work.',
  minutes: 60,
  objectives: [
    'Explain how a relay works (coil, core, armature, spring, contacts), identify NO, NC and changeover contacts and their usual terminal numbers, and explain why a relay releases at a lower voltage than it operates.',
    'Calculate coil current and power and compare them with the power switched by the contacts; explain why control and power circuits are separated.',
    'Describe a contactor (main and auxiliary contacts, overload relay) and why its rating depends on the kind of load.',
    'Trace a start/stop circuit with a self-holding contact through a sequence of events, and explain fail-safe features: normally-closed Stop, no automatic restart, interlocks.',
  ],
  prerequisites: { required: ['el-magnetism-induction'], optional: ['el-circuit-diagrams', 'el-power-efficiency', 'el-protection'] },
  math: [
    { skill: 'Ohm’s law and power', why: 'Coil current I = V/R and coil power V²/R.', unit: 'math-rearranging' },
    { skill: 'Ratios and orders of magnitude', why: 'Switched power is often thousands of times the coil power.', unit: 'math-powers' },
  ],
  opening: {
    question: 'A machine is running. The power fails for two seconds and comes back. Should the machine start again by itself? What in its control circuit decides this?',
    body: [
      r`A relay or contactor is an {l:el-magnetism-induction|electromagnet} that moves contacts. A small current in its coil — from a push button, a thermostat, a timer or a controller — switches a much larger current in a separate circuit. Combining contacts gives logic: “run while Start has been pressed and Stop has not”, “never both directions at once”.`,
      r`The electrician standard includes installing automation, signalling and control systems (ДОС 071302, РУ 13.2). This lesson covers the physics and the circuit logic; wiring, testing and commissioning real control panels are practical skills learned under supervision.`,
    ],
  },
  sections: [
    {
      id: 'relay',
      title: 'The relay',
      blocks: [
        { t: 'figure', figure: { fig: 'relay-anatomy', caption: 'An electromagnetic relay with a changeover contact, coil not energised.', alt: 'Relay cross-section: a coil (terminals A1 and A2) on an iron core and yoke; a hinged armature held up by a spring; a moving contact COM (11) resting on the normally-closed contact NC (12) above it; the normally-open contact NO (14) below.' } },
        { t: 'p', text: r`Current in the **coil** magnetises the iron core, which pulls the hinged **armature** against a **spring**; the armature moves the contacts. A **normally-open (NO)** contact closes when the coil is energised; a **normally-closed (NC)** contact opens; a **changeover** contact has a common terminal that moves from NC to NO. “Normally” means “with the coil not energised”. Common terminal numbering for relays and auxiliary contacts uses a second digit 1–2 for NC (e.g. 11–12, 21–22) and 3–4 for NO (13–14); coil terminals are A1–A2. Real drawings and data sheets are the authority.` },
        { t: 'p', text: r`Once the armature has closed, the air gap in the magnetic circuit is small, so the same coil current produces a much stronger pull. A relay therefore **holds** at a lower voltage than it needs to **pull in**, and only **drops out** when the voltage falls well below its rating. This hysteresis keeps it from chattering when the voltage wobbles. AC coils add a shading ring to the core so that the pull does not fall to zero twice per cycle.` },
        {
          t: 'example', example: {
            title: 'Worked example 1 — coil power versus switched power',
            situation: r`A relay has a 24 V DC coil of resistance 480 Ω. Its contacts switch a 2.0 kW heater on 230 V. Compare the power in the coil with the power switched.`,
            known: [r`$V_\text{coil} = 24\ \mathrm{V}$, $R_\text{coil} = 480\ \Omega$`, r`$P_\text{load} = 2000\ \mathrm{W}$ at $230\ \mathrm{V}$`],
            unknown: r`$I_\text{coil}$, $P_\text{coil}$, $I_\text{load}$, ratio`,
            model: 'DC coil as a resistance; resistive load.',
            relations: [r`I = V/R`, r`P = V^2/R`, r`I_\text{load} = P/V`],
            substitute: [r`I_\text{coil} = 24/480 = 0.050\ \mathrm{A}`, r`P_\text{coil} = 24^2/480 = 1.2\ \mathrm{W}`, r`I_\text{load} = 2000/230 \approx 8.7\ \mathrm{A}`],
            result: r`P_\text{load}/P_\text{coil} = 2000/1.2 \approx 1700`,
            interpret: 'A 50 mA signal at a safe low voltage controls a mains load of almost 9 A, and the two circuits are electrically separate: the contacts are insulated from the coil. That is the point of a relay.',
            check: r`$P = VI = 24 \times 0.050 = 1.2\ \mathrm{W}$ ✓.`,
            commonMistakes: ['Assuming the coil carries the load current.', 'Choosing a relay by its coil voltage only: the contact rating (voltage, current, kind of load) is a separate specification.'],
          },
        },
      ],
    },
    {
      id: 'contactor',
      title: 'Contactors and overload relays',
      blocks: [
        { t: 'p', text: r`A **contactor** is a relay built for power circuits: usually three **main contacts** (one per phase) with arc chutes to quench the arc that forms when a loaded contact opens, plus small **auxiliary contacts** for control and signalling. Breaking current is harder with motors and other inductive loads (the coil’s induced voltage sustains the arc) and with motor starting currents, so contactor ratings depend on the kind of load: standards define **utilisation categories**, for example AC-1 for non-inductive or slightly inductive loads and AC-3 for squirrel-cage motors. A contactor driving a motor is usually combined with an **overload relay** that senses sustained overcurrent (thermally or electronically) and opens a control contact (often 95–96) to drop the contactor out.` },
        { t: 'table', head: ['', 'Relay', 'Contactor'], rows: [
          ['Typical use', 'signals, small loads, control logic', 'motors, heaters, lighting groups'],
          ['Contacts', 'one to a few, often changeover', 'main poles (often 3) + auxiliary contacts'],
          ['Arc handling', 'small contacts', 'arc chutes, double-break contacts'],
          ['Rating depends on', 'contact voltage/current, load type', 'utilisation category (AC-1, AC-3 …), voltage, current'],
        ], caption: 'Broad distinctions only; manufacturers’ data and the applicable standards define actual ratings.' },
      ],
    },
    {
      id: 'control',
      title: 'Start/stop control with a self-holding contact',
      blocks: [
        { t: 'figure', figure: { fig: 'latching-circuit', caption: 'The start/stop circuit, contactor released. The power circuit is simplified to one line.', alt: 'Control circuit: control supply, overload contact F (95–96, normally closed), Stop button S1 (normally closed), then in parallel the Start button S2 (normally open) and the contactor’s own auxiliary contact K 13–14, then the coil of contactor K. Power circuit: supply through K’s main contact to motor M, which is stopped.' } },
        { t: 'p', text: r`Pressing **Start** energises the coil; the contactor closes its main contacts and also its auxiliary contact 13–14, which is wired **in parallel with Start**. When Start springs back, the coil stays energised through its own contact: the circuit **holds itself** (self-holding or latching). Pressing **Stop**, which is normally closed and in series, breaks the coil circuit; the auxiliary contact opens with the contactor, so releasing Stop does not restart anything. The overload contact acts like an automatic Stop.` },
        { t: 'eq', tex: r`K_\text{next} = \text{supply} \land \lnot\,\text{OL} \land \lnot\,\text{Stop} \land (\text{Start} \lor K)`, kind: 'model', formula: 'f-latch', conditions: 'Logic of the self-holding circuit (∧ = and, ∨ = or, ¬ = not). Ignores contactor delays and drop-out voltage.' },
        { t: 'interactive', id: 'latching-lab', intro: 'Predict first. Then start the motor, cut and restore the supply, trip the overload, and try the circuit without its self-holding contact.' },
        {
          t: 'example', example: {
            title: 'Worked example 2 — tracing a sequence of events',
            style: 'faded',
            situation: r`Starting with the motor stopped: (1) Start is pressed; (2) Start is released; (3) the supply fails; (4) the supply returns; (5) Stop is pressed and released. What is the contactor’s state after each step?`,
            known: ['Self-holding contact fitted; overload not tripped.'],
            unknown: 'K after each step',
            model: 'Logic model of the circuit.',
            relations: [r`K_\text{next} = \text{supply} \land \lnot\,\text{OL} \land \lnot\,\text{Stop} \land (\text{Start} \lor K)`],
            substitute: [r`(1)\ 1 \land 1 \land 1 \land (1 \lor 0) = 1;\quad (2)\ 1 \land 1 \land 1 \land (0 \lor 1) = 1`, r`(3)\ \text{supply} = 0 \Rightarrow K = 0;\quad (4)\ 1 \land 1 \land 1 \land (0 \lor 0) = 0`],
            result: r`K:\ \text{on, on, off, off, off}`,
            interpret: 'After the power cut the motor stays stopped until someone presses Start deliberately. This protects people who might be working on a machine that has “stopped” — one of the reasons for this circuit.',
            check: 'Step 5: K is already off; Stop keeps it off ✓. Try the same sequence in the lab.',
          },
        },
        { t: 'callout', kind: 'note', title: 'Why Stop is normally closed', body: [r`If Stop were a normally-open button that energised something to stop the machine, a broken wire or a failed contact would make Stop useless — and nobody would notice until it was needed. With a normally-closed Stop in series with the coil, a broken wire stops the machine instead. Failing towards the safe state is a general principle of control design.`] },
        { t: 'p', text: r`**Interlocks** use the same logic. A motor reversed by two contactors (forward and reverse) must never have both closed, because that would short two phases. Each contactor’s coil is therefore fed through a **normally-closed auxiliary contact of the other**: while one is energised, the other cannot pull in. Mechanical interlocks between the two contactors are often added as well.` },
      ],
    },
    {
      id: 'sensors',
      title: 'Sensors, signalling and controllers',
      blocks: [
        { t: 'p', text: r`Many sensors are simply contacts placed in a control circuit: limit switches and door switches, thermostats and pressure switches, float switches, motion (PIR) and light sensors. Signal lamps show states (running, tripped), often fed through auxiliary contacts. Timer relays add delays (switch-on delay, switch-off delay, staircase timers). In larger systems a programmable controller (PLC) reads the sensors and drives the coils, replacing much of the wired relay logic — but the coils, contacts and electromagnets underneath are the same.` },
        { t: 'callout', kind: 'supervised', title: 'Real control panels', body: [r`Emergency-stop functions, safety interlocks of machines and control-panel construction have their own requirements in standards and regulations, which your course teaches; none are stated here. Wiring, testing and commissioning control circuits are done under supervision, with the circuits isolated as your training requires.`] },
      ],
    },
  ],
  practice: [
    { id: 'ra-q1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:relay-coil'], prompt: r`A relay has a 12 V DC coil with a resistance of 160 Ω. What current does the coil draw?`, label: 'I =', answer: { value: 0.075, unit: 'A' }, misconceptions: [{ value: 13.333, unit: 'A', tag: 'algebra', message: 'Divide voltage by resistance: I = V/R.' }],
      hints: { concept: 'The coil is a resistance (for DC).', relation: r`$I = V/R$`, partial: r`$12/160$`, solution: '0.075 A = 75 mA' } },
    { id: 'ra-q2', kind: 'mcq', format: 'diagram', difficulty: 1, skills: ['phys:relay-contacts'], prompt: 'A relay with a changeover contact (11 COM, 12 NC, 14 NO) is not energised. Which terminals are connected?', options: [
      { id: 'a', text: '11 and 12', correct: true, explain: 'NC = closed when the coil is not energised.' },
      { id: 'b', text: '11 and 14', correct: false, explain: 'That is the energised state.' },
      { id: 'c', text: 'none', correct: false, explain: 'COM always touches one of the two in a changeover contact.' },
      { id: 'd', text: 'A1 and 11', correct: false, explain: 'The coil and the contacts are insulated from each other.' },
    ], hints: { concept: 'What does “normally” mean?', relation: 'Coil not energised.', partial: 'NC = normally closed.', solution: '11–12.' } },
    { id: 'ra-q3', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:electromagnet'], prompt: 'Why does a relay release (drop out) only at a voltage well below the voltage needed to pull it in?', options: [
      { id: 'a', text: 'With the armature closed the air gap is small, so the same current gives a much stronger magnetic pull', correct: true, explain: 'Iron conducts flux far better than air; closing the gap strengthens the field.' },
      { id: 'b', text: 'The spring becomes weaker once compressed', correct: false, explain: 'A spring pushes harder when compressed further.' },
      { id: 'c', text: 'The coil’s resistance falls once energised', correct: false, explain: 'It actually rises slightly as the coil warms.' },
      { id: 'd', text: 'The contacts weld themselves closed', correct: false, explain: 'That would be a fault, not normal operation.' },
    ], hints: { concept: 'What changes in the magnetic circuit when the armature closes?', relation: 'The air gap.', partial: 'Smaller gap → stronger field for the same current.', solution: 'Answer a.' } },
    { id: 'ra-q4', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:load-sum'], prompt: r`A relay’s contacts switch a 3.0 kW resistive heater on 230 V. What current must the contacts carry?`, label: 'I =', answer: { value: 13.043, unit: 'A' }, misconceptions: [{ value: 0.0767, unit: 'A', tag: 'algebra', message: 'Inverted: I = P/V = 3000/230.' }],
      hints: { concept: 'Contacts carry the load current.', relation: r`$I = P/V$`, partial: r`$3000/230$`, solution: '≈ 13.0 A' } },
    { id: 'ra-q5', kind: 'mcq', format: 'prediction', difficulty: 2, skills: ['phys:control-logic'], prompt: 'Predict: in the start/stop circuit with a self-holding contact, the motor is running when the overload relay trips. It is then reset. What does the motor do?', options: [
      { id: 'a', text: 'Restarts as soon as the overload relay is reset', correct: false, explain: 'The self-holding contact opened when the contactor dropped out.' },
      { id: 'b', text: 'Stays stopped until Start is pressed', correct: true, explain: 'Resetting closes 95–96, but nothing closes the coil circuit until Start is pressed.' },
      { id: 'c', text: 'Keeps running throughout, because Stop was not pressed', correct: false, explain: 'The overload contact is in series with the coil: opening it drops the contactor out.' },
      { id: 'd', text: 'Runs backwards', correct: false, explain: 'Direction is set by the power wiring, not by the overload relay.' },
    ], hints: { concept: 'What opened when the contactor dropped out?', relation: 'Its self-holding contact 13–14.', partial: 'What can close the coil circuit again?', solution: 'Only Start.' } },
    { id: 'ra-q6', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:control-logic'], prompt: 'Why is the Stop button normally closed and wired in series with the contactor coil?', options: [
      { id: 'a', text: 'So that a broken wire or failed contact in the Stop circuit stops the machine instead of disabling Stop', correct: true, explain: 'Failure leads to the safe state (fail-safe).' },
      { id: 'b', text: 'Because normally-closed buttons are cheaper', correct: false, explain: 'The reason is safety, not cost.' },
      { id: 'c', text: 'So the coil draws less current', correct: false, explain: 'The button does not change the coil current when closed.' },
      { id: 'd', text: 'So that Stop also works as Start', correct: false, explain: 'Start and Stop are separate functions.' },
    ], hints: { concept: 'What happens if a wire breaks?', relation: 'Series NC contact: an open circuit = stop.', partial: 'Compare with an NO stop button.', solution: 'Fail-safe.' } },
    { id: 'ra-q7', kind: 'multistep', format: 'multi-step', difficulty: 3, skills: ['phys:relay-coil'], prompt: r`A contactor’s 24 V DC coil has a resistance of 600 Ω. Its main contacts switch a 4.6 kW resistive heater on 230 V.`, steps: [
      { id: 's1', prompt: 'Coil current', label: 'I_coil =', answer: { value: 0.04, unit: 'A' }, errorIfWrong: 'arithmetic' },
      { id: 's2', prompt: 'Coil power', label: 'P_coil =', answer: { value: 0.96, unit: 'W' }, errorIfWrong: 'arithmetic', misconceptions: [{ value: 14400, unit: 'W', tag: 'algebra', message: 'P = V²/R = 24²/600, not V × R.' }] },
      { id: 's3', prompt: 'Load current through the main contacts', label: 'I_load =', answer: { value: 20, unit: 'A' }, errorIfWrong: 'arithmetic' },
    ], hints: { concept: 'Two separate circuits: coil and load.', relation: r`$I = V/R$, $P = V^2/R$; $I_\text{load} = P/V$`, partial: r`$24/600$; $4600/230$`, solution: '40 mA; 0.96 W; 20 A' } },
    { id: 'ra-q8', kind: 'param', format: 'numerical', difficulty: 1, skills: ['phys:relay-coil'], prompt: 'Coil current of a relay (numbers change each time).', label: 'I =', params: { k: { min: 0, max: 2, step: 1 }, R: { min: 100, max: 2000, step: 50 } },
      generate: ({ k, R }) => {
        const V = [12, 24, 48][k];
        return { prompt: r`A relay coil rated ${V} V DC has a resistance of ${R} Ω. What current does it draw at its rated voltage?`, answer: { value: V / R, unit: 'A' },
          misconceptions: [{ value: R / V, unit: 'A', tag: 'algebra', message: 'Inverted: I = V/R.' }],
          hints: { concept: 'Ohm’s law for the coil.', relation: r`$I = V/R$`, partial: r`$${V}/${R}$`, solution: `${((1000 * V) / R).toPrecision(3)} mA` }, valid: Math.abs(R / V - V / R) > 0.05 * (V / R) };
      },
      hints: { concept: 'Ohm’s law.', relation: 'I = V/R', partial: 'Use the rated voltage.', solution: 'Compute.' } },
    { id: 'ra-q9', kind: 'open', format: 'explanation', difficulty: 2, skills: ['phys:control-logic'], prompt: 'Explain why a motor is usually switched by a contactor controlled from push buttons, rather than by a large switch carrying the motor current directly.', rubric: ['A small control current (low power, possibly extra-low voltage) operates the contactor; the operator’s buttons need not carry or break the load current.', 'Control logic becomes possible: self-holding, Stop/overload in series, no automatic restart after a supply failure, interlocks, remote and multiple control points, sensors.', 'The contactor is built to make and break the motor current (arc chutes, suitable utilisation category), and works with an overload relay for motor protection.'], modelAnswer: 'With a contactor, the push buttons carry only the small coil current, often at a low control voltage, while the contactor — designed to make and break motor currents and to quench the arc — switches the load. The control circuit can then implement logic a plain switch cannot: self-holding with Start/Stop, an overload relay and Stop in series so either drops the motor out, no automatic restart after a power cut, interlocks against forbidden states, and control from several places or by sensors and timers.',
      hints: { concept: 'Compare what the button switches in each case.', relation: 'Coil current vs motor current.', partial: 'What logic can contacts add?', solution: 'See the model answer.' } },
  ],
  review: {
    points: [
      'Relay: coil + iron core pulls an armature against a spring; contacts are insulated from the coil. NO closes, NC opens when energised; changeover = COM moving between NC and NO.',
      'Pull-in needs more than holding (smaller air gap when closed); this hysteresis prevents chatter.',
      'Coil power is tiny compared with switched power; control and power circuits are separate.',
      'Contactor: main contacts + auxiliary contacts; ratings depend on the kind of load (utilisation categories such as AC-1, AC-3); with an overload relay for motors.',
      'Self-holding: aux NO in parallel with Start; NC Stop and overload contact in series. No restart after a power cut; Stop is fail-safe.',
      'Interlock: each coil fed through an NC auxiliary contact of the other contactor.',
    ],
  },
  connections: [
    { id: 'el-magnetism-induction', relation: 'foundation', note: 'Electromagnets and induced voltages at switch-off.' },
    { id: 'el-circuit-diagrams', relation: 'foundation', note: 'Reading control and power circuits drawn separately.' },
    { id: 'el-protection', relation: 'application', note: 'Overload protection and protective devices.' },
    { id: 'el-load-estimation', relation: 'application', note: 'Motor starting currents and load types.' },
    { id: 'el-generators-motors', relation: 'extension', note: 'Planned: the motors these circuits control.' },
    { id: 'el-three-phase', relation: 'extension', note: 'Planned: three-pole contactors and reversing.' },
  ],
  sources: [
    { source: 'osx-cp2e', locator: 'Chapter 22, sections 22.2 “Ferromagnets and Electromagnets” and 22.11 “More Applications of Magnetism”; Chapter 23, section 23.8 “Electrical Safety: Systems and Devices”', usedFor: 'Electromagnets and their applications; safety devices context.' },
    { source: 'iec-60947-4-1', locator: 'Utilisation categories for contactors (named only; standard not consulted)', usedFor: 'Naming the AC-1 and AC-3 categories as examples. No ratings are quoted.' },
    { source: 'en-60445', locator: 'Terminal identification (named only)', usedFor: 'Pointing to the conventions behind A1–A2 and contact numbering; drawings and data sheets are the authority.' },
    { source: 'bg-dos-071302', locator: 'Section 3.2, ЕРУ 13, РУ 13.2', usedFor: 'Scope: automation, signalling and control systems (here only physics and circuit logic).' },
  ],
  glossary: ['relay', 'contactor', 'armature', 'no-contact', 'nc-contact', 'changeover-contact', 'auxiliary-contact', 'self-holding', 'control-circuit', 'power-circuit', 'overload-relay', 'interlock', 'electromagnet'],
  formulas: ['f-latch', 'f-ohm', 'f-elec-power'],
  scopeNote: 'Universal physics: electromagnets, Ohm’s law for coils. Circuit logic: the standard start/stop pattern, simplified (no delays). Standards- and supervision-dependent: contactor and relay selection, emergency-stop and machine-safety functions, panel wiring and commissioning.',
};
