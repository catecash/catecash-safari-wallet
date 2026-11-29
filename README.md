# Catecash Safari Wallet (alpha)

[Get started with Codex](CODEX.md): installation, credentials, launch, and monitoring.

Manifest V3 Safari extension with independent transparent and Ironwood shielded Catecash accounts. It receives and sends on devnet, testnet, and the current mainnet candidate. Transactions and Ironwood proofs are built in the extension; only signed bytes are broadcast through the selected network gateway.

The transparent key and Ironwood seed are encrypted together in browser local storage with AES-256-GCM and PBKDF2-SHA256. Scanned Ironwood notes and witnesses are separately encrypted with a key derived from that seed. An older wallet gains a new Ironwood seed when unlocked; download a fresh encrypted backup before shielding to the plugin account. Keep its password separately and test restoration in a clean browser profile.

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

## Features and limits

The wallet can shield one mature mining reward at a time to its own Ironwood account (shielding directly to another wallet is temporarily disabled). It locally scans blocks, maintains note witnesses, and sends from one confirmed Ironwood note to a transparent or Ironwood recipient. Combining multiple notes in one send requires a later update. CateScan reports only transparent activity; the extension shows its locally scanned shielded balance separately. This is an alpha build, not a production audited wallet. A live mainnet shield and send have not been exercised as part of this change.

Devnet uses the local HTTP gateway at `127.0.0.1:34777`, testnet uses `https://plugin-wallet-test.catecash.com`, and mainnet uses `https://wallet.catecash.com`. The gateway verifies chain and genesis and returns public chain data for scanning. It receives no private key or unsigned transaction. RPC and explorer services see queried transparent addresses. The gateway implementation is copied here so this repository remains independently buildable. Its broadcast route accepts browser extension origins; an Origin header is a browser boundary, not client authentication.

The transparent WIF does not recover Ironwood funds. Restore the encrypted backup, which contains the independent Ironwood seed and scan checkpoint.

## Source and license

Ported from [`catecash-chrome-wallet`](https://github.com/catecash/catecash-chrome-wallet). Catecash address derivation uses bundled MIT-licensed noble code; see `NOBLE-LICENSE.txt`.
