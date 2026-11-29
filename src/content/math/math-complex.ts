import type { MathUnit } from '../types';

const r = String.raw;

export const mathComplex: MathUnit = {
  kind: 'math',
  id: 'math-complex',
  version: 1,
  module: 'math-m6',
  title: 'Complex numbers for AC',
  bgTitle: 'Комплексни числа за променлив ток',
  status: 'learner-ready',
  summary: 'Complex numbers in rectangular (a + jb) and polar (r∠θ) form, the complex plane, converting between forms, and adding, multiplying and dividing them — the arithmetic that turns AC phasors into ordinary algebra. Electrical engineers write j for √−1 because i is taken by current.',
  minutes: 45,
  objectives: [
    'Explain j (j² = −1) and plot a complex number a + jb on the complex plane.',
    'Convert between rectangular form a + jb and polar form r∠θ, taking care with the quadrant.',
    'Add and subtract in rectangular form; multiply and divide in polar form; explain multiplication by j as a 90° rotation.',
  ],
  prerequisites: { required: ['math-trig', 'math-vectors'], optional: ['math-sine', 'math-quadratics'] },
  sections: [
    {
      id: 'idea',
      title: 'Numbers with a direction',
      blocks: [
        { t: 'p', text: r`An AC voltage or current has a size (its RMS value) and a phase. We have drawn these as phasors — arrows — and added them like vectors. Complex numbers do the same job with algebra. Define $j$ by $j^2 = -1$. A complex number $z = a + jb$ has a **real part** $a$ and an **imaginary part** $b$, and can be drawn as the point $(a, b)$ — or the arrow to it — on the **complex plane**. (Mathematicians write $i$; electrical engineers use $j$, because $i$ denotes current.)` },
        { t: 'figure', figure: { fig: 'complex-plane', props: { re: 3, im: 4 }, caption: 'The number 3 + j4 on the complex plane: modulus 5, argument 53.1°.', alt: 'Complex plane with horizontal real axis and vertical imaginary axis. An arrow from the origin to the point (3, 4), labelled 3 + j4, length 5, angle 53.1° from the real axis.' } },
        { t: 'eq', tex: r`z = a + jb = r\angle\theta, \quad r = |z| = \sqrt{a^2 + b^2}, \quad \tan\theta = \frac{b}{a}; \qquad a = r\cos\theta,\ \ b = r\sin\theta`, kind: 'definition', formula: 'f-complex', conditions: 'θ is measured from the positive real axis, anticlockwise positive. arctan(b/a) gives the right angle only when a > 0; otherwise add or subtract 180° according to the quadrant (draw a sketch).' },
        { t: 'example', example: {
          title: 'Worked example 1 — converting between forms',
          situation: r`Write $3 + j4$ in polar form, and $10\angle{-30^\circ}$ in rectangular form.`,
          known: [r`$a = 3$, $b = 4$`, r`$r = 10$, $\theta = -30^\circ$`],
          unknown: r`$r$, $\theta$; $a$, $b$`,
          model: 'Right-triangle relations on the complex plane.',
          relations: [r`r = \sqrt{a^2 + b^2},\ \ \theta = \arctan(b/a)`, r`a = r\cos\theta,\ \ b = r\sin\theta`],
          substitute: [r`r = \sqrt{9 + 16} = 5,\quad \theta = \arctan(4/3) \approx 53.1^\circ`, r`a = 10\cos(-30^\circ) \approx 8.66,\quad b = 10\sin(-30^\circ) = -5`],
          result: r`3 + j4 = 5\angle 53.1^\circ, \qquad 10\angle{-30^\circ} = 8.66 - j5`,
          interpret: 'The same number, described by its components or by its length and direction — exactly like a vector, or a phasor.',
          check: r`$8.66^2 + 5^2 \approx 100 = 10^2$ ✓.`,
          commonMistakes: ['Using arctan(b/a) when a < 0: −3 + j4 is at 126.9°, not −53.1°.', 'Calculator in radian mode.'],
        } },
      ],
    },
    {
      id: 'operations',
      title: 'Arithmetic',
      blocks: [
        { t: 'p', text: r`**Add and subtract** in rectangular form, part by part: $(3 + j4) + (1 - j2) = 4 + j2$ — the same as adding vectors. **Multiply and divide** in polar form: multiply (or divide) the moduli and add (or subtract) the angles: $(2\angle 30^\circ)(3\angle 40^\circ) = 6\angle 70^\circ$. In particular $j = 1\angle 90^\circ$, so **multiplying by $j$ turns a phasor 90° anticlockwise** without changing its length, and dividing by $j$ turns it 90° clockwise ($1/j = -j$). The **conjugate** of $a + jb$ is $a - jb$ (same modulus, opposite angle); it appears in AC power.` },
        { t: 'eq', tex: r`(r_1\angle\theta_1)(r_2\angle\theta_2) = r_1r_2\angle(\theta_1 + \theta_2), \qquad \frac{r_1\angle\theta_1}{r_2\angle\theta_2} = \frac{r_1}{r_2}\angle(\theta_1 - \theta_2)`, kind: 'identity', formula: 'f-complex', conditions: 'Polar form; for addition convert to rectangular first.' },
        { t: 'example', example: {
          title: 'Worked example 2 — Ohm’s law with complex numbers',
          style: 'faded',
          situation: r`A voltage $230\angle 0^\circ$ V drives a current through an impedance $Z = 10 + j31.4\ \Omega$. Find the current.`,
          known: [r`$V = 230\angle 0^\circ\ \mathrm{V}$`, r`$Z = 10 + j31.4\ \Omega$`],
          unknown: r`$I = V/Z$`,
          model: 'Convert Z to polar, then divide.',
          relations: [r`|Z| = \sqrt{10^2 + 31.4^2},\ \ \theta_Z = \arctan(31.4/10)`, r`I = \frac{230\angle 0^\circ}{|Z|\angle\theta_Z}`],
          substitute: [r`Z \approx 32.95\angle 72.3^\circ\ \Omega`, r`I = \frac{230}{32.95}\angle(0^\circ - 72.3^\circ)`],
          result: r`I \approx 6.98\angle{-72.3^\circ}\ \mathrm{A}`,
          interpret: 'The size (6.98 A) and the phase (the current lags the voltage by 72.3°) come out of one division. The impedance lessons use exactly this.',
          check: r`$|I||Z| = 6.98 \times 32.95 \approx 230$ ✓.`,
        } },
      ],
    },
  ],
  practice: [
    { id: 'cx-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['math:math-complex'], prompt: r`What is the modulus $|6 + j8|$?`, label: '|z| =', answer: { value: 10, unit: '' }, misconceptions: [{ value: 14, tag: 'algebra', message: 'The parts are at right angles: use √(6² + 8²), not 6 + 8.' }],
      hints: { concept: 'Pythagoras on the complex plane.', relation: r`$|z| = \sqrt{a^2 + b^2}$`, partial: r`$\sqrt{36 + 64}$`, solution: '10' } },
    { id: 'cx-p2', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['math:math-complex'], prompt: r`What is the argument (angle) of $-1 + j1$, in degrees?`, label: 'θ =', answer: { value: 135, unit: '°' }, misconceptions: [{ value: -45, unit: '°', tag: 'algebra', message: 'arctan(−1) = −45° points into the 4th quadrant; −1 + j1 is in the 2nd quadrant: add 180°.' }],
      hints: { concept: 'Sketch it: which quadrant?', relation: r`$\arctan(b/a)$, then correct for the quadrant`, partial: 'Second quadrant: 180° − 45°.', solution: '135°' } },
    { id: 'cx-p3', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['math:math-complex'], prompt: r`What is the real part of $20\angle 60^\circ$?`, label: 'a =', answer: { value: 10, unit: '' }, misconceptions: [{ value: 17.32, tag: 'algebra', message: 'That is the imaginary part (20 sin 60°). The real part is 20 cos 60°.' }],
      hints: { concept: 'Real part = r cos θ.', relation: r`$a = 20\cos 60^\circ$`, partial: r`$20 \times 0.5$`, solution: '10' } },
    { id: 'cx-p4', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['math:math-complex'], prompt: r`Multiply $(2\angle 30^\circ)(3\angle 40^\circ)$ and write the result in rectangular form.`, steps: [
      { id: 's1', prompt: 'Modulus of the product', label: 'r =', answer: { value: 6, unit: '', requireUnit: false }, errorIfWrong: 'algebra', misconceptions: [{ value: 5, tag: 'algebra', message: 'Multiply the moduli: 2 × 3.' }] },
      { id: 's2', prompt: 'Angle of the product (degrees)', label: 'θ =', answer: { value: 70, unit: '°', requireUnit: false }, errorIfWrong: 'algebra', misconceptions: [{ value: 1200, unit: '°', tag: 'algebra', message: 'ADD the angles when multiplying.' }] },
      { id: 's3', prompt: 'Real part of the product', label: 'a =', answer: { value: 2.0521, unit: '', requireUnit: false }, errorIfWrong: 'arithmetic' },
    ], hints: { concept: 'Multiply in polar form.', relation: r`$r_1r_2\angle(\theta_1 + \theta_2)$`, partial: r`$6\angle 70^\circ$; $a = 6\cos 70^\circ$`, solution: '6; 70°; ≈ 2.05 (and b ≈ 5.64)' } },
    { id: 'cx-p5', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['math:math-complex'], prompt: 'What does multiplying a complex number by j do to it on the complex plane?', options: [
      { id: 'a', text: 'Turns it 90° anticlockwise without changing its length', correct: true, explain: 'j = 1∠90°.' },
      { id: 'b', text: 'Turns it 180°', correct: false, explain: 'That is multiplying by j² = −1.' },
      { id: 'c', text: 'Makes it purely imaginary', correct: false, explain: 'Only for real numbers; in general it rotates.' },
      { id: 'd', text: 'Doubles its length', correct: false, explain: '|j| = 1.' },
    ], hints: { concept: 'Write j in polar form.', relation: 'j = 1∠90°.', partial: 'Multiply: add 90°, multiply length by 1.', solution: 'Rotate 90°.' } },
    { id: 'cx-p6', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['math:math-complex'], prompt: r`Add $(3 + j4) + (1 - j2)$ and give the modulus of the result.`, label: '|z| =', answer: { value: 4.4721, unit: '' }, misconceptions: [{ value: 7.236, tag: 'algebra', message: 'Add the complex numbers first (4 + j2), then take the modulus — moduli do not simply add.' }],
      hints: { concept: 'Add part by part.', relation: r`$4 + j2$`, partial: r`$\sqrt{16 + 4}$`, solution: '≈ 4.47' } },
  ],
  readiness: [
    { id: 'cx-r1', kind: 'numeric', difficulty: 1, skills: ['math:math-complex'], prompt: r`What is $|-5 + j12|$?`, label: '|z| =', answer: { value: 13, unit: '' }, hints: { concept: '', relation: '', partial: '', solution: '13' } },
    { id: 'cx-r2', kind: 'numeric', difficulty: 1, skills: ['math:math-complex'], prompt: r`What is the argument of $j5$ (that is, $0 + j5$), in degrees?`, label: 'θ =', answer: { value: 90, unit: '°' }, hints: { concept: '', relation: '', partial: '', solution: '90°' } },
    { id: 'cx-r3', kind: 'numeric', difficulty: 2, skills: ['math:math-complex'], prompt: r`What is the modulus of $\dfrac{12\angle 50^\circ}{4\angle 20^\circ}$?`, label: '|z| =', answer: { value: 3, unit: '' }, hints: { concept: '', relation: '', partial: '', solution: '3 (angle 30°)' } },
  ],
  usedBy: ['el-phasors', 'col-ac-circuits'],
  sources: [
    { source: 'osx-algtrig2e', locator: 'Chapter 2 “Equations and Inequalities”, section 2.4 “Complex Numbers”; Chapter 10 “Further Applications of Trigonometry”, section 10.5 “Polar Form of Complex Numbers”', usedFor: 'Complex arithmetic, complex plane, polar form, products and quotients in polar form.' },
  ],
  glossary: ['complex-number', 'phasor'],
};
