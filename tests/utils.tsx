import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { Toaster } from 'react-hot-toast';
import { ConnectionContext, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import { BaseWalletAdapter, WalletReadyState, type WalletName } from '@solana/wallet-adapter-base';
import { Keypair, PublicKey, VersionedTransaction } from '@solana/web3.js';

import HomePage from '@/app/page';
import { Header } from '@/layout/header';
import en from '@/features/i18n/translations/en.json';

export const RENT = 2_039_280;

class MockWallet extends BaseWalletAdapter {
  name = 'Mock Wallet' as WalletName;
  url = '';
  icon = '';
  readyState = WalletReadyState.Installed;
  supportedTransactionVersions = new Set([0 as const]);
  connecting = false;
  publicKey: PublicKey | null = null;
  owner = Keypair.generate().publicKey;
  sent: VersionedTransaction[] = [];

  async connect() {
    this.publicKey = this.owner;
    this.emit('connect', this.owner);
  }

  async disconnect() {
    this.publicKey = null;
    this.emit('disconnect');
  }

  async sendTransaction(tx: any) {
    this.sent.push(tx);
    return 'test-signature';
  }
}

const tokenAccount = (amount: number) => ({
  pubkey: Keypair.generate().publicKey,
  account: {
    data: {
      parsed: {
        info: {
          mint: Keypair.generate().publicKey.toBase58(),
          tokenAmount: { uiAmount: amount },
        },
      },
    },
  },
});

const mockConnection = () => {
  const accounts = [tokenAccount(0), tokenAccount(0), tokenAccount(5)];
  let onConfirm = (_result: { err: any }) => {};

  return {
    rpcEndpoint: 'http://localhost:8899',
    confirm: (err: any = null) => onConfirm({ err }),
    getParsedProgramAccounts: async () => accounts,
    getMultipleAccountsInfo: async (keys: PublicKey[]) => keys.map(() => ({ lamports: RENT })),
    getBalance: async () => 10_000_000,
    getMinimumBalanceForRentExemption: async () => 890_880,
    getLatestBlockhash: async () => ({
      blockhash: Keypair.generate().publicKey.toBase58(),
      lastValidBlockHeight: 1,
    }),
    onSignature: (_sig: string, cb: typeof onConfirm) => {
      onConfirm = cb;
      return 1;
    },
    removeSignatureListener: () => {},
  };
};

const Wallets = WalletProvider as any;
const Modal = WalletModalProvider as any;

export const renderApp = () => {
  const wallet = new MockWallet();
  const connection = mockConnection();

  render(
    <NextIntlClientProvider locale="en" messages={en}>
      <ConnectionContext.Provider value={{ connection: connection as any }}>
        <Wallets wallets={[wallet]}>
          <Modal>
            <Toaster />
            <Header />
            <HomePage />
          </Modal>
        </Wallets>
      </ConnectionContext.Provider>
    </NextIntlClientProvider>,
  );

  return { wallet, connection };
};
