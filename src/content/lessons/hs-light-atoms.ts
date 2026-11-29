import type { Lesson } from '../types';

const r = String.raw;

export const hsLightReflection: Lesson = {
  kind: 'lesson',
  id: 'hs-light-reflection',
  version: 1,
  track: 'hs',
  module: 'hs-m10',
  title: 'Light and reflection',
  bgTitle: 'Светлина и отражение',
  status: 'learner-ready',
  summary: 'Light as an electromagnetic wave travelling in straight lines at 3.0 × 10⁸ m/s; the electromagnetic spectrum; rays and shadows; the law of reflection; images in plane mirrors; specular and diffuse reflection.',
  minutes: 40,
  objectives: [
    'Describe light as an electromagnetic wave and place visible light in the spectrum.',
    'Use the ray model to explain shadows and the law of reflection.',
    'Describe the image in a plane mirror (virtual, upright, same size, same distance behind).',
    'Distinguish specular from diffuse reflection.',
  ],
  prerequisites: { required: ['math-geometry'], optional: ['hs-waves'] },
  math: [
    { skill: 'Angles', why: 'Angles of incidence and reflection are measured from the normal.', unit: 'math-geometry' },
    { skill: 'Scientific notation', why: 'c = 3.0 × 10⁸ m/s; wavelengths in nm.', unit: 'math-powers' },
  ],
  opening: {
    question: 'Sunlight takes about eight minutes to reach us. When you look in a mirror, where exactly is the face you see — and why can you see this page from any angle, but your reflection only in a mirror?',
    body: [
      r`Light is an electromagnetic wave, travelling at about $3.0 \times 10^8\ \mathrm{m/s}$ in a vacuum — fast enough to cross the 150 million km from the Sun in about 500 seconds. For most everyday purposes we can forget its wave nature and treat it as rays travelling in straight lines.`,
      r`With rays and one simple law, reflection explains mirrors, periscopes, the shine on a polished surface and why rough paper reflects light in all directions.`,
    ],
  },
  sections: [
    {
      id: 'nature',
      title: 'Light and the electromagnetic spectrum',
      blocks: [
        { t: 'p', text: r`Visible light is a small part of the {g:electromagnetic-spectrum|electromagnetic spectrum}: transverse waves of electric and magnetic fields that need no medium and all travel at $c = 3.0 \times 10^8\ \mathrm{m/s}$ in a vacuum. Visible wavelengths run from about 400 nm (violet) to 700 nm (red). Shorter wavelengths (ultraviolet, X-rays, gamma rays) carry more energy per photon; longer ones (infrared, microwaves, radio) less.` },
        { t: 'figure', figure: { fig: 'em-spectrum', caption: 'The electromagnetic spectrum. Visible light is a narrow band between ultraviolet and infrared.', alt: 'A row of boxes from long to short wavelength: radio (over 1 mm), microwave, infrared, visible (400–700 nm, shown as a rainbow gradient), ultraviolet, X-rays, gamma (under 0.01 nm). An arrow indicates increasing frequency and photon energy to the right.' } },
        {
          t: 'example', example: {
            title: 'Worked example 1 — light from the Sun',
            situation: r`How long does sunlight take to travel the $1.5 \times 10^{11}\ \mathrm{m}$ from the Sun to the Earth?`,
            known: [r`$d = 1.5 \times 10^{11}\ \mathrm{m}$`, r`$c = 3.0 \times 10^8\ \mathrm{m/s}$`],
            unknown: r`$t$`,
            model: 'Light travels at constant speed c through (nearly) empty space.',
            relations: [r`t = d/c`],
            substitute: [r`t = \frac{1.5 \times 10^{11}}{3.0 \times 10^8}\ \mathrm{s}`],
            result: r`t = 500\ \mathrm{s} \approx 8.3\ \mathrm{min}`,
            interpret: 'We see the Sun as it was about eight minutes ago.',
            check: r`Powers of ten: $10^{11}/10^8 = 10^3$ ✓.`,
          },
        },
      ],
    },
    {
      id: 'reflection',
      title: 'The law of reflection',
      blocks: [
        { t: 'p', text: r`A ray striking a surface is described by its angle to the **normal**, the line at right angles to the surface. The {g:law-of-reflection|law of reflection}: the angle of reflection equals the angle of incidence, and the incident ray, the normal and the reflected ray lie in the same plane.` },
        { t: 'figure', figure: { fig: 'reflection-law', caption: 'Angles are measured from the normal, not from the mirror.', alt: 'A mirror with a dashed normal; an incident ray arriving at 40° to the normal and a reflected ray leaving at 40° on the other side.' } },
        { t: 'p', text: r`A smooth surface such as a mirror or still water reflects a parallel beam as a parallel beam (**specular** reflection), so it forms images. A rough surface such as paper has tiny facets at all angles, so it scatters light in every direction (**diffuse** reflection): you can see the page from anywhere, but no image.` },
        { t: 'callout', kind: 'misconception', title: 'Measuring from the mirror', body: [r`If a ray makes 30° with the mirror surface, the angle of incidence is 60°, not 30°. Always measure from the normal.`] },
      ],
    },
    {
      id: 'mirror',
      title: 'Images in a plane mirror',
      blocks: [
        { t: 'p', text: r`Rays from an object reflect from a mirror into the eye. The brain traces them back in straight lines, and they appear to come from a point behind the mirror. That point is a **virtual image**: no light actually reaches it, and it cannot be projected on a screen. A plane mirror's image is upright, the same size as the object, as far behind the mirror as the object is in front, and laterally inverted (left and right swapped).` },
        { t: 'figure', figure: { fig: 'plane-mirror', caption: 'Rays from the object reflect into the eye; traced back, they appear to come from a virtual image the same distance behind the mirror.', alt: 'A candle in front of a vertical mirror and its faint virtual image the same distance behind it. A ray from the candle reflects off the mirror into an eye; a dashed line continues the reflected ray back to the image.' } },
        {
          t: 'example', example: {
            title: 'Worked example 2 — walking towards a mirror',
            style: 'faded',
            situation: r`You stand $1.5\ \mathrm{m}$ in front of a wall mirror. How far are you from your image? You then step $0.5\ \mathrm{m}$ closer. How far are you from your image now?`,
            known: [r`object distance $1.5\ \mathrm{m}$, then $1.0\ \mathrm{m}$`],
            unknown: r`distance to the image`,
            model: 'Plane mirror: image as far behind as the object is in front.',
            relations: [r`\text{distance to image} = 2 \times \text{distance to mirror}`],
            substitute: [r`2 \times 1.5\ \mathrm{m},\quad 2 \times 1.0\ \mathrm{m}`],
            result: r`3.0\ \mathrm{m}, \text{ then } 2.0\ \mathrm{m}`,
            interpret: 'Stepping 0.5 m closer brings you 1.0 m closer to your image, because the image moves too.',
            check: r`Image and object are symmetric about the mirror ✓.`,
          },
        },
      ],
    },
  ],
  practice: [
    {
      id: 'refl-p1', kind: 'numeric', format: 'diagram', difficulty: 1, skills: ['phys:reflection'],
      prompt: r`A ray strikes a mirror at $30°$ to the mirror's surface. What is the angle of reflection?`, label: 'r =',
      answer: { value: 60, unit: '°' },
      misconceptions: [{ value: 30, unit: '°', tag: 'reading', message: 'Angles are measured from the NORMAL: 90° − 30° = 60°.' }],
      hints: { concept: 'Measure from the normal.', relation: r`$i = 90° - 30°$; $r = i$`, partial: r`$i = 60°$`, solution: '60°' },
    },
    {
      id: 'refl-p2', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:plane-mirror'],
      prompt: 'Which describes the image formed by a plane mirror?',
      options: [
        { id: 'a', text: 'Virtual, upright, same size, as far behind the mirror as the object is in front', correct: true, explain: 'All four properties.' },
        { id: 'b', text: 'Real, inverted, smaller', correct: false, explain: 'That describes a camera lens image of a distant object.' },
        { id: 'c', text: 'Virtual, upright, magnified', correct: false, explain: 'A plane mirror does not magnify.' },
        { id: 'd', text: 'Real, upright, on the mirror surface', correct: false, explain: 'The image is behind the mirror and cannot be projected.' },
      ],
      hints: { concept: 'Trace the rays back.', relation: 'Symmetry about the mirror.', partial: 'Can it be put on a screen?', solution: 'Option a.' },
    },
    {
      id: 'refl-p3', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:speed-of-light'],
      prompt: r`The Moon is $3.84 \times 10^8\ \mathrm{m}$ away. How long does light take to travel from the Moon to the Earth?`, label: 't =',
      answer: { value: 1.28, unit: 's' },
      misconceptions: [{ value: 2.56, unit: 's', tag: 'model', message: 'That is there and back (as in laser ranging). One way: d/c.' }],
      hints: { concept: 't = d/c.', relation: r`$3.84 \times 10^8 / 3.0 \times 10^8$`, partial: '1.28', solution: '1.28 s' },
    },
    {
      id: 'refl-p4', kind: 'param', format: 'numerical', difficulty: 1, skills: ['phys:plane-mirror'],
      prompt: 'Distance from a person to their image (numbers change each time).', label: 'distance =',
      params: { d: { min: 0.5, max: 5, step: 0.5 } },
      generate: ({ d }) => ({
        prompt: r`A person stands $${d.toFixed(1)}\ \mathrm{m}$ in front of a plane mirror. How far is the person from their image?`,
        answer: { value: 2 * d, unit: 'm' },
        misconceptions: [{ value: d, unit: 'm', tag: 'model', message: 'That is the distance to the mirror. The image is as far BEHIND the mirror.' }],
        hints: { concept: 'Image distance = object distance, on the other side.', relation: r`$2 \times ${d.toFixed(1)}$`, partial: 'Double it.', solution: `${(2 * d).toFixed(1)} m` },
        valid: d > 0,
      }),
      hints: { concept: 'Image distance = object distance, on the other side.', relation: '2d', partial: 'Double it.', solution: '2d' },
    },
    {
      id: 'refl-p5', kind: 'multistep', format: 'diagram', difficulty: 2, skills: ['phys:reflection'],
      prompt: r`Two plane mirrors meet at a right angle. A ray strikes the first mirror with an angle of incidence of $30°$, reflects, and then strikes the second mirror.`,
      steps: [
        { id: 's1', prompt: 'Angle of reflection at the first mirror.', label: 'r₁ =', answer: { value: 30, unit: '°' }, errorIfWrong: 'model', misconceptions: [{ value: 60, unit: '°', tag: 'reading', message: 'Angle of reflection = angle of incidence (from the normal).' }] },
        { id: 's2', prompt: 'Angle of incidence at the second mirror.', label: 'i₂ =', answer: { value: 60, unit: '°' }, errorIfWrong: 'model', misconceptions: [{ value: 30, unit: '°', tag: 'model', message: 'The second mirror’s normal is perpendicular to the first mirror’s normal: 90° − 30°.' }] },
      ],
      hints: { concept: 'The two normals are at right angles.', relation: r`$i_2 = 90° - r_1$`, partial: r`$r_1 = 30°$`, solution: '30°; 60° — the ray leaves parallel to how it came (a corner reflector)' },
    },
    {
      id: 'refl-p6', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:diffuse-reflection'],
      prompt: 'Why can you read a sheet of paper from any angle but not see your face in it?',
      options: [
        { id: 'a', text: 'Its rough surface reflects light diffusely in all directions', correct: true, explain: 'Each tiny facet obeys the law of reflection, but the facets point every way.' },
        { id: 'b', text: 'Paper absorbs all light', correct: false, explain: 'White paper reflects most light.' },
        { id: 'c', text: 'Paper does not obey the law of reflection', correct: false, explain: 'Every facet does; the surface is just rough.' },
        { id: 'd', text: 'Paper emits its own light', correct: false, explain: 'It only reflects.' },
      ],
      hints: { concept: 'Specular vs diffuse.', relation: 'Surface roughness.', partial: 'Many facets at random angles.', solution: 'Diffuse reflection.' },
    },
    {
      id: 'refl-p7', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:wave-equation'],
      prompt: r`Green light has a frequency of $5.6 \times 10^{14}\ \mathrm{Hz}$. What is its wavelength?`, label: 'λ =',
      answer: { value: 5.357e-7, unit: 'm' },
      misconceptions: [{ value: 1.867e6, unit: 'm', tag: 'inverted', message: 'λ = c/f, not f/c.' }],
      hints: { concept: 'λ = c/f.', relation: r`$3.0 \times 10^8 / 5.6 \times 10^{14}$`, partial: r`$\approx 5.4 \times 10^{-7}\ \mathrm{m}$`, solution: '5.4 × 10⁻⁷ m = 536 nm' },
    },
  ],
  review: {
    points: [
      'Light is an electromagnetic wave; c = 3.0 × 10⁸ m/s in a vacuum; visible 400–700 nm.',
      'Rays travel in straight lines; angles are measured from the normal.',
      'Law of reflection: angle of reflection = angle of incidence.',
      'Plane mirror image: virtual, upright, same size, same distance behind, laterally inverted.',
      'Smooth surfaces reflect specularly (images); rough surfaces diffusely.',
    ],
  },
  connections: [
    { id: 'hs-waves', relation: 'foundation', note: 'Light as a transverse wave; v = fλ.' },
    { id: 'hs-refraction', relation: 'extension', note: 'Light crossing a boundary between materials.' },
    { id: 'hs-quantum-intro', relation: 'extension', note: 'Light also behaves as particles: photons.' },
    { id: 'el-ev-storage-res', relation: 'application', note: 'Solar panels convert light energy to electrical energy.' },
  ],
  sources: [
    { source: 'osx-cp2e', locator: 'Chapter 25 “Geometric Optics”, sections 25.1 “The Ray Aspect of Light” and 25.2 “The Law of Reflection”; Chapter 24 “Electromagnetic Waves”, section 24.3 “The Electromagnetic Spectrum”', usedFor: 'Ray model, law of reflection, plane mirrors, spectrum.' },
    { source: 'osx-physics', locator: 'Chapter 15 “Light”, section 15.1 “The Electromagnetic Spectrum”; Chapter 16 “Mirrors and Lenses”, section 16.1 “Reflection”', usedFor: 'School-level framing.' },
  ],
  glossary: ['electromagnetic-spectrum', 'law-of-reflection', 'virtual-image', 'wavelength'],
  formulas: ['f-reflection', 'f-wave-speed'],
};

export const hsRefraction: Lesson = {
  kind: 'lesson',
  id: 'hs-refraction',
  version: 1,
  track: 'hs',
  module: 'hs-m10',
  title: 'Refraction',
  bgTitle: 'Пречупване на светлината',
  status: 'learner-ready',
  summary: 'Light slows down in materials; refractive index n = c/v; Snell’s law; bending towards or away from the normal; apparent depth; dispersion and rainbows; total internal reflection, the critical angle and optical fibres.',
  minutes: 45,
  objectives: [
    'Define refractive index and relate it to the speed of light in a material.',
    'Use Snell’s law n₁ sin θ₁ = n₂ sin θ₂.',
    'Explain total internal reflection and calculate the critical angle.',
    'Explain dispersion, rainbows and optical fibres.',
  ],
  prerequisites: { required: ['hs-light-reflection', 'math-trig'], optional: ['hs-waves'] },
  math: [
    { skill: 'Sine and inverse sine', why: 'Snell’s law and the critical angle.', unit: 'math-trig' },
    { skill: 'Ratios', why: 'n = c/v.', unit: 'math-fractions-ratios' },
  ],
  opening: {
    question: 'A straw in a glass of water looks bent at the surface, and a swimming pool looks shallower than it is. Light is not being bent by the water’s surface tension — so what is happening?',
    body: [
      r`Light travels more slowly in water and glass than in air. When it crosses a boundary at an angle, one side of the wavefront slows before the other, and the direction of travel changes: **refraction**. Our eyes assume light travels in straight lines, so the straw and the pool floor appear to be where the straight-line extensions of the rays lead.`,
      r`Refraction is the basis of lenses, eyes and cameras, of rainbows, and — in its extreme form, total internal reflection — of the optical fibres that carry internet data.`,
    ],
  },
  sections: [
    {
      id: 'snell',
      title: 'Refractive index and Snell’s law',
      blocks: [
        { t: 'eq', tex: r`n = \frac{c}{v}, \qquad n_1 \sin\theta_1 = n_2 \sin\theta_2`, kind: 'law', formula: 'f-snell', symbols: [{ s: 'n', name: 'refractive index (≥ 1)', unit: '1' }, { s: 'v', name: 'speed of light in the material', unit: '\\mathrm{m/s}' }, { s: '\\theta_1, \\theta_2', name: 'angles to the normal in each medium', unit: '°' }], conditions: 'Snell’s law for one colour (n depends slightly on wavelength).' },
        { t: 'p', text: r`The {g:refractive-index|refractive index} tells how many times slower light travels in a material than in a vacuum: air 1.0003 (≈ 1.00), water 1.33, glass about 1.5, diamond 2.42. Entering a material with a higher index, light bends **towards** the normal; entering a lower index, **away** from it. A ray along the normal does not bend at all.` },
        { t: 'interactive', id: 'refraction-lab', intro: 'Predict first. Then send light from glass into air and increase the angle past about 42°.' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — light entering glass',
            situation: r`A ray in air strikes a glass block ($n = 1.50$) at $40°$ to the normal. Find the angle of refraction and the speed of light in the glass.`,
            known: [r`$n_1 = 1.00$, $\theta_1 = 40°$`, r`$n_2 = 1.50$`],
            unknown: r`$\theta_2$ and $v$`,
            model: 'Snell’s law at a flat boundary; one colour.',
            relations: [r`\sin\theta_2 = \frac{n_1 \sin\theta_1}{n_2}`, r`v = c/n`],
            substitute: [r`\sin\theta_2 = \frac{1.00 \times \sin 40°}{1.50} = 0.429`, r`v = \frac{3.0 \times 10^8}{1.50}\ \mathrm{m/s}`],
            result: r`\theta_2 \approx 25.4°, \qquad v = 2.0 \times 10^8\ \mathrm{m/s}`,
            interpret: 'The ray bends towards the normal as it slows down.',
            check: r`$\theta_2 < \theta_1$ when entering a denser medium ✓.`,
          },
        },
      ],
    },
    {
      id: 'tir',
      title: 'Total internal reflection',
      blocks: [
        { t: 'p', text: r`Going from a higher index to a lower one (glass to air), the ray bends away from the normal. As the angle of incidence grows, the refracted ray approaches 90°. At the **critical angle** $c$ it skims along the surface; beyond it there is no refracted ray at all, and all the light reflects: {g:total-internal-reflection|total internal reflection} (TIR).` },
        { t: 'eq', tex: r`\sin c = \frac{n_2}{n_1} \qquad (n_1 > n_2)`, kind: 'consequence', formula: 'f-critical-angle', conditions: 'From Snell’s law with θ₂ = 90°; for glass into air, c ≈ 42°.' },
        { t: 'figure', figure: { fig: 'fibre-tir', caption: 'In an optical fibre, light is trapped in the core by repeated total internal reflection.', alt: 'A long glass fibre with a core and cladding; a light ray zig-zags along the core, reflecting off the core–cladding boundary each time.' } },
        {
          t: 'example', example: {
            title: 'Worked example 2 — the critical angle of glass',
            style: 'faded',
            situation: r`Find the critical angle for light going from glass ($n = 1.50$) into air.`,
            known: [r`$n_1 = 1.50$`, r`$n_2 = 1.00$`],
            unknown: r`$c$`,
            model: 'Snell’s law with refraction angle 90°.',
            relations: [r`\sin c = n_2/n_1`],
            substitute: [r`\sin c = \frac{1.00}{1.50} = 0.667`],
            result: r`c \approx 41.8°`,
            interpret: 'A 45° prism therefore reflects light totally, which is how binoculars and periscopes fold their light path.',
            check: r`$\sin c < 1$ only because $n_1 > n_2$ ✓.`,
          },
        },
        { t: 'p', text: r`**Dispersion**: the refractive index is slightly larger for violet than for red light, so a prism spreads white light into a spectrum. Raindrops do the same, with a reflection inside each drop: a rainbow.` },
      ],
    },
  ],
  practice: [
    {
      id: 'refr-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:refractive-index'],
      prompt: r`Water has $n = 1.33$. What is the speed of light in water?`, label: 'v =',
      answer: { value: 2.256e8, unit: 'm/s' },
      misconceptions: [{ value: 3.99e8, unit: 'm/s', tag: 'inverted', message: 'v = c/n: light is SLOWER in water.' }],
      hints: { concept: 'n = c/v.', relation: r`$v = c/n$`, partial: r`$3.0 \times 10^8/1.33$`, solution: '2.26 × 10⁸ m/s' },
    },
    {
      id: 'refr-p2', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:snell'],
      prompt: r`Light passes from air into water ($n = 1.33$) at $30°$ to the normal. What is the angle of refraction?`, label: 'θ₂ =',
      answer: { value: 22.08, unit: '°' },
      misconceptions: [{ value: 41.68, unit: '°', tag: 'inverted', message: 'Divide by n₂: sin θ₂ = sin 30°/1.33.' }],
      hints: { concept: 'Snell’s law.', relation: r`$\sin\theta_2 = \sin 30°/1.33$`, partial: r`$0.5/1.33 = 0.376$`, solution: '22.1°' },
    },
    {
      id: 'refr-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:refraction'],
      prompt: 'A ray of light passes from glass into air at an angle smaller than the critical angle. It:',
      options: [
        { id: 'a', text: 'bends away from the normal', correct: true, explain: 'Entering a medium of lower n, it speeds up and bends away.' },
        { id: 'b', text: 'bends towards the normal', correct: false, explain: 'That happens entering a denser medium.' },
        { id: 'c', text: 'goes straight on', correct: false, explain: 'Only along the normal.' },
        { id: 'd', text: 'is totally internally reflected', correct: false, explain: 'Only beyond the critical angle.' },
      ],
      hints: { concept: 'Faster medium: away from the normal.', relation: r`$n_1 > n_2 \Rightarrow \theta_2 > \theta_1$`, partial: 'Glass 1.5 → air 1.0.', solution: 'Away from the normal.' },
    },
    {
      id: 'refr-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:critical-angle'],
      prompt: 'Critical angle into air (numbers change each time).', label: 'c =',
      params: { n: { min: 1.3, max: 2.4, step: 0.1 } },
      generate: ({ n }) => ({
        prompt: r`A transparent material has refractive index $${n.toFixed(1)}$. What is its critical angle for light going into air?`,
        answer: { value: (Math.asin(1 / n) * 180) / Math.PI, unit: '°' },
        misconceptions: [{ value: (Math.acos(1 / n) * 180) / Math.PI, unit: '°', tag: 'model', message: 'Use sin c = 1/n (inverse sine), not cosine.' }],
        hints: { concept: 'sin c = n₂/n₁.', relation: r`$c = \sin^{-1}(1/${n.toFixed(1)})$`, partial: r`$1/${n.toFixed(1)} = ${(1 / n).toFixed(3)}$`, solution: `${((Math.asin(1 / n) * 180) / Math.PI).toFixed(1)}°` },
        valid: n > 1,
      }),
      hints: { concept: 'sin c = n₂/n₁.', relation: 'c = sin⁻¹(1/n)', partial: 'Find 1/n.', solution: 'sin⁻¹(1/n)' },
    },
    {
      id: 'refr-p5', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:refractive-index', 'phys:critical-angle'],
      prompt: r`Light travels at $2.0 \times 10^8\ \mathrm{m/s}$ in a certain plastic.`,
      steps: [
        { id: 's1', prompt: 'Refractive index of the plastic.', label: 'n =', answer: { value: 1.5, unit: '' }, errorIfWrong: 'inverted', misconceptions: [{ value: 0.6667, unit: '', tag: 'inverted', message: 'n = c/v ≥ 1.' }] },
        { id: 's2', prompt: 'Critical angle for light leaving the plastic into air.', label: 'c =', answer: { value: 41.81, unit: '°' }, errorIfWrong: 'model', misconceptions: [{ value: 48.19, unit: '°', tag: 'model', message: 'sin c = 1/n, not cos c.' }] },
      ],
      hints: { concept: 'n from speeds, then sin c = 1/n.', relation: r`$n = c/v$`, partial: r`$3.0/2.0$`, solution: '1.50; 41.8°' },
    },
    {
      id: 'refr-p6', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:tir'],
      prompt: 'Why does light stay inside an optical fibre even when the fibre is gently curved?',
      options: [
        { id: 'a', text: 'It meets the core boundary at more than the critical angle, so it is totally internally reflected', correct: true, explain: 'The core has a higher index than the cladding.' },
        { id: 'b', text: 'The outside of the fibre is a silvered mirror', correct: false, explain: 'Metal mirrors absorb a few % per reflection; fibres rely on TIR, which loses nothing.' },
        { id: 'c', text: 'Light always follows curved glass', correct: false, explain: 'Light travels straight between reflections.' },
        { id: 'd', text: 'The light is refracted out and back in again', correct: false, explain: 'Refraction out would lose the light.' },
      ],
      hints: { concept: 'TIR needs n₁ > n₂ and θ > c.', relation: 'Core n > cladding n.', partial: 'Each reflection is total.', solution: 'Total internal reflection.' },
    },
    {
      id: 'refr-p7', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:snell'],
      prompt: r`Light enters a diamond ($n = 2.42$) from air at $60°$ to the normal. What is the angle of refraction?`, label: 'θ₂ =',
      answer: { value: 20.97, unit: '°' },
      misconceptions: [{ value: 60, unit: '°', tag: 'model', message: 'The ray bends towards the normal on entering the diamond.' }],
      hints: { concept: 'Snell’s law.', relation: r`$\sin\theta_2 = \sin 60°/2.42$`, partial: r`$0.866/2.42 = 0.358$`, solution: '21.0°' },
    },
  ],
  review: {
    points: [
      'Refractive index n = c/v; light slows down in denser optical media.',
      'Snell’s law: n₁ sin θ₁ = n₂ sin θ₂; towards the normal entering higher n, away entering lower n.',
      'Critical angle: sin c = n₂/n₁ (n₁ > n₂); beyond it, total internal reflection.',
      'Dispersion: n depends on colour — prisms and rainbows. Optical fibres use TIR.',
    ],
  },
  connections: [
    { id: 'hs-light-reflection', relation: 'foundation', note: 'Rays, normals and angles.' },
    { id: 'hs-lenses', relation: 'extension', note: 'Lenses bend light by refraction.' },
    { id: 'hs-waves', relation: 'foundation', note: 'A change of wave speed at a boundary.' },
    { id: 'math-trig', relation: 'foundation', note: 'Sine and inverse sine.' },
  ],
  sources: [
    { source: 'osx-cp2e', locator: 'Chapter 25 “Geometric Optics”, sections 25.3 “The Law of Refraction”, 25.4 “Total Internal Reflection” and 25.5 “Dispersion: The Rainbow and Prisms”', usedFor: 'Refractive index, Snell’s law, critical angle, fibres, dispersion.' },
    { source: 'osx-physics', locator: 'Chapter 16 “Mirrors and Lenses”, section 16.2 “Refraction”', usedFor: 'School-level framing.' },
  ],
  glossary: ['refractive-index', 'total-internal-reflection', 'critical-angle'],
  formulas: ['f-snell', 'f-critical-angle'],
};

export const hsLenses: Lesson = {
  kind: 'lesson',
  id: 'hs-lenses',
  version: 1,
  track: 'hs',
  module: 'hs-m10',
  title: 'Mirrors and lenses',
  bgTitle: 'Огледала и лещи',
  status: 'learner-ready',
  summary: 'Converging and diverging lenses, focal length and power, ray diagrams, the thin-lens equation and magnification, real and virtual images; the camera, the magnifying glass, the eye and corrective lenses; curved mirrors in outline.',
  minutes: 50,
  objectives: [
    'Draw ray diagrams for a converging lens with the principal rays.',
    'Use 1/f = 1/d_o + 1/d_i and m = −d_i/d_o, interpreting signs as real/virtual and inverted/upright.',
    'Explain how a camera, a magnifying glass and the eye form images.',
    'Explain short and long sight and their correction; use lens power in dioptres.',
  ],
  prerequisites: { required: ['hs-refraction'], optional: ['math-fractions-ratios'] },
  math: [
    { skill: 'Adding reciprocals', why: '1/f = 1/d_o + 1/d_i.', unit: 'math-fractions-ratios' },
    { skill: 'Signed quantities', why: 'Negative image distance = virtual image.', unit: 'math-arithmetic' },
  ],
  opening: {
    question: 'A magnifying glass makes a stamp look bigger and the right way up. Hold the same lens at arm’s length and the room behind it appears small and upside down. How can one lens do both?',
    body: [
      r`A converging lens bends rays towards its axis. Whether the result is an upright, magnified virtual image or an inverted, real one depends only on where the object is relative to the lens's focal point. One equation and three special rays capture all the cases.`,
      r`The same physics describes cameras, projectors, microscopes, spectacles and your own eyes.`,
    ],
  },
  sections: [
    {
      id: 'lenses',
      title: 'Converging and diverging lenses',
      blocks: [
        { t: 'p', text: r`A **converging** (convex) lens, thicker in the middle, bends parallel rays so that they meet at the **focal point** F; its distance from the lens is the {g:focal-length|focal length} $f$. A **diverging** (concave) lens, thinner in the middle, spreads parallel rays so that they appear to come from a focal point on the near side ($f$ negative). The **power** of a lens, $P = 1/f$ in dioptres (D) with $f$ in metres, is what opticians prescribe.` },
        { t: 'p', text: r`Ray diagrams use three easy rays from the top of the object: (1) parallel to the axis, then through F on the far side; (2) through the centre of the lens, undeviated; (3) through F on the near side, then parallel. Where they meet (or appear to meet) is the top of the image.` },
        { t: 'figure', figure: { fig: 'lens-rays', props: { f: 100, dObj: 250 }, caption: 'Object beyond 2F: the image is real, inverted and smaller — as in a camera.', alt: 'A converging lens with focal points F and 2F marked on both sides. An object arrow beyond 2F on the left; a ray parallel to the axis bends through F on the right; a ray through the centre continues straight. They meet between F and 2F on the right, forming a smaller inverted image.' } },
      ],
    },
    {
      id: 'equation',
      title: 'The thin-lens equation',
      blocks: [
        { t: 'eq', tex: r`\frac{1}{f} = \frac{1}{d_o} + \frac{1}{d_i}, \qquad m = -\frac{d_i}{d_o}`, kind: 'model', formula: 'f-thin-lens', symbols: [{ s: 'd_o', name: 'object distance', unit: '\\mathrm{m}' }, { s: 'd_i', name: 'image distance (positive: real, far side; negative: virtual, same side)', unit: '\\mathrm{m}' }, { s: 'm', name: 'magnification (negative: inverted)', unit: '1' }], conditions: 'Thin lens, rays close to the axis; “real is positive” sign convention.' },
        { t: 'interactive', id: 'lens-lab', intro: 'Predict first. Then move the object from far away to inside F, and watch the image change from small and inverted to large and upright.' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — a camera lens',
            situation: r`An object is $25\ \mathrm{cm}$ from a converging lens of focal length $10\ \mathrm{cm}$. Find the image distance and the magnification, and describe the image.`,
            known: [r`$f = 10\ \mathrm{cm}$`, r`$d_o = 25\ \mathrm{cm}$`],
            unknown: r`$d_i$, $m$`,
            model: 'Thin converging lens.',
            relations: [r`\frac{1}{d_i} = \frac{1}{f} - \frac{1}{d_o}`, r`m = -d_i/d_o`],
            substitute: [r`\frac{1}{d_i} = \frac{1}{10} - \frac{1}{25} = \frac{3}{50}`],
            result: r`d_i \approx 16.7\ \mathrm{cm}, \qquad m \approx -0.67`,
            interpret: 'Real (can be focused on a sensor), inverted, two-thirds the size.',
            check: r`Object beyond 2F (20 cm) gives an image between F and 2F ✓.`,
          },
        },
        {
          t: 'example', example: {
            title: 'Worked example 2 — a magnifying glass',
            style: 'faded',
            situation: r`A stamp is held $6.0\ \mathrm{cm}$ from a magnifying glass of focal length $10\ \mathrm{cm}$. Find the image distance and magnification.`,
            known: [r`$f = 10\ \mathrm{cm}$`, r`$d_o = 6.0\ \mathrm{cm}$`],
            unknown: r`$d_i$, $m$`,
            model: 'Thin converging lens; object inside F.',
            relations: [r`\frac{1}{d_i} = \frac{1}{f} - \frac{1}{d_o}`, r`m = -d_i/d_o`],
            substitute: [r`\frac{1}{d_i} = \frac{1}{10} - \frac{1}{6.0} = -\frac{1}{15}`],
            result: r`d_i = -15\ \mathrm{cm}, \qquad m = +2.5`,
            interpret: 'Negative image distance: a virtual image on the same side as the stamp; positive m: upright and 2.5 times larger.',
            check: r`Object inside F always gives a virtual, upright, magnified image ✓.`,
          },
        },
      ],
    },
    {
      id: 'eye',
      title: 'The eye, cameras and corrective lenses',
      blocks: [
        { t: 'p', text: r`The eye focuses light mainly with the curved cornea, fine-tuned by the lens, onto the retina, where a real, inverted image forms (the brain turns it the right way up). Muscles change the lens's shape to focus at different distances (**accommodation**). In **short sight** (myopia) the eye focuses distant objects in front of the retina; a diverging lens corrects it. In **long sight** distant objects are fine but near ones focus behind the retina; a converging lens corrects it. A camera works like the eye, but focuses by moving the lens.` },
        { t: 'callout', kind: 'note', title: 'Curved mirrors', body: [r`A concave mirror converges light like a converging lens (car headlights, shaving mirrors, telescopes); a convex mirror diverges it, giving a wide field of view with smaller upright images (car wing mirrors, shop security mirrors). The same equation applies with mirror focal lengths.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'lens-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:lens-power'],
      prompt: r`A converging lens has a focal length of $25\ \mathrm{cm}$. What is its power?`, label: 'P =',
      answer: { value: 4, unit: 'D' },
      misconceptions: [{ value: 0.04, unit: 'D', tag: 'unit', message: 'Use f in metres: 0.25 m.' }],
      hints: { concept: 'P = 1/f with f in metres.', relation: r`$P = 1/0.25$`, partial: '4', solution: '+4 D' },
    },
    {
      id: 'lens-p2', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:thin-lens'],
      prompt: r`An object is $60\ \mathrm{cm}$ from a converging lens of focal length $20\ \mathrm{cm}$. How far from the lens is the image?`, label: 'd_i =',
      answer: { value: 0.3, unit: 'm' },
      misconceptions: [{ value: 0.15, unit: 'm', tag: 'algebra', message: 'Subtract the reciprocals: 1/d_i = 1/20 − 1/60.' }, { value: 0.4, unit: 'm', tag: 'algebra', message: 'Distances do not simply subtract: use reciprocals.' }],
      hints: { concept: 'Thin-lens equation.', relation: r`$1/d_i = 1/f - 1/d_o$`, partial: r`$3/60 - 1/60 = 2/60$`, solution: '30 cm' },
    },
    {
      id: 'lens-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:images'],
      prompt: 'The image formed on a camera sensor by a distant scene is:',
      options: [
        { id: 'a', text: 'real, inverted and smaller', correct: true, explain: 'Object far beyond 2F: image just beyond F, real and diminished.' },
        { id: 'b', text: 'virtual, upright and larger', correct: false, explain: 'That is a magnifying glass.' },
        { id: 'c', text: 'real, upright and the same size', correct: false, explain: 'Real images from a single lens are inverted.' },
        { id: 'd', text: 'virtual, inverted and smaller', correct: false, explain: 'A virtual image could not be recorded on the sensor.' },
      ],
      hints: { concept: 'Where is the object relative to 2F?', relation: 'Far beyond.', partial: 'Can the image be caught on a screen?', solution: 'Real, inverted, smaller.' },
    },
    {
      id: 'lens-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:thin-lens'],
      prompt: 'Image distance for a converging lens (numbers change each time).', label: 'd_i =',
      params: { f: { min: 5, max: 20, step: 5 }, k: { min: 3, max: 6, step: 1 } },
      generate: ({ f, k }) => {
        const dO = f * k / 2 + f; // always beyond F
        const di = 1 / (1 / f - 1 / dO);
        return {
          prompt: r`An object is $${dO}\ \mathrm{cm}$ from a converging lens of focal length $${f}\ \mathrm{cm}$. Find the image distance.`,
          answer: { value: di / 100, unit: 'm' },
          misconceptions: [{ value: 1 / (1 / f + 1 / dO) / 100, unit: 'm', tag: 'algebra', message: '1/d_i = 1/f − 1/d_o (subtract).' }],
          hints: { concept: 'Thin-lens equation.', relation: r`$1/d_i = 1/${f} - 1/${dO}$`, partial: 'Subtract the reciprocals, then invert.', solution: `${di.toFixed(1)} cm` },
          valid: dO > f,
        };
      },
      hints: { concept: 'Thin-lens equation.', relation: '1/d_i = 1/f − 1/d_o', partial: 'Invert at the end.', solution: '1/(1/f − 1/d_o)' },
    },
    {
      id: 'lens-p5', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:thin-lens', 'phys:magnification'],
      prompt: r`A slide projector lens ($f = 10\ \mathrm{cm}$) forms a sharp image on a screen $3.0\ \mathrm{m}$ from the lens.`,
      steps: [
        { id: 's1', prompt: 'Distance from the slide to the lens.', label: 'd_o =', answer: { value: 0.1034, unit: 'm' }, errorIfWrong: 'algebra', misconceptions: [{ value: 0.0968, unit: 'm', tag: 'algebra', message: '1/d_o = 1/f − 1/d_i = 1/10 − 1/300.' }] },
        { id: 's2', prompt: 'Size of the magnification.', label: '|m| =', answer: { value: 29, unit: '', relTol: 0.02 }, errorIfWrong: 'model', misconceptions: [{ value: 30, unit: '', tag: 'model', message: 'Use d_i/d_o = 300/10.34, not 300/10.' }] },
      ],
      hints: { concept: 'Solve for d_o, then m = d_i/d_o.', relation: r`$1/d_o = 1/f - 1/d_i$`, partial: r`$1/10 - 1/300 = 29/300$`, solution: '10.3 cm; about 29 times' },
    },
    {
      id: 'lens-p6', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:eye'],
      prompt: 'A short-sighted person sees near objects clearly but distant ones blurred. Which lens corrects this?',
      options: [
        { id: 'a', text: 'A diverging lens (negative power)', correct: true, explain: 'The eye converges too strongly; a diverging lens spreads the rays a little first.' },
        { id: 'b', text: 'A converging lens (positive power)', correct: false, explain: 'That corrects long sight.' },
        { id: 'c', text: 'A flat glass plate', correct: false, explain: 'It would not change the focus.' },
        { id: 'd', text: 'No lens can help', correct: false, explain: 'Spectacles and contact lenses correct it routinely.' },
      ],
      hints: { concept: 'Where does the image form for distant objects?', relation: 'In front of the retina.', partial: 'Weaken the convergence.', solution: 'Diverging lens.' },
    },
    {
      id: 'lens-p7', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:thin-lens'],
      prompt: r`A converging lens forms a real image $15\ \mathrm{cm}$ from it of an object $30\ \mathrm{cm}$ away. What is its focal length?`, label: 'f =',
      answer: { value: 0.1, unit: 'm' },
      misconceptions: [{ value: 0.45, unit: 'm', tag: 'algebra', message: 'Add the reciprocals, not the distances.' }, { value: 0.3, unit: 'm', tag: 'algebra', message: '1/f = 1/30 + 1/15 = 3/30.' }],
      hints: { concept: 'Thin-lens equation.', relation: r`$1/f = 1/30 + 1/15$`, partial: r`$= 3/30$`, solution: '10 cm' },
    },
  ],
  review: {
    points: [
      'Converging lenses bring parallel rays to a focus F; diverging lenses spread them; P = 1/f in dioptres.',
      'Ray diagrams: parallel → through F; through the centre → straight on.',
      '1/f = 1/d_o + 1/d_i; m = −d_i/d_o. Positive d_i: real, inverted. Negative d_i: virtual, upright.',
      'Object beyond F: real image (camera, eye, projector). Inside F: virtual magnified image (magnifier).',
      'Short sight: diverging lens; long sight: converging lens.',
    ],
  },
  connections: [
    { id: 'hs-refraction', relation: 'foundation', note: 'Lenses work by refraction.' },
    { id: 'math-fractions-ratios', relation: 'foundation', note: 'Adding reciprocals.' },
    { id: 'hs-light-reflection', relation: 'parallel', note: 'Curved mirrors focus by reflection.' },
  ],
  sources: [
    { source: 'osx-cp2e', locator: 'Chapter 25 “Geometric Optics”, sections 25.6 “Image Formation by Lenses” and 25.7 “Image Formation by Mirrors”; Chapter 26 “Vision and Optical Instruments”, sections 26.1 “Physics of the Eye” and 26.2 “Vision Correction”', usedFor: 'Ray diagrams, thin-lens equation, magnification, eye and vision correction.' },
    { source: 'osx-physics', locator: 'Chapter 16 “Mirrors and Lenses”, section 16.3 “Lenses”', usedFor: 'School-level framing.' },
  ],
  glossary: ['focal-length', 'virtual-image', 'real-image', 'refractive-index'],
  formulas: ['f-thin-lens'],
};

export const hsAtoms: Lesson = {
  kind: 'lesson',
  id: 'hs-atoms',
  version: 1,
  track: 'hs',
  module: 'hs-m11',
  title: 'Atoms',
  bgTitle: 'Атоми',
  status: 'learner-ready',
  summary: 'How the nuclear model was discovered; protons, neutrons and electrons; atomic and mass numbers and isotopes; energy levels and line spectra.',
  minutes: 45,
  objectives: [
    'Describe how Rutherford’s scattering experiment led to the nuclear model of the atom.',
    'Give the numbers of protons, neutrons and electrons from the notation ᴬ_ZX, and explain isotopes.',
    'Explain line spectra in terms of electrons moving between energy levels.',
    'Calculate the energy and wavelength of a photon emitted in a transition.',
  ],
  prerequisites: { required: ['hs-charge-field'], optional: ['hs-light-reflection'] },
  math: [
    { skill: 'Scientific notation', why: 'Atomic sizes and energies.', unit: 'math-powers' },
    { skill: 'Subtraction with negatives', why: 'Energy levels are negative.', unit: 'math-arithmetic' },
  ],
  opening: {
    question: 'In 1909 Geiger and Marsden fired alpha particles at gold foil a few hundred atoms thick. Almost all went straight through — but about one in eight thousand bounced back. Rutherford said it was “as if you fired a 15-inch shell at a piece of tissue paper and it came back and hit you.” What did it reveal?',
    body: [
      r`It revealed that the atom is almost entirely empty space, with nearly all its mass and all its positive charge concentrated in a tiny nucleus about 100 000 times smaller than the atom. The earlier “plum pudding” model, with positive charge spread through the atom, could not bounce anything back.`,
      r`The nuclear atom, refined by Bohr's energy levels and later by quantum mechanics, explains chemistry, the colours of street lights and fireworks, and the spectral fingerprints that tell astronomers what stars are made of.`,
    ],
  },
  sections: [
    {
      id: 'structure',
      title: 'Inside the atom',
      blocks: [
        { t: 'figure', figure: { fig: 'atom-model', caption: 'The nuclear model (not to scale): a tiny nucleus of protons and neutrons, surrounded by electrons.', alt: 'A lithium-7 atom: a small central cluster of 3 protons and 4 neutrons, with 3 electrons on dashed orbits around it; a key gives the charge and mass of the proton, neutron and electron.' } },
        { t: 'p', text: r`The {g:nucleus|nucleus} contains protons (charge $+e$) and neutrons (no charge), together called nucleons, each with a mass of about 1 atomic mass unit. Electrons (charge $-e$, mass about 1/1836 u) occupy the space around it. A neutral atom has equal numbers of protons and electrons; an ion has gained or lost electrons.` },
        { t: 'p', text: r`An element is fixed by its **atomic number** $Z$, the number of protons. The **mass number** $A$ is the number of nucleons. The notation $^{A}_{Z}\mathrm{X}$ gives both; the number of neutrons is $N = A - Z$. {g:isotope|Isotopes} are atoms of the same element (same $Z$) with different numbers of neutrons: carbon-12 and carbon-14, or uranium-235 and uranium-238. They behave identically in chemistry but differ in mass and nuclear stability.` },
        {
          t: 'example', example: {
            title: 'Worked example 1 — uranium-235',
            situation: r`How many protons, neutrons and electrons are in a neutral atom of $^{235}_{92}\mathrm{U}$?`,
            known: [r`$A = 235$`, r`$Z = 92$`],
            unknown: r`numbers of protons, neutrons, electrons`,
            model: 'Neutral atom: electrons = protons.',
            relations: [r`N = A - Z`],
            substitute: [r`N = 235 - 92`],
            result: r`92\ \text{protons},\ 143\ \text{neutrons},\ 92\ \text{electrons}`,
            interpret: 'Uranium-238 has the same 92 protons but 146 neutrons.',
            check: r`$92 + 143 = 235$ ✓.`,
          },
        },
      ],
    },
    {
      id: 'spectra',
      title: 'Energy levels and spectra',
      blocks: [
        { t: 'p', text: r`Electrons in an atom can only have certain energies, its **energy levels**. An electron dropping from a higher level to a lower one emits a photon carrying exactly the energy difference; absorbing a photon of exactly the right energy lifts it up. Because each element has its own set of levels, each emits and absorbs its own pattern of wavelengths: a **line spectrum**, as unique as a fingerprint. Energies at this scale are measured in {g:electronvolt|electronvolts}: $1\ \mathrm{eV} = 1.602 \times 10^{-19}\ \mathrm{J}$.` },
        { t: 'eq', tex: r`E_{\text{photon}} = E_{\text{upper}} - E_{\text{lower}} = h f = \frac{hc}{\lambda}`, kind: 'law', formula: 'f-transition', conditions: 'h = 6.626 × 10⁻³⁴ J s; hydrogen levels (Bohr model): E_n = −13.6 eV/n².' },
        { t: 'figure', figure: { fig: 'energy-levels', caption: 'Hydrogen’s energy levels. Jumps down to n = 2 give its four visible lines.', alt: 'Horizontal lines for hydrogen levels n = 1 (−13.6 eV), 2 (−3.40), 3 (−1.51), 4 (−0.85) and higher, converging towards 0 eV. Coloured arrows show jumps from n = 3, 4, 5 and 6 down to n = 2, labelled 657, 487, 434 and 410 nm.' } },
        {
          t: 'example', example: {
            title: 'Worked example 2 — hydrogen’s red line',
            style: 'faded',
            situation: r`An electron in hydrogen drops from $n = 3$ ($-1.51\ \mathrm{eV}$) to $n = 2$ ($-3.40\ \mathrm{eV}$). Find the photon energy and wavelength.`,
            known: [r`$E_3 = -1.51\ \mathrm{eV}$, $E_2 = -3.40\ \mathrm{eV}$`, r`$hc = 1.99 \times 10^{-25}\ \mathrm{J\,m}$`],
            unknown: r`$E$ and $\lambda$`,
            model: 'Bohr energy levels; one photon per transition.',
            relations: [r`E = E_3 - E_2`, r`\lambda = hc/E`],
            substitute: [r`E = -1.51 - (-3.40) = 1.89\ \mathrm{eV} = 3.03 \times 10^{-19}\ \mathrm{J}`, r`\lambda = \frac{1.99 \times 10^{-25}}{3.03 \times 10^{-19}}\ \mathrm{m}`],
            result: r`E \approx 1.89\ \mathrm{eV}, \qquad \lambda \approx 656\ \mathrm{nm}\ \text{(red)}`,
            interpret: 'The red H-alpha line seen in glowing hydrogen and in nebulae.',
            check: r`Between 400 and 700 nm: visible ✓.`,
          },
        },
      ],
    },
  ],
  practice: [
    {
      id: 'atom-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:nuclide'],
      prompt: r`How many neutrons are in a nucleus of $^{37}_{17}\mathrm{Cl}$?`, label: 'N =',
      answer: { value: 20, unit: '' },
      misconceptions: [{ value: 37, unit: '', tag: 'reading', message: '37 is the mass number (protons + neutrons).' }, { value: 54, unit: '', tag: 'algebra', message: 'Subtract: N = A − Z.' }],
      hints: { concept: 'Neutrons = mass number − atomic number.', relation: r`$N = A - Z$`, partial: r`$37 - 17$`, solution: '20' },
    },
    {
      id: 'atom-p2', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:rutherford'],
      prompt: 'Most alpha particles passed straight through the gold foil. What did this show?',
      options: [
        { id: 'a', text: 'Atoms are mostly empty space', correct: true, explain: 'Nothing deflected most of them.' },
        { id: 'b', text: 'Gold atoms have no nucleus', correct: false, explain: 'The rare large deflections showed a dense nucleus.' },
        { id: 'c', text: 'Alpha particles have no charge', correct: false, explain: 'They are positively charged.' },
        { id: 'd', text: 'The positive charge is spread evenly through the atom', correct: false, explain: 'That model could not explain the back-scattering.' },
      ],
      hints: { concept: 'What does passing straight through imply?', relation: 'Little in the way.', partial: 'The rare bounces show the nucleus.', solution: 'Mostly empty space.' },
    },
    {
      id: 'atom-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:isotopes'],
      prompt: 'Carbon-12 and carbon-14 are isotopes. They have:',
      options: [
        { id: 'a', text: 'the same number of protons and different numbers of neutrons', correct: true, explain: '6 protons each; 6 and 8 neutrons.' },
        { id: 'b', text: 'the same number of neutrons and different numbers of protons', correct: false, explain: 'Different protons would mean different elements.' },
        { id: 'c', text: 'different numbers of electrons only', correct: false, explain: 'That describes ions.' },
        { id: 'd', text: 'identical nuclei', correct: false, explain: 'Their mass numbers differ.' },
      ],
      hints: { concept: 'Same element = same Z.', relation: 'Mass numbers differ.', partial: 'A − Z differs.', solution: 'Same protons, different neutrons.' },
    },
    {
      id: 'atom-p4', kind: 'param', format: 'numerical', difficulty: 1, skills: ['phys:nuclide'],
      prompt: 'Neutrons in a nucleus (numbers change each time).', label: 'N =',
      params: { Z: { min: 6, max: 90, step: 1 }, extra: { min: 0, max: 50, step: 1 } },
      generate: ({ Z, extra }) => {
        const A = 2 * Z + Math.round(extra * Z / 90);
        return {
          prompt: r`A nucleus has atomic number $${Z}$ and mass number $${A}$. How many neutrons does it contain?`,
          answer: { value: A - Z, unit: '' },
          misconceptions: [{ value: A + Z, unit: '', tag: 'algebra', message: 'Subtract: N = A − Z.' }],
          hints: { concept: 'N = A − Z.', relation: r`$${A} - ${Z}$`, partial: 'Subtract.', solution: `${A - Z}` },
          valid: A > Z,
        };
      },
      hints: { concept: 'N = A − Z.', relation: 'A − Z', partial: 'Subtract.', solution: 'A − Z' },
    },
    {
      id: 'atom-p5', kind: 'multistep', format: 'multi-step', difficulty: 3, skills: ['phys:energy-levels'],
      prompt: r`An electron in hydrogen falls from $n = 4$ ($-0.85\ \mathrm{eV}$) to $n = 2$ ($-3.40\ \mathrm{eV}$).`,
      steps: [
        { id: 's1', prompt: 'Photon energy.', label: 'E =', answer: { value: 2.55, unit: 'eV' }, errorIfWrong: 'sign', misconceptions: [{ value: 4.25, unit: 'eV', tag: 'sign', message: 'Subtract the levels: −0.85 − (−3.40).' }] },
        { id: 's2', prompt: 'Wavelength of the photon.', label: 'λ =', answer: { value: 4.866e-7, unit: 'm' }, errorIfWrong: 'unit', misconceptions: [{ value: 7.795e-26, unit: 'm', tag: 'unit', message: 'Convert eV to joules before dividing: × 1.602 × 10⁻¹⁹.' }] },
      ],
      hints: { concept: 'Energy difference, then λ = hc/E.', relation: r`$\lambda = hc/E$`, partial: r`$E = 2.55 \times 1.602 \times 10^{-19}\ \mathrm{J}$`, solution: '2.55 eV; 487 nm (blue-green)' },
    },
    {
      id: 'atom-p6', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:spectra'],
      prompt: 'Why does each element have its own characteristic line spectrum?',
      options: [
        { id: 'a', text: 'Each element has its own set of electron energy levels, so its own photon energies', correct: true, explain: 'Photon energies equal level differences.' },
        { id: 'b', text: 'Heavier atoms always glow redder', correct: false, explain: 'Colour is not set by mass.' },
        { id: 'c', text: 'Each element contains a different coloured dye', correct: false, explain: 'Spectra come from atomic structure.' },
        { id: 'd', text: 'The nucleus vibrates at one frequency', correct: false, explain: 'Optical lines come from electron transitions.' },
      ],
      hints: { concept: 'Where do the photons come from?', relation: 'Electron jumps between levels.', partial: 'Levels differ between elements.', solution: 'Option a.' },
    },
  ],
  review: {
    points: [
      'Rutherford scattering showed a tiny, dense, positive nucleus in a mostly empty atom.',
      'Protons (+e), neutrons (0) in the nucleus; electrons (−e) around it.',
      'ᴬ_ZX: Z protons, A nucleons, N = A − Z neutrons. Isotopes: same Z, different N.',
      'Electrons occupy energy levels; transitions emit or absorb photons with E = hf = hc/λ.',
      'Each element has a characteristic line spectrum.',
    ],
  },
  connections: [
    { id: 'hs-charge-field', relation: 'foundation', note: 'Electric forces hold atoms together.' },
    { id: 'hs-nuclear', relation: 'extension', note: 'Unstable nuclei and radioactivity.' },
    { id: 'hs-quantum-intro', relation: 'extension', note: 'Photons and the quantum picture.' },
    { id: 'el-conductors-insulators', relation: 'application', note: 'Free electrons in metals explain conduction.' },
  ],
  sources: [
    { source: 'osx-cp2e', locator: 'Chapter 30 “Atomic Physics”, sections 30.1 “Discovery of the Atom” and 30.3 “Bohr’s Theory of the Hydrogen Atom”; Chapter 31 “Radioactivity and Nuclear Physics”, section 31.3 “Substructure of the Nucleus”', usedFor: 'Rutherford scattering, nuclear model, Bohr levels and spectra, nuclide notation and isotopes.' },
    { source: 'osx-physics', locator: 'Chapter 22 “The Atom”, section 22.1 “The Structure of the Atom”', usedFor: 'School-level framing.' },
  ],
  glossary: ['nucleus', 'isotope', 'electronvolt', 'charge', 'elementary-charge'],
  formulas: ['f-transition'],
};

export const hsNuclear: Lesson = {
  kind: 'lesson',
  id: 'hs-nuclear',
  version: 1,
  track: 'hs',
  module: 'hs-m11',
  title: 'Radioactivity and nuclear energy',
  bgTitle: 'Радиоактивност и ядрена енергия',
  status: 'learner-ready',
  summary: 'Unstable nuclei; alpha, beta and gamma radiation and their properties; decay equations; half-life and activity; background radiation and dose; uses; fission, fusion and nuclear power — conceptual only.',
  minutes: 50,
  objectives: [
    'Describe alpha, beta and gamma radiation: nature, penetration and ionising power.',
    'Write balanced alpha and beta decay equations.',
    'Use half-life to find the remaining fraction or activity, and the age of a sample.',
    'Explain fission, chain reactions and fusion, and how a nuclear power station generates electricity.',
  ],
  prerequisites: { required: ['hs-atoms', 'math-exp-log'], optional: [] },
  math: [
    { skill: 'Powers of ½', why: 'Remaining fraction (½)ⁿ after n half-lives.', unit: 'math-exp-log' },
    { skill: 'Balancing totals', why: 'A and Z are conserved in decays.', unit: 'math-arithmetic' },
  ],
  opening: {
    question: 'Iodine-131 used in medicine loses half its activity every eight days. Carbon-14 in a piece of ancient wood loses half every 5730 years. Neither can be sped up or slowed down by heating, pressure or chemistry. Why is radioactive decay so stubbornly regular — and so useful?',
    body: [
      r`Radioactive decay is a nuclear process, untouched by the chemistry of the outer electrons. Each unstable nucleus has a fixed probability of decaying per second, so a large sample decays with a perfectly predictable half-life, even though no one can say which nucleus goes next.`,
      r`This lesson is conceptual. It covers the radiations, their uses and risks, and how splitting heavy nuclei powers stations such as Kozloduy in Bulgaria.`,
    ],
  },
  sections: [
    {
      id: 'radiation',
      title: 'Three kinds of radiation',
      blocks: [
        { t: 'table', head: ['Radiation', 'What it is', 'Charge', 'Stopped by', 'Ionising power'], rows: [['alpha (α)', 'helium nucleus ⁴₂He', '+2e', 'a sheet of paper or a few cm of air', 'very strong'], ['beta (β⁻)', 'fast electron from the nucleus', '−e', 'a few mm of aluminium', 'moderate'], ['gamma (γ)', 'high-energy electromagnetic wave', '0', 'reduced by thick lead or concrete', 'weak']], caption: 'The three common types of nuclear radiation.' },
        { t: 'p', text: r`All three are **ionising**: they knock electrons out of atoms, which can damage living cells and DNA. Alpha sources are most dangerous inside the body (swallowed or inhaled) but harmless outside, as they cannot pass the dead outer skin layer; gamma is the most penetrating. In a decay, mass number and charge (atomic number) are conserved:` },
        { t: 'eq', tex: r`{}^{238}_{\ 92}\mathrm{U} \to {}^{234}_{\ 90}\mathrm{Th} + {}^{4}_{2}\alpha, \qquad {}^{14}_{\ 6}\mathrm{C} \to {}^{14}_{\ 7}\mathrm{N} + {}^{\ 0}_{-1}\beta`, kind: 'consequence', formula: 'f-decay-equations', conditions: 'Alpha: A − 4, Z − 2. Beta-minus: A unchanged, Z + 1 (a neutron becomes a proton). Gamma: no change in A or Z.' },
        { t: 'callout', kind: 'safety', title: 'Conceptual lesson only', body: [r`This lesson involves no practical work with radioactive sources. Their use is legally regulated and limited to trained, authorised people with dosimetry and shielding. The principles of protection are time, distance and shielding.`] },
      ],
    },
    {
      id: 'halflife',
      title: 'Half-life and activity',
      blocks: [
        { t: 'p', text: r`The {g:half-life|half-life} $T_{1/2}$ is the time for half of the undecayed nuclei — and so the {g:activity|activity}, decays per second in becquerels (Bq) — to decay. After $n$ half-lives a fraction $(\tfrac12)^n$ remains: 50 %, 25 %, 12.5 % …` },
        { t: 'eq', tex: r`N = N_0 \left(\tfrac12\right)^{t/T_{1/2}}, \qquad A = A_0 \left(\tfrac12\right)^{t/T_{1/2}}`, kind: 'model', formula: 'f-half-life', conditions: 'Large numbers of nuclei; exponential decay (see the maths unit on exponentials).' },
        { t: 'figure', figure: { fig: 'decay-curve', props: { T: 8 }, caption: 'Each half-life halves what remains; the curve never reaches zero.', alt: 'Exponential decay curve from 100 % at time 0, through 50 % at 8 days, 25 % at 16 days, 12.5 % at 24 days and 6.25 % at 32 days.' } },
        { t: 'interactive', id: 'decay-lab', intro: 'Predict first. Then compare a medical isotope with carbon-14: same curve, very different time scales.' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — a medical tracer',
            situation: r`A sample of iodine-131 ($T_{1/2} = 8.0$ days) has an activity of $80\ \mathrm{MBq}$. What is its activity after 24 days?`,
            known: [r`$A_0 = 80\ \mathrm{MBq}$`, r`$T_{1/2} = 8.0\ \mathrm{d}$`, r`$t = 24\ \mathrm{d}$`],
            unknown: r`$A$`,
            model: 'Exponential decay.',
            relations: [r`A = A_0 (\tfrac12)^{t/T_{1/2}}`],
            substitute: [r`A = 80 \times (\tfrac12)^{3}\ \mathrm{MBq}`],
            result: r`A = 10\ \mathrm{MBq}`,
            interpret: 'Three half-lives: 80 → 40 → 20 → 10 MBq.',
            check: r`Not zero after “three halves” ✓.`,
          },
        },
        {
          t: 'example', example: {
            title: 'Worked example 2 — radiocarbon dating',
            style: 'faded',
            situation: r`A wooden tool contains 25 % of the carbon-14 found in living wood ($T_{1/2} = 5730$ years). How old is it?`,
            known: [r`$N/N_0 = 0.25$`, r`$T_{1/2} = 5730\ \mathrm{y}$`],
            unknown: r`age $t$`,
            model: 'The tree stopped taking in carbon-14 when it was cut; decay since then.',
            relations: [r`(\tfrac12)^n = 0.25 \Rightarrow n = 2`, r`t = n T_{1/2}`],
            substitute: [r`t = 2 \times 5730\ \mathrm{y}`],
            result: r`t \approx 11\,500\ \text{years}`,
            interpret: 'Radiocarbon dating works up to about 50 000 years; beyond that too little carbon-14 remains.',
            check: r`$(\tfrac12)^2 = \tfrac14$ ✓.`,
          },
        },
        { t: 'p', text: r`We are all exposed to **background radiation**: radon gas from rocks, cosmic rays, natural potassium-40 in our bodies, and medical scans. The biological effect is measured as dose in sieverts; a typical annual background dose is a few millisieverts. Uses of radioactivity include medical imaging and cancer treatment, sterilising equipment, smoke detectors, thickness gauges and dating.` },
      ],
    },
    {
      id: 'energy',
      title: 'Fission, fusion and nuclear power',
      blocks: [
        { t: 'p', text: r`In **fission**, a heavy nucleus such as uranium-235 absorbs a neutron and splits into two smaller nuclei, releasing about 200 MeV and two or three more neutrons, which can split further nuclei: a **chain reaction**. In a reactor, control rods absorb neutrons to keep exactly one further fission per fission on average. The energy heats water to make steam, which drives turbines and generators, as in any thermal power station (with the same Carnot limits). In **fusion**, light nuclei such as hydrogen isotopes join to form helium, releasing even more energy per kilogram; it powers the Sun but has proved very hard to control on Earth.` },
        { t: 'p', text: r`Both release energy because the products have slightly less mass than the reactants: $E = mc^2$, with $c^2 = 9 \times 10^{16}\ \mathrm{J/kg}$, turns a tiny mass loss into enormous energy.` },
        { t: 'eq', tex: r`E = m c^2`, kind: 'law', formula: 'f-mass-energy', conditions: 'Energy equivalent of a mass change m; c = 3.0 × 10⁸ m/s.' },
        { t: 'callout', kind: 'note', title: 'Nuclear power in Bulgaria', body: [r`The Kozloduy nuclear power plant on the Danube supplies a large share (roughly a third) of Bulgaria's electricity with low carbon emissions. The trade-offs — long-lived radioactive waste, accident risk, cost and energy security — are discussed in the {l:el-energy-system|power system} lesson.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'nuc-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:half-life'],
      prompt: r`What percentage of a radioactive sample remains undecayed after 3 half-lives?`, label: 'remaining =',
      answer: { value: 12.5, unit: '%' },
      misconceptions: [{ value: 0, unit: '%', tag: 'model', message: 'Each half-life halves what is left; it never reaches zero.' }, { value: 33.33, unit: '%', tag: 'model', message: 'Halve three times: 100 → 50 → 25 → 12.5.' }],
      hints: { concept: 'Halve repeatedly.', relation: r`$(\tfrac12)^3$`, partial: '1/8', solution: '12.5 %' },
    },
    {
      id: 'nuc-p2', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:radiation-types'],
      prompt: 'Which radiation is stopped by a sheet of paper?',
      options: [
        { id: 'a', text: 'Alpha', correct: true, explain: 'Heavy, doubly charged and strongly ionising: it loses its energy quickly.' },
        { id: 'b', text: 'Beta', correct: false, explain: 'Beta needs a few mm of aluminium.' },
        { id: 'c', text: 'Gamma', correct: false, explain: 'Gamma passes through paper easily.' },
        { id: 'd', text: 'All three', correct: false, explain: 'Only alpha.' },
      ],
      hints: { concept: 'Most ionising = least penetrating.', relation: 'α > β > γ in ionising power.', partial: 'Which is a helium nucleus?', solution: 'Alpha.' },
    },
    {
      id: 'nuc-p3', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:half-life'],
      prompt: r`The activity of a source falls from $64\ \mathrm{kBq}$ to $4.0\ \mathrm{kBq}$. Its half-life is $5.0\ \mathrm{h}$. How long did this take?`, label: 't =',
      answer: { value: 72000, unit: 's' },
      misconceptions: [{ value: 54000, unit: 's', tag: 'arithmetic', message: '64 → 32 → 16 → 8 → 4 is FOUR half-lives.' }],
      hints: { concept: 'Count the halvings.', relation: r`$64/4 = 16 = 2^4$`, partial: '4 half-lives', solution: '20 h' },
    },
    {
      id: 'nuc-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:half-life'],
      prompt: 'Activity after whole half-lives (numbers change each time).', label: 'A =',
      params: { A0: { min: 160, max: 1600, step: 160 }, n: { min: 3, max: 5, step: 1 } },
      generate: ({ A0, n }) => ({
        prompt: r`A source has an activity of $${A0}\ \mathrm{Bq}$. What is its activity after $${n}$ half-lives?`,
        answer: { value: A0 / Math.pow(2, n), unit: 'Bq' },
        misconceptions: [{ value: A0 / (2 * n), unit: 'Bq', tag: 'model', message: 'Halve repeatedly: divide by 2ⁿ, not by 2n.' }],
        hints: { concept: 'Halve n times.', relation: r`$A = A_0/2^{${n}}$`, partial: r`$2^{${n}} = ${Math.pow(2, n)}$`, solution: `${A0 / Math.pow(2, n)} Bq` },
        valid: n >= 3,
      }),
      hints: { concept: 'Halve n times.', relation: 'A₀/2ⁿ', partial: 'Find 2ⁿ.', solution: 'A₀/2ⁿ' },
    },
    {
      id: 'nuc-p5', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:decay-equations'],
      prompt: r`Radium-226 ($^{226}_{\ 88}\mathrm{Ra}$) decays by emitting an alpha particle.`,
      steps: [
        { id: 's1', prompt: 'Mass number of the daughter nucleus.', label: 'A =', answer: { value: 222, unit: '', relTol: 0.001 }, errorIfWrong: 'model', misconceptions: [{ value: 224, unit: '', tag: 'model', message: 'An alpha particle carries away 4 nucleons.' }] },
        { id: 's2', prompt: 'Atomic number of the daughter nucleus.', label: 'Z =', answer: { value: 86, unit: '' }, errorIfWrong: 'model', misconceptions: [{ value: 84, unit: '', tag: 'model', message: 'An alpha particle has Z = 2.' }, { value: 89, unit: '', tag: 'model', message: 'That would be beta decay.' }] },
      ],
      hints: { concept: 'Alpha: A − 4, Z − 2.', relation: r`$^{226}_{\ 88}\mathrm{Ra} \to {}^{A}_{Z}\mathrm{X} + {}^{4}_{2}\alpha$`, partial: r`$226 - 4$`, solution: '²²²₈₆Rn (radon-222)' },
    },
    {
      id: 'nuc-p6', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:fission-fusion'],
      prompt: 'Which statement is correct?',
      options: [
        { id: 'a', text: 'Fission splits heavy nuclei; fusion joins light nuclei; both release energy', correct: true, explain: 'In both, the products have slightly less mass.' },
        { id: 'b', text: 'Fusion splits heavy nuclei', correct: false, explain: 'Fusion joins light nuclei.' },
        { id: 'c', text: 'Nuclear power stations currently use fusion', correct: false, explain: 'All operating nuclear power stations use fission.' },
        { id: 'd', text: 'Fission needs temperatures of millions of degrees', correct: false, explain: 'That is fusion; fission is started by neutrons.' },
      ],
      hints: { concept: 'Fission = splitting; fusion = joining.', relation: 'Which nuclei are involved?', partial: 'Power stations: uranium.', solution: 'Option a.' },
    },
    {
      id: 'nuc-p7', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:mass-energy'],
      prompt: r`What energy is equivalent to a mass of $1.0\ \mathrm{g}$?`, label: 'E =',
      answer: { value: 9e13, unit: 'J' },
      misconceptions: [{ value: 9e16, unit: 'J', tag: 'unit', message: 'Use m = 0.001 kg.' }, { value: 3e5, unit: 'J', tag: 'algebra', message: 'Square c: E = mc².' }],
      hints: { concept: 'E = mc².', relation: r`$10^{-3} \times (3.0 \times 10^8)^2$`, partial: r`$c^2 = 9 \times 10^{16}$`, solution: '9 × 10¹³ J (about 25 GWh)' },
    },
  ],
  review: {
    points: [
      'Alpha (He nucleus, stopped by paper), beta (electron, stopped by mm of aluminium), gamma (EM wave, reduced by lead or concrete). All ionise.',
      'Decays conserve A and Z: alpha A − 4, Z − 2; beta-minus Z + 1.',
      'Half-life: activity and number of nuclei halve every T½; N = N₀(½)^(t/T½).',
      'Background radiation is natural and unavoidable; protection: time, distance, shielding.',
      'Fission of heavy nuclei and fusion of light nuclei release energy (E = mc²); reactors use controlled fission chain reactions.',
    ],
  },
  connections: [
    { id: 'hs-atoms', relation: 'foundation', note: 'Nuclear structure and isotopes.' },
    { id: 'math-exp-log', relation: 'foundation', note: 'Exponential decay and half-life.' },
    { id: 'el-energy-system', relation: 'application', note: 'Nuclear power in the generation mix.' },
    { id: 'hs-thermodynamics-intro', relation: 'parallel', note: 'A nuclear station is a heat engine.' },
  ],
  sources: [
    { source: 'osx-cp2e', locator: 'Chapter 31 “Radioactivity and Nuclear Physics”, sections 31.1 “Nuclear Radioactivity”, 31.2 “Radiation Detection and Detectors”, 31.4 “Nuclear Decay and Conservation Laws” and 31.5 “Half-Life and Activity”; Chapter 32 “Medical Applications of Nuclear Physics”, sections 32.5 “Fusion” and 32.6 “Fission”', usedFor: 'Radiation types, decay equations, half-life and activity, fission and fusion.' },
    { source: 'osx-physics', locator: 'Chapter 22 “The Atom”, sections 22.2 “Nuclear Forces and Radioactivity”, 22.3 “Half Life and Radiometric Dating” and 22.4 “Nuclear Fission and Fusion”', usedFor: 'School-level framing.' },
  ],
  glossary: ['half-life', 'activity', 'ionising-radiation', 'isotope', 'nuclear-fission', 'nuclear-fusion'],
  formulas: ['f-decay-equations', 'f-half-life', 'f-mass-energy'],
};

export const hsQuantumIntro: Lesson = {
  kind: 'lesson',
  id: 'hs-quantum-intro',
  version: 1,
  track: 'hs',
  module: 'hs-m11',
  title: 'Introducing quantum ideas (extension)',
  bgTitle: 'Въведение в квантовите представи',
  status: 'learner-ready',
  summary: 'Light as photons with energy E = hf; the photoelectric effect and why brightness cannot replace frequency; the electronvolt; wave–particle duality; photons in LEDs and solar cells.',
  minutes: 40,
  objectives: [
    'Calculate the energy of a photon from its frequency or wavelength, in joules and electronvolts.',
    'Explain the photoelectric effect and the threshold frequency.',
    'Explain why the photoelectric effect shows that light comes in quanta.',
    'Describe wave–particle duality qualitatively.',
  ],
  prerequisites: { required: ['hs-atoms'], optional: ['hs-light-reflection'] },
  math: [
    { skill: 'Scientific notation', why: 'h = 6.626 × 10⁻³⁴ J s.', unit: 'math-powers' },
    { skill: 'Unit conversion', why: 'Between joules and electronvolts.', unit: 'math-units' },
  ],
  opening: {
    question: 'Shine dim ultraviolet light on a clean zinc plate and electrons fly off immediately. Shine bright red light on it for hours and nothing happens. If light were simply a wave carrying energy, a bright enough red light should eventually do it. Why does it never?',
    body: [
      r`Einstein's explanation (1905, the work for which he received the Nobel Prize) was that light arrives in packets, **photons**, each with energy proportional to its frequency. One photon frees one electron, and only if it carries enough energy on its own. Brighter red light means more photons, but each is still too weak.`,
      r`This was one of the founding ideas of quantum physics, which now underlies LEDs, lasers, solar cells, digital camera sensors and all of modern electronics.`,
    ],
  },
  sections: [
    {
      id: 'photons',
      title: 'Photons',
      blocks: [
        { t: 'eq', tex: r`E = h f = \frac{h c}{\lambda}, \qquad h = 6.626 \times 10^{-34}\ \mathrm{J\,s}`, kind: 'law', formula: 'f-photon', symbols: [{ s: 'E', name: 'photon energy', unit: '\\mathrm{J}\\ \\text{or}\\ \\mathrm{eV}' }, { s: 'h', name: 'Planck constant', unit: '\\mathrm{J\\,s}' }], conditions: '1 eV = 1.602 × 10⁻¹⁹ J. A handy shortcut: E (eV) ≈ 1240/λ (nm).' },
        { t: 'p', text: r`A {g:photon|photon} of visible light carries 1.8 eV (red, 700 nm) to 3.1 eV (violet, 400 nm). Ultraviolet photons carry more, which is why UV, but not visible light, can break chemical bonds in skin and cause sunburn. A beam's brightness is the number of photons per second; the colour sets the energy of each.` },
        { t: 'figure', figure: { fig: 'em-spectrum', caption: 'Shorter wavelengths mean higher-energy photons.', alt: 'The electromagnetic spectrum from radio to gamma rays, with an arrow showing increasing frequency and photon energy towards short wavelengths.' } },
        {
          t: 'example', example: {
            title: 'Worked example 1 — a green photon',
            situation: r`Find the energy of a photon of wavelength $500\ \mathrm{nm}$, in joules and electronvolts.`,
            known: [r`$\lambda = 5.00 \times 10^{-7}\ \mathrm{m}$`, r`$h = 6.626 \times 10^{-34}\ \mathrm{J\,s}$`, r`$c = 3.0 \times 10^8\ \mathrm{m/s}$`],
            unknown: r`$E$`,
            model: 'Photon energy E = hc/λ.',
            relations: [r`E = \frac{hc}{\lambda}`],
            substitute: [r`E = \frac{6.626 \times 10^{-34} \times 3.0 \times 10^8}{5.00 \times 10^{-7}}\ \mathrm{J}`, r`E = \frac{3.98 \times 10^{-19}}{1.602 \times 10^{-19}}\ \mathrm{eV}`],
            result: r`E \approx 3.98 \times 10^{-19}\ \mathrm{J} \approx 2.48\ \mathrm{eV}`,
            interpret: 'A 1 W green laser pointer emits about 2.5 × 10¹⁸ such photons every second.',
            check: r`Shortcut: $1240/500 = 2.48\ \mathrm{eV}$ ✓.`,
          },
        },
      ],
    },
    {
      id: 'photoelectric',
      title: 'The photoelectric effect',
      blocks: [
        { t: 'p', text: r`Electrons are held in a metal by a minimum energy, the {g:work-function|work function} $\varphi$. A photon striking the surface gives all its energy to one electron. If $hf > \varphi$, the electron escapes with up to the surplus as kinetic energy; if $hf < \varphi$, nothing escapes, however bright the light. The lowest frequency that works, $f_0 = \varphi/h$, is the **threshold frequency**.` },
        { t: 'eq', tex: r`E_{k,\max} = h f - \varphi`, kind: 'law', formula: 'f-photoelectric', conditions: 'Einstein’s photoelectric equation; φ is a property of the metal surface (a few eV).' },
        { t: 'interactive', id: 'photoelectric-lab', intro: 'Predict first. Then find the longest wavelength that still releases electrons from sodium, and test whether brightness helps with zinc.' },
        {
          t: 'example', example: {
            title: 'Worked example 2 — violet light on sodium',
            style: 'faded',
            situation: r`Light of wavelength $400\ \mathrm{nm}$ falls on sodium ($\varphi = 2.3\ \mathrm{eV}$). What is the maximum kinetic energy of the emitted electrons?`,
            known: [r`$\lambda = 400\ \mathrm{nm}$`, r`$\varphi = 2.3\ \mathrm{eV}$`],
            unknown: r`$E_{k,\max}$`,
            model: 'Einstein’s photoelectric equation.',
            relations: [r`E = hc/\lambda`, r`E_{k,\max} = E - \varphi`],
            substitute: [r`E \approx 1240/400 = 3.10\ \mathrm{eV}`, r`E_{k,\max} = 3.10 - 2.3\ \mathrm{eV}`],
            result: r`E_{k,\max} \approx 0.80\ \mathrm{eV}`,
            interpret: 'Brighter violet light would give MORE electrons with the same maximum energy.',
            check: r`Positive, so emission occurs ✓.`,
          },
        },
        { t: 'callout', kind: 'note', title: 'Wave or particle?', body: [r`Light shows interference and diffraction, like a wave, and arrives in photons, like particles. Electrons, too, show wave behaviour (electron diffraction). Quantum physics accepts both descriptions: which one shows depends on the experiment. Solar cells, LEDs and camera sensors are everyday devices built on photons.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'qtm-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:photon-energy'],
      prompt: r`What is the energy of a photon of wavelength $600\ \mathrm{nm}$, in joules?`, label: 'E =',
      answer: { value: 3.313e-19, unit: 'J' },
      misconceptions: [{ value: 3.313e-28, unit: 'J', tag: 'unit', message: '600 nm = 6.00 × 10⁻⁷ m.' }],
      hints: { concept: 'E = hc/λ.', relation: r`$6.626 \times 10^{-34} \times 3.0 \times 10^8 / 6.00 \times 10^{-7}$`, partial: r`$hc = 1.99 \times 10^{-25}\ \mathrm{J\,m}$`, solution: '3.3 × 10⁻¹⁹ J (2.07 eV)' },
    },
    {
      id: 'qtm-p2', kind: 'mcq', format: 'prediction', difficulty: 1, skills: ['phys:photoelectric'],
      prompt: 'Red light releases no electrons from a metal. What happens if the red light is made much brighter?',
      options: [
        { id: 'a', text: 'Still no electrons are released', correct: true, explain: 'Each photon still has too little energy; more of them does not help.' },
        { id: 'b', text: 'Electrons are released once it is bright enough', correct: false, explain: 'That is the wave-model prediction that experiment contradicts.' },
        { id: 'c', text: 'Electrons are released after a delay', correct: false, explain: 'No delay, no emission.' },
        { id: 'd', text: 'Protons are released instead', correct: false, explain: 'Protons are bound in nuclei.' },
      ],
      hints: { concept: 'One photon, one electron.', relation: r`$hf$ vs $\varphi$`, partial: 'Brightness = number of photons.', solution: 'Still none.' },
    },
    {
      id: 'qtm-p3', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:electronvolt'],
      prompt: r`Express $2.0\ \mathrm{eV}$ in joules.`, label: 'E =',
      answer: { value: 3.204e-19, unit: 'J' },
      misconceptions: [{ value: 1.248e19, unit: 'J', tag: 'inverted', message: 'Multiply by 1.602 × 10⁻¹⁹, do not divide.' }],
      hints: { concept: '1 eV = 1.602 × 10⁻¹⁹ J.', relation: r`$2.0 \times 1.602 \times 10^{-19}$`, partial: 'Multiply.', solution: '3.2 × 10⁻¹⁹ J' },
    },
    {
      id: 'qtm-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:photon-energy'],
      prompt: 'Photon energy in electronvolts (numbers change each time).', label: 'E =',
      params: { nm: { min: 250, max: 750, step: 50 } },
      generate: ({ nm }) => {
        const E = (6.626e-34 * 3e8) / (nm * 1e-9) / 1.602e-19;
        return {
          prompt: r`What is the energy, in electronvolts, of a photon of wavelength $${nm}\ \mathrm{nm}$?`,
          answer: { value: E, unit: 'eV' },
          misconceptions: [{ value: E * 1.602e-19, unit: 'eV', tag: 'unit', message: 'That is the value in joules. Divide by 1.602 × 10⁻¹⁹ for eV.' }],
          hints: { concept: 'E = hc/λ, then convert to eV.', relation: r`$E \approx 1240/${nm}$`, partial: 'Or compute hc/λ in joules first.', solution: `${E.toFixed(2)} eV` },
          valid: nm > 0,
        };
      },
      hints: { concept: 'E = hc/λ, then convert to eV.', relation: 'E(eV) ≈ 1240/λ(nm)', partial: 'Divide.', solution: '1240/λ' },
    },
    {
      id: 'qtm-p5', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:photoelectric'],
      prompt: r`Ultraviolet light of wavelength $250\ \mathrm{nm}$ falls on zinc ($\varphi = 4.3\ \mathrm{eV}$).`,
      steps: [
        { id: 's1', prompt: 'Photon energy in eV.', label: 'E =', answer: { value: 4.963, unit: 'eV' }, errorIfWrong: 'unit', misconceptions: [] },
        { id: 's2', prompt: 'Maximum kinetic energy of emitted electrons.', label: 'E_k =', answer: { value: 0.663, unit: 'eV', relTol: 0.03 }, errorIfWrong: 'model', misconceptions: [{ value: 9.263, unit: 'eV', tag: 'sign', message: 'Subtract the work function.' }] },
      ],
      hints: { concept: 'Photon energy minus work function.', relation: r`$E_k = hc/\lambda - \varphi$`, partial: r`$1240/250 \approx 4.96\ \mathrm{eV}$`, solution: '4.96 eV; about 0.66 eV' },
    },
    {
      id: 'qtm-p6', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:photoelectric'],
      prompt: r`What is the longest wavelength of light that can release electrons from zinc ($\varphi = 4.3\ \mathrm{eV}$)?`, label: 'λ₀ =',
      answer: { value: 2.886e-7, unit: 'm' },
      misconceptions: [{ value: 1.236e-6, unit: 'm', tag: 'model', message: 'Use 4.3 eV in joules: 4.3 × 1.602 × 10⁻¹⁹ J.' }],
      hints: { concept: 'Photon energy equals the work function at threshold.', relation: r`$\lambda_0 = hc/\varphi$`, partial: r`$\varphi = 6.89 \times 10^{-19}\ \mathrm{J}$`, solution: '2.9 × 10⁻⁷ m (289 nm, ultraviolet)' },
    },
  ],
  review: {
    points: [
      'Light comes in photons: E = hf = hc/λ; 1 eV = 1.602 × 10⁻¹⁹ J; E(eV) ≈ 1240/λ(nm).',
      'Photoelectric effect: one photon frees one electron if hf > φ; E_k,max = hf − φ.',
      'Brightness changes the number of photons, not their energy — so it cannot replace frequency.',
      'Light and matter show both wave and particle behaviour.',
    ],
  },
  connections: [
    { id: 'hs-atoms', relation: 'foundation', note: 'Photons from energy-level transitions.' },
    { id: 'hs-light-reflection', relation: 'foundation', note: 'Light and the electromagnetic spectrum.' },
    { id: 'el-ev-storage-res', relation: 'application', note: 'Photovoltaic modules convert photons into electrical energy.' },
  ],
  sources: [
    { source: 'osx-cp2e', locator: 'Chapter 29 “Quantum Physics”, sections 29.1 “Quantization of Energy”, 29.2 “The Photoelectric Effect”, 29.3 “Photon Energies and the Electromagnetic Spectrum” and 29.6 “The Wave Nature of Matter”', usedFor: 'Photons, photoelectric equation, photon energies, wave–particle duality.' },
    { source: 'osx-physics', locator: 'Chapter 21 “The Quantum Nature of Light”, sections 21.1 “Planck and Quantum Nature of Light”, 21.2 “Einstein and the Photoelectric Effect” and 21.3 “The Dual Nature of Light”', usedFor: 'School-level framing.' },
  ],
  glossary: ['photon', 'work-function', 'electronvolt'],
  formulas: ['f-photon', 'f-photoelectric'],
};
