'use client';

import { useTranslations } from 'next-intl';

import { CollectorStatusType } from '../types';

import { useRentCollector } from '../hooks/use-rent-collector';
import { AccountPicker } from './account-picker';
import { CollectorStatus } from './collector-status';

export const RentCollector = () => {
  const {
    connected,
    publicKey,
    emptyAccounts,
    selection,
    selectedCount,
    claimAmount,
    isScanning,
    isConfirming,
    transactionSignature,
    toggleAccount,
    claimRent,
  } = useRentCollector();

  const t = useTranslations();
  const hasAccounts = emptyAccounts.length > 0;

  let status: CollectorStatusType | null = null;
  if (!connected) status = 'disconnected';
  else if (publicKey && !hasAccounts) status = isScanning ? 'scanning' : 'empty';

  let announcement = '';
  if (status === 'scanning') announcement = t('statusScanning');
  else if (status === 'empty') announcement = t('statusEmpty');
  else if (connected && hasAccounts)
    announcement = t('emptyAccounts', { count: emptyAccounts.length });

  return (
    <div className="card mt-4">
      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
      {status && <CollectorStatus status={status} />}

      {connected && publicKey && hasAccounts && (
        <AccountPicker
          accounts={emptyAccounts}
          selection={selection}
          selectedCount={selectedCount}
          claimAmount={claimAmount}
          isConfirming={isConfirming}
          transactionSignature={transactionSignature}
          onToggle={toggleAccount}
          onClaim={claimRent}
        />
      )}
    </div>
  );
};
