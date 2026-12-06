import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Served from https://knowit.shipronin.com (GitHub Pages custom domain; getknowit.github.io redirects to it).
// To move it: change `site` here and in src/site.config.ts, and set the domain in the repo's Pages settings.
export default defineConfig({
  site: 'https://knowit.shipronin.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
