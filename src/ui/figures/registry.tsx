import type { ComponentType } from 'preact';
import { AreaScale, PowersScale, PrefixLadder, RulerReading } from './measurement';

/**
 * Figure registry: content refers to figures by id. The validator checks
 * that every referenced id exists here.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const FIGURES: Record<string, ComponentType<any>> = {
  'prefix-ladder': PrefixLadder,
  'ruler-reading': RulerReading,
  'powers-scale': PowersScale,
  'area-scale': AreaScale,
};
