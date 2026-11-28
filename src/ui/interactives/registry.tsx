import type { ComponentType } from 'preact';
import { ConversionExplorer } from './ConversionExplorer';

/** Interactive registry: content refers to interactives by id. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const INTERACTIVES: Record<string, ComponentType<any>> = {
  'conversion-explorer': ConversionExplorer,
};
