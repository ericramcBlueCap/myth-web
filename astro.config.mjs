import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.myth.solutions',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  // Keep scripts as external files so the CSP can stay at script-src 'self'.
  // Do not minify CSS: the minifier folds `animation-timeline` into the `animation` shorthand,
  // which browsers reject, and every scroll-driven animation silently stops working.
  vite: { build: { assetsInlineLimit: 0, cssMinify: false } },
});
