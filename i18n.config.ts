export const locales = ['en', 'hi', 'mr'] as const;
export const defaultLocale = 'en' as const;

export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: '🇬🇧 English',
  hi: '🇮🇳 हिन्दी',
  mr: '🇮🇳 मराठी',
};
