'use client';

import { useMemo, ReactNode } from 'react';
import { WalletProvider, ConnectionProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import { getRpcEndpoint } from '@/lib/utils/config';
import { initSentry } from '@/lib/utils/sentry';
require('@solana/wallet-adapter-react-ui/styles.css');

type AnyComponent = (props: any) => ReactNode;
const SolanaConnectionProvider = ConnectionProvider as AnyComponent;
const SolanaWalletProvider = WalletProvider as AnyComponent;
const SolanaWalletModalProvider = WalletModalProvider as AnyComponent;

if (typeof window !== 'undefined') initSentry();

export const SolanaProvider = ({ children }: { children?: ReactNode }) => {
  const wallets = useMemo(() => [], []);

  return (
    <SolanaConnectionProvider endpoint={getRpcEndpoint()}>
      <SolanaWalletProvider wallets={wallets}>
        <SolanaWalletModalProvider>{children}</SolanaWalletModalProvider>
      </SolanaWalletProvider>
    </SolanaConnectionProvider>
  );
};
