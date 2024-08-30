import posthog from 'posthog-js';

export const getShortAddress = (address: string, chars: number = 4) =>
  `${address.slice(0, chars)}…${address.slice(-chars)}`;

export const siteConfig = {
  name: 'Solvy',
  description: 'Close empty Solana token accounts and get back the SOL locked in them as rent.',
  keywords: ['Solvy', 'Solana rent refund', 'close token accounts'],
};

export const initPH = () => {
  if (typeof window !== 'undefined') {
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
      api_host: 'https://eu.i.posthog.com',
      person_profiles: 'identified_only',
    });
  }
};
