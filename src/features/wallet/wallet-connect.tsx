'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import posthog from 'posthog-js';
import { useWallet } from '@solana/wallet-adapter-react';
import { useWalletModal } from '@solana/wallet-adapter-react-ui';
import { IconWallet } from '@/shared/icons';
import { getShortAddress } from '@/lib/utils/utils';

export const WalletConnect = () => {
  const {
    publicKey,
    wallet: selectedWallet,
    connect: connectWallet,
    disconnect: disconnectWallet,
    connecting: isConnecting,
    connected: isConnected,
  } = useWallet();
  const { visible: isModalOpen, setVisible: setModalOpen } = useWalletModal();
  const t = useTranslations();

  useEffect(() => {
    if (!isModalOpen && selectedWallet && !isConnected && !isConnecting) {
      connectWallet().catch(() => {});
    }
  }, [connectWallet, isConnecting, selectedWallet, isModalOpen, isConnected]);

  if (isConnecting) {
    return (
      <button type="button" disabled aria-busy className="btn btn-sm btn-secondary cursor-wait">
        <span className="spinner-muted sm:hidden" aria-hidden="true" />
        <span className="sr-only sm:not-sr-only">{t('walletConnecting')}</span>
      </button>
    );
  }

  if (publicKey) {
    const walletAddress = getShortAddress(publicKey.toBase58());

    return (
      <div className="flex items-center gap-2">
        <span className="text-data hidden text-muted sm:block">{walletAddress}</span>
        <button type="button" onClick={disconnectWallet} className="btn btn-sm btn-danger">
          {t('walletDisconnect')}
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      className="btn btn-sm btn-primary"
      onClick={() => {
        posthog.capture('connect_wallet_clicked', { location: 'header' });
        setModalOpen(true);
      }}
    >
      <IconWallet className="size-4" />
      <span className="sr-only sm:not-sr-only">{t('walletConnect')}</span>
    </button>
  );
};
