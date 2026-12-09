// @ts-check
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, envField } from 'astro/config';
import { sites } from '@ryh/sites';

const site = sites.media;

/** 3011 is this landing. strictPort stops Vite sliding onto an API service port. */
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL ?? site.localOrigin,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  server: { port: site.port },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    server: { strictPort: true },
    ssr: { noExternal: ['cookie'] },
  },
  compressHTML: true,
  env: {
    schema: {
      PUBLIC_API_URL: envField.string({
        context: 'client',
        access: 'public',
        url: true,
        default: 'http://localhost:8000',
      }),
      PUBLIC_SITE_URL: envField.string({
        context: 'client',
        access: 'public',
        url: true,
        default: site.localOrigin,
      }),
    },
  },
});
