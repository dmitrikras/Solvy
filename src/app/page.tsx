'use client';

import { useTranslations } from 'next-intl';
import { RentCollector } from '@/features/rent-collector';

export default function HomePage() {
  const t = useTranslations();
  const [titleStart, titleEnd] = (t.raw('heroTitle') as string).split('{sol}');
  const attachedWord = titleStart.match(/\S+$/)?.[0] ?? '';
  const titleLead = titleStart.slice(0, titleStart.length - attachedWord.length);
  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center px-4 pb-28 pt-24 focus:outline-none"
    >
      <h1 className="text-5xl">
        {titleLead}
        <span className="whitespace-nowrap">
          {attachedWord}
          <span className="text-accent-soft">SOL</span>
        </span>
        {titleEnd}
        <br />
        {t('heroSubtitle')}
      </h1>
      <p className="text-body mt-4 max-w-md text-center">{t('heroIntro')}</p>

      <RentCollector />

      <div className="card mt-6">
        <p className="text-body">{t('rentInfo')}</p>
      </div>
    </main>
  );
}
