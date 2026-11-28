import katex from 'katex';

/** Validate TeX (used by the content validator, runs in Node). Returns an error message or null. */
export function texError(tex: string): string | null {
  try {
    katex.renderToString(tex, { throwOnError: true, trust: false, strict: 'ignore' });
    return null;
  } catch (e) {
    return (e as Error).message;
  }
}
