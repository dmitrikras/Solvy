import { expect, test } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Keypair, PublicKey } from '@solana/web3.js';

import { connection, createEmptyTokenAccounts, fundWallet, refundWallet, renderApp } from './utils';

const feeRecipient = new PublicKey(process.env.NEXT_PUBLIC_FEE_ADDRESS!);

test('claim SOL on devnet with 15% fee', { timeout: 180_000 }, async () => {
  const owner = Keypair.generate();
  await fundWallet(owner);
  const { accounts, accountRent } = await createEmptyTokenAccounts(owner, 3);

  const user = userEvent.setup();
  renderApp(owner);

  await user.click(screen.getByRole('button', { name: 'Connect wallet' }));
  await user.click(await screen.findByRole('button', { name: /Test Wallet/ }));

  const checkboxes = await screen.findAllByRole('checkbox', {}, { timeout: 30_000 });
  expect(checkboxes).toHaveLength(3);

  for (const checkbox of checkboxes) await user.click(checkbox);
  await user.click(screen.getByRole('button', { name: /Recover/ }));

  expect(
    await screen.findByText('SOL claimed successfully', {}, { timeout: 120_000 }),
  ).toBeInTheDocument();

  const closed = await connection.getMultipleAccountsInfo(accounts);
  expect(closed.every((info) => info === null)).toBe(true);
  expect(await connection.getBalance(feeRecipient)).toBe(Math.floor(accountRent * 3 * 0.15));

  await refundWallet(owner);
});
