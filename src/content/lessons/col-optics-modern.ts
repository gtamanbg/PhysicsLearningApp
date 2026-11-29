import type { Lesson } from '../types';

const r = String.raw;
const fmt = (x: number, d = 3) => Number(x.toPrecision(d)).toString();

export const colGeometricOptics: Lesson = {
  kind: 'lesson',
  id: 'col-geometric-optics',
  version: 1,
  track: 'col',
  module: 'col-m12',
  title: 'Geometric optics',
  bgTitle: 'Геометрична оптика',
  status: 'learner-ready',
  summary: 'Reflection and refraction from Huygens’s principle; spherical mirrors; the thin-lens and lensmaker’s equations with a consistent sign convention; systems of two lenses; the magnifier, microscope and telescope.',
  minutes: 55,
  objectives: [
    'Use the mirror and thin-lens equation 1/f = 1/d_o + 1/d_i with signs for real and virtual images.',
    'Use the lensmaker’s equation to relate a lens’s focal length to its shape and refractive index.',
    'Trace an image through two lenses, multiplying the magnifications.',
    'Explain the angular magnification of a magnifier, microscope and telescope.',
  ],
  prerequisites: { required: ['hs-lenses'], optional: ['hs-refraction', 'hs-light-reflection'] },
  math: [
    { skill: 'Reciprocal equations', why: '1/f = 1/d_o + 1/d_i.', unit: 'math-rearranging' },
    { skill: 'Small-angle approximation', why: 'Paraxial rays; angular magnification.', unit: 'math-trig' },
  ],
  opening: {
    question: 'A shaving mirror makes your face look larger; the same mirror held at arm’s length shows you upside down. A telescope of two simple lenses shows Jupiter’s moons. How can one equation describe all of this?',
    body: [
      r`**School-level foundation.** {l:hs-lenses|Lenses} introduced converging and diverging lenses, ray diagrams and $1/f = 1/d_o + 1/d_i$; {l:hs-refraction|Refraction} gave Snell’s law. **What this lesson adds:** mirrors and lenses under one sign convention, the lensmaker’s equation, and multi-element systems — the logic of every optical instrument.`,
      r`Geometric optics treats light as rays. It works whenever the objects involved are much larger than the wavelength; the next lesson deals with what happens when they are not.`,
    ],
  },
  sections: [
    {
      id: 'mirrors',
      title: 'Mirrors and lenses: one equation',
      blocks: [
        { t: 'p', text: r`Huygens’s principle — every point on a wavefront acts as a source of wavelets — explains both the law of reflection and Snell’s law $n_1\sin\theta_1 = n_2\sin\theta_2$: a wavefront that slows on entering a denser medium swings round. For rays close to the axis (paraxial rays), a spherical mirror of radius $R$ brings parallel light to a focus at $f = R/2$, and mirrors and thin lenses obey the same equation:` },
        { t: 'eq', tex: r`\frac{1}{d_o} + \frac{1}{d_i} = \frac1f, \qquad m = -\frac{d_i}{d_o}, \qquad f_{\text{mirror}} = \frac R2, \qquad \frac1f = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`, kind: 'model', formula: 'f-lensmaker', symbols: [{ s: 'd_i', name: 'image distance: positive for a real image', unit: '\\mathrm{m}' }, { s: 'm', name: 'magnification: negative means inverted', unit: '1' }, { s: 'R_1, R_2', name: 'radii of the lens surfaces, positive when the centre of curvature is on the side the light leaves towards', unit: '\\mathrm{m}' }], conditions: 'Paraxial rays; thin lens in air. f > 0 for concave mirrors and converging lenses, f < 0 for convex mirrors and diverging lenses.' },
        { t: 'p', text: r`With this real-is-positive convention a positive $d_i$ means light actually converges to the image (in front of a mirror, behind a lens); a negative $d_i$ means a virtual image from which light only appears to come. A convex mirror always gives a virtual, upright, diminished image — a wide field of view, which is why it is used for road and shop mirrors.` },
        { t: 'figure', figure: { fig: 'concave-mirror', caption: 'A concave mirror forms a real, inverted image of an object beyond C.', alt: 'A concave mirror on the right with focal point F 10 cm and centre C 20 cm in front of it. An object arrow 30 cm away; a ray parallel to the axis reflects through F, a ray through F reflects parallel. They cross 15 cm from the mirror, where an inverted image half the size is drawn.' } },
        { t: 'interactive', id: 'lens-lab', intro: 'Move the object from far away to inside the focal length and watch the image change from real and inverted to virtual and upright.' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — a concave mirror and a lensmaker check',
            situation: r`(a) An object stands $30\ \mathrm{cm}$ from a concave mirror of radius $20\ \mathrm{cm}$. Locate and describe the image. (b) A symmetric glass lens ($n = 1.50$) has surfaces of radius $20\ \mathrm{cm}$. What is its focal length?`,
            known: [r`$f = R/2 = 10\ \mathrm{cm}$`, r`$d_o = 30\ \mathrm{cm}$`, r`$R_1 = +20\ \mathrm{cm}$, $R_2 = -20\ \mathrm{cm}$`],
            unknown: r`$d_i$, $m$; $f_{\text{lens}}$`,
            model: 'Paraxial rays; thin lens in air.',
            relations: [r`\frac{1}{d_i} = \frac1f - \frac{1}{d_o}`, r`\frac1f = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`],
            substitute: [r`\frac{1}{d_i} = \frac{1}{10} - \frac{1}{30} = \frac{1}{15}\ \mathrm{cm^{-1}}`, r`\frac1f = 0.50\left(\frac{1}{20} + \frac{1}{20}\right) = \frac{1}{20}\ \mathrm{cm^{-1}}`],
            result: r`d_i = 15\ \mathrm{cm},\ m = -0.50\ \text{(real, inverted, half size)}; \qquad f_{\text{lens}} = 20\ \mathrm{cm}`,
            interpret: 'The object beyond C gives an image between F and C, as the ray diagram shows. For the lens, a radius equal to 2(n − 1)f is a handy rule for symmetric glass lenses.',
            check: r`Swapping object and image (object at 15 cm) gives the image at 30 cm — rays are reversible ✓.`,
          },
        },
      ],
    },
    {
      id: 'instruments',
      title: 'Two lenses and optical instruments',
      blocks: [
        { t: 'p', text: r`In a system of lenses, the image formed by the first lens is the object for the second. Distances are measured from each lens in turn, and the overall magnification is the product $m = m_1 m_2$.` },
        {
          t: 'example', example: {
            title: 'Worked example 2 — two converging lenses',
            style: 'faded',
            situation: r`Lens 1 ($f_1 = 10\ \mathrm{cm}$) and lens 2 ($f_2 = 15\ \mathrm{cm}$) are $40\ \mathrm{cm}$ apart. An object is $15\ \mathrm{cm}$ in front of lens 1. Find the final image and the overall magnification.`,
            known: [r`$f_1 = 10\ \mathrm{cm}$, $d_{o1} = 15\ \mathrm{cm}$`, r`$f_2 = 15\ \mathrm{cm}$`, r`separation $40\ \mathrm{cm}$`],
            unknown: r`$d_{i2}$, $m$`,
            model: 'Thin lenses; image of lens 1 is the object for lens 2.',
            relations: [r`\frac{1}{d_{i1}} = \frac{1}{f_1} - \frac{1}{d_{o1}}`, r`d_{o2} = 40 - d_{i1}`, r`m = m_1 m_2 = \left(-\frac{d_{i1}}{d_{o1}}\right)\left(-\frac{d_{i2}}{d_{o2}}\right)`],
            substitute: [r`d_{i1} = 30\ \mathrm{cm} \Rightarrow d_{o2} = 10\ \mathrm{cm}`, r`\frac{1}{d_{i2}} = \frac{1}{15} - \frac{1}{10} = -\frac{1}{30}\ \mathrm{cm^{-1}}`],
            result: r`d_{i2} = -30\ \mathrm{cm}\ \text{(virtual, 30 cm in front of lens 2)}, \qquad m = (-2)(+3) = -6`,
            interpret: 'The intermediate image lies inside f₂, so lens 2 acts as a magnifier on it: a virtual, inverted (relative to the object), six-times-enlarged final image — the principle of the compound microscope.',
            check: r`Signs: one inversion (lens 1), none from the magnifier, so the final image is inverted ✓.`,
          },
        },
        { t: 'p', text: r`Instruments are judged by angular magnification — how much larger the angle subtended at the eye becomes. A simple magnifier gives about $25\ \mathrm{cm}/f$ (25 cm being the near point of a typical eye). A microscope’s objective makes a real, enlarged intermediate image which the eyepiece then magnifies. A telescope’s long-focus objective forms an image of a distant object at its focal point, examined by a short-focus eyepiece:` },
        { t: 'eq', tex: r`M_{\text{telescope}} = -\frac{f_o}{f_e}, \qquad M_{\text{magnifier}} \approx \frac{25\ \mathrm{cm}}{f}`, kind: 'approximation', formula: 'f-lensmaker', conditions: 'Telescope focused at infinity (tube length f_o + f_e); magnifier with the image at infinity, relaxed eye.' },
        { t: 'figure', figure: { fig: 'telescope', caption: 'A refracting telescope: objective and eyepiece share a focal point.', alt: 'Parallel rays at a small angle pass through a long-focus objective lens and converge to an intermediate image at its focal point; they continue to a short-focus eyepiece, which sends them out parallel at a larger angle. Labels: M = −f_o/f_e, tube length f_o + f_e.' } },
        { t: 'callout', kind: 'safety', title: 'Never look at the Sun through optics', body: [r`A telescope or binoculars concentrate sunlight onto the retina and can cause permanent blindness in a fraction of a second. Use only certified solar filters fitted over the front of the instrument, or projection methods.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'go-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:mirror-equation'],
      prompt: r`An object is $20\ \mathrm{cm}$ in front of a concave mirror of focal length $15\ \mathrm{cm}$. Where is the image?`, label: 'd_i =',
      answer: { value: 60, unit: 'cm' },
      misconceptions: [{ value: 8.571, unit: 'cm', tag: 'algebra', message: '1/d_i = 1/f − 1/d_o: subtract, do not add.' }],
      hints: { concept: '1/d_i = 1/f − 1/d_o.', relation: r`$1/15 - 1/20 = 1/60$`, partial: r`$\tfrac{4 - 3}{60}$`, solution: '60 cm in front of the mirror (real, inverted, ×3)' },
    },
    {
      id: 'go-p2', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:lensmaker'],
      prompt: r`A symmetric biconvex lens of glass with $n = 1.60$ has both surfaces of radius $30\ \mathrm{cm}$. What is its focal length in air?`, label: 'f =',
      answer: { value: 25, unit: 'cm' },
      misconceptions: [{ value: 9.375, unit: 'cm', tag: 'model', message: 'Use (n − 1), the difference between glass and air, not n.' }, { value: 50, unit: 'cm', tag: 'sign', message: 'For a biconvex lens R₂ is negative, so the two surface terms add.' }],
      hints: { concept: 'Lensmaker: 1/f = (n − 1)(1/R₁ − 1/R₂).', relation: r`$0.60\left(\tfrac{1}{30} + \tfrac{1}{30}\right)$`, partial: r`$1/f = 0.040\ \mathrm{cm^{-1}}$`, solution: '25 cm' },
    },
    {
      id: 'go-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:mirror-equation'],
      prompt: 'What kind of image does a convex (diverging) mirror form of a real object?',
      options: [
        { id: 'a', text: 'Always virtual, upright and smaller', correct: true, explain: 'With f < 0 and d_o > 0, d_i is always negative and |m| < 1.' },
        { id: 'b', text: 'Real and inverted if the object is far enough away', correct: false, explain: 'That is a concave mirror.' },
        { id: 'c', text: 'Virtual and magnified', correct: false, explain: 'A convex mirror always diminishes; that is why it gives a wide view.' },
        { id: 'd', text: 'It depends on whether the object is inside f', correct: false, explain: 'Only for concave mirrors and converging lenses.' },
      ],
      hints: { concept: 'f < 0 for a convex mirror.', relation: '1/d_i = 1/f − 1/d_o < 0.', partial: 'd_i negative: virtual.', solution: 'Virtual, upright, diminished.' },
    },
    {
      id: 'go-p4', kind: 'param', format: 'numerical', difficulty: 1, skills: ['phys:thin-lens'],
      prompt: 'Image distance for a converging lens (numbers change each time).', label: 'd_i =',
      params: { f: { min: 5, max: 30, step: 5 }, d: { min: 35, max: 100, step: 5 } },
      generate: ({ f, d }) => {
        const di = 1 / (1 / f - 1 / d);
        return {
          prompt: r`An object is $${d}\ \mathrm{cm}$ from a converging lens of focal length $${f}\ \mathrm{cm}$. How far behind the lens is the image?`,
          answer: { value: di, unit: 'cm' },
          misconceptions: [{ value: 1 / (1 / f + 1 / d), unit: 'cm', tag: 'algebra', message: '1/d_i = 1/f − 1/d_o.' }],
          hints: { concept: 'Thin-lens equation.', relation: r`$1/d_i = 1/${f} - 1/${d}$`, partial: `1/d_i = ${fmt(1 / f - 1 / d)} cm⁻¹`, solution: `${fmt(di)} cm` },
          valid: true,
        };
      },
      hints: { concept: 'Thin lens.', relation: '1/d_i = 1/f − 1/d_o.', partial: 'Then take the reciprocal.', solution: 'fd/(d − f)' },
    },
    {
      id: 'go-p5', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:telescope'],
      prompt: r`A telescope has an objective of focal length $120\ \mathrm{cm}$ and an eyepiece of $4.0\ \mathrm{cm}$. What is the magnitude of its angular magnification?`, label: '|M| =',
      answer: { value: 30, unit: '' },
      misconceptions: [{ value: 0.03333, unit: '', tag: 'inverted', message: 'M = f_o/f_e: the long objective focal length goes on top.' }],
      hints: { concept: '|M| = f_o/f_e.', relation: '120/4.0', partial: 'Both in cm.', solution: '30' },
    },
    {
      id: 'go-p6', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:two-lens'],
      prompt: r`An object is $30\ \mathrm{cm}$ in front of lens 1 ($f_1 = 20\ \mathrm{cm}$). Lens 2 ($f_2 = 10\ \mathrm{cm}$) is $80\ \mathrm{cm}$ beyond lens 1.`,
      steps: [
        { id: 's1', prompt: 'Image distance from lens 1.', label: 'd_i1 =', answer: { value: 60, unit: 'cm' }, errorIfWrong: 'algebra', misconceptions: [] },
        { id: 's2', prompt: 'Final image distance from lens 2.', label: 'd_i2 =', answer: { value: 20, unit: 'cm' }, errorIfWrong: 'model', misconceptions: [{ value: 15, unit: 'cm', tag: 'model', message: 'The object for lens 2 is the first image, 80 − 60 = 20 cm away, not the original object.' }] },
        { id: 's3', prompt: 'Overall magnification.', label: 'm =', answer: { value: 2, unit: '' }, errorIfWrong: 'sign', misconceptions: [{ value: -2, unit: '', tag: 'sign', message: 'm₁ = −2 and m₂ = −1: two inversions make the final image upright.' }] },
      ],
      hints: { concept: 'Image of lens 1 = object for lens 2; m = m₁m₂.', relation: r`$1/d_{i1} = 1/20 - 1/30$`, partial: r`$d_{o2} = 80 - 60 = 20$ cm`, solution: '60 cm; 20 cm; m = +2' },
    },
    {
      id: 'go-p7', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:lens-power'],
      prompt: r`What is the power of a converging lens of focal length $25\ \mathrm{cm}$?`, label: 'P =',
      answer: { value: 4, unit: 'D' },
      misconceptions: [{ value: 0.04, unit: 'D', tag: 'unit', message: 'Dioptres are reciprocal metres: use f = 0.25 m.' }],
      hints: { concept: 'P = 1/f with f in metres.', relation: '1/0.25', partial: 'f = 0.25 m', solution: '4.0 D' },
    },
  ],
  review: {
    points: [
      '1/d_o + 1/d_i = 1/f and m = −d_i/d_o for mirrors (f = R/2) and thin lenses; real images positive.',
      'Lensmaker: 1/f = (n − 1)(1/R₁ − 1/R₂).',
      'Lens systems: each image is the next object; m = m₁m₂.',
      'Telescope M = −f_o/f_e; magnifier ≈ 25 cm/f; never view the Sun through optics.',
    ],
  },
  connections: [
    { id: 'hs-lenses', relation: 'foundation', note: 'Ray diagrams and the lens equation.' },
    { id: 'hs-refraction', relation: 'foundation', note: 'Snell’s law and total internal reflection.' },
    { id: 'col-wave-optics', relation: 'extension', note: 'When apertures are comparable with the wavelength, rays are not enough.' },
  ],
  sources: [
    { source: 'osx-up3', locator: 'Chapter 1 “The Nature of Light”, sections 1.2 “The Law of Reflection”, 1.3 “Refraction” and 1.6 “Huygens’s Principle”', usedFor: 'Reflection and refraction from wavefronts.' },
    { source: 'osx-up3', locator: 'Chapter 2 “Geometric Optics and Image Formation”, sections 2.2 “Spherical Mirrors”, 2.4 “Thin Lenses”, 2.7 “The Simple Magnifier” and 2.8 “Microscopes and Telescopes”', usedFor: 'Mirror and lens equations, lensmaker’s equation, lens systems and instruments.' },
  ],
  glossary: ['focal-length', 'refractive-index', 'real-image', 'angular-magnification'],
  formulas: ['f-thin-lens', 'f-lensmaker'],
};

export const colWaveOptics: Lesson = {
  kind: 'lesson',
  id: 'col-wave-optics',
  version: 1,
  track: 'col',
  module: 'col-m12',
  title: 'Wave optics: interference and diffraction',
  bgTitle: 'Вълнова оптика: интерференция и дифракция',
  status: 'learner-ready',
  summary: 'Young’s double slit and the condition d sin θ = mλ; the intensity pattern; thin-film interference and anti-reflection coatings; single-slit diffraction; diffraction gratings and spectra; the Rayleigh limit of resolution.',
  minutes: 55,
  objectives: [
    'Derive the bright- and dark-fringe conditions for two slits and calculate fringe spacing λL/d.',
    'Analyse thin-film interference, including half-wave phase shifts on reflection.',
    'Locate single-slit minima (a sin θ = mλ) and grating maxima (d sin θ = mλ).',
    'Use θ = 1.22λ/D to estimate the resolving power of eyes and telescopes.',
  ],
  prerequisites: { required: ['col-geometric-optics', 'col-waves'], optional: ['hs-waves'] },
  math: [
    { skill: 'Sines of small angles', why: 'sin θ ≈ tan θ ≈ y/L for fringes near the centre.', unit: 'math-trig' },
    { skill: 'Inverse sine', why: 'Grating angles.', unit: 'math-trig' },
  ],
  opening: {
    question: 'A soap bubble shimmers with colours; a CD splits white light into a rainbow; a camera lens looks faintly purple. None of these contain dyes. Where do the colours come from?',
    body: [
      r`**School-level foundation.** {l:col-waves|Waves} developed superposition and standing waves, and {l:hs-waves|Waves} (high school) introduced interference qualitatively. **What this lesson adds:** the quantitative conditions for interference and diffraction of light — the evidence that light is a wave, and the basis of spectrometers, coatings and the limits of every optical instrument.`,
      r`Young’s two-slit experiment (1801) measured the wavelength of light for the first time: about half a micrometre.`,
    ],
  },
  sections: [
    {
      id: 'interference',
      title: 'Two-slit and thin-film interference',
      blocks: [
        { t: 'p', text: r`Light from two narrow slits a distance $d$ apart, lit by the same wavefront, reaches a distant point at angle $\theta$ with a path difference $d\sin\theta$. Waves arriving in step reinforce; half a wavelength out of step, they cancel:` },
        { t: 'eq', tex: r`d\sin\theta = m\lambda\ \text{(bright)}, \qquad d\sin\theta = \left(m + \tfrac12\right)\lambda\ \text{(dark)}, \qquad \Delta y \approx \frac{\lambda L}{d}, \qquad I = I_0\cos^2\!\left(\frac{\pi d\sin\theta}{\lambda}\right)`, kind: 'consequence', formula: 'f-interference', symbols: [{ s: 'd', name: 'slit separation (or grating spacing)', unit: '\\mathrm{m}' }, { s: 'm', name: 'order: 0, ±1, ±2, …', unit: '1' }, { s: 'L', name: 'distance to the screen', unit: '\\mathrm{m}' }], conditions: 'Coherent monochromatic light; L ≫ d; fringe spacing formula for small angles; intensity for very narrow slits.' },
        { t: 'figure', figure: { fig: 'double-slit', caption: 'The path difference d sin θ decides bright or dark.', alt: 'A barrier with two slits a distance d apart, lit from the left by a plane wave. Two rays leave at angle θ towards a distant screen; a short segment at the slits marks the extra path d sin θ of the lower ray. Notes: bright where d sin θ = mλ, dark where (m + ½)λ, fringe spacing λL/d.' } },
        { t: 'interactive', id: 'interference-lab', props: { mode: 'double' }, intro: 'Predict first. Then change the wavelength from violet to red: which way do the fringes move? Switch to single slit and grating too.' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — measuring a wavelength with two slits',
            situation: r`Slits $0.20\ \mathrm{mm}$ apart are lit by a laser; on a screen $2.0\ \mathrm{m}$ away the bright fringes are $6.0\ \mathrm{mm}$ apart. What is the wavelength?`,
            known: [r`$d = 2.0 \times 10^{-4}\ \mathrm{m}$`, r`$L = 2.0\ \mathrm{m}$`, r`$\Delta y = 6.0 \times 10^{-3}\ \mathrm{m}$`],
            unknown: r`$\lambda$`,
            model: 'Small angles: sin θ ≈ y/L.',
            relations: [r`\Delta y = \frac{\lambda L}{d}`],
            rearrange: [r`\lambda = \frac{d\,\Delta y}{L}`],
            substitute: [r`\lambda = \frac{2.0 \times 10^{-4} \times 6.0 \times 10^{-3}}{2.0}\ \mathrm{m}`],
            result: r`\lambda = 6.0 \times 10^{-7}\ \mathrm{m} = 600\ \mathrm{nm}`,
            interpret: 'Orange light. Measuring millimetre-scale fringes gives a sub-micrometre wavelength because L/d is 10 000.',
            check: r`$\sin\theta \approx 3 \times 10^{-3}$: the small-angle approximation is excellent ✓.`,
          },
        },
        { t: 'p', text: r`In a thin film, light reflected from the top surface interferes with light reflected from the bottom, which has travelled an extra optical path of about $2nt$. Reflection from a medium of higher refractive index adds a half-wave phase shift. A magnesium fluoride coating ($n = 1.38$) on glass ($n \approx 1.5$) has a shift at both surfaces, so the reflections cancel when $2nt = \lambda/2$: a quarter-wave layer, $t = \lambda/(4n)$ — about 100 nm for green light. Red and blue are reflected slightly, giving coated lenses their purple tint.` },
        { t: 'figure', figure: { fig: 'thin-film', caption: 'Thin-film interference in an anti-reflection coating.', alt: 'A film of refractive index 1.38 and thickness t on glass of index 1.50, with air above. An incoming ray partly reflects from the top surface and partly from the bottom; the two reflected rays emerge together. Notes: extra optical path about 2nt; both reflections from higher index, both shifted by half a wavelength.' } },
      ],
    },
    {
      id: 'diffraction',
      title: 'Diffraction, gratings and resolution',
      blocks: [
        { t: 'p', text: r`A single slit of width $a$ also produces a pattern: pairing wavelets from the top and middle halves of the slit shows they cancel when $a\sin\theta = \lambda$. The central maximum is twice as wide as the others and contains most of the light. A {g:diffraction-grating|diffraction grating} — thousands of equally spaced slits — has the same bright-fringe condition as two slits, but its maxima are extremely sharp, so different wavelengths separate cleanly:` },
        { t: 'eq', tex: r`a\sin\theta = m\lambda\ \ (m = \pm1, \pm2, \ldots)\ \text{single-slit minima}, \qquad d\sin\theta = m\lambda\ \text{grating maxima}, \qquad \theta_R = 1.22\frac{\lambda}{D}`, kind: 'consequence', formula: 'f-interference', symbols: [{ s: 'a', name: 'slit width', unit: '\\mathrm{m}' }, { s: 'D', name: 'diameter of a circular aperture', unit: '\\mathrm{m}' }, { s: '\\theta_R', name: 'smallest resolvable angle (Rayleigh criterion)', unit: '\\mathrm{rad}' }], conditions: 'Far-field (Fraunhofer) diffraction; the Rayleigh criterion is a convention for “just resolved”.' },
        {
          t: 'example', example: {
            title: 'Worked example 2 — a grating spectrometer',
            style: 'faded',
            situation: r`Sodium light ($589\ \mathrm{nm}$) falls normally on a grating with 600 lines per millimetre. At what angles are the maxima, and how many orders are there?`,
            known: [r`$d = 1/600\ \mathrm{mm} = 1.667\ \mu\mathrm{m}$`, r`$\lambda = 589\ \mathrm{nm}$`],
            unknown: r`$\theta_1, \theta_2, \ldots$`,
            model: 'Grating maxima d sin θ = mλ; an order exists only if sin θ ≤ 1.',
            relations: [r`\sin\theta_m = \frac{m\lambda}{d}`],
            substitute: [r`\sin\theta_1 = \frac{589 \times 10^{-9}}{1.667 \times 10^{-6}} = 0.353`, r`\sin\theta_2 = 0.707, \quad \sin\theta_3 = 1.06`],
            result: r`\theta_1 = 20.7°, \qquad \theta_2 = 45.0°, \qquad \text{no third order}`,
            interpret: 'Different wavelengths emerge at different angles: the basis of spectroscopy, from identifying elements in a flame to measuring the composition of stars.',
            check: r`Larger order, larger angle ✓; $m_{\max} = \lfloor d/\lambda \rfloor = 2$ ✓.`,
          },
        },
        { t: 'interactive', id: 'interference-lab', props: { mode: 'grating' }, intro: 'Raise the number of lines per millimetre: when do the second and third orders disappear?' },
        { t: 'p', text: r`Diffraction sets a hard limit on resolution. Light through a circular aperture of diameter $D$ spreads into a disc of angular radius $1.22\lambda/D$; two point sources closer than this blur together. The eye’s 3 mm pupil gives about $2 \times 10^{-4}$ rad for green light — two car headlights 1.3 m apart are resolved out to roughly 6 km. Larger telescopes see finer detail because $D$ is larger, not only because they gather more light.` },
      ],
    },
  ],
  practice: [
    {
      id: 'wo-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:double-slit'],
      prompt: r`Light of wavelength $500\ \mathrm{nm}$ passes through slits $0.25\ \mathrm{mm}$ apart onto a screen $1.5\ \mathrm{m}$ away. What is the fringe spacing?`, label: 'Δy =',
      answer: { value: 3, unit: 'mm' },
      misconceptions: [{ value: 0.003, unit: 'mm', tag: 'unit', message: 'Convert nm and mm to metres before dividing; the answer is 3.0 × 10⁻³ m = 3.0 mm.' }],
      hints: { concept: 'Δy = λL/d.', relation: r`$500 \times 10^{-9} \times 1.5 / (2.5 \times 10^{-4})$`, partial: r`$3.0 \times 10^{-3}$ m`, solution: '3.0 mm' },
    },
    {
      id: 'wo-p2', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:grating'],
      prompt: r`A helium–neon laser ($633\ \mathrm{nm}$) shines on a grating with 500 lines per millimetre. At what angle is the first-order maximum?`, label: 'θ₁ =',
      answer: { value: 18.45, unit: '°' },
      misconceptions: [{ value: 39.27, unit: '°', tag: 'model', message: 'That is the second order. For m = 1, sin θ = λ/d.' }],
      hints: { concept: 'd sin θ = mλ with d = 1/500 mm.', relation: r`$\sin\theta = 633 \times 10^{-9}/(2.0 \times 10^{-6})$`, partial: r`$\sin\theta = 0.3165$`, solution: '18.5°' },
    },
    {
      id: 'wo-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:double-slit'],
      prompt: 'In a double-slit experiment, red light is replaced by blue light. What happens to the fringe spacing?',
      options: [
        { id: 'a', text: 'It decreases', correct: true, explain: 'Δy = λL/d and blue light has a shorter wavelength.' },
        { id: 'b', text: 'It increases', correct: false, explain: 'That would need a longer wavelength.' },
        { id: 'c', text: 'It stays the same', correct: false, explain: 'Spacing is proportional to λ.' },
        { id: 'd', text: 'The fringes disappear', correct: false, explain: 'Any coherent wavelength gives fringes.' },
      ],
      hints: { concept: 'Δy = λL/d.', relation: 'λ_blue < λ_red.', partial: 'Spacing ∝ λ.', solution: 'Decreases.' },
    },
    {
      id: 'wo-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:double-slit'],
      prompt: 'Double-slit fringe spacing (numbers change each time).', label: 'Δy =',
      params: { lam: { min: 400, max: 700, step: 50 }, d: { min: 0.1, max: 0.5, step: 0.05 }, L: { min: 1, max: 3, step: 0.5 } },
      generate: ({ lam, d, L }) => {
        const y = (lam * 1e-9 * L) / (d * 1e-3) * 1000;
        return {
          prompt: r`Light of wavelength $${lam}\ \mathrm{nm}$ passes through two slits $${d}\ \mathrm{mm}$ apart. The screen is $${L}\ \mathrm{m}$ away. What is the spacing between bright fringes?`,
          answer: { value: y, unit: 'mm' },
          misconceptions: [{ value: y / 2, unit: 'mm', tag: 'model', message: 'That is the distance from a bright fringe to the next dark one; bright fringes are λL/d apart.' }],
          hints: { concept: 'Δy = λL/d.', relation: r`$${lam} \times 10^{-9} \times ${L} / (${d} \times 10^{-3})$`, partial: 'Work in metres, then convert to mm.', solution: `${fmt(y)} mm` },
          valid: true,
        };
      },
      hints: { concept: 'Small-angle fringes.', relation: 'Δy = λL/d.', partial: 'SI units.', solution: 'λL/d' },
    },
    {
      id: 'wo-p5', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:thin-film'],
      prompt: r`What is the minimum thickness of a magnesium fluoride coating ($n = 1.38$) on glass ($n = 1.50$) that minimises reflection of $600\ \mathrm{nm}$ light?`, label: 't =',
      answer: { value: 108.7, unit: 'nm' },
      misconceptions: [{ value: 217.4, unit: 'nm', tag: 'model', message: 'Both reflections are phase-shifted, so cancellation needs 2nt = λ/2: t = λ/(4n).' }, { value: 150, unit: 'nm', tag: 'model', message: 'Inside the film the wavelength is λ/n: divide by n = 1.38 as well.' }],
      hints: { concept: 'Quarter-wave coating: t = λ/(4n).', relation: r`$600/(4 \times 1.38)$`, partial: 'Wavelength in the film 435 nm.', solution: '109 nm' },
    },
    {
      id: 'wo-p6', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:single-slit'],
      prompt: r`Light of $600\ \mathrm{nm}$ passes through a single slit $0.050\ \mathrm{mm}$ wide onto a screen $2.0\ \mathrm{m}$ away.`,
      steps: [
        { id: 's1', prompt: 'sin θ for the first minimum.', label: 'sin θ =', answer: { value: 0.012, unit: '' }, errorIfWrong: 'unit', misconceptions: [] },
        { id: 's2', prompt: 'Distance from the centre to the first minimum on the screen.', label: 'y =', answer: { value: 24, unit: 'mm' }, errorIfWrong: 'arithmetic', misconceptions: [] },
        { id: 's3', prompt: 'Width of the central maximum.', label: 'w =', answer: { value: 48, unit: 'mm' }, errorIfWrong: 'model', misconceptions: [{ value: 24, unit: 'mm', tag: 'model', message: 'The central maximum extends from the first minimum on one side to the first on the other.' }] },
      ],
      hints: { concept: 'a sin θ = λ; y ≈ L sin θ.', relation: r`$\sin\theta = 600 \times 10^{-9}/(5.0 \times 10^{-5})$`, partial: 'sin θ = 0.012', solution: '0.012; 24 mm; 48 mm' },
    },
    {
      id: 'wo-p7', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:resolution'],
      prompt: r`What is the smallest angle a telescope of aperture $10\ \mathrm{cm}$ can resolve at $550\ \mathrm{nm}$?`, label: 'θ_R =',
      answer: { value: 6.71e-6, unit: 'rad' },
      misconceptions: [{ value: 5.5e-6, unit: 'rad', tag: 'model', message: 'For a circular aperture include the factor 1.22.' }],
      hints: { concept: 'θ_R = 1.22λ/D.', relation: r`$1.22 \times 550 \times 10^{-9}/0.10$`, partial: 'D = 0.10 m', solution: r`$6.7 \times 10^{-6}$ rad` },
    },
  ],
  review: {
    points: [
      'Two slits: bright d sin θ = mλ, dark (m + ½)λ; fringe spacing λL/d.',
      'Thin films: path 2nt plus half-wave shifts on reflection from higher n; AR coating t = λ/(4n).',
      'Single slit minima a sin θ = mλ; grating maxima d sin θ = mλ, very sharp.',
      'Rayleigh: θ_R = 1.22λ/D limits all optical instruments.',
    ],
  },
  connections: [
    { id: 'col-waves', relation: 'foundation', note: 'Superposition of waves.' },
    { id: 'col-geometric-optics', relation: 'foundation', note: 'Where the ray model is enough.' },
    { id: 'col-quantum-intro', relation: 'extension', note: 'Electrons diffract too: matter waves.' },
  ],
  sources: [
    { source: 'osx-up3', locator: 'Chapter 3 “Interference”, sections 3.1 “Young’s Double-Slit Interference”, 3.2 “Mathematics of Interference” and 3.4 “Interference in Thin Films”', usedFor: 'Two-slit conditions, intensity, thin films.' },
    { source: 'osx-up3', locator: 'Chapter 4 “Diffraction”, sections 4.1 “Single-Slit Diffraction”, 4.4 “Diffraction Gratings” and 4.5 “Circular Apertures and Resolution”', usedFor: 'Single-slit minima, gratings, Rayleigh criterion.' },
  ],
  glossary: ['interference', 'diffraction', 'diffraction-grating', 'coherence'],
  formulas: ['f-interference'],
};

export const colRelativityIntro: Lesson = {
  kind: 'lesson',
  id: 'col-relativity-intro',
  version: 1,
  track: 'col',
  module: 'col-m13',
  title: 'Special relativity (optional introduction)',
  bgTitle: 'Специална теория на относителността (въведение по избор)',
  status: 'learner-ready',
  summary: 'Einstein’s two postulates; the relativity of simultaneity; time dilation and length contraction from a light clock; relativistic velocity addition; relativistic momentum and energy, E = γmc² and E² = (pc)² + (mc²)².',
  minutes: 50,
  objectives: [
    'State the two postulates and explain why they force time and length to depend on the observer.',
    'Derive time dilation Δt = γΔt₀ from a light clock and apply length contraction L = L₀/γ.',
    'Combine velocities relativistically and show that no speed exceeds c.',
    'Use E = γmc², K = (γ − 1)mc² and E² = (pc)² + (mc²)².',
  ],
  prerequisites: { required: ['col-momentum-collisions'], optional: ['col-relative-motion', 'col-waves'] },
  math: [
    { skill: 'Square roots and the Pythagorean theorem', why: 'γ = 1/√(1 − v²/c²) from the light-clock triangle.', unit: 'math-geometry' },
    { skill: 'Algebra with ratios', why: 'Working in units of c and mc².', unit: 'math-rearranging' },
  ],
  opening: {
    question: 'Muons are created by cosmic rays about 15 km up and live on average 2.2 microseconds. Even at nearly the speed of light they should cover only about 660 m before decaying — yet detectors at sea level count them by the thousand. How?',
    body: [
      r`**School-level foundation.** {l:col-relative-motion|Relative motion} combined velocities by simple addition, and {l:col-momentum-collisions|Momentum} used $p = mv$. **What this lesson adds:** what replaces these at speeds approaching that of light. This is an optional introduction beyond a typical first-year mechanics course; it is included because its consequences — GPS corrections, particle accelerators, nuclear energy — are everywhere.`,
      r`The answer to the muon puzzle is that, from the ground, the muon’s internal clock runs slow.`,
    ],
  },
  sections: [
    {
      id: 'postulates',
      title: 'The postulates and their consequences',
      blocks: [
        { t: 'p', text: r`Einstein (1905) built special relativity on two postulates: the laws of physics are the same in every inertial frame, and the speed of light in vacuum, $c$, is the same for all inertial observers regardless of the motion of the source. The second contradicts the everyday velocity addition of {l:col-relative-motion|relative motion}, and something must give: it is our assumption that time and length are the same for everyone. Events simultaneous in one frame are, in general, not simultaneous in another.` },
        { t: 'figure', figure: { fig: 'light-clock', caption: 'A light clock: the moving clock’s pulse travels a longer path at the same speed c.', alt: 'Left: two mirrors a distance L apart with a light pulse going straight up and down, one tick Δt₀ = 2L/c. Right: the same clock moving sideways at v; the pulse follows a zigzag. A right triangle shows legs L and vΔt/2 and hypotenuse cΔt/2, giving Δt = γΔt₀.' } },
        { t: 'eq', tex: r`\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}, \qquad \Delta t = \gamma\,\Delta t_0, \qquad L = \frac{L_0}{\gamma}, \qquad u = \frac{u' + v}{1 + u'v/c^2}`, kind: 'consequence', formula: 'f-relativity', symbols: [{ s: '\\gamma', name: 'Lorentz factor (≥ 1)', unit: '1' }, { s: '\\Delta t_0', name: 'proper time: measured by a clock at rest relative to the events', unit: '\\mathrm{s}' }, { s: 'L_0', name: 'proper length: measured at rest relative to the object', unit: '\\mathrm{m}' }], conditions: 'Inertial frames in uniform relative motion at speed v; lengths contract only along the direction of motion.' },
        { t: 'p', text: r`From the light clock: in the clock’s own frame a tick is $\Delta t_0 = 2L/c$. From the ground the pulse travels the hypotenuse, $(c\Delta t/2)^2 = L^2 + (v\Delta t/2)^2$, which solves to $\Delta t = \gamma\Delta t_0$. Every clock — atomic, biological, a muon’s decay — must behave the same way, or the first postulate would fail. For everyday speeds $\gamma$ differs from 1 by less than a part in a billion, so Newtonian mechanics is an excellent approximation.` },
        { t: 'figure', figure: { fig: 'gamma-plot', caption: 'The Lorentz factor rises sharply only near c.', alt: 'Graph of γ against v/c from 0 to 1: flat near 1 up to about 0.3c, 1.25 at 0.6c, 1.67 at 0.8c, 7.09 at 0.99c, rising steeply towards infinity at c.' } },
        { t: 'interactive', id: 'relativity-lab', intro: 'Predict first. Then lower the speed: below what speed does the relativistic distance stop being noticeably different from the classical one?' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — cosmic-ray muons',
            situation: r`A muon has a proper mean lifetime of $2.2\ \mu\mathrm{s}$ and moves at $0.995c$. How far does it travel in one mean lifetime, as measured from the ground?`,
            known: [r`$\Delta t_0 = 2.2\ \mu\mathrm{s}$`, r`$v = 0.995c$`, r`$c = 3.00 \times 10^8\ \mathrm{m/s}$`],
            unknown: r`$\Delta t$, distance`,
            model: 'Ground frame inertial; the muon’s lifetime is a proper time.',
            relations: [r`\gamma = \frac{1}{\sqrt{1 - 0.995^2}}`, r`\Delta t = \gamma\Delta t_0`, r`d = v\Delta t`],
            substitute: [r`\gamma = \frac{1}{\sqrt{0.009975}} = 10.0`, r`d = 0.995 \times 3.00 \times 10^8 \times 22\times 10^{-6}\ \mathrm{m}`],
            result: r`\Delta t = 22\ \mu\mathrm{s}, \qquad d \approx 6.6\ \mathrm{km}\ \ (\text{versus } 660\ \mathrm{m} \text{ without relativity})`,
            interpret: 'In the muon’s frame, its lifetime is a normal 2.2 µs but the atmosphere is contracted by γ ≈ 10: both frames agree on how many muons reach the ground.',
            check: r`Experiments (Rossi and Hall 1941; many since) confirm the muon flux at sea level ✓.`,
          },
        },
      ],
    },
    {
      id: 'energy',
      title: 'Momentum and energy',
      blocks: [
        { t: 'p', text: r`For momentum to be conserved in every inertial frame, it must be redefined as $p = \gamma mv$. The corresponding energy is` },
        { t: 'eq', tex: r`E = \gamma mc^2, \qquad K = (\gamma - 1)mc^2, \qquad E_0 = mc^2, \qquad E^2 = (pc)^2 + (mc^2)^2`, kind: 'law', formula: 'f-rel-energy', symbols: [{ s: 'E_0', name: 'rest energy', unit: '\\mathrm{J}' }, { s: 'p', name: 'relativistic momentum γmv', unit: '\\mathrm{kg\\,m/s}' }], conditions: 'm is the (invariant) mass. For v ≪ c, K reduces to ½mv². Photons have m = 0 and E = pc.' },
        { t: 'p', text: r`As $v \to c$, $\gamma \to \infty$: an infinite energy would be needed to accelerate a massive object to $c$. That is why accelerators raise particle energies enormously while speeds creep from 0.99c to 0.999 999c. The rest energy $mc^2$ is enormous — 1 g corresponds to about $9 \times 10^{13}$ J — and the mass difference between reactants and products is what is released in nuclear reactions.` },
        {
          t: 'example', example: {
            title: 'Worked example 2 — a fast proton',
            style: 'faded',
            situation: r`A proton ($mc^2 = 938.3\ \mathrm{MeV}$) moves at $0.80c$. Find its total and kinetic energy, and compare with $\tfrac12 mv^2$.`,
            known: [r`$mc^2 = 938.3\ \mathrm{MeV}$`, r`$v/c = 0.80$`],
            unknown: r`$E$, $K$`,
            model: 'Special relativity.',
            relations: [r`\gamma = \frac{1}{\sqrt{1 - 0.64}} = \frac{1}{0.6}`, r`E = \gamma mc^2,\quad K = E - mc^2`],
            substitute: [r`E = 1.667 \times 938.3\ \mathrm{MeV}`],
            result: r`E = 1564\ \mathrm{MeV}, \qquad K = 626\ \mathrm{MeV}, \qquad \tfrac12 mv^2 = 0.32 \times 938.3 = 300\ \mathrm{MeV}`,
            interpret: 'The classical formula underestimates the kinetic energy by more than half at 0.8c.',
            check: r`$E^2 - (pc)^2$ with $pc = \gamma mvc = 1.333 \times 938.3 = 1251$ MeV: $1564^2 - 1251^2 = 938^2$ ✓.`,
          },
        },
        { t: 'callout', kind: 'limits', title: 'Scope', body: [r`This lesson stays with inertial frames. Gravity and accelerated frames belong to general relativity; the satellites of navigation systems need corrections from both theories.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'sr-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:lorentz-factor'],
      prompt: r`What is the Lorentz factor $\gamma$ at $v = 0.60c$?`, label: 'γ =',
      answer: { value: 1.25, unit: '' },
      misconceptions: [{ value: 0.8, unit: '', tag: 'inverted', message: 'γ = 1/√(1 − v²/c²) is always at least 1.' }],
      hints: { concept: 'γ = 1/√(1 − β²).', relation: r`$1/\sqrt{1 - 0.36}$`, partial: r`$\sqrt{0.64} = 0.8$`, solution: '1.25' },
    },
    {
      id: 'sr-p2', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:time-dilation'],
      prompt: r`A spacecraft passes Earth at $0.80c$. Its clock records exactly 1 hour. How long does that interval last as measured on Earth, in minutes?`, label: 'Δt =',
      answer: { value: 100, unit: 'min' },
      misconceptions: [{ value: 36, unit: 'min', tag: 'inverted', message: 'The moving clock runs slow as seen from Earth: Earth measures a longer interval, γΔt₀.' }],
      hints: { concept: 'Δt = γΔt₀ (the spacecraft clock measures proper time).', relation: r`$\gamma = 1/0.6$`, partial: 'γ = 1.667', solution: '100 min' },
    },
    {
      id: 'sr-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:postulates'],
      prompt: 'Which statement is one of the postulates of special relativity?',
      options: [
        { id: 'a', text: 'The speed of light in vacuum is the same for all inertial observers', correct: true, explain: 'Together with the principle of relativity, this is the foundation of the theory.' },
        { id: 'b', text: 'Moving clocks run slow', correct: false, explain: 'That is a consequence derived from the postulates.' },
        { id: 'c', text: 'Mass and energy are equivalent', correct: false, explain: 'Also a derived consequence.' },
        { id: 'd', text: 'Nothing can travel faster than sound', correct: false, explain: 'The limit concerns light.' },
      ],
      hints: { concept: 'Two postulates.', relation: 'Same laws in all inertial frames; same c.', partial: 'The others follow from them.', solution: 'The constancy of c.' },
    },
    {
      id: 'sr-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:length-contraction'],
      prompt: 'Length contraction (numbers change each time).', label: 'L =',
      params: { L0: { min: 10, max: 100, step: 10 }, b: { min: 0.2, max: 0.95, step: 0.05 } },
      generate: ({ L0, b }) => {
        const L = L0 * Math.sqrt(1 - b * b);
        return {
          prompt: r`A spaceship has proper length $${L0}\ \mathrm{m}$. What length do observers on a planet measure as it flies past at $${b}c$?`,
          answer: { value: L, unit: 'm' },
          misconceptions: [{ value: L0 / Math.sqrt(1 - b * b), unit: 'm', tag: 'inverted', message: 'Moving objects are shorter along their motion: divide by γ.' }],
          hints: { concept: 'L = L₀/γ = L₀√(1 − v²/c²).', relation: r`$${L0}\sqrt{1 - ${b}^2}$`, partial: `γ = ${fmt(1 / Math.sqrt(1 - b * b), 4)}`, solution: `${fmt(L)} m` },
          valid: true,
        };
      },
      hints: { concept: 'Length contraction.', relation: 'L = L₀/γ.', partial: 'γ ≥ 1.', solution: 'L₀√(1 − β²)' },
    },
    {
      id: 'sr-p5', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:velocity-addition'],
      prompt: r`A spaceship moving at $0.50c$ relative to Earth fires a probe forward at $0.50c$ relative to the ship. What is the probe’s speed relative to Earth, as a fraction of $c$?`, label: 'u/c =',
      answer: { value: 0.8, unit: '' },
      misconceptions: [{ value: 1, unit: '', tag: 'model', message: 'Velocities do not simply add near c: u = (u′ + v)/(1 + u′v/c²).' }],
      hints: { concept: 'Relativistic velocity addition.', relation: r`$(0.5 + 0.5)/(1 + 0.25)$`, partial: 'Denominator 1.25', solution: '0.80c' },
    },
    {
      id: 'sr-p6', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:rel-energy'],
      prompt: r`A proton ($mc^2 = 938.3\ \mathrm{MeV}$) moves at $0.80c$.`,
      steps: [
        { id: 's1', prompt: 'Lorentz factor.', label: 'γ =', answer: { value: 1.6667, unit: '' }, errorIfWrong: 'arithmetic', misconceptions: [] },
        { id: 's2', prompt: 'Total energy.', label: 'E =', answer: { value: 1563.8, unit: 'MeV' }, errorIfWrong: 'arithmetic', misconceptions: [] },
        { id: 's3', prompt: 'Kinetic energy.', label: 'K =', answer: { value: 625.5, unit: 'MeV' }, errorIfWrong: 'model', misconceptions: [{ value: 300.3, unit: 'MeV', tag: 'model', message: 'That is ½mv², valid only for v ≪ c. Use K = (γ − 1)mc².' }] },
      ],
      hints: { concept: 'E = γmc²; K = (γ − 1)mc².', relation: r`$\gamma = 1/\sqrt{1 - 0.64}$`, partial: 'γ = 1.667', solution: '1.667; 1564 MeV; 626 MeV' },
    },
    {
      id: 'sr-p7', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:rest-energy'],
      prompt: r`What is the rest energy of $1.0\ \mathrm{g}$ of matter? (Use $c = 3.00 \times 10^8\ \mathrm{m/s}$.)`, label: 'E₀ =',
      answer: { value: 9e13, unit: 'J' },
      misconceptions: [{ value: 9e16, unit: 'J', tag: 'unit', message: 'Convert grams to kilograms: 1.0 g = 1.0 × 10⁻³ kg.' }, { value: 3e5, unit: 'J', tag: 'model', message: 'E = mc²: square the speed of light.' }],
      hints: { concept: 'E₀ = mc².', relation: r`$1.0 \times 10^{-3} \times (3.00 \times 10^8)^2$`, partial: r`$c^2 = 9.0 \times 10^{16}$`, solution: r`$9.0 \times 10^{13}$ J` },
    },
  ],
  review: {
    points: [
      'Postulates: same laws in all inertial frames; same c for all inertial observers.',
      'γ = 1/√(1 − v²/c²); moving clocks run slow, Δt = γΔt₀; moving lengths contract, L = L₀/γ.',
      'Velocities combine as (u′ + v)/(1 + u′v/c²); nothing massive reaches c.',
      'p = γmv; E = γmc²; K = (γ − 1)mc²; E² = (pc)² + (mc²)².',
    ],
  },
  connections: [
    { id: 'col-relative-motion', relation: 'foundation', note: 'Galilean velocity addition, which relativity replaces.' },
    { id: 'col-momentum-collisions', relation: 'foundation', note: 'Momentum conservation, preserved by redefining p.' },
    { id: 'hs-nuclear', relation: 'application', note: 'Mass defect and nuclear energy, E = mc².' },
    { id: 'col-quantum-intro', relation: 'parallel', note: 'The other revolution of early twentieth-century physics.' },
  ],
  sources: [
    { source: 'osx-up3', locator: 'Chapter 5 “Relativity”, sections 5.1 “Invariance of Physical Laws”, 5.2 “Relativity of Simultaneity”, 5.3 “Time Dilation”, 5.4 “Length Contraction”, 5.6 “Relativistic Velocity Transformation”, 5.8 “Relativistic Momentum” and 5.9 “Relativistic Energy”', usedFor: 'Postulates, simultaneity, light-clock derivation, contraction, velocity addition, momentum and energy; the muon example.' },
  ],
  glossary: ['inertial-frame', 'lorentz-factor', 'time-dilation', 'length-contraction', 'rest-energy'],
  formulas: ['f-relativity', 'f-rel-energy'],
};

export const colQuantumIntro: Lesson = {
  kind: 'lesson',
  id: 'col-quantum-intro',
  version: 1,
  track: 'col',
  module: 'col-m13',
  title: 'Photons and matter waves (optional introduction)',
  bgTitle: 'Фотони и вълни на материята (въведение по избор)',
  status: 'learner-ready',
  summary: 'Blackbody radiation and Planck’s quantum hypothesis; the photoelectric and Compton effects as evidence for photons; Bohr’s model of hydrogen; de Broglie’s matter waves and electron diffraction; wave–particle duality and the uncertainty principle.',
  minutes: 55,
  objectives: [
    'Use Wien’s law and the Stefan–Boltzmann law, and explain why Planck needed quantised energy.',
    'Apply E = hf to the photoelectric effect and Δλ = (h/mc)(1 − cos θ) to Compton scattering.',
    'Calculate photon wavelengths for hydrogen transitions with E_n = −13.6 eV/n².',
    'Calculate de Broglie wavelengths and explain why electrons diffract but baseballs do not.',
  ],
  prerequisites: { required: ['col-wave-optics'], optional: ['hs-quantum-intro', 'col-relativity-intro'] },
  math: [
    { skill: 'Powers of ten', why: 'h = 6.626 × 10⁻³⁴ J·s; wavelengths in nm and pm.', unit: 'math-powers' },
    { skill: 'Exponentials', why: 'Planck’s law contains e^(hc/λkT).', unit: 'math-exp-log' },
  ],
  opening: {
    question: 'Light makes interference fringes, so it is a wave. Light knocks electrons out of metal one quantum at a time, so it is a particle. Electrons, the very model of particles, also make interference fringes. What, then, are light and electrons?',
    body: [
      r`**School-level foundation.** {l:hs-quantum-intro|Quantum ideas} introduced photons, the photoelectric effect and energy levels. **What this lesson adds:** the quantitative evidence — blackbody spectra, Compton scattering, Bohr’s model, matter waves — that forced physics to accept that both light and matter have wave and particle properties. This is an optional introduction beyond a typical first-year course.`,
      r`Quantum mechanics itself, built on these clues in the 1920s, underlies chemistry, semiconductors, lasers and solar cells.`,
    ],
  },
  sections: [
    {
      id: 'photons',
      title: 'Evidence for photons',
      blocks: [
        { t: 'p', text: r`A hot body glows with a continuous spectrum. For an ideal absorber and emitter — a {g:blackbody|blackbody} — the spectrum depends only on temperature. Its peak shifts with temperature and its total output rises steeply:` },
        { t: 'eq', tex: r`\lambda_{\max}T = 2.898 \times 10^{-3}\ \mathrm{m\,K}, \qquad \frac{P}{A} = \sigma T^4, \qquad E = hf = \frac{hc}{\lambda}, \qquad K_{\max} = hf - \phi, \qquad \Delta\lambda = \frac{h}{m_ec}(1 - \cos\theta)`, kind: 'law', formula: 'f-quantum', symbols: [{ s: '\\sigma', name: 'Stefan–Boltzmann constant 5.670 × 10⁻⁸', unit: '\\mathrm{W/(m^2\\,K^4)}' }, { s: 'h', name: 'Planck constant 6.626 × 10⁻³⁴', unit: '\\mathrm{J\\,s}' }, { s: '\\phi', name: 'work function of the metal', unit: '\\mathrm{eV}' }, { s: 'h/(m_ec)', name: 'Compton wavelength of the electron, 2.43 pm', unit: '\\mathrm{m}' }], conditions: 'Ideal blackbody (multiply by emissivity for real surfaces); photoelectric equation for the fastest electrons; Compton formula for scattering from a free electron at rest.' },
        { t: 'p', text: r`Classical physics predicted that a blackbody should radiate unlimited energy at short wavelengths (the “ultraviolet catastrophe”). Planck (1900) matched the observed curve by assuming that oscillators exchange energy only in packets $hf$. Einstein (1905) took the step of treating light itself as made of such quanta — {g:photon|photons} — explaining why in the photoelectric effect the electron energy depends on frequency, not intensity. Compton (1923) showed that X-rays scattered by electrons lose energy exactly as a particle with momentum $p = h/\lambda$ would in a collision.` },
        { t: 'figure', figure: { fig: 'blackbody-curves', caption: 'Blackbody spectra: hotter is brighter and bluer.', alt: 'Three curves of spectral radiance against wavelength from 100 to 2500 nm for 3000 K, 4500 K and 5800 K. The 5800 K curve is tallest with its peak near 500 nm inside the marked visible band; the 3000 K curve is much lower with its peak near 970 nm in the infrared.' } },
        { t: 'interactive', id: 'blackbody-lab', intro: 'Predict first. Then set 3000 K, roughly a filament lamp: where is its peak, and how much of the curve lies in the visible band?' },
        { t: 'interactive', id: 'photoelectric-lab', intro: 'Check the photoelectric equation: what happens below the threshold frequency, however bright the light?' },
        {
          t: 'example', example: {
            title: 'Worked example 1 — the Sun and the photoelectric effect',
            situation: r`(a) The Sun’s surface is at about $5800\ \mathrm{K}$. Find its peak wavelength and the power radiated per square metre. (b) Light of $400\ \mathrm{nm}$ falls on a metal of work function $2.30\ \mathrm{eV}$. Find the maximum kinetic energy of the electrons.`,
            known: [r`$T = 5800\ \mathrm{K}$`, r`$\lambda = 400\ \mathrm{nm}$`, r`$\phi = 2.30\ \mathrm{eV}$`, r`$hc = 1240\ \mathrm{eV\,nm}$`],
            unknown: r`$\lambda_{\max}$, $P/A$; $K_{\max}$`,
            model: 'Ideal blackbody; photoelectric equation.',
            relations: [r`\lambda_{\max} = \frac{b}{T}, \quad \frac PA = \sigma T^4`, r`K_{\max} = \frac{hc}{\lambda} - \phi`],
            substitute: [r`\lambda_{\max} = \frac{2.898 \times 10^{-3}}{5800}\ \mathrm{m}, \quad \frac PA = 5.670 \times 10^{-8} \times 5800^4`, r`\frac{hc}{\lambda} = \frac{1240}{400} = 3.10\ \mathrm{eV}`],
            result: r`\lambda_{\max} = 500\ \mathrm{nm}, \quad P/A = 6.4 \times 10^7\ \mathrm{W/m^2}; \qquad K_{\max} = 0.80\ \mathrm{eV}`,
            interpret: 'The Sun peaks in the middle of the visible range — not a coincidence, since our eyes evolved under it. A 400 nm photon carries enough energy to free an electron with 0.8 eV to spare.',
            check: r`Red light at 700 nm has only 1.77 eV, below 2.30 eV: no photoelectrons at any intensity ✓.`,
          },
        },
      ],
    },
    {
      id: 'matter-waves',
      title: 'Atoms and matter waves',
      blocks: [
        { t: 'p', text: r`Bohr (1913) proposed that the electron in hydrogen occupies only certain orbits, with energies $E_n = -13.6\ \mathrm{eV}/n^2$, and emits or absorbs a photon of energy $E_{n_2} - E_{n_1}$ when it jumps between them. The model reproduces hydrogen’s spectrum, though it fails for other atoms and was replaced by quantum mechanics.` },
        { t: 'figure', figure: { fig: 'energy-levels', caption: 'Hydrogen’s energy levels. Jumps down to n = 2 give its four visible lines.', alt: 'Horizontal lines for hydrogen levels n = 1 (−13.6 eV), 2 (−3.40), 3 (−1.51), 4 (−0.85) and higher, converging towards 0 eV. Coloured arrows show jumps from n = 3, 4, 5 and 6 down to n = 2, labelled 657, 487, 434 and 410 nm.' } },
        { t: 'p', text: r`De Broglie (1924) reversed Einstein’s argument: if waves have momentum $p = h/\lambda$, perhaps particles have a wavelength. Electron diffraction from crystals (Davisson and Germer, 1927) confirmed it:` },
        { t: 'eq', tex: r`\lambda = \frac{h}{p} = \frac{h}{mv}, \qquad \lambda = \frac{h}{\sqrt{2meV}}\ \text{(accelerated through } V\text{)}, \qquad E_n = -\frac{13.6\ \mathrm{eV}}{n^2}, \qquad \Delta x\,\Delta p \ge \frac{\hbar}{2}`, kind: 'law', formula: 'f-de-broglie', symbols: [{ s: '\\lambda', name: 'de Broglie wavelength', unit: '\\mathrm{m}' }, { s: '\\hbar', name: 'h/(2π)', unit: '\\mathrm{J\\,s}' }], conditions: 'Non-relativistic momentum in the accelerated-electron formula; Bohr energies for hydrogen only.' },
        {
          t: 'example', example: {
            title: 'Worked example 2 — an electron and a baseball',
            style: 'faded',
            situation: r`Compare the de Broglie wavelength of an electron accelerated through $100\ \mathrm{V}$ with that of a $0.145\ \mathrm{kg}$ baseball at $40\ \mathrm{m/s}$.`,
            known: [r`$m_e = 9.109 \times 10^{-31}\ \mathrm{kg}$`, r`$e = 1.602 \times 10^{-19}\ \mathrm{C}$`, r`$h = 6.626 \times 10^{-34}\ \mathrm{J\,s}$`],
            unknown: r`$\lambda_e$, $\lambda_{\text{ball}}$`,
            model: 'Non-relativistic momenta.',
            relations: [r`\lambda_e = \frac{h}{\sqrt{2m_e eV}}`, r`\lambda_{\text{ball}} = \frac{h}{mv}`],
            substitute: [r`\lambda_e = \frac{6.626 \times 10^{-34}}{\sqrt{2 \times 9.109 \times 10^{-31} \times 1.602 \times 10^{-19} \times 100}}`, r`\lambda_{\text{ball}} = \frac{6.626 \times 10^{-34}}{0.145 \times 40}`],
            result: r`\lambda_e = 1.23 \times 10^{-10}\ \mathrm{m} = 0.123\ \mathrm{nm}, \qquad \lambda_{\text{ball}} = 1.1 \times 10^{-34}\ \mathrm{m}`,
            interpret: 'The electron’s wavelength matches the spacing of atoms in a crystal, so crystals diffract electrons — the principle of the electron microscope. The baseball’s is 10²⁰ times smaller than a nucleus: its wave nature can never be observed.',
            check: r`Electron speed 5.9 × 10⁶ m/s ≈ 0.02c: non-relativistic ✓.`,
          },
        },
        { t: 'callout', kind: 'limits', title: 'Wave–particle duality', body: [r`Neither “wave” nor “particle” is the full story. Light and electrons are detected as localised quanta, but where they arrive is governed by a wave that interferes. Heisenberg’s uncertainty principle expresses the trade-off: confining a particle’s position makes its momentum uncertain. A proper treatment needs the Schrödinger equation, beyond this introduction.`] },
      ],
    },
  ],
  practice: [
    {
      id: 'qp-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:wien'],
      prompt: r`The filament of an incandescent lamp is at about $3000\ \mathrm{K}$. At what wavelength does it radiate most strongly?`, label: 'λ_max =',
      answer: { value: 966, unit: 'nm' },
      misconceptions: [{ value: 8.694e9, unit: 'nm', tag: 'algebra', message: 'Wien’s law is λ_max = b/T: divide by T.' }],
      hints: { concept: 'λ_max = b/T.', relation: r`$2.898 \times 10^{-3}/3000$`, partial: r`$9.66 \times 10^{-7}$ m`, solution: '966 nm (infrared)' },
    },
    {
      id: 'qp-p2', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:photon-energy'],
      prompt: r`What is the energy of a $500\ \mathrm{nm}$ photon, in electronvolts?`, label: 'E =',
      answer: { value: 2.48, unit: 'eV' },
      misconceptions: [{ value: 3.973e-19, unit: 'eV', tag: 'unit', message: 'That is in joules; divide by 1.602 × 10⁻¹⁹ J/eV.' }],
      hints: { concept: 'E = hc/λ.', relation: r`$1240\ \mathrm{eV\,nm}/500\ \mathrm{nm}$`, partial: r`$3.97 \times 10^{-19}$ J`, solution: '2.48 eV' },
    },
    {
      id: 'qp-p3', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:photoelectric'],
      prompt: 'Light below a metal’s threshold frequency shines on it. If the intensity is increased tenfold:',
      options: [
        { id: 'a', text: 'Still no electrons are emitted', correct: true, explain: 'Each photon has too little energy, hf < φ; more photons do not help.' },
        { id: 'b', text: 'Electrons are emitted after a delay while energy accumulates', correct: false, explain: 'That was the classical expectation, and it is not observed.' },
        { id: 'c', text: 'Electrons are emitted with ten times the energy', correct: false, explain: 'Intensity changes the number of photons, not their energy.' },
        { id: 'd', text: 'Electrons are emitted with lower energy', correct: false, explain: 'None are emitted at all.' },
      ],
      hints: { concept: 'One photon frees one electron.', relation: 'Need hf ≥ φ.', partial: 'Intensity = number of photons.', solution: 'No emission.' },
    },
    {
      id: 'qp-p4', kind: 'param', format: 'numerical', difficulty: 2, skills: ['phys:de-broglie'],
      prompt: 'de Broglie wavelength of an accelerated electron (numbers change each time).', label: 'λ =',
      params: { V: { min: 50, max: 1000, step: 50 } },
      generate: ({ V }) => {
        const lam = 6.626e-34 / Math.sqrt(2 * 9.109e-31 * 1.602e-19 * V) * 1e9;
        return {
          prompt: r`An electron is accelerated from rest through $${V}\ \mathrm{V}$. What is its de Broglie wavelength? ($h = 6.626 \times 10^{-34}\ \mathrm{J\,s}$)`,
          answer: { value: lam, unit: 'nm' },
          misconceptions: [{ value: lam * Math.SQRT2, unit: 'nm', tag: 'algebra', message: 'p = √(2meV): keep the factor 2 from K = p²/(2m).' }],
          hints: { concept: 'λ = h/p with p = √(2meV).', relation: r`$\lambda = h/\sqrt{2 m_e e \times ${V}}$`, partial: `p = ${fmt(Math.sqrt(2 * 9.109e-31 * 1.602e-19 * V))} kg·m/s`, solution: `${fmt(lam)} nm` },
          valid: true,
        };
      },
      hints: { concept: 'Matter waves.', relation: 'λ = h/√(2meV).', partial: 'Find p first.', solution: 'h/√(2meV)' },
    },
    {
      id: 'qp-p5', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['phys:compton'],
      prompt: r`X-rays are scattered straight back ($\theta = 180°$) by free electrons. By how much does their wavelength increase?`, label: 'Δλ =',
      answer: { value: 4.853, unit: 'pm' },
      misconceptions: [{ value: 2.426, unit: 'pm', tag: 'model', message: 'That is for 90°. At 180°, 1 − cos θ = 2.' }],
      hints: { concept: 'Δλ = (h/m_ec)(1 − cos θ).', relation: r`$2.426\ \mathrm{pm} \times (1 - \cos 180°)$`, partial: '1 − (−1) = 2', solution: '4.85 pm' },
    },
    {
      id: 'qp-p6', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['phys:bohr'],
      prompt: r`A hydrogen atom drops from $n = 4$ to $n = 2$.`,
      steps: [
        { id: 's1', prompt: 'Energy of the emitted photon.', label: 'E =', answer: { value: 2.55, unit: 'eV' }, errorIfWrong: 'sign', misconceptions: [{ value: 4.25, unit: 'eV', tag: 'sign', message: 'Subtract the energies: (−0.85) − (−3.40).' }] },
        { id: 's2', prompt: 'Its wavelength.', label: 'λ =', answer: { value: 486.3, unit: 'nm' }, errorIfWrong: 'arithmetic', misconceptions: [] },
      ],
      hints: { concept: 'E = 13.6(1/2² − 1/4²) eV; λ = hc/E.', relation: r`$13.6 \times (0.25 - 0.0625)$`, partial: 'E = 2.55 eV', solution: '2.55 eV; 486 nm (blue-green)' },
    },
    {
      id: 'qp-p7', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['phys:stefan'],
      prompt: r`How much power does each square metre of an ideal blackbody at $1000\ \mathrm{K}$ radiate?`, label: 'P/A =',
      answer: { value: 56700, unit: 'W/m^2' },
      misconceptions: [{ value: 5.67e-5, unit: 'W/m^2', tag: 'algebra', message: 'Multiply σ by T⁴ = 10¹².' }],
      hints: { concept: 'P/A = σT⁴.', relation: r`$5.670 \times 10^{-8} \times 1000^4$`, partial: r`$T^4 = 10^{12}$`, solution: '56.7 kW/m²' },
    },
  ],
  review: {
    points: [
      'Blackbody: λ_max = b/T; P/A = σT⁴; Planck’s quanta E = hf explain the spectrum.',
      'Photoelectric: K_max = hf − φ; Compton: Δλ = (h/m_ec)(1 − cos θ) — light carries energy and momentum in quanta.',
      'Bohr: E_n = −13.6 eV/n²; photons carry the difference between levels.',
      'de Broglie: λ = h/p; electrons diffract; duality and the uncertainty principle Δx Δp ≥ ħ/2.',
    ],
  },
  connections: [
    { id: 'hs-quantum-intro', relation: 'foundation', note: 'Photons and energy levels qualitatively.' },
    { id: 'col-wave-optics', relation: 'foundation', note: 'Interference and diffraction, the signature of waves.' },
    { id: 'col-relativity-intro', relation: 'parallel', note: 'E = pc for photons; the other pillar of modern physics.' },
    { id: 'el-ev-storage-res', relation: 'application', note: 'Solar cells rely on photons freeing electrons in a semiconductor.' },
  ],
  sources: [
    { source: 'osx-up3', locator: 'Chapter 6 “Photons and Matter Waves”, sections 6.1 “Blackbody Radiation”, 6.2 “Photoelectric Effect”, 6.3 “The Compton Effect”, 6.4 “Bohr’s Model of the Hydrogen Atom”, 6.5 “De Broglie’s Matter Waves” and 6.6 “Wave-Particle Duality”', usedFor: 'Blackbody laws, photons, Compton scattering, Bohr model, matter waves, duality.' },
    { source: 'osx-up3', locator: 'Chapter 7 “Quantum Mechanics”, section 7.2 “The Heisenberg Uncertainty Principle”', usedFor: 'Statement of the uncertainty principle.' },
  ],
  glossary: ['blackbody', 'photon', 'work-function', 'compton-effect', 'de-broglie-wavelength', 'wave-particle-duality'],
  formulas: ['f-quantum', 'f-de-broglie', 'f-photon', 'f-photoelectric'],
};
