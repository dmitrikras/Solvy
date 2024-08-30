import { getRequestConfig } from 'next-intl/server';

import { getUserLocale } from '@/features/i18n/server';

export default getRequestConfig(async () => {
  const locale = await getUserLocale();

  return {
    locale,
    messages: (await import(`@/features/i18n/translations/${locale}.json`)).default,
  };
});
