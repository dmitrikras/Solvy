import { cookies, headers } from 'next/headers';
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, type Locale } from './config';

const fromAcceptLanguage = (header: string | null): Locale | undefined => {
  if (!header) return undefined;

  return header
    .split(',')
    .map((part) => part.split(';')[0].trim().slice(0, 2).toLowerCase())
    .find(isLocale);
};

export const getUserLocale = async (): Promise<Locale> => {
  const cookieLocale = cookies().get(LOCALE_COOKIE)?.value;
  if (cookieLocale && isLocale(cookieLocale)) return cookieLocale;

  return fromAcceptLanguage(headers().get('accept-language')) ?? DEFAULT_LOCALE;
};
