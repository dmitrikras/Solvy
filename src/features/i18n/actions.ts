'use server';

import { cookies } from 'next/headers';
import { LOCALE_COOKIE, isLocale, type Locale } from './config';

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

export const setUserLocale = async (locale: Locale) => {
  if (!isLocale(locale)) return;

  cookies().set(LOCALE_COOKIE, locale, {
    path: '/',
    maxAge: ONE_YEAR_IN_SECONDS,
    sameSite: 'lax',
  });
};
