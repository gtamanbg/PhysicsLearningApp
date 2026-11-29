import type { Lesson } from '../types';

const r = String.raw;

export const colRotation: Lesson = {
  kind: 'lesson',
  id: 'col-rotation',
  version: 1,
  track: 'col',
  module: 'col-m5',
  title: 'Rotational kinematics',
  bgTitle: 'Кинематика на въртеливото движение',
  status: 'learner-ready',
  summary: 'Angular position, velocity and acceleration in radians; constant angular acceleration; linking angular and linear quantities; rotational kinetic energy and moment of inertia; rolling without slipping.',
  minutes: 50,
  objectives: [
    'Use θ, ω = dθ/dt and α = dω/dt in radian units, and convert from rpm.',
    'Apply the constant-angular-acceleration equations.',
    'Relate s = rθ, v = ωr, a_t = αr and a_c = ω²r.',
    'Use rotational kinetic energy ½Iω² and analyse rolling down an incline by energy.',
  ],
  prerequisites: { required: ['col-calculus-motion', 'math-trig'], optional: ['col-circular-dynamics'] },
  math: [
    { skill: 'Radian measure', why: 'Angular quantities must be in radians for s = rθ.', unit: 'math-trig' },
    { skill: 'Derivatives', why: 'ω and α as rates of change.', unit: 'math-derivatives' },
  ],
  opening: {
    question: 'Roll a solid ball and a hoop of the same mass and radius down the same slope. The ball wins every time. Why should the distribution of mass decide a race?',
    body: [
      r`**School-level foundation.** {l:hs-circular-motion|Circular motion} treated a particle moving in a circle. **What this lesson adds:** whole rigid bodies rotating, with angular quantities that play the roles of position, velocity and acceleration, and a new property — the moment of inertia — that measures how mass is spread about the axis.`,
      r`Motors, flywheels, turbines, wheels and gears are all described this way; the electrician track's motor rating plates quote speed in rpm and torque in N·m.`,
    ],
  },
  sections: [
    {
      id: 'angular',
      title: 'Angular quantities',
      blocks: [
        { t: 'figure', figure: { fig: 'radian', caption: 'Arc length s = rθ (θ in radians); every point of a rigid body shares the same ω, but speed grows with radius.', alt: 'A disc with an angle θ marked from a reference line; the arc s = rθ is highlighted at radius r, and a tangent arrow at the rim shows v = ωr. Notes: ω = dθ/dt, α = dω/dt, one revolution = 2π rad.' } },
        { t: 'eq', tex: r`\omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt}, \qquad v = \omega r, \qquad a_t = \alpha r, \qquad a_c = \omega^2 r`, kind: 'definition', formula: 'f-angular', conditions: 'θ in radians. All points of a rigid body share θ, ω and α; linear quantities depend on r.' },
        { t: 'p', text: r`With constant $\alpha$ the same integrations as in linear motion give $\omega = \omega_0 + \alpha t$, $\theta = \omega_0 t + \tfrac12\alpha t^2$ and $\omega^2 = \omega_0^2 + 2\alpha\theta$. Engineers quote rotation rates in revolutions per minute: $1\ \mathrm{rpm} = 2\pi/60\ \mathrm{rad/s}$, so a 1450 rpm motor turns at about 152 rad/s.` },
        {
          t: 'example', example: {
            title: 'Worked example 1 — a wheel spinning up',
            situation: r`A grinding wheel of radius $0.30\ \mathrm{m}$ starts from rest with constant angular acceleration $2.0\ \mathrm{rad/s^2}$. After $5.0\ \mathrm{s}$, find its angular speed, the angle turned, and the speed and accelerations of a point on the rim.`,
            known: [r`$\omega_0 = 0$, $\alpha = 2.0\ \mathrm{rad/s^2}$`, r`$t = 5.0\ \mathrm{s}$`, r`$r = 0.30\ \mathrm{m}$`],
            unknown: r`$\omega$, $\theta$, $v$, $a_t$, $a_c$`,
            model: 'Rigid body; constant α.',
            relations: [r`\omega = \alpha t`, r`\theta = \tfrac12\alpha t^2`, r`v = \omega r,\ a_t = \alpha r,\ a_c = \omega^2 r`],
            substitute: [r`\omega = 10\ \mathrm{rad/s}`, r`\theta = 25\ \mathrm{rad}`, r`v = 3.0\ \mathrm{m/s},\ a_t = 0.60\ \mathrm{m/s^2},\ a_c = 30\ \mathrm{m/s^2}`],
            result: r`\omega = 10\ \mathrm{rad/s}\ (95\ \mathrm{rpm}), \quad \theta = 25\ \mathrm{rad} \approx 4.0\ \text{rev}`,
            interpret: 'Even at this modest speed the centripetal acceleration at the rim is three times g; at the wheel’s working speed it is hundreds of g, which is why grinding wheels have speed ratings and guards.',
            check: r`Radians are dimensionless, so $\omega r$ has units m/s ✓.`,
          },
        },
        { t: 'callout', kind: 'safety', title: 'Rated speeds', body: [r`Grinding and cutting discs carry a maximum speed (rpm or m/s) because the stress in a spinning disc grows with $\omega^2$. Never fit a disc rated below the tool's speed; follow the workplace rules for abrasive wheels.`] },
      ],
    },
    {
      id: 'energy',
      title: 'Rotational kinetic energy and rolling',
      blocks: [
        { t: 'eq', tex: r`K_{\text{rot}} = \tfrac12 I\omega^2, \qquad I = \sum m_i r_i^2`, kind: 'definition', formula: 'f-rotational-ke', conditions: 'I about the rotation axis; for continuous bodies the sum becomes an integral (see the moments in the next lesson).' },
        { t: 'p', text: r`The {g:moment-of-inertia|moment of inertia} $I$ plays the role of mass in rotation; it depends on how far the mass is from the axis. A body rolling without slipping has $v_{\text{cm}} = \omega R$ and kinetic energy $\tfrac12 Mv^2 + \tfrac12 I\omega^2 = \tfrac12 Mv^2(1 + I/MR^2)$. Rolling from rest down a height $h$:` },
        { t: 'eq', tex: r`v = \sqrt{\frac{2gh}{1 + I/(MR^2)}}, \qquad a = \frac{g\sin\theta}{1 + I/(MR^2)}`, kind: 'consequence', formula: 'f-rolling', conditions: 'Rolling without slipping (static friction does no work); rolling resistance neglected.' },
        { t: 'interactive', id: 'rolling-lab', intro: 'Predict first. Then change the angle: does the order of the race ever change?' },
        {
          t: 'example', example: {
            title: 'Worked example 2 — a ball rolling down a slope',
            style: 'faded',
            situation: r`A solid sphere ($I = \tfrac25 MR^2$) rolls from rest down a $2.0\ \mathrm{m}$ slope inclined at $20°$. Find its acceleration, its speed at the bottom and the time taken.`,
            known: [r`$I/(MR^2) = 0.4$`, r`$\theta = 20°$`, r`$L = 2.0\ \mathrm{m}$`],
            unknown: r`$a$, $v$, $t$`,
            model: 'Rolling without slipping from rest.',
            relations: [r`a = \frac{g\sin\theta}{1.4}`, r`v^2 = 2aL`, r`t = \sqrt{2L/a}`],
            substitute: [r`a = \frac{9.81 \times 0.342}{1.4}\ \mathrm{m/s^2}`],
            result: r`a \approx 2.40\ \mathrm{m/s^2}, \quad v \approx 3.10\ \mathrm{m/s}, \quad t \approx 1.29\ \mathrm{s}`,
            interpret: 'A frictionless sliding block would reach 3.66 m/s: 2/7 of the ball’s energy goes into spinning.',
            check: r`Mass and radius cancel: any solid sphere gives the same result ✓.`,
          },
        },
      ],
    },
  ],
  practice: [
    {
      id: 'rot-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:angular-velocity'],
      prompt: r`A motor turns at $1500\ \mathrm{rpm}$. What is its angular speed in rad/s?`, label: 'ω =',
      answer: { value: 157.08, unit: 'rad/s' },
      misconceptions: [{ value: 25, unit: 'rad/s', tag: 'unit', message: 'That is rev/s. Multiply by 2π.' }, { value: 9425, unit: 'rad/s', tag: 'unit', message: 'Divide by 60 to go from per minute to per second.' }],
      hints: { concept: '1 rev = 2π rad, 1 min = 60 s.', relation: r`$\omega = 1500 \times 2\pi/60$`, partial: r`$25 \times 2\pi$`, solution: '157 rad/s' },
    },
    {
      id: 'rot-p2', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:angular-linear'],
      prompt: r`A bicycle wheel of radius $0.34\ \mathrm{m}$ turns at $20\ \mathrm{rad/s}$ without slipping. How fast is the bicycle moving?`, label: 'v =',
      answer: { value: 6.8, unit: 'm/s' },
      misconceptions: [{ value: 58.82, unit: 'm/s', tag: 'inverted', message: 'v = ωr, not ω/r.' }],
      hints: { concept: 'Rolling without slipping: v = ωR.', relation: r`$20 \times 0.34$`, partial: '6.8', solution: '6.8 m/s (24.5 km/h)' },
    },
    {
      id: 'rot-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:rotation'],
      prompt: 'On a turntable rotating at constant ω, a point near the rim and a point near the centre have:',
      options: [
        { id: 'a', text: 'the same angular speed but different linear speeds', correct: true, explain: 'ω is shared by the rigid body; v = ωr grows with r.' },
        { id: 'b', text: 'the same linear speed', correct: false, explain: 'The rim travels further each turn.' },
        { id: 'c', text: 'different angular speeds', correct: false, explain: 'Every point turns through the same angle in the same time.' },
        { id: 'd', text: 'zero acceleration, since ω is constant', correct: false, explain: 'Each has centripetal acceleration ω²r.' },
      ],
      hints: { concept: 'Rigid body: one ω.', relation: 'v = ωr.', partial: 'Different r.', solution: 'Same ω, different v.' },
    },
    {
      id: 'rot-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:angular-kinematics'],
      prompt: 'Revolutions during spin-up (numbers change each time).', label: 'N =',
      params: { a: { min: 0.5, max: 5, step: 0.5 }, t: { min: 2, max: 12, step: 1 } },
      generate: ({ a, t }) => {
        const th = 0.5 * a * t * t;
        return {
          prompt: r`A flywheel starts from rest with angular acceleration $${a}\ \mathrm{rad/s^2}$. How many revolutions does it make in $${t}\ \mathrm{s}$?`,
          answer: { value: th / (2 * Math.PI), unit: '' },
          misconceptions: [{ value: th, unit: '', tag: 'unit', message: 'That is the angle in radians. Divide by 2π.' }],
          hints: { concept: 'θ = ½αt², then revolutions = θ/2π.', relation: r`$\theta = 0.5 \times ${a} \times ${t}^2$`, partial: r`$\theta = ${th.toFixed(1)}\ \mathrm{rad}$`, solution: `${(th / (2 * Math.PI)).toFixed(2)} rev` },
          valid: th > 0,
        };
      },
      hints: { concept: 'θ = ½αt².', relation: 'θ/2π revolutions', partial: 'Radians first.', solution: '½αt²/2π' },
    },
    {
      id: 'rot-p5', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:rolling'],
      prompt: r`A solid cylinder ($I = \tfrac12 MR^2$) rolls from rest down a ramp, dropping a height of $1.0\ \mathrm{m}$.`,
      steps: [
        { id: 's1', prompt: 'Speed at the bottom.', label: 'v =', answer: { value: 3.617, unit: 'm/s' }, errorIfWrong: 'model', misconceptions: [{ value: 4.429, unit: 'm/s', tag: 'model', message: 'That ignores rotation (sliding block). Use 1 + I/MR² = 1.5.' }] },
        { id: 's2', prompt: 'Fraction of the kinetic energy that is rotational.', label: 'fraction =', answer: { value: 33.33, unit: '%' }, errorIfWrong: 'model', misconceptions: [{ value: 50, unit: '%', tag: 'model', message: 'K_rot/K_total = (I/MR²)/(1 + I/MR²) = 0.5/1.5.' }] },
      ],
      hints: { concept: 'Energy shared between translation and rotation.', relation: r`$mgh = \tfrac12 Mv^2(1 + \tfrac12)$`, partial: r`$v = \sqrt{4gh/3}$`, solution: '3.62 m/s; one third' },
    },
    {
      id: 'rot-p6', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:rotational-ke'],
      prompt: r`A flywheel with $I = 2.0\ \mathrm{kg\,m^2}$ spins at $3000\ \mathrm{rpm}$. How much kinetic energy does it store?`, label: 'K =',
      answer: { value: 98696, unit: 'J' },
      misconceptions: [{ value: 9000000, unit: 'J', tag: 'unit', message: 'Convert rpm to rad/s first (314 rad/s).' }, { value: 197392, unit: 'J', tag: 'algebra', message: 'Include the ½.' }],
      hints: { concept: 'K = ½Iω² with ω in rad/s.', relation: r`$\omega = 3000 \times 2\pi/60 = 314.2\ \mathrm{rad/s}$`, partial: r`$0.5 \times 2.0 \times 314.2^2$`, solution: '98.7 kJ' },
    },
  ],
  review: {
    points: [
      'θ in radians; ω = dθ/dt; α = dω/dt; 1 rpm = 2π/60 rad/s.',
      'Constant α: ω = ω₀ + αt, θ = ω₀t + ½αt², ω² = ω₀² + 2αθ.',
      'v = ωr, a_t = αr, a_c = ω²r.',
      'K_rot = ½Iω², I = Σmr²; rolling: v = √(2gh/(1 + I/MR²)).',
    ],
  },
  connections: [
    { id: 'col-circular-dynamics', relation: 'foundation', note: 'Centripetal acceleration ω²r.' },
    { id: 'col-torque', relation: 'extension', note: 'What causes angular acceleration.' },
    { id: 'el-generators-motors', relation: 'application', note: 'Motor speeds in rpm and synchronous speed.' },
  ],
  sources: [
    { source: 'osx-up1', locator: 'Chapter 10 “Fixed-Axis Rotation”, sections 10.1 “Rotational Variables”, 10.2 “Rotation with Constant Angular Acceleration”, 10.3 “Relating Angular and Translational Quantities” and 10.4 “Moment of Inertia and Rotational Kinetic Energy”; Chapter 11 “Angular Momentum”, section 11.1 “Rolling Motion”', usedFor: 'Angular kinematics, rotational kinetic energy, rolling.' },
  ],
  glossary: ['angular-velocity', 'radian', 'moment-of-inertia'],
  formulas: ['f-angular', 'f-rotational-ke', 'f-rolling'],
};

export const colTorque: Lesson = {
  kind: 'lesson',
  id: 'col-torque',
  version: 1,
  track: 'col',
  module: 'col-m5',
  title: 'Torque and moment of inertia',
  bgTitle: 'Въртящ момент и инерчен момент',
  status: 'learner-ready',
  summary: 'Torque as a cross product, the rotational form of Newton’s second law τ = Iα, calculating moments of inertia (point masses, standard shapes, the parallel-axis theorem), pulleys with mass, and rotational work and power.',
  minutes: 55,
  objectives: [
    'Calculate torque as τ = rF sin φ and as r × F.',
    'Find moments of inertia for point masses and standard shapes, using the parallel-axis theorem.',
    'Apply τ_net = Iα, including Atwood machines with massive pulleys.',
    'Use rotational work W = ∫τ dθ and power P = τω.',
  ],
  prerequisites: { required: ['col-rotation', 'col-newton-models'], optional: ['hs-equilibrium', 'col-vectors'] },
  math: [
    { skill: 'Cross product', why: 'τ = r × F.', unit: 'math-vectors' },
    { skill: 'Simultaneous equations', why: 'Coupled translation and rotation.', unit: 'math-simultaneous' },
  ],
  opening: {
    question: 'A motor’s rating plate says 4 kW at 1450 rpm. What torque does it deliver — and how quickly could it spin up a heavy flywheel?',
    body: [
      r`**School-level foundation.** {l:hs-equilibrium|Equilibrium and moments} used moments ($M = Fd$) to balance beams. **What this lesson adds:** torque as a vector, and its dynamical role — a net torque produces angular acceleration in proportion to the moment of inertia, exactly as a net force produces linear acceleration in proportion to mass.`,
      r`This links directly to motors: power = torque × angular speed.`,
    ],
  },
  sections: [
    {
      id: 'torque',
      title: 'Torque',
      blocks: [
        { t: 'eq', tex: r`\vec\tau = \vec r \times \vec F, \qquad |\vec\tau| = rF\sin\varphi`, kind: 'definition', formula: 'f-torque', symbols: [{ s: '\\vec r', name: 'position of the point of application from the axis', unit: '\\mathrm{m}' }, { s: '\\varphi', name: 'angle between r and F', unit: '°' }], conditions: 'About a chosen axis or point; direction by the right-hand rule.' },
        { t: 'figure', figure: { fig: 'torque', caption: 'Only the component of the force perpendicular to the lever turns it.', alt: 'A spanner of length r on a nut, with a force F at angle φ to the handle; the turning effect is r F sin φ.' } },
        {
          t: 'example', example: {
            title: 'Worked example 1 — a spanner at an angle',
            situation: r`A force of $50\ \mathrm{N}$ is applied at the end of a $0.25\ \mathrm{m}$ spanner at $60°$ to the handle. Find the torque.`,
            known: [r`$r = 0.25\ \mathrm{m}$`, r`$F = 50\ \mathrm{N}$`, r`$\varphi = 60°$`],
            unknown: r`$\tau$`,
            model: 'Torque about the nut’s axis.',
            relations: [r`\tau = rF\sin\varphi`],
            substitute: [r`\tau = 0.25 \times 50 \times \sin 60°\ \mathrm{N\,m}`],
            result: r`\tau \approx 10.8\ \mathrm{N\,m}`,
            interpret: 'Pushing at right angles would give 12.5 N·m.',
            check: r`$\varphi = 0$ (pushing along the handle) gives zero torque ✓.`,
          },
        },
      ],
    },
    {
      id: 'second-law',
      title: 'Newton’s second law for rotation',
      blocks: [
        { t: 'eq', tex: r`\tau_{\text{net}} = I\alpha`, kind: 'law', formula: 'f-torque-inertia', conditions: 'Rotation about a fixed axis (or about the centre of mass); I about that axis.' },
        { t: 'p', text: r`Moments of inertia of extended bodies come from integrating $I = \int r^2\,dm$; the standard results are shown below. For an axis parallel to one through the centre of mass at distance $d$, the {g:parallel-axis-theorem|parallel-axis theorem} gives $I = I_{\text{cm}} + Md^2$: a rod about its end is $\tfrac1{12}ML^2 + M(L/2)^2 = \tfrac13 ML^2$.` },
        { t: 'figure', figure: { fig: 'inertia-shapes', caption: 'Moments of inertia of common uniform bodies.', alt: 'Six panels: thin hoop MR², solid disc ½MR², solid sphere ⅖MR², hollow sphere ⅔MR², thin rod about its centre ML²/12, thin rod about one end ML²/3.' } },
        {
          t: 'example', example: {
            title: 'Worked example 2 — an Atwood machine with a heavy pulley',
            style: 'faded',
            situation: r`The $3.0\ \mathrm{kg}$ and $5.0\ \mathrm{kg}$ masses hang from a cord over a pulley that is a uniform disc of mass $2.0\ \mathrm{kg}$ and radius $0.10\ \mathrm{m}$. The cord does not slip. Find $a$ and both tensions.`,
            known: [r`$m_1 = 3.0$, $m_2 = 5.0\ \mathrm{kg}$`, r`$I = \tfrac12 MR^2 = 0.010\ \mathrm{kg\,m^2}$`, r`$a = \alpha R$`],
            unknown: r`$a$, $T_1$, $T_2$`,
            model: 'Massless cord, no slipping, frictionless axle.',
            relations: [r`T_1 - m_1g = m_1a`, r`m_2g - T_2 = m_2a`, r`(T_2 - T_1)R = I\alpha = Ia/R`],
            rearrange: [r`a = \frac{(m_2 - m_1)g}{m_1 + m_2 + I/R^2}`],
            substitute: [r`a = \frac{2.0 \times 9.81}{8.0 + 1.0}\ \mathrm{m/s^2}`],
            result: r`a \approx 2.18\ \mathrm{m/s^2}, \quad T_1 \approx 36.0\ \mathrm{N}, \quad T_2 \approx 38.1\ \mathrm{N}`,
            interpret: 'The pulley adds I/R² = 1.0 kg of “effective mass” and the tensions now differ — that difference is what spins it up.',
            check: r`$I \to 0$ recovers the ideal result 2.45 m/s² ✓.`,
          },
        },
        { t: 'p', text: r`**Work and power.** A torque turning through $d\theta$ does work $dW = \tau\,d\theta$, so $P = \tau\omega$. A 4 kW motor at 1450 rpm (152 rad/s) delivers $\tau = P/\omega \approx 26\ \mathrm{N\,m}$.` },
        { t: 'eq', tex: r`W = \int \tau\,d\theta, \qquad P = \tau\omega`, kind: 'consequence', formula: 'f-rotational-power', conditions: 'Torque about the rotation axis; ω in rad/s.' },
      ],
    },
  ],
  practice: [
    {
      id: 'trq-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:moment-of-inertia'],
      prompt: r`Point masses of $2.0\ \mathrm{kg}$ at $0.50\ \mathrm{m}$ and $3.0\ \mathrm{kg}$ at $0.20\ \mathrm{m}$ from an axis are joined by light rods. What is the moment of inertia?`, label: 'I =',
      answer: { value: 0.62, unit: 'kg*m^2' },
      misconceptions: [{ value: 1.6, unit: 'kg*m^2', tag: 'algebra', message: 'Square the distances: I = Σmr².' }],
      hints: { concept: 'I = Σmr².', relation: r`$2.0 \times 0.25 + 3.0 \times 0.04$`, partial: '0.50 + 0.12', solution: '0.62 kg·m²' },
    },
    {
      id: 'trq-p2', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:parallel-axis'],
      prompt: r`A uniform rod of mass $1.2\ \mathrm{kg}$ and length $0.90\ \mathrm{m}$ swings about one end. Use the parallel-axis theorem to find its moment of inertia.`, label: 'I =',
      answer: { value: 0.324, unit: 'kg*m^2' },
      misconceptions: [{ value: 0.081, unit: 'kg*m^2', tag: 'model', message: 'That is about the centre. Add Md² with d = L/2.' }],
      hints: { concept: 'I = I_cm + Md².', relation: r`$\tfrac1{12}ML^2 + M(L/2)^2$`, partial: '0.081 + 0.243', solution: '0.324 kg·m² (= ML²/3)' },
    },
    {
      id: 'trq-p3', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:torque'],
      prompt: 'Torque from a force at an angle (numbers change each time).', label: 'τ =',
      params: { r: { min: 0.1, max: 0.6, step: 0.05 }, F: { min: 20, max: 200, step: 10 }, ph: { min: 20, max: 40, step: 5 } },
      generate: ({ r: rr, F, ph }) => {
        const tau = rr * F * Math.sin((ph * Math.PI) / 180);
        return {
          prompt: r`A force of $${F}\ \mathrm{N}$ acts $${rr.toFixed(2)}\ \mathrm{m}$ from a pivot, at $${ph}°$ to the line from the pivot. What torque does it produce?`,
          answer: { value: tau, unit: 'N*m' },
          misconceptions: [{ value: rr * F * Math.cos((ph * Math.PI) / 180), unit: 'N*m', tag: 'model', message: 'Use sin φ: only the perpendicular component turns.' }],
          hints: { concept: 'τ = rF sin φ.', relation: r`$${rr.toFixed(2)} \times ${F} \times \sin ${ph}°$`, partial: 'Compute.', solution: `${tau.toFixed(2)} N·m` },
          valid: ph <= 40,
        };
      },
      hints: { concept: 'τ = rF sin φ.', relation: 'Perpendicular component.', partial: 'Use degrees.', solution: 'rF sin φ' },
    },
    {
      id: 'trq-p4', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:torque-inertia'],
      prompt: r`A grinding wheel (uniform disc, $M = 4.0\ \mathrm{kg}$, $R = 0.20\ \mathrm{m}$) is driven by a constant net torque of $0.80\ \mathrm{N\,m}$ from rest.`,
      steps: [
        { id: 's1', prompt: 'Moment of inertia.', label: 'I =', answer: { value: 0.08, unit: 'kg*m^2' }, errorIfWrong: 'model', misconceptions: [{ value: 0.16, unit: 'kg*m^2', tag: 'model', message: 'A solid disc has I = ½MR².' }] },
        { id: 's2', prompt: 'Angular acceleration.', label: 'α =', answer: { value: 10, unit: 'rad/s^2' }, errorIfWrong: 'algebra', misconceptions: [] },
        { id: 's3', prompt: 'Time to reach 3000 rpm.', label: 't =', answer: { value: 31.42, unit: 's' }, errorIfWrong: 'unit', misconceptions: [{ value: 300, unit: 's', tag: 'unit', message: 'Convert 3000 rpm to 314 rad/s.' }] },
      ],
      hints: { concept: 'τ = Iα, then ω = αt.', relation: r`$I = \tfrac12 MR^2$`, partial: r`$\alpha = 0.80/0.080$`, solution: '0.080 kg·m²; 10 rad/s²; 31.4 s' },
    },
    {
      id: 'trq-p5', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:rotational-power'],
      prompt: r`A motor delivers $4.0\ \mathrm{kW}$ at $1450\ \mathrm{rpm}$. What torque does it produce?`, label: 'τ =',
      answer: { value: 26.34, unit: 'N*m' },
      misconceptions: [{ value: 2.759, unit: 'N*m', tag: 'unit', message: 'Use ω in rad/s (151.8), not rpm.' }],
      hints: { concept: 'P = τω.', relation: r`$\omega = 1450 \times 2\pi/60$`, partial: r`$\tau = 4000/151.8$`, solution: '26.3 N·m' },
    },
    {
      id: 'trq-p6', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:moment-of-inertia'],
      prompt: 'Two wheels have the same mass and radius; one is a solid disc, the other a rim with light spokes. The same torque acts on each. Which has the larger angular acceleration?',
      options: [
        { id: 'a', text: 'The solid disc', correct: true, explain: 'Its mass is nearer the axis, so I = ½MR² < MR².' },
        { id: 'b', text: 'The spoked rim', correct: false, explain: 'Mass at the rim gives the larger I, so the smaller α.' },
        { id: 'c', text: 'They are equal, since masses are equal', correct: false, explain: 'Rotation depends on how mass is distributed.' },
        { id: 'd', text: 'It depends on the torque', correct: false, explain: 'For any torque, α = τ/I and the disc has the smaller I.' },
      ],
      hints: { concept: 'α = τ/I.', relation: 'Compare I.', partial: '½MR² vs MR².', solution: 'The solid disc.' },
    },
  ],
  review: {
    points: [
      'τ = r × F, |τ| = rF sin φ.',
      'τ_net = Iα; I = ∫r² dm; standard shapes from the table.',
      'Parallel-axis theorem: I = I_cm + Md².',
      'Massive pulley: tensions differ; a = (m₂ − m₁)g/(m₁ + m₂ + I/R²).',
      'Rotational work ∫τ dθ; power P = τω.',
    ],
  },
  connections: [
    { id: 'hs-equilibrium', relation: 'foundation', note: 'Moments and balance.' },
    { id: 'col-rotation', relation: 'foundation', note: 'Angular kinematics.' },
    { id: 'col-angular-momentum', relation: 'extension', note: 'τ = dL/dt.' },
    { id: 'el-nameplates', relation: 'application', note: 'Motor power, speed and torque on rating plates.' },
  ],
  sources: [
    { source: 'osx-up1', locator: 'Chapter 10 “Fixed-Axis Rotation”, sections 10.5 “Calculating Moments of Inertia”, 10.6 “Torque”, 10.7 “Newton’s Second Law for Rotation” and 10.8 “Work and Power for Rotational Motion”', usedFor: 'Torque, moments of inertia, parallel-axis theorem, τ = Iα, rotational power.' },
  ],
  glossary: ['torque', 'moment-of-inertia', 'parallel-axis-theorem', 'moment'],
  formulas: ['f-torque', 'f-torque-inertia', 'f-rotational-power'],
};

export const colAngularMomentum: Lesson = {
  kind: 'lesson',
  id: 'col-angular-momentum',
  version: 1,
  track: 'col',
  module: 'col-m5',
  title: 'Angular momentum',
  bgTitle: 'Момент на импулса',
  status: 'learner-ready',
  summary: 'Angular momentum of a particle and of a rigid body; τ = dL/dt; conservation of angular momentum and its consequences — spinning skaters, collapsing stars, rotational collisions and Kepler’s second law.',
  minutes: 45,
  objectives: [
    'Calculate L = r × p for a particle and L = Iω for a rigid body.',
    'Relate net torque to the rate of change of angular momentum.',
    'Apply conservation of angular momentum when the external torque is zero.',
    'Explain why kinetic energy can change while angular momentum is conserved.',
  ],
  prerequisites: { required: ['col-torque'], optional: ['col-momentum-collisions'] },
  math: [
    { skill: 'Cross product', why: 'L = r × p.', unit: 'math-vectors' },
    { skill: 'Ratios', why: 'I₁ω₁ = I₂ω₂.', unit: 'math-fractions-ratios' },
  ],
  opening: {
    question: 'A figure skater spinning with arms outstretched pulls them in and whirls three times faster. Nothing pushed her. Where did the extra spin come from?',
    body: [
      r`**School-level foundation.** {l:hs-momentum|Momentum and impulse} showed that linear momentum is conserved when no external force acts. **What this lesson adds:** the rotational counterpart. With no external torque, angular momentum $L = I\omega$ is fixed, so reducing $I$ forces $\omega$ up.`,
      r`The same law makes collapsing stars spin into pulsars, keeps a bicycle wheel upright and makes planets sweep out equal areas in equal times.`,
    ],
  },
  sections: [
    {
      id: 'definition',
      title: 'Angular momentum and torque',
      blocks: [
        { t: 'eq', tex: r`\vec L = \vec r \times \vec p, \qquad L = I\omega \ \text{(rigid body, fixed axis)}, \qquad \vec\tau_{\text{net}} = \frac{d\vec L}{dt}`, kind: 'law', formula: 'f-angular-momentum', conditions: 'About a fixed point or the centre of mass; τ is the net EXTERNAL torque.' },
        { t: 'p', text: r`{g:angular-momentum|Angular momentum} is to rotation what momentum is to translation. If the net external torque is zero, $\vec L$ is constant in magnitude and direction. Internal forces — muscles pulling arms inwards, gravity within a collapsing star — cannot change it, but they can change $I$, and so $\omega$.` },
        { t: 'interactive', id: 'skater-lab', intro: 'Predict first. Then compare the kinetic energy before and after: where does the difference come from?' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — the skater',
            situation: r`A skater spins at $1.0\ \mathrm{rev/s}$ with $I = 4.0\ \mathrm{kg\,m^2}$ (arms out), then pulls her arms in to $I = 1.6\ \mathrm{kg\,m^2}$. Find her new spin rate and the change in kinetic energy.`,
            known: [r`$I_1 = 4.0$, $I_2 = 1.6\ \mathrm{kg\,m^2}$`, r`$\omega_1 = 2\pi\ \mathrm{rad/s}$`],
            unknown: r`$\omega_2$, $K_1$, $K_2$`,
            model: 'No external torque about the vertical axis.',
            relations: [r`I_1\omega_1 = I_2\omega_2`, r`K = \tfrac12 I\omega^2`],
            substitute: [r`\omega_2 = \frac{4.0}{1.6} \times 2\pi = 5\pi\ \mathrm{rad/s}`, r`K_1 = \tfrac12(4.0)(2\pi)^2,\ K_2 = \tfrac12(1.6)(5\pi)^2`],
            result: r`2.5\ \mathrm{rev/s}; \quad K_1 \approx 79\ \mathrm{J} \to K_2 \approx 197\ \mathrm{J}`,
            interpret: 'Kinetic energy rises by 118 J — the work her arm muscles do pulling inwards against the tendency of her hands to fly outwards.',
            check: r`$K = L^2/(2I)$: same $L$, $I$ down by 2.5, $K$ up by 2.5 ✓.`,
          },
        },
      ],
    },
    {
      id: 'collisions',
      title: 'Rotational collisions and orbits',
      blocks: [
        {
          t: 'example', example: {
            title: 'Worked example 2 — a lump of clay on a turntable',
            style: 'faded',
            situation: r`A $0.20\ \mathrm{kg}$ lump of clay moving at $5.0\ \mathrm{m/s}$ along the tangent strikes the rim of a stationary turntable (uniform disc, $M = 2.0\ \mathrm{kg}$, $R = 0.50\ \mathrm{m}$) and sticks. Find the turntable’s angular speed.`,
            known: [r`$m = 0.20\ \mathrm{kg}$, $v = 5.0\ \mathrm{m/s}$, $R = 0.50\ \mathrm{m}$`, r`$I_{\text{disc}} = \tfrac12 MR^2 = 0.25\ \mathrm{kg\,m^2}$`],
            unknown: r`$\omega$`,
            model: 'Angular momentum about the axle is conserved (the axle’s force passes through the axis and exerts no torque); linear momentum is NOT conserved because the axle pushes.',
            relations: [r`mvR = (I_{\text{disc}} + mR^2)\omega`],
            substitute: [r`0.20 \times 5.0 \times 0.50 = (0.25 + 0.050)\omega`],
            result: r`\omega \approx 1.67\ \mathrm{rad/s}`,
            interpret: 'Choosing the axle as the reference point is the key: it makes the unknown axle force irrelevant.',
            check: r`Kinetic energy falls from 2.5 J to 0.42 J: an inelastic collision ✓.`,
          },
        },
        { t: 'p', text: r`**Kepler’s second law.** A planet's gravity points at the Sun, so it exerts no torque about the Sun and the planet's angular momentum is constant. The area swept per unit time is $L/(2m)$ — constant. So planets move fastest when closest to the Sun.` },
        { t: 'callout', kind: 'limits', title: 'Gyroscopes', body: [r`When a torque acts at right angles to a spinning wheel's angular momentum, $\vec L$ changes direction rather than size: the axis precesses instead of falling. Full treatment needs the vector form of $\tau = dL/dt$ and is beyond this lesson.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'am-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:angular-momentum'],
      prompt: r`A $3.0\ \mathrm{kg}$ ball moves at $4.0\ \mathrm{m/s}$ in a circle of radius $2.0\ \mathrm{m}$. What is its angular momentum about the centre?`, label: 'L =',
      answer: { value: 24, unit: 'kg*m^2/s' },
      misconceptions: [{ value: 12, unit: 'kg*m^2/s', tag: 'model', message: 'That is the linear momentum. Multiply by r.' }],
      hints: { concept: 'L = mvr for circular motion.', relation: r`$3.0 \times 4.0 \times 2.0$`, partial: '24', solution: '24 kg·m²/s' },
    },
    {
      id: 'am-p2', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:angular-momentum-conservation'],
      prompt: 'Spin rate after changing the moment of inertia (numbers change each time).', label: 'f₂ =',
      params: { I1: { min: 2, max: 6, step: 0.5 }, I2: { min: 0.8, max: 1.8, step: 0.2 }, f1: { min: 0.5, max: 2, step: 0.5 } },
      generate: ({ I1, I2, f1 }) => ({
        prompt: r`A diver tucks, reducing her moment of inertia from $${I1}$ to $${I2.toFixed(1)}\ \mathrm{kg\,m^2}$. She was rotating at $${f1}\ \mathrm{rev/s}$. How fast does she rotate tucked?`,
        answer: { value: (I1 * f1) / I2, unit: 'Hz' },
        misconceptions: [{ value: (I2 * f1) / I1, unit: 'Hz', tag: 'inverted', message: 'Smaller I means FASTER rotation.' }],
        hints: { concept: 'I₁ω₁ = I₂ω₂.', relation: r`$f_2 = f_1 I_1/I_2$`, partial: r`$${f1} \times ${I1}/${I2.toFixed(1)}$`, solution: `${((I1 * f1) / I2).toFixed(2)} rev/s` },
        valid: I1 > I2,
      }),
      hints: { concept: 'I₁ω₁ = I₂ω₂.', relation: 'f₂ = f₁ I₁/I₂', partial: 'Ratio of inertias.', solution: 'f₁I₁/I₂' },
    },
    {
      id: 'am-p3', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:angular-momentum-conservation'],
      prompt: 'When the skater pulls in her arms, which quantity stays the same?',
      options: [
        { id: 'a', text: 'Angular momentum', correct: true, explain: 'No external torque about the vertical axis.' },
        { id: 'b', text: 'Rotational kinetic energy', correct: false, explain: 'It increases: her muscles do work.' },
        { id: 'c', text: 'Angular speed', correct: false, explain: 'It increases.' },
        { id: 'd', text: 'Moment of inertia', correct: false, explain: 'It decreases.' },
      ],
      hints: { concept: 'Which conservation law applies?', relation: 'τ_ext = 0.', partial: 'L = Iω.', solution: 'Angular momentum.' },
    },
    {
      id: 'am-p4', kind: 'multistep', format: 'multi-step', difficulty: 3, skills: ['phys:rotational-collision'],
      prompt: r`A stationary turntable ($I = 0.40\ \mathrm{kg\,m^2}$, radius $0.50\ \mathrm{m}$) is struck at its rim by a $0.10\ \mathrm{kg}$ ball moving tangentially at $8.0\ \mathrm{m/s}$, which sticks.`,
      steps: [
        { id: 's1', prompt: 'Angular momentum of the ball about the axle before impact.', label: 'L =', answer: { value: 0.4, unit: 'kg*m^2/s' }, errorIfWrong: 'model', misconceptions: [] },
        { id: 's2', prompt: 'Angular speed afterwards.', label: 'ω =', answer: { value: 0.9412, unit: 'rad/s' }, errorIfWrong: 'model', misconceptions: [{ value: 1, unit: 'rad/s', tag: 'model', message: 'Include the stuck ball’s own I = mR² = 0.025 kg·m².' }] },
      ],
      hints: { concept: 'Conserve L about the axle.', relation: r`$mvR = (I + mR^2)\omega$`, partial: r`$0.40/(0.40 + 0.025)$`, solution: '0.40 kg·m²/s; 0.94 rad/s' },
    },
    {
      id: 'am-p5', kind: 'numeric', format: 'numerical', difficulty: 3, skills: ['phys:angular-momentum'],
      prompt: r`Treat the Earth as a uniform sphere ($M = 5.97 \times 10^{24}\ \mathrm{kg}$, $R = 6.371 \times 10^6\ \mathrm{m}$) rotating once per sidereal day ($\omega = 7.292 \times 10^{-5}\ \mathrm{rad/s}$). What is its spin angular momentum?`, label: 'L =',
      answer: { value: 7.068e33, unit: 'kg*m^2/s', relTol: 0.01 },
      misconceptions: [{ value: 1.767e34, unit: 'kg*m^2/s', tag: 'model', message: 'A solid sphere has I = ⅖MR², not MR².' }],
      hints: { concept: 'L = Iω with I = ⅖MR².', relation: r`$I = 0.4 \times 5.97 \times 10^{24} \times (6.371 \times 10^6)^2$`, partial: r`$I \approx 9.69 \times 10^{37}\ \mathrm{kg\,m^2}$`, solution: '7.1 × 10³³ kg·m²/s (the real Earth, denser at its centre, has about 5.9 × 10³³)' },
    },
    {
      id: 'am-p6', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:kepler'],
      prompt: 'Why does a comet move fastest when it is closest to the Sun?',
      options: [
        { id: 'a', text: 'Its angular momentum about the Sun is constant, so smaller r needs larger speed', correct: true, explain: 'Gravity is central: no torque about the Sun; L = mvr⊥ constant.' },
        { id: 'b', text: 'The Sun pushes it along its orbit', correct: false, explain: 'Gravity pulls towards the Sun, not along the orbit.' },
        { id: 'c', text: 'Its mass decreases near the Sun', correct: false, explain: 'Mass loss is tiny and not the reason.' },
        { id: 'd', text: 'Its energy increases near the Sun', correct: false, explain: 'Total energy is constant; kinetic and potential trade.' },
      ],
      hints: { concept: 'Central force: zero torque.', relation: 'L = mvr⊥.', partial: 'Small r ⇒ large v.', solution: 'Option a.' },
    },
  ],
  review: {
    points: [
      'L = r × p for a particle; L = Iω for a rigid body about a fixed axis.',
      'τ_net,ext = dL/dt; with no external torque, L is conserved.',
      'Reducing I increases ω; kinetic energy L²/(2I) then rises (internal work).',
      'In rotational collisions, conserve L about the axle; linear momentum may not be conserved.',
      'Central forces conserve L: Kepler’s second law.',
    ],
  },
  connections: [
    { id: 'col-torque', relation: 'foundation', note: 'τ = Iα.' },
    { id: 'col-momentum-collisions', relation: 'parallel', note: 'Linear momentum and its conservation.' },
    { id: 'col-gravitation', relation: 'application', note: 'Kepler’s laws and orbits.' },
  ],
  sources: [
    { source: 'osx-up1', locator: 'Chapter 11 “Angular Momentum”, sections 11.2 “Angular Momentum”, 11.3 “Conservation of Angular Momentum” and 11.4 “Precession of a Gyroscope”', usedFor: 'Angular momentum, τ = dL/dt, conservation, rotational collisions, precession.' },
  ],
  glossary: ['angular-momentum', 'moment-of-inertia', 'torque'],
  formulas: ['f-angular-momentum'],
};

export const colGravitation: Lesson = {
  kind: 'lesson',
  id: 'col-gravitation',
  version: 1,
  track: 'col',
  module: 'col-m6',
  title: 'Gravitation and orbits',
  bgTitle: 'Гравитация и орбити',
  status: 'learner-ready',
  summary: 'Gravitational potential energy −GMm/r from integration; escape speed; energy of circular and elliptical orbits; Kepler’s third law; geostationary orbits; the limits of Newtonian gravity.',
  minutes: 55,
  objectives: [
    'Derive U = −GMm/r by integrating the gravitational force and explain the zero at infinity.',
    'Calculate escape speeds and the energy needed to reach orbit.',
    'Use the energy of circular orbits, E = −GMm/(2r), and Kepler’s third law.',
    'Interpret orbit shapes from total energy: bound ellipses and unbound escape.',
  ],
  prerequisites: { required: ['col-circular-dynamics', 'col-potential-energy'], optional: ['hs-gravitation', 'col-angular-momentum'] },
  math: [
    { skill: 'Integrals of powers', why: '∫GMm/r² dr = −GMm/r.', unit: 'math-integrals' },
    { skill: 'Powers and roots', why: 'T² ∝ r³.', unit: 'math-powers' },
  ],
  opening: {
    question: 'Why do rockets not need to keep firing to stay in orbit, but need a huge burn to reach it — and how fast must something go to leave the Earth for good?',
    body: [
      r`**School-level foundation.** {l:hs-gravitation|Gravitation} gave $F = GMm/r^2$ and $g = GM/r^2$, and {l:hs-circular-motion|circular motion} gave the orbital speed $\sqrt{GM/r}$. **What this lesson adds:** the potential energy of gravity over large distances, from which escape speed, orbital energy and Kepler's laws follow.`,
      r`The near-surface $mgh$ is only an approximation; satellites, space probes and planets need the full $-GMm/r$.`,
    ],
  },
  sections: [
    {
      id: 'potential',
      title: 'Gravitational potential energy',
      blocks: [
        { t: 'p', text: r`Taking the zero of potential energy at infinite separation, the work done by gravity as $m$ comes in from infinity to $r$ is $\int_\infty^r -\dfrac{GMm}{r'^2}\,dr'$ (the force points inwards), so` },
        { t: 'eq', tex: r`U(r) = -\frac{GMm}{r}, \qquad v_{\text{esc}} = \sqrt{\frac{2GM}{R}}`, kind: 'law', formula: 'f-grav-potential', conditions: 'Outside a spherically symmetric mass M; zero of U at infinity. Escape from radius R ignoring air resistance and other bodies.' },
        { t: 'figure', figure: { fig: 'gravity-well', caption: 'The gravitational “well” of the Earth: U = −GMm/r rises towards zero far away.', alt: 'U per kilogram against distance from the Earth’s centre: −62.5 MJ at the surface, rising steeply then flattening towards zero; geostationary orbit at about −9.45 MJ is marked.' } },
        { t: 'p', text: r`Near the surface, $U(R + h) - U(R) \approx GMmh/R^2 = mgh$: the school formula is the first-order approximation. An object with total energy $E = K + U \ge 0$ can escape to infinity; with $E < 0$ it is bound.` },
        {
          t: 'example', example: {
            title: 'Worked example 1 — escape speed from the Earth',
            situation: r`Calculate the escape speed from the Earth’s surface ($GM = 3.98 \times 10^{14}\ \mathrm{m^3/s^2}$, $R = 6.37 \times 10^6\ \mathrm{m}$).`,
            known: [r`$GM = 3.98 \times 10^{14}\ \mathrm{m^3/s^2}$`, r`$R = 6.37 \times 10^6\ \mathrm{m}$`],
            unknown: r`$v_{\text{esc}}$`,
            model: 'No air resistance; the Sun’s and Moon’s gravity ignored.',
            relations: [r`\tfrac12 m v^2 - \frac{GMm}{R} = 0`],
            rearrange: [r`v_{\text{esc}} = \sqrt{2GM/R}`],
            substitute: [r`v_{\text{esc}} = \sqrt{\frac{2 \times 3.98 \times 10^{14}}{6.37 \times 10^6}}\ \mathrm{m/s}`],
            result: r`v_{\text{esc}} \approx 11.2\ \mathrm{km/s}`,
            interpret: 'Independent of the mass and of the direction of launch. It is √2 times the speed of a circular orbit at the surface.',
            check: r`Energy per kg: ½(11 180)² = 62.5 MJ = GM/R ✓.`,
          },
        },
      ],
    },
    {
      id: 'orbits',
      title: 'Orbits and Kepler’s third law',
      blocks: [
        { t: 'p', text: r`For a circular orbit, $GMm/r^2 = mv^2/r$ gives $K = \tfrac12 mv^2 = GMm/(2r)$, so the total energy is $E = K + U = -GMm/(2r)$ — negative, and equal to $-K$. Elliptical orbits have the same energy with $r$ replaced by the semi-major axis $a$. The period follows Kepler's third law:` },
        { t: 'eq', tex: r`E = -\frac{GMm}{2a}, \qquad T^2 = \frac{4\pi^2}{GM}a^3`, kind: 'law', formula: 'f-kepler3', conditions: 'Bound two-body orbits with m ≪ M; a = radius for a circular orbit.' },
        { t: 'interactive', id: 'orbit-lab', intro: 'Predict first. Then launch from 400 km at 0.9, 1.0, 1.2 and 1.42 times the circular speed and compare the orbits.' },
        {
          t: 'example', example: {
            title: 'Worked example 2 — the geostationary orbit',
            style: 'faded',
            situation: r`At what radius does a satellite orbit once per sidereal day ($T = 86\,164\ \mathrm{s}$), staying above one point of the equator?`,
            known: [r`$T = 86\,164\ \mathrm{s}$`, r`$GM = 3.98 \times 10^{14}\ \mathrm{m^3/s^2}$`],
            unknown: r`$r$`,
            model: 'Circular equatorial orbit; Kepler’s third law.',
            relations: [r`r^3 = \frac{GM T^2}{4\pi^2}`],
            substitute: [r`r^3 = \frac{3.98 \times 10^{14} \times (86\,164)^2}{4\pi^2}\ \mathrm{m^3}`],
            result: r`r \approx 4.22 \times 10^7\ \mathrm{m} \quad (\approx 35\,800\ \mathrm{km\ altitude})`,
            interpret: 'Communication and weather satellites are parked here; satellite dishes can point at a fixed spot in the sky.',
            check: r`Orbital speed $2\pi r/T \approx 3.07\ \mathrm{km/s}$, much slower than low orbit (7.7 km/s) ✓.`,
          },
        },
        { t: 'callout', kind: 'limits', title: 'Beyond Newton', body: [r`Newtonian gravity is extraordinarily accurate for spacecraft, but not perfect: GPS satellite clocks must be corrected for general-relativistic effects of tens of microseconds per day, and Mercury's orbit precesses slightly more than Newton predicts.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'cgr-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:escape-speed'],
      prompt: r`Find the escape speed from the Moon ($M = 7.35 \times 10^{22}\ \mathrm{kg}$, $R = 1.737 \times 10^6\ \mathrm{m}$).`, label: 'v =',
      answer: { value: 2377, unit: 'm/s' },
      misconceptions: [{ value: 1681, unit: 'm/s', tag: 'model', message: 'That is the circular-orbit speed √(GM/R). Escape needs √(2GM/R).' }],
      hints: { concept: 'Escape: ½v² = GM/R.', relation: r`$v = \sqrt{2GM/R}$`, partial: r`$\sqrt{5.65 \times 10^6}$`, solution: '2.38 km/s' },
    },
    {
      id: 'cgr-p2', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:grav-potential'],
      prompt: r`How much potential energy must be given to a $1000\ \mathrm{kg}$ satellite to raise it from the Earth’s surface ($r = 6.371 \times 10^6\ \mathrm{m}$) to $r = 6.771 \times 10^6\ \mathrm{m}$? ($GM = 3.984 \times 10^{14}\ \mathrm{m^3/s^2}$)`, label: 'ΔU =',
      answer: { value: 3.694e9, unit: 'J', relTol: 0.01 },
      misconceptions: [{ value: 3.924e9, unit: 'J', tag: 'model', message: 'mgh with g = 9.81 overestimates: g weakens with height. Use −GMm/r at both radii.' }],
      hints: { concept: 'ΔU = GMm(1/R − 1/r).', relation: r`$1/R - 1/r = 9.27 \times 10^{-9}\ \mathrm{m^{-1}}$`, partial: r`$3.984 \times 10^{17} \times 9.27 \times 10^{-9}$`, solution: '3.69 GJ (plus about 29 GJ of kinetic energy for the orbital speed)' },
    },
    {
      id: 'cgr-p3', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:orbital-energy'],
      prompt: 'A satellite in a circular orbit fires its engine briefly backwards (against its motion) and settles into a LOWER circular orbit. Compared with before, its speed is:',
      options: [
        { id: 'a', text: 'higher', correct: true, explain: 'v = √(GM/r): lower orbits are faster. Its total energy has decreased, but its kinetic energy (−E) has increased.' },
        { id: 'b', text: 'lower, because it braked', correct: false, explain: 'It braked to drop, but then falls and speeds up.' },
        { id: 'c', text: 'unchanged', correct: false, explain: 'Orbital speed depends on radius.' },
        { id: 'd', text: 'zero, it falls straight down', correct: false, explain: 'A brief burn lowers the orbit gradually.' },
      ],
      hints: { concept: 'v = √(GM/r).', relation: 'E = −K.', partial: 'Smaller r?', solution: 'Higher.' },
    },
    {
      id: 'cgr-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:escape-speed'],
      prompt: 'Escape speed from a planet (numbers change each time).', label: 'v =',
      params: { M: { min: 1, max: 20, step: 1 }, R: { min: 3, max: 12, step: 1 } },
      generate: ({ M, R }) => {
        const v = Math.sqrt((2 * 6.674e-11 * M * 1e23) / (R * 1e6));
        return {
          prompt: r`A planet has mass $${M} \times 10^{23}\ \mathrm{kg}$ and radius $${R} \times 10^{6}\ \mathrm{m}$. What is its escape speed?`,
          answer: { value: v, unit: 'm/s' },
          misconceptions: [{ value: v / Math.SQRT2, unit: 'm/s', tag: 'model', message: 'That is the circular speed. Escape needs the factor 2: √(2GM/R).' }],
          hints: { concept: 'v = √(2GM/R).', relation: r`$2 \times 6.674 \times 10^{-11} \times ${M} \times 10^{23}/(${R} \times 10^6)$`, partial: 'Compute, then root.', solution: `${(v / 1000).toFixed(2)} km/s` },
          valid: v > 0,
        };
      },
      hints: { concept: 'v = √(2GM/R).', relation: 'Escape energy.', partial: 'Root of 2GM/R.', solution: '√(2GM/R)' },
    },
    {
      id: 'cgr-p5', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:kepler'],
      prompt: r`What is the period of a satellite in a circular orbit of radius $2R_E = 1.2742 \times 10^7\ \mathrm{m}$? ($GM = 3.984 \times 10^{14}\ \mathrm{m^3/s^2}$)`, label: 'T =',
      answer: { value: 14318, unit: 's', relTol: 0.01 },
      misconceptions: [{ value: 2279, unit: 's', tag: 'algebra', message: 'Multiply by 2π: T = 2π√(r³/GM).' }],
      hints: { concept: 'Kepler III.', relation: r`$T = 2\pi\sqrt{r^3/GM}$`, partial: r`$r^3 = 2.069 \times 10^{21}\ \mathrm{m^3}$`, solution: '1.43 × 10⁴ s ≈ 3.98 h' },
    },
    {
      id: 'cgr-p6', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:orbital-energy'],
      prompt: 'The total mechanical energy (K + U, with U = 0 at infinity) of a satellite in a stable orbit is:',
      options: [
        { id: 'a', text: 'negative', correct: true, explain: 'Bound orbits have E < 0; E = −GMm/(2a).' },
        { id: 'b', text: 'zero', correct: false, explain: 'E = 0 is the escape threshold (a parabolic path).' },
        { id: 'c', text: 'positive', correct: false, explain: 'Positive energy means it escapes.' },
        { id: 'd', text: 'equal to its kinetic energy', correct: false, explain: 'For a circular orbit it is MINUS its kinetic energy.' },
      ],
      hints: { concept: 'Bound or not?', relation: 'E = −GMm/(2a).', partial: 'A stable orbit is bound.', solution: 'Negative.' },
    },
  ],
  review: {
    points: [
      'U = −GMm/r (zero at infinity); near the surface ΔU ≈ mgh.',
      'Escape speed √(2GM/R) = √2 × circular speed; independent of mass and direction.',
      'Circular orbit: K = GMm/(2r), E = −GMm/(2r) = −K; elliptical: replace r by a.',
      'Kepler III: T² = 4π²a³/(GM); geostationary radius ≈ 42 200 km.',
      'E < 0 bound, E ≥ 0 escapes.',
    ],
  },
  connections: [
    { id: 'hs-gravitation', relation: 'foundation', note: 'Newton’s law of gravitation and g.' },
    { id: 'col-potential-energy', relation: 'foundation', note: 'U from the work of a conservative force.' },
    { id: 'col-angular-momentum', relation: 'parallel', note: 'Kepler’s second law from conservation of L.' },
    { id: 'col-potential', relation: 'parallel', note: 'Planned: the electric potential of a point charge has the same 1/r form.' },
  ],
  sources: [
    { source: 'osx-up1', locator: 'Chapter 13 “Gravitation”, sections 13.3 “Gravitational Potential Energy and Total Energy”, 13.4 “Satellite Orbits and Energy”, 13.5 “Kepler’s Laws of Planetary Motion” and 13.7 “Einstein’s Theory of Gravity”', usedFor: 'Potential energy −GMm/r, escape speed, orbital energy, Kepler III, limits.' },
  ],
  glossary: ['gravitational-constant', 'orbit', 'escape-speed', 'potential-energy'],
  formulas: ['f-grav-potential', 'f-kepler3', 'f-gravitation'],
};

export const colShm: Lesson = {
  kind: 'lesson',
  id: 'col-shm',
  version: 1,
  track: 'col',
  module: 'col-m7',
  title: 'Simple harmonic motion',
  bgTitle: 'Хармонично трептене',
  status: 'learner-ready',
  summary: 'The oscillator differential equation and its sinusoidal solution; amplitude and phase from initial conditions; energy in SHM; the pendulum from the small-angle approximation; damping and the link to circular motion.',
  minutes: 55,
  objectives: [
    'Derive m d²x/dt² = −kx and verify that x = A cos(ωt + φ) solves it with ω = √(k/m).',
    'Find amplitude and phase from initial position and velocity.',
    'Use energy in SHM: E = ½kA², v_max = Aω.',
    'Derive the pendulum period from the small-angle approximation and describe damping.',
  ],
  prerequisites: { required: ['col-potential-energy', 'math-diff-eq', 'math-sine'], optional: ['hs-oscillations'] },
  math: [
    { skill: 'Second derivatives of sine and cosine', why: 'Checking the solution of x″ = −ω²x.', unit: 'math-derivatives' },
    { skill: 'Differential equations', why: 'The oscillator equation.', unit: 'math-diff-eq' },
    { skill: 'Small-angle approximation', why: 'sin θ ≈ θ for the pendulum.', unit: 'math-sine' },
  ],
  opening: {
    question: 'Why do so many different systems — pendulums, springs, guitar strings, LC circuits, atoms in a crystal — oscillate in exactly the same sinusoidal way?',
    body: [
      r`**School-level foundation.** {l:hs-oscillations|Oscillations} gave the formulas $T = 2\pi\sqrt{m/k}$ and $T = 2\pi\sqrt{L/g}$. **What this lesson adds:** where they come from. Near any stable equilibrium the restoring force is approximately proportional to the displacement, Newton's second law becomes $x'' = -\omega^2 x$, and its solutions are sines and cosines. That is why SHM is everywhere.`,
      r`The same differential equation describes current in an LC circuit, so this lesson is also a foundation for AC circuits.`,
    ],
  },
  sections: [
    {
      id: 'equation',
      title: 'The oscillator equation and its solution',
      blocks: [
        { t: 'eq', tex: r`m\frac{d^2x}{dt^2} = -kx \quad\Rightarrow\quad x(t) = A\cos(\omega t + \varphi), \qquad \omega = \sqrt{\frac{k}{m}}`, kind: 'law', formula: 'f-shm-ode', conditions: 'Linear restoring force (Hooke’s law), no damping. A and φ are set by the initial conditions.' },
        { t: 'derivation', title: 'Check the solution', blocks: [
          { t: 'p', text: r`Differentiate $x = A\cos(\omega t + \varphi)$: $v = -A\omega\sin(\omega t + \varphi)$, $a = -A\omega^2\cos(\omega t + \varphi) = -\omega^2 x$. Substituting into $ma = -kx$ gives $m\omega^2 = k$, so $\omega = \sqrt{k/m}$ for any $A$ and $\varphi$: the period is independent of the amplitude.` },
          { t: 'p', text: r`At $t = 0$: $x_0 = A\cos\varphi$, $v_0 = -A\omega\sin\varphi$, so $A = \sqrt{x_0^2 + (v_0/\omega)^2}$.` },
        ] },
        { t: 'figure', figure: { fig: 'shm-circle', caption: 'SHM is the projection of uniform circular motion onto a diameter.', alt: 'A point moving round a circle of radius A at angular speed ω, with its projection on the horizontal diameter at x = A cos ωt; beside it a cosine graph of x against time.' } },
        {
          t: 'example', example: {
            title: 'Worked example 1 — a mass on a spring',
            situation: r`A $0.50\ \mathrm{kg}$ mass on a spring with $k = 20\ \mathrm{N/m}$ is pulled $0.10\ \mathrm{m}$ from equilibrium and released. Find $\omega$, $T$, the maximum speed, the maximum acceleration and the total energy.`,
            known: [r`$m = 0.50\ \mathrm{kg}$, $k = 20\ \mathrm{N/m}$`, r`$A = 0.10\ \mathrm{m}$`],
            unknown: r`$\omega$, $T$, $v_{\max}$, $a_{\max}$, $E$`,
            model: 'Ideal spring, no damping.',
            relations: [r`\omega = \sqrt{k/m}`, r`v_{\max} = A\omega,\ a_{\max} = A\omega^2`, r`E = \tfrac12 kA^2`],
            substitute: [r`\omega = \sqrt{40} = 6.32\ \mathrm{rad/s}`, r`T = 2\pi/\omega`],
            result: r`T \approx 0.99\ \mathrm{s}, \quad v_{\max} \approx 0.63\ \mathrm{m/s}, \quad a_{\max} = 4.0\ \mathrm{m/s^2}, \quad E = 0.10\ \mathrm{J}`,
            interpret: 'Maximum speed at equilibrium; maximum acceleration at the extremes.',
            check: r`$\tfrac12 m v_{\max}^2 = 0.25 \times 0.40 = 0.10\ \mathrm{J} = E$ ✓.`,
          },
        },
      ],
    },
    {
      id: 'energy',
      title: 'Energy, pendulums and damping',
      blocks: [
        { t: 'eq', tex: r`E = \tfrac12 mv^2 + \tfrac12 kx^2 = \tfrac12 kA^2`, kind: 'consequence', formula: 'f-shm-energy', conditions: 'Undamped SHM; energy shuttles between kinetic and elastic.' },
        { t: 'interactive', id: 'shm-energy-lab', intro: 'Predict first. Then add damping and watch the total energy fall; does the period change much?' },
        { t: 'p', text: r`**The pendulum.** For a bob on a string of length $L$, the tangential equation is $mL\theta'' = -mg\sin\theta$. For small angles $\sin\theta \approx \theta$, giving $\theta'' = -(g/L)\theta$: SHM with $\omega = \sqrt{g/L}$. At 15° the period is only 0.4 % longer than this; at 45° about 4 %.` },
        { t: 'p', text: r`**Damping.** Adding a drag force $-bv$ gives $m x'' + b x' + kx = 0$. For light damping, $x = A e^{-\gamma t}\cos(\omega_d t)$ with $\gamma = b/(2m)$ and $\omega_d = \sqrt{\omega_0^2 - \gamma^2}$: the amplitude decays exponentially and the frequency drops slightly.` },
        {
          t: 'example', example: {
            title: 'Worked example 2 — amplitude from initial conditions',
            style: 'faded',
            situation: r`The same oscillator ($\omega = 6.32\ \mathrm{rad/s}$) is at $x_0 = 0.050\ \mathrm{m}$ moving at $v_0 = 0.50\ \mathrm{m/s}$ at $t = 0$. What is its amplitude?`,
            known: [r`$x_0 = 0.050\ \mathrm{m}$`, r`$v_0 = 0.50\ \mathrm{m/s}$`, r`$\omega = 6.32\ \mathrm{rad/s}$`],
            unknown: r`$A$`,
            model: 'Undamped SHM.',
            relations: [r`A = \sqrt{x_0^2 + (v_0/\omega)^2}`],
            substitute: [r`A = \sqrt{0.0025 + (0.079)^2}\ \mathrm{m}`],
            result: r`A \approx 0.094\ \mathrm{m}`,
            interpret: 'Equivalently from energy: ½kA² = ½kx₀² + ½mv₀².',
            check: r`$A > x_0$ because the mass is still moving at $x_0$ ✓.`,
          },
        },
      ],
    },
  ],
  practice: [
    {
      id: 'shm-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:shm'],
      prompt: r`A mass oscillates with amplitude $0.05\ \mathrm{m}$ and $\omega = 12\ \mathrm{rad/s}$. What is its maximum speed?`, label: 'v_max =',
      answer: { value: 0.6, unit: 'm/s' },
      misconceptions: [{ value: 7.2, unit: 'm/s', tag: 'model', message: 'That is the maximum acceleration Aω² (in m/s²).' }],
      hints: { concept: 'v_max = Aω.', relation: r`$0.05 \times 12$`, partial: '0.6', solution: '0.60 m/s' },
    },
    {
      id: 'shm-p2', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:shm'],
      prompt: 'In SHM, the acceleration is largest:',
      options: [
        { id: 'a', text: 'at the extremes of the motion', correct: true, explain: 'a = −ω²x is largest where |x| = A.' },
        { id: 'b', text: 'passing through equilibrium', correct: false, explain: 'There x = 0, so a = 0 (speed is largest).' },
        { id: 'c', text: 'halfway between', correct: false, explain: 'a grows linearly with |x|.' },
        { id: 'd', text: 'it is constant', correct: false, explain: 'It changes with x.' },
      ],
      hints: { concept: 'a = −ω²x.', relation: 'Largest |x|.', partial: 'x = ±A.', solution: 'At the extremes.' },
    },
    {
      id: 'shm-p3', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:shm'],
      prompt: 'Spring constant from a measured period (numbers change each time).', label: 'k =',
      params: { m: { min: 0.1, max: 2, step: 0.1 }, T: { min: 0.3, max: 2, step: 0.1 } },
      generate: ({ m, T: P }) => ({
        prompt: r`A $${m.toFixed(1)}\ \mathrm{kg}$ mass oscillates on a spring with period $${P.toFixed(1)}\ \mathrm{s}$. What is the spring constant?`,
        answer: { value: (4 * Math.PI * Math.PI * m) / (P * P), unit: 'N/m' },
        misconceptions: [{ value: (2 * Math.PI * m) / P, unit: 'N/m', tag: 'algebra', message: 'Square: k = mω² = 4π²m/T².' }],
        hints: { concept: 'ω = 2π/T, k = mω².', relation: r`$k = 4\pi^2 m/T^2$`, partial: r`$\omega = ${((2 * Math.PI) / P).toFixed(3)}\ \mathrm{rad/s}$`, solution: `${((4 * Math.PI * Math.PI * m) / (P * P)).toFixed(2)} N/m` },
        valid: Math.abs((4 * Math.PI * Math.PI * m) / (P * P) - (2 * Math.PI * m) / P) > 0.02 * ((4 * Math.PI * Math.PI * m) / (P * P)),
      }),
      hints: { concept: 'k = mω².', relation: 'ω = 2π/T', partial: 'Square ω.', solution: '4π²m/T²' },
    },
    {
      id: 'shm-p4', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:shm-energy'],
      prompt: r`A $0.20\ \mathrm{kg}$ mass on a spring ($k = 80\ \mathrm{N/m}$) oscillates with amplitude $0.050\ \mathrm{m}$.`,
      steps: [
        { id: 's1', prompt: 'Total energy.', label: 'E =', answer: { value: 0.1, unit: 'J' }, errorIfWrong: 'algebra', misconceptions: [{ value: 0.2, unit: 'J', tag: 'algebra', message: 'Include the ½.' }] },
        { id: 's2', prompt: 'Speed when x = 0.030 m.', label: 'v =', answer: { value: 0.8, unit: 'm/s' }, errorIfWrong: 'model', misconceptions: [{ value: 1, unit: 'm/s', tag: 'model', message: 'That is v_max. Subtract the elastic energy at x = 0.030 m.' }] },
      ],
      hints: { concept: 'E = ½kA²; K = E − ½kx².', relation: r`$\tfrac12 mv^2 = 0.10 - 0.036$`, partial: r`$v^2 = 0.064/0.10$`, solution: '0.10 J; 0.80 m/s' },
    },
    {
      id: 'shm-p5', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:shm-initial'],
      prompt: r`An oscillator with $\omega = 4.0\ \mathrm{rad/s}$ is at $x = 0.030\ \mathrm{m}$ moving at $0.16\ \mathrm{m/s}$. What is its amplitude?`, label: 'A =',
      answer: { value: 0.05, unit: 'm' },
      misconceptions: [{ value: 0.07, unit: 'm', tag: 'algebra', message: 'Add the squares, not the values: √(x₀² + (v₀/ω)²).' }],
      hints: { concept: 'Combine position and velocity.', relation: r`$A = \sqrt{0.03^2 + (0.16/4)^2}$`, partial: r`$\sqrt{0.0009 + 0.0016}$`, solution: '0.050 m' },
    },
    {
      id: 'shm-p6', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:pendulum'],
      prompt: 'Why is the formula T = 2π√(L/g) only approximate for a real pendulum?',
      options: [
        { id: 'a', text: 'It uses sin θ ≈ θ, valid only for small swings', correct: true, explain: 'Larger amplitudes give slightly longer periods.' },
        { id: 'b', text: 'It ignores the mass of the bob', correct: false, explain: 'The mass cancels exactly for a point bob.' },
        { id: 'c', text: 'g is not constant on Earth', correct: false, explain: 'g varies slightly by place, but that just changes the value used.' },
        { id: 'd', text: 'Pendulums do not obey Newton’s laws', correct: false, explain: 'They do.' },
      ],
      hints: { concept: 'Where did linearity come from?', relation: r`$\sin\theta \approx \theta$`, partial: 'Small angles.', solution: 'Small-angle approximation.' },
    },
  ],
  review: {
    points: [
      'Linear restoring force: x″ = −ω²x, solved by x = A cos(ωt + φ) with ω = √(k/m).',
      'A and φ from initial conditions: A = √(x₀² + (v₀/ω)²).',
      'v_max = Aω (at x = 0), a_max = Aω² (at x = ±A); E = ½kA².',
      'Pendulum: ω = √(g/L) for small angles.',
      'Damping: amplitude decays as e^(−bt/2m), frequency slightly lower.',
    ],
  },
  connections: [
    { id: 'hs-oscillations', relation: 'foundation', note: 'Period formulas and vocabulary.' },
    { id: 'math-diff-eq', relation: 'foundation', note: 'The oscillator equation; the Euler lab.' },
    { id: 'col-waves', relation: 'extension', note: 'Oscillations travelling through a medium.' },
    { id: 'col-ac-circuits', relation: 'parallel', note: 'Planned: LC circuits obey the same equation.' },
  ],
  sources: [
    { source: 'osx-up1', locator: 'Chapter 15 “Oscillations”, sections 15.1 “Simple Harmonic Motion”, 15.2 “Energy in Simple Harmonic Motion”, 15.3 “Comparing Simple Harmonic Motion and Circular Motion”, 15.4 “Pendulums” and 15.5 “Damped Oscillations”', usedFor: 'SHM equation and solution, energy, pendulum, damping.' },
  ],
  glossary: ['simple-harmonic-motion', 'amplitude', 'angular-frequency', 'differential-equation'],
  formulas: ['f-shm-ode', 'f-shm-energy'],
};

export const colWaves: Lesson = {
  kind: 'lesson',
  id: 'col-waves',
  version: 1,
  track: 'col',
  module: 'col-m7',
  title: 'Mechanical waves',
  bgTitle: 'Механични вълни',
  status: 'learner-ready',
  summary: 'Wave functions y(x, t) = A sin(kx − ωt); wave number and angular frequency; the speed of waves on a string √(F/μ); energy and power carried; superposition; standing waves and the harmonics of a string.',
  minutes: 55,
  objectives: [
    'Read a wave function: amplitude, wave number, angular frequency, direction and speed.',
    'Use v = √(F/μ) for waves on a string.',
    'Calculate the average power carried by a sinusoidal wave.',
    'Explain standing waves as superposition and find the harmonics of a string fixed at both ends.',
  ],
  prerequisites: { required: ['col-shm'], optional: ['hs-waves'] },
  math: [
    { skill: 'Sine functions of two variables', why: 'y(x, t) = A sin(kx − ωt).', unit: 'math-sine' },
    { skill: 'Trigonometric identities', why: 'Sum of two travelling waves = standing wave.', unit: 'math-trig' },
  ],
  opening: {
    question: 'A guitar string 65 cm long, tightened to about 70 N, plays a note near 200 Hz. How do the length, the tension and the string’s mass set the pitch — and why do all the overtones fit a simple pattern?',
    body: [
      r`**School-level foundation.** {l:hs-waves|Waves} introduced $v = f\lambda$ and transverse and longitudinal waves. **What this lesson adds:** the wave as a function of position and time, a speed derived from the string's tension and mass, the energy a wave carries, and standing waves as the superposition of two waves travelling in opposite directions.`,
      r`Musical instruments, cable vibrations and the resonances of buildings and bridges are all described this way.`,
    ],
  },
  sections: [
    {
      id: 'function',
      title: 'The wave function',
      blocks: [
        { t: 'eq', tex: r`y(x,t) = A\sin(kx - \omega t), \qquad k = \frac{2\pi}{\lambda}, \quad \omega = 2\pi f, \quad v = \frac{\omega}{k} = f\lambda`, kind: 'definition', formula: 'f-wave-function', conditions: 'A sinusoidal wave travelling in +x; kx + ωt travels in −x.' },
        { t: 'figure', figure: { fig: 'travelling-wave', caption: 'The same wave a tenth of a second later: the shape moves along at v = ω/k.', alt: 'Two sine curves of displacement against x from 0 to 6 m with wavelength 2 m: a solid one at t = 0 and a dashed one at t = 0.1 s shifted 0.4 m to the right.' } },
        { t: 'p', text: r`Each point oscillates in SHM with angular frequency $\omega$; the phase $kx$ makes neighbouring points lag behind. A crest is where $kx - \omega t$ is constant, so it moves with $dx/dt = \omega/k$. The function satisfies the **wave equation** $\partial^2 y/\partial x^2 = (1/v^2)\,\partial^2 y/\partial t^2$, which Newton's second law applied to a small piece of string produces with $v^2 = F/\mu$.` },
        { t: 'eq', tex: r`v = \sqrt{\frac{F}{\mu}}, \qquad P_{\text{avg}} = \tfrac12 \mu\omega^2 A^2 v`, kind: 'consequence', formula: 'f-string-wave', symbols: [{ s: 'F', name: 'tension', unit: '\\mathrm{N}' }, { s: '\\mu', name: 'mass per unit length', unit: '\\mathrm{kg/m}' }], conditions: 'Ideal flexible string; small amplitude.' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — reading a wave function',
            situation: r`A wave on a rope is $y = 0.020\sin(4.0x - 20t)$ (m, s). Find the amplitude, wavelength, frequency, speed and direction.`,
            known: [r`$A = 0.020\ \mathrm{m}$`, r`$k = 4.0\ \mathrm{rad/m}$`, r`$\omega = 20\ \mathrm{rad/s}$`],
            unknown: r`$\lambda$, $f$, $v$, direction`,
            model: 'Sinusoidal travelling wave.',
            relations: [r`\lambda = 2\pi/k`, r`f = \omega/2\pi`, r`v = \omega/k`],
            substitute: [r`\lambda = 2\pi/4.0`, r`f = 20/2\pi`, r`v = 20/4.0`],
            result: r`\lambda \approx 1.57\ \mathrm{m}, \quad f \approx 3.18\ \mathrm{Hz}, \quad v = 5.0\ \mathrm{m/s}\ \text{in } +x`,
            interpret: 'The minus sign between kx and ωt means the wave moves towards +x.',
            check: r`$f\lambda = 3.18 \times 1.57 = 5.0$ ✓.`,
          },
        },
      ],
    },
    {
      id: 'standing',
      title: 'Superposition and standing waves',
      blocks: [
        { t: 'p', text: r`Waves in the same medium add (superposition). Two identical waves travelling in opposite directions give $A\sin(kx - \omega t) + A\sin(kx + \omega t) = 2A\sin kx\cos\omega t$: a **standing wave** whose shape does not travel. Points where $\sin kx = 0$ never move (nodes); midway between are antinodes. On a string fixed at both ends there must be nodes at both ends, so only certain wavelengths fit:` },
        { t: 'eq', tex: r`\lambda_n = \frac{2L}{n}, \qquad f_n = \frac{n v}{2L} = \frac{n}{2L}\sqrt{\frac{F}{\mu}}, \quad n = 1, 2, 3, \dots`, kind: 'consequence', formula: 'f-harmonics', conditions: 'String fixed at both ends; harmonics are integer multiples of the fundamental.' },
        { t: 'interactive', id: 'standing-wave-lab', intro: 'Predict first. Then step through n = 1 to 4: how do the nodes and the frequency change?' },
        {
          t: 'example', example: {
            title: 'Worked example 2 — a guitar string',
            style: 'faded',
            situation: r`A guitar string is $0.65\ \mathrm{m}$ long, under $70\ \mathrm{N}$ tension, with $\mu = 1.0\ \mathrm{g/m}$. Find the wave speed and the fundamental frequency.`,
            known: [r`$L = 0.65\ \mathrm{m}$`, r`$F = 70\ \mathrm{N}$`, r`$\mu = 1.0 \times 10^{-3}\ \mathrm{kg/m}$`],
            unknown: r`$v$, $f_1$`,
            model: 'Ideal string fixed at both ends.',
            relations: [r`v = \sqrt{F/\mu}`, r`f_1 = v/(2L)`],
            substitute: [r`v = \sqrt{70\,000}\ \mathrm{m/s}`, r`f_1 = \frac{264.6}{1.30}\ \mathrm{Hz}`],
            result: r`v \approx 265\ \mathrm{m/s}, \qquad f_1 \approx 204\ \mathrm{Hz}`,
            interpret: 'Close to the G string (196 Hz); a little less tension tunes it down. Pressing a fret shortens L and raises the pitch.',
            check: r`Overtones at 407, 611, 814 Hz … give the string its timbre ✓.`,
          },
        },
      ],
    },
  ],
  practice: [
    {
      id: 'cw-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:wave-function'],
      prompt: r`A wave is described by $y = 0.03\sin(2.5x - 10t)$ (m, s). What is its speed?`, label: 'v =',
      answer: { value: 4, unit: 'm/s' },
      misconceptions: [{ value: 25, unit: 'm/s', tag: 'algebra', message: 'v = ω/k, not ωk.' }, { value: 0.25, unit: 'm/s', tag: 'inverted', message: 'v = ω/k = 10/2.5.' }],
      hints: { concept: 'v = ω/k.', relation: r`$10/2.5$`, partial: '4', solution: '4.0 m/s in +x' },
    },
    {
      id: 'cw-p2', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:harmonics'],
      prompt: r`A string fixed at both ends has a fundamental of $110\ \mathrm{Hz}$. What is the frequency of its third harmonic?`, label: 'f₃ =',
      answer: { value: 330, unit: 'Hz' },
      misconceptions: [{ value: 36.67, unit: 'Hz', tag: 'inverted', message: 'Harmonics are MULTIPLES of the fundamental.' }],
      hints: { concept: 'fₙ = n f₁.', relation: '3 × 110', partial: '330', solution: '330 Hz' },
    },
    {
      id: 'cw-p3', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:standing-waves'],
      prompt: 'In a standing wave on a string, a node is a point that:',
      options: [
        { id: 'a', text: 'never moves', correct: true, explain: 'sin kx = 0 there at all times.' },
        { id: 'b', text: 'moves with the largest amplitude', correct: false, explain: 'That is an antinode.' },
        { id: 'c', text: 'travels along the string at speed v', correct: false, explain: 'Standing-wave nodes stay put.' },
        { id: 'd', text: 'only exists at the ends', correct: false, explain: 'Higher harmonics have nodes along the string too.' },
      ],
      hints: { concept: 'y = 2A sin kx cos ωt.', relation: 'Where is sin kx = 0?', partial: 'Fixed positions.', solution: 'Never moves.' },
    },
    {
      id: 'cw-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:string-wave'],
      prompt: 'Wave speed on a string (numbers change each time).', label: 'v =',
      params: { F: { min: 10, max: 200, step: 10 }, mu: { min: 0.5, max: 8, step: 0.5 } },
      generate: ({ F, mu }) => ({
        prompt: r`A string under $${F}\ \mathrm{N}$ tension has a mass of $${mu}\ \mathrm{g}$ per metre. What is the speed of waves on it?`,
        answer: { value: Math.sqrt(F / (mu / 1000)), unit: 'm/s' },
        misconceptions: [{ value: Math.sqrt(F / mu), unit: 'm/s', tag: 'unit', message: 'Convert g/m to kg/m first.' }],
        hints: { concept: 'v = √(F/μ) with μ in kg/m.', relation: r`$\mu = ${(mu / 1000).toFixed(4)}\ \mathrm{kg/m}$`, partial: r`$\sqrt{${F}/${(mu / 1000).toFixed(4)}}$`, solution: `${Math.sqrt(F / (mu / 1000)).toFixed(1)} m/s` },
        valid: mu > 0,
      }),
      hints: { concept: 'v = √(F/μ).', relation: 'μ in kg/m.', partial: 'Convert first.', solution: '√(F/μ)' },
    },
    {
      id: 'cw-p5', kind: 'multistep', format: 'multi-step', difficulty: 3, skills: ['phys:harmonics', 'phys:string-wave'],
      prompt: r`A $0.80\ \mathrm{m}$ string with $\mu = 2.0\ \mathrm{g/m}$ is to have a fundamental of $250\ \mathrm{Hz}$.`,
      steps: [
        { id: 's1', prompt: 'Required wave speed.', label: 'v =', answer: { value: 400, unit: 'm/s' }, errorIfWrong: 'model', misconceptions: [{ value: 200, unit: 'm/s', tag: 'model', message: 'The fundamental wavelength is 2L = 1.6 m, not L.' }] },
        { id: 's2', prompt: 'Required tension.', label: 'F =', answer: { value: 320, unit: 'N' }, errorIfWrong: 'algebra', misconceptions: [{ value: 0.8, unit: 'N', tag: 'algebra', message: 'Square the speed: F = μv².' }] },
      ],
      hints: { concept: 'v = 2Lf₁; F = μv².', relation: r`$v = 2 \times 0.80 \times 250$`, partial: 'v = 400 m/s', solution: '400 m/s; 320 N' },
    },
    {
      id: 'cw-p6', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:wave-power'],
      prompt: r`A wave of amplitude $5.0\ \mathrm{mm}$ and frequency $60\ \mathrm{Hz}$ travels at $40\ \mathrm{m/s}$ on a rope with $\mu = 0.10\ \mathrm{kg/m}$. What average power does it carry?`, label: 'P =',
      answer: { value: 7.106, unit: 'W' },
      misconceptions: [{ value: 0.18, unit: 'W', tag: 'unit', message: 'Use ω = 2πf, not f.' }, { value: 14.21, unit: 'W', tag: 'algebra', message: 'Include the ½.' }],
      hints: { concept: 'P = ½μω²A²v.', relation: r`$\omega = 2\pi \times 60 = 377\ \mathrm{rad/s}$`, partial: r`$0.5 \times 0.10 \times 377^2 \times (0.005)^2 \times 40$`, solution: '7.1 W' },
    },
  ],
  review: {
    points: [
      'y = A sin(kx − ωt): k = 2π/λ, ω = 2πf, v = ω/k; the sign sets the direction.',
      'String: v = √(F/μ); power P = ½μω²A²v.',
      'Superposition: opposite travelling waves make a standing wave 2A sin kx cos ωt.',
      'String fixed at both ends: λₙ = 2L/n, fₙ = nv/(2L).',
    ],
  },
  connections: [
    { id: 'col-shm', relation: 'foundation', note: 'Each point of the medium is a simple harmonic oscillator.' },
    { id: 'hs-waves', relation: 'foundation', note: 'v = fλ and wave types.' },
    { id: 'col-dimensional-analysis', relation: 'parallel', note: 'The same √(F/μ) found from dimensions alone.' },
    { id: 'col-wave-optics', relation: 'extension', note: 'Planned: superposition of light waves.' },
  ],
  sources: [
    { source: 'osx-up1', locator: 'Chapter 16 “Waves”, sections 16.2 “Mathematics of Waves”, 16.3 “Wave Speed on a Stretched String”, 16.4 “Energy and Power of a Wave”, 16.5 “Interference of Waves” and 16.6 “Standing Waves and Resonance”', usedFor: 'Wave functions, string wave speed, power, superposition, standing waves.' },
  ],
  glossary: ['wave', 'wavelength', 'standing-wave', 'harmonic', 'angular-frequency'],
  formulas: ['f-wave-function', 'f-string-wave', 'f-harmonics'],
};
