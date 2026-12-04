# GIS-Edu-Georgia

**გეოსივრცითი ტექნოლოგიების პლატფორმა · Geospatial Technology Platform**

Website: https://spatial.qgis.ge/ · [English version](https://spatial.qgis.ge/en/)

## ქართული მიმოხილვა

GIS-Edu-Georgia არის ღია საგანმანათლებლო პლატფორმა GIS-ის, QGIS-ის, Python-ის, გეოსივრცული პროგრამირების, სივრცული მონაცემთა ბაზებისა და დისტანციური ზონდირების შესასწავლად საქართველოში. ეს რეპოზიტორია შეიცავს საიტის სრულ კოდს: კურსების კატალოგს, სასწავლო გზებს, რესურსებს და ქართული GIS ეკოსისტემის ბმულებს, ქართულ და ინგლისურ ენებზე, ღია და მუქი თემით.

თავად კურსები ცალკე რეპოზიტორიებშია ([python-course](https://github.com/GIS-Edu-Georgia/python-course), [cpp-qgis-course](https://github.com/GIS-Edu-Georgia/cpp-qgis-course)). პლატფორმა მათ არ ცვლის, მხოლოდ უკავშირდება.

გაშვება ლოკალურად: `npm ci`, შემდეგ `npm run dev`. წვლილის შეტანის წესები: [CONTRIBUTING.md](CONTRIBUTING.md).

## Purpose

A central, bilingual entry point to geospatial education in Georgia. It lists published and planned courses, recommends learning paths, collects verified resources and connects the community websites and GitHub organizations.

## Technology

| Part | Choice | Why |
|---|---|---|
| Framework | [Astro](https://astro.build/) 7, static output | Plain HTML pages, good SEO, almost no JavaScript, works on GitHub Pages |
| Language | TypeScript (strict) | Content and translations are type-checked |
| Styling | One hand-written stylesheet with CSS variables | No CSS framework; both themes share the same tokens |
| Fonts | Noto Sans Georgian, JetBrains Mono (self-hosted) | Proper Georgian typography, no third-party requests |
| Client scripts | Theme, mobile menu, language switch, filters | Small vanilla TypeScript; pages are readable without it |
| Sitemap | `@astrojs/sitemap` | Language alternates for search engines |

## Project structure

```
src/
  config/site.ts        project-wide constants
  data/                 courses, paths, resources, ecosystem, updates, navigation
  i18n/                 ka.ts, en.ts, locale helpers
  pages/[...lang]/      one template per page; builds / (Georgian) and /en/ (English)
  pages/404.astro       bilingual "not found" page
  layouts/Base.astro    head metadata, header, footer
  components/           reusable cards, header, footer, hero map
  lib/contours.ts       generates the original contour-line artwork
  scripts/              browser scripts
  styles/global.css     design tokens and all styles
public/                 favicon, icons, social preview image
scripts/                link checker, old-CPU helper
.github/                deployment workflow, issue templates, Dependabot
```

## Local development

Requires Node.js 22.12 or newer.

```bash
npm ci
```

```bash
npm run dev
```

Open http://localhost:4321/.

| Command | What it does |
|---|---|
| `npm run build` | Type check, then production build into `dist/` |
| `npm run preview` | Serve the built site |
| `npm run test:links` | Check internal links, anchors, duplicate ids and new-tab attributes in `dist/` |
| `npm run test:links:external` | Also request every external URL (needs a network connection) |

### Older processors (no AVX2)

Astro's native compiler stops with `Illegal instruction` on x64 processors without AVX2 (roughly pre-2013). Switch to the official WebAssembly build, and repeat after every `npm ci`:

```bash
npm run setup:old-cpu
```

GitHub Actions is not affected.

## Adding a course

Add an object to `src/data/courses.ts`. Its `id` becomes the address (`/courses/<id>/`), and both language pages, the catalog and the filters update automatically.

```ts
{
  id: 'my-course',
  status: 'planned',
  title: { ka: '…', en: '…' },
  description: { ka: '…', en: '…' },
  level: 'beginner',                 // beginner | intermediate | advanced
  areas: ['gis'],                    // gis | programming | data | web | analysis | cartography
  topics: { ka: ['…'], en: ['…'] },
  prerequisites: { ka: ['…'], en: ['…'] },
  requires: ['python-fundamentals'], // optional
  featured: false,                   // optional: show on the home page
}
```

When it is published, change `status` to `'available'` and add `repository`, `website`, `format` and `materialsLanguage` (optionally `book` and `license`). Planned courses cannot carry links: the type check rejects them.

## Adding a resource

Add an entry to `src/data/resources.ts`: a unique `id`, `url`, `category`, the content language (`en`, `ka` or `both`), and `title` and `description` in both languages. Categories are defined at the top of the same file. Open the link before adding it.

## Adding a learning path

Add an object to `src/data/paths.ts`. `steps` lists course ids in the recommended order (`optional: true` where it applies), and `meanwhile` lists resource ids that learners can use today. Unknown ids fail the build. Availability counts are calculated.

## Other content

- Ecosystem cards: `src/data/ecosystem.ts`
- Home page updates: `src/data/updates.ts`
- Menu: `src/data/navigation.ts`, with labels under `nav` in the translation files

## Translations

Interface text lives in `src/i18n/ka.ts` (the reference shape) and `src/i18n/en.ts`. Content text sits next to its data as `{ ka, en }`. `npm run build` fails when an English key is missing. Georgian is served at `/`, English at `/en/`, and the language switcher keeps the current page.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds every push and pull request, and deploys `main`.

First-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**, then push to `main` or run the workflow by hand.

The site is served at **https://spatial.qgis.ge/**. The domain is set in **Settings → Pages → Custom domain**; `qgis.ge` DNS is on Cloudflare, which proxies the record to GitHub Pages and provides HTTPS. The workflow reads the address and base path from the Pages settings. To move the site, change the setting and DNS, update the defaults in `astro.config.ts`, and re-run the workflow. For a local build with other values:

```bash
SITE_URL=https://gis-edu-georgia.github.io BASE_PATH=/gis-edu-platform npm run build
```

Search engines can be pointed at `sitemap-index.xml` from their search console.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Code: MIT. Texts and graphics: CC BY 4.0. See [LICENSE](LICENSE).
