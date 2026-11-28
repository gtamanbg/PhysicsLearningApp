import type { MathUnit } from '../types';

const r = String.raw;

export const mathSimultaneous: MathUnit = {
  kind: 'math',
  id: 'math-simultaneous',
  version: 1,
  module: 'math-m5',
  title: 'Simultaneous linear equations',
  bgTitle: 'Системи линейни уравнения',
  status: 'learner-ready',
  summary: 'Why two unknowns need two independent equations, what a solution means on a graph, and how to solve 2 × 2 systems by substitution and by elimination — the algebra behind Kirchhoff’s laws.',
  minutes: 35,
  objectives: [
    'Explain why two unknowns need two independent equations, and interpret the solution as the intersection of two lines.',
    'Solve a system of two linear equations by substitution.',
    'Solve a system of two linear equations by elimination.',
    'Check a solution by substituting it into both original equations, and recognise systems with no or infinitely many solutions.',
  ],
  prerequisites: { required: ['math-rearranging'], optional: ['math-graphs-slope'] },
  sections: [
    {
      id: 'idea',
      title: 'Two unknowns need two equations',
      blocks: [
        { t: 'p', text: r`One equation such as $x + y = 5$ has endless solutions: $(0, 5)$, $(1, 4)$, $(2.5, 2.5)$ and so on, every point on a straight line. A second, independent condition such as $2x - y = 1$ is another line. A pair of values satisfying **both** must lie on both lines: their intersection. Physics produces such systems whenever two unknown quantities are linked by two laws, for example two unknown currents in a circuit with two loops.` },
        { t: 'figure', figure: { fig: 'two-lines', caption: 'The lines x + y = 5 and 2x − y = 1 cross at (2, 3): the only pair satisfying both equations.', alt: 'Graph with two straight lines: a solid line falling from (−1, 6) to (6, −1), and a dashed line rising steeply. They cross at the marked point (2, 3), labelled solution.' } },
        { t: 'callout', kind: 'note', title: 'When there is no single solution', body: [r`Parallel lines never meet: the system has **no solution** (the equations contradict each other). If the two equations describe the same line (one is a multiple of the other), there are **infinitely many**. In circuits this usually means an equation was repeated, for example writing Kirchhoff’s current law at every node instead of at all but one.`] },
      ],
    },
    {
      id: 'methods',
      title: 'Substitution and elimination',
      blocks: [
        { t: 'p', text: r`**Substitution**: rearrange one equation for one unknown, then substitute it into the other, which leaves a single equation in one unknown. **Elimination**: multiply the equations by numbers so that one unknown has equal (or opposite) coefficients, then subtract (or add) the equations to remove it. Both always give the same answer. Choose whichever needs less arithmetic.` },
        { t: 'example', example: {
          title: 'Worked example 1 — substitution',
          situation: r`Solve $x + y = 5$ and $2x - y = 1$.`,
          known: [r`(1) $x + y = 5$`, r`(2) $2x - y = 1$`],
          unknown: r`$x$, $y$`,
          model: 'Two independent linear equations; substitution.',
          relations: [r`\text{from (1): } y = 5 - x`],
          rearrange: [r`2x - (5 - x) = 1 \;\Rightarrow\; 3x - 5 = 1 \;\Rightarrow\; x = 2`],
          substitute: [r`y = 5 - 2`],
          result: r`x = 2, \qquad y = 3`,
          interpret: 'The point (2, 3), where the two lines cross.',
          check: r`(1): $2 + 3 = 5$ ✓; (2): $4 - 3 = 1$ ✓.`,
        } },
        { t: 'example', example: {
          title: 'Worked example 2 — elimination with two currents',
          style: 'faded',
          situation: r`Two loop equations of a circuit (currents in amperes) are $8I_1 + 6I_2 = 12$ and $6I_1 + 9I_2 = 6$. Solve for $I_1$ and $I_2$.`,
          known: [r`(1) $8I_1 + 6I_2 = 12$`, r`(2) $6I_1 + 9I_2 = 6$`],
          unknown: r`$I_1$, $I_2$`,
          model: 'Elimination: make the I₂ coefficients equal, then subtract.',
          relations: [r`3 \times (1):\ 24 I_1 + 18 I_2 = 36`, r`2 \times (2):\ 12 I_1 + 18 I_2 = 12`],
          rearrange: [r`\text{subtract: } 12 I_1 = 24 \;\Rightarrow\; I_1 = 2`],
          substitute: [r`6(2) + 9 I_2 = 6 \;\Rightarrow\; 9 I_2 = -6`],
          result: r`I_1 = 2\ \mathrm{A}, \qquad I_2 = -\tfrac23\ \mathrm{A} \approx -0.667\ \mathrm{A}`,
          interpret: 'The negative sign means I₂ flows opposite to the direction assumed when the equations were written. The Kirchhoff lesson shows why that is useful information, not an error.',
          check: r`(1): $16 - 4 = 12$ ✓; (2): $12 - 6 = 6$ ✓.`,
          commonMistakes: ['Forgetting to multiply the right-hand side when scaling an equation.', 'Adding when the coefficients have the same sign (subtract instead).'],
        } },
      ],
    },
  ],
  practice: [
    { id: 'sim-p1', kind: 'numeric', format: 'numerical', difficulty: 1, skills: ['math:math-simultaneous'], prompt: r`Solve $x + y = 10$ and $x - y = 4$. What is $x$?`, label: 'x =', answer: { value: 7, unit: '' }, misconceptions: [{ value: 3, tag: 'algebra', message: 'That is y. Adding the equations eliminates y: 2x = 14.' }],
      hints: { concept: 'Adding the equations removes y.', relation: r`$(x + y) + (x - y) = 10 + 4$`, partial: r`$2x = 14$`, solution: 'x = 7 (and y = 3)' } },
    { id: 'sim-p2', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['math:math-simultaneous'], prompt: r`Solve $3x + 2y = 12$ and $x - y = -1$. What is $y$?`, label: 'y =', answer: { value: 3, unit: '' }, misconceptions: [{ value: 2, tag: 'algebra', message: 'That is x. Substitute x = y − 1 into the first equation.' }],
      hints: { concept: 'Substitute from the simpler equation.', relation: r`$x = y - 1$`, partial: r`$3(y - 1) + 2y = 12 \Rightarrow 5y = 15$`, solution: 'y = 3 (x = 2)' } },
    { id: 'sim-p3', kind: 'multistep', format: 'multi-step', difficulty: 2, skills: ['math:math-simultaneous'], prompt: r`Solve by elimination: $4I_1 + 2I_2 = 10$ and $2I_1 + 5I_2 = 9$ (currents in A).`, steps: [
      { id: 's1', prompt: 'I₁', label: 'I₁ =', answer: { value: 2, unit: 'A', requireUnit: false }, errorIfWrong: 'algebra' },
      { id: 's2', prompt: 'I₂', label: 'I₂ =', answer: { value: 1, unit: 'A', requireUnit: false }, errorIfWrong: 'arithmetic' },
    ], hints: { concept: 'Make one coefficient match.', relation: r`$2 \times$ (2): $4I_1 + 10I_2 = 18$`, partial: r`subtract (1): $8 I_2 = 8$`, solution: 'I₂ = 1 A, I₁ = 2 A' } },
    { id: 'sim-p4', kind: 'mcq', format: 'graph', difficulty: 2, skills: ['math:math-simultaneous'], prompt: r`The system $2x + y = 4$ and $4x + 2y = 10$ has…`, options: [
      { id: 'a', text: 'exactly one solution', correct: false, explain: 'Both lines have slope −2: they are parallel.' },
      { id: 'b', text: 'no solution', correct: true, explain: 'The second is the first doubled on the left (4x + 2y) but 10 ≠ 8 on the right: parallel lines, a contradiction.' },
      { id: 'c', text: 'infinitely many solutions', correct: false, explain: 'That would need 4x + 2y = 8.' },
      { id: 'd', text: 'the solution x = 0, y = 4', correct: false, explain: '(0, 4) does not satisfy the second equation.' },
    ], hints: { concept: 'Compare the left-hand sides.', relation: 'Is one a multiple of the other?', partial: 'Doubling the first gives 4x + 2y = 8.', solution: 'No solution.' } },
    { id: 'sim-p5', kind: 'numeric', format: 'numerical', difficulty: 2, skills: ['math:math-simultaneous'], prompt: r`Two resistors carry a total of 5 A, and the current in the first is 1 A more than in the second ($I_1 + I_2 = 5$, $I_1 - I_2 = 1$). Find $I_2$.`, label: 'I₂ =', answer: { value: 2, unit: 'A' }, misconceptions: [{ value: 3, unit: 'A', tag: 'algebra', message: 'That is I₁.' }],
      hints: { concept: 'Subtracting the equations eliminates I₁.', relation: r`$2I_2 = 5 - 1$`, partial: r`$2I_2 = 4$`, solution: '2 A' } },
  ],
  readiness: [
    { id: 'sim-r1', kind: 'numeric', difficulty: 1, skills: ['math:math-simultaneous'], prompt: r`Solve $x + y = 7$, $x - y = 1$. What is $x$?`, label: 'x =', answer: { value: 4, unit: '' }, hints: { concept: '', relation: '', partial: '', solution: '4' } },
    { id: 'sim-r2', kind: 'numeric', difficulty: 2, skills: ['math:math-simultaneous'], prompt: r`Solve $2a + 3b = 13$, $a + b = 5$. What is $b$?`, label: 'b =', answer: { value: 3, unit: '' }, hints: { concept: '', relation: '', partial: '', solution: '3' } },
    { id: 'sim-r3', kind: 'numeric', difficulty: 2, skills: ['math:math-simultaneous'], prompt: r`Solve $5p - 2q = 4$, $3p + 2q = 12$. What is $p$?`, label: 'p =', answer: { value: 2, unit: '' }, hints: { concept: '', relation: '', partial: '', solution: '2' } },
  ],
  usedBy: ['el-kirchhoff'],
  sources: [{ source: 'osx-algtrig2e', locator: 'Chapter 11 “Systems of Equations and Inequalities”, section 11.1 “Systems of Linear Equations: Two Variables”', usedFor: 'Substitution, elimination, inconsistent and dependent systems.' }],
  glossary: ['simultaneous-equations', 'equation'],
};
