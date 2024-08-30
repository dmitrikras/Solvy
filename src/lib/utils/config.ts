import { PublicKey } from '@solana/web3.js';

export const FEE_PERCENT: number = 15;

const feeAddress = process.env.NEXT_PUBLIC_FEE_ADDRESS;
const PUBLIC_RPC = process.env.NEXT_PUBLIC_RPC;

export const FEE_RECIPIENT = new PublicKey(feeAddress ?? '');

export const getRpcEndpoint = () => {
  const endpoints = PUBLIC_RPC?.split(',') || ['https://api.devnet.solana.com'];

  return endpoints[Math.floor(Math.random() * endpoints.length)];
};
