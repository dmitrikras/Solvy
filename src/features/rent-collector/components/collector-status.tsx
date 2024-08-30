import { useWalletModal } from '@solana/wallet-adapter-react-ui';
import posthog from 'posthog-js';

import { useTranslations } from 'next-intl';

import { CollectorStatusType } from '../types';

interface CollectorStatusProps {
  status: CollectorStatusType;
}

export const CollectorStatus = ({ status }: CollectorStatusProps) => {
  const { setVisible: setWalletModalOpen } = useWalletModal();
  const t = useTranslations();

  if (status === 'disconnected') {
    return (
      <button
        type="button"
        onClick={() => {
          posthog.capture('connect_wallet_clicked', { location: 'collector' });
          setWalletModalOpen(true);
        }}
        className="text-body w-full cursor-pointer rounded-xl py-8 text-center transition-colors hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {t('statusDisconnected')}
      </button>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 py-8">
      {status === 'scanning' ? (
        <>
          <div className="spinner" aria-hidden="true" />
          <p className="text-body">{t('statusScanning')}</p>
        </>
      ) : (
        <p className="text-body text-center">{t('statusEmpty')}</p>
      )}
    </div>
  );
};
