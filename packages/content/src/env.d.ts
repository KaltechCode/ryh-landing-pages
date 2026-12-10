/** The env values this package reads. Astro and Vite fill them from the app's `.env` file. */
interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
