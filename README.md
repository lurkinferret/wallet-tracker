# Ferret Deck

Formerly WAX Tracker (WAX Multi-Wallet Tracker).

Ferret Deck is a private, browser-only tracker for WAX wallets: balances, staking, tokens, NFTs, activity, name bids and an AtomicMarket browser, with optional wallet actions. Includes a Creator Studio for collections, schemas, templates, holder snapshots, allowlists and chunked airdrops.

**Version 2026.12.21e**

## Privacy and safety

- Runs entirely in your browser. No server, no account, no analytics or tracking.
- Your wallets, settings and saved accounts are stored only on your device (browser storage). Backups are files you save yourself.
- Data is read from public WAX API nodes, AtomicAssets / AtomicMarket and price feeds. You can change the nodes in Settings → Endpoints.
- **This page never signs anything and never sees private keys.** Every action opens a review first, then your wallet (Anchor, Yellowstone or another Anchor-compatible wallet, or My Cloud Wallet) shows the transaction and asks you to approve.
- **Drops** are read straight from the NeftyBlocks drops contract (neftyblocksd) on chain. A drop key you paste (or a keyed link) unlocks that drop: the key signs the claim inside your browser, is never sent, and is never saved. Never paste your wallet's own private key.
- Signing in is optional. It only tells the page which account will sign. A wallet session (WharfKit) is kept in your browser until you forget that account, and it is never included in backups.
- The wallet connector is WharfKit, loaded only when you use a wallet, from pinned versions (WharfKit 4.0.2: session, web-renderer, wallet-plugin-anchor and wallet-plugin-cloudwallet). My Cloud Wallet signs in a pop-up from mycloudwallet.com, so allow pop-ups for this site. A Content Security Policy only allows the page's own script and that library to run.

## Install on your phone

Open the site in Safari (iPhone) or Chrome (Android), then Share → **Add to Home Screen**. It opens like an app and works offline with your last loaded data.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `sw.js` | Offline support and updates |
| `manifest.webmanifest`, `icon-*.png` | Home-screen app name and icons |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |
| `README.md` | This read-me (also inside the site under Settings → Read me) |

## Backups

Settings → Backup → Export saves one JSON file (on a phone, use the share sheet's **Save to Files**). Import → **Choose backup file…** restores wallets, labels, notes, folders, snapshots, settings, nodes, watchlists, Market and Drops choices and saved sign-in accounts. Wallet sessions are never in a backup; wallet accounts ask the wallet once after a restore.

## Updating

Replace the files with a new release. Open apps show "A new version is ready" with a Reload button. Settings → About shows the version you have.

## Local data and optional add-ons

- The ledger, time machine values, NFT index, saved graphs, queued requests and Creator notes are kept in this browser's IndexedDB. Settings → Storage shows what is stored and can prune old records. Clearing site data removes them.
- Off until you switch them on: browser notifications, the alert webhook (sends alert text to an https address you enter), Alcor token prices, and each protocol adapter.
- Protocol adapters live in `adapters/`. See `adapters/README.md` before adding one.
- `_headers` is optional. Hosts that read it (Netlify, Cloudflare Pages) will send stronger security headers. GitHub Pages ignores it.
