'use client';

import { useLocale, useTranslations } from 'next-intl';
import { LanguageSelect, getDirection, type Locale } from '@/features/i18n';
import { siteConfig } from '@/lib/utils/utils';
import { IconSolvy, IconX } from '@/shared/icons';

export const Footer = () => {
  const locale = useLocale() as Locale;
  const t = useTranslations();
  const title = siteConfig.name;

  return (
    <footer className="app-bar bottom-0 border-t">
      <div
        dir="ltr"
        className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4"
      >
        <span role="img" aria-label={title} className="flex flex-shrink-0 items-center">
          <IconSolvy />
        </span>
        <div className="flex min-w-0 items-center gap-3">
          <span className="text-caption whitespace-nowrap sm:hidden">© 2024</span>
          <span dir={getDirection(locale)} className="text-caption hidden sm:inline">
            {t('footerRights', { name: title })}
          </span>
          <a
            href="https://x.com/jhndrama"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
            className="link-subtle"
          >
            <IconX className="size-4" />
          </a>
          <LanguageSelect placement="up" />
        </div>
      </div>
    </footer>
  );
};
