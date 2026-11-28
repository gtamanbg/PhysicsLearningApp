import type { Exercise } from './types';

const r = String.raw;
const noHints = { concept: '', relation: '', partial: '', solution: '' };

/**
 * Optional starting diagnostic. Every item allows "I do not know". Items are
 * tagged either as a MATHEMATICS skill (pointing to a workshop unit) or as a
 * PHYSICS idea (pointing to a lesson and naming the misconception it probes),
 * so the results separate mathematical gaps from physics misunderstandings.
 */
export interface DiagnosticItem { area: 'math' | 'physics'; target: string; probes: string; ex: Exercise }

export const DIAGNOSTIC: DiagnosticItem[] = [
  { area: 'math', target: 'math-arithmetic', probes: 'signed numbers', ex: { id: 'dg-m1', kind: 'numeric', difficulty: 1, skills: ['math:math-arithmetic'], prompt: r`Calculate $-7 + 3 \times (-2)$.`, answer: { value: -13, unit: '' }, hints: noHints } },
  { area: 'math', target: 'math-fractions-ratios', probes: 'fractions and percentages', ex: { id: 'dg-m2', kind: 'numeric', difficulty: 1, skills: ['math:math-fractions-ratios'], prompt: r`A device converts 85 % of 400 J of input energy into useful output. How many joules is that?`, answer: { value: 340, unit: 'J', requireUnit: false }, hints: noHints } },
  { area: 'math', target: 'math-powers', probes: 'powers of ten', ex: { id: 'dg-m3', kind: 'numeric', difficulty: 1, skills: ['math:math-powers'], prompt: r`Simplify $10^{3} \times 10^{-5}$ (enter a decimal or e-notation).`, answer: { value: 0.01, unit: '' }, hints: noHints } },
  { area: 'math', target: 'math-units', probes: 'unit conversion', ex: { id: 'dg-m4', kind: 'numeric', difficulty: 1, skills: ['math:math-units'], prompt: r`Convert $54\ \mathrm{km/h}$ to metres per second.`, answer: { value: 15, unit: 'm/s', expressIn: 'm/s' }, hints: noHints } },
  { area: 'math', target: 'math-proportionality', probes: 'inverse proportion', ex: { id: 'dg-m5', kind: 'mcq', difficulty: 1, skills: ['math:math-proportionality'], prompt: r`If $y = 12/x$, what happens to $y$ when $x$ is tripled?`, options: [
    { id: 'a', text: 'It triples', correct: false, explain: '' }, { id: 'b', text: 'It becomes one third as large', correct: true, explain: '' }, { id: 'c', text: 'It decreases by 3', correct: false, explain: '' }, { id: 'd', text: 'It stays the same', correct: false, explain: '' },
  ], hints: noHints } },
  { area: 'math', target: 'math-rearranging', probes: 'rearranging formulas', ex: { id: 'dg-m6', kind: 'mcq', difficulty: 2, skills: ['math:math-rearranging'], prompt: r`Rearrange $P = \dfrac{V^2}{R}$ to make $R$ the subject.`, options: [
    { id: 'a', text: r`$R = P V^2$`, correct: false, explain: '' }, { id: 'b', text: r`$R = \dfrac{V^2}{P}$`, correct: true, explain: '' }, { id: 'c', text: r`$R = \dfrac{P}{V^2}$`, correct: false, explain: '' }, { id: 'd', text: r`$R = V^2 - P$`, correct: false, explain: '' },
  ], hints: noHints } },
  { area: 'math', target: 'math-graphs-slope', probes: 'slope of a line', ex: { id: 'dg-m7', kind: 'numeric', difficulty: 2, skills: ['math:math-graphs-slope'], prompt: r`A straight line passes through $(2, 5)$ and $(6, 17)$. What is its slope?`, answer: { value: 3, unit: '' }, hints: noHints } },
  { area: 'math', target: 'math-trig', probes: 'right-triangle trigonometry', ex: { id: 'dg-m8', kind: 'numeric', difficulty: 2, skills: ['math:math-trig'], prompt: r`In a right triangle the hypotenuse is 10 cm and one angle is 30°. How long is the side opposite that angle? ($\sin 30^\circ = 0.5$)`, answer: { value: 5, unit: 'cm', requireUnit: false }, hints: noHints } },
  { area: 'math', target: 'math-geometry', probes: 'area of a circle', ex: { id: 'dg-m9', kind: 'numeric', difficulty: 2, skills: ['math:math-geometry'], prompt: r`What is the area of a circle of diameter 2 mm? (Use $\pi \approx 3.14$; answer in mm².)`, answer: { value: Math.PI, unit: 'mm^2', relTol: 0.01, requireUnit: false }, hints: noHints } },
  { area: 'physics', target: 'hs-forces', probes: 'mass versus weight', ex: { id: 'dg-p1', kind: 'mcq', difficulty: 1, skills: ['phys:mass-weight'], prompt: 'An astronaut takes a 2 kg toolbox from Earth to the Moon. What happens to its mass and its weight?', options: [
    { id: 'a', text: 'Both become smaller', correct: false, explain: '' }, { id: 'b', text: 'Mass stays 2 kg; weight becomes smaller', correct: true, explain: '' }, { id: 'c', text: 'Mass becomes smaller; weight stays the same', correct: false, explain: '' }, { id: 'd', text: 'Neither changes', correct: false, explain: '' },
  ], hints: noHints } },
  { area: 'physics', target: 'hs-forces', probes: 'force needed to keep moving (Newton’s first law)', ex: { id: 'dg-p2', kind: 'mcq', difficulty: 1, skills: ['phys:newton1'], prompt: 'A hockey puck slides across almost frictionless ice at constant velocity. What horizontal force is needed to keep it moving like that?', options: [
    { id: 'a', text: 'A force in the direction of motion, equal to its speed', correct: false, explain: '' }, { id: 'b', text: 'A small but steady forward push', correct: false, explain: '' }, { id: 'c', text: 'No horizontal force at all', correct: true, explain: '' }, { id: 'd', text: 'A force opposite to the motion', correct: false, explain: '' },
  ], hints: noHints } },
  { area: 'physics', target: 'hs-speed-graphs', probes: 'reading a position–time graph', ex: { id: 'dg-p3', kind: 'mcq', difficulty: 2, skills: ['phys:xt-graph'], prompt: 'On a position–time graph, an object’s line is horizontal for 10 seconds. During those 10 seconds the object is…', options: [
    { id: 'a', text: 'moving at constant speed', correct: false, explain: '' }, { id: 'b', text: 'at rest', correct: true, explain: '' }, { id: 'c', text: 'accelerating', correct: false, explain: '' }, { id: 'd', text: 'moving backwards', correct: false, explain: '' },
  ], hints: noHints } },
  { area: 'physics', target: 'hs-electrical-quantities', probes: 'current is not used up', ex: { id: 'dg-p4', kind: 'mcq', difficulty: 2, skills: ['phys:current-conservation'], prompt: 'A lamp in a simple series circuit carries a current of 0.5 A into it. What is the current coming out of the lamp?', options: [
    { id: 'a', text: 'Less than 0.5 A, because the lamp uses some current', correct: false, explain: '' }, { id: 'b', text: 'Exactly 0.5 A', correct: true, explain: '' }, { id: 'c', text: 'Zero', correct: false, explain: '' }, { id: 'd', text: 'More than 0.5 A', correct: false, explain: '' },
  ], hints: noHints } },
  { area: 'physics', target: 'hs-work-energy-power', probes: 'power versus energy', ex: { id: 'dg-p5', kind: 'mcq', difficulty: 2, skills: ['phys:power-energy'], prompt: 'Which uses more electrical energy: a 2000 W kettle for 3 minutes, or a 10 W LED lamp for 8 hours?', options: [
    { id: 'a', text: 'The kettle, because 2000 W is much more than 10 W', correct: false, explain: '' }, { id: 'b', text: 'The lamp (80 Wh versus 100 Wh)', correct: false, explain: '' }, { id: 'c', text: 'The kettle: 100 Wh versus 80 Wh', correct: true, explain: '' }, { id: 'd', text: 'They use the same', correct: false, explain: '' },
  ], hints: noHints } },
  { area: 'physics', target: 'hs-electrical-quantities', probes: 'voltage versus current', ex: { id: 'dg-p6', kind: 'mcq', difficulty: 2, skills: ['phys:voltage-current'], prompt: 'Which statement best describes voltage?', options: [
    { id: 'a', text: 'The amount of charge flowing per second', correct: false, explain: '' }, { id: 'b', text: 'The energy transferred per unit of charge between two points', correct: true, explain: '' }, { id: 'c', text: 'The speed of electrons in a wire', correct: false, explain: '' }, { id: 'd', text: 'The amount of electricity stored in a battery', correct: false, explain: '' },
  ], hints: noHints } },
];
