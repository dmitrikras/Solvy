import {
  GetProgramAccountsFilter,
  SystemProgram,
  TransactionInstruction,
  TransactionMessage,
  Connection,
  PublicKey,
  VersionedTransaction,
} from '@solana/web3.js';
import { TOKEN_PROGRAM_ID, createCloseAccountInstruction } from '@solana/spl-token';
import { FEE_RECIPIENT, FEE_PERCENT } from '@/lib/utils/config';
import type { EmptyTokenAccount } from '../types';

export class Collector {
  connection: Connection;

  constructor(connection: Connection) {
    this.connection = connection;
  }

  async findEmptyTokenAccounts(owner: PublicKey): Promise<EmptyTokenAccount[]> {
    const filters: GetProgramAccountsFilter[] = [
      {
        dataSize: 165, // size of bytes
      },
      {
        memcmp: {
          offset: 32, // location of our query, bytes
          bytes: owner.toBase58(),
        },
      },
    ];

    const tokenAccounts = await this.connection.getParsedProgramAccounts(TOKEN_PROGRAM_ID, {
      filters,
    });

    const emptyAccounts: EmptyTokenAccount[] = [];

    tokenAccounts.forEach((tokenAccount) => {
      const parsedData: any = tokenAccount.account.data;
      const uiAmount: number = parsedData['parsed']['info']['tokenAmount']['uiAmount'];

      if (uiAmount === 0) {
        const mint: string = parsedData['parsed']['info']['mint'];

        emptyAccounts.push({
          mint: new PublicKey(mint),
          address: tokenAccount.pubkey,
        });
      }
    });

    return emptyAccounts;
  }

  async buildCloseAccountsTransaction(
    owner: PublicKey,
    accountsToClose: PublicKey[],
  ): Promise<VersionedTransaction> {
    const instructions: TransactionInstruction[] = accountsToClose.map((account) =>
      createCloseAccountInstruction(account, owner, owner, [], TOKEN_PROGRAM_ID),
    );

    const [accountInfos, recipientBalance, rentExemptMin] = await Promise.all([
      this.connection.getMultipleAccountsInfo(accountsToClose, 'confirmed'),
      this.connection.getBalance(FEE_RECIPIENT, 'confirmed'),
      this.connection.getMinimumBalanceForRentExemption(0),
    ]);

    const reclaimedLamports = accountInfos.reduce((sum, info) => sum + (info?.lamports ?? 0), 0);
    const feeLamports = Math.floor((reclaimedLamports * FEE_PERCENT) / 100);

    if (feeLamports > 0 && recipientBalance + feeLamports >= rentExemptMin) {
      instructions.push(
        SystemProgram.transfer({
          fromPubkey: owner, // small fee to dev.
          toPubkey: FEE_RECIPIENT,
          lamports: feeLamports,
        }),
      );
    }

    const { blockhash } = await this.connection.getLatestBlockhash('confirmed');

    const message = new TransactionMessage({
      payerKey: owner,
      recentBlockhash: blockhash,
      instructions,
    }).compileToV0Message();

    return new VersionedTransaction(message);
  }
}
