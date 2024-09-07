import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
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
      NEXT_PUBLIC_FEE_ADDRESS: 'S5B6jAdEzDtr8m5Jn7ZCLkdFTNdp9KsVLCdxJPnT7kQ',
    },
  },
});
