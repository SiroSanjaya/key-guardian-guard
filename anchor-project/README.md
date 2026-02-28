# SolKey — Anchor Program

On-chain API Key Management System for Solana.

## Quick Start

```bash
# 1. Set Solana CLI ke Devnet
solana config set --url devnet

# 2. Pastikan wallet punya SOL
solana airdrop 5

# 3. Build
anchor build

# 4. Dapatkan Program ID
solana-keygen pubkey target/deploy/solkey-keypair.json

# 5. Update Program ID di 3 tempat:
#    - programs/solkey/src/lib.rs → declare_id!("...")
#    - Anchor.toml → [programs.devnet] solkey = "..."
#    - Frontend → src/lib/solana-config.ts → PROGRAM_ID

# 6. Build ulang & Deploy
anchor build
anchor deploy

# 7. Test
anchor test --skip-deploy
```

## Program Instructions

| Instruction            | Description                              |
|------------------------|------------------------------------------|
| `initialize_developer` | Register developer PDA                   |
| `create_api_key`       | Create API key with perms & rate limits  |
| `track_usage`          | Record usage, enforce rate limits        |
| `revoke_api_key`       | Permanently disable an API key           |

## Account Model

```
Developer PDA ──┬── API Key PDA #0 ── Usage Tracker PDA
                ├── API Key PDA #1 ── Usage Tracker PDA
                └── API Key PDA #N ── Usage Tracker PDA
```
