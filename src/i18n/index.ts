import { ka, type Dictionary } from './ka';
import { en } from './en';
import { defaultLocale, locales, type Locale } from './config';

export * from './config';
export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { ka, en };

export const useTranslations = (locale: Locale): Dictionary => dictionaries[locale];

/** Replace {name} placeholders. */
export const format = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Internal URL for a locale. `route` is locale-independent, e.g. "courses" or "". */
export const url = (locale: Locale, route = ''): string => {
  const [path = '', hash] = route.split('#');
  const parts = [locale === defaultLocale ? '' : locale, path.replace(/^\/|\/$/g, '')].filter(Boolean);
  const joined = parts.length ? `/${parts.join('/')}/` : '/';
  return `${base}${joined}${hash ? `#${hash}` : ''}`;
};

/** URL of a file in public/. */
export const asset = (file: string): string => `${base}/${file.replace(/^\//, '')}`;

/** getStaticPaths entries: the default locale has no URL prefix. */
export const localePaths = () =>
  locales.map((locale) => ({
    params: { lang: locale === defaultLocale ? undefined : locale },
    props: { locale },
  }));
