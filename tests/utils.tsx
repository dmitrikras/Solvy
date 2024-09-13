import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { Toaster } from 'react-hot-toast';
import { ConnectionContext, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import { BaseWalletAdapter, WalletReadyState, type WalletName } from '@solana/wallet-adapter-base';
import { Connection, Keypair, PublicKey, VersionedTransaction } from '@solana/web3.js';

import HomePage from '@/app/page';
import { Header } from '@/layout/header';
import en from '@/features/i18n/translations/en.json';

const connection = new Connection('https://api.devnet.solana.com', 'confirmed');

class KeypairWallet extends BaseWalletAdapter {
  name = 'Test Wallet' as WalletName;
  url = '';
  icon = '';
  readyState = WalletReadyState.Installed;
  supportedTransactionVersions = new Set([0 as const]);
  connecting = false;
  publicKey: PublicKey | null = null;

  constructor(public keypair: Keypair) {
    super();
  }

  async connect() {
    this.publicKey = this.keypair.publicKey;
    this.emit('connect', this.keypair.publicKey);
  }

  async disconnect() {
    this.publicKey = null;
    this.emit('disconnect');
  }

  async sendTransaction(tx: any, conn: Connection) {
    (tx as VersionedTransaction).sign([this.keypair]);
    return conn.sendRawTransaction(tx.serialize());
  }
}

const Wallets = WalletProvider as any;
const Modal = WalletModalProvider as any;

export const renderApp = (keypair = Keypair.generate()) => {
  const wallet = new KeypairWallet(keypair);

  render(
    <NextIntlClientProvider locale="en" messages={en}>
      <ConnectionContext.Provider value={{ connection }}>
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

  return { wallet };
};
