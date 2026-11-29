import type { Lesson } from '../types';

const r = String.raw;
const K = 8.99e9;
const fmt = (x: number, d = 3) => Number(x.toPrecision(d)).toString();

export const colElectricField: Lesson = {
  kind: 'lesson',
  id: 'col-electric-field',
  version: 1,
  track: 'col',
  module: 'col-m9',
  title: 'Electric fields',
  bgTitle: 'Електрично поле',
  status: 'learner-ready',
  summary: 'Coulomb’s law in vector form; the electric field as force per unit charge; superposition of point-charge fields; fields of a line and a sheet of charge; field lines, dipoles and Gauss’s law.',
  minutes: 55,
  objectives: [
    'Write Coulomb’s law and the field of a point charge as vectors, and add fields by superposition.',
    'Find points where the field vanishes and the field on the axis of a pair of charges.',
    'Use the results E = 2kλ/r for a long line and E = σ/(2ε₀) for a large sheet of charge.',
    'State Gauss’s law and explain how symmetry lets it give fields quickly.',
  ],
  prerequisites: { required: ['hs-charge-field', 'col-vectors'], optional: ['col-gravitation'] },
  math: [
    { skill: 'Vector components and addition', why: 'Fields from several charges add as vectors.', unit: 'math-vectors' },
    { skill: 'Inverse-square relations', why: 'E ∝ 1/r² for a point charge.', unit: 'math-proportionality' },
  ],
  opening: {
    question: 'A charge feels a force from another charge across empty space, with nothing touching. Is it more useful to say that the first charge acts on the second at a distance — or that it changes the space around it, and the second charge responds to what is at its own location?',
    body: [
      r`**School-level foundation.** {l:hs-charge-field|Charge and electric field} introduced Coulomb’s law $F = kq_1q_2/r^2$ and the field $E = F/q$ in one dimension. **What this lesson adds:** fields as vectors that add, fields of extended charge distributions, and Gauss’s law — the language used for everything that follows in electromagnetism.`,
      r`The field picture is not just bookkeeping. Fields carry energy and, as Maxwell showed, waves: light is a travelling electric and magnetic field.`,
    ],
  },
  sections: [
    {
      id: 'field',
      title: 'The field of point charges',
      blocks: [
        { t: 'p', text: r`{g:coulombs-law|Coulomb’s law} gives the force of charge $q_1$ on charge $q_2$ along the line between them. Dividing by the test charge gives the {g:electric-field|electric field}, a vector defined at every point in space:` },
        { t: 'eq', tex: r`\vec F_{12} = \frac{k q_1 q_2}{r^2}\,\hat r_{12}, \qquad \vec E = \frac{\vec F}{q_0} = \frac{kq}{r^2}\,\hat r, \qquad \vec E_{\text{total}} = \sum_i \frac{kq_i}{r_i^2}\,\hat r_i`, kind: 'law', formula: 'f-field-superposition', symbols: [{ s: 'k', name: 'Coulomb constant 1/(4πε₀) = 8.99 × 10⁹', unit: '\\mathrm{N\\,m^2/C^2}' }, { s: '\\hat r', name: 'unit vector from the source charge to the field point', unit: '1' }, { s: '\\vec E', name: 'electric field', unit: '\\mathrm{N/C = V/m}' }], conditions: 'Point charges at rest (electrostatics) in vacuum; in air the values are almost identical. The field points away from positive and towards negative charges.' },
        { t: 'p', text: r`The superposition principle — each charge contributes its own field, unaffected by the others — is an experimental fact. It turns every electrostatics problem into vector addition: find each contribution’s magnitude and direction, resolve into components, add.` },
        { t: 'figure', figure: { fig: 'dipole-field', caption: 'Field directions around an electric dipole, computed by superposition.', alt: 'A positive charge on the left and an equal negative charge on the right, with a grid of equal-length arrows showing the field direction: away from +, towards −, straight across between them and curving round outside.' } },
        { t: 'interactive', id: 'field-map-lab', props: { mode: 'field' }, intro: 'Predict first. Then move the probe: where between two equal positive charges is the field zero? Where is it largest for +2 µC and −2 µC?' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — field midway between opposite charges',
            situation: r`Charges $+2.0\ \mu\mathrm{C}$ and $-2.0\ \mu\mathrm{C}$ are $0.10\ \mathrm{m}$ apart. Find the field at the midpoint.`,
            known: [r`$q = 2.0 \times 10^{-6}\ \mathrm{C}$`, r`$r = 0.050\ \mathrm{m}$ from each charge`],
            unknown: r`$\vec E$ at the midpoint`,
            model: 'Point charges in air; superposition.',
            relations: [r`E_1 = E_2 = \frac{kq}{r^2}`, r`\text{both point from } + \text{ towards } -\ \Rightarrow\ E = E_1 + E_2`],
            substitute: [r`E_1 = \frac{8.99 \times 10^9 \times 2.0 \times 10^{-6}}{0.050^2} = 7.19 \times 10^6\ \mathrm{N/C}`],
            result: r`E = 1.44 \times 10^7\ \mathrm{N/C}, \text{ directed towards the negative charge}`,
            interpret: 'The two fields reinforce: away from the + charge is the same direction as towards the − charge. A 1 nC test charge there would feel 0.014 N.',
            check: r`For two equal positive charges the same calculation gives zero, by symmetry ✓.`,
            commonMistakes: ['Adding magnitudes without checking directions (or always subtracting).', 'Using the full separation 0.10 m instead of the distance from each charge.'],
          },
        },
        {
          t: 'example', example: {
            title: 'Worked example 2 — where is the field zero?',
            style: 'faded',
            situation: r`Charges $+4.0\ \mu\mathrm{C}$ and $+1.0\ \mu\mathrm{C}$ are $0.30\ \mathrm{m}$ apart. Where on the line between them is the field zero?`,
            known: [r`$q_1 = 4q_2$`, r`$d = 0.30\ \mathrm{m}$`],
            unknown: r`distance $x$ from the larger charge`,
            model: 'Between two like charges the fields point in opposite directions, so they can cancel.',
            relations: [r`\frac{k(4q)}{x^2} = \frac{kq}{(d - x)^2}`, r`\Rightarrow\ 2(d - x) = x`],
            rearrange: [r`x = \tfrac{2}{3}d`],
            substitute: [r`x = \tfrac23 \times 0.30\ \mathrm{m}`],
            result: r`x = 0.20\ \mathrm{m} \text{ from the } 4\ \mu\mathrm{C} \text{ charge}`,
            interpret: 'The zero lies closer to the smaller charge, so that its weaker charge is compensated by a shorter distance.',
            check: r`At 0.20 m: $4/0.04 = 100$ and $1/0.01 = 100$ (in units of kq) ✓.`,
          },
        },
      ],
    },
    {
      id: 'distributions',
      title: 'Continuous charge and Gauss’s law',
      blocks: [
        { t: 'p', text: r`For charge spread along a line, over a surface or through a volume, the sum becomes an integral, $\vec E = \int k\,dq\,\hat r/r^2$. Two results are used constantly:` },
        { t: 'eq', tex: r`E_{\text{line}} = \frac{2k\lambda}{r} = \frac{\lambda}{2\pi\varepsilon_0 r}, \qquad E_{\text{sheet}} = \frac{\sigma}{2\varepsilon_0}`, kind: 'consequence', formula: 'f-field-superposition', symbols: [{ s: '\\lambda', name: 'charge per unit length', unit: '\\mathrm{C/m}' }, { s: '\\sigma', name: 'charge per unit area', unit: '\\mathrm{C/m^2}' }, { s: '\\varepsilon_0', name: 'permittivity of free space 8.854 × 10⁻¹²', unit: '\\mathrm{F/m}' }], conditions: 'An infinitely long straight line and an infinite flat sheet; good approximations close to a long wire or a large plate. The sheet field does not depend on distance.' },
        { t: 'p', text: r`Both follow most quickly from {g:gauss-law|Gauss’s law}. The electric flux $\Phi_E = \oint \vec E\cdot d\vec A$ through any closed surface counts the field lines leaving it, and is fixed by the charge inside:` },
        { t: 'eq', tex: r`\oint \vec E \cdot d\vec A = \frac{Q_{\text{enc}}}{\varepsilon_0}`, kind: 'law', formula: 'f-gauss', symbols: [{ s: 'Q_{\\text{enc}}', name: 'net charge enclosed by the surface', unit: '\\mathrm{C}' }], conditions: 'Always true (it is one of Maxwell’s equations), but useful for finding E only when symmetry makes E constant over the surface: spheres, long cylinders, large planes.' },
        { t: 'p', text: r`For a sphere of radius $r$ round a point charge, $E \cdot 4\pi r^2 = q/\varepsilon_0$ gives back Coulomb’s law. For a cylinder of length $\ell$ round a line, $E \cdot 2\pi r\ell = \lambda\ell/\varepsilon_0$. For a pillbox through a sheet, $2EA = \sigma A/\varepsilon_0$. Gauss’s law also shows that in electrostatic equilibrium the field inside a conductor is zero and any excess charge sits on its surface — the reason a metal enclosure screens what is inside.` },
        { t: 'callout', kind: 'limits', title: 'Field lines', body: [r`{g:electric-dipole|Dipoles} and field-line sketches are pictures of the same vector field: lines start on positive and end on negative charges, never cross, and crowd together where the field is strong. The number of lines through a surface is the flux.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'ef-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:point-field'],
      prompt: r`What is the magnitude of the electric field $0.30\ \mathrm{m}$ from a $3.0\ \mu\mathrm{C}$ point charge?`, label: 'E =',
      answer: { value: 2.997e5, unit: 'N/C' },
      misconceptions: [{ value: 89900, unit: 'N/C', tag: 'model', message: 'The field falls as 1/r², not 1/r: square the distance.' }],
      hints: { concept: 'E = kq/r².', relation: r`$8.99 \times 10^9 \times 3.0 \times 10^{-6} / 0.30^2$`, partial: r`$0.30^2 = 0.090$`, solution: r`$3.0 \times 10^5$ N/C` },
    },
    {
      id: 'ef-p2', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:superposition'],
      prompt: 'Two equal positive charges are fixed a short distance apart. What is the electric field at the midpoint between them?',
      options: [
        { id: 'a', text: 'Zero', correct: true, explain: 'The two fields are equal in size and opposite in direction.' },
        { id: 'b', text: 'Twice the field of one charge', correct: false, explain: 'That happens for opposite charges, whose fields point the same way at the midpoint.' },
        { id: 'c', text: 'Perpendicular to the line joining them', correct: false, explain: 'Off the line it would have a perpendicular component, but at the midpoint both fields lie along the line and cancel.' },
        { id: 'd', text: 'It cannot be determined without knowing the separation', correct: false, explain: 'Symmetry gives zero whatever the separation.' },
      ],
      hints: { concept: 'Add the fields as vectors.', relation: 'Each points away from its own charge.', partial: 'Same size, opposite directions.', solution: 'Zero.' },
    },
    {
      id: 'ef-p3', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:line-charge'],
      prompt: r`A long straight wire carries a uniform charge of $2.0\ \mathrm{nC/m}$. What is the field $5.0\ \mathrm{cm}$ from it?`, label: 'E =',
      answer: { value: 719.2, unit: 'N/C' },
      misconceptions: [{ value: 359.6, unit: 'N/C', tag: 'algebra', message: 'The line-charge field is 2kλ/r: you dropped the factor 2.' }, { value: 7192, unit: 'N/C', tag: 'model', message: 'A line charge gives E ∝ 1/r, not 1/r².' }],
      hints: { concept: 'E = 2kλ/r for a long line.', relation: r`$2 \times 8.99 \times 10^9 \times 2.0 \times 10^{-9} / 0.050$`, partial: r`$2k\lambda = 35.96$ N·m/C`, solution: '719 N/C' },
    },
    {
      id: 'ef-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:superposition'],
      prompt: 'Field midway between opposite charges (numbers change each time).', label: 'E =',
      params: { q: { min: 1, max: 5, step: 0.5 }, d: { min: 4, max: 20, step: 2 } },
      generate: ({ q, d }) => {
        const E = (8 * K * q * 1e-6) / (d / 100) ** 2;
        return {
          prompt: r`Charges $+${q}\ \mu\mathrm{C}$ and $-${q}\ \mu\mathrm{C}$ are $${d}\ \mathrm{cm}$ apart. What is the magnitude of the field at the midpoint?`,
          answer: { value: E, unit: 'N/C' },
          misconceptions: [{ value: E / 2, unit: 'N/C', tag: 'model', message: 'Both charges contribute, and their fields point the same way at the midpoint: add them.' }, { value: E / 4, unit: 'N/C', tag: 'algebra', message: 'Use the distance from each charge to the midpoint (half the separation).' }],
          hints: { concept: 'Each charge gives kq/(d/2)², both towards the negative charge.', relation: r`$E = 2 \times \frac{kq}{(d/2)^2}$`, partial: `One charge: ${fmt(E / 2)} N/C`, solution: `${fmt(E)} N/C` },
          valid: true,
        };
      },
      hints: { concept: 'Superpose two point-charge fields.', relation: 'E = 8kq/d².', partial: 'Distance d/2 from each.', solution: '8kq/d²' },
    },
    {
      id: 'ef-p5', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:field-force'],
      prompt: r`An electron ($q = -1.602 \times 10^{-19}\ \mathrm{C}$, $m = 9.109 \times 10^{-31}\ \mathrm{kg}$) is in a uniform field of $5000\ \mathrm{N/C}$.`,
      steps: [
        { id: 's1', prompt: 'Magnitude of the force on it.', label: 'F =', answer: { value: 8.01e-16, unit: 'N' }, errorIfWrong: 'arithmetic', misconceptions: [] },
        { id: 's2', prompt: 'Magnitude of its acceleration.', label: 'a =', answer: { value: 8.794e14, unit: 'm/s^2' }, errorIfWrong: 'arithmetic', misconceptions: [] },
      ],
      hints: { concept: 'F = |q|E; a = F/m. The force on an electron is opposite to the field.', relation: r`$1.602 \times 10^{-19} \times 5000$`, partial: r`$F = 8.0 \times 10^{-16}$ N`, solution: r`$8.0 \times 10^{-16}$ N; $8.8 \times 10^{14}$ m/s²` },
    },
    {
      id: 'ef-p6', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:gauss'],
      prompt: r`A large flat sheet of insulating material carries a uniform charge density of $2.0\ \mu\mathrm{C/m^2}$. What is the field near it (away from the edges)?`, label: 'E =',
      answer: { value: 1.1294e5, unit: 'N/C' },
      misconceptions: [{ value: 2.2588e5, unit: 'N/C', tag: 'model', message: 'σ/ε₀ is the field just outside a conductor’s surface. A free sheet sends half its flux each way: σ/(2ε₀).' }],
      hints: { concept: 'Gauss’s law with a pillbox: 2EA = σA/ε₀.', relation: r`$E = \sigma/(2\varepsilon_0)$`, partial: r`$2.0 \times 10^{-6} / (2 \times 8.854 \times 10^{-12})$`, solution: r`$1.13 \times 10^5$ N/C` },
    },
    {
      id: 'ef-p7', kind: 'open', format: 'explanation', difficulty: 2, skills: ['phys:gauss'],
      prompt: 'Explain, using Gauss’s law, why the electric field inside a closed metal box is zero even when the box sits in a strong external field. What does this imply for sensitive electronics?',
      rubric: ['In equilibrium the free charges in a conductor move until the field in the metal is zero.', 'A Gaussian surface inside the metal therefore has zero flux and encloses no net charge: excess charge sits on the outer surface.', 'With no charge inside the cavity, the field there is zero.', 'Application: metal enclosures (Faraday cages) screen circuits from external electrostatic fields.'],
      modelAnswer: 'Free electrons in the metal rearrange until the field inside the metal vanishes; otherwise they would keep moving. A Gaussian surface drawn within the metal walls then has zero flux, so it encloses no net charge, and any induced charge lies on the outer surface. With no charge in the cavity and the walls at one potential, the field in the cavity is zero. This is why electronics are housed in earthed metal cases and why a car body protects its occupants from static fields.',
      hints: { concept: 'E = 0 in a conductor in equilibrium.', relation: 'Gauss: flux = Q_enc/ε₀.', partial: 'Charge goes to the outer surface.', solution: 'The cavity is shielded.' },
    },
  ],
  review: {
    points: [
      'E = F/q₀; a point charge gives E = kq/r² away from + and towards −.',
      'Fields superpose as vectors: resolve into components and add.',
      'Long line: E = 2kλ/r; large sheet: E = σ/(2ε₀), independent of distance.',
      'Gauss’s law ∮E·dA = Q_enc/ε₀; with symmetry it gives E quickly; E = 0 inside a conductor in equilibrium.',
    ],
  },
  connections: [
    { id: 'hs-charge-field', relation: 'foundation', note: 'Coulomb’s law and the field idea in one dimension.' },
    { id: 'col-gravitation', relation: 'parallel', note: 'The same inverse-square mathematics, with mass instead of charge and attraction only.' },
    { id: 'col-potential', relation: 'extension', note: 'The scalar potential, from which E follows by differentiation.' },
    { id: 'col-capacitance', relation: 'application', note: 'The field between charged plates.' },
  ],
  sources: [
    { source: 'osx-up2', locator: 'Chapter 5 “Electric Charges and Fields”, sections 5.3 “Coulomb’s Law”, 5.4 “Electric Field”, 5.5 “Calculating Electric Fields of Charge Distributions”, 5.6 “Electric Field Lines” and 5.7 “Electric Dipoles”', usedFor: 'Vector Coulomb law, superposition, fields of line and sheet charges, field lines and dipoles.' },
    { source: 'osx-up2', locator: 'Chapter 6 “Gauss’s Law”, sections 6.1 “Electric Flux”, 6.2 “Explaining Gauss’s Law”, 6.3 “Applying Gauss’s Law” and 6.4 “Conductors in Electrostatic Equilibrium”', usedFor: 'Flux, Gauss’s law, symmetric charge distributions, conductors.' },
  ],
  glossary: ['electric-field', 'coulombs-law', 'gauss-law', 'electric-dipole'],
  formulas: ['f-field-superposition', 'f-gauss'],
};

export const colPotential: Lesson = {
  kind: 'lesson',
  id: 'col-potential',
  version: 1,
  track: 'col',
  module: 'col-m9',
  title: 'Electric potential',
  bgTitle: 'Електричен потенциал',
  status: 'learner-ready',
  summary: 'Electric potential energy and potential as energy per unit charge; the potential of point charges as a scalar sum; the electronvolt; finding the field from the potential, E = −dV/dx; equipotential surfaces.',
  minutes: 50,
  objectives: [
    'Relate potential difference to work: W = qΔV, and use the electronvolt.',
    'Calculate the potential of point charges as a signed scalar sum V = Σkqᵢ/rᵢ.',
    'Find the field from the potential (E = −dV/dx) and the potential from the field (ΔV = −∫E·dl).',
    'Describe equipotential surfaces and why conductors are equipotentials.',
  ],
  prerequisites: { required: ['col-electric-field', 'math-integrals'], optional: ['col-potential-energy'] },
  math: [
    { skill: 'Integrals of 1/r²', why: 'V = kq/r from integrating the field.', unit: 'math-integrals' },
    { skill: 'Derivatives', why: 'E = −dV/dx.', unit: 'math-derivatives' },
  ],
  opening: {
    question: 'A battery is labelled 1.5 V, a power line 400 kV, and a bird can stand on that line unharmed. What exactly is a volt measuring, and why does the bird not care?',
    body: [
      r`**School-level foundation.** {l:hs-electrical-quantities|Electrical quantities} defined voltage as energy transferred per unit charge, and {l:col-potential-energy|Potential energy} linked a conservative force to the slope of its potential energy. **What this lesson adds:** the electric potential as a field of its own — a single number at every point — and the calculus that connects it to the electric field.`,
      r`Only differences in potential matter physically. The bird’s two feet are at almost the same potential, however high that potential is relative to the ground.`,
    ],
  },
  sections: [
    {
      id: 'potential',
      title: 'Potential energy and potential',
      blocks: [
        { t: 'p', text: r`The electrostatic force is conservative, so it has a potential energy. Dividing by the charge gives the {g:electric-potential|electric potential} $V$, energy per unit charge, measured in volts (J/C). For a point charge, with $V = 0$ far away:` },
        { t: 'eq', tex: r`\Delta U = q\,\Delta V, \qquad V = \frac{kq}{r}, \qquad V_{\text{total}} = \sum_i \frac{kq_i}{r_i}, \qquad \Delta V = -\int_a^b \vec E\cdot d\vec l`, kind: 'law', formula: 'f-potential', symbols: [{ s: 'V', name: 'electric potential', unit: '\\mathrm{V = J/C}' }, { s: 'U', name: 'electric potential energy', unit: '\\mathrm{J}' }], conditions: 'Electrostatic fields; the zero of potential is a choice (here at infinity). Potentials add as signed numbers, not vectors.' },
        { t: 'p', text: r`Because $V$ is a scalar, it is often far easier to calculate than $\vec E$: add numbers with signs, then differentiate if the field is needed. A charge $q$ moved through a potential difference $\Delta V$ changes its potential energy by $q\Delta V$; the {g:electronvolt|electronvolt}, $1\ \mathrm{eV} = 1.602 \times 10^{-19}\ \mathrm{J}$, is the energy one electron gains crossing 1 V.` },
        { t: 'figure', figure: { fig: 'potential-profile', caption: 'Potential along the axis of a +q/−q pair.', alt: 'Graph of potential against x for +2 µC at x = 0 and −2 µC at x = 0.10 m: V rises steeply towards +∞ near the positive charge, falls through zero at the midpoint, and plunges towards −∞ near the negative charge. The midpoint is marked V = 0, E ≠ 0.' } },
        { t: 'interactive', id: 'field-map-lab', props: { mode: 'potential' }, intro: 'Predict first. Then compare the potential and the field at the same probe point: can V be zero where E is not? Can E be zero where V is not?' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — potential of two charges',
            situation: r`$+2.0\ \mu\mathrm{C}$ sits at $x = 0$ and $-2.0\ \mu\mathrm{C}$ at $x = 0.10\ \mathrm{m}$. Find the potential at $x = -0.050\ \mathrm{m}$, and the work needed to bring a $+1.0\ \mathrm{nC}$ charge there from the midpoint.`,
            known: [r`$r_1 = 0.050\ \mathrm{m}$`, r`$r_2 = 0.150\ \mathrm{m}$`, r`$V_{\text{mid}} = 0$`],
            unknown: r`$V_P$; $W$`,
            model: 'Point charges; potentials add as signed scalars.',
            relations: [r`V_P = k\left(\frac{q_1}{r_1} + \frac{q_2}{r_2}\right)`, r`W = q\,(V_P - V_{\text{mid}})`],
            substitute: [r`V_P = 8.99 \times 10^9 \times 2.0 \times 10^{-6}\left(\frac{1}{0.050} - \frac{1}{0.150}\right)`],
            result: r`V_P = 2.40 \times 10^5\ \mathrm{V}, \qquad W = 1.0 \times 10^{-9} \times 2.40 \times 10^5 = 2.4 \times 10^{-4}\ \mathrm{J}`,
            interpret: 'Positive work is needed to push a positive charge to higher potential, nearer the + charge.',
            check: r`$V_P > 0$ because P is closer to the positive charge ✓.`,
          },
        },
        {
          t: 'example', example: {
            title: 'Worked example 2 — an electron gun',
            style: 'faded',
            situation: r`An electron starts at rest and is accelerated through a potential difference of $1000\ \mathrm{V}$. Find its kinetic energy and speed.`,
            known: [r`$\Delta V = 1000\ \mathrm{V}$`, r`$e = 1.602 \times 10^{-19}\ \mathrm{C}$`, r`$m_e = 9.109 \times 10^{-31}\ \mathrm{kg}$`],
            unknown: r`$K$, $v$`,
            model: 'Energy conservation; non-relativistic (check afterwards).',
            relations: [r`K = e\,\Delta V`, r`\tfrac12 m v^2 = e\,\Delta V`],
            rearrange: [r`v = \sqrt{\frac{2e\,\Delta V}{m_e}}`],
            substitute: [r`v = \sqrt{\frac{2 \times 1.602 \times 10^{-19} \times 1000}{9.109 \times 10^{-31}}}`],
            result: r`K = 1000\ \mathrm{eV} = 1.60 \times 10^{-16}\ \mathrm{J}, \qquad v = 1.88 \times 10^7\ \mathrm{m/s}`,
            interpret: 'About 6 % of the speed of light; the non-relativistic formula is still accurate to well under 1 %.',
            check: r`Units: $\sqrt{\mathrm{J/kg}} = \mathrm{m/s}$ ✓.`,
          },
        },
      ],
    },
    {
      id: 'gradient',
      title: 'Field from potential; equipotentials',
      blocks: [
        { t: 'p', text: r`Reversing the integral, the field is the negative slope of the potential — it points downhill, from high to low potential:` },
        { t: 'eq', tex: r`E_x = -\frac{dV}{dx} \qquad \left(\vec E = -\nabla V\right), \qquad E = \frac{\Delta V}{d}\ \text{(uniform field)}`, kind: 'consequence', formula: 'f-potential', conditions: 'E_x is the component of the field along x. For a uniform field between parallel plates the magnitude is simply ΔV/d — hence the unit V/m.' },
        { t: 'p', text: r`An {g:equipotential-surface|equipotential surface} joins points of equal potential. No work is done moving a charge along one, so the field is everywhere perpendicular to equipotentials. A conductor in equilibrium is an equipotential, which is why the bird, both feet on the same wire, has no potential difference across it.` },
        { t: 'callout', kind: 'safety', title: 'Potential difference is what drives current', body: [r`Danger depends on the potential difference between two points of contact, not on the potential of either alone. A person touching a live conductor while also in contact with earth bridges the full mains potential difference. Never work on or near live conductors; electrical work requires isolation and proving dead by a qualified person.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'pot-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:point-potential'],
      prompt: r`What is the potential $0.20\ \mathrm{m}$ from a $5.0\ \mathrm{nC}$ point charge (zero at infinity)?`, label: 'V =',
      answer: { value: 224.75, unit: 'V' },
      misconceptions: [{ value: 1123.75, unit: 'V', tag: 'model', message: 'That is kq/r², the field. Potential falls as 1/r.' }],
      hints: { concept: 'V = kq/r.', relation: r`$8.99 \times 10^9 \times 5.0 \times 10^{-9} / 0.20$`, partial: r`$kq = 44.95$ V·m`, solution: '225 V' },
    },
    {
      id: 'pot-p2', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:work-potential'],
      prompt: r`How much work is needed to move a $2.0\ \mu\mathrm{C}$ charge from a point at $0\ \mathrm{V}$ to a point at $+150\ \mathrm{V}$?`, label: 'W =',
      answer: { value: 3e-4, unit: 'J' },
      misconceptions: [{ value: 1.333e-8, unit: 'J', tag: 'algebra', message: 'W = qΔV: multiply, do not divide.' }],
      hints: { concept: 'W = qΔV.', relation: r`$2.0 \times 10^{-6} \times 150$`, partial: 'ΔV = 150 V', solution: r`$3.0 \times 10^{-4}$ J` },
    },
    {
      id: 'pot-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:equipotential'],
      prompt: 'A charge is moved along an equipotential surface. How much work does the electric field do on it?',
      options: [
        { id: 'a', text: 'None', correct: true, explain: 'W = −qΔV and ΔV = 0; equivalently, the field is perpendicular to the path.' },
        { id: 'b', text: 'qV, where V is the potential of the surface', correct: false, explain: 'Work depends on the potential difference, which is zero.' },
        { id: 'c', text: 'It depends on the length of the path', correct: false, explain: 'Not along an equipotential: every step has zero work.' },
        { id: 'd', text: 'qEd, where d is the distance moved', correct: false, explain: 'Only the component of the displacement along E counts, and it is zero.' },
      ],
      hints: { concept: 'W = −qΔV.', relation: 'ΔV = 0 on an equipotential.', partial: 'E ⟂ equipotential.', solution: 'Zero.' },
    },
    {
      id: 'pot-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:electron-gun'],
      prompt: 'Speed of an accelerated electron (numbers change each time).', label: 'v =',
      params: { V: { min: 100, max: 3000, step: 100 } },
      generate: ({ V }) => {
        const v = Math.sqrt((2 * 1.602e-19 * V) / 9.109e-31);
        return {
          prompt: r`An electron starting at rest is accelerated through $${V}\ \mathrm{V}$. What speed does it reach? ($e = 1.602 \times 10^{-19}\ \mathrm{C}$, $m_e = 9.109 \times 10^{-31}\ \mathrm{kg}$)`,
          answer: { value: v, unit: 'm/s' },
          misconceptions: [{ value: v / Math.SQRT2, unit: 'm/s', tag: 'algebra', message: 'Kinetic energy is ½mv², so v = √(2eV/m): keep the 2.' }],
          hints: { concept: 'eV = ½mv².', relation: r`$v = \sqrt{2eV/m_e}$`, partial: `K = ${fmt(1.602e-19 * V)} J`, solution: `${fmt(v)} m/s` },
          valid: true,
        };
      },
      hints: { concept: 'Energy conservation.', relation: 'eV = ½mv².', partial: 'Solve for v.', solution: '√(2eV/m)' },
    },
    {
      id: 'pot-p5', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:uniform-field'],
      prompt: r`Two parallel plates $4.0\ \mathrm{mm}$ apart are connected to a $12\ \mathrm{V}$ battery. What is the field between them?`, label: 'E =',
      answer: { value: 3000, unit: 'V/m' },
      misconceptions: [{ value: 3, unit: 'V/m', tag: 'unit', message: 'Convert 4.0 mm to 0.0040 m.' }, { value: 0.048, unit: 'V/m', tag: 'algebra', message: 'E = V/d, not V × d.' }],
      hints: { concept: 'Uniform field: E = ΔV/d.', relation: r`$12 / 0.0040$`, partial: 'd = 0.0040 m', solution: '3000 V/m' },
    },
    {
      id: 'pot-p6', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:point-potential'],
      prompt: r`$+3.0\ \mu\mathrm{C}$ is at $x = 0$ and $-1.0\ \mu\mathrm{C}$ at $x = 0.20\ \mathrm{m}$. Point P is at $x = 0.10\ \mathrm{m}$.`,
      steps: [
        { id: 's1', prompt: 'Potential at P.', label: 'V =', answer: { value: 1.798e5, unit: 'V' }, errorIfWrong: 'sign', misconceptions: [{ value: 3.596e5, unit: 'V', tag: 'sign', message: 'The −1.0 µC charge contributes a negative potential.' }] },
        { id: 's2', prompt: 'Potential energy of a +2.0 nC charge placed at P.', label: 'U =', answer: { value: 3.596e-4, unit: 'J' }, errorIfWrong: 'arithmetic', misconceptions: [] },
      ],
      hints: { concept: 'Add signed potentials, then U = qV.', relation: r`$V = k(3.0 - 1.0) \times 10^{-6}/0.10$`, partial: r`$k \times 2.0 \times 10^{-5}$`, solution: r`$1.80 \times 10^5$ V; $3.6 \times 10^{-4}$ J` },
    },
    {
      id: 'pot-p7', kind: 'open', format: 'explanation', difficulty: 2, skills: ['phys:field-potential'],
      prompt: 'At the midpoint between +q and −q the potential is zero but the field is large. Between two equal positive charges the field at the midpoint is zero but the potential is not. Explain both using E = −dV/dx.',
      rubric: ['The field depends on the slope of V, not its value.', 'For +q/−q, V passes through zero while falling steeply: large slope, large E.', 'For +q/+q, V has a minimum along the line at the midpoint: zero slope, E = 0, but V = 2kq/r > 0.'],
      modelAnswer: 'E is the negative gradient of V, so it depends on how fast V changes, not on V itself. Between +q and −q the potential falls from large positive to large negative values and crosses zero at the midpoint while falling steeply, so the field is large there. Between two positive charges the potential along the line is lowest at the midpoint; its slope is zero, so E = 0, although V = 2kq/r is positive.',
      hints: { concept: 'E = −dV/dx.', relation: 'Value versus slope.', partial: 'Sketch V(x) in both cases.', solution: 'Slope, not value, gives E.' },
    },
  ],
  review: {
    points: [
      'V is potential energy per unit charge (J/C = V); ΔU = qΔV; 1 eV = 1.602 × 10⁻¹⁹ J.',
      'Point charge V = kq/r; potentials add as signed scalars.',
      'E_x = −dV/dx; uniform field E = ΔV/d; ΔV = −∫E·dl.',
      'Equipotentials are perpendicular to the field; a conductor in equilibrium is an equipotential.',
    ],
  },
  connections: [
    { id: 'col-electric-field', relation: 'foundation', note: 'The field whose integral gives V.' },
    { id: 'col-potential-energy', relation: 'parallel', note: 'F = −dU/dx for any conservative force.' },
    { id: 'hs-electrical-quantities', relation: 'foundation', note: 'Voltage as energy per charge.' },
    { id: 'col-capacitance', relation: 'extension', note: 'Charge stored per volt.' },
  ],
  sources: [
    { source: 'osx-up2', locator: 'Chapter 7 “Electric Potential”, sections 7.1 “Electric Potential Energy”, 7.2 “Electric Potential and Potential Difference”, 7.3 “Calculations of Electric Potential”, 7.4 “Determining Field from Potential” and 7.5 “Equipotential Surfaces and Conductors”', usedFor: 'Potential energy, potential of point charges, electronvolt, E from V, equipotentials.' },
  ],
  glossary: ['electric-potential', 'electronvolt', 'equipotential-surface', 'voltage'],
  formulas: ['f-potential'],
};

export const colCapacitance: Lesson = {
  kind: 'lesson',
  id: 'col-capacitance',
  version: 1,
  track: 'col',
  module: 'col-m9',
  title: 'Capacitance and dielectrics',
  bgTitle: 'Капацитет и диелектрици',
  status: 'learner-ready',
  summary: 'Capacitance derived from the field between charged plates; dielectrics and relative permittivity; capacitors in series and parallel; energy stored as ½CV² and as energy density ½ε₀E² in the field.',
  minutes: 50,
  objectives: [
    'Derive C = ε₀A/d for a parallel-plate capacitor from Gauss’s law and ΔV = Ed.',
    'Explain how a dielectric raises capacitance by a factor ε_r.',
    'Combine capacitors in series and parallel.',
    'Calculate the stored energy ½CV² and interpret it as energy density ½ε₀E² in the field.',
  ],
  prerequisites: { required: ['col-potential'], optional: ['el-capacitance'] },
  math: [
    { skill: 'Integrals', why: 'The energy W = ∫V dq.', unit: 'math-integrals' },
    { skill: 'Reciprocals', why: 'Series combination 1/C = Σ1/Cᵢ.', unit: 'math-fractions-ratios' },
  ],
  opening: {
    question: 'A camera flash charges for a few seconds and then releases its energy in a millisecond. Where, physically, is the energy stored while it waits — on the charges, or in the space between the plates?',
    body: [
      r`**School-level foundation.** {l:el-capacitance|Capacitance} (electrician track) introduced $Q = CV$, $C = \varepsilon_0\varepsilon_r A/d$ and $W = \tfrac12 CV^2$ as working formulas. **What this lesson adds:** where they come from — the field between the plates, the integral for the energy — and the idea that the energy resides in the electric field itself.`,
      r`That idea, energy density in empty space, becomes essential for electromagnetic waves, which carry energy across a vacuum.`,
    ],
  },
  sections: [
    {
      id: 'plates',
      title: 'Capacitance from the field',
      blocks: [
        { t: 'p', text: r`Two plates of area $A$ carry charges $+Q$ and $-Q$. Between them the fields of the two sheets add, $E = \sigma/\varepsilon_0 = Q/(\varepsilon_0 A)$; outside they cancel. The potential difference is $V = Ed$, so the ratio $Q/V$ — the {g:capacitance|capacitance} — depends only on geometry:` },
        { t: 'eq', tex: r`C = \frac{Q}{V} = \frac{\varepsilon_0\varepsilon_r A}{d}, \qquad \frac{1}{C_{\text{series}}} = \sum \frac{1}{C_i}, \qquad C_{\text{parallel}} = \sum C_i`, kind: 'model', formula: 'f-capacitance', symbols: [{ s: '\\varepsilon_r', name: 'relative permittivity (dielectric constant) of the material between the plates', unit: '1' }, { s: 'C', name: 'capacitance', unit: '\\mathrm{F = C/V}' }], conditions: 'Parallel plates with d much smaller than the plate size, so edge effects are negligible.' },
        { t: 'figure', figure: { fig: 'capacitor-plates', caption: 'Parallel-plate capacitor with a dielectric.', alt: 'Two parallel metal plates of area A, a distance d apart, with a dielectric between them. The left plate has + charges, the right − charges; straight field lines run across. Formulas C = ε₀ε_r A/d, Q = CV, W = ½CV².' } },
        { t: 'p', text: r`A {g:dielectric|dielectric} between the plates is polarised by the field: its molecules’ charges shift slightly, leaving a layer of bound charge on each face that partly cancels the plates’ field. For the same free charge the field and voltage are smaller, so the capacitance is larger by the factor $\varepsilon_r$ ({g:relative-permittivity|relative permittivity}): about 1.0006 for air, 2–4 for plastics, 80 for water. Dielectrics also withstand higher fields before breaking down — air fails near $3 \times 10^6\ \mathrm{V/m}$.` },
        {
          t: 'example', example: {
            title: 'Worked example 1 — a parallel-plate capacitor',
            situation: r`Plates of area $0.010\ \mathrm{m^2}$ are $0.10\ \mathrm{mm}$ apart in air. Find the capacitance and the charge at $100\ \mathrm{V}$.`,
            known: [r`$A = 0.010\ \mathrm{m^2}$`, r`$d = 1.0 \times 10^{-4}\ \mathrm{m}$`, r`$\varepsilon_r \approx 1$`, r`$V = 100\ \mathrm{V}$`],
            unknown: r`$C$, $Q$`,
            model: 'Ideal parallel plates, edge effects neglected.',
            relations: [r`C = \frac{\varepsilon_0 A}{d}`, r`Q = CV`],
            substitute: [r`C = \frac{8.854 \times 10^{-12} \times 0.010}{1.0 \times 10^{-4}}\ \mathrm{F}`],
            result: r`C = 8.85 \times 10^{-10}\ \mathrm{F} = 0.885\ \mathrm{nF}, \qquad Q = 88.5\ \mathrm{nC}`,
            interpret: 'Even a large, close-spaced pair of plates gives under a nanofarad: practical microfarad capacitors use thin dielectric films rolled or stacked into huge effective areas.',
            check: r`Field $E = V/d = 10^6\ \mathrm{V/m}$, below the breakdown field of air ✓.`,
          },
        },
      ],
    },
    {
      id: 'energy',
      title: 'Energy stored in the field',
      blocks: [
        { t: 'p', text: r`Charging means moving charge $dq$ from one plate to the other against the potential difference $V = q/C$ already present. The total work is` },
        { t: 'eq', tex: r`U = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C} = \tfrac12 QV = \tfrac12 CV^2, \qquad u = \frac{U}{Ad} = \tfrac12\varepsilon_0 E^2`, kind: 'consequence', formula: 'f-cap-energy', symbols: [{ s: 'u', name: 'energy density of the electric field', unit: '\\mathrm{J/m^3}' }], conditions: 'The energy density ½ε₀E² holds for any electric field in vacuum (multiply by ε_r in a linear dielectric).' },
        { t: 'figure', figure: { fig: 'capacitor-energy-plot', caption: 'The stored energy is the area under the V–Q line.', alt: 'Graph of voltage against charge for a 0.885 nF capacitor: a straight line from the origin to 88.5 nC at 100 V. The triangle beneath it is shaded and labelled area = ½QV.' } },
        {
          t: 'example', example: {
            title: 'Worked example 2 — energy and energy density',
            style: 'faded',
            situation: r`For the capacitor of example 1 at $100\ \mathrm{V}$, find the stored energy, and show that it equals the energy density times the volume between the plates.`,
            known: [r`$C = 8.854 \times 10^{-10}\ \mathrm{F}$`, r`$E = 1.0 \times 10^6\ \mathrm{V/m}$`, r`$Ad = 1.0 \times 10^{-6}\ \mathrm{m^3}$`],
            unknown: r`$U$, $u$`,
            model: 'Uniform field between the plates, none outside.',
            relations: [r`U = \tfrac12 CV^2`, r`u = \tfrac12\varepsilon_0 E^2`],
            substitute: [r`U = \tfrac12 \times 8.854 \times 10^{-10} \times 100^2`, r`u = \tfrac12 \times 8.854 \times 10^{-12} \times (10^6)^2`],
            result: r`U = 4.43\ \mu\mathrm{J}, \qquad u = 4.43\ \mathrm{J/m^3}, \qquad uAd = 4.43\ \mu\mathrm{J}`,
            interpret: 'The two descriptions agree: the energy can be located in the field filling the gap.',
            check: r`Units: $\varepsilon_0 E^2$ has units $(\mathrm{C^2/(N\,m^2)})(\mathrm{N/C})^2 = \mathrm{N/m^2} = \mathrm{J/m^3}$ ✓.`,
          },
        },
        { t: 'callout', kind: 'safety', title: 'Stored charge', body: [r`Capacitors in power supplies, motor drives and microwave ovens can hold a dangerous charge long after the equipment is switched off. Do not open such equipment; servicing is for qualified people following the manufacturer’s discharge procedure.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'cap-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:parallel-plate'],
      prompt: r`Find the capacitance of two plates of area $0.020\ \mathrm{m^2}$, $0.50\ \mathrm{mm}$ apart in air.`, label: 'C =',
      answer: { value: 3.5416e-10, unit: 'F' },
      misconceptions: [{ value: 3.5416e-13, unit: 'F', tag: 'unit', message: 'Convert 0.50 mm to 5.0 × 10⁻⁴ m.' }],
      hints: { concept: 'C = ε₀A/d.', relation: r`$8.854 \times 10^{-12} \times 0.020 / (5.0 \times 10^{-4})$`, partial: 'd = 5.0 × 10⁻⁴ m', solution: '354 pF' },
    },
    {
      id: 'cap-p2', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:dielectric'],
      prompt: r`An air-filled capacitor of $2.0\ \mathrm{nF}$ is filled with a dielectric of $\varepsilon_r = 3.0$. What is its new capacitance?`, label: 'C =',
      answer: { value: 6, unit: 'nF' },
      misconceptions: [{ value: 0.6667, unit: 'nF', tag: 'model', message: 'A dielectric increases capacitance: multiply by ε_r.' }],
      hints: { concept: 'C = ε_r C₀.', relation: r`$3.0 \times 2.0$ nF`, partial: 'Capacitance rises.', solution: '6.0 nF' },
    },
    {
      id: 'cap-p3', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:capacitor-energy'],
      prompt: 'A charged parallel-plate capacitor is disconnected from its battery, and the plates are then pulled further apart. What happens?',
      options: [
        { id: 'a', text: 'Q stays the same, V rises and the stored energy rises', correct: true, explain: 'Isolated: Q fixed. C falls, V = Q/C rises, U = Q²/(2C) rises — supplied by the work you do pulling the attracting plates apart.' },
        { id: 'b', text: 'V stays the same and the energy falls', correct: false, explain: 'V stays fixed only if the battery remains connected.' },
        { id: 'c', text: 'Q falls because C falls', correct: false, explain: 'With no connection the charge has nowhere to go.' },
        { id: 'd', text: 'Nothing changes', correct: false, explain: 'C = ε₀A/d depends on d.' },
      ],
      hints: { concept: 'What is fixed: Q or V?', relation: 'U = Q²/(2C).', partial: 'd up, C down.', solution: 'Q fixed, V and U rise.' },
    },
    {
      id: 'cap-p4', kind: 'param', format: 'numerical', difficulty: 1, skills: ['phys:capacitor-energy'],
      prompt: 'Energy stored in a capacitor (numbers change each time).', label: 'U =',
      params: { C: { min: 10, max: 1000, step: 10 }, V: { min: 10, max: 400, step: 10 } },
      generate: ({ C, V }) => {
        const U = 0.5 * C * 1e-6 * V * V;
        return {
          prompt: r`How much energy is stored in a $${C}\ \mu\mathrm{F}$ capacitor charged to $${V}\ \mathrm{V}$?`,
          answer: { value: U, unit: 'J' },
          misconceptions: [{ value: 2 * U, unit: 'J', tag: 'algebra', message: 'U = ½CV²: include the ½.' }, { value: U / V, unit: 'J', tag: 'algebra', message: 'Square the voltage.' }],
          hints: { concept: 'U = ½CV².', relation: r`$\tfrac12 \times ${C} \times 10^{-6} \times ${V}^2$`, partial: `CV² = ${fmt(2 * U)} J`, solution: `${fmt(U)} J` },
          valid: true,
        };
      },
      hints: { concept: 'U = ½CV².', relation: 'Convert µF to F.', partial: 'Square V.', solution: '½CV²' },
    },
    {
      id: 'cap-p5', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:capacitor-combination'],
      prompt: r`$3.0\ \mu\mathrm{F}$ and $6.0\ \mu\mathrm{F}$ capacitors are connected in series. What is the combined capacitance?`, label: 'C =',
      answer: { value: 2, unit: 'µF' },
      misconceptions: [{ value: 9, unit: 'µF', tag: 'model', message: 'Capacitances add in parallel. In series, reciprocals add.' }],
      hints: { concept: '1/C = 1/C₁ + 1/C₂.', relation: r`$1/3 + 1/6 = 1/2$`, partial: '1/C = 0.5 µF⁻¹', solution: '2.0 µF' },
    },
    {
      id: 'cap-p6', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:capacitor-energy'],
      prompt: r`A $100\ \mu\mathrm{F}$ capacitor is charged to $50\ \mathrm{V}$.`,
      steps: [
        { id: 's1', prompt: 'Charge stored.', label: 'Q =', answer: { value: 5e-3, unit: 'C' }, errorIfWrong: 'unit', misconceptions: [] },
        { id: 's2', prompt: 'Energy stored.', label: 'U =', answer: { value: 0.125, unit: 'J' }, errorIfWrong: 'algebra', misconceptions: [{ value: 0.25, unit: 'J', tag: 'algebra', message: 'U = ½QV, not QV.' }] },
      ],
      hints: { concept: 'Q = CV; U = ½QV.', relation: r`$Q = 100 \times 10^{-6} \times 50$`, partial: r`$Q = 5.0 \times 10^{-3}$ C`, solution: '5.0 mC; 0.125 J' },
    },
    {
      id: 'cap-p7', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:energy-density'],
      prompt: r`What is the energy density of an electric field of $3.0 \times 10^6\ \mathrm{V/m}$ (roughly the breakdown field of air)?`, label: 'u =',
      answer: { value: 39.84, unit: 'J/m^3' },
      misconceptions: [{ value: 79.69, unit: 'J/m^3', tag: 'algebra', message: 'u = ½ε₀E²: include the ½.' }],
      hints: { concept: 'u = ½ε₀E².', relation: r`$0.5 \times 8.854 \times 10^{-12} \times (3.0 \times 10^6)^2$`, partial: r`$E^2 = 9.0 \times 10^{12}$`, solution: '39.8 J/m³' },
    },
  ],
  review: {
    points: [
      'C = Q/V; for parallel plates C = ε₀ε_r A/d, from E = σ/ε₀ and V = Ed.',
      'A dielectric is polarised, reduces the field for given charge and multiplies C by ε_r.',
      'Series: 1/C = Σ1/Cᵢ; parallel: C = ΣCᵢ.',
      'U = ½CV² = Q²/(2C) = area under V–Q; energy density u = ½ε₀E².',
    ],
  },
  connections: [
    { id: 'el-capacitance', relation: 'foundation', note: 'The working formulas and practical capacitors.' },
    { id: 'col-potential', relation: 'foundation', note: 'Uniform field E = V/d.' },
    { id: 'col-rc-circuits', relation: 'extension', note: 'How a capacitor charges through a resistor.' },
    { id: 'col-faraday', relation: 'parallel', note: 'Energy stored in a magnetic field, ½LI².' },
  ],
  sources: [
    { source: 'osx-up2', locator: 'Chapter 8 “Capacitance”, sections 8.1 “Capacitors and Capacitance”, 8.2 “Capacitors in Series and in Parallel”, 8.3 “Energy Stored in a Capacitor”, 8.4 “Capacitor with a Dielectric” and 8.5 “Molecular Model of a Dielectric”', usedFor: 'Parallel-plate capacitance, combinations, energy and energy density, dielectrics.' },
  ],
  glossary: ['capacitance', 'dielectric', 'relative-permittivity', 'energy-density'],
  formulas: ['f-capacitance', 'f-cap-energy'],
};

export const colRcCircuits: Lesson = {
  kind: 'lesson',
  id: 'col-rc-circuits',
  version: 1,
  track: 'col',
  module: 'col-m9',
  title: 'DC and RC circuits',
  bgTitle: 'Постояннотокови и RC вериги',
  status: 'learner-ready',
  summary: 'Kirchhoff’s rules applied to a resistor and capacitor; the differential equation of charging and its exponential solution; the time constant τ = RC; discharging; and the energy balance, in which half the battery’s energy is always dissipated.',
  minutes: 55,
  objectives: [
    'Write Kirchhoff’s loop rule for an RC circuit as the differential equation R dq/dt + q/C = ℰ.',
    'Solve it to obtain q(t) = Cℰ(1 − e^(−t/RC)) and i(t) = (ℰ/R)e^(−t/RC).',
    'Use the time constant to find voltages, currents and times during charging and discharging.',
    'Show that charging from a battery dissipates as much energy in R as is stored in C.',
  ],
  prerequisites: { required: ['col-capacitance', 'el-series-parallel', 'math-diff-eq', 'math-exp-log'], optional: ['el-kirchhoff'] },
  math: [
    { skill: 'First-order differential equations', why: 'dq/dt = (Cℰ − q)/(RC).', unit: 'math-diff-eq' },
    { skill: 'Exponentials and logarithms', why: 'e^(−t/τ) and solving for t.', unit: 'math-exp-log' },
  ],
  opening: {
    question: 'A capacitor charged through a resistor never quite reaches the battery voltage, yet in practice it is “full” after a few seconds. How can both be true — and what sets the few seconds?',
    body: [
      r`**School-level foundation.** {l:el-kirchhoff|Kirchhoff’s laws} gave the junction and loop rules, and {l:el-capacitance|Capacitance} described the charging curve and the time constant $\tau = RC$. **What this lesson adds:** the loop rule written as a differential equation, solved exactly, together with the energy accounting — an example of how one equation produces the whole charging curve.`,
      r`The same first-order equation describes inductors, cooling, radioactive decay and drug clearance, so solving it once pays off many times.`,
    ],
  },
  sections: [
    {
      id: 'equation',
      title: 'The charging equation',
      blocks: [
        { t: 'p', text: r`Close a switch connecting an uncharged capacitor $C$ in series with a resistor $R$ and a battery of emf $\mathcal E$. At any moment the loop rule says the battery’s emf equals the voltage across $R$ plus that across $C$, with $i = dq/dt$:` },
        { t: 'eq', tex: r`\mathcal E - iR - \frac{q}{C} = 0 \ \Rightarrow\ R\frac{dq}{dt} + \frac{q}{C} = \mathcal E`, kind: 'law', formula: 'f-rc-de', symbols: [{ s: 'q', name: 'charge on the capacitor', unit: '\\mathrm{C}' }, { s: '\\mathcal E', name: 'battery emf', unit: '\\mathrm{V}' }], conditions: 'Ideal battery (or include its internal resistance in R), ideal capacitor, lumped circuit.' },
        {
          t: 'derivation', title: 'Solving by separating variables', blocks: [
            { t: 'p', text: r`Rearrange to $\dfrac{dq}{C\mathcal E - q} = \dfrac{dt}{RC}$ and integrate from $q = 0$ at $t = 0$:` },
            { t: 'eq', tex: r`-\ln\frac{C\mathcal E - q}{C\mathcal E} = \frac{t}{RC} \ \Rightarrow\ q(t) = C\mathcal E\left(1 - e^{-t/RC}\right), \qquad i(t) = \frac{dq}{dt} = \frac{\mathcal E}{R}e^{-t/RC}`, kind: 'consequence', formula: 'f-rc' },
            { t: 'p', text: r`For discharge from $q_0$ through $R$ (no battery), $R\,dq/dt + q/C = 0$ gives $q = q_0 e^{-t/RC}$.` },
          ],
        },
        { t: 'p', text: r`The {g:time-constant|time constant} $\tau = RC$ (ohms × farads = seconds) sets the pace. After $\tau$ the capacitor has 63 % of its final charge; after $5\tau$, 99.3 %. Mathematically it never finishes; practically it is done after about five time constants. At $t = 0$ the uncharged capacitor behaves like a wire ($i = \mathcal E/R$); at the end it behaves like a break ($i = 0$).` },
        { t: 'interactive', id: 'rc-lab', intro: 'Predict first. Switch to charging mode and compare the voltage after one time constant with 63 % of the supply.' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — charging through 10 kΩ',
            situation: r`A $470\ \mu\mathrm{F}$ capacitor charges through $10\ \mathrm{k\Omega}$ from a $12\ \mathrm{V}$ supply. Find the time constant, the initial current, and the time to reach 90 % of the final voltage.`,
            known: [r`$R = 1.0 \times 10^4\ \Omega$`, r`$C = 4.70 \times 10^{-4}\ \mathrm{F}$`, r`$\mathcal E = 12\ \mathrm{V}$`],
            unknown: r`$\tau$, $i_0$, $t_{90}$`,
            model: 'Ideal RC series circuit, capacitor initially uncharged.',
            relations: [r`\tau = RC`, r`i_0 = \mathcal E/R`, r`0.90 = 1 - e^{-t/\tau}\ \Rightarrow\ t = \tau\ln 10`],
            substitute: [r`\tau = 1.0 \times 10^4 \times 4.70 \times 10^{-4}\ \mathrm{s}`, r`t_{90} = 4.7 \times 2.303\ \mathrm{s}`],
            result: r`\tau = 4.7\ \mathrm{s}, \qquad i_0 = 1.2\ \mathrm{mA}, \qquad t_{90} = 10.8\ \mathrm{s}`,
            interpret: 'The current starts at its largest and decays with the same time constant as the voltage approaches 12 V.',
            check: r`$t_{90}$ lies between $2\tau$ (86 %) and $3\tau$ (95 %) ✓.`,
          },
        },
      ],
    },
    {
      id: 'energy',
      title: 'Where the energy goes',
      blocks: [
        { t: 'p', text: r`The battery moves total charge $Q = C\mathcal E$ through emf $\mathcal E$, supplying $Q\mathcal E = C\mathcal E^2$. The capacitor ends with $\tfrac12 C\mathcal E^2$. The rest is heat in the resistor: $\int_0^\infty i^2R\,dt = \tfrac{\mathcal E^2}{R}\int_0^\infty e^{-2t/RC}dt = \tfrac12 C\mathcal E^2$ — exactly half, whatever the value of $R$.` },
        {
          t: 'example', example: {
            title: 'Worked example 2 — the energy balance',
            style: 'faded',
            situation: r`For the circuit of example 1, find the energy supplied by the battery, the energy stored and the heat produced.`,
            known: [r`$C = 4.70 \times 10^{-4}\ \mathrm{F}$`, r`$\mathcal E = 12\ \mathrm{V}$`],
            unknown: r`$W_{\text{batt}}$, $U_C$, $Q_R$`,
            model: 'Full charge (t ≫ τ).',
            relations: [r`W_{\text{batt}} = C\mathcal E^2`, r`U_C = \tfrac12 C\mathcal E^2`, r`Q_R = W_{\text{batt}} - U_C`],
            substitute: [r`W_{\text{batt}} = 4.70 \times 10^{-4} \times 144\ \mathrm{J}`],
            result: r`W_{\text{batt}} = 67.7\ \mathrm{mJ}, \qquad U_C = 33.8\ \mathrm{mJ}, \qquad Q_R = 33.8\ \mathrm{mJ}`,
            interpret: 'A smaller R makes the current larger but briefer; the heat is the same. Only charging gradually (raising the supply voltage in steps) reduces the loss.',
            check: r`$\int i^2 R\,dt$ with $i_0 = 1.2$ mA: $\tfrac12 i_0^2 R\tau = 0.5 \times 1.44 \times 10^{-6} \times 10^4 \times 4.7 = 33.8$ mJ ✓.`,
          },
        },
        { t: 'callout', kind: 'safety', title: 'Discharge takes time too', body: [r`A large capacitor discharging through a high-value bleeder resistor may hold a hazardous voltage for many time constants’ worth of seconds or minutes. Equipment instructions specify waiting times before opening; follow them, and leave such work to qualified people.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'rc-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:time-constant'],
      prompt: r`What is the time constant of a $220\ \mathrm{k\Omega}$ resistor in series with a $10\ \mu\mathrm{F}$ capacitor?`, label: 'τ =',
      answer: { value: 2.2, unit: 's' },
      misconceptions: [{ value: 2200, unit: 's', tag: 'unit', message: 'Convert kΩ to Ω and µF to F: 2.2 × 10⁵ × 1.0 × 10⁻⁵.' }],
      hints: { concept: 'τ = RC.', relation: r`$2.2 \times 10^5 \times 1.0 \times 10^{-5}$`, partial: 'Ω × F = s', solution: '2.2 s' },
    },
    {
      id: 'rc-p2', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:rc-discharge'],
      prompt: r`A capacitor at $100\ \mathrm{V}$ discharges through a resistor. What is its voltage after two time constants?`, label: 'V =',
      answer: { value: 13.53, unit: 'V' },
      misconceptions: [{ value: 25, unit: 'V', tag: 'model', message: 'A time constant is not a half-life: each τ leaves e⁻¹ = 37 %, not 50 %.' }, { value: 36.79, unit: 'V', tag: 'algebra', message: 'That is after one time constant. After two: e⁻².' }],
      hints: { concept: 'V = V₀e^(−t/τ).', relation: r`$100\,e^{-2}$`, partial: r`$e^{-2} = 0.1353$`, solution: '13.5 V' },
    },
    {
      id: 'rc-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:rc-charging'],
      prompt: 'At the instant a switch connects an uncharged capacitor in series with a resistor across a battery, the current is:',
      options: [
        { id: 'a', text: 'ℰ/R, as if the capacitor were a plain wire', correct: true, explain: 'q = 0, so there is no voltage across C and the full emf is across R.' },
        { id: 'b', text: 'Zero, because the capacitor blocks DC', correct: false, explain: 'It blocks steady DC only once charged; the charging current flows at once.' },
        { id: 'c', text: 'ℰ/(2R)', correct: false, explain: 'There is no reason for half the emf to be across C at t = 0.' },
        { id: 'd', text: 'Infinite', correct: false, explain: 'The resistor limits it to ℰ/R.' },
      ],
      hints: { concept: 'Loop rule at t = 0.', relation: 'V_C = q/C = 0.', partial: 'All of ℰ is across R.', solution: 'ℰ/R.' },
    },
    {
      id: 'rc-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:rc-charging'],
      prompt: 'Time to charge to a given fraction (numbers change each time).', label: 't =',
      params: { R: { min: 1, max: 100, step: 1 }, C: { min: 10, max: 1000, step: 10 }, p: { min: 50, max: 95, step: 5 } },
      generate: ({ R, C, p }) => {
        const tau = R * 1e3 * C * 1e-6, t = -tau * Math.log(1 - p / 100);
        return {
          prompt: r`A capacitor of $${C}\ \mu\mathrm{F}$ charges through $${R}\ \mathrm{k\Omega}$ from zero. How long does it take to reach $${p}\ \%$ of the supply voltage?`,
          answer: { value: t, unit: 's' },
          misconceptions: [{ value: (tau * p) / 100, unit: 's', tag: 'model', message: 'Charging is exponential, not linear: solve 1 − e^(−t/τ) = fraction with a logarithm.' }],
          hints: { concept: 'V/ℰ = 1 − e^(−t/τ).', relation: r`$t = -\tau\ln(1 - ${p / 100})$`, partial: `τ = ${fmt(tau)} s`, solution: `${fmt(t)} s` },
          valid: true,
        };
      },
      hints: { concept: 'Charging curve.', relation: 't = −τ ln(1 − fraction).', partial: 'τ = RC.', solution: '−RC ln(1 − p)' },
    },
    {
      id: 'rc-p5', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:rc-charging'],
      prompt: r`An uncharged $470\ \mu\mathrm{F}$ capacitor is connected through $10\ \mathrm{k\Omega}$ to a $12\ \mathrm{V}$ supply.`,
      steps: [
        { id: 's1', prompt: 'Initial current.', label: 'i₀ =', answer: { value: 1.2, unit: 'mA' }, errorIfWrong: 'arithmetic', misconceptions: [] },
        { id: 's2', prompt: 'Time constant.', label: 'τ =', answer: { value: 4.7, unit: 's' }, errorIfWrong: 'unit', misconceptions: [] },
        { id: 's3', prompt: 'Current after 4.7 s.', label: 'i =', answer: { value: 0.4415, unit: 'mA' }, errorIfWrong: 'model', misconceptions: [{ value: 0.7585, unit: 'mA', tag: 'model', message: 'The current decays: i = i₀e^(−t/τ), which is 37 % of i₀ after one τ.' }] },
      ],
      hints: { concept: 'i₀ = ℰ/R; τ = RC; i = i₀e^(−t/τ).', relation: r`$i = 1.2\,e^{-1}$ mA`, partial: 'One time constant has passed.', solution: '1.2 mA; 4.7 s; 0.44 mA' },
    },
    {
      id: 'rc-p6', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:rc-energy'],
      prompt: r`A $1000\ \mu\mathrm{F}$ capacitor is charged fully from a $24\ \mathrm{V}$ battery through a resistor. How much energy is dissipated in the resistor?`, label: 'heat =',
      answer: { value: 0.288, unit: 'J' },
      misconceptions: [{ value: 0.576, unit: 'J', tag: 'model', message: 'That is all the battery supplies; half of it ends up stored in the capacitor.' }],
      hints: { concept: 'Heat = ½Cℰ², the same as the energy stored.', relation: r`$0.5 \times 10^{-3} \times 24^2$`, partial: 'Battery supplies Cℰ² = 0.576 J.', solution: '0.288 J' },
    },
    {
      id: 'rc-p7', kind: 'open', format: 'explanation', difficulty: 3, skills: ['phys:rc-energy'],
      prompt: 'Explain why the energy dissipated in the resistor while charging a capacitor from a battery does not depend on the resistance.',
      rubric: ['The battery always delivers charge Cℰ at emf ℰ, supplying Cℰ² regardless of R.', 'The capacitor always ends with ½Cℰ².', 'So the difference ½Cℰ² must be dissipated.', 'Smaller R: larger current but shorter time (τ = RC); ∫i²R dt is unchanged.'],
      modelAnswer: 'Energy conservation fixes it. Whatever R is, the battery ends up moving a charge Cℰ through its emf, supplying Cℰ², and the capacitor finishes with ½Cℰ². The other half must have become heat. A smaller resistance gives a larger initial current ℰ/R but a shorter time constant RC, and the integral of i²R over time comes out at ½Cℰ² either way.',
      hints: { concept: 'Energy conservation.', relation: 'Supplied − stored.', partial: 'i₀ ∝ 1/R, τ ∝ R.', solution: 'Both ends are fixed by C and ℰ.' },
    },
  ],
  review: {
    points: [
      'Loop rule: R dq/dt + q/C = ℰ.',
      'Charging: q = Cℰ(1 − e^(−t/RC)), i = (ℰ/R)e^(−t/RC); discharging: q = q₀e^(−t/RC).',
      'τ = RC: 63 % after τ, about 99 % after 5τ; t = −τ ln(1 − fraction).',
      'Charging from a battery stores ½Cℰ² and dissipates ½Cℰ², independent of R.',
    ],
  },
  connections: [
    { id: 'el-capacitance', relation: 'foundation', note: 'The charging curve without calculus.' },
    { id: 'el-kirchhoff', relation: 'foundation', note: 'The loop rule.' },
    { id: 'math-diff-eq', relation: 'application', note: 'A first-order linear differential equation, solved exactly.' },
    { id: 'col-faraday', relation: 'parallel', note: 'RL circuits obey the same equation with τ = L/R.' },
  ],
  sources: [
    { source: 'osx-up2', locator: 'Chapter 10 “Direct-Current Circuits”, sections 10.3 “Kirchhoff’s Rules” and 10.5 “RC Circuits”', usedFor: 'Loop rule, charging and discharging equations, time constant.' },
  ],
  glossary: ['time-constant', 'kirchhoff-voltage', 'capacitor', 'emf'],
  formulas: ['f-rc-de', 'f-rc'],
};

export const colMagneticForce: Lesson = {
  kind: 'lesson',
  id: 'col-magnetic-force',
  version: 1,
  track: 'col',
  module: 'col-m10',
  title: 'Magnetic forces and fields',
  bgTitle: 'Магнитни сили и полета',
  status: 'learner-ready',
  summary: 'The magnetic force F = qv × B on moving charges and its consequences: circular orbits and the cyclotron frequency; the force F = IL × B on currents and the torque on a coil; fields of wires, loops and solenoids from the Biot–Savart and Ampère laws; forces between parallel currents.',
  minutes: 60,
  objectives: [
    'Use F = qv × B, including the right-hand rule, and explain why the magnetic force does no work.',
    'Derive r = mv/(qB) and f = qB/(2πm) for a charge circling in a uniform field.',
    'Calculate forces on current-carrying wires and the torque NIAB sin θ on a coil.',
    'Use B = μ₀I/(2πr), μ₀I/(2R) and μ₀nI for a wire, a loop centre and a solenoid, and the force between parallel currents.',
  ],
  prerequisites: { required: ['col-electric-field', 'col-vectors'], optional: ['col-circular-dynamics', 'hs-magnetism'] },
  math: [
    { skill: 'Cross product', why: 'F = qv × B and τ = μ × B.', unit: 'math-vectors' },
    { skill: 'Line integrals (idea)', why: 'Ampère’s law ∮B·dl = μ₀I.', unit: 'math-integrals' },
  ],
  opening: {
    question: 'An electric field speeds charges up or slows them down. A magnetic field can bend their path into a perfect circle — yet never changes their speed. What kind of force can do that?',
    body: [
      r`**School-level foundation.** {l:hs-magnetism|Magnetism} described magnetic fields, the force $F = BIL$ on a wire and the motor effect, and {l:col-circular-dynamics|Circular motion} gave the centripetal force $mv^2/r$. **What this lesson adds:** the vector force law for moving charges, the orbits it produces, and the quantitative laws for the fields made by currents.`,
      r`These ideas run mass spectrometers, particle accelerators, MRI magnets and every electric motor.`,
    ],
  },
  sections: [
    {
      id: 'charges',
      title: 'Force on a moving charge',
      blocks: [
        { t: 'p', text: r`A charge $q$ moving with velocity $\vec v$ in a magnetic field $\vec B$ feels the {g:lorentz-force|Lorentz force} (together with $q\vec E$ if there is also an electric field):` },
        { t: 'eq', tex: r`\vec F = q\vec v \times \vec B, \qquad F = |q|vB\sin\theta, \qquad r = \frac{mv}{|q|B}, \qquad f = \frac{|q|B}{2\pi m}`, kind: 'law', formula: 'f-lorentz', symbols: [{ s: '\\vec B', name: 'magnetic flux density', unit: '\\mathrm{T = N/(A\\,m)}' }, { s: '\\theta', name: 'angle between v and B', unit: '\\mathrm{rad}' }, { s: 'f', name: 'cyclotron frequency', unit: '\\mathrm{Hz}' }], conditions: 'The orbit formulas assume a uniform field perpendicular to v and speeds well below c.' },
        { t: 'p', text: r`Because the force is always perpendicular to the velocity, it does no work: speed and kinetic energy stay constant and only the direction changes. Perpendicular to a uniform field, the magnetic force supplies the centripetal force, $|q|vB = mv^2/r$, giving a circle. The time for one orbit, $2\pi m/(|q|B)$, does not depend on speed — the {g:cyclotron-frequency|cyclotron frequency} — which is what lets a cyclotron accelerate particles with a fixed-frequency voltage.` },
        { t: 'figure', figure: { fig: 'particle-in-b', caption: 'A positive charge circling in a uniform field into the page.', alt: 'A grid of crosses (field into the page) with a dashed circle. On the right of the circle a + charge has velocity v upward and force qv × B pointing left, towards the centre. Notes: r = mv/(qB), f = qB/(2πm), force perpendicular to velocity so no work done.' } },
        { t: 'interactive', id: 'cyclotron-lab', intro: 'Predict first. Then double the speed and watch the radius and the period. Switch to an electron: why is its orbit so much smaller?' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — a proton in a magnetic field',
            situation: r`A proton moves at $1.0 \times 10^6\ \mathrm{m/s}$ perpendicular to a uniform $0.50\ \mathrm{T}$ field. Find the radius of its path and its cyclotron frequency.`,
            known: [r`$m_p = 1.673 \times 10^{-27}\ \mathrm{kg}$`, r`$q = 1.602 \times 10^{-19}\ \mathrm{C}$`, r`$v = 1.0 \times 10^6\ \mathrm{m/s}$`, r`$B = 0.50\ \mathrm{T}$`],
            unknown: r`$r$, $f$`,
            model: 'Uniform field perpendicular to v; non-relativistic.',
            relations: [r`r = \frac{mv}{qB}`, r`f = \frac{qB}{2\pi m}`],
            substitute: [r`r = \frac{1.673 \times 10^{-27} \times 1.0 \times 10^6}{1.602 \times 10^{-19} \times 0.50}`, r`f = \frac{1.602 \times 10^{-19} \times 0.50}{2\pi \times 1.673 \times 10^{-27}}`],
            result: r`r = 2.09\ \mathrm{cm}, \qquad f = 7.62\ \mathrm{MHz}`,
            interpret: 'A radio-frequency field at 7.6 MHz would stay in step with this proton however fast it went (until relativity intervenes).',
            check: r`$v = 2\pi r f = 2\pi \times 0.0209 \times 7.62 \times 10^6 \approx 1.0 \times 10^6$ m/s ✓.`,
          },
        },
      ],
    },
    {
      id: 'currents',
      title: 'Forces on currents and fields of currents',
      blocks: [
        { t: 'p', text: r`A current is moving charge, so a straight wire of length $L$ in a field feels $\vec F = I\vec L \times \vec B$. On a flat coil of $N$ turns and area $A$ the forces on opposite sides form a couple, with torque $\tau = NIAB\sin\theta$ ($\theta$ between the coil’s normal and $\vec B$) — the principle of the electric motor and the moving-coil meter.` },
        { t: 'p', text: r`Currents also create fields. The {g:biot-savart-law|Biot–Savart law} gives the contribution of each current element; for symmetric cases {g:ampere-law|Ampère’s law} is quicker:` },
        { t: 'eq', tex: r`\oint \vec B\cdot d\vec l = \mu_0 I_{\text{enc}}, \qquad B_{\text{wire}} = \frac{\mu_0 I}{2\pi r}, \qquad B_{\text{loop centre}} = \frac{\mu_0 I}{2R}, \qquad B_{\text{solenoid}} = \mu_0 n I, \qquad \frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}`, kind: 'law', formula: 'f-ampere', symbols: [{ s: '\\mu_0', name: 'permeability of free space 4π × 10⁻⁷', unit: '\\mathrm{T\\,m/A}' }, { s: 'n', name: 'turns per unit length N/ℓ', unit: '\\mathrm{m^{-1}}' }, { s: 'd', name: 'separation of parallel wires', unit: '\\mathrm{m}' }], conditions: 'Steady currents; long straight wire; long solenoid (field inside, away from the ends); long parallel wires. Wires with currents in the same direction attract.' },
        { t: 'figure', figure: { fig: 'wire-field', caption: 'Field lines around a straight conductor, seen end-on.', alt: 'Two cross-sections of a conductor. Current into the page: circular field lines clockwise. Current out of the page: anticlockwise. Circles drawn further apart with distance, as the field weakens.' } },
        { t: 'p', text: r`Two parallel wires carrying 1 A each, 1 m apart, attract with $2 \times 10^{-7}\ \mathrm{N}$ per metre. That was the definition of the ampere until 2019; since then the ampere is defined by fixing the elementary charge, and $\mu_0$ is a measured quantity — still equal to $4\pi \times 10^{-7}$ T·m/A to better than one part in a billion.` },
        {
          t: 'example', example: {
            title: 'Worked example 2 — field inside a solenoid',
            style: 'faded',
            situation: r`A solenoid $0.50\ \mathrm{m}$ long has 1000 turns and carries $2.0\ \mathrm{A}$. Find the field inside it.`,
            known: [r`$N = 1000$`, r`$\ell = 0.50\ \mathrm{m}$`, r`$I = 2.0\ \mathrm{A}$`],
            unknown: r`$B$`,
            model: 'Long solenoid, air core: uniform field inside, nearly zero outside (Ampère’s law with a rectangular loop).',
            relations: [r`B = \mu_0 n I = \mu_0\frac{N}{\ell}I`],
            substitute: [r`B = 4\pi \times 10^{-7} \times \frac{1000}{0.50} \times 2.0\ \mathrm{T}`],
            result: r`B = 5.03 \times 10^{-3}\ \mathrm{T} = 5.0\ \mathrm{mT}`,
            interpret: 'About a hundred times the Earth’s field. An iron core multiplies it many times further, which is why relays and contactors use one.',
            check: r`The result is independent of the solenoid’s radius, as Ampère’s law predicts for a long solenoid ✓.`,
          },
        },
      ],
    },
  ],
  practice: [
    {
      id: 'mf-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:lorentz-force'],
      prompt: r`An electron moves at $2.0 \times 10^6\ \mathrm{m/s}$ perpendicular to a $0.10\ \mathrm{T}$ field. What is the magnitude of the magnetic force on it?`, label: 'F =',
      answer: { value: 3.204e-14, unit: 'N' },
      misconceptions: [],
      hints: { concept: 'F = |q|vB sin θ with θ = 90°.', relation: r`$1.602 \times 10^{-19} \times 2.0 \times 10^6 \times 0.10$`, partial: 'sin 90° = 1', solution: r`$3.2 \times 10^{-14}$ N` },
    },
    {
      id: 'mf-p2', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:wire-field'],
      prompt: r`What is the magnetic field $2.0\ \mathrm{cm}$ from a long straight wire carrying $5.0\ \mathrm{A}$?`, label: 'B =',
      answer: { value: 5e-5, unit: 'T' },
      misconceptions: [{ value: 1.5708e-4, unit: 'T', tag: 'model', message: 'μ₀I/(2R) is the field at the centre of a loop. For a straight wire use μ₀I/(2πr).' }],
      hints: { concept: 'B = μ₀I/(2πr).', relation: r`$4\pi \times 10^{-7} \times 5.0 / (2\pi \times 0.020)$`, partial: r`$\mu_0/(2\pi) = 2 \times 10^{-7}$`, solution: r`$5.0 \times 10^{-5}$ T` },
    },
    {
      id: 'mf-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:lorentz-force'],
      prompt: 'A charged particle moves through a region containing only a uniform magnetic field. Which quantity cannot change?',
      options: [
        { id: 'a', text: 'Its speed', correct: true, explain: 'The force is perpendicular to the velocity, so it does no work.' },
        { id: 'b', text: 'Its velocity', correct: false, explain: 'The direction of the velocity changes unless v is parallel to B.' },
        { id: 'c', text: 'Its momentum vector', correct: false, explain: 'Momentum is a vector and its direction changes.' },
        { id: 'd', text: 'Its acceleration', correct: false, explain: 'The acceleration changes direction as it circles.' },
      ],
      hints: { concept: 'Work = F·d.', relation: 'F ⟂ v.', partial: 'No work, no change in kinetic energy.', solution: 'Speed.' },
    },
    {
      id: 'mf-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:cyclotron'],
      prompt: 'Radius of a proton’s orbit (numbers change each time).', label: 'r =',
      params: { v: { min: 100, max: 5000, step: 100 }, B: { min: 0.1, max: 2, step: 0.1 } },
      generate: ({ v, B }) => {
        const rr = (1.673e-27 * v * 1e3) / (1.602e-19 * B);
        return {
          prompt: r`A proton ($m = 1.673 \times 10^{-27}\ \mathrm{kg}$) moves at $${v}\ \mathrm{km/s}$ perpendicular to a $${B}\ \mathrm{T}$ field. What is the radius of its path?`,
          answer: { value: rr, unit: 'm' },
          misconceptions: [{ value: rr * 1000, unit: 'm', tag: 'unit', message: 'Convert km/s to m/s.' }],
          hints: { concept: 'r = mv/(qB).', relation: r`$\frac{1.673 \times 10^{-27} \times ${v} \times 10^3}{1.602 \times 10^{-19} \times ${B}}$`, partial: `mv = ${fmt(1.673e-27 * v * 1e3)} kg·m/s`, solution: `${fmt(rr)} m` },
          valid: true,
        };
      },
      hints: { concept: 'qvB = mv²/r.', relation: 'r = mv/(qB).', partial: 'v in m/s.', solution: 'mv/(qB)' },
    },
    {
      id: 'mf-p5', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:solenoid'],
      prompt: r`A long solenoid has 2000 turns per metre and carries $3.0\ \mathrm{A}$. What is the field inside?`, label: 'B =',
      answer: { value: 7.54e-3, unit: 'T' },
      misconceptions: [{ value: 1.2e-3, unit: 'T', tag: 'model', message: 'B = μ₀nI has no 2π: that factor belongs to the straight-wire formula.' }],
      hints: { concept: 'B = μ₀nI.', relation: r`$4\pi \times 10^{-7} \times 2000 \times 3.0$`, partial: r`$\mu_0 n = 2.51 \times 10^{-3}$ T/A`, solution: '7.5 mT' },
    },
    {
      id: 'mf-p6', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:parallel-currents'],
      prompt: r`Two long parallel wires $5.0\ \mathrm{cm}$ apart carry $15\ \mathrm{A}$ and $20\ \mathrm{A}$ in the same direction.`,
      steps: [
        { id: 's1', prompt: 'Field of the 15 A wire at the position of the other wire.', label: 'B =', answer: { value: 6e-5, unit: 'T' }, errorIfWrong: 'arithmetic', misconceptions: [] },
        { id: 's2', prompt: 'Force per metre on the 20 A wire.', label: 'F/L =', answer: { value: 1.2e-3, unit: 'N/m' }, errorIfWrong: 'arithmetic', misconceptions: [] },
      ],
      hints: { concept: 'B = μ₀I₁/(2πd); F/L = BI₂. Same direction: attraction.', relation: r`$B = 2 \times 10^{-7} \times 15/0.050$`, partial: r`$B = 6.0 \times 10^{-5}$ T`, solution: r`$6.0 \times 10^{-5}$ T; $1.2 \times 10^{-3}$ N/m, attractive` },
    },
    {
      id: 'mf-p7', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:coil-torque'],
      prompt: r`A 50-turn coil of area $4.0 \times 10^{-3}\ \mathrm{m^2}$ carries $2.0\ \mathrm{A}$ in a $0.30\ \mathrm{T}$ field. What is the maximum torque on it?`, label: 'τ =',
      answer: { value: 0.12, unit: 'N*m' },
      misconceptions: [{ value: 2.4e-3, unit: 'N*m', tag: 'model', message: 'Multiply by the number of turns N = 50.' }],
      hints: { concept: 'τ_max = NIAB (plane of the coil parallel to B).', relation: r`$50 \times 2.0 \times 4.0 \times 10^{-3} \times 0.30$`, partial: 'sin 90° = 1', solution: '0.12 N·m' },
    },
  ],
  review: {
    points: [
      'F = qv × B: perpendicular to v and B, no work; F = |q|vB sin θ.',
      'Circular orbits: r = mv/(|q|B); f = |q|B/(2πm), independent of speed.',
      'Force on a wire F = IL × B; torque on a coil τ = NIAB sin θ.',
      'Ampère: wire μ₀I/(2πr), loop centre μ₀I/(2R), solenoid μ₀nI; parallel wires F/L = μ₀I₁I₂/(2πd).',
    ],
  },
  connections: [
    { id: 'hs-magnetism', relation: 'foundation', note: 'Magnetic fields and F = BIL.' },
    { id: 'col-circular-dynamics', relation: 'application', note: 'The magnetic force as a centripetal force.' },
    { id: 'el-magnetism-induction', relation: 'parallel', note: 'Solenoids, relays and motors in practice.' },
    { id: 'col-faraday', relation: 'extension', note: 'Changing magnetic fields induce emfs.' },
  ],
  sources: [
    { source: 'osx-up2', locator: 'Chapter 11 “Magnetic Forces and Fields”, sections 11.3 “Motion of a Charged Particle in a Magnetic Field”, 11.4 “Magnetic Force on a Current-Carrying Conductor” and 11.5 “Force and Torque on a Current Loop”', usedFor: 'Lorentz force, circular orbits, force on wires, torque on coils.' },
    { source: 'osx-up2', locator: 'Chapter 12 “Sources of Magnetic Fields”, sections 12.1 “The Biot-Savart Law”, 12.2 “Magnetic Field Due to a Thin Straight Wire”, 12.3 “Magnetic Force between Two Parallel Currents”, 12.4 “Magnetic Field of a Current Loop”, 12.5 “Ampère’s Law” and 12.6 “Solenoids and Toroids”', usedFor: 'Fields of wires, loops and solenoids; parallel currents.' },
  ],
  glossary: ['lorentz-force', 'cyclotron-frequency', 'biot-savart-law', 'ampere-law', 'magnetic-flux-density', 'solenoid'],
  formulas: ['f-lorentz', 'f-ampere', 'f-force-wire', 'f-solenoid'],
};

export const colFaraday: Lesson = {
  kind: 'lesson',
  id: 'col-faraday',
  version: 1,
  track: 'col',
  module: 'col-m10',
  title: 'Faraday’s law and inductance',
  bgTitle: 'Закон на Фарадей и индуктивност',
  status: 'learner-ready',
  summary: 'Magnetic flux; Faraday’s law ℰ = −N dΦ/dt and Lenz’s law; motional emf and the energy balance of a rod on rails; AC generators; induced electric fields and eddy currents; self-inductance, magnetic energy ½LI² and RL circuits.',
  minutes: 60,
  objectives: [
    'Calculate magnetic flux and apply Faraday’s law with Lenz’s rule for the direction.',
    'Derive the motional emf BLv and show that mechanical work becomes electrical energy.',
    'Derive the generator emf NBAω sin ωt.',
    'Use L = μ₀N²A/ℓ, ℰ = −L di/dt, U = ½LI² and τ = L/R.',
  ],
  prerequisites: { required: ['col-magnetic-force', 'math-derivatives'], optional: ['hs-induction', 'el-inductance'] },
  math: [
    { skill: 'Derivatives', why: 'ℰ = −dΦ/dt; d(cos ωt)/dt.', unit: 'math-derivatives' },
    { skill: 'Exponentials', why: 'RL current growth i = (ℰ/R)(1 − e^(−t/τ)).', unit: 'math-exp-log' },
  ],
  opening: {
    question: 'Push a magnet into a coil and a current flows; hold it still and the current stops. Nearly all the world’s electricity is generated this way. What exactly must change for a voltage to appear?',
    body: [
      r`**School-level foundation.** {l:hs-induction|Electromagnetic induction} showed that moving a magnet near a coil induces a voltage, and {l:el-inductance|Inductance} treated inductors in circuits. **What this lesson adds:** Faraday’s law as an equation involving a derivative, the energy accounting of induction, and inductance derived from the geometry of a coil.`,
      r`Faraday’s law completes the link between electricity and magnetism: a changing magnetic field produces an electric field.`,
    ],
  },
  sections: [
    {
      id: 'faraday',
      title: 'Flux, Faraday and Lenz',
      blocks: [
        { t: 'p', text: r`The {g:magnetic-flux|magnetic flux} through a surface counts the field passing through it, $\Phi = \int \vec B\cdot d\vec A$, which is $BA\cos\theta$ for a uniform field at angle $\theta$ to the normal (unit: weber, Wb = T·m²). {g:electromagnetic-induction|Faraday’s law} says an emf appears round a circuit whenever the flux through it changes:` },
        { t: 'eq', tex: r`\mathcal E = -N\frac{d\Phi}{dt}, \qquad \mathcal E_{\text{motional}} = BLv, \qquad \mathcal E_{\text{generator}} = NBA\omega\sin\omega t`, kind: 'law', formula: 'f-motional-emf', symbols: [{ s: '\\Phi', name: 'magnetic flux through one turn', unit: '\\mathrm{Wb}' }, { s: 'N', name: 'number of turns', unit: '1' }, { s: '\\omega', name: 'angular speed of the coil', unit: '\\mathrm{rad/s}' }], conditions: 'Motional emf: rod of length L moving at v perpendicular to a uniform B. Generator: flat coil rotating at constant ω in a uniform field.' },
        { t: 'p', text: r`The minus sign is {g:lenz-law|Lenz’s law}: the induced current flows so that its own field opposes the change of flux. It is energy conservation in disguise — if the induced current aided the change, a magnet nudged towards a coil would accelerate itself and create energy from nothing.` },
        { t: 'figure', figure: { fig: 'rod-on-rails', caption: 'A rod sliding on rails: the simplest generator.', alt: 'Two horizontal rails joined on the left by a resistor R, with a vertical conducting rod of length L moving right at speed v, in a field B out of the page (dots). A force F = BIL on the rod points left, opposing the motion. Note: emf = BLv, I = BLv/R.' } },
        { t: 'interactive', id: 'motional-emf-lab', intro: 'Predict first. Then double the speed and compare the mechanical power with the electrical power.' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — rod on rails',
            situation: r`A $0.20\ \mathrm{m}$ rod slides at $4.0\ \mathrm{m/s}$ on rails joined by a $2.0\ \Omega$ resistor, in a $0.50\ \mathrm{T}$ field perpendicular to the rails. Find the emf, the current, the braking force and the power.`,
            known: [r`$B = 0.50\ \mathrm{T}$`, r`$L = 0.20\ \mathrm{m}$`, r`$v = 4.0\ \mathrm{m/s}$`, r`$R = 2.0\ \Omega$`],
            unknown: r`$\mathcal E$, $I$, $F$, $P$`,
            model: 'Uniform field; resistance of rod and rails negligible; constant speed.',
            relations: [r`\mathcal E = BLv`, r`I = \mathcal E/R`, r`F = BIL`, r`P = Fv`],
            substitute: [r`\mathcal E = 0.50 \times 0.20 \times 4.0\ \mathrm{V}`, r`F = 0.50 \times 0.20 \times 0.20\ \mathrm{N}`],
            result: r`\mathcal E = 0.40\ \mathrm{V}, \quad I = 0.20\ \mathrm{A}, \quad F = 0.020\ \mathrm{N}, \quad P = 0.080\ \mathrm{W}`,
            interpret: 'The mechanical power Fv equals the electrical power I²R = 0.2² × 2 = 0.08 W: induction converts work into electrical energy, nothing more.',
            check: r`Flux rate: $d\Phi/dt = BL\,dx/dt = BLv$ ✓.`,
          },
        },
        {
          t: 'example', example: {
            title: 'Worked example 2 — a simple generator',
            style: 'faded',
            situation: r`A 100-turn coil of area $0.010\ \mathrm{m^2}$ rotates at 10 revolutions per second in a $0.10\ \mathrm{T}$ field. Find the peak and rms emf.`,
            known: [r`$N = 100$`, r`$A = 0.010\ \mathrm{m^2}$`, r`$B = 0.10\ \mathrm{T}$`, r`$f = 10\ \mathrm{Hz}$`],
            unknown: r`$\mathcal E_0$, $\mathcal E_{\text{rms}}$`,
            model: 'Flux NBA cos ωt; differentiate.',
            relations: [r`\Phi = BA\cos\omega t \Rightarrow \mathcal E = NBA\omega\sin\omega t`, r`\mathcal E_{\text{rms}} = \mathcal E_0/\sqrt2`],
            substitute: [r`\mathcal E_0 = 100 \times 0.10 \times 0.010 \times 2\pi \times 10\ \mathrm{V}`],
            result: r`\mathcal E_0 = 6.28\ \mathrm{V}, \qquad \mathcal E_{\text{rms}} = 4.44\ \mathrm{V}`,
            interpret: 'The emf is largest when the coil’s plane is parallel to the field — the flux is then zero but changing fastest.',
            check: r`Doubling the speed doubles both the amplitude and the frequency ✓.`,
          },
        },
        { t: 'p', text: r`A changing magnetic field induces an electric field even with no wire present; its field lines form closed loops. In bulk metal it drives {g:eddy-currents|eddy currents}, which heat transformer cores (hence laminations), brake trains and power induction hobs.` },
      ],
    },
    {
      id: 'inductance',
      title: 'Self-inductance and magnetic energy',
      blocks: [
        { t: 'p', text: r`A coil’s own current makes flux through itself, $N\Phi = LI$, where $L$ is its {g:inductance|inductance}. A changing current therefore induces an emf in the coil opposing the change. For a long solenoid, $N\Phi = N(\mu_0 NI/\ell)A$:` },
        { t: 'eq', tex: r`L = \frac{\mu_0 N^2 A}{\ell}, \qquad \mathcal E = -L\frac{di}{dt}, \qquad U = \tfrac12 LI^2, \qquad u_B = \frac{B^2}{2\mu_0}`, kind: 'model', formula: 'f-inductance', symbols: [{ s: 'L', name: 'self-inductance', unit: '\\mathrm{H}' }, { s: 'u_B', name: 'magnetic energy density', unit: '\\mathrm{J/m^3}' }], conditions: 'Long air-cored solenoid; an iron core multiplies L by its relative permeability (non-linearly).' },
        { t: 'p', text: r`In a series RL circuit switched onto a battery, the loop rule $\mathcal E - iR - L\,di/dt = 0$ is the same first-order equation as for RC charging: $i = (\mathcal E/R)(1 - e^{-t/\tau})$ with $\tau = L/R$. A 500-turn solenoid 0.50 m long with cross-section $1.0 \times 10^{-3}\ \mathrm{m^2}$ has $L = 6.3 \times 10^{-4}\ \mathrm{H}$; at 2.0 A it stores 1.3 mJ.` },
        { t: 'interactive', id: 'rl-lab', intro: 'Compare the current rise with the RC charging curve, then open the switch: what limits the voltage spike?' },
        { t: 'callout', kind: 'safety', title: 'Inductive voltage spikes', body: [r`Interrupting the current in a coil — a relay, contactor or motor winding — makes $di/dt$ very large and can produce a voltage spike far above the supply. Circuits use flyback diodes, snubbers or varistors to absorb it. Do not break inductive circuits by hand; switching is done with rated devices.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'fa-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:flux'],
      prompt: r`A loop of area $0.050\ \mathrm{m^2}$ is in a uniform $0.40\ \mathrm{T}$ field at $60°$ to the loop’s normal. What is the flux through it?`, label: 'Φ =',
      answer: { value: 0.01, unit: 'Wb' },
      misconceptions: [{ value: 0.01732, unit: 'Wb', tag: 'model', message: 'Use the cosine of the angle between B and the normal.' }],
      hints: { concept: 'Φ = BA cos θ.', relation: r`$0.40 \times 0.050 \times \cos 60°$`, partial: 'cos 60° = 0.5', solution: '0.010 Wb' },
    },
    {
      id: 'fa-p2', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:faraday'],
      prompt: r`The flux through each turn of a 200-turn coil falls steadily from $0.030\ \mathrm{Wb}$ to zero in $0.10\ \mathrm{s}$. What is the magnitude of the average induced emf?`, label: 'ℰ =',
      answer: { value: 60, unit: 'V' },
      misconceptions: [{ value: 0.3, unit: 'V', tag: 'model', message: 'Multiply by the number of turns N = 200.' }],
      hints: { concept: '|ℰ| = N ΔΦ/Δt.', relation: r`$200 \times 0.030 / 0.10$`, partial: 'ΔΦ/Δt = 0.30 Wb/s', solution: '60 V' },
    },
    {
      id: 'fa-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:lenz'],
      prompt: 'The north pole of a magnet is pushed towards a metal ring. What does the induced current in the ring do?',
      options: [
        { id: 'a', text: 'It makes the ring’s near face a north pole, so the ring repels the magnet', correct: true, explain: 'Lenz: the induced field opposes the increasing flux, which means opposing the approach.' },
        { id: 'b', text: 'It makes the near face a south pole, pulling the magnet in', correct: false, explain: 'That would assist the change and create energy from nothing.' },
        { id: 'c', text: 'Nothing: a ring has no battery', correct: false, explain: 'The changing flux induces an emf and a current in the closed ring.' },
        { id: 'd', text: 'It flows only after the magnet stops', correct: false, explain: 'Current flows only while the flux is changing.' },
      ],
      hints: { concept: 'Lenz’s law.', relation: 'Oppose the change in flux.', partial: 'Flux is increasing.', solution: 'Repulsion: N facing N.' },
    },
    {
      id: 'fa-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:motional-emf'],
      prompt: 'Current from a rod on rails (numbers change each time).', label: 'I =',
      params: { B: { min: 0.1, max: 1, step: 0.1 }, L: { min: 0.1, max: 1, step: 0.1 }, v: { min: 1, max: 10, step: 1 }, R: { min: 2, max: 10, step: 1 } },
      generate: ({ B, L, v, R }) => {
        const emf = B * L * v, I = emf / R;
        return {
          prompt: r`A rod of length $${L}\ \mathrm{m}$ slides at $${v}\ \mathrm{m/s}$ on rails joined by a $${R}\ \Omega$ resistor, in a $${B}\ \mathrm{T}$ field perpendicular to the rails. What current flows?`,
          answer: { value: I, unit: 'A' },
          misconceptions: [{ value: emf, unit: 'A', tag: 'model', message: 'BLv is the emf in volts; divide by R for the current.' }],
          hints: { concept: 'ℰ = BLv, I = ℰ/R.', relation: r`$I = ${B} \times ${L} \times ${v} / ${R}$`, partial: `ℰ = ${fmt(emf)} V`, solution: `${fmt(I)} A` },
          valid: true,
        };
      },
      hints: { concept: 'Motional emf.', relation: 'I = BLv/R.', partial: 'Find ℰ first.', solution: 'BLv/R' },
    },
    {
      id: 'fa-p5', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:inductance'],
      prompt: r`Find the inductance of an air-cored solenoid with 400 turns, cross-sectional area $2.0 \times 10^{-3}\ \mathrm{m^2}$ and length $0.25\ \mathrm{m}$.`, label: 'L =',
      answer: { value: 1.6085e-3, unit: 'H' },
      misconceptions: [{ value: 4.0212e-6, unit: 'H', tag: 'model', message: 'Inductance goes as N²: the turns both make the field and catch the flux.' }],
      hints: { concept: 'L = μ₀N²A/ℓ.', relation: r`$4\pi \times 10^{-7} \times 400^2 \times 2.0 \times 10^{-3} / 0.25$`, partial: r`$N^2 = 1.6 \times 10^5$`, solution: '1.6 mH' },
    },
    {
      id: 'fa-p6', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:rl-circuit'],
      prompt: r`A $0.50\ \mathrm{H}$ inductor with $20\ \Omega$ total resistance is switched onto a $12\ \mathrm{V}$ supply.`,
      steps: [
        { id: 's1', prompt: 'Time constant.', label: 'τ =', answer: { value: 0.025, unit: 's' }, errorIfWrong: 'inverted', misconceptions: [{ value: 40, unit: 's', tag: 'inverted', message: 'τ = L/R, not R/L.' }] },
        { id: 's2', prompt: 'Final current.', label: 'I =', answer: { value: 0.6, unit: 'A' }, errorIfWrong: 'arithmetic', misconceptions: [] },
        { id: 's3', prompt: 'Energy stored at the final current.', label: 'U =', answer: { value: 0.09, unit: 'J' }, errorIfWrong: 'algebra', misconceptions: [{ value: 0.18, unit: 'J', tag: 'algebra', message: 'U = ½LI²: include the ½.' }] },
      ],
      hints: { concept: 'τ = L/R; I = ℰ/R; U = ½LI².', relation: r`$\tau = 0.50/20$`, partial: 'I = 12/20', solution: '25 ms; 0.60 A; 0.090 J' },
    },
    {
      id: 'fa-p7', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:generator'],
      prompt: r`A 50-turn coil of area $0.020\ \mathrm{m^2}$ rotates at $50\ \mathrm{Hz}$ in a $0.20\ \mathrm{T}$ field. What is the peak emf?`, label: 'ℰ₀ =',
      answer: { value: 62.83, unit: 'V' },
      misconceptions: [{ value: 10, unit: 'V', tag: 'model', message: 'Use the angular speed ω = 2πf, not f.' }],
      hints: { concept: 'ℰ₀ = NBAω.', relation: r`$50 \times 0.20 \times 0.020 \times 2\pi \times 50$`, partial: 'ω = 314 rad/s', solution: '62.8 V' },
    },
  ],
  review: {
    points: [
      'Φ = ∫B·dA (BA cos θ); ℰ = −N dΦ/dt; Lenz: the induced current opposes the change.',
      'Motional emf BLv; the braking force BIL makes mechanical power equal electrical power.',
      'Generator: ℰ = NBAω sin ωt; changing B also induces electric fields and eddy currents.',
      'L = μ₀N²A/ℓ; ℰ = −L di/dt; U = ½LI²; RL circuits have τ = L/R.',
    ],
  },
  connections: [
    { id: 'hs-induction', relation: 'foundation', note: 'Induction described qualitatively.' },
    { id: 'el-inductance', relation: 'foundation', note: 'Inductors in practical circuits.' },
    { id: 'col-rc-circuits', relation: 'parallel', note: 'The same first-order equation with τ = RC.' },
    { id: 'col-ac-circuits', relation: 'extension', note: 'Inductors and capacitors driven by AC.' },
    { id: 'el-generators-motors', relation: 'application', note: 'Generators and back-emf in machines.' },
  ],
  sources: [
    { source: 'osx-up2', locator: 'Chapter 13 “Electromagnetic Induction”, sections 13.1 “Faraday’s Law”, 13.2 “Lenz’s Law”, 13.3 “Motional Emf”, 13.4 “Induced Electric Fields”, 13.5 “Eddy Currents” and 13.6 “Electric Generators and Back Emf”', usedFor: 'Flux, Faraday and Lenz, motional emf, induced fields, eddy currents, generators.' },
    { source: 'osx-up2', locator: 'Chapter 14 “Inductance”, sections 14.2 “Self-Inductance and Inductors”, 14.3 “Energy in a Magnetic Field” and 14.4 “RL Circuits”', usedFor: 'Self-inductance of a solenoid, magnetic energy, RL circuits.' },
  ],
  glossary: ['magnetic-flux', 'electromagnetic-induction', 'lenz-law', 'motional-emf', 'inductance', 'eddy-currents'],
  formulas: ['f-faraday', 'f-motional-emf', 'f-inductance', 'f-inductor-energy'],
};

export const colAcCircuits: Lesson = {
  kind: 'lesson',
  id: 'col-ac-circuits',
  version: 1,
  track: 'col',
  module: 'col-m11',
  title: 'AC circuits and phasors',
  bgTitle: 'Променливотокови вериги и фазори',
  status: 'learner-ready',
  summary: 'Phase relations in resistors, inductors and capacitors derived with calculus; reactance; the series RLC circuit by phasors and complex impedance; average power and power factor; resonance, quality factor and bandwidth.',
  minutes: 60,
  objectives: [
    'Derive the 90° phase shifts of inductors and capacitors from v = L di/dt and i = C dv/dt.',
    'Analyse a series RLC circuit: |Z|, current and phase, using phasors or Z = R + j(X_L − X_C).',
    'Calculate average power P = V_rms I_rms cos φ = I²_rms R.',
    'Find the resonant frequency, quality factor and bandwidth of a series RLC circuit.',
  ],
  prerequisites: { required: ['col-faraday', 'el-ac-rms', 'math-complex'], optional: ['el-impedance', 'el-phasors'] },
  math: [
    { skill: 'Complex numbers', why: 'Impedance as R + jX; modulus and argument.', unit: 'math-complex' },
    { skill: 'Derivatives of sine and cosine', why: 'v = L di/dt gives a 90° shift.', unit: 'math-derivatives' },
  ],
  opening: {
    question: 'A radio picks out one station from hundreds broadcasting at once. Turning the dial changes a capacitor. How can a coil and a capacitor respond strongly to one frequency and almost ignore the rest?',
    body: [
      r`**School-level foundation.** {l:el-impedance|Impedance} and {l:el-phasors|Phasors} (electrician track) gave reactance, impedance and phasor diagrams as working tools. **What this lesson adds:** the calculus behind the phase shifts, complex impedance as the general method, and resonance with its quality factor.`,
      r`The same mathematics describes a driven mass on a spring: resonance is a general property of systems that can store energy in two forms and swap it back and forth.`,
    ],
  },
  sections: [
    {
      id: 'elements',
      title: 'R, L and C with sinusoidal current',
      blocks: [
        { t: 'p', text: r`Let the current be $i = I_0\sin\omega t$. Across a resistor $v_R = RI_0\sin\omega t$, in phase. Across an inductor $v_L = L\,di/dt = \omega L I_0\cos\omega t$ — a quarter-cycle ahead. For a capacitor $v_C = q/C = -(I_0/\omega C)\cos\omega t$ — a quarter-cycle behind. The amplitude ratios are the {g:reactance|reactances}:` },
        { t: 'eq', tex: r`X_L = \omega L, \qquad X_C = \frac{1}{\omega C}, \qquad Z = R + j\left(\omega L - \frac{1}{\omega C}\right), \qquad |Z| = \sqrt{R^2 + (X_L - X_C)^2}, \qquad \tan\varphi = \frac{X_L - X_C}{R}`, kind: 'consequence', formula: 'f-rlc-series', symbols: [{ s: '\\omega', name: 'angular frequency 2πf', unit: '\\mathrm{rad/s}' }, { s: '\\varphi', name: 'phase by which the voltage leads the current', unit: '\\mathrm{rad}' }, { s: 'j', name: 'imaginary unit, j² = −1', unit: '1' }], conditions: 'Steady sinusoidal state of a linear series circuit; transients have died away.' },
        { t: 'p', text: r`On a {g:phasor|phasor} diagram the three voltages are arrows rotating at $\omega$: $V_R$ along the current, $V_L$ ahead of it by 90°, $V_C$ behind it by 90°. The supply voltage is their vector sum. In complex notation the same addition is automatic: $Z_R = R$, $Z_L = j\omega L$, $Z_C = 1/(j\omega C)$, and series impedances simply add (see {l:math-complex|Complex numbers}).` },
        { t: 'interactive', id: 'impedance-lab', props: { complex: true }, intro: 'Set R, L and C and read the complex impedance. Which frequency makes the imaginary part vanish?' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — a series RLC circuit at 50 Hz',
            situation: r`$R = 20\ \Omega$, $L = 0.20\ \mathrm{H}$ and $C = 47\ \mu\mathrm{F}$ are in series across $230\ \mathrm{V}$, $50\ \mathrm{Hz}$ (a simulation). Find $X_L$, $X_C$, $|Z|$, the current and the phase.`,
            known: [r`$\omega = 2\pi \times 50 = 314.2\ \mathrm{rad/s}$`, r`$V = 230\ \mathrm{V}$ rms`],
            unknown: r`$|Z|$, $I$, $\varphi$`,
            model: 'Ideal components, steady state.',
            relations: [r`X_L = \omega L,\ X_C = 1/(\omega C)`, r`|Z| = \sqrt{R^2 + (X_L - X_C)^2}`, r`I = V/|Z|`],
            substitute: [r`X_L = 62.83\ \Omega, \quad X_C = \frac{1}{314.2 \times 47 \times 10^{-6}} = 67.73\ \Omega`, r`|Z| = \sqrt{20^2 + (-4.90)^2}`],
            result: r`|Z| = 20.6\ \Omega, \qquad I = 11.2\ \mathrm{A}, \qquad \varphi = -13.7°`,
            interpret: 'The capacitive reactance slightly exceeds the inductive, so the circuit is slightly capacitive and the current leads the voltage by 13.7°.',
            check: r`$|Z| \ge R$ always ✓; nearly cancelling reactances make $|Z|$ close to $R$.`,
          },
        },
      ],
    },
    {
      id: 'resonance',
      title: 'Power and resonance',
      blocks: [
        { t: 'p', text: r`Only the resistor dissipates energy on average; inductor and capacitor store it and give it back each cycle. The average power is $P = V_{\text{rms}}I_{\text{rms}}\cos\varphi = I_{\text{rms}}^2 R$, with $\cos\varphi$ the power factor.` },
        { t: 'p', text: r`As the frequency varies, $X_L$ rises and $X_C$ falls. Where they are equal the reactances cancel, $|Z| = R$, the current peaks at $V/R$ and is in phase with the voltage: {g:resonance|resonance}. The sharpness is measured by the {g:quality-factor|quality factor}:` },
        { t: 'eq', tex: r`f_0 = \frac{1}{2\pi\sqrt{LC}}, \qquad Q = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}, \qquad \Delta f = \frac{f_0}{Q}`, kind: 'consequence', formula: 'f-rlc-series', symbols: [{ s: 'Q', name: 'quality factor', unit: '1' }, { s: '\\Delta f', name: 'bandwidth between the half-power frequencies', unit: '\\mathrm{Hz}' }], conditions: 'Series RLC; Δf = f₀/Q is exact for the half-power points of a series circuit.' },
        { t: 'figure', figure: { fig: 'resonance-curves', caption: 'Resonance curves for three resistances.', alt: 'Graph of current against frequency from 20 to 100 Hz for L = 0.1 H, C = 100 µF and 230 V, with R = 5, 10 and 30 Ω. All three curves peak at 50.3 Hz, marked f₀; the R = 5 Ω peak is tallest and narrowest, the R = 30 Ω curve low and broad.' } },
        { t: 'interactive', id: 'rlc-resonance-lab', intro: 'Predict first. Then lower R and watch the peak; change C and watch f₀ move.' },
        {
          t: 'example', example: {
            title: 'Worked example 2 — resonance and Q',
            style: 'faded',
            situation: r`$L = 0.10\ \mathrm{H}$, $C = 100\ \mu\mathrm{F}$ and $R = 10\ \Omega$ are in series. Find $f_0$, $Q$ and the bandwidth; and the voltage across the inductor at resonance with a $230\ \mathrm{V}$ supply.`,
            known: [r`$LC = 1.0 \times 10^{-5}\ \mathrm{s^2}$`, r`$\sqrt{L/C} = 31.6\ \Omega$`],
            unknown: r`$f_0$, $Q$, $\Delta f$, $V_L$`,
            model: 'Ideal series RLC.',
            relations: [r`f_0 = \frac{1}{2\pi\sqrt{LC}}`, r`Q = \frac{1}{R}\sqrt{\frac LC}`, r`V_L = I_0 X_L = \frac{V}{R}\,\omega_0 L = QV`],
            substitute: [r`f_0 = \frac{1}{2\pi \times 3.162 \times 10^{-3}}\ \mathrm{Hz}`, r`Q = 31.62/10`],
            result: r`f_0 = 50.3\ \mathrm{Hz}, \quad Q = 3.16, \quad \Delta f = 15.9\ \mathrm{Hz}, \quad V_L = 727\ \mathrm{V}`,
            interpret: 'At resonance the inductor and capacitor voltages are each Q times the supply, cancelling each other: a resonant circuit can develop dangerous voltages from a modest source.',
            check: r`$X_L = X_C = 31.6\ \Omega$ at 50.3 Hz ✓.`,
          },
        },
        { t: 'callout', kind: 'safety', title: 'Mains and resonance', body: [r`Mains voltage is lethal, and in a resonant circuit individual component voltages can be several times the supply. These calculations and labs are simulations; real circuits are built and tested only by qualified people using rated components and isolated, protected supplies.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'rlc-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:reactance'],
      prompt: r`What is the reactance of a $10\ \mu\mathrm{F}$ capacitor at $50\ \mathrm{Hz}$?`, label: 'X_C =',
      answer: { value: 318.3, unit: 'Ω' },
      misconceptions: [{ value: 3.1416e-3, unit: 'Ω', tag: 'inverted', message: 'X_C = 1/(2πfC): take the reciprocal.' }],
      hints: { concept: 'X_C = 1/(ωC).', relation: r`$1/(2\pi \times 50 \times 10 \times 10^{-6})$`, partial: r`$\omega C = 3.14 \times 10^{-3}$ S`, solution: '318 Ω' },
    },
    {
      id: 'rlc-p2', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:reactance'],
      prompt: r`What is the reactance of a $0.30\ \mathrm{H}$ inductor at $50\ \mathrm{Hz}$?`, label: 'X_L =',
      answer: { value: 94.25, unit: 'Ω' },
      misconceptions: [{ value: 15, unit: 'Ω', tag: 'model', message: 'X_L = ωL = 2πfL: include the 2π.' }],
      hints: { concept: 'X_L = 2πfL.', relation: r`$2\pi \times 50 \times 0.30$`, partial: 'ω = 314 rad/s', solution: '94.2 Ω' },
    },
    {
      id: 'rlc-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:phase'],
      prompt: 'In a purely inductive AC circuit, how is the current related to the voltage?',
      options: [
        { id: 'a', text: 'It lags the voltage by 90°', correct: true, explain: 'v = L di/dt: the voltage peaks when the current is changing fastest, a quarter-cycle before the current peaks.' },
        { id: 'b', text: 'It leads the voltage by 90°', correct: false, explain: 'That is the capacitor.' },
        { id: 'c', text: 'It is in phase with the voltage', correct: false, explain: 'Only for a resistor.' },
        { id: 'd', text: 'It is 180° out of phase', correct: false, explain: 'The shift is a quarter-cycle, not a half.' },
      ],
      hints: { concept: 'v = L di/dt.', relation: 'Derivative of sin is cos.', partial: 'cos is ahead of sin by 90°.', solution: 'Current lags by 90°.' },
    },
    {
      id: 'rlc-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:resonance'],
      prompt: 'Resonant frequency of an LC combination (numbers change each time).', label: 'f₀ =',
      params: { L: { min: 10, max: 500, step: 10 }, C: { min: 10, max: 500, step: 10 } },
      generate: ({ L, C }) => {
        const f0 = 1 / (2 * Math.PI * Math.sqrt(L * 1e-3 * C * 1e-6));
        return {
          prompt: r`A series circuit contains $L = ${L}\ \mathrm{mH}$ and $C = ${C}\ \mu\mathrm{F}$. At what frequency does it resonate?`,
          answer: { value: f0, unit: 'Hz' },
          misconceptions: [{ value: f0 * 2 * Math.PI, unit: 'Hz', tag: 'model', message: '1/√(LC) is the angular frequency ω₀ in rad/s; divide by 2π for hertz.' }],
          hints: { concept: 'X_L = X_C at f₀ = 1/(2π√(LC)).', relation: r`$f_0 = 1/(2\pi\sqrt{${L} \times 10^{-3} \times ${C} \times 10^{-6}})$`, partial: `ω₀ = ${fmt(f0 * 2 * Math.PI)} rad/s`, solution: `${fmt(f0)} Hz` },
          valid: true,
        };
      },
      hints: { concept: 'Resonance.', relation: 'f₀ = 1/(2π√(LC)).', partial: 'Convert mH and µF.', solution: '1/(2π√(LC))' },
    },
    {
      id: 'rlc-p5', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:rlc'],
      prompt: r`A series circuit has $R = 30\ \Omega$, $X_L = 80\ \Omega$ and $X_C = 40\ \Omega$, across $230\ \mathrm{V}$ rms.`,
      steps: [
        { id: 's1', prompt: 'Magnitude of the impedance.', label: '|Z| =', answer: { value: 50, unit: 'Ω' }, errorIfWrong: 'model', misconceptions: [{ value: 150, unit: 'Ω', tag: 'model', message: 'Reactances and resistance are 90° apart: |Z| = √(R² + (X_L − X_C)²).' }] },
        { id: 's2', prompt: 'Rms current.', label: 'I =', answer: { value: 4.6, unit: 'A' }, errorIfWrong: 'arithmetic', misconceptions: [] },
        { id: 's3', prompt: 'Average power.', label: 'P =', answer: { value: 634.8, unit: 'W' }, errorIfWrong: 'model', misconceptions: [{ value: 1058, unit: 'W', tag: 'model', message: 'VI is the apparent power; the real power is I²R (or VI cos φ).' }] },
        { id: 's4', prompt: 'Phase angle of the voltage relative to the current.', label: 'φ =', answer: { value: 53.13, unit: '°' }, errorIfWrong: 'arithmetic', misconceptions: [] },
      ],
      hints: { concept: '|Z| from the impedance triangle; P = I²R; tan φ = (X_L − X_C)/R.', relation: r`$|Z| = \sqrt{30^2 + 40^2}$`, partial: '|Z| = 50 Ω', solution: '50 Ω; 4.6 A; 635 W; 53.1°' },
    },
    {
      id: 'rlc-p6', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:q-factor'],
      prompt: r`What is the quality factor of a series circuit with $R = 5.0\ \Omega$, $L = 0.20\ \mathrm{H}$ and $C = 20\ \mu\mathrm{F}$?`, label: 'Q =',
      answer: { value: 20, unit: '' },
      misconceptions: [{ value: 400, unit: '', tag: 'algebra', message: 'Q = √(L/C)/R: take the square root of L/C.' }],
      hints: { concept: 'Q = (1/R)√(L/C).', relation: r`$\sqrt{0.20/(20 \times 10^{-6})}/5.0$`, partial: r`$\sqrt{L/C} = 100\ \Omega$`, solution: '20' },
    },
    {
      id: 'rlc-p7', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:ac-power'],
      prompt: r`A load draws $5.0\ \mathrm{A}$ rms from $230\ \mathrm{V}$ rms with the current lagging by $30°$. What is the average power?`, label: 'P =',
      answer: { value: 995.9, unit: 'W' },
      misconceptions: [{ value: 1150, unit: 'W', tag: 'model', message: 'VI is the apparent power (VA); multiply by the power factor cos φ.' }],
      hints: { concept: 'P = VI cos φ.', relation: r`$230 \times 5.0 \times \cos 30°$`, partial: 'cos 30° = 0.866', solution: '996 W' },
    },
  ],
  review: {
    points: [
      'Resistor in phase; inductor voltage leads current by 90°; capacitor voltage lags by 90°.',
      'X_L = ωL, X_C = 1/(ωC); Z = R + j(X_L − X_C); |Z| = √(R² + (X_L − X_C)²); tan φ = (X_L − X_C)/R.',
      'P = V_rms I_rms cos φ = I²_rms R.',
      'Resonance f₀ = 1/(2π√(LC)): Z = R, current maximal; Q = √(L/C)/R; bandwidth f₀/Q; V_L = V_C = QV.',
    ],
  },
  connections: [
    { id: 'el-impedance', relation: 'foundation', note: 'Reactance and impedance as working tools.' },
    { id: 'el-phasors', relation: 'foundation', note: 'Complex phasors for electricians.' },
    { id: 'math-complex', relation: 'application', note: 'Complex impedance.' },
    { id: 'col-shm', relation: 'parallel', note: 'Resonance of a driven oscillator; the LC circuit is the electrical spring and mass.' },
    { id: 'el-power-factor', relation: 'application', note: 'Power factor in installations.' },
  ],
  sources: [
    { source: 'osx-up2', locator: 'Chapter 15 “Alternating-Current Circuits”, sections 15.2 “Simple AC Circuits”, 15.3 “RLC Series Circuits with AC”, 15.4 “Power in an AC Circuit” and 15.5 “Resonance in an AC Circuit”', usedFor: 'Phase relations, reactance, series RLC, power, resonance and Q.' },
    { source: 'osx-up2', locator: 'Chapter 14 “Inductance”, section 14.5 “Oscillations in an LC Circuit”', usedFor: 'Energy exchange between L and C behind resonance.' },
  ],
  glossary: ['reactance', 'impedance', 'phasor', 'resonance', 'quality-factor', 'complex-impedance'],
  formulas: ['f-reactance', 'f-impedance', 'f-rlc-series', 'f-resonance', 'f-complex-impedance'],
};
