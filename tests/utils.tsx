import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { Toaster } from 'react-hot-toast';
import { ConnectionContext, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import { BaseWalletAdapter, WalletReadyState, type WalletName } from '@solana/wallet-adapter-base';
import {
  ACCOUNT_SIZE,
  MINT_SIZE,
  TOKEN_PROGRAM_ID,
  createInitializeAccount3Instruction,
  createInitializeMint2Instruction,
} from '@solana/spl-token';
import {
  Connection,
  Keypair,
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
  VersionedTransaction,
  sendAndConfirmTransaction,
} from '@solana/web3.js';

import HomePage from '@/app/page';
import { Header } from '@/layout/header';
import en from '@/features/i18n/translations/en.json';

export const connection = new Connection('https://api.devnet.solana.com', 'confirmed');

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

const payer = Keypair.fromSecretKey(Uint8Array.from(JSON.parse(process.env.DEVNET_PAYER ?? '[]')));

const transfer = (from: Keypair, to: PublicKey, lamports: number) =>
  sendAndConfirmTransaction(
    connection,
    new Transaction().add(
      SystemProgram.transfer({ fromPubkey: from.publicKey, toPubkey: to, lamports }),
    ),
    [from],
  );

export const fundWallet = async (wallet: Keypair) => {
  const lamports = 0.01 * LAMPORTS_PER_SOL;

  if ((await connection.getBalance(payer.publicKey)) < lamports) {
    throw new Error(`Fund ${payer.publicKey.toBase58()} at https://faucet.solana.com (devnet)`);
  }

  await transfer(payer, wallet.publicKey, lamports);
};

export const refundWallet = async (wallet: Keypair) => {
  const balance = await connection.getBalance(wallet.publicKey);
  await transfer(wallet, payer.publicKey, balance - 5000);
};

export const createEmptyTokenAccounts = async (owner: Keypair, count: number) => {
  const mint = Keypair.generate();
  const accounts = Array.from({ length: count }, () => Keypair.generate());
  const mintRent = await connection.getMinimumBalanceForRentExemption(MINT_SIZE);
  const accountRent = await connection.getMinimumBalanceForRentExemption(ACCOUNT_SIZE);

  const tx = new Transaction().add(
    SystemProgram.createAccount({
      fromPubkey: owner.publicKey,
      newAccountPubkey: mint.publicKey,
      lamports: mintRent,
      space: MINT_SIZE,
      programId: TOKEN_PROGRAM_ID,
    }),
    createInitializeMint2Instruction(mint.publicKey, 0, owner.publicKey, null),
  );

  accounts.forEach((account) =>
    tx.add(
      SystemProgram.createAccount({
        fromPubkey: owner.publicKey,
        newAccountPubkey: account.publicKey,
        lamports: accountRent,
        space: ACCOUNT_SIZE,
        programId: TOKEN_PROGRAM_ID,
      }),
      createInitializeAccount3Instruction(account.publicKey, mint.publicKey, owner.publicKey),
    ),
  );

  await sendAndConfirmTransaction(connection, tx, [owner, mint, ...accounts]);

  return { accounts: accounts.map((a) => a.publicKey), accountRent };
};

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
