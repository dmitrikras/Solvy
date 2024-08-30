import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useTranslations } from 'next-intl';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';

import type { EmptyTokenAccount } from '../types';
import { Collector } from '../services/collector';

const MAX_ACCOUNTS_PER_TX = 10;
const RENT_PER_ACCOUNT_SOL = 0.002;
const CONFIRMATION_TIMEOUT_MS = 90000;

export const useRentCollector = () => {
  const { connection } = useConnection();
  const t = useTranslations();

  const collector = new Collector(connection);

  const { publicKey, sendTransaction, connected } = useWallet();
  const [emptyAccounts, setEmptyAccounts] = useState<EmptyTokenAccount[]>([]);
  const [selection, setSelection] = useState<boolean[]>([]);
  const [isConfirming, setIsConfirming] = useState<boolean>(false);
  const [isScanning, setIsScanning] = useState<boolean>(true);
  const [transactionSignature, setTransactionSignature] = useState<string>('');

  const selectedCount = selection.filter(Boolean).length;
  const claimAmount = (selectedCount * RENT_PER_ACCOUNT_SOL).toFixed(3);

  const toggleAccount = (position: number) => {
    if (selectedCount >= MAX_ACCOUNTS_PER_TX && !selection[position]) {
      toast.error(t('toastMaxAccounts'));
      return;
    }

    setSelection((prev) => prev.map((item, index) => (index === position ? !item : item)));
  };

  useEffect(() => {
    if (!connected || !publicKey) return;

    setIsScanning(true);

    collector
      .findEmptyTokenAccounts(publicKey)
      .then((accounts) => {
        setEmptyAccounts(accounts);
        setIsScanning(false);
      })
      .catch((error) => {
        toast.error(t('toastFetchError'));
        console.error(error);
      });
  }, [connection, publicKey, connected]);

  useEffect(() => {
    if (emptyAccounts.length) {
      setSelection(Array.from({ length: emptyAccounts.length }, () => false));
    }
  }, [emptyAccounts]);

  const claimRent = async () => {
    if (!connection || !publicKey || isConfirming) return;

    setIsConfirming(true);
    setTransactionSignature('');

    try {
      const accountsToClose = emptyAccounts
        .filter((_, i) => selection[i])
        .map((account) => account.address);

      const transaction = await collector.buildCloseAccountsTransaction(publicKey, accountsToClose);

      const signature = await sendTransaction(transaction, connection);
      setTransactionSignature(signature);

      let timeout: NodeJS.Timeout;
      const subscriptionId = connection.onSignature(
        signature,
        (result) => {
          clearTimeout(timeout);
          if (result.err) {
            toast.error(t('toastClaimError'));
            console.error(result.err);
          } else {
            toast.success(t('toastClaimSuccess'));
            setEmptyAccounts(emptyAccounts.filter((_, i) => !selection[i]));
          }
          setIsConfirming(false);
        },
        'finalized',
      );

      timeout = setTimeout(() => {
        connection.removeSignatureListener(subscriptionId);
        toast.error(t('toastTimeout'));

        setTransactionSignature('');
        setIsConfirming(false);
      }, CONFIRMATION_TIMEOUT_MS);
    } catch (error) {
      toast.error(t('toastCloseError'));
      setIsConfirming(false);

      const err = error as { name?: string; message?: string; error?: unknown; logs?: string[] };
      console.error(
        '[claim] sendTransaction failed:',
        err?.name,
        err?.message,
        err?.error,
        err?.logs,
      );
    }
  };

  return {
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
  };
};
