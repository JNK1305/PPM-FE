import { getRequestConfig } from 'next-intl/server';
import { locales, defaultLocale } from '@/i18n.config';

export default getRequestConfig(async ({ locale }) => {
  if (!locales.includes(locale as any)) {
    return getRequestConfig({ locale: defaultLocale });
  }

  return {
    messages: (await import(`@/messages/${locale}.json`)).default,
    timeZone: 'Asia/Kolkata',
    now: new Date(),
  };
});
