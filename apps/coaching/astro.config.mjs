// @ts-check
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, envField } from 'astro/config';
import { sites } from '@ryh/sites';

const site = sites.coaching;

/** Port 3000 is the API APP_URL. strictPort stops Vite sliding onto identity's 3001. */
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL ?? site.localOrigin,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  server: { port: site.port },
  // The auth pages open from one-time email links and stay out of search.
  integrations: [sitemap({ filter: (page) => !page.includes('/auth/') })],
  vite: {
    plugins: [tailwindcss()],
    server: { strictPort: true },
    // Bundle cookie. A parent node_modules/cookie (CommonJS v1) would otherwise win.
    ssr: { noExternal: ['cookie'] },
  },
  compressHTML: true,
  env: {
    schema: {
      /** Kong. Local http://localhost:8000, staging https://ryh-gateway.onrender.com. */
      PUBLIC_API_URL: envField.string({
        context: 'client',
        access: 'public',
        url: true,
        default: 'http://localhost:8000',
      }),
      /** Must match an origin in the API CORS_ORIGINS list. */
      PUBLIC_SITE_URL: envField.string({
        context: 'client',
        access: 'public',
        url: true,
        default: site.localOrigin,
      }),
    },
  },
});
