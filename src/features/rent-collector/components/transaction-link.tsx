import Link from 'next/link';

import { useTranslations } from 'next-intl';

interface TransactionLinkProps {
  signature: string;
}

export const TransactionLink = ({ signature }: TransactionLinkProps) => {
  const t = useTranslations();

  return (
    <div className="card-inset mt-4">
      <p className="text-caption mb-1">{t('transaction')}</p>
      <Link
        className="link-success text-data break-all"
        href={`https://solscan.io/tx/${signature}`}
        target="_blank"
        rel="noreferrer"
        aria-label={`${t('viewTransaction')} (${t('opensInNewTab')})`}
      >
        {signature}
      </Link>
    </div>
  );
};
