import { expect, test } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { renderApp } from './utils';

test('connect and disconnect wallet', async () => {
  const user = userEvent.setup();
  renderApp();

  await user.click(screen.getByRole('button', { name: 'Connect wallet' }));
  await user.click(await screen.findByRole('button', { name: /Mock Wallet/ }));

  await user.click(await screen.findByRole('button', { name: 'Unlink' }));

  expect(await screen.findByRole('button', { name: 'Connect wallet' })).toBeInTheDocument();
});
