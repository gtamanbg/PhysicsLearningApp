import type { MathUnit } from '../types';
import { mathArithmetic, mathFractions } from './math-numbers';
import { mathPowers } from './math-powers';
import { mathUnits } from './math-units';
import { mathProportionality, mathRearranging } from './math-relations';
import { mathGraphs, mathGeometry } from './math-graphs';
import { mathTrig, mathVectors, mathSine } from './math-angles';
import { mathDerivatives, mathIntegrals } from './math-calculus';
import { mathSimultaneous } from './math-simultaneous';
import { mathComplex } from './math-complex';
import { mathQuadratics, mathExpLog, mathDiffEq } from './math-further';

/** Delivered Mathematics Workshop units, in workshop order. */
export const MATH_UNITS: MathUnit[] = [
  mathArithmetic, mathFractions, mathPowers, mathUnits, mathProportionality, mathRearranging, mathSimultaneous, mathQuadratics, mathExpLog,
  mathGraphs, mathGeometry, mathTrig, mathVectors, mathSine, mathDerivatives, mathIntegrals, mathDiffEq, mathComplex,
];
