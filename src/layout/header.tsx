'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { LanguageSelect } from '@/features/i18n';
import { WalletConnect } from '@/features/wallet';
import { siteConfig } from '@/lib/utils/utils';
import { IconSolvy } from '@/shared/icons';

export const Header = () => {
  const t = useTranslations();

  return (
    <header className="app-bar top-0 border-b">
      <div
        dir="ltr"
        className="mx-auto flex max-w-screen-xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6"
      >
        <Link
          href="/"
          className="flex items-center"
          aria-label={t('homeLabel', { name: siteConfig.name })}
        >
          <IconSolvy />
        </Link>
        <div className="flex items-center gap-2 md:order-2">
          <LanguageSelect />
          <WalletConnect />
        </div>
      </div>
    </header>
  );
};
