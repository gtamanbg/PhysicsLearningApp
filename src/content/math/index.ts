import type { MathUnit } from '../types';
import { mathPowers } from './math-powers';
import { mathUnits } from './math-units';

/** Delivered Mathematics Workshop units, in workshop order. */
export const MATH_UNITS: MathUnit[] = [mathPowers, mathUnits];
