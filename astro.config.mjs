// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/**
 * One @font-face variant from a file in src/assets/fonts.
 * @param {string} file
 * @param {string} weight Variable weight range, e.g. "200 800".
 * @param {'normal' | 'italic'} [style]
 */
const font = (file, weight, style = 'normal') => ({
  src: /** @type {[string]} */ ([`./src/assets/fonts/${file}`]),
  weight,
  style: /** @type {'normal' | 'italic'} */ (style),
});

export default defineConfig({
  site: 'https://jay-thadeshwar.tech',
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  markdown: {
    shikiConfig: {
      // Colours come from design tokens (see src/styles/code.css).
      theme: 'css-variables',
      wrap: false,
    },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Newsreader',
      cssVariable: '--font-newsreader',
      fallbacks: ['Iowan Old Style', 'Georgia', 'serif'],
      options: {
        variants: [
          font('newsreader-latin-opsz-normal.woff2', '200 800'),
          font('newsreader-latin-opsz-italic.woff2', '200 800', 'italic'),
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: ['system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      options: {
        variants: [font('inter-latin-wght-normal.woff2', '100 900')],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      options: {
        variants: [font('jetbrains-mono-latin-wght-normal.woff2', '100 800')],
      },
    },
  ],
});
