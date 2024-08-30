import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/lib/utils/i18n.ts');

export default withNextIntl({
  output: process.env.NEXT_OUTPUT === 'standalone' ? 'standalone' : undefined,
});
