import { expect, test } from 'vitest';
import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SystemInstruction, SystemProgram, TransactionMessage } from '@solana/web3.js';

import { RENT, renderApp } from './utils';

const connectWallet = async () => {
  const user = userEvent.setup();
  const app = renderApp();

  await user.click(screen.getByRole('button', { name: 'Connect wallet' }));
  await user.click(await screen.findByRole('button', { name: /Mock Wallet/ }));
  await screen.findAllByRole('checkbox');

  return { user, ...app };
};

test('claim SOL with 15% fee', async () => {
  const { user, wallet, connection } = await connectWallet();

  const checkboxes = screen.getAllByRole('checkbox');
  expect(checkboxes).toHaveLength(2);

  await user.click(checkboxes[0]);
  await user.click(checkboxes[1]);
  await user.click(screen.getByRole('button', { name: /Recover/ }));

  const { instructions } = TransactionMessage.decompile(wallet.sent[0].message);
  const feeIx = instructions.find((ix) => ix.programId.equals(SystemProgram.programId))!;
  const fee = SystemInstruction.decodeTransfer(feeIx);

  expect(instructions).toHaveLength(3);
  expect(Number(fee.lamports)).toBe(Math.floor(RENT * 2 * 0.15));

  act(() => connection.confirm());

  expect(await screen.findByText('SOL claimed successfully')).toBeInTheDocument();
  expect(screen.queryAllByRole('checkbox')).toHaveLength(0);
});

test('failed claim shows an error', async () => {
  const { user, connection } = await connectWallet();

  await user.click(screen.getAllByRole('checkbox')[0]);
  await user.click(screen.getByRole('button', { name: /Recover/ }));
  await screen.findByText('Waiting for confirmation…');

  act(() => connection.confirm('InstructionError'));

  expect(await screen.findByText('Error claiming SOL. Try again.')).toBeInTheDocument();
});
