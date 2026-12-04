import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Both values are overridable so a fork or a custom domain needs no code change.
// The GitHub Actions workflow fills them in from the repository's Pages settings.
const site = process.env.SITE_URL || 'https://gis-edu-georgia.github.io';
const base = process.env.BASE_PATH ?? '/gis-edu-platform';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'ka', locales: { ka: 'ka-GE', en: 'en' } },
    }),
  ],
});
