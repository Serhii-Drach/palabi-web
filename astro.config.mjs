import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://palabi.app',
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    locales: ['uk', 'en', 'es', 'it'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { uk: 'uk', en: 'en', es: 'es', it: 'it' } },
    }),
  ],
});
