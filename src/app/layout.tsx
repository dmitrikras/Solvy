import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Toaster } from 'react-hot-toast';
import { IBM_Plex_Mono, IBM_Plex_Sans, Nunito } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';

import { Footer } from '@/layout/footer';
import { Header } from '@/layout/header';
import { getDirection, type Locale } from '@/features/i18n';
import { SolanaProvider } from '@/features/wallet';
import { siteConfig } from '@/lib/utils/utils';
import { metaScript, xScript } from '@/lib/utils/ads';

import './styles.css';

const sans = IBM_Plex_Sans({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-sans',
});

const logo = Nunito({
  weight: ['800'],
  subsets: ['latin'],
  variable: '--font-logo',
});

const mono = IBM_Plex_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-mono',
});

export const viewport: Viewport = {
  themeColor: '#000000',
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  referrer: 'origin-when-cross-origin',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    images: ['/og-image.png'],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = (await getLocale()) as Locale;
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={getDirection(locale)}
      className={`${sans.variable} ${mono.variable} ${logo.variable}`}
    >
      <body>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'rgb(var(--color-panel))',
              color: 'rgb(var(--color-fg))',
              border: '1px solid rgb(var(--color-line))',
              borderRadius: '9999px',
              boxShadow: 'none',
              fontSize: '13px',
            },
          }}
        />

        <Script id="meta-pixel" strategy="afterInteractive">
          {metaScript}
        </Script>

        <Script id="twitter-pixel" strategy="afterInteractive">
          {xScript}
        </Script>

        <NextIntlClientProvider locale={locale} messages={messages}>
          <SolanaProvider>
            <Header />
            {children}
            <Footer />
          </SolanaProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
