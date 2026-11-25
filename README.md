# Catecash Safari Wallet (alpha)

Manifest V3 Safari extension for one transparent Catecash account. It receives on devnet, testnet, and the current mainnet candidate. It builds, reviews, signs, and broadcasts devnet and testnet sends. Mainnet sending is disabled.

The private key is encrypted in browser local storage with AES-256-GCM; PBKDF2-SHA256 uses 600,000 iterations and a random salt. The password and decrypted key remain in the popup session. This browser wallet has its own password and key. Export an encrypted backup immediately and test restoration in a clean browser profile.

## Build and load

Requires Node.js 22 or later.

```sh
npm ci
npm run build
npm test
```

The checked-in `dist/` package includes the WebAssembly wallet engine and can be loaded directly. To rebuild the engine, use Rust 1.99, the `wasm32-unknown-unknown` target, a WASM-capable clang, and `npm run build:engine`. That engine build depends on the patched Catecash crates in `../catecash-zebra/vendor/`.

On macOS, open Safari Settings → Developer → **Add Temporary Extension**, then select `dist/`. Temporary extensions expire after 24 hours or when Safari quits. The generated macOS Xcode wrapper is in `safari-app/`. Open its project in Xcode to build and run locally. Distribution needs Apple signing and review. If you rebuild `dist/`, copy its files into `safari-app/CatecashSafariWallet/CatecashSafariWallet Extension/Resources/` before building the app.

There are no content scripts, injected providers, dapp connection permissions, analytics, or relay calls.

## Limits and network access

Shielded accounts are not supported. CateScan is read only and reports transparent activity. Mainnet network and address parameters are still candidate values. This alpha is not a production audited wallet. Devnet uses the local HTTP gateway at `127.0.0.1:34777`; testnet uses `https://plugin-wallet-test.catecash.com`. The gateway accepts signed transaction bytes only and checks the expected network and genesis. RPC and explorer services see queried addresses.

The gateway implementation is copied here to keep this repository independently buildable. Its broadcast route accepts browser extension origin schemes; an Origin header is a browser boundary, not client authentication. The deployed testnet gateway must run this updated version for Safari broadcasts.

The Catecash account is a single transparent key, not a Zcash-style seed wallet. Backups from earlier two-key versions can still be restored; this extension uses only the Catecash key.

## Source and license

Ported from [`catecash-chrome-wallet`](https://github.com/catecash/catecash-chrome-wallet). Catecash address derivation uses bundled MIT-licensed noble code; see `NOBLE-LICENSE.txt`.
