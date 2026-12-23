import expressiveCode from 'astro-expressive-code';
import icon from 'astro-icon';
import pagefind from 'astro-pagefind';

// Astro integrations
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, envField, fontProviders } from 'astro/config';
import rehypeExternalLinks from 'rehype-external-links';
// Rehype/Remark plugins
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

import { shikiConfig } from './src/configs/shiki';
import { excalidraw } from './src/lib/excalidraw';
import { rehypeCitationRelative } from './src/lib/rehype-citation-wrapper.mjs';
import { remarkEntryStats } from './src/lib/remark-entry-stats.mjs';

// https://astro.build/config
export default defineConfig({
  site: import.meta.env.PROD ? 'https://romaingrx.com' : 'http://localhost:4321',
  env: {
    schema: {
      NODE_ENV: envField.enum({
        required: true,
        values: ['development', 'production'],
        context: 'client',
        access: 'public',
        default: 'development',
      }),
    },
  },
  markdown: {
    // Astro 7 renders Markdown with Sätteri by default; the remark/rehype
    // plugins below need the unified processor. MDX inherits it.
    processor: unified({
      remarkPlugins: [remarkMath, remarkEntryStats],
      rehypePlugins: [
        rehypeKatex,
        rehypeCitationRelative,
        [
          rehypeExternalLinks,
          {
            target: '_blank',
            rel: ['noopener', 'noreferrer'],
          },
        ],
      ],
    }),
  },
  integrations: [
    expressiveCode({
      themes: ['one-light', 'one-dark-pro'],
      // The theme toggle sets a class, so follow it instead of the OS setting.
      useDarkModeMediaQuery: false,
      themeCssSelector: (theme) => (theme.type === 'dark' ? '.dark' : ':root:not(.dark)'),
      shiki: shikiConfig,
      styleOverrides: {
        borderColor: 'var(--border)',
        borderRadius: '0.375rem',
        codeFontFamily: 'var(--font-fira-code)',
        frames: { frameBoxShadowCssValue: 'none' },
      },
      defaultProps: {
        wrap: true,
        preserveIndent: true,
      },
    }),
    mdx({
      optimize: true,
    }),
    sitemap(),
    react(),

    icon({
      include: {
        mdi: ['*'],
        'simple-icons': ['*'],
      },
    }),
    pagefind(),
  ],
  vite: {
    plugins: [tailwindcss(), excalidraw()],
  },
  // Astro 7 defaults to 'jsx', which strips whitespace between inline
  // elements; keep the v6 behavior so prose and links render as before.
  compressHTML: true,
  prefetch: {
    defaultStrategy: 'viewport',
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Fira Code',
      cssVariable: '--font-fira-code',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/fira-code/files/fira-code-latin-wght-normal.woff2'],
            weight: '300 700',
            style: 'normal',
          },
        ],
      },
    },
  ],
});
