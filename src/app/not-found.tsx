'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function NotFound() {
  const t = useTranslations();

  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center px-4 pb-28 pt-24 text-center focus:outline-none"
    >
      <h1 className="heading-hero">{t('notFoundTitle')}</h1>
      <p className="text-body mt-4 max-w-md">{t('notFoundText')}</p>
      <Link href="/" className="btn btn-sm btn-primary mt-8">
        {t('backHome')}
      </Link>
    </main>
  );
}
