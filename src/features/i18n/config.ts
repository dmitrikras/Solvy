import type { ComponentType, SVGProps } from 'react';
import {
  IconFlagCn,
  IconFlagEs,
  IconFlagFr,
  IconFlagGb,
  IconFlagIl,
  IconFlagRu,
} from '@/shared/icons';

export const LOCALES = ['en', 'ru', 'es', 'fr', 'zh', 'he'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_COOKIE = 'solvy-locale';
export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  ru: 'Русский',
  es: 'Español',
  fr: 'Français',
  zh: '中文',
  he: 'עברית',
};

export const LOCALE_FLAGS: Record<Locale, ComponentType<SVGProps<SVGSVGElement>>> = {
  en: IconFlagGb,
  ru: IconFlagRu,
  es: IconFlagEs,
  fr: IconFlagFr,
  zh: IconFlagCn,
  he: IconFlagIl,
};

const RTL_LOCALES: readonly Locale[] = ['he'];

export const getDirection = (locale: Locale): 'ltr' | 'rtl' =>
  RTL_LOCALES.includes(locale) ? 'rtl' : 'ltr';

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);
