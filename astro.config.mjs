// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.muixerangadelx.com',
  i18n: {
    defaultLocale: 'va',
    locales: ['va', 'es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'va',
        // Same codes as HREFLANG_BY_LOCALE in src/lib/seo.ts.
        locales: { va: 'ca-ES', es: 'es-ES', en: 'en' },
      },
      // Leave out redirect-only pages (/es/activitats/..., /en/activitats/... point to
      // /es/eventos/ and /en/events/) and the placeholder page built when the events API is down.
      filter: (page) => {
        const path = new URL(page).pathname;
        return !/^\/(es|en)\/activitats(\/|$)/.test(path) && !/\/placeholder\/?$/.test(path);
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
