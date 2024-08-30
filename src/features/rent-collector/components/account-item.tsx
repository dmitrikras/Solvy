import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { getShortAddress } from '@/lib/utils/utils';

import type { EmptyTokenAccount } from '../types';

interface AccountItemProps {
  account: EmptyTokenAccount;
  checked: boolean;
  onToggle: () => void;
}

export const AccountItem = ({ account, checked, onToggle }: AccountItemProps) => {
  const t = useTranslations();
  const mintAddress = account.mint.toBase58();
  const shortAddress = getShortAddress(mintAddress);

  return (
    <label className={`account-row ${checked ? 'account-row-selected' : ''}`}>
      <input
        type="checkbox"
        className="h-4 w-4 flex-shrink-0 cursor-pointer accent-accent"
        checked={checked}
        onChange={onToggle}
        aria-label={t('selectAccount', { address: shortAddress })}
      />
      <Link
        className="link-subtle text-data min-w-0 flex-1 truncate"
        href={`https://solscan.io/token/${mintAddress}`}
        target="_blank"
        rel="noreferrer"
        aria-label={`${t('viewToken', { address: shortAddress })} (${t('opensInNewTab')})`}
        onClick={(e) => e.stopPropagation()}
      >
        {mintAddress}
      </Link>
      <span className="text-data flex-shrink-0 text-success">
        +0.002<span className="sr-only"> SOL</span>
      </span>
    </label>
  );
};
