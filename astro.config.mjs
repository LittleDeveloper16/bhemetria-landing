// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Deployment note:
 * Replace `site` with the production custom subdomain before building.
 * The value is also used for canonical URLs and sitemap entries.
 */
export default defineConfig({
  site: 'https://research.bhemetria.example',
  trailingSlash: 'ignore',
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
