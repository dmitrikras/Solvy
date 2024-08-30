import { useTranslations } from 'next-intl';

import type { EmptyTokenAccount } from '../types';
import { AccountItem } from './account-item';
import { ClaimBtn } from './claim-btn';
import { TransactionLink } from './transaction-link';

interface AccountPickerProps {
  accounts: EmptyTokenAccount[];
  selection: boolean[];
  selectedCount: number;
  claimAmount: string;
  isConfirming: boolean;
  transactionSignature: string;
  onToggle: (index: number) => void;
  onClaim: () => void;
}

export const AccountPicker = ({
  accounts,
  selection,
  selectedCount,
  claimAmount,
  isConfirming,
  transactionSignature,
  onToggle,
  onClaim,
}: AccountPickerProps) => {
  const t = useTranslations();

  return (
    <div className="flex flex-col">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <p className="text-data text-muted">{t('emptyAccounts', { count: accounts.length })}</p>
        <p className="text-data text-muted">{t('selectedCount', { count: selectedCount })}</p>
      </div>

      <div className="mb-5 max-h-64 space-y-2 overflow-y-auto pe-1">
        {accounts.map((account, i) => (
          <AccountItem
            key={account.address.toBase58()}
            account={account}
            checked={selection[i] || false}
            onToggle={() => onToggle(i)}
          />
        ))}
      </div>

      <ClaimBtn
        disabled={selectedCount === 0 || isConfirming}
        loading={isConfirming}
        amount={claimAmount}
        onClick={onClaim}
      />

      {transactionSignature && <TransactionLink signature={transactionSignature} />}
    </div>
  );
};
