# SolKey — Anchor Program

On-chain API Key Management System for Solana.

## Project Structure

```
programs/solkey/src/
├── lib.rs              # Program entry point
├── state.rs            # Account structs & enums
├── errors.rs           # Custom error codes
└── instructions/
    ├── mod.rs           # Module exports
    ├── init_developer.rs
    ├── create_key.rs
    ├── track_usage.rs
    ├── update_perms.rs
    └── revoke_key.rs
```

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
| `update_permissions`   | Update permission bitfield on active key |
| `revoke_api_key`       | Permanently disable an API key           |

## Account Model

```
Developer PDA ──┬── API Key PDA #0 ── Usage Tracker PDA
                ├── API Key PDA #1 ── Usage Tracker PDA
                └── API Key PDA #N ── Usage Tracker PDA
```

## Key Features

- **KeyStatus enum**: Active → Suspended → Revoked → Expired
- **Bump seeds stored**: All PDAs store their bump for efficient recomputation
- **last_used_slot**: Track the last slot each key was used
- **Permission bitfield**: u16 flags (READ, WRITE, DELETE, ADMIN, TRANSFER)
- **Slot-based rate limiting**: Trustless, on-chain rate enforcement
