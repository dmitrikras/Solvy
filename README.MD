<div align="center">

<img src="public/og-image.png" alt="Solvy — Get your SOL back" width="100%" />

<h1>Solvy</h1>

<p><strong>Close empty Solana token accounts and get back the SOL locked in them as rent.</strong></p>

<p>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white" />
  <img alt="Solana" src="https://img.shields.io/badge/Solana-web3.js-9945FF?logo=solana&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
  <img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-14F195" />
</p>

</div>

---

## The problem

Every token you have ever held on Solana lives in its own **token account**, and every one of those accounts locks up **~0.002 SOL** as a rent deposit.

When you sell a memecoin, swap out of a token, or send an NFT away, the balance drops to zero — **but the account stays open, and your SOL stays locked inside it.** Wallets don't close these accounts for you, and most people don't even know they exist.

After months of trading, airdrops and mints, a typical wallet collects dozens or hundreds of these empty accounts:

| Empty accounts | SOL locked as rent |
| :------------: | :----------------: |
|       10       |     ~0.02 SOL      |
|       50       |     ~0.10 SOL      |
|      200       |     ~0.40 SOL      |

That's real money sitting idle in your own wallet.

## The solution

**Solvy finds every empty token account in your wallet and closes it, sending the rent deposit straight back to you.**

1. **Connect** your wallet — Phantom, Backpack, Solflare or any Wallet Standard wallet.
2. **Pick** the empty accounts you want to close. Solvy only ever shows accounts with a zero balance.
3. **Claim** — approve one transaction and the SOL lands back in your wallet.

## Why Solvy

- **🔐 Non-custodial.** Solvy never touches your keys. The transaction is built in your browser and you sign it in your own wallet, where you can review every instruction before approving.
- **🎯 Only empty accounts.** Accounts with any balance are never shown or closed, so you can't lose tokens by accident.
- **💸 Rent goes back to you.** Each account is closed with your wallet as the destination — the full deposit returns to you.
- **⚡ Batched.** Up to 10 accounts are closed in a single transaction, so you pay one network fee instead of ten.
- **🧹 A cleaner wallet.** Fewer dead accounts means a tidier wallet and a faster-loading token list.
- **🌍 Multilingual.** Available in English, Español, Français, עברית, Русский and 中文.

## Fees

**Solvy takes 15% of your claim amount** as a service fee to support development. The fee is added to the same claim transaction, so you see it in your wallet before approving. Closing 10 accounts reclaims ~0.02 SOL: ~0.003 SOL goes to Solvy and ~0.017 SOL (85%) comes back to you.

## How it works

Under the hood Solvy:

1. Queries the SPL Token program for all 165-byte token accounts owned by your wallet.
2. Filters them down to accounts whose token balance is exactly `0`.
3. Builds one versioned transaction with a `CloseAccount` instruction per selected account (rent destination: your wallet), plus a transfer of 15% of the reclaimed rent as the Solvy fee.
4. Hands it to your wallet to sign and send, then waits for confirmation.

## Tech stack

- [Next.js 14](https://nextjs.org) (App Router) · React 18 · TypeScript
- [@solana/web3.js](https://github.com/solana-labs/solana-web3.js) · [@solana/spl-token](https://github.com/solana-labs/solana-program-library) · [Solana Wallet Adapter](https://github.com/anza-xyz/wallet-adapter)
- [Tailwind CSS](https://tailwindcss.com) · [next-intl](https://next-intl-docs.vercel.app)

## Author

Made by [Dmitri K.](https://x.com/jhndrama) — follow on [X](https://x.com/jhndrama) for updates.

## License

[MIT](LICENSE) © 2024 Krasutski Dmitri
