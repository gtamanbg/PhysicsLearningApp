import type { Lesson } from '../types';

const r = String.raw;

export const colDimensionalAnalysis: Lesson = {
  kind: 'lesson',
  id: 'col-dimensional-analysis',
  version: 1,
  track: 'col',
  module: 'col-m1',
  title: 'Dimensional analysis and estimation',
  bgTitle: 'Анализ на размерностите и оценки',
  status: 'learner-ready',
  summary: 'Dimensions as the algebra of units; checking equations; deriving the form of a relationship from dimensions alone; dimensionless constants and their limits; Fermi estimates.',
  minutes: 50,
  objectives: [
    'Express a quantity’s dimensions in terms of M, L, T (and others) and check an equation for dimensional consistency.',
    'Use dimensional analysis to find how a quantity must depend on the variables it can depend on.',
    'Explain what dimensional analysis cannot tell you (dimensionless constants, and which variables matter).',
    'Make a Fermi estimate with stated assumptions and judge its reliability.',
  ],
  prerequisites: { required: ['hs-measurement'], optional: ['hs-uncertainty', 'math-powers'] },
  math: [
    { skill: 'Laws of exponents', why: 'Dimensions multiply and divide like powers.', unit: 'math-powers' },
    { skill: 'Simultaneous linear equations', why: 'Unknown exponents satisfy one equation per base dimension.', unit: 'math-simultaneous' },
    { skill: 'Logarithms', why: 'Power laws become straight lines on log–log axes.', unit: 'math-exp-log' },
  ],
  opening: {
    question: 'Without solving any equation of motion, can you predict how the period of a pendulum depends on its length — and why it cannot depend on the mass of the bob?',
    body: [
      r`**School-level foundation.** In {l:hs-measurement|Measurement, quantities and SI units} every term of an equation had to have the same units. **What this lesson adds:** that bookkeeping becomes a tool. If a quantity can depend only on a few others, the requirement that the units match is often enough to fix the form of the relationship, up to a pure number.`,
      r`The method is used constantly in research and engineering — to check results, to plan experiments, to scale models of ships and aircraft, and to make quick order-of-magnitude estimates before calculating in detail.`,
    ],
  },
  sections: [
    {
      id: 'dimensions',
      title: 'Dimensions and consistency',
      blocks: [
        { t: 'p', text: r`The {g:dimension|dimension} of a quantity says how it is built from base quantities: mass M, length L, time T (and current I, temperature Θ, amount N, luminous intensity J in the full SI). Square brackets mean “dimension of”: $[v] = \mathrm{L\,T^{-1}}$, $[F] = \mathrm{M\,L\,T^{-2}}$, $[E] = \mathrm{M\,L^2\,T^{-2}}$. Pure numbers, angles in radians and the arguments of $\sin$, $\exp$ and $\ln$ are dimensionless.` },
        { t: 'eq', tex: r`[\text{left side}] = [\text{each term on the right side}]`, kind: 'law', formula: 'f-dimensional-consistency', conditions: 'Necessary for any physically valid equation; not sufficient (pure-number factors are invisible).' },
        { t: 'p', text: r`Example: is $x = v_0 t + \tfrac12 a t^2$ consistent? $[v_0 t] = \mathrm{L\,T^{-1}\,T} = \mathrm{L}$ and $[a t^2] = \mathrm{L\,T^{-2}\,T^2} = \mathrm{L}$ ✓. The factor $\tfrac12$ cannot be checked this way.` },
      ],
    },
    {
      id: 'deriving',
      title: 'Finding relationships from dimensions',
      blocks: [
        { t: 'p', text: r`If we can list the quantities that a result depends on, we write it as a product of their powers with an unknown dimensionless constant $C$ and demand that the dimensions match. Each base dimension gives one linear equation for the exponents.` },
        {
          t: 'example', example: {
            title: 'Worked example 1 — the pendulum period',
            situation: r`Assume the period $T$ of a simple pendulum can depend only on its length $L$, the bob’s mass $m$ and $g$. Find the form of $T$.`,
            known: [r`$[T] = \mathrm{T}$`, r`$[L] = \mathrm{L}$, $[m] = \mathrm{M}$, $[g] = \mathrm{L\,T^{-2}}$`],
            unknown: r`exponents in $T = C\,L^a m^b g^c$`,
            model: 'Small swings (the amplitude is then irrelevant); no air resistance.',
            relations: [r`\mathrm{T^1} = \mathrm{L}^{a}\,\mathrm{M}^{b}\,(\mathrm{L\,T^{-2}})^{c}`],
            rearrange: [r`\mathrm{M}:\ b = 0, \quad \mathrm{T}:\ -2c = 1, \quad \mathrm{L}:\ a + c = 0`],
            substitute: [r`c = -\tfrac12, \quad a = \tfrac12, \quad b = 0`],
            result: r`T = C\sqrt{\frac{L}{g}}`,
            interpret: 'The mass cannot appear: no other quantity contains M to cancel it. Experiment or a full solution gives C = 2π.',
            check: r`On log–log axes, T against L has slope ½ (see the figure) ✓.`,
          },
        },
        { t: 'figure', figure: { fig: 'power-law-plot', caption: 'Simulated pendulum periods on log–log axes: the slope of ½ is the exponent of L.', alt: 'Six points of log₁₀ period against log₁₀ length for L from 0.1 to 3.2 m, lying on a dashed straight line of slope one half.' } },
        { t: 'callout', kind: 'limits', title: 'What dimensional analysis cannot do', body: [
          r`It cannot find dimensionless constants such as $2\pi$, and it cannot tell you which variables matter: if you forget one, you get a wrong answer that is perfectly consistent.`,
          r`If the variables contain more independent dimensionless combinations than one (for example amplitude, an angle, alongside $\sqrt{L/g}$), the result can include an unknown function of them: $T = \sqrt{L/g}\, f(\theta_0)$. Experiment or theory must supply $f$.`,
        ] },
      ],
    },
    {
      id: 'fermi',
      title: 'Fermi estimates',
      blocks: [
        { t: 'p', text: r`A {g:fermi-estimate|Fermi estimate} reaches an order-of-magnitude answer by chaining rough, stated assumptions. Errors in independent factors partly cancel, so the result is often within a factor of a few. It is a check on a detailed calculation and a guide to what matters.` },
        {
          t: 'example', example: {
            title: 'Worked example 2 — the mass of the atmosphere',
            style: 'faded',
            situation: r`Estimate the mass of the Earth’s atmosphere from the sea-level pressure (about $10^5\ \mathrm{Pa}$) and the Earth’s radius ($6.4 \times 10^6\ \mathrm{m}$).`,
            known: [r`$p \approx 1.0 \times 10^5\ \mathrm{Pa}$`, r`$R \approx 6.4 \times 10^6\ \mathrm{m}$`, r`$g \approx 9.8\ \mathrm{m/s^2}$`],
            unknown: r`$m_{\text{air}}$`,
            model: 'Pressure at the surface is the weight of the air above per unit area; the atmosphere is thin compared with R, so g is constant.',
            relations: [r`p = \frac{m g}{4\pi R^2}`],
            rearrange: [r`m = \frac{4\pi R^2 p}{g}`],
            substitute: [r`m = \frac{4\pi (6.4 \times 10^6)^2 \times 1.0 \times 10^5}{9.8}\ \mathrm{kg}`],
            result: r`m \approx 5 \times 10^{18}\ \mathrm{kg}`,
            interpret: 'About a millionth of the Earth’s mass. Mountains and the variation of g change this by only a few percent.',
            check: r`Dimensions: $\mathrm{L^2 \cdot M\,L^{-1}T^{-2} / (L\,T^{-2})} = \mathrm{M}$ ✓.`,
          },
        },
      ],
    },
  ],
  practice: [
    {
      id: 'dim-p1', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:dimensions'],
      prompt: 'What are the dimensions of energy?',
      options: [
        { id: 'a', text: 'M L² T⁻²', correct: true, explain: 'Energy = force × distance = (M L T⁻²)(L).' },
        { id: 'b', text: 'M L T⁻²', correct: false, explain: 'That is force.' },
        { id: 'c', text: 'M L² T⁻³', correct: false, explain: 'That is power (energy per time).' },
        { id: 'd', text: 'M L T⁻¹', correct: false, explain: 'That is momentum.' },
      ],
      hints: { concept: 'Build from a formula you trust.', relation: r`$E_k = \tfrac12 m v^2$`, partial: r`$\mathrm{M}(\mathrm{L\,T^{-1}})^2$`, solution: 'M L² T⁻²' },
    },
    {
      id: 'dim-p2', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:dimensional-analysis'],
      prompt: r`The drag force on a fast-moving object is assumed to depend on the air density $\rho$, the frontal area $A$ and the speed $v$ as $F = C\rho A v^n$. What must $n$ be?`, label: 'n =',
      answer: { value: 2, unit: '' },
      misconceptions: [{ value: 1, unit: '', tag: 'model', message: 'Check: [ρAv] = M L⁻³ · L² · L T⁻¹ = M T⁻¹, not a force.' }],
      hints: { concept: 'Match M, L and T separately.', relation: r`$\mathrm{M\,L\,T^{-2}} = \mathrm{M\,L^{-3}}\,\mathrm{L^2}\,(\mathrm{L\,T^{-1}})^n$`, partial: r`T: $-2 = -n$`, solution: 'n = 2' },
    },
    {
      id: 'dim-p3', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:dimensions'],
      prompt: 'Which equation must be WRONG (x distance, v speed, a acceleration, t time)?',
      options: [
        { id: 'a', text: 'v² = 2ax', correct: false, explain: 'Both sides L² T⁻².' },
        { id: 'b', text: 'x = vt + at', correct: true, explain: '[at] = L T⁻¹, a speed, cannot be added to a distance.' },
        { id: 'c', text: 'x = ½at²', correct: false, explain: 'Both sides L.' },
        { id: 'd', text: 't = v/a', correct: false, explain: 'Both sides T.' },
      ],
      hints: { concept: 'Every term must have the same dimensions.', relation: 'Check each term separately.', partial: r`$[at] = \mathrm{L\,T^{-1}}$`, solution: 'x = vt + at' },
    },
    {
      id: 'dim-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:scaling'],
      prompt: 'Scaling with a power law (numbers change each time).', label: 'factor =',
      params: { k: { min: 2, max: 16, step: 1 } },
      generate: ({ k }) => ({
        prompt: r`Dimensional analysis shows that a pendulum’s period is proportional to $\sqrt{L}$. By what factor does the period change when the length is multiplied by $${k}$?`,
        answer: { value: Math.sqrt(k), unit: '' },
        misconceptions: [{ value: k, unit: '', tag: 'model', message: 'T ∝ √L: take the square root of the factor.' }],
        hints: { concept: 'Power-law scaling.', relation: r`$T_2/T_1 = (L_2/L_1)^{1/2}$`, partial: r`$\sqrt{${k}}$`, solution: `${Math.sqrt(k).toFixed(3)}` },
        valid: k >= 2,
      }),
      hints: { concept: 'Power-law scaling.', relation: 'factor = k^½', partial: 'Square root.', solution: '√k' },
    },
    {
      id: 'dim-p5', kind: 'multistep', format: 'multi-step', difficulty: 3, skills: ['phys:dimensional-analysis'],
      prompt: r`Assume the speed of a wave on a stretched string depends only on the tension $F_T$ (newtons) and the mass per unit length $\mu$ (kg/m): $v = C F_T^{\,a} \mu^{\,b}$.`,
      steps: [
        { id: 's1', prompt: 'Exponent a of the tension.', label: 'a =', answer: { value: 0.5, unit: '' }, errorIfWrong: 'algebra', misconceptions: [{ value: 1, unit: '', tag: 'algebra', message: 'Match T: −1 = −2a.' }] },
        { id: 's2', prompt: 'Exponent b of μ.', label: 'b =', answer: { value: -0.5, unit: '' }, errorIfWrong: 'algebra', misconceptions: [{ value: 0.5, unit: '', tag: 'sign', message: 'Match M: 0 = a + b.' }] },
      ],
      hints: { concept: 'One equation per base dimension.', relation: r`$\mathrm{L\,T^{-1}} = (\mathrm{M\,L\,T^{-2}})^a(\mathrm{M\,L^{-1}})^b$`, partial: r`M: $a + b = 0$; T: $-2a = -1$`, solution: 'a = ½, b = −½: v = C√(F_T/μ) (and C = 1)' },
    },
    {
      id: 'dim-p6', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:dimensional-analysis'],
      prompt: r`Deep-water waves travel at $v = C\sqrt{g\lambda}$ with $C = 1/\sqrt{2\pi}$. How fast do ocean waves of wavelength $100\ \mathrm{m}$ travel?`, label: 'v =',
      answer: { value: 12.49, unit: 'm/s' },
      misconceptions: [{ value: 31.32, unit: 'm/s', tag: 'model', message: 'Include the constant C = 1/√(2π) ≈ 0.399.' }],
      hints: { concept: 'Substitute.', relation: r`$v = \sqrt{9.81 \times 100/(2\pi)}$`, partial: r`$\sqrt{156.1}$`, solution: '12.5 m/s' },
    },
  ],
  review: {
    points: [
      'Dimensions: M, L, T (and I, Θ, N, J). Every term of a valid equation has the same dimensions.',
      'To find a relationship, write a product of powers with a constant C and match each base dimension.',
      'Dimensional analysis cannot find pure-number constants or detect missing variables.',
      'Power laws are straight lines on log–log axes, with slope equal to the exponent.',
      'Fermi estimates chain stated assumptions to get the order of magnitude.',
    ],
  },
  connections: [
    { id: 'hs-measurement', relation: 'foundation', note: 'Units and dimensional consistency.' },
    { id: 'hs-uncertainty', relation: 'foundation', note: 'Order-of-magnitude estimates.' },
    { id: 'col-waves', relation: 'application', note: 'Planned: the string-wave speed √(F_T/μ) derived from Newton’s laws.' },
    { id: 'math-exp-log', relation: 'foundation', note: 'Log–log plots.' },
  ],
  sources: [
    { source: 'osx-up1', locator: 'Chapter 1 “Units and Measurement”, sections 1.4 “Dimensional Analysis” and 1.5 “Estimates and Fermi Calculations”', usedFor: 'Dimensions, consistency checks, Fermi estimates.' },
    { source: 'bipm-si', locator: 'SI Brochure, section 2.3.3 on dimensions of quantities', usedFor: 'Base dimensions and their symbols.' },
  ],
  glossary: ['dimension', 'dimensional-analysis', 'fermi-estimate', 'order-of-magnitude'],
  formulas: ['f-dimensional-consistency'],
};

export const colVectors: Lesson = {
  kind: 'lesson',
  id: 'col-vectors',
  version: 1,
  track: 'col',
  module: 'col-m1',
  title: 'Vectors in two and three dimensions',
  bgTitle: 'Вектори в две и три измерения',
  status: 'learner-ready',
  summary: 'Unit vectors and components in three dimensions; magnitude and direction; the dot product (projection, work, angle between vectors) and the cross product (area, torque, magnetic force) with the right-hand rule.',
  minutes: 55,
  objectives: [
    'Write vectors in unit-vector notation and find magnitudes and sums.',
    'Compute the dot product in components and use it to find angles and projections.',
    'Compute the cross product, find its direction with the right-hand rule, and interpret its magnitude.',
    'Recognise physical quantities defined by dot and cross products.',
  ],
  prerequisites: { required: ['math-vectors'], optional: ['hs-scalars-vectors', 'math-trig'] },
  math: [
    { skill: 'Components and Pythagoras', why: 'Magnitudes in three dimensions.', unit: 'math-vectors' },
    { skill: 'Cosine and inverse cosine', why: 'Angles from dot products.', unit: 'math-trig' },
  ],
  opening: {
    question: 'A force pushes a trolley along a track that is not in the direction of the force. How much of the force does work? A spanner is turned by a force at an angle. How much of the force turns the nut? Two different “products” of vectors answer these two questions.',
    body: [
      r`**School-level foundation.** In {l:hs-scalars-vectors|Scalars and vectors} vectors were added head to tail and resolved into two perpendicular components. **What this lesson adds:** a compact algebra in three dimensions using unit vectors, and two ways to multiply vectors — the dot product, which gives a scalar, and the cross product, which gives a vector.`,
      r`These products appear everywhere in college physics: work and power ($\vec F \cdot \vec v$), flux, torque ($\vec r \times \vec F$), angular momentum, and the magnetic force on a moving charge ($q\vec v \times \vec B$).`,
    ],
  },
  sections: [
    {
      id: 'components',
      title: 'Unit vectors and components',
      blocks: [
        { t: 'p', text: r`A {g:unit-vector|unit vector} has magnitude 1 and marks a direction. In a right-handed Cartesian frame, $\hat\imath$, $\hat\jmath$, $\hat k$ point along $x$, $y$, $z$. Any vector is then $\vec A = A_x\hat\imath + A_y\hat\jmath + A_z\hat k$, its magnitude is $|\vec A| = \sqrt{A_x^2 + A_y^2 + A_z^2}$, and vectors add component by component.` },
        { t: 'figure', figure: { fig: 'vector-3d', caption: 'A vector in three dimensions and the unit vectors î, ĵ, k̂.', alt: 'Three axes x, y, z from an origin with short unit vectors î, ĵ, k̂. A vector A = 3î + 2ĵ + 2.5k̂ is drawn from the origin, with dashed lines to its footprint in the x–y plane; its magnitude is about 4.39.' } },
      ],
    },
    {
      id: 'dot',
      title: 'The dot (scalar) product',
      blocks: [
        { t: 'eq', tex: r`\vec A \cdot \vec B = |\vec A||\vec B|\cos\theta = A_xB_x + A_yB_y + A_zB_z`, kind: 'definition', formula: 'f-dot-product', conditions: 'θ is the angle between the vectors (0 to 180°). The result is a scalar.' },
        { t: 'p', text: r`The {g:dot-product|dot product} is $|\vec A|$ times the projection of $\vec B$ onto $\vec A$. It is positive for an acute angle, zero for perpendicular vectors and negative for an obtuse angle. Work is the dot product of force and displacement, $W = \vec F \cdot \vec d$; the component form makes it easy to compute even when the angle is not given.` },
        { t: 'figure', figure: { fig: 'dot-projection', props: { deg: 35 }, caption: 'The dot product measures how much of one vector lies along the other.', alt: 'Vector A along the x-axis and vector B at 35° to it; a dashed perpendicular from the tip of B to A marks the projection |B| cos θ, shaded along A.' } },
        {
          t: 'example', example: {
            title: 'Worked example 1 — sum, dot product and angle',
            situation: r`$\vec A = 3\hat\imath + 2\hat\jmath + 2.5\hat k$ and $\vec B = \hat\imath - \hat\jmath + 2\hat k$. Find $\vec A + \vec B$, $\vec A \cdot \vec B$ and the angle between them.`,
            known: [r`$\vec A = (3, 2, 2.5)$`, r`$\vec B = (1, -1, 2)$`],
            unknown: r`$\vec A + \vec B$, $\vec A \cdot \vec B$, $\theta$`,
            model: 'Cartesian components.',
            relations: [r`\vec A \cdot \vec B = A_xB_x + A_yB_y + A_zB_z`, r`\cos\theta = \frac{\vec A \cdot \vec B}{|\vec A||\vec B|}`],
            substitute: [r`\vec A + \vec B = (4, 1, 4.5)`, r`\vec A \cdot \vec B = 3 - 2 + 5 = 6`, r`|\vec A| = 4.387,\ |\vec B| = 2.449`],
            result: r`\vec A + \vec B = 4\hat\imath + \hat\jmath + 4.5\hat k, \quad \vec A \cdot \vec B = 6, \quad \theta \approx 56.1°`,
            interpret: 'The angle between two vectors in space is found without drawing anything.',
            check: r`$\cos\theta = 6/10.74 = 0.558$, between 0 and 1, so the angle is acute ✓.`,
          },
        },
        { t: 'interactive', id: 'dot-cross-lab', intro: 'Predict first. Then make A and B perpendicular in several different ways — what do all of them have in common?' },
      ],
    },
    {
      id: 'cross',
      title: 'The cross (vector) product',
      blocks: [
        { t: 'eq', tex: r`|\vec A \times \vec B| = |\vec A||\vec B|\sin\theta, \qquad \vec A \times \vec B = (A_yB_z - A_zB_y)\hat\imath + (A_zB_x - A_xB_z)\hat\jmath + (A_xB_y - A_yB_x)\hat k`, kind: 'definition', formula: 'f-cross-product', conditions: 'Direction perpendicular to both by the right-hand rule; anticommutative: B × A = −A × B.' },
        { t: 'p', text: r`The {g:cross-product|cross product} is a vector perpendicular to both $\vec A$ and $\vec B$. Its magnitude is the area of the parallelogram they span; its direction follows the right-hand rule: point the fingers along $\vec A$, curl them towards $\vec B$, and the thumb gives $\vec A \times \vec B$. So $\hat\imath \times \hat\jmath = \hat k$, $\hat\jmath \times \hat k = \hat\imath$, $\hat k \times \hat\imath = \hat\jmath$, and any vector crossed with itself is zero. Torque $\vec\tau = \vec r \times \vec F$ and the magnetic force $\vec F = q\vec v \times \vec B$ are cross products.` },
        {
          t: 'example', example: {
            title: 'Worked example 2 — work done by a force in components',
            style: 'faded',
            situation: r`A constant force $\vec F = (10\hat\imath + 5\hat\jmath)\ \mathrm{N}$ acts on an object that moves through $\vec d = (4\hat\imath - 2\hat\jmath)\ \mathrm{m}$. Find the work done and the angle between force and displacement.`,
            known: [r`$\vec F = (10, 5, 0)\ \mathrm{N}$`, r`$\vec d = (4, -2, 0)\ \mathrm{m}$`],
            unknown: r`$W$ and $\theta$`,
            model: 'Constant force; W = F · d.',
            relations: [r`W = \vec F \cdot \vec d`, r`\cos\theta = W/(|\vec F||\vec d|)`],
            substitute: [r`W = 10 \times 4 + 5 \times (-2)`, r`\cos\theta = \frac{30}{11.18 \times 4.472}`],
            result: r`W = 30\ \mathrm{J}, \qquad \theta \approx 53.1°`,
            interpret: 'Only the component of the force along the displacement does work.',
            check: r`$|\vec F||\vec d| = 50$, so $W < 50\ \mathrm{J}$ as it must be for a non-zero angle ✓.`,
          },
        },
      ],
    },
  ],
  practice: [
    {
      id: 'cvec-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:vector-magnitude'],
      prompt: r`Find the magnitude of $\vec A = 2\hat\imath - 3\hat\jmath + 6\hat k$.`, label: '|A| =',
      answer: { value: 7, unit: '' },
      misconceptions: [{ value: 5, unit: '', tag: 'algebra', message: 'Square each component before adding: 4 + 9 + 36.' }, { value: 3.606, unit: '', tag: 'model', message: 'Include the z component.' }],
      hints: { concept: 'Pythagoras in 3D.', relation: r`$\sqrt{A_x^2 + A_y^2 + A_z^2}$`, partial: r`$\sqrt{49}$`, solution: '7' },
    },
    {
      id: 'cvec-p2', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:dot-product'],
      prompt: r`Compute $(\hat\imath + 2\hat\jmath + 3\hat k) \cdot (4\hat\imath - 5\hat\jmath + 6\hat k)$.`, label: 'A·B =',
      answer: { value: 12, unit: '' },
      misconceptions: [{ value: 32, unit: '', tag: 'sign', message: 'The y-term is 2 × (−5) = −10.' }],
      hints: { concept: 'Multiply matching components and add.', relation: r`$4 - 10 + 18$`, partial: '12', solution: '12' },
    },
    {
      id: 'cvec-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:dot-product'],
      prompt: 'Two non-zero vectors have a dot product of zero. What can you conclude?',
      options: [
        { id: 'a', text: 'They are perpendicular', correct: true, explain: 'cos 90° = 0.' },
        { id: 'b', text: 'They are parallel', correct: false, explain: 'Parallel vectors give |A||B|.' },
        { id: 'c', text: 'One of them must be zero', correct: false, explain: 'Both were stated to be non-zero.' },
        { id: 'd', text: 'Their cross product is also zero', correct: false, explain: 'For perpendicular vectors the cross product is largest.' },
      ],
      hints: { concept: 'A · B = |A||B| cos θ.', relation: 'cos θ = 0.', partial: 'θ = 90°.', solution: 'Perpendicular.' },
    },
    {
      id: 'cvec-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:dot-product', 'math:math-trig'],
      prompt: 'Angle between two vectors (numbers change each time).', label: 'θ =',
      params: { a: { min: 1, max: 5, step: 1 }, b: { min: -4, max: 4, step: 1 }, c: { min: -4, max: 4, step: 1 }, d: { min: 1, max: 5, step: 1 } },
      generate: ({ a, b, c, d }) => {
        const th = (Math.acos((a * c + b * d) / (Math.hypot(a, b) * Math.hypot(c, d))) * 180) / Math.PI;
        return {
          prompt: r`Find the angle between $\vec A = ${a}\hat\imath + (${b})\hat\jmath$ and $\vec B = (${c})\hat\imath + ${d}\hat\jmath$.`,
          answer: { value: th, unit: '°', relTol: 0.005, absTol: 0.2 },
          hints: { concept: 'cos θ = A·B/(|A||B|).', relation: r`$\vec A \cdot \vec B = ${a * c + b * d}$`, partial: r`$|\vec A| = ${Math.hypot(a, b).toFixed(3)},\ |\vec B| = ${Math.hypot(c, d).toFixed(3)}$`, solution: `${th.toFixed(1)}°` },
          valid: Number.isFinite(th),
        };
      },
      hints: { concept: 'cos θ = A·B/(|A||B|).', relation: 'Dot product, then magnitudes.', partial: 'Inverse cosine.', solution: 'θ = cos⁻¹(A·B/|A||B|)' },
    },
    {
      id: 'cvec-p5', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:cross-product'],
      prompt: r`$\vec A = 2\hat\imath + \hat\jmath$ and $\vec B = \hat\imath + 3\hat\jmath$ (both in the x–y plane).`,
      steps: [
        { id: 's1', prompt: 'z-component of A × B.', label: '(A×B)_z =', answer: { value: 5, unit: '' }, errorIfWrong: 'sign', misconceptions: [{ value: -5, unit: '', tag: 'sign', message: 'AₓB_y − A_yBₓ = 6 − 1.' }, { value: 7, unit: '', tag: 'algebra', message: 'It is a difference, not a sum.' }] },
        { id: 's2', prompt: 'Area of the parallelogram spanned by A and B.', label: 'area =', answer: { value: 5, unit: '' }, errorIfWrong: 'model', misconceptions: [] },
      ],
      hints: { concept: '|A × B| is the parallelogram area.', relation: r`$(\vec A \times \vec B)_z = A_xB_y - A_yB_x$`, partial: r`$2 \times 3 - 1 \times 1$`, solution: 'A × B = 5k̂; area 5' },
    },
    {
      id: 'cvec-p6', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:work-dot'],
      prompt: r`A force $\vec F = (20\hat\imath - 5\hat k)\ \mathrm{N}$ moves an object through $\vec d = (3\hat\imath + 4\hat k)\ \mathrm{m}$. How much work does it do?`, label: 'W =',
      answer: { value: 40, unit: 'J' },
      misconceptions: [{ value: 80, unit: 'J', tag: 'sign', message: 'The z-term is (−5)(4) = −20 J.' }, { value: 103.1, unit: 'J', tag: 'model', message: 'That is |F||d|. Use the dot product.' }],
      hints: { concept: 'W = F · d.', relation: r`$20 \times 3 + (-5) \times 4$`, partial: r`$60 - 20$`, solution: '40 J' },
    },
    {
      id: 'cvec-p7', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:cross-product'],
      prompt: r`In a right-handed frame, what is $\hat\jmath \times \hat\imath$?`,
      options: [
        { id: 'a', text: '−k̂', correct: true, explain: 'î × ĵ = k̂, and swapping the order reverses the sign.' },
        { id: 'b', text: 'k̂', correct: false, explain: 'That is î × ĵ.' },
        { id: 'c', text: '0', correct: false, explain: 'Only parallel vectors give zero.' },
        { id: 'd', text: '1', correct: false, explain: 'A cross product is a vector.' },
      ],
      hints: { concept: 'The cross product is anticommutative.', relation: r`$\vec B \times \vec A = -\vec A \times \vec B$`, partial: r`$\hat\imath \times \hat\jmath = \hat k$`, solution: '−k̂' },
    },
  ],
  review: {
    points: [
      'A = Aₓî + A_yĵ + A_zk̂; |A| = √(Aₓ² + A_y² + A_z²); add component by component.',
      'Dot product A·B = |A||B| cos θ = AₓBₓ + A_yB_y + A_zB_z: a scalar; zero for perpendicular vectors; W = F·d.',
      'Cross product: |A×B| = |A||B| sin θ, perpendicular to both by the right-hand rule; B×A = −A×B; î×ĵ = k̂.',
      'Torque τ = r × F and magnetic force F = qv × B are cross products.',
    ],
  },
  connections: [
    { id: 'math-vectors', relation: 'foundation', note: 'Two-dimensional components.' },
    { id: 'col-projectiles', relation: 'application', note: 'Position, velocity and acceleration as vectors.' },
    { id: 'col-torque', relation: 'application', note: 'Planned: torque as a cross product.' },
    { id: 'col-magnetic-force', relation: 'application', note: 'Planned: F = qv × B.' },
    { id: 'col-variable-force-work', relation: 'parallel', note: 'Work as a dot product, generalised to an integral along a path.' },
  ],
  sources: [
    { source: 'osx-up1', locator: 'Chapter 2 “Vectors”, sections 2.2 “Coordinate Systems and Components of a Vector”, 2.3 “Algebra of Vectors” and 2.4 “Products of Vectors”', usedFor: 'Unit-vector notation, dot and cross products, right-hand rule.' },
  ],
  glossary: ['vector', 'component', 'unit-vector', 'dot-product', 'cross-product'],
  formulas: ['f-dot-product', 'f-cross-product'],
};

export const colProjectiles: Lesson = {
  kind: 'lesson',
  id: 'col-projectiles',
  version: 1,
  track: 'col',
  module: 'col-m2',
  title: 'Motion in two dimensions',
  bgTitle: 'Движение в две измерения',
  status: 'learner-ready',
  summary: 'Position, velocity and acceleration as vector functions of time; projectile motion derived by integration; the trajectory equation; maximising the range with calculus, including launches from a height; limits of the model.',
  minutes: 55,
  objectives: [
    'Write r(t), v(t) = dr/dt and a(t) = dv/dt in component form.',
    'Derive projectile motion by integrating a = −g ĵ with initial conditions.',
    'Obtain the trajectory equation y(x) and use it.',
    'Use a derivative to find the angle of maximum range, and explain why it falls below 45° for a launch from a height.',
  ],
  prerequisites: { required: ['col-calculus-motion', 'col-vectors'], optional: ['hs-projectiles'] },
  math: [
    { skill: 'Derivatives and integrals of polynomials', why: 'v = dr/dt; r = ∫v dt.', unit: 'math-derivatives' },
    { skill: 'Trigonometric identities', why: 'Range R = v² sin 2θ / g.', unit: 'math-trig' },
    { skill: 'Quadratic equations', why: 'Time of flight from a height.', unit: 'math-quadratics' },
  ],
  opening: {
    question: 'A shot-putter launches from about 2 m above the ground. Is 45° still the best angle? Calculus answers this in a few lines — and the answer is no.',
    body: [
      r`**School-level foundation.** {l:hs-projectiles|Projectile motion} split the motion into independent horizontal and vertical parts and used the range formula $R = v_0^2 \sin 2\theta / g$. **What this lesson adds:** the same physics written as vector functions of time, derived by integration, with the range optimised by differentiation and the model's limits made explicit.`,
      r`The vector-and-calculus description extends directly to motion that is not a parabola: circular motion, motion with drag, or orbits.`,
    ],
  },
  sections: [
    {
      id: 'vectors',
      title: 'Kinematics with vectors',
      blocks: [
        { t: 'eq', tex: r`\vec r(t) = x(t)\hat\imath + y(t)\hat\jmath, \qquad \vec v = \frac{d\vec r}{dt}, \qquad \vec a = \frac{d\vec v}{dt}`, kind: 'definition', formula: 'f-kinematics-vectors', conditions: 'Each component is differentiated separately; the frame is fixed (non-rotating) axes.' },
        { t: 'p', text: r`For a projectile with negligible air resistance, $\vec a = -g\hat\jmath$. Integrating once with $\vec v(0) = v_0\cos\theta\,\hat\imath + v_0\sin\theta\,\hat\jmath$, and again with $\vec r(0) = h\hat\jmath$, gives` },
        { t: 'eq', tex: r`\vec v(t) = v_0\cos\theta\,\hat\imath + (v_0\sin\theta - gt)\hat\jmath, \qquad \vec r(t) = v_0\cos\theta\, t\,\hat\imath + \left(h + v_0\sin\theta\, t - \tfrac12 g t^2\right)\hat\jmath`, kind: 'consequence', formula: 'f-projectile', conditions: 'Uniform g, no drag, flat Earth over the range.' },
        { t: 'derivation', title: 'Show the trajectory equation', blocks: [
          { t: 'p', text: r`Eliminate $t = x/(v_0\cos\theta)$ from $y(t)$ with $h = 0$: $y = x\tan\theta - \dfrac{g x^2}{2 v_0^2\cos^2\theta}$, a downward parabola. Setting $y = 0$ gives the range $R = \dfrac{2v_0^2\sin\theta\cos\theta}{g} = \dfrac{v_0^2\sin 2\theta}{g}$.` },
          { t: 'p', text: r`Maximising: $\dfrac{dR}{d\theta} = \dfrac{2v_0^2\cos 2\theta}{g} = 0 \Rightarrow \theta = 45°$, and the second derivative is negative there, so it is a maximum.` },
        ] },
      ],
    },
    {
      id: 'height',
      title: 'Launching from a height',
      blocks: [
        { t: 'p', text: r`From height $h$, the time of flight solves $h + v_0\sin\theta\,t - \tfrac12 g t^2 = 0$, so $t = \dfrac{v_0\sin\theta + \sqrt{v_0^2\sin^2\theta + 2gh}}{g}$. The range is $v_0\cos\theta\, t$. Maximising this with respect to $\theta$ gives $\tan\theta^* = v_0/\sqrt{v_0^2 + 2gh}$, which is below 45° for any $h > 0$: a little range is traded for the extra fall time the height provides.` },
        { t: 'figure', figure: { fig: 'range-vs-angle', props: { v0: 15 }, caption: 'Range against launch angle at 15 m/s from three heights. The peak moves left as the height grows.', alt: 'Three curves of range against angle from 0 to 90°: from ground level peaking at 45° at about 22.9 m; from 5 m peaking near 40°; from 20 m peaking near 31° at about 38 m.' } },
        { t: 'interactive', id: 'projectile-lab', intro: 'Set the launch height to 20 m and 15 m/s; find the angle of greatest range and compare it with the formula tan θ* = v₀/√(v₀² + 2gh).' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — a launch from a cliff',
            situation: r`A ball is thrown at $15\ \mathrm{m/s}$ at $30°$ above the horizontal from a cliff $20\ \mathrm{m}$ high. Find the time of flight, the range and the impact speed.`,
            known: [r`$v_0 = 15\ \mathrm{m/s}$, $\theta = 30°$`, r`$h = 20\ \mathrm{m}$`],
            unknown: r`$t$, $R$, $v$ at impact`,
            model: 'No drag; level ground below the cliff.',
            relations: [r`t = \frac{v_0\sin\theta + \sqrt{v_0^2\sin^2\theta + 2gh}}{g}`, r`R = v_0\cos\theta\,t`, r`v^2 = v_0^2 + 2gh`],
            substitute: [r`t = \frac{7.5 + \sqrt{56.25 + 392.4}}{9.81}\ \mathrm{s}`, r`R = 12.99 \times 2.923\ \mathrm{m}`, r`v = \sqrt{225 + 392.4}\ \mathrm{m/s}`],
            result: r`t \approx 2.92\ \mathrm{s}, \quad R \approx 38.0\ \mathrm{m}, \quad v \approx 24.8\ \mathrm{m/s}`,
            interpret: 'The impact speed from energy conservation does not depend on the launch angle — only on v₀ and h.',
            check: r`Check $y(t) = 20 + 7.5(2.923) - 4.905(2.923)^2 \approx 0$ ✓.`,
          },
        },
        {
          t: 'example', example: {
            title: 'Worked example 2 — the best angle from a height',
            style: 'faded',
            situation: r`For a launch at $15\ \mathrm{m/s}$ from $20\ \mathrm{m}$, find the angle of maximum range.`,
            known: [r`$v_0 = 15\ \mathrm{m/s}$`, r`$h = 20\ \mathrm{m}$`],
            unknown: r`$\theta^*$`,
            model: 'No drag; the optimum from setting dR/dθ = 0.',
            relations: [r`\tan\theta^* = \frac{v_0}{\sqrt{v_0^2 + 2gh}}`],
            substitute: [r`\tan\theta^* = \frac{15}{\sqrt{225 + 392.4}} = \frac{15}{24.85}`],
            result: r`\theta^* \approx 31.1°`,
            interpret: 'Well below 45°. Shot-putters, who also face air resistance and body mechanics, typically launch at about 35–40°.',
            check: r`$h = 0$ gives $\tan\theta^* = 1$, so 45° ✓.`,
          },
        },
        { t: 'callout', kind: 'limits', title: 'Validity of the model', body: [r`Drag grows roughly as $v^2$ and dominates for fast or light objects (see the planned lesson on {l:col-friction-drag|friction and drag}); spin adds lift; over hundreds of kilometres the Earth's curvature and the variation of $g$ matter.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'c2d-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:velocity-vector'],
      prompt: r`A particle has $\vec r(t) = 3t\,\hat\imath + (4t - 4.905t^2)\,\hat\jmath$ (m, s). What is its speed at $t = 1.0\ \mathrm{s}$?`, label: 'speed =',
      answer: { value: 6.539, unit: 'm/s' },
      misconceptions: [{ value: 3.153, unit: 'm/s', tag: 'model', message: 'That is |r(1)|, a distance. Differentiate first.' }, { value: 5.81, unit: 'm/s', tag: 'model', message: 'Combine both components: √(3² + 5.81²).' }],
      hints: { concept: 'v = dr/dt, then magnitude.', relation: r`$\vec v = 3\hat\imath + (4 - 9.81t)\hat\jmath$`, partial: r`$\vec v(1) = (3, -5.81)$`, solution: '6.54 m/s' },
    },
    {
      id: 'c2d-p2', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:projectile'],
      prompt: r`A projectile is launched at $25\ \mathrm{m/s}$ at $60°$ from level ground. What is its maximum height?`, label: 'h_max =',
      answer: { value: 23.89, unit: 'm' },
      misconceptions: [{ value: 31.86, unit: 'm', tag: 'model', message: 'Use only the vertical component: (v₀ sin θ)²/(2g).' }, { value: 7.965, unit: 'm', tag: 'model', message: 'Use sin 60°, not cos 60°.' }],
      hints: { concept: 'At the top v_y = 0.', relation: r`$h = (v_0\sin\theta)^2/(2g)$`, partial: r`$v_0\sin\theta = 21.65\ \mathrm{m/s}$`, solution: '23.9 m' },
    },
    {
      id: 'c2d-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:projectile'],
      prompt: 'During projectile flight without air resistance, the acceleration vector:',
      options: [
        { id: 'a', text: 'is constant, g downwards, throughout', correct: true, explain: 'a = −gĵ at every instant.' },
        { id: 'b', text: 'is tangent to the path', correct: false, explain: 'The velocity is tangent; the acceleration is always vertical.' },
        { id: 'c', text: 'is zero at the top', correct: false, explain: 'Only v_y is zero there.' },
        { id: 'd', text: 'points upwards on the way up', correct: false, explain: 'Gravity points down throughout.' },
      ],
      hints: { concept: 'Only gravity acts.', relation: r`$\vec a = -g\hat\jmath$`, partial: 'Is it ever different?', solution: 'Constant, downwards.' },
    },
    {
      id: 'c2d-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:energy-projectile'],
      prompt: 'Impact speed from a height (numbers change each time).', label: 'v =',
      params: { v0: { min: 5, max: 30, step: 1 }, h: { min: 5, max: 60, step: 5 } },
      generate: ({ v0, h }) => ({
        prompt: r`A stone is thrown at $${v0}\ \mathrm{m/s}$ (any direction) from a height of $${h}\ \mathrm{m}$. Ignoring drag, how fast is it moving when it reaches the ground?`,
        answer: { value: Math.sqrt(v0 * v0 + 2 * 9.81 * h), unit: 'm/s' },
        misconceptions: [{ value: v0 + Math.sqrt(2 * 9.81 * h), unit: 'm/s', tag: 'model', message: 'Speeds do not add like that: use energy, v² = v₀² + 2gh.' }],
        hints: { concept: 'Energy conservation: independent of direction.', relation: r`$v = \sqrt{v_0^2 + 2gh}$`, partial: r`$${v0}^2 + 2 \times 9.81 \times ${h}$`, solution: `${Math.sqrt(v0 * v0 + 2 * 9.81 * h).toFixed(2)} m/s` },
        valid: h > 0,
      }),
      hints: { concept: 'Energy conservation.', relation: 'v² = v₀² + 2gh', partial: 'Add, then root.', solution: '√(v₀² + 2gh)' },
    },
    {
      id: 'c2d-p5', kind: 'multistep', format: 'multi-step', difficulty: 3, skills: ['phys:projectile', 'math:math-quadratics'],
      prompt: r`A ball is kicked at $20\ \mathrm{m/s}$ at $40°$ from a point $1.0\ \mathrm{m}$ above level ground.`,
      steps: [
        { id: 's1', prompt: 'Time of flight.', label: 't =', answer: { value: 2.696, unit: 's' }, errorIfWrong: 'algebra', misconceptions: [{ value: 2.621, unit: 's', tag: 'model', message: 'That ignores the 1.0 m launch height.' }] },
        { id: 's2', prompt: 'Horizontal range.', label: 'R =', answer: { value: 41.31, unit: 'm' }, errorIfWrong: 'arithmetic', misconceptions: [] },
      ],
      hints: { concept: 'Solve the quadratic for t, then R = vₓt.', relation: r`$1.0 + 12.86t - 4.905t^2 = 0$`, partial: r`$t = (12.86 + \sqrt{165.3 + 19.62})/9.81$`, solution: '2.70 s; 41.3 m' },
    },
    {
      id: 'c2d-p6', kind: 'mcq', format: 'prediction', difficulty: 2, skills: ['phys:projectile-optimum'],
      prompt: 'For a launch from a cliff (no drag), the angle that gives the longest range is:',
      options: [
        { id: 'a', text: 'less than 45°', correct: true, explain: 'tan θ* = v₀/√(v₀² + 2gh) < 1.' },
        { id: 'b', text: 'exactly 45°', correct: false, explain: 'Only for launch and landing at the same height.' },
        { id: 'c', text: 'more than 45°', correct: false, explain: 'The extra fall time favours a flatter launch.' },
        { id: 'd', text: '0°, horizontal', correct: false, explain: 'Some upward angle still helps.' },
      ],
      hints: { concept: 'Use the optimum formula.', relation: r`$\tan\theta^* = v_0/\sqrt{v_0^2 + 2gh}$`, partial: 'Is the ratio less than 1?', solution: 'Less than 45°.' },
    },
    {
      id: 'c2d-p7', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:trajectory'],
      prompt: r`For a launch at $20\ \mathrm{m/s}$ and $45°$ from the origin, what is the height of the trajectory at $x = 10\ \mathrm{m}$?`, label: 'y =',
      answer: { value: 7.548, unit: 'm' },
      misconceptions: [{ value: 8.774, unit: 'm', tag: 'algebra', message: 'cos²45° = 0.5 belongs in the denominator: g x²/(2v₀² cos²θ).' }],
      hints: { concept: 'Trajectory equation.', relation: r`$y = x\tan\theta - \frac{gx^2}{2v_0^2\cos^2\theta}$`, partial: r`$10 - \frac{981}{400}$`, solution: '7.55 m' },
    },
  ],
  review: {
    points: [
      'r(t), v = dr/dt, a = dv/dt component by component.',
      'Projectile: a = −gĵ; integrating gives v(t) and r(t) with initial conditions.',
      'Trajectory y = x tan θ − gx²/(2v₀² cos² θ); level range v₀² sin 2θ/g, maximised at 45° (dR/dθ = 0).',
      'From height h: the best angle satisfies tan θ* = v₀/√(v₀² + 2gh) < 1.',
      'Impact speed √(v₀² + 2gh) is independent of direction (energy).',
    ],
  },
  connections: [
    { id: 'hs-projectiles', relation: 'foundation', note: 'The algebra-based treatment.' },
    { id: 'col-calculus-motion', relation: 'foundation', note: 'One-dimensional calculus kinematics.' },
    { id: 'col-relative-motion', relation: 'extension', note: 'The same motion seen from a moving frame.' },
    { id: 'col-friction-drag', relation: 'extension', note: 'Planned: what drag does to the trajectory.' },
  ],
  sources: [
    { source: 'osx-up1', locator: 'Chapter 4 “Motion in Two and Three Dimensions”, sections 4.1 “Displacement and Velocity Vectors”, 4.2 “Acceleration Vector” and 4.3 “Projectile Motion”', usedFor: 'Vector kinematics, projectile equations, trajectory, range.' },
  ],
  glossary: ['position', 'trajectory', 'range-projectile', 'derivative'],
  formulas: ['f-kinematics-vectors', 'f-projectile', 'f-range'],
};

export const colRelativeMotion: Lesson = {
  kind: 'lesson',
  id: 'col-relative-motion',
  version: 1,
  track: 'col',
  module: 'col-m2',
  title: 'Relative motion (optional)',
  bgTitle: 'Относително движение',
  status: 'learner-ready',
  summary: 'Reference frames; positions and velocities relative to different observers; vector addition of velocities; boats, aircraft and rain; why accelerations agree in all inertial frames (Galilean relativity) and where that breaks down.',
  minutes: 40,
  objectives: [
    'Write relative positions and velocities with consistent subscripts and add them as vectors.',
    'Solve river-crossing and crosswind problems, including choosing a heading.',
    'Explain why all inertial observers measure the same acceleration.',
    'State that Galilean velocity addition fails at speeds approaching the speed of light.',
  ],
  prerequisites: { required: ['col-projectiles'], optional: ['col-vectors'] },
  math: [
    { skill: 'Vector addition in components', why: 'v_PG = v_PA + v_AG.', unit: 'math-vectors' },
    { skill: 'Inverse sine and tangent', why: 'Headings and drift angles.', unit: 'math-trig' },
  ],
  opening: {
    question: 'An aircraft points due north at 200 km/h through the air while a 50 km/h wind blows from the west. Where does it actually go — and which way must the pilot point to travel due north?',
    body: [
      r`**School-level foundation.** {l:hs-scalars-vectors|Scalars and vectors} added a boat's velocity and a river's current as perpendicular vectors. **What this lesson adds:** a systematic notation for frames of reference, the inverse problem of choosing a heading, and the principle behind it all — that the laws of motion are the same in every frame moving at constant velocity.`,
      r`Every velocity is measured relative to something. Keeping track of “relative to what” turns confusing problems into simple vector sums.`,
    ],
  },
  sections: [
    {
      id: 'frames',
      title: 'Frames and the velocity-addition rule',
      blocks: [
        { t: 'p', text: r`A {g:reference-frame|reference frame} is a coordinate system attached to an observer: the ground, a train, the air mass. If $\vec r_{PA}$ is the position of P relative to A and $\vec r_{AG}$ the position of A relative to the ground G, then $\vec r_{PG} = \vec r_{PA} + \vec r_{AG}$. Differentiating gives the {g:relative-velocity|relative-velocity} rule.` },
        { t: 'eq', tex: r`\vec v_{PG} = \vec v_{PA} + \vec v_{AG}, \qquad \vec v_{AB} = -\vec v_{BA}`, kind: 'law', formula: 'f-relative-velocity', conditions: 'Galilean relativity: speeds much smaller than the speed of light. The inner subscripts “cancel” like fractions.' },
        { t: 'figure', figure: { fig: 'relative-velocity', caption: 'Velocity of the aircraft relative to the ground = velocity relative to the air + velocity of the air relative to the ground.', alt: 'Vector diagram: 200 km/h north for the plane relative to the air, 50 km/h east for the air relative to the ground, and the resultant 206 km/h at 14° east of north relative to the ground.' } },
        {
          t: 'example', example: {
            title: 'Worked example 1 — the crosswind',
            situation: r`An aircraft heads due north at $200\ \mathrm{km/h}$ relative to the air. The wind blows towards the east at $50\ \mathrm{km/h}$. Find the aircraft’s velocity relative to the ground.`,
            known: [r`$\vec v_{PA} = 200\hat\jmath\ \mathrm{km/h}$ (north = ĵ)`, r`$\vec v_{AG} = 50\hat\imath\ \mathrm{km/h}$`],
            unknown: r`$\vec v_{PG}$`,
            model: 'Steady wind; Galilean velocity addition.',
            relations: [r`\vec v_{PG} = \vec v_{PA} + \vec v_{AG}`],
            substitute: [r`\vec v_{PG} = 50\hat\imath + 200\hat\jmath\ \mathrm{km/h}`],
            result: r`|\vec v_{PG}| \approx 206\ \mathrm{km/h}\ \text{at}\ 14.0°\ \text{east of north}`,
            interpret: 'In one hour the aircraft drifts 50 km east of its intended track.',
            check: r`$\tan^{-1}(50/200) = 14.0°$ ✓.`,
          },
        },
        {
          t: 'example', example: {
            title: 'Worked example 2 — choosing the heading',
            style: 'faded',
            situation: r`With the same wind, in which direction must the pilot point the aircraft so that it travels due north relative to the ground, and what is its ground speed?`,
            known: [r`$|\vec v_{PA}| = 200\ \mathrm{km/h}$`, r`$\vec v_{AG} = 50\hat\imath\ \mathrm{km/h}$`, r`$\vec v_{PG}$ must have zero east component`],
            unknown: r`heading $\varphi$ west of north and ground speed`,
            model: 'The east component of v_PA must cancel the wind.',
            relations: [r`200\sin\varphi = 50`, r`v_{PG} = 200\cos\varphi`],
            substitute: [r`\sin\varphi = 0.25`],
            result: r`\varphi \approx 14.5°\ \text{west of north}, \qquad v_{PG} \approx 194\ \mathrm{km/h}`,
            interpret: 'The pilot “crabs” into the wind and accepts a lower ground speed.',
            check: r`$\sqrt{200^2 - 50^2} = 193.6$ ✓.`,
          },
        },
      ],
    },
    {
      id: 'galileo',
      title: 'Galilean relativity',
      blocks: [
        { t: 'p', text: r`If frame A moves at constant velocity relative to frame B, differentiating the velocity rule once more gives $\vec a_{PA} = \vec a_{PB}$: all such observers measure the same acceleration, and so (with the same forces and masses) find the same Newton's laws. A ball dropped in a smoothly moving train falls straight down relative to the train; seen from the platform, it follows a parabola. Both descriptions are correct.` },
        { t: 'callout', kind: 'limits', title: 'Where the simple rule fails', body: [r`At speeds approaching the speed of light, velocities do not simply add: no observer ever measures light moving at other than $c$. The relativistic rule replaces this one (see the optional {l:col-relativity-intro|special relativity} introduction). In accelerating or rotating frames, extra “fictitious” forces appear.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'rel-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:relative-velocity'],
      prompt: r`A train moves at $30\ \mathrm{m/s}$. A passenger walks towards the front at $1.5\ \mathrm{m/s}$ relative to the train. What is the passenger’s speed relative to the ground?`, label: 'v =',
      answer: { value: 31.5, unit: 'm/s' },
      misconceptions: [{ value: 28.5, unit: 'm/s', tag: 'sign', message: 'Walking towards the FRONT adds to the train’s velocity.' }],
      hints: { concept: 'v_PG = v_PT + v_TG.', relation: '1.5 + 30', partial: 'Same direction.', solution: '31.5 m/s' },
    },
    {
      id: 'rel-p2', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:relative-velocity'],
      prompt: r`A boat heads straight across a $120\ \mathrm{m}$ wide river at $4.0\ \mathrm{m/s}$ relative to the water. The current flows at $3.0\ \mathrm{m/s}$.`,
      steps: [
        { id: 's1', prompt: 'Crossing time.', label: 't =', answer: { value: 30, unit: 's' }, errorIfWrong: 'model', misconceptions: [{ value: 24, unit: 's', tag: 'model', message: 'Only the across-component (4.0 m/s) carries the boat across.' }] },
        { id: 's2', prompt: 'Distance carried downstream.', label: 'd =', answer: { value: 90, unit: 'm' }, errorIfWrong: 'arithmetic', misconceptions: [] },
      ],
      hints: { concept: 'Components are independent.', relation: r`$t = 120/4.0$; $d = 3.0\,t$`, partial: 't = 30 s', solution: '30 s; 90 m downstream' },
    },
    {
      id: 'rel-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:relative-velocity'],
      prompt: 'Rain falls vertically. To a person running forwards, the rain appears to:',
      options: [
        { id: 'a', text: 'come towards them at a slant from in front', correct: true, explain: 'v_rain,person = v_rain,ground − v_person,ground has a backward horizontal component.' },
        { id: 'b', text: 'fall vertically', correct: false, explain: 'Only for a stationary observer.' },
        { id: 'c', text: 'come from behind', correct: false, explain: 'The relative velocity points backwards, so it appears to come from in front.' },
        { id: 'd', text: 'fall more slowly', correct: false, explain: 'The vertical component is unchanged.' },
      ],
      hints: { concept: 'Subtract your own velocity.', relation: r`$\vec v_{RP} = \vec v_{RG} - \vec v_{PG}$`, partial: 'A backward horizontal part.', solution: 'Slanting from in front.' },
    },
    {
      id: 'rel-p4', kind: 'param', format: 'numerical', difficulty: 1, skills: ['phys:relative-velocity'],
      prompt: 'Closing speed of two vehicles (numbers change each time).', label: 'v =',
      params: { a: { min: 40, max: 120, step: 10 }, b: { min: 30, max: 110, step: 10 } },
      generate: ({ a, b }) => ({
        prompt: r`Two cars approach each other head-on, at $${a}\ \mathrm{km/h}$ and $${b}\ \mathrm{km/h}$ relative to the road. What is the speed of one relative to the other?`,
        answer: { value: (a + b) / 3.6, unit: 'm/s' },
        misconceptions: [{ value: Math.abs(a - b) / 3.6, unit: 'm/s', tag: 'sign', message: 'Opposite directions: the speeds add.' }],
        hints: { concept: 'v_AB = v_AG − v_BG with opposite signs.', relation: `${a} + ${b} km/h`, partial: 'Convert to m/s if you like.', solution: `${a + b} km/h = ${((a + b) / 3.6).toFixed(1)} m/s` },
        valid: a > 0 && b > 0,
      }),
      hints: { concept: 'Relative velocity.', relation: 'Opposite directions add.', partial: 'Sum.', solution: 'a + b' },
    },
    {
      id: 'rel-p5', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:relative-velocity'],
      prompt: r`A swimmer can swim at $1.5\ \mathrm{m/s}$ relative to the water; the river flows at $1.0\ \mathrm{m/s}$. At what angle upstream of straight across must she head to land directly opposite?`, label: 'φ =',
      answer: { value: 41.81, unit: '°' },
      misconceptions: [{ value: 33.69, unit: '°', tag: 'model', message: 'That is tan⁻¹(1/1.5). The condition is 1.5 sin φ = 1.0.' }],
      hints: { concept: 'Her upstream component must cancel the current.', relation: r`$1.5\sin\varphi = 1.0$`, partial: r`$\sin\varphi = 0.667$`, solution: '41.8° upstream' },
    },
    {
      id: 'rel-p6', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:galilean-relativity'],
      prompt: 'A ball is dropped inside a train moving at constant velocity. Compared with an observer on the platform, the passenger measures:',
      options: [
        { id: 'a', text: 'the same acceleration but a different path', correct: true, explain: 'Straight down in the train; a parabola from the platform; a = g in both.' },
        { id: 'b', text: 'the same path and the same velocity', correct: false, explain: 'The horizontal velocity differs by the train’s velocity.' },
        { id: 'c', text: 'a smaller acceleration', correct: false, explain: 'Constant relative velocity does not change accelerations.' },
        { id: 'd', text: 'that the ball falls backwards', correct: false, explain: 'It falls straight down in the train (no drag).' },
      ],
      hints: { concept: 'Differentiate v_PG = v_PT + v_TG.', relation: 'v_TG constant.', partial: 'a_PG = a_PT.', solution: 'Same acceleration, different path.' },
    },
  ],
  review: {
    points: [
      'Every velocity is relative to a frame; write subscripts: v_PG = v_PA + v_AG, v_AB = −v_BA.',
      'Crossing problems: components are independent; to land opposite, cancel the drift with a heading.',
      'Frames moving at constant velocity measure the same accelerations (Galilean relativity).',
      'The simple rule fails near the speed of light and needs fictitious forces in accelerating frames.',
    ],
  },
  connections: [
    { id: 'col-projectiles', relation: 'foundation', note: 'Vector kinematics.' },
    { id: 'hs-scalars-vectors', relation: 'foundation', note: 'Adding velocities head to tail.' },
    { id: 'col-relativity-intro', relation: 'extension', note: 'Planned: what replaces velocity addition at high speeds.' },
  ],
  sources: [
    { source: 'osx-up1', locator: 'Chapter 4 “Motion in Two and Three Dimensions”, section 4.5 “Relative Motion in One and Two Dimensions”', usedFor: 'Frames, relative position and velocity, Galilean relativity.' },
  ],
  glossary: ['reference-frame', 'relative-velocity', 'vector'],
  formulas: ['f-relative-velocity'],
};
