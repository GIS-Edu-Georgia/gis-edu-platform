export const locales = ['ka', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ka';

/** A piece of content that exists in every supported language. */
export type Localized<T = string> = Record<Locale, T>;

export const localeNames: Localized = { ka: 'ქართული', en: 'English' };
export const htmlLang: Localized = { ka: 'ka', en: 'en' };
export const ogLocale: Localized = { ka: 'ka_GE', en: 'en_US' };
