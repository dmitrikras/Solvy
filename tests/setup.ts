import { afterEach, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import toast from 'react-hot-toast';
import { Buffer } from 'node:buffer';
import { TextDecoder, TextEncoder } from 'node:util';

Object.assign(globalThis, {
  TextEncoder,
  TextDecoder,
  Uint8Array: Object.getPrototypeOf(Buffer.prototype).constructor,
});

window.matchMedia = (query: string) =>
  ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }) as MediaQueryList;

vi.mock('@/features/i18n/actions', () => ({ setUserLocale: vi.fn() }));

vi.mock('@/features/wallet/solana-provider', () => ({ SolanaProvider: () => null }));

afterEach(() => {
  toast.remove();
  cleanup();
  localStorage.clear();
  vi.clearAllMocks();
});
