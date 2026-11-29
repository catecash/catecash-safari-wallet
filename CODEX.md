# Codex quick start: Safari browser wallet

## Start with Codex

Open this repository as the Codex workspace and ask Codex to read `AGENTS.md` (if present), `README.md`, and this guide. Tell it your operating system, target network, and whether you want a local preview or a hosted instance. Let it inspect the current branch, available tools, and configuration before it changes anything. Ask it to report the commands it ran and the observed result.

## Credentials

Give Codex **paths and variable names**, never secret values in a prompt. Put API keys, RPC cookies, OAuth credentials, wallet material, and SSH keys in ignored local files or restricted host secret storage. If a service needs a secret, mount a read-only file from outside the Docker build context. Keep server-side secrets out of Git, image layers, build arguments, and container environment variables. Client API keys embedded in browser or mobile builds can be extracted by users; use only keys intended for public clients. Public payout and receiving addresses are configuration, not private keys. Have Codex check tracked and staged files for secrets before any commit or push.

## Install and verify

Node.js 22+; `npm ci`, `npm run build`, `npm test`. Read `README.md` for the Safari preview packaging and loading steps. The Rust engine rebuild needs the patched sibling Zebra vendor crates.

## Configuration for this repository

No API key is needed for a local build. Keep extension wallet keys, passwords, and backups private; the gateway uses an RPC cookie file path when running locally.

## Launch and monitor

This is a browser wallet preview. Start the optional local gateway only with a synced loopback Zebra RPC. Verify network and genesis before testing the Safari package. Distribution signing is a separate release step.

## Prompt to give Codex

> Build and test the Safari preview, verify the gateway against my selected network, and report the package and load steps.

Ask Codex to state the target repository, branch, network, and proposed changes before any push or hosted deployment. For production, have it follow the repository’s release runbook and verify the running instance after the change.
