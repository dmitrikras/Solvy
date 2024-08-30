import { PublicKey } from '@solana/web3.js';

export interface EmptyTokenAccount {
  mint: PublicKey;
  address: PublicKey;
}

export type CollectorStatusType = 'disconnected' | 'scanning' | 'empty';
