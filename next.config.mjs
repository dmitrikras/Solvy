import { withSentryConfig } from '@sentry/nextjs';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/lib/utils/i18n.ts');

export default withSentryConfig(
  withNextIntl({
    output: process.env.NEXT_OUTPUT === 'standalone' ? 'standalone' : undefined,
  }),
  {
    org: 'johnydram-llc',
    project: 'solvy',
    silent: !process.env.CI,
    widenClientFileUpload: true,
    hideSourceMaps: true,
    disableLogger: true,
    automaticVercelMonitors: true,
  },
);
