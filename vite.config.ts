import { defineConfig, type Plugin } from 'vite';
import preact from '@preact/preset-vite';

/**
 * KaTeX's stylesheet references each font in woff2, woff and ttf. Every
 * modern browser uses woff2, so the other two are stripped before the fonts
 * are inlined as data: URIs (the claude.ai Artifact CSP only admits inline
 * fonts and Google Fonts). This keeps the single-file build ~1 MB smaller.
 */
function katexWoff2Only(): Plugin {
  return {
    name: 'katex-woff2-only',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('katex') || !id.endsWith('.css')) return null;
      return code.replace(/,\s*url\([^)]*\.woff\)\s*format\("woff"\)/g, '')
                 .replace(/,\s*url\([^)]*\.ttf\)\s*format\("truetype"\)/g, '');
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [katexWoff2Only(), preact()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 100_000_000,
    cssCodeSplit: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['tests/unit/**/*.test.ts'],
  },
});
