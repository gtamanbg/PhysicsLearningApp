import type { Lesson } from '../types';

const r = String.raw;

export const colNewtonModels: Lesson = {
  kind: 'lesson',
  id: 'col-newton-models',
  version: 1,
  track: 'col',
  module: 'col-m3',
  title: 'Newtonian models',
  bgTitle: 'Нютонови модели',
  status: 'learner-ready',
  summary: 'Applying Newton’s laws to systems of bodies: free-body diagrams for each body, constraints (a shared acceleration), ideal strings and pulleys, normal forces in accelerating lifts, and checking results with limiting cases.',
  minutes: 55,
  objectives: [
    'Draw a separate free-body diagram for each body and choose a sign convention that follows the constraint.',
    'Model ideal strings and pulleys: one tension, one magnitude of acceleration.',
    'Solve Atwood, incline-and-pulley and contact-force problems as simultaneous equations.',
    'Check answers with limiting cases (equal masses, zero friction, zero angle).',
  ],
  prerequisites: { required: ['hs-forces', 'col-vectors'], optional: ['hs-friction', 'math-simultaneous'] },
  math: [
    { skill: 'Simultaneous linear equations', why: 'One Newton equation per body, unknowns a and T.', unit: 'math-simultaneous' },
    { skill: 'Components with sine and cosine', why: 'Weight resolved along and across an incline.', unit: 'math-trig' },
  ],
  opening: {
    question: 'A 4 kg block on a rough 30° ramp is tied over a pulley to a 3 kg mass hanging over the edge. Does it slide, and how hard is the string pulling?',
    body: [
      r`**School-level foundation.** {l:hs-forces|Forces, Newton’s laws and free-body diagrams} treated one body at a time. **What this lesson adds:** systems of bodies linked by strings, pulleys and contact. The physics is unchanged — $\vec F_{\text{net}} = m\vec a$ for each body — but the bodies share constraints, and the unknown internal forces (tensions, contact forces) must be solved for together.`,
      r`The method generalises to everything from lifts and cranes to the forces inside a train or a chain of wagons.`,
    ],
  },
  sections: [
    {
      id: 'method',
      title: 'The method for systems',
      blocks: [
        { t: 'list', ordered: true, items: [
          r`Isolate each body and draw its free-body diagram with every external force on it.`,
          r`Choose an axis for each body pointing the way the system is expected to move, so the shared acceleration has the same sign for all.`,
          r`Write $\sum F = ma$ along that axis for each body (and the perpendicular balance where needed, e.g. for the normal force).`,
          r`Add the constraints: an inextensible string gives equal magnitudes of acceleration; a light, frictionless pulley gives equal tension on both sides.`,
          r`Solve the simultaneous equations, then check limiting cases and signs.`,
        ] },
        { t: 'callout', kind: 'approximation', title: 'Ideal strings and pulleys', body: [r`“Light” means negligible mass, so the net force on any piece of string is zero and the tension is the same along it; “inextensible” means bodies tied together move together; a “frictionless, massless” pulley only changes the direction of the tension. Real pulleys with mass need rotational dynamics ({l:col-torque|torque and moment of inertia}).`] },
        { t: 'figure', figure: { fig: 'incline-pulley', caption: 'Separate free-body diagrams for the block on the incline and the hanging mass, linked by one tension.', alt: 'A block m₁ on a rough incline at angle θ tied over a pulley at the top to a hanging mass m₂. Forces on m₁: weight down, normal force perpendicular to the slope, tension up the slope, friction down the slope. Forces on m₂: weight down, tension up.' } },
      ],
    },
    {
      id: 'examples',
      title: 'Worked systems',
      blocks: [
        {
          t: 'example', example: {
            title: 'Worked example 1 — the Atwood machine',
            situation: r`Masses of $3.0\ \mathrm{kg}$ and $5.0\ \mathrm{kg}$ hang on either side of a light, frictionless pulley. Find the acceleration and the tension.`,
            known: [r`$m_1 = 3.0\ \mathrm{kg}$, $m_2 = 5.0\ \mathrm{kg}$`],
            unknown: r`$a$ and $T$`,
            model: 'Ideal string and pulley. Positive direction: m₂ down, m₁ up.',
            relations: [r`T - m_1 g = m_1 a`, r`m_2 g - T = m_2 a`],
            rearrange: [r`a = \frac{(m_2 - m_1)g}{m_1 + m_2}, \qquad T = \frac{2m_1m_2 g}{m_1 + m_2}`],
            substitute: [r`a = \frac{2.0 \times 9.81}{8.0}`, r`T = \frac{2 \times 3.0 \times 5.0 \times 9.81}{8.0}`],
            result: r`a \approx 2.45\ \mathrm{m/s^2}, \qquad T \approx 36.8\ \mathrm{N}`,
            interpret: 'T lies between the two weights (29.4 N and 49.1 N), as it must: it holds the lighter mass up harder than its weight, and the heavier less.',
            check: r`Equal masses: $a = 0$, $T = mg$ ✓. $m_1 \to 0$: $a \to g$, $T \to 0$ (free fall) ✓.`,
          },
        },
        { t: 'interactive', id: 'incline-pulley-lab', intro: 'Predict first. Then find the hanging mass that just balances the block with μ = 0, and check it against m₂ = m₁ sin θ.' },
        {
          t: 'example', example: {
            title: 'Worked example 2 — block on a rough incline',
            style: 'faded',
            situation: r`A $4.0\ \mathrm{kg}$ block on a $30°$ incline ($\mu_k = 0.20$) is tied over a pulley at the top to a hanging $3.0\ \mathrm{kg}$ mass, which descends. Find $a$ and $T$.`,
            known: [r`$m_1 = 4.0\ \mathrm{kg}$, $m_2 = 3.0\ \mathrm{kg}$`, r`$\theta = 30°$, $\mu_k = 0.20$`],
            unknown: r`$a$, $T$`,
            model: 'Ideal string and pulley; positive: m₂ down, m₁ up the slope; friction opposes the motion (down the slope).',
            relations: [r`T - m_1g\sin\theta - \mu_k m_1 g\cos\theta = m_1 a`, r`m_2 g - T = m_2 a`],
            rearrange: [r`a = \frac{m_2 g - m_1 g\sin\theta - \mu_k m_1 g\cos\theta}{m_1 + m_2}`],
            substitute: [r`a = \frac{29.43 - 19.62 - 6.80}{7.0}\ \mathrm{m/s^2}`, r`T = 3.0(9.81 - a)`],
            result: r`a \approx 0.43\ \mathrm{m/s^2}, \qquad T \approx 28.1\ \mathrm{N}`,
            interpret: 'The hanging weight only just beats gravity along the slope plus friction, so the acceleration is small.',
            check: r`If the numerator were negative, the assumed direction would be wrong and friction would reverse: always check the sign first ✓.`,
            commonMistakes: ['Using N = m₁g instead of m₁g cos θ.', 'Taking T = m₂g although m₂ accelerates.'],
          },
        },
        { t: 'p', text: r`**Accelerating frames: the lift.** A person of mass $m$ in a lift accelerating upwards at $a$ needs $N - mg = ma$, so the scale reads $N = m(g + a)$; accelerating downwards it reads $m(g - a)$, and in free fall zero. Scales measure the normal force, not the weight.` },
      ],
    },
  ],
  practice: [
    {
      id: 'nm-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:newton2'],
      prompt: r`A $70\ \mathrm{kg}$ person stands on bathroom scales in a lift accelerating upwards at $2.0\ \mathrm{m/s^2}$. What force do the scales read?`, label: 'N =',
      answer: { value: 826.7, unit: 'N' },
      misconceptions: [{ value: 686.7, unit: 'N', tag: 'model', message: 'That is the weight. The scales must also provide the upward acceleration.' }, { value: 546.7, unit: 'N', tag: 'sign', message: 'Accelerating UP increases the reading: N = m(g + a).' }],
      hints: { concept: 'Newton’s second law for the person.', relation: r`$N - mg = ma$`, partial: r`$N = 70(9.81 + 2.0)$`, solution: '827 N' },
    },
    {
      id: 'nm-p2', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:systems'],
      prompt: r`A $30\ \mathrm{N}$ horizontal push acts on a $2.0\ \mathrm{kg}$ block, which pushes a $4.0\ \mathrm{kg}$ block in front of it across a frictionless floor.`,
      steps: [
        { id: 's1', prompt: 'Acceleration of the pair.', label: 'a =', answer: { value: 5, unit: 'm/s^2' }, errorIfWrong: 'model', misconceptions: [{ value: 15, unit: 'm/s^2', tag: 'model', message: 'The push accelerates BOTH blocks: 6.0 kg in total.' }] },
        { id: 's2', prompt: 'Contact force between the blocks.', label: 'F =', answer: { value: 20, unit: 'N' }, errorIfWrong: 'model', misconceptions: [{ value: 30, unit: 'N', tag: 'model', message: 'The front block only needs enough force for ITS acceleration: 4.0 × 5.0.' }, { value: 10, unit: 'N', tag: 'model', message: 'That is the net force on the 2.0 kg block.' }] },
      ],
      hints: { concept: 'Whole system first, then one body.', relation: r`$a = F/(m_1 + m_2)$; $F_c = m_2 a$`, partial: 'a = 30/6.0', solution: '5.0 m/s²; 20 N' },
    },
    {
      id: 'nm-p3', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:atwood'],
      prompt: 'Atwood machine acceleration (numbers change each time).', label: 'a =',
      params: { m1: { min: 1, max: 5, step: 0.5 }, d: { min: 0.5, max: 5, step: 0.5 } },
      generate: ({ m1, d }) => {
        const m2 = m1 + d;
        return {
          prompt: r`Masses of $${m1}\ \mathrm{kg}$ and $${m2}\ \mathrm{kg}$ hang over a light, frictionless pulley. What is the size of their acceleration?`,
          answer: { value: ((m2 - m1) * 9.81) / (m1 + m2), unit: 'm/s^2' },
          misconceptions: [{ value: ((m2 - m1) * 9.81) / m2, unit: 'm/s^2', tag: 'model', message: 'The net force accelerates BOTH masses: divide by m₁ + m₂.' }],
          hints: { concept: 'Net force (m₂ − m₁)g on total mass.', relation: r`$a = (m_2 - m_1)g/(m_1 + m_2)$`, partial: r`$${d} \times 9.81 / ${m1 + m2}$`, solution: `${(((m2 - m1) * 9.81) / (m1 + m2)).toFixed(3)} m/s²` },
          valid: m2 > m1,
        };
      },
      hints: { concept: 'Net force on total mass.', relation: 'a = (m₂ − m₁)g/(m₁ + m₂)', partial: 'Difference over sum.', solution: '(m₂ − m₁)g/(m₁ + m₂)' },
    },
    {
      id: 'nm-p4', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:systems'],
      prompt: r`A $2.0\ \mathrm{kg}$ cart on a frictionless table is tied over a pulley at the table’s edge to a hanging $1.0\ \mathrm{kg}$ mass.`,
      steps: [
        { id: 's1', prompt: 'Acceleration.', label: 'a =', answer: { value: 3.27, unit: 'm/s^2' }, errorIfWrong: 'model', misconceptions: [{ value: 9.81, unit: 'm/s^2', tag: 'model', message: 'The hanging weight accelerates both bodies.' }, { value: 4.905, unit: 'm/s^2', tag: 'model', message: 'Divide by the total mass, 3.0 kg.' }] },
        { id: 's2', prompt: 'String tension.', label: 'T =', answer: { value: 6.54, unit: 'N' }, errorIfWrong: 'model', misconceptions: [{ value: 9.81, unit: 'N', tag: 'model', message: 'T < m₂g because the hanging mass accelerates.' }] },
      ],
      hints: { concept: 'Only the hanging weight drives the system.', relation: r`$a = m_2g/(m_1 + m_2)$; $T = m_1 a$`, partial: 'a = 9.81/3', solution: '3.27 m/s²; 6.54 N' },
    },
    {
      id: 'nm-p5', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:tension'],
      prompt: 'Why is the tension the same on both sides of an ideal pulley?',
      options: [
        { id: 'a', text: 'The pulley is massless and frictionless, so no net torque is needed to turn it', correct: true, explain: 'With mass or friction the two tensions differ.' },
        { id: 'b', text: 'Newton’s third law', correct: false, explain: 'The two sides of the string are not an action–reaction pair.' },
        { id: 'c', text: 'Because both masses are equal', correct: false, explain: 'It holds for unequal masses too.' },
        { id: 'd', text: 'Because the string is inextensible', correct: false, explain: 'That makes the accelerations equal, not the tensions.' },
      ],
      hints: { concept: 'What would a heavy pulley need?', relation: 'Torque from unequal tensions.', partial: 'Massless: zero torque needed.', solution: 'Option a.' },
    },
    {
      id: 'nm-p6', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:apparent-weight'],
      prompt: r`The same $70\ \mathrm{kg}$ person is in a lift accelerating downwards at $1.5\ \mathrm{m/s^2}$. What do the scales read?`, label: 'N =',
      answer: { value: 581.7, unit: 'N' },
      misconceptions: [{ value: 791.7, unit: 'N', tag: 'sign', message: 'Accelerating DOWN reduces the reading.' }],
      hints: { concept: 'mg − N = ma (down positive).', relation: r`$N = m(g - a)$`, partial: r`$70 \times 8.31$`, solution: '582 N' },
    },
  ],
  review: {
    points: [
      'One free-body diagram and one Newton equation per body; axes chosen along the expected motion.',
      'Ideal string: same tension throughout; inextensible: same magnitude of acceleration.',
      'Atwood: a = (m₂ − m₁)g/(m₁ + m₂), T = 2m₁m₂g/(m₁ + m₂).',
      'On an incline, N = mg cos θ and the component along the slope is mg sin θ.',
      'Scales read the normal force: m(g + a) accelerating up, m(g − a) accelerating down.',
    ],
  },
  connections: [
    { id: 'hs-forces', relation: 'foundation', note: 'Newton’s laws and free-body diagrams for one body.' },
    { id: 'col-friction-drag', relation: 'extension', note: 'Friction and speed-dependent drag in the same framework.' },
    { id: 'col-torque', relation: 'extension', note: 'Planned: pulleys with mass need rotational dynamics.' },
    { id: 'math-simultaneous', relation: 'foundation', note: 'Solving the coupled equations.' },
  ],
  sources: [
    { source: 'osx-up1', locator: 'Chapter 5 “Newton’s Laws of Motion”, sections 5.6 “Common Forces” and 5.7 “Drawing Free-Body Diagrams”; Chapter 6 “Applications of Newton’s Laws”, section 6.1 “Solving Problems with Newton’s Laws”', usedFor: 'Free-body diagrams, tension, systems of bodies, apparent weight.' },
  ],
  glossary: ['free-body-diagram', 'net-force', 'normal-force', 'tension'],
  formulas: ['f-newton2', 'f-atwood'],
};

export const colFrictionDrag: Lesson = {
  kind: 'lesson',
  id: 'col-friction-drag',
  version: 1,
  track: 'col',
  module: 'col-m3',
  title: 'Friction and drag',
  bgTitle: 'Триене и съпротивление на средата',
  status: 'learner-ready',
  summary: 'Velocity-dependent resistive forces; linear and quadratic drag; Newton’s second law as a differential equation; solutions v(t) with time constants; terminal speed and its scaling; drag power for vehicles.',
  minutes: 55,
  objectives: [
    'Distinguish sliding friction (roughly speed-independent) from drag (speed-dependent).',
    'Write Newton’s second law with drag as a first-order differential equation and solve the linear case.',
    'Derive the terminal speed for linear and quadratic drag and explain how it scales with mass and size.',
    'Calculate drag force and power at a given speed.',
  ],
  prerequisites: { required: ['col-newton-models', 'math-diff-eq'], optional: ['hs-friction', 'math-exp-log'] },
  math: [
    { skill: 'First-order differential equations', why: 'm dv/dt = mg − bv.', unit: 'math-diff-eq' },
    { skill: 'Exponentials', why: 'v(t) = v_t(1 − e^(−t/τ)).', unit: 'math-exp-log' },
  ],
  opening: {
    question: 'A skydiver jumping from 4000 m does not keep speeding up: after about 12 seconds she falls at a steady 200 km/h. A raindrop reaches only about 9 m/s. What sets these speeds, and how long does it take to get there?',
    body: [
      r`**School-level foundation.** {l:hs-free-fall|Free fall} described terminal velocity qualitatively and {l:hs-friction|Friction} gave the model $f = \mu N$. **What this lesson adds:** a drag force that depends on speed makes Newton's second law a differential equation. Solving it gives the whole approach to terminal speed, not just its final value.`,
      r`The same mathematics — exponential approach to a steady value with a time constant — appears in RC and RL circuits and in heating and cooling.`,
    ],
  },
  sections: [
    {
      id: 'models',
      title: 'Two drag models',
      blocks: [
        { t: 'p', text: r`Sliding friction is roughly independent of speed. {g:drag|Drag} in a fluid is not. For slow, small objects in viscous fluids (dust settling, a bead in oil) it is roughly **linear**, $F_D = bv$. For everyday objects in air (balls, cars, people) it is roughly **quadratic**:` },
        { t: 'eq', tex: r`F_D = \tfrac12 C\rho A v^2`, kind: 'approximation', formula: 'f-drag', symbols: [{ s: 'C', name: 'drag coefficient (≈ 0.3 car, ≈ 0.5 sphere, ≈ 1 skydiver)', unit: '1' }, { s: '\\rho', name: 'fluid density', unit: '\\mathrm{kg/m^3}' }, { s: 'A', name: 'frontal area', unit: '\\mathrm{m^2}' }], conditions: 'Empirical; C is roughly constant over a range of speeds for a given shape.' },
        { t: 'p', text: r`For a body falling from rest with linear drag, Newton's second law reads $m\,\dfrac{dv}{dt} = mg - bv$. Its solution approaches the {g:terminal-velocity|terminal speed} exponentially:` },
        { t: 'eq', tex: r`v(t) = v_t\left(1 - e^{-t/\tau}\right), \qquad v_t = \frac{mg}{b}, \qquad \tau = \frac{m}{b}`, kind: 'consequence', formula: 'f-linear-drag', conditions: 'Linear drag, starting from rest; after one τ the speed is 63 % of v_t, after 5τ more than 99 %.' },
        { t: 'derivation', title: 'Show the solution of m dv/dt = mg − bv', blocks: [
          { t: 'p', text: r`Write $u = v_t - v$ with $v_t = mg/b$. Then $du/dt = -dv/dt = -(g - (b/m)v) = -(b/m)u$, the decay equation, so $u = u_0 e^{-t/\tau}$ with $\tau = m/b$. Starting from rest, $u_0 = v_t$, giving $v = v_t(1 - e^{-t/\tau})$.` },
          { t: 'p', text: r`For quadratic drag, $m\,dv/dt = mg - kv^2$ with $k = \tfrac12 C\rho A$ separates and integrates to $v = v_t\tanh(gt/v_t)$ with $v_t = \sqrt{mg/k}$.` },
        ] },
        { t: 'figure', figure: { fig: 'drag-curves', caption: 'Without drag the speed grows without limit; with drag it levels off at the terminal speed.', alt: 'Speed against time for 80 kg: a dashed straight line with slope 9.81 for no drag; a curve rising to a terminal speed for linear drag; a curve levelling off at about 43 m/s for quadratic drag.' } },
        { t: 'interactive', id: 'drag-lab', intro: 'Predict first. Then compare a skydiver spread out (0.7 m²) with a parachute (about 25 m²).' },
      ],
    },
    {
      id: 'examples',
      title: 'Terminal speed and drag power',
      blocks: [
        {
          t: 'example', example: {
            title: 'Worked example 1 — a skydiver’s terminal speed',
            situation: r`An $80\ \mathrm{kg}$ skydiver falls spread out ($C \approx 1.0$, $A \approx 0.70\ \mathrm{m^2}$) through air of density $1.2\ \mathrm{kg/m^3}$. Find the terminal speed.`,
            known: [r`$m = 80\ \mathrm{kg}$`, r`$C = 1.0$, $A = 0.70\ \mathrm{m^2}$`, r`$\rho = 1.2\ \mathrm{kg/m^3}$`],
            unknown: r`$v_t$`,
            model: 'Quadratic drag; at terminal speed drag balances weight.',
            relations: [r`mg = \tfrac12 C\rho A v_t^2`],
            rearrange: [r`v_t = \sqrt{\frac{2mg}{C\rho A}}`],
            substitute: [r`v_t = \sqrt{\frac{2 \times 80 \times 9.81}{1.0 \times 1.2 \times 0.70}}\ \mathrm{m/s}`],
            result: r`v_t \approx 43\ \mathrm{m/s} \approx 156\ \mathrm{km/h}`,
            interpret: 'Diving head-first (A ≈ 0.2 m², lower C) raises this to well over 200 km/h; a parachute (A ≈ 25 m²) lowers it to about 5 m/s.',
            check: r`$v_t \propto \sqrt{m/A}$: a raindrop, tiny but with a tiny area, has a much smaller ratio — about 9 m/s ✓.`,
          },
        },
        {
          t: 'example', example: {
            title: 'Worked example 2 — linear drag on a small sphere',
            style: 'faded',
            situation: r`A $2.0\ \mathrm{g}$ bead sinks in thick oil with linear drag constant $b = 1.0 \times 10^{-3}\ \mathrm{kg/s}$ (buoyancy neglected). Find $\tau$, $v_t$ and its speed after $2.0\ \mathrm{s}$.`,
            known: [r`$m = 2.0 \times 10^{-3}\ \mathrm{kg}$`, r`$b = 1.0 \times 10^{-3}\ \mathrm{kg/s}$`],
            unknown: r`$\tau$, $v_t$, $v(2.0\ \mathrm{s})$`,
            model: 'Linear drag from rest.',
            relations: [r`\tau = m/b`, r`v_t = mg/b`, r`v = v_t(1 - e^{-t/\tau})`],
            substitute: [r`\tau = 2.0\ \mathrm{s}`, r`v_t = 19.6\ \mathrm{m/s}`, r`v = 19.6(1 - e^{-1})`],
            result: r`\tau = 2.0\ \mathrm{s}, \quad v_t \approx 19.6\ \mathrm{m/s}, \quad v(2\ \mathrm{s}) \approx 12.4\ \mathrm{m/s}`,
            interpret: 'After one time constant it has reached 63 % of its terminal speed.',
            check: r`Units: $\mathrm{kg/(kg/s) = s}$ ✓.`,
          },
        },
        { t: 'p', text: r`**Drag power.** At steady speed a vehicle's engine must supply $P = F_D v = \tfrac12 C\rho A v^3$ against air drag. Doubling the speed multiplies the drag force by 4 and the power by 8 — why fuel consumption rises steeply above about 90 km/h.` },
        { t: 'callout', kind: 'limits', title: 'Limits of the drag models', body: [r`The drag coefficient changes with speed and shape (and dramatically when the flow becomes turbulent); neither model is exact. They capture the essential behaviour — a speed-dependent force leading to a terminal speed — and give estimates good to tens of percent.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'drg-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:linear-drag'],
      prompt: r`A $0.50\ \mathrm{kg}$ object with linear drag constant $b = 0.25\ \mathrm{kg/s}$ is released from rest. What is its time constant $\tau$?`, label: 'τ =',
      answer: { value: 2, unit: 's' },
      misconceptions: [{ value: 0.5, unit: 's', tag: 'inverted', message: 'τ = m/b, not b/m.' }],
      hints: { concept: 'τ = m/b.', relation: r`$0.50/0.25$`, partial: '2', solution: '2.0 s' },
    },
    {
      id: 'drg-p2', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:linear-drag'],
      prompt: r`With linear drag, what percentage of its terminal speed has a body released from rest reached after one time constant?`, label: 'fraction =',
      answer: { value: 63.21, unit: '%' },
      misconceptions: [{ value: 36.79, unit: '%', tag: 'model', message: 'That is e⁻¹, the part still missing.' }, { value: 50, unit: '%', tag: 'model', message: 'The approach is exponential, not linear: 1 − e⁻¹.' }],
      hints: { concept: 'Substitute t = τ.', relation: r`$1 - e^{-1}$`, partial: '1 − 0.368', solution: '63.2 %' },
    },
    {
      id: 'drg-p3', kind: 'mcq', format: 'prediction', difficulty: 2, skills: ['phys:terminal-speed'],
      prompt: 'Two balls of the same size and shape, one twice as heavy, fall through air with quadratic drag. The heavy one’s terminal speed is about:',
      options: [
        { id: 'a', text: '√2 ≈ 1.4 times larger', correct: true, explain: 'v_t = √(2mg/(CρA)) ∝ √m.' },
        { id: 'b', text: 'twice as large', correct: false, explain: 'That would be linear drag.' },
        { id: 'c', text: 'the same', correct: false, explain: 'Only without drag do they fall alike.' },
        { id: 'd', text: 'half as large', correct: false, explain: 'More weight needs more drag, so a higher speed.' },
      ],
      hints: { concept: 'Balance weight and drag.', relation: r`$mg = \tfrac12 C\rho A v_t^2$`, partial: r`$v_t \propto \sqrt m$`, solution: '√2 times.' },
    },
    {
      id: 'drg-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:terminal-speed'],
      prompt: 'Terminal speed with quadratic drag (numbers change each time).', label: 'v_t =',
      params: { m: { min: 50, max: 120, step: 5 }, A: { min: 0.2, max: 1.0, step: 0.1 } },
      generate: ({ m, A }) => {
        const vt = Math.sqrt((2 * m * 9.81) / (1.0 * 1.2 * A));
        return {
          prompt: r`A $${m}\ \mathrm{kg}$ skydiver presents a frontal area of $${A.toFixed(1)}\ \mathrm{m^2}$ ($C = 1.0$, $\rho = 1.2\ \mathrm{kg/m^3}$). What is the terminal speed?`,
          answer: { value: vt, unit: 'm/s' },
          misconceptions: [{ value: vt * vt, unit: 'm/s', tag: 'algebra', message: 'Take the square root.' }, { value: vt / Math.SQRT2, unit: 'm/s', tag: 'algebra', message: 'Keep the factor 2 from the ½ in the drag formula.' }],
          hints: { concept: 'Weight = drag.', relation: r`$v_t = \sqrt{2mg/(C\rho A)}$`, partial: r`$2 \times ${m} \times 9.81 / (1.2 \times ${A.toFixed(1)})$`, solution: `${vt.toFixed(1)} m/s` },
          valid: vt > 1,
        };
      },
      hints: { concept: 'Weight = drag.', relation: 'v_t = √(2mg/(CρA))', partial: 'Compute inside the root.', solution: '√(2mg/(CρA))' },
    },
    {
      id: 'drg-p5', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:drag-power'],
      prompt: r`A car has $C = 0.30$ and frontal area $2.2\ \mathrm{m^2}$; air density $1.2\ \mathrm{kg/m^3}$. It drives at $30\ \mathrm{m/s}$ (108 km/h).`,
      steps: [
        { id: 's1', prompt: 'Drag force.', label: 'F =', answer: { value: 356.4, unit: 'N' }, errorIfWrong: 'algebra', misconceptions: [{ value: 712.8, unit: 'N', tag: 'algebra', message: 'Include the ½.' }, { value: 11.88, unit: 'N', tag: 'algebra', message: 'Square the speed.' }] },
        { id: 's2', prompt: 'Power needed against drag.', label: 'P =', answer: { value: 10692, unit: 'W' }, errorIfWrong: 'model', misconceptions: [] },
      ],
      hints: { concept: 'F = ½CρAv², P = Fv.', relation: r`$F = 0.5 \times 0.30 \times 1.2 \times 2.2 \times 900$`, partial: 'F ≈ 356 N', solution: '356 N; 10.7 kW' },
    },
    {
      id: 'drg-p6', kind: 'numeric', format: 'numerical', difficulty: 3, skills: ['phys:linear-drag'],
      prompt: r`For the bead of worked example 2 ($v_t = 19.6\ \mathrm{m/s}$, $\tau = 2.0\ \mathrm{s}$), how long after release does it reach $15\ \mathrm{m/s}$?`, label: 't =',
      answer: { value: 2.891, unit: 's' },
      misconceptions: [{ value: 1.53, unit: 's', tag: 'model', message: 'That treats the motion as uniformly accelerated (15/9.81). Use v = v_t(1 − e^(−t/τ)).' }],
      hints: { concept: 'Solve the exponential for t.', relation: r`$t = -\tau\ln(1 - v/v_t)$`, partial: r`$1 - 15/19.62 = 0.2355$`, solution: '2.89 s' },
    },
  ],
  review: {
    points: [
      'Drag depends on speed: linear bv for slow small objects, quadratic ½CρAv² for everyday objects in air.',
      'Newton’s second law with drag is a differential equation; linear drag gives v = v_t(1 − e^(−t/τ)), v_t = mg/b, τ = m/b.',
      'Quadratic drag: v_t = √(2mg/(CρA)) ∝ √(m/A); v(t) = v_t tanh(gt/v_t).',
      'Drag power ½CρAv³ grows with the cube of the speed.',
    ],
  },
  connections: [
    { id: 'col-newton-models', relation: 'foundation', note: 'Newton’s second law for one body.' },
    { id: 'math-diff-eq', relation: 'foundation', note: 'The first-order equation and its exponential solution.' },
    { id: 'el-inductance', relation: 'parallel', note: 'The same exponential approach with a time constant L/R.' },
    { id: 'hs-free-fall', relation: 'foundation', note: 'Terminal velocity described qualitatively.' },
  ],
  sources: [
    { source: 'osx-up1', locator: 'Chapter 6 “Applications of Newton’s Laws”, sections 6.2 “Friction” and 6.4 “Drag Force and Terminal Speed”', usedFor: 'Friction, drag models, terminal speed, differential-equation solution.' },
  ],
  glossary: ['drag', 'terminal-velocity', 'time-constant', 'differential-equation'],
  formulas: ['f-drag', 'f-linear-drag'],
};

export const colCircularDynamics: Lesson = {
  kind: 'lesson',
  id: 'col-circular-dynamics',
  version: 1,
  track: 'col',
  module: 'col-m3',
  title: 'Circular motion dynamics',
  bgTitle: 'Динамика на движението по окръжност',
  status: 'learner-ready',
  summary: 'Centripetal acceleration derived from r(t); angular speed; radial and tangential acceleration; banked curves with and without friction; vertical circles and the minimum speed at the top; artificial gravity.',
  minutes: 50,
  objectives: [
    'Derive a = −ω²r for uniform circular motion by differentiating r(t).',
    'Find the ideal speed of a banked curve and the speed range with friction.',
    'Analyse vertical circular motion, including the minimum speed at the top of a loop.',
    'Separate radial and tangential components of acceleration in non-uniform circular motion.',
  ],
  prerequisites: { required: ['col-newton-models'], optional: ['hs-circular-motion', 'math-derivatives'] },
  math: [
    { skill: 'Derivatives of sine and cosine', why: 'Differentiating R(cos ωt, sin ωt).', unit: 'math-derivatives' },
    { skill: 'Resolving forces', why: 'Normal force and friction on a banked road.', unit: 'math-trig' },
  ],
  opening: {
    question: 'Motorway slip roads are banked. On a perfectly icy banked curve, is there any speed at which a car can get round without sliding?',
    body: [
      r`**School-level foundation.** {l:hs-circular-motion|Circular motion} introduced $a = v^2/r$ and the idea that a real force must supply it. **What this lesson adds:** a derivation of the centripetal acceleration from the position vector, and full force analyses of banked curves and vertical loops — including the surprising answer to the opening question: yes, exactly one speed.`,
      r`The same reasoning sets the minimum speed of a roller-coaster loop and the rotation rate a space station would need for artificial gravity.`,
    ],
  },
  sections: [
    {
      id: 'derive',
      title: 'Centripetal acceleration from calculus',
      blocks: [
        { t: 'p', text: r`For uniform circular motion of radius $R$ with angular speed $\omega$ (rad/s), $\vec r(t) = R\cos\omega t\,\hat\imath + R\sin\omega t\,\hat\jmath$. Differentiating twice:` },
        { t: 'eq', tex: r`\vec v = R\omega(-\sin\omega t\,\hat\imath + \cos\omega t\,\hat\jmath), \qquad \vec a = -\omega^2 \vec r, \qquad |\vec a| = \omega^2 R = \frac{v^2}{R}`, kind: 'consequence', formula: 'f-centripetal-calculus', conditions: 'Uniform circular motion; v = ωR. In non-uniform motion add a tangential component dv/dt.' },
        { t: 'p', text: r`The acceleration points towards the centre ($-\vec r$). If the speed changes too, there is also a tangential acceleration $a_t = dv/dt$; the total acceleration is the vector sum of the radial $v^2/R$ and the tangential $a_t$.` },
      ],
    },
    {
      id: 'banked',
      title: 'Banked curves',
      blocks: [
        { t: 'figure', figure: { fig: 'banked-curve', caption: 'On a banked road, the horizontal component of the normal force points towards the centre of the curve.', alt: 'A car on a road banked at angle θ, seen from behind. Weight mg points down; the normal force N is perpendicular to the road; its horizontal component N sin θ points towards the centre of the curve.' } },
        { t: 'p', text: r`Without friction, vertical balance gives $N\cos\theta = mg$ and the horizontal component provides the centripetal force, $N\sin\theta = mv^2/R$. Dividing: $\tan\theta = v^2/(gR)$. There is exactly one speed — independent of the car's mass — at which no friction is needed. With friction (up to $\mu N$ either way) there is a range of safe speeds.` },
        { t: 'eq', tex: r`v_{\text{ideal}} = \sqrt{gR\tan\theta}, \qquad v_{\max} = \sqrt{gR\,\frac{\sin\theta + \mu\cos\theta}{\cos\theta - \mu\sin\theta}}`, kind: 'consequence', formula: 'f-banked-curve', conditions: 'Particle model; static friction coefficient μ; v_max applies when cos θ > μ sin θ.' },
        { t: 'interactive', id: 'banked-curve-lab', intro: 'Predict first. Then set μ = 0 and confirm there is a single safe speed; raise μ to 0.7 (dry road) and watch the range widen.' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — the ideal speed of a slip road',
            situation: r`A curve of radius $100\ \mathrm{m}$ is banked at $15°$. At what speed can a car take it with no sideways friction at all?`,
            known: [r`$R = 100\ \mathrm{m}$`, r`$\theta = 15°$`],
            unknown: r`$v_{\text{ideal}}$`,
            model: 'Frictionless banked curve; car as a particle.',
            relations: [r`\tan\theta = \frac{v^2}{gR}`],
            substitute: [r`v = \sqrt{9.81 \times 100 \times \tan 15°}\ \mathrm{m/s}`],
            result: r`v_{\text{ideal}} \approx 16.2\ \mathrm{m/s} \approx 58\ \mathrm{km/h}`,
            interpret: 'Faster than this, friction must act down the slope; slower, up the slope.',
            check: r`$\theta \to 0$ gives $v \to 0$: a flat icy road cannot be cornered at any speed ✓.`,
          },
        },
      ],
    },
    {
      id: 'vertical',
      title: 'Vertical circles',
      blocks: [
        { t: 'p', text: r`At the top of a vertical loop, both gravity and the track's normal force point towards the centre: $mg + N = mv^2/R$. The track can only push, $N \ge 0$, so the speed at the top must satisfy $v^2 \ge gR$. At the bottom, $N - mg = mv^2/R$, so riders feel much heavier than their weight.` },
        {
          t: 'example', example: {
            title: 'Worked example 2 — a loop-the-loop',
            style: 'faded',
            situation: r`A frictionless track has a vertical loop of radius $10\ \mathrm{m}$. What is the minimum speed at the top, and from what height above the bottom of the loop must a car start from rest?`,
            known: [r`$R = 10\ \mathrm{m}$`],
            unknown: r`$v_{\text{top,min}}$ and the starting height $h$`,
            model: 'Frictionless; energy conserved; at the minimum, N = 0 at the top.',
            relations: [r`mg = \frac{mv^2}{R}`, r`mgh = mg(2R) + \tfrac12 m v^2`],
            substitute: [r`v_{\text{top}} = \sqrt{9.81 \times 10}`, r`h = 2R + \frac{gR}{2g} = 2.5R`],
            result: r`v_{\text{top,min}} \approx 9.9\ \mathrm{m/s}, \qquad h = 25\ \mathrm{m}`,
            interpret: 'Starting from only 20 m — the top of the loop — would not be enough: the car needs kinetic energy at the top.',
            check: r`Mass cancels throughout ✓.`,
          },
        },
        { t: 'p', text: r`**Artificial gravity.** A rotating space station of radius $R$ presses its occupants against the outer wall with $N = m\omega^2 R$. To feel $g$, it needs $\omega = \sqrt{g/R}$: for $R = 100\ \mathrm{m}$ one rotation about every 20 s.` },
      ],
    },
  ],
  practice: [
    {
      id: 'ccd-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:centripetal'],
      prompt: r`A particle moves on $\vec r(t) = 2.0(\cos 3t\,\hat\imath + \sin 3t\,\hat\jmath)$ (m, s). What is the magnitude of its acceleration?`, label: '|a| =',
      answer: { value: 18, unit: 'm/s^2' },
      misconceptions: [{ value: 6, unit: 'm/s^2', tag: 'model', message: 'That is the speed ωR in m/s. Acceleration is ω²R.' }],
      hints: { concept: 'a = ω²R.', relation: r`$\omega = 3\ \mathrm{rad/s}$, $R = 2.0\ \mathrm{m}$`, partial: '9 × 2', solution: '18 m/s²' },
    },
    {
      id: 'ccd-p2', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:banked-curve'],
      prompt: 'Ideal speed of a banked curve (numbers change each time).', label: 'v =',
      params: { R: { min: 40, max: 400, step: 20 }, th: { min: 15, max: 35, step: 1 } },
      generate: ({ R, th }) => {
        const v = Math.sqrt(9.81 * R * Math.tan((th * Math.PI) / 180));
        return {
          prompt: r`A curve of radius $${R}\ \mathrm{m}$ is banked at $${th}°$. What speed needs no friction?`,
          answer: { value: v, unit: 'm/s' },
          misconceptions: [{ value: Math.sqrt(9.81 * R * Math.sin((th * Math.PI) / 180)), unit: 'm/s', tag: 'model', message: 'The condition is tan θ = v²/(gR), not sin θ.' }],
          hints: { concept: 'tan θ = v²/(gR).', relation: r`$v = \sqrt{gR\tan\theta}$`, partial: r`$\tan ${th}° = ${Math.tan((th * Math.PI) / 180).toFixed(4)}$`, solution: `${v.toFixed(2)} m/s` },
          valid: th >= 15,
        };
      },
      hints: { concept: 'tan θ = v²/(gR).', relation: 'v = √(gR tan θ)', partial: 'Compute tan θ.', solution: '√(gR tan θ)' },
    },
    {
      id: 'ccd-p3', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:vertical-circle'],
      prompt: 'A roller-coaster car passes the top of a loop at exactly the minimum speed. At that instant the track’s normal force on the car is:',
      options: [
        { id: 'a', text: 'zero: gravity alone provides the centripetal force', correct: true, explain: 'mg = mv²/R at the minimum.' },
        { id: 'b', text: 'equal to mg upwards', correct: false, explain: 'The track is above the car at the top; it can only push down.' },
        { id: 'c', text: 'mg downwards', correct: false, explain: 'That would need v² = 2gR.' },
        { id: 'd', text: 'equal to the centrifugal force', correct: false, explain: 'There is no outward force in an inertial frame.' },
      ],
      hints: { concept: 'mg + N = mv²/R at the top.', relation: 'Minimum speed: v² = gR.', partial: 'Then N = ?', solution: 'Zero.' },
    },
    {
      id: 'ccd-p4', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:vertical-circle'],
      prompt: r`A $0.50\ \mathrm{kg}$ ball on a $1.0\ \mathrm{m}$ string is whirled in a vertical circle. At the bottom it moves at $6.0\ \mathrm{m/s}$. What is the string tension there?`, label: 'T =',
      answer: { value: 22.905, unit: 'N' },
      misconceptions: [{ value: 18, unit: 'N', tag: 'model', message: 'Add the weight: at the bottom T − mg = mv²/R.' }, { value: 13.095, unit: 'N', tag: 'sign', message: 'At the bottom the tension must exceed the weight.' }],
      hints: { concept: 'Net force upwards provides the centripetal force.', relation: r`$T = mg + mv^2/R$`, partial: r`$4.905 + 18$`, solution: '22.9 N' },
    },
    {
      id: 'ccd-p5', kind: 'multistep', format: 'multi-step', difficulty: 3, skills: ['phys:banked-curve'],
      prompt: r`The $100\ \mathrm{m}$, $15°$ curve has a dry surface with $\mu = 0.50$.`,
      steps: [
        { id: 's1', prompt: 'Ideal (frictionless) speed.', label: 'v =', answer: { value: 16.21, unit: 'm/s' }, errorIfWrong: 'model', misconceptions: [] },
        { id: 's2', prompt: 'Maximum speed before sliding outwards.', label: 'v_max =', answer: { value: 29.49, unit: 'm/s' }, errorIfWrong: 'algebra', misconceptions: [{ value: 22.15, unit: 'm/s', tag: 'model', message: 'That treats the road as flat with μ = 0.5. Use the banked formula.' }] },
      ],
      hints: { concept: 'Friction down the slope at the maximum.', relation: r`$v_{\max}^2 = gR\frac{\sin\theta + \mu\cos\theta}{\cos\theta - \mu\sin\theta}$`, partial: r`ratio $= 0.7418/0.8365 = 0.887$`, solution: '16.2 m/s; 29.5 m/s (106 km/h)' },
    },
    {
      id: 'ccd-p6', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:artificial-gravity'],
      prompt: r`A space station of radius $100\ \mathrm{m}$ rotates to give its occupants an apparent gravity of $9.81\ \mathrm{m/s^2}$ at the rim. What is its rotation period?`, label: 'T =',
      answer: { value: 20.06, unit: 's' },
      misconceptions: [{ value: 3.193, unit: 's', tag: 'model', message: 'That is 1/ω. The period is 2π/ω.' }],
      hints: { concept: 'ω²R = g.', relation: r`$\omega = \sqrt{g/R} = 0.313\ \mathrm{rad/s}$`, partial: r`$T = 2\pi/\omega$`, solution: '20.1 s' },
    },
  ],
  review: {
    points: [
      'r(t) = R(cos ωt, sin ωt) gives a = −ω²r: magnitude ω²R = v²/R, towards the centre.',
      'Non-uniform circular motion adds a tangential acceleration dv/dt.',
      'Banked curve: ideal speed √(gR tan θ), independent of mass; friction widens the safe range.',
      'Vertical loop: at the top v² ≥ gR; from rest on a frictionless track, start at least 2.5R high.',
    ],
  },
  connections: [
    { id: 'hs-circular-motion', relation: 'foundation', note: 'Centripetal acceleration and force.' },
    { id: 'col-gravitation', relation: 'extension', note: 'Planned: orbits as circular motion under gravity.' },
    { id: 'col-rotation', relation: 'extension', note: 'Planned: angular quantities for rotating bodies.' },
  ],
  sources: [
    { source: 'osx-up1', locator: 'Chapter 4 “Motion in Two and Three Dimensions”, section 4.4 “Uniform and Nonuniform Circular Motion”; Chapter 6 “Applications of Newton’s Laws”, section 6.3 “Centripetal Force”', usedFor: 'Centripetal acceleration by differentiation, banked curves, vertical circles.' },
  ],
  glossary: ['centripetal-acceleration', 'centripetal-force', 'angular-velocity'],
  formulas: ['f-centripetal-calculus', 'f-banked-curve'],
};

export const colPotentialEnergy: Lesson = {
  kind: 'lesson',
  id: 'col-potential-energy',
  version: 1,
  track: 'col',
  module: 'col-m4',
  title: 'Potential energy and conservation',
  bgTitle: 'Потенциална енергия и закон за запазване',
  status: 'learner-ready',
  summary: 'Conservative and non-conservative forces; potential energy defined from work; F = −dU/dx; potential-energy diagrams, turning points and stable and unstable equilibrium; energy conservation with non-conservative work.',
  minutes: 55,
  objectives: [
    'Distinguish conservative from non-conservative forces by path independence.',
    'Define potential energy through W = −ΔU and recover the force as F = −dU/dx.',
    'Read a potential-energy diagram: allowed regions, turning points, equilibria and their stability.',
    'Apply ΔK + ΔU = W_nc.',
  ],
  prerequisites: { required: ['col-variable-force-work', 'math-derivatives'], optional: ['hs-energy-conservation'] },
  math: [
    { skill: 'Derivatives', why: 'F = −dU/dx; equilibria where dU/dx = 0.', unit: 'math-derivatives' },
    { skill: 'Second derivative test', why: 'Stable minimum vs unstable maximum.', unit: 'math-derivatives' },
    { skill: 'Integrals', why: 'U(x) = −∫F dx.', unit: 'math-integrals' },
  ],
  opening: {
    question: 'A marble in a bowl rolls back and forth; balanced on top of an upturned bowl, the slightest touch sends it away. A single graph — potential energy against position — predicts both behaviours. How?',
    body: [
      r`**School-level foundation.** {l:hs-energy-conservation|Conservation of energy} used $mgh$ and $\tfrac12 mv^2$. **What this lesson adds:** a general definition of potential energy for any conservative force, the link $F = -dU/dx$ that turns an energy curve into a force, and the energy diagram as a tool for predicting motion without solving it.`,
      r`Energy diagrams are used throughout physics: for molecules, for orbits, for electrons in solids and for the stability of structures.`,
    ],
  },
  sections: [
    {
      id: 'conservative',
      title: 'Conservative forces and potential energy',
      blocks: [
        { t: 'p', text: r`A force is {g:conservative-force|conservative} if the work it does between two points does not depend on the path — equivalently, if its work around any closed loop is zero. Gravity, ideal springs and electrostatic forces are conservative; friction and drag are not (the work they do depends on how far you travel). For a conservative force we can define a potential energy:` },
        { t: 'eq', tex: r`\Delta U = -W_{\text{cons}} = -\int_{x_1}^{x_2} F(x)\,dx, \qquad F(x) = -\frac{dU}{dx}`, kind: 'law', formula: 'f-potential-force', conditions: 'Conservative forces only; U is defined up to an additive constant (choose the zero).' },
        { t: 'p', text: r`Examples: gravity near the surface, $F = -mg$ (up positive), gives $U = mgy$; a spring, $F = -kx$, gives $U = \tfrac12 kx^2$. With non-conservative forces included, energy conservation reads $\Delta K + \Delta U = W_{\text{nc}}$: friction and drag do negative $W_{\text{nc}}$, transferring mechanical energy to thermal energy.` },
        {
          t: 'example', example: {
            title: 'Worked example 1 — force and equilibria from U(x)',
            situation: r`A particle moves in $U(x) = 3x^2 - x^3$ (J, x in m). Find the force, the equilibrium points and their stability.`,
            known: [r`$U(x) = 3x^2 - x^3$`],
            unknown: r`$F(x)$, equilibria, stability`,
            model: 'One-dimensional conservative force.',
            relations: [r`F = -\frac{dU}{dx}`, r`\text{equilibrium: } F = 0`, r`\text{stable if } \frac{d^2U}{dx^2} > 0`],
            rearrange: [r`F(x) = -6x + 3x^2, \qquad \frac{d^2U}{dx^2} = 6 - 6x`],
            substitute: [r`F = 0 \Rightarrow x = 0 \text{ or } x = 2\ \mathrm{m}`, r`U''(0) = 6 > 0, \quad U''(2) = -6 < 0`],
            result: r`x = 0\ \text{stable (minimum)}, \qquad x = 2\ \mathrm{m}\ \text{unstable (maximum)}`,
            interpret: 'Near x = 0 the force pushes back towards 0 (F ≈ −6x, like a spring with k = 6 N/m); near x = 2 m it pushes away.',
            check: r`$F(1) = -3\ \mathrm{N}$: at $x = 1$ the force points back towards 0, consistent with U rising there ✓.`,
          },
        },
      ],
    },
    {
      id: 'diagrams',
      title: 'Potential-energy diagrams',
      blocks: [
        { t: 'p', text: r`Draw $U(x)$ and a horizontal line at the total energy $E$. Since $K = E - U \ge 0$, the particle can only be where the curve lies below the line. Where they cross, $K = 0$: these are **turning points**. Minima of $U$ are stable equilibria (small disturbances lead to oscillation); maxima are unstable.` },
        { t: 'figure', figure: { fig: 'energy-diagram', caption: 'A double well: at low energy the particle is trapped in one well; with enough energy it crosses the central barrier.', alt: 'A W-shaped curve U(x) = x⁴ − 4x² with minima of −4 J at x = ±1.41 m and a local maximum of 0 at x = 0. Horizontal lines at E = −2 J (trapped in one well) and E = +1 J (above the barrier).' } },
        { t: 'interactive', id: 'energy-diagram-lab', intro: 'Predict first. Then raise E through 0 J and watch the turning points merge as the particle escapes its well.' },
        {
          t: 'example', example: {
            title: 'Worked example 2 — a vertical spring launcher',
            style: 'faded',
            situation: r`A spring launcher ($k = 400\ \mathrm{N/m}$) is compressed $0.10\ \mathrm{m}$ and fires a $50\ \mathrm{g}$ ball straight up. Ignoring friction, how high above its release point does the ball rise?`,
            known: [r`$k = 400\ \mathrm{N/m}$`, r`$x = 0.10\ \mathrm{m}$`, r`$m = 0.050\ \mathrm{kg}$`],
            unknown: r`$h$`,
            model: 'Conservative forces only (spring and gravity); the spring’s own extension height is neglected.',
            relations: [r`\tfrac12 kx^2 = mgh`],
            rearrange: [r`h = \frac{kx^2}{2mg}`],
            substitute: [r`h = \frac{400 \times 0.010}{2 \times 0.050 \times 9.81}\ \mathrm{m}`],
            result: r`h \approx 4.1\ \mathrm{m}`,
            interpret: '2.0 J of spring energy becomes gravitational potential energy at the top.',
            check: r`Doubling the compression would quadruple the height ✓.`,
          },
        },
      ],
    },
  ],
  practice: [
    {
      id: 'pe-c1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:force-from-potential'],
      prompt: r`A particle has $U(x) = 5x^2$ (J, m). What is the force on it at $x = 2.0\ \mathrm{m}$?`, label: 'F =',
      answer: { value: -20, unit: 'N' },
      misconceptions: [{ value: 20, unit: 'N', tag: 'sign', message: 'F = −dU/dx: the force points towards lower U.' }],
      hints: { concept: 'F = −dU/dx.', relation: r`$dU/dx = 10x$`, partial: r`$-10 \times 2.0$`, solution: '−20 N (towards x = 0)' },
    },
    {
      id: 'pe-c2', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:conservative'],
      prompt: 'Which force is NOT conservative?',
      options: [
        { id: 'a', text: 'Kinetic friction', correct: true, explain: 'The work it does depends on the path length.' },
        { id: 'b', text: 'Gravity', correct: false, explain: 'Work depends only on the change in height.' },
        { id: 'c', text: 'An ideal spring', correct: false, explain: 'Work depends only on the initial and final extension.' },
        { id: 'd', text: 'The electrostatic force', correct: false, explain: 'It has an electric potential energy.' },
      ],
      hints: { concept: 'Path independence.', relation: 'Work around a closed loop = 0?', partial: 'Friction always opposes motion.', solution: 'Friction.' },
    },
    {
      id: 'pe-c3', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:equilibrium-potential'],
      prompt: r`Where is the equilibrium of a particle with $U(x) = x^2 - 4x$ (J, m)?`, label: 'x =',
      answer: { value: 2, unit: 'm' },
      misconceptions: [{ value: 4, unit: 'm', tag: 'model', message: 'That is where U = 0. Equilibrium is where dU/dx = 0.' }, { value: -4, unit: 'm', tag: 'model', message: 'That is the minimum VALUE of U (in J). The question asks for the position.' }],
      hints: { concept: 'F = 0 where dU/dx = 0.', relation: r`$2x - 4 = 0$`, partial: 'x = 2', solution: 'x = 2 m (stable)' },
    },
    {
      id: 'pe-c4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:spring-energy'],
      prompt: 'Launch speed from a spring (numbers change each time).', label: 'v =',
      params: { k: { min: 100, max: 1000, step: 50 }, x: { min: 0.02, max: 0.2, step: 0.02 }, m: { min: 0.05, max: 0.5, step: 0.05 } },
      generate: ({ k, x, m }) => ({
        prompt: r`A spring ($k = ${k}\ \mathrm{N/m}$) compressed by $${x.toFixed(2)}\ \mathrm{m}$ launches a $${m.toFixed(2)}\ \mathrm{kg}$ block along a frictionless horizontal surface. How fast does the block leave the spring?`,
        answer: { value: x * Math.sqrt(k / m), unit: 'm/s' },
        misconceptions: [{ value: x * Math.sqrt((2 * k) / m), unit: 'm/s', tag: 'algebra', message: 'The ½ appears on both sides: ½kx² = ½mv².' }],
        hints: { concept: 'Spring energy → kinetic energy.', relation: r`$v = x\sqrt{k/m}$`, partial: r`$\sqrt{${k}/${m.toFixed(2)}}$`, solution: `${(x * Math.sqrt(k / m)).toFixed(2)} m/s` },
        valid: m > 0,
      }),
      hints: { concept: 'Spring energy → kinetic energy.', relation: '½kx² = ½mv²', partial: 'Solve for v.', solution: 'x√(k/m)' },
    },
    {
      id: 'pe-c5', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:energy-diagram'],
      prompt: r`A particle with total energy $E = 8.0\ \mathrm{J}$ moves in $U(x) = 2x^2$ (J, m).`,
      steps: [
        { id: 's1', prompt: 'Positive turning point.', label: 'x =', answer: { value: 2, unit: 'm' }, errorIfWrong: 'model', misconceptions: [{ value: 4, unit: 'm', tag: 'algebra', message: 'Solve 2x² = 8: x² = 4.' }] },
        { id: 's2', prompt: 'Kinetic energy at x = 1.0 m.', label: 'K =', answer: { value: 6, unit: 'J' }, errorIfWrong: 'model', misconceptions: [{ value: 2, unit: 'J', tag: 'model', message: 'That is U(1). K = E − U.' }] },
      ],
      hints: { concept: 'Turning points: U = E. Elsewhere K = E − U.', relation: r`$2x^2 = 8$`, partial: 'x = ±2 m', solution: '2.0 m; 6.0 J' },
    },
    {
      id: 'pe-c6', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:nonconservative-work'],
      prompt: r`A $20\ \mathrm{kg}$ sled starts from rest $10\ \mathrm{m}$ above the bottom of a hill and reaches the bottom at $12\ \mathrm{m/s}$. How much work did non-conservative forces do?`, label: 'W_nc =',
      answer: { value: -522, unit: 'J' },
      misconceptions: [{ value: 522, unit: 'J', tag: 'sign', message: 'Friction removes mechanical energy: W_nc is negative.' }, { value: 3402, unit: 'J', tag: 'sign', message: 'ΔU is negative here: W_nc = ΔK + ΔU = 1440 − 1962.' }],
      hints: { concept: 'ΔK + ΔU = W_nc.', relation: r`$\Delta K = 1440\ \mathrm{J}$, $\Delta U = -1962\ \mathrm{J}$`, partial: '1440 − 1962', solution: '−522 J' },
    },
  ],
  review: {
    points: [
      'Conservative forces do path-independent work; potential energy is defined by ΔU = −W.',
      'F = −dU/dx: the force points downhill on the U curve.',
      'Energy diagrams: allowed where U ≤ E; turning points where U = E; minima stable, maxima unstable.',
      'With friction and drag: ΔK + ΔU = W_nc (negative for dissipative forces).',
    ],
  },
  connections: [
    { id: 'col-variable-force-work', relation: 'foundation', note: 'Work as an integral of force.' },
    { id: 'hs-energy-conservation', relation: 'foundation', note: 'Energy conservation with mgh and ½mv².' },
    { id: 'col-gravitation', relation: 'extension', note: 'Planned: gravitational potential energy −GMm/r.' },
    { id: 'col-shm', relation: 'extension', note: 'Planned: small oscillations about a stable minimum.' },
    { id: 'col-potential', relation: 'parallel', note: 'Planned: electric potential, the same idea per unit charge.' },
  ],
  sources: [
    { source: 'osx-up1', locator: 'Chapter 8 “Potential Energy and Conservation of Energy”, sections 8.1 “Potential Energy of a System”, 8.2 “Conservative and Non-Conservative Forces”, 8.3 “Conservation of Energy” and 8.4 “Potential Energy Diagrams and Stability”', usedFor: 'Conservative forces, F = −dU/dx, energy diagrams, stability.' },
  ],
  glossary: ['potential-energy', 'conservative-force', 'equilibrium', 'conservation-of-energy'],
  formulas: ['f-potential-force', 'f-spring-energy'],
};

export const colMomentumCollisions: Lesson = {
  kind: 'lesson',
  id: 'col-momentum-collisions',
  version: 1,
  track: 'col',
  module: 'col-m4',
  title: 'Momentum and collisions',
  bgTitle: 'Импулс и удари',
  status: 'learner-ready',
  summary: 'Newton’s second law as F = dp/dt; impulse as the integral of force over time; conservation of momentum from the third law; elastic collisions solved in general; two-dimensional collisions by components; the centre of mass and its motion.',
  minutes: 55,
  objectives: [
    'Calculate impulse as the area under a force–time graph or ∫F dt.',
    'Derive the final velocities of a one-dimensional elastic collision and use them.',
    'Solve two-dimensional collisions with momentum components.',
    'Find the centre of mass and use v_cm = P/M.',
  ],
  prerequisites: { required: ['col-newton-models', 'math-integrals'], optional: ['hs-momentum'] },
  math: [
    { skill: 'Definite integrals', why: 'J = ∫F dt.', unit: 'math-integrals' },
    { skill: 'Vector components', why: 'Momentum conserved in each direction.', unit: 'math-vectors' },
  ],
  opening: {
    question: 'A football is in contact with a boot for about 4 ms, and the force during that time rises and falls. How can you find the ball’s speed without knowing the force at every instant?',
    body: [
      r`**School-level foundation.** {l:hs-momentum|Momentum and impulse} used $F\Delta t = \Delta p$ with an average force and conservation of momentum in one dimension. **What this lesson adds:** impulse as an integral, a general solution for elastic collisions, collisions in two dimensions, and the centre of mass — the point whose motion momentum conservation fixes.`,
      r`Accident reconstruction, particle physics and rocket propulsion all rest on these ideas.`,
    ],
  },
  sections: [
    {
      id: 'impulse',
      title: 'Impulse as an integral',
      blocks: [
        { t: 'eq', tex: r`\vec F_{\text{net}} = \frac{d\vec p}{dt}, \qquad \vec J = \int_{t_1}^{t_2} \vec F\,dt = \Delta\vec p`, kind: 'law', formula: 'f-impulse-integral', conditions: 'Newton’s second law in momentum form (valid also when mass changes, with care); J is the area under the F–t graph.' },
        { t: 'figure', figure: { fig: 'impulse-graph', caption: 'The impulse of a kick is the area under the force–time graph.', alt: 'A triangular force–time graph rising from 0 to 2000 N at 2 ms and falling back to 0 at 4 ms; the shaded triangle is labelled area = impulse = 4 N·s.' } },
        {
          t: 'example', example: {
            title: 'Worked example 1 — the kick',
            situation: r`A $0.10\ \mathrm{kg}$ ball at rest is kicked. The force rises linearly from 0 to $2000\ \mathrm{N}$ in $2.0\ \mathrm{ms}$ and falls linearly back to 0 in another $2.0\ \mathrm{ms}$. Find the impulse and the ball’s speed.`,
            known: [r`$m = 0.10\ \mathrm{kg}$`, r`$F_{\max} = 2000\ \mathrm{N}$`, r`contact time $4.0\ \mathrm{ms}$`],
            unknown: r`$J$ and $v$`,
            model: 'Only the kick acts during contact (gravity’s impulse, 0.004 N·s, is negligible).',
            relations: [r`J = \int F\,dt = \text{area of triangle}`, r`v = J/m`],
            substitute: [r`J = \tfrac12 \times 0.0040 \times 2000\ \mathrm{N\,s}`, r`v = 4.0/0.10\ \mathrm{m/s}`],
            result: r`J = 4.0\ \mathrm{N\,s}, \qquad v = 40\ \mathrm{m/s}`,
            interpret: 'The average force is 1000 N; the peak is twice that.',
            check: r`Average force × time: $1000 \times 0.004 = 4\ \mathrm{N\,s}$ ✓.`,
          },
        },
      ],
    },
    {
      id: 'collisions',
      title: 'Elastic and two-dimensional collisions',
      blocks: [
        { t: 'p', text: r`In an isolated two-body collision, Newton's third law makes the impulses equal and opposite, so the total momentum is conserved. If kinetic energy is also conserved (elastic), the two conservation laws together fix both final velocities in one dimension:` },
        { t: 'eq', tex: r`v_1' = \frac{m_1 - m_2}{m_1 + m_2}v_1 + \frac{2m_2}{m_1 + m_2}v_2, \qquad v_2' = \frac{2m_1}{m_1 + m_2}v_1 + \frac{m_2 - m_1}{m_1 + m_2}v_2`, kind: 'consequence', formula: 'f-elastic-collision', conditions: 'One-dimensional elastic collision. Equivalent statement: the relative velocity reverses, v₂′ − v₁′ = −(v₂ − v₁).' },
        { t: 'p', text: r`Checks: equal masses exchange velocities (Newton's cradle); a light ball bouncing off a very heavy one at rest simply reverses. In two dimensions, momentum is conserved separately along $x$ and $y$.` },
        { t: 'interactive', id: 'collision-lab', intro: 'Use the elastic setting with equal masses: the moving cart stops and the other takes all its velocity. Then make cart 2 five times heavier.' },
        { t: 'figure', figure: { fig: 'collision-2d', caption: 'A right-angled collision: momentum components add separately.', alt: 'A 1500 kg car moving east at 20 m/s and a 2500 kg van moving north at 15 m/s meet at a junction; afterwards they move together at 12.0 m/s at 51° north of east.' } },
        {
          t: 'example', example: {
            title: 'Worked example 2 — a junction collision',
            style: 'faded',
            situation: r`A $1500\ \mathrm{kg}$ car travelling east at $20\ \mathrm{m/s}$ collides with a $2500\ \mathrm{kg}$ van travelling north at $15\ \mathrm{m/s}$; they lock together. Find their velocity just after the collision.`,
            known: [r`$m_1 = 1500\ \mathrm{kg}$, $\vec v_1 = 20\hat\imath\ \mathrm{m/s}$`, r`$m_2 = 2500\ \mathrm{kg}$, $\vec v_2 = 15\hat\jmath\ \mathrm{m/s}$`],
            unknown: r`$\vec v'$`,
            model: 'Perfectly inelastic; external forces (road friction) negligible during the brief impact.',
            relations: [r`(m_1 + m_2)\vec v' = m_1\vec v_1 + m_2\vec v_2`],
            substitute: [r`\vec p = 30\,000\hat\imath + 37\,500\hat\jmath\ \mathrm{kg\,m/s}`, r`\vec v' = \vec p/4000`],
            result: r`|\vec v'| \approx 12.0\ \mathrm{m/s}\ \text{at}\ 51.3°\ \text{north of east}`,
            interpret: 'Accident investigators run this calculation backwards from skid marks to find the speeds before impact.',
            check: r`Kinetic energy falls from 581 kJ to 288 kJ: inelastic, as expected ✓.`,
          },
        },
      ],
    },
    {
      id: 'cm',
      title: 'The centre of mass',
      blocks: [
        { t: 'eq', tex: r`x_{\text{cm}} = \frac{\sum m_i x_i}{\sum m_i}, \qquad \vec v_{\text{cm}} = \frac{\vec P_{\text{total}}}{M}, \qquad \vec F_{\text{ext}} = M\vec a_{\text{cm}}`, kind: 'consequence', formula: 'f-centre-of-mass', conditions: 'For a system of particles (sums become integrals for continuous bodies).' },
        { t: 'p', text: r`The {g:centre-of-mass|centre of mass} moves as if all the mass were concentrated there and all external forces acted on it. Internal forces — collisions, explosions — cannot change its motion: the fragments of a firework shell spread out, but their centre of mass continues along the original parabola.` },
      ],
    },
  ],
  practice: [
    {
      id: 'mc-p1', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:impulse-integral'],
      prompt: r`A force $F(t) = 500t$ (N, t in s) acts from $t = 0$ to $t = 0.20\ \mathrm{s}$. What impulse does it deliver?`, label: 'J =',
      answer: { value: 10, unit: 'N*s' },
      misconceptions: [{ value: 20, unit: 'N*s', tag: 'algebra', message: 'That is F(0.20) × 0.20. The integral is ½ × 500 × 0.20².' }],
      hints: { concept: 'J = ∫F dt.', relation: r`$\int_0^{0.2} 500t\,dt = 250t^2\big|_0^{0.2}$`, partial: r`$250 \times 0.04$`, solution: '10 N·s' },
    },
    {
      id: 'mc-p2', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:elastic-collision'],
      prompt: r`A $1.0\ \mathrm{kg}$ ball moving at $4.0\ \mathrm{m/s}$ collides elastically head-on with a stationary $3.0\ \mathrm{kg}$ ball.`,
      steps: [
        { id: 's1', prompt: 'Velocity of the 1.0 kg ball afterwards.', label: 'v₁′ =', answer: { value: -2, unit: 'm/s' }, errorIfWrong: 'sign', misconceptions: [{ value: 2, unit: 'm/s', tag: 'sign', message: 'The lighter ball bounces BACK: (m₁ − m₂)/(m₁ + m₂) is negative.' }, { value: 1, unit: 'm/s', tag: 'model', message: 'That would be an inelastic (sticking) collision.' }] },
        { id: 's2', prompt: 'Velocity of the 3.0 kg ball afterwards.', label: 'v₂′ =', answer: { value: 2, unit: 'm/s' }, errorIfWrong: 'algebra', misconceptions: [] },
      ],
      hints: { concept: 'Elastic collision formulas with v₂ = 0.', relation: r`$v_1' = \frac{m_1 - m_2}{m_1 + m_2}v_1$, $v_2' = \frac{2m_1}{m_1 + m_2}v_1$`, partial: r`$v_1' = -\tfrac24 \times 4$`, solution: '−2.0 m/s; +2.0 m/s' },
    },
    {
      id: 'mc-p3', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:centre-of-mass'],
      prompt: r`A $2.0\ \mathrm{kg}$ mass sits at $x = 0$ and a $3.0\ \mathrm{kg}$ mass at $x = 5.0\ \mathrm{m}$. Where is their centre of mass?`, label: 'x_cm =',
      answer: { value: 3, unit: 'm' },
      misconceptions: [{ value: 2.5, unit: 'm', tag: 'model', message: 'That is the midpoint; weight the positions by mass.' }, { value: 2, unit: 'm', tag: 'inverted', message: 'The centre of mass is nearer the HEAVIER mass.' }],
      hints: { concept: 'Mass-weighted average position.', relation: r`$(2 \times 0 + 3 \times 5)/5$`, partial: '15/5', solution: '3.0 m' },
    },
    {
      id: 'mc-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:elastic-collision'],
      prompt: 'Target velocity after an elastic collision (numbers change each time).', label: 'v₂′ =',
      params: { m1: { min: 0.5, max: 5, step: 0.5 }, m2: { min: 0.5, max: 5, step: 0.5 }, v1: { min: 1, max: 10, step: 1 } },
      generate: ({ m1, m2, v1 }) => {
        const u2 = (2 * m1 * v1) / (m1 + m2);
        return {
          prompt: r`A $${m1}\ \mathrm{kg}$ puck at $${v1}\ \mathrm{m/s}$ collides elastically head-on with a stationary $${m2}\ \mathrm{kg}$ puck. What is the second puck’s velocity afterwards?`,
          answer: { value: u2, unit: 'm/s' },
          misconceptions: [{ value: (m1 * v1) / (m1 + m2), unit: 'm/s', tag: 'model', message: 'That is the sticking (perfectly inelastic) result. Elastic gives twice as much.' }],
          hints: { concept: 'Elastic: v₂′ = 2m₁v₁/(m₁ + m₂).', relation: r`$2 \times ${m1} \times ${v1}/(${m1} + ${m2})$`, partial: 'Compute.', solution: `${u2.toFixed(3)} m/s` },
          valid: m1 > 0 && m2 > 0,
        };
      },
      hints: { concept: 'Elastic collision formula.', relation: 'v₂′ = 2m₁v₁/(m₁ + m₂)', partial: 'Substitute.', solution: '2m₁v₁/(m₁ + m₂)' },
    },
    {
      id: 'mc-p5', kind: 'multistep', format: 'multi-step', difficulty: 3, skills: ['phys:collision-2d'],
      prompt: r`A $0.50\ \mathrm{kg}$ puck moving east at $4.0\ \mathrm{m/s}$ strikes an identical stationary puck. Afterwards the first puck moves at $2.0\ \mathrm{m/s}$ at $60°$ north of east.`,
      steps: [
        { id: 's1', prompt: 'East component of the second puck’s velocity.', label: 'vₓ =', answer: { value: 3, unit: 'm/s' }, errorIfWrong: 'model', misconceptions: [{ value: 2, unit: 'm/s', tag: 'model', message: 'Subtract only the EAST component of the first puck (1.0 m/s).' }] },
        { id: 's2', prompt: 'North component (sign matters).', label: 'v_y =', answer: { value: -1.732, unit: 'm/s' }, errorIfWrong: 'sign', misconceptions: [{ value: 1.732, unit: 'm/s', tag: 'sign', message: 'Total north momentum is zero, so the second puck goes SOUTH.' }] },
        { id: 's3', prompt: 'Speed of the second puck.', label: 'v =', answer: { value: 3.464, unit: 'm/s' }, errorIfWrong: 'arithmetic', misconceptions: [] },
      ],
      hints: { concept: 'Conserve each component separately (equal masses cancel).', relation: r`$4.0 = 2.0\cos 60° + v_x$; $0 = 2.0\sin 60° + v_y$`, partial: r`$v_x = 3.0$, $v_y = -1.73$`, solution: '3.0 m/s; −1.73 m/s; 3.46 m/s at 30° south of east' },
    },
    {
      id: 'mc-p6', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:centre-of-mass'],
      prompt: 'A firework shell explodes at the top of its flight. Ignoring air resistance, the centre of mass of the fragments:',
      options: [
        { id: 'a', text: 'continues along the original parabola', correct: true, explain: 'Only external forces (gravity) affect the centre of mass.' },
        { id: 'b', text: 'stops and falls straight down', correct: false, explain: 'The explosion’s internal forces cannot change the total momentum.' },
        { id: 'c', text: 'moves upwards because of the explosion', correct: false, explain: 'Internal forces cancel in pairs.' },
        { id: 'd', text: 'cannot be predicted', correct: false, explain: 'F_ext = Ma_cm predicts it exactly.' },
      ],
      hints: { concept: 'F_ext = M a_cm.', relation: 'Internal forces cancel.', partial: 'Only gravity is external.', solution: 'Same parabola.' },
    },
  ],
  review: {
    points: [
      'F = dp/dt; impulse J = ∫F dt = Δp = area under the F–t graph.',
      'Isolated systems conserve momentum (Newton’s third law).',
      'Elastic 1D: v₁′ = (m₁ − m₂)v₁/(m₁ + m₂) (target at rest), v₂′ = 2m₁v₁/(m₁ + m₂); relative velocity reverses.',
      '2D: conserve each component separately.',
      'Centre of mass: x_cm = Σmx/Σm, v_cm = P/M; only external forces change its motion.',
    ],
  },
  connections: [
    { id: 'hs-momentum', relation: 'foundation', note: 'Momentum, average impulse, 1D conservation.' },
    { id: 'col-angular-momentum', relation: 'extension', note: 'Planned: the rotational analogue.' },
    { id: 'col-kinetic-theory', relation: 'application', note: 'Planned: gas pressure from molecular impulses.' },
    { id: 'math-integrals', relation: 'foundation', note: 'Impulse as an integral.' },
  ],
  sources: [
    { source: 'osx-up1', locator: 'Chapter 9 “Linear Momentum and Collisions”, sections 9.2 “Impulse and Collisions”, 9.3 “Conservation of Linear Momentum”, 9.4 “Types of Collisions”, 9.5 “Collisions in Multiple Dimensions” and 9.6 “Center of Mass”', usedFor: 'Impulse integral, conservation, elastic and 2D collisions, centre of mass.' },
  ],
  glossary: ['momentum', 'impulse', 'elastic-collision', 'inelastic-collision', 'centre-of-mass'],
  formulas: ['f-impulse-integral', 'f-elastic-collision', 'f-centre-of-mass'],
};
