import type { Lesson } from '../types';

const r = String.raw;

export const elGeneratorsMotors: Lesson = {
  kind: 'lesson',
  id: 'el-generators-motors',
  version: 1,
  track: 'el',
  module: 'el-m5',
  title: 'Generators and motors',
  bgTitle: 'Генератори и двигатели',
  status: 'learner-ready',
  summary: 'How a rotating coil generates AC and what sets its voltage and frequency; how the motor effect turns a rotor and why back-emf limits a running motor’s current but not its starting current; how three windings make a rotating field; synchronous speed and slip of induction motors; reversing; and reading a motor rating plate — current, delta or star connection, torque.',
  minutes: 60,
  objectives: [
    'Explain how a coil rotating in a magnetic field generates a sinusoidal emf, use ε₀ = NBAω, and relate generator speed, pole pairs and frequency (f = pn/60).',
    'Explain back-emf in a motor and calculate running and starting currents with I = (V − E)/R.',
    'Explain how three windings 120° apart carrying three-phase currents produce a rotating field; calculate synchronous speed n_s = 60f/p and slip.',
    'Read a three-phase motor rating plate: shaft power, connection (Δ/Y), current, cos φ, efficiency, speed; calculate line current and torque.',
  ],
  prerequisites: { required: ['el-magnetism-induction', 'el-three-phase'], optional: ['el-inductance', 'el-power-efficiency', 'el-automation-basics', 'el-load-estimation'] },
  math: [
    { skill: 'Sine functions and angular frequency', why: 'ω = 2πn/60 for a speed n in rpm; ε = ε₀ sin ωt.', unit: 'math-sine' },
    { skill: 'Ratios and percentages', why: 'Slip and efficiency.', unit: 'math-fractions-ratios' },
    { skill: 'Rearranging', why: 'Current from rated power, voltage, cos φ and η.', unit: 'math-rearranging' },
  ],
  opening: {
    question: 'A motor and a generator are almost the same machine. Why does a motor draw several times its rated current when it starts — and why is a 4-pole motor on 50 Hz labelled 1440 min⁻¹ rather than 1500?',
    body: [
      r`Generators turn mechanical work into electrical energy by {l:el-magnetism-induction|induction}; motors turn electrical energy into work by the motor effect. Both effects act in every machine at once: a running motor generates an emf that opposes its supply (back-emf), and a loaded generator feels a force that opposes its rotation.`,
      r`This lesson connects the {l:el-energy-system|power system’s} generators with the motors electricians install and protect (ДОС 071302, РУ 4.3), the {l:el-three-phase|three-phase} rotating field, and the {l:el-load-estimation|starting currents} that contactors and protection must handle.`,
    ],
  },
  sections: [
    {
      id: 'generator',
      title: 'The generator',
      blocks: [
        { t: 'p', text: r`A coil of $N$ turns and area $A$ turning at angular speed $\omega$ in a uniform field $B$ has a flux $\Phi = BA\cos\omega t$ through it. By Faraday’s law its emf is $\varepsilon = NBA\omega\sin\omega t$: a sinusoid whose peak grows with field, turns, area and speed. Power-station generators turn the field (an electromagnet on the rotor) and keep the output windings still in the stator, with three windings 120° apart giving three-phase voltages. Frequency is set by speed and pole pairs: a two-pole machine at 3000 rpm and a 20-pole-pair hydro generator at 150 rpm both give 50 Hz.` },
        { t: 'eq', tex: r`\varepsilon_0 = N B A\,\omega,\quad \omega = \frac{2\pi n}{60}; \qquad f = \frac{p\,n}{60}`, kind: 'law', formula: 'f-generator', conditions: 'Uniform field, coil rotating at constant speed n (rpm); p = number of pole PAIRS of a synchronous generator.' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — a rotating coil',
            situation: r`A coil of 100 turns and area 0.040 m² turns at 3000 rpm in a uniform 0.50 T field. Find the peak and RMS emf and the frequency.`,
            known: [r`$N = 100$, $A = 0.040\ \mathrm{m^2}$, $B = 0.50\ \mathrm{T}$`, r`$n = 3000\ \mathrm{rpm}$`],
            unknown: r`$\varepsilon_0$, $\varepsilon_\text{rms}$, $f$`,
            model: 'Ideal rotating coil, one pole pair.',
            relations: [r`\omega = 2\pi n/60`, r`\varepsilon_0 = NBA\omega`, r`\varepsilon_\text{rms} = \varepsilon_0/\sqrt2`],
            substitute: [r`\omega = 2\pi \times 3000/60 \approx 314\ \mathrm{rad/s}`, r`\varepsilon_0 = 100 \times 0.50 \times 0.040 \times 314`],
            result: r`\varepsilon_0 \approx 628\ \mathrm{V},\quad \varepsilon_\text{rms} \approx 444\ \mathrm{V},\quad f = 50\ \mathrm{Hz}`,
            interpret: 'Doubling the speed would double both the voltage and the frequency — which is why grid generators run at exactly synchronous speed and control their voltage through the field current instead.',
            check: r`One revolution per cycle: $3000/60 = 50$ revolutions per second = 50 Hz ✓.`,
            commonMistakes: ['Using n in rpm as ω (forgetting 2π/60).'],
          },
        },
      ],
    },
    {
      id: 'motor',
      title: 'The motor and its back-emf',
      blocks: [
        { t: 'p', text: r`Current in the rotor conductors of a motor, lying in a magnetic field, feels the force $F = BIL$ (the motor effect), giving a torque. But the turning conductors also cut the field, so the motor generates an emf of its own — the **back-emf** $E$ — which opposes the supply and grows with speed. The current is set by the difference: $I = (V - E)/R$. At standstill there is no back-emf, so only the small winding resistance limits the current: that is the large **starting current**. As the motor speeds up, $E$ rises and the current falls to what the load needs.` },
        { t: 'eq', tex: r`I = \frac{V - E}{R}`, kind: 'model', formula: 'f-back-emf', conditions: 'DC motor (armature resistance R); E ∝ speed. AC motors behave analogously, with impedances instead of R.' },
        {
          t: 'example', example: {
            title: 'Worked example 2 — running and starting current',
            style: 'faded',
            situation: r`A DC motor on 230 V has an armature resistance of 2.0 Ω. At full speed its back-emf is 210 V. Find the running and the starting current.`,
            known: [r`$V = 230\ \mathrm{V}$`, r`$R = 2.0\ \Omega$`, r`$E = 210\ \mathrm{V}$ running, $0$ at start`],
            unknown: r`$I_\text{run}$, $I_\text{start}$`,
            model: 'DC motor, armature resistance only.',
            relations: [r`I = (V - E)/R`],
            substitute: [r`I_\text{run} = (230 - 210)/2.0, \qquad I_\text{start} = (230 - 0)/2.0`],
            result: r`I_\text{run} = 10\ \mathrm{A}, \qquad I_\text{start} = 115\ \mathrm{A}`,
            interpret: 'More than ten times the running current at the instant of starting. Larger motors therefore use starting methods that limit it (star–delta starters, soft starters, variable-frequency drives), and their protection must tolerate a brief surge.',
            check: r`Power at start: $230 \times 115 \approx 26\ \mathrm{kW}$, all as heat in the winding until it speeds up ✓ — a stalled motor overheats quickly.`,
          },
        },
      ],
    },
    {
      id: 'induction',
      title: 'Three-phase induction motors',
      blocks: [
        { t: 'p', text: r`Three stator windings 120° apart carry the three phase currents. Each produces a field that pulses along its own axis; together they add to a field of **constant size that rotates** — one revolution per supply cycle for one pole pair. Its speed is the **synchronous speed**. The rotor of the commonest motor is a **squirrel cage** of bars joined by end rings. The rotating field sweeps past the bars, induces currents in them, and the forces on those currents drag the rotor round. The rotor must turn slightly **slower** than the field: at synchronous speed there would be no relative motion, no induced current and no torque. The fractional difference is the **slip**, typically a few per cent at rated load.` },
        { t: 'eq', tex: r`n_s = \frac{60 f}{p}, \qquad s = \frac{n_s - n}{n_s}`, kind: 'law', formula: 'f-sync-speed', conditions: 'p = pole pairs; at 50 Hz: 3000, 1500, 1000, 750 rpm for p = 1, 2, 3, 4.' },
        { t: 'interactive', id: 'motor-lab', intro: 'Predict first. Move θ through a cycle and watch the resultant; then swap two phases, change the pole pairs and the load.' },
        {
          t: 'example', example: {
            title: 'Worked example 3 — speed and slip from a rating plate',
            situation: r`A 4-pole motor on 50 Hz is rated 1440 rpm. Find its synchronous speed and its slip at rated load.`,
            known: [r`$f = 50\ \mathrm{Hz}$`, r`4 poles $\Rightarrow p = 2$`, r`$n = 1440\ \mathrm{rpm}$`],
            unknown: r`$n_s$, $s$`,
            model: 'Induction motor at rated load.',
            relations: [r`n_s = 60f/p`, r`s = (n_s - n)/n_s`],
            substitute: [r`n_s = 60 \times 50/2 = 1500\ \mathrm{rpm}`, r`s = (1500 - 1440)/1500`],
            result: r`n_s = 1500\ \mathrm{rpm}, \qquad s = 0.04 = 4\,\%`,
            interpret: 'The rating plate speed is a little below a synchronous speed, which tells you the pole number. Speed hardly changes with load — but it can be changed by changing the frequency, which is what variable-frequency drives do.',
            check: r`$1500 \times (1 - 0.04) = 1440$ ✓.`,
          },
        },
        { t: 'p', text: r`**Swapping any two lines** reverses the phase sequence and the direction of the rotating field — the basis of reversing contactor circuits (with an interlock, see {l:el-automation-basics|control circuits}). Single-phase induction motors have no natural rotating field; they use an auxiliary winding, often with a capacitor, to start.` },
      ],
    },
    {
      id: 'nameplate',
      title: 'Reading a motor rating plate',
      blocks: [
        { t: 'figure', figure: { fig: 'motor-nameplate', caption: 'An invented example of a three-phase motor rating plate.', alt: 'Rating plate: 3-phase motor; 400 V Δ / 690 V Y; 8.2 A / 4.7 A; 4.0 kW; cos φ 0.82; 1440 per minute; 50 Hz; efficiency 86 %; IP55; duty S1; insulation class F.' } },
        { t: 'p', text: r`The **rated power** of a motor is its mechanical **output** at the shaft. The electrical input is larger: $P_\text{in} = P/\eta$, and the line current also depends on the power factor. **400 V Δ / 690 V Y** means each winding is designed for 400 V: on a 230/400 V supply it must be connected in **delta**, so each winding gets the 400 V line voltage. A motor marked 230 V Δ / 400 V Y is connected in **star** on the same supply. Getting this wrong either under-powers the motor or over-voltages its windings. IP gives the enclosure’s protection against solids and water; S1 means rated for continuous duty.` },
        { t: 'eq', tex: r`I = \frac{P}{\sqrt3\,V_L\cos\varphi\,\eta}, \qquad T = \frac{P}{\omega} = \frac{60\,P}{2\pi n}`, kind: 'consequence', formula: 'f-motor-current', conditions: 'Three-phase motor at rated output P (shaft power); cos φ and η from the rating plate.' },
        { t: 'callout', kind: 'supervised', title: 'Connecting and testing motors', body: [r`Choosing the connection, checking the rotation, setting the overload relay and testing insulation are practical tasks done under supervision on isolated equipment, following the manufacturer’s documentation and the procedures of your course.`] },
      ],
    },
  ],
  practice: [
    { id: 'gm-q1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:sync-speed'], prompt: r`What is the synchronous speed of a 4-pole (2 pole pairs) motor on a 50 Hz supply?`, label: 'n_s =', answer: { value: 1500, unit: 'rpm' }, misconceptions: [{ value: 750, unit: 'rpm', tag: 'model', message: '4 poles = 2 pole PAIRS: n_s = 60 × 50 / 2.' }, { value: 6000, unit: 'rpm', tag: 'algebra', message: 'Divide by the number of pole pairs: n_s = 60f/p.' }],
      hints: { concept: 'n_s = 60f/p with p = pole pairs.', relation: r`$n_s = 60 \times 50/2$`, partial: 'p = 2', solution: '1500 rpm' } },
    { id: 'gm-q2', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:slip'], prompt: r`A motor has a synchronous speed of 1000 rpm and runs at 960 rpm. What is its slip (as a percentage)?`, label: 's =', answer: { value: 4, unit: '%', requireUnit: false }, misconceptions: [{ value: 96, unit: '%', tag: 'model', message: 'Slip is the fraction by which the rotor LAGS: (n_s − n)/n_s.' }],
      hints: { concept: 'Fractional speed difference.', relation: r`$s = (n_s - n)/n_s$`, partial: r`$40/1000$`, solution: '4 %' } },
    { id: 'gm-q3', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:generator'], prompt: r`A hydro generator has 20 pole pairs. At what speed must it turn to generate 50 Hz?`, label: 'n =', answer: { value: 150, unit: 'rpm' }, misconceptions: [{ value: 60000, unit: 'rpm', tag: 'algebra', message: 'Rearrange f = pn/60 for n: n = 60f/p.' }],
      hints: { concept: 'f = pn/60.', relation: r`$n = 60f/p$`, partial: r`$60 \times 50/20$`, solution: '150 rpm' } },
    { id: 'gm-q4', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:back-emf'], prompt: r`A DC motor on 230 V has an armature resistance of 0.50 Ω; at full speed its back-emf is 220 V.`, steps: [
      { id: 's1', prompt: 'Running current', label: 'I_run =', answer: { value: 20, unit: 'A' }, errorIfWrong: 'model', misconceptions: [{ value: 460, unit: 'A', tag: 'model', message: 'That ignores the back-emf: I = (V − E)/R.' }] },
      { id: 's2', prompt: 'Current at the instant of starting', label: 'I_start =', answer: { value: 460, unit: 'A' }, errorIfWrong: 'model' },
    ], hints: { concept: 'Back-emf is zero at standstill.', relation: r`$I = (V - E)/R$`, partial: r`$(230 - 220)/0.5$; $(230 - 0)/0.5$`, solution: '20 A; 460 A' } },
    { id: 'gm-q5', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:back-emf'], prompt: 'Why does a motor draw a much larger current at the moment it starts than when running?', options: [
      { id: 'a', text: 'At standstill it generates no back-emf, so only the small winding resistance (or impedance) limits the current', correct: true, explain: 'The back-emf grows with speed and reduces the current.' },
      { id: 'b', text: 'The supply voltage is higher at switch-on', correct: false, explain: 'The supply voltage does not change.' },
      { id: 'c', text: 'The windings are hot at start', correct: false, explain: 'They are usually cold — and a hot winding has MORE resistance.' },
      { id: 'd', text: 'Friction is largest at start', correct: false, explain: 'Friction does not set the electrical current directly.' },
    ], hints: { concept: 'What opposes the supply in a running motor?', relation: 'The back-emf, ∝ speed.', partial: 'Speed = 0 at start.', solution: 'Answer a.' } },
    { id: 'gm-q6', kind: 'numeric', format: 'diagram', difficulty: 3, skills: ['phys:nameplate'], prompt: r`From the rating plate (4.0 kW shaft output, 400 V, cos φ 0.82, η 86 %), calculate the line current at rated load.`, figure: { fig: 'motor-nameplate', caption: 'The example rating plate.', alt: 'Rating plate: 4.0 kW, 400 V delta, 8.2 A, cos φ 0.82, efficiency 86 %, 1440 per minute.' }, label: 'I =', answer: { value: 8.188, unit: 'A' }, misconceptions: [{ value: 5.774, unit: 'A', tag: 'model', message: 'Include cos φ and the efficiency: the input power is larger than the 4 kW output, and the current larger still.' }, { value: 7.042, unit: 'A', tag: 'model', message: 'Divide by the efficiency too: the rated power is the OUTPUT.' }],
      hints: { concept: 'Rated power is shaft output.', relation: r`$I = P/(\sqrt3 V_L \cos\varphi\,\eta)$`, partial: r`$4000/(1.732 \times 400 \times 0.82 \times 0.86)$`, solution: '≈ 8.2 A (matches the plate)' } },
    { id: 'gm-q7', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:nameplate'], prompt: 'A motor marked “400 V Δ / 690 V Y” is to run on a 230/400 V supply. How must its windings be connected?', options: [
      { id: 'a', text: 'In delta, so each winding gets the 400 V line voltage', correct: true, explain: 'Each winding is designed for 400 V.' },
      { id: 'b', text: 'In star, so each winding gets 230 V', correct: false, explain: 'Then each winding has only 230 V: the motor is badly under-powered and overheats under load.' },
      { id: 'c', text: 'Either; it makes no difference', correct: false, explain: 'Winding voltage differs by √3.' },
      { id: 'd', text: 'Between one line and neutral', correct: false, explain: 'A three-phase motor needs all three lines.' },
    ], hints: { concept: 'What voltage is each winding designed for?', relation: 'The Δ figure: 400 V.', partial: 'Which connection puts 400 V across a winding?', solution: 'Delta.' } },
    { id: 'gm-q8', kind: 'param', format: 'numerical', difficulty: 1, skills: ['phys:sync-speed'], prompt: 'Synchronous speed on 50 Hz (numbers change each time).', label: 'n_s =', params: { p: { min: 1, max: 6, step: 1 } },
      generate: ({ p }) => ({ prompt: r`What is the synchronous speed of a ${2 * p}-pole motor on 50 Hz?`, answer: { value: 3000 / p, unit: 'rpm' },
        misconceptions: [{ value: 1500 / p, unit: 'rpm', tag: 'model', message: `Use pole PAIRS: a ${2 * p}-pole motor has ${p} pairs.` }],
        hints: { concept: 'n_s = 60f/p.', relation: r`$n_s = 3000/p$ at 50 Hz`, partial: `p = ${p}`, solution: `${dnum(3000 / p)} rpm` }, valid: p >= 1 }),
      hints: { concept: 'n_s = 60f/p.', relation: 'p = poles/2', partial: 'Divide 3000 by p.', solution: 'Compute.' } },
    { id: 'gm-q9', kind: 'open', format: 'explanation', difficulty: 2, skills: ['phys:induction-motor'], prompt: 'Explain why an induction motor can never run exactly at synchronous speed, and what happens to its slip and current when the mechanical load increases.', rubric: ['Torque needs rotor currents, which are induced only if the field moves relative to the rotor; at synchronous speed there is no relative motion, no induced current, no torque.', 'More load → the rotor slows a little → larger slip → larger induced rotor currents and torque, until torque matches the load.', 'The stator (supply) current rises with load (energy conservation); overload → large slip/current → overheating, which overload relays guard against.'], modelAnswer: 'The rotor currents are induced by the rotating field sweeping past the rotor bars. If the rotor turned at synchronous speed, the field would be stationary relative to the bars: no change of flux, no induced current, no force — so the rotor always lags a little. When the load increases, the rotor slows slightly, the slip grows, the field cuts the bars faster, the induced currents and torque rise until they match the load. The supply current rises with them, since more power is delivered; a sustained overload makes the windings overheat, which is what the overload relay protects against.',
      hints: { concept: 'What induces the rotor current?', relation: 'Relative motion between field and rotor.', partial: 'What if there is none?', solution: 'See the model answer.' } },
  ],
  review: {
    points: [
      'Rotating coil: ε = NBAω sin ωt, ω = 2πn/60; generator frequency f = pn/60 (p = pole pairs).',
      'Motor: force on currents in a field gives torque; back-emf E ∝ speed; I = (V − E)/R → large starting current.',
      'Three windings 120° apart + three-phase currents → constant-size rotating field at n_s = 60f/p (3000, 1500, 1000, 750 rpm at 50 Hz).',
      'Induction motor: rotor slightly slower than the field; slip s = (n_s − n)/n_s, a few per cent. Swapping two lines reverses it.',
      'Rating plate: kW = shaft output; I = P/(√3 V_L cos φ η); “400 V Δ / 690 V Y” → delta on a 230/400 V supply; T = 60P/(2πn).',
    ],
  },
  connections: [
    { id: 'el-magnetism-induction', relation: 'foundation', note: 'Faraday’s law and the motor effect.' },
    { id: 'el-three-phase', relation: 'foundation', note: 'Three-phase currents and phase sequence.' },
    { id: 'el-energy-system', relation: 'application', note: 'Generators in power stations.' },
    { id: 'el-automation-basics', relation: 'application', note: 'Contactors, overload relays and reversing.' },
    { id: 'el-load-estimation', relation: 'application', note: 'Motor starting currents.' },
    { id: 'el-power-factor', relation: 'extension', note: 'Planned: why a motor’s cos φ is below 1.' },
    { id: 'el-nameplates', relation: 'extension', note: 'Planned: rating plates of other equipment.' },
  ],
  sources: [
    { source: 'osx-cp2e', locator: 'Chapter 22, section 22.8 “Torque on a Current Loop: Motors and Meters”; Chapter 23, sections 23.5 “Electric Generators” and 23.6 “Back Emf”', usedFor: 'Motor effect and torque, rotating-coil generator emf, back-emf.' },
    { source: 'osx-up2', locator: 'Chapter 13, section 13.6 “Electric Generators and Back Emf”', usedFor: 'Generator emf and back-emf.' },
    { source: 'osx-physics', locator: 'Chapter 20, section 20.2 “Motors, Generators, and Transformers”', usedFor: 'School-level framing.' },
    { source: 'bg-dos-071302', locator: 'Section 3.2, ЕРУ 4 (РУ 4.3)', usedFor: 'Scope: electricity sources (generators).' },
  ],
  glossary: ['generator', 'pole-pairs', 'back-emf', 'rotating-field', 'synchronous-speed', 'slip', 'squirrel-cage-rotor', 'rating-plate', 'star-connection', 'delta-connection', 'phase-sequence'],
  formulas: ['f-generator', 'f-back-emf', 'f-sync-speed', 'f-motor-current'],
  scopeNote: 'Universal physics: induction, motor effect, back-emf, rotating field. Simplified: ideal coils and windings, illustrative slip. Equipment- and supervision-dependent: motor connection, starting methods, protection settings and testing follow manufacturers’ data and your course.',
};

function dnum(x: number) {
  return Number.isInteger(x) ? String(x) : x.toFixed(0);
}
