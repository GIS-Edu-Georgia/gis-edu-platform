import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Both values are overridable so a fork or a custom domain needs no code change.
// The GitHub Actions workflow fills them in from the repository's Pages settings.
// Pages reports an http:// origin when HTTPS is terminated by a proxy (Cloudflare), so force https.
const site = (process.env.SITE_URL || 'https://spatial.qgis.ge').replace(/^http:/, 'https:');
const base = process.env.BASE_PATH ?? '';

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
