import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';
import { Keypair } from '@solana/web3.js';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.tsx'],
    setupFiles: ['tests/setup.ts'],
    env: {
      ...loadEnv(mode, process.cwd(), 'DEVNET_'),
      NEXT_PUBLIC_FEE_ADDRESS: Keypair.generate().publicKey.toBase58(),
    },
  },
}));
