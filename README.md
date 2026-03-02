# SolKey — On-Chain API Key Management for Solana

> Decentralized API key lifecycle management built on Solana using the Anchor framework. Create, track, rate-limit, and revoke API keys — all trustlessly on-chain.

🌐 **Live Demo:** [soldevkey.lovable.app](https://soldevkey.lovable.app)  
📄 **Anchor Program Docs:** [anchor-project/README.md](./anchor-project/README.md)

---

## Overview

SolKey reimagines traditional API key management (typically handled by centralized backends + Redis/PostgreSQL) as a fully on-chain system on Solana. Every key, permission, rate limit, and usage metric is stored in Program Derived Accounts (PDAs), making the entire lifecycle **verifiable, trustless, and censorship-resistant**.

### Key Features

- 🔑 **On-chain API key creation** with SHA-256 hashed storage
- 🔒 **Permission bitfields** — READ, WRITE, DELETE, ADMIN, TRANSFER
- ⏱️ **Slot-based rate limiting** — trustless enforcement without oracles
- 📊 **Usage tracking** — per-key request counts with sliding windows
- ❌ **Revocation** — permanent, immutable key disabling
- 🧩 **PDA-based architecture** — deterministic, collision-free account derivation

---

## Architecture

```
Wallet (Signer)
  └── Developer Account (PDA)
        ├── API Key Account #0 (PDA)
        │     └── Usage Tracker (PDA)
        ├── API Key Account #1 (PDA)
        │     └── Usage Tracker (PDA)
        └── API Key Account #N ...
```

### Lifecycle State Machine

```
CREATE → ACTIVE → USAGE TRACK → RATE LIMIT (cooldown) → REVOKED
                      ↓                ↓
                   ACTIVE ←──── (after cooldown)
```

### PDA Derivations

| Account       | Seeds                                       |
|---------------|---------------------------------------------|
| Developer     | `"developer"` + `wallet_pubkey`             |
| API Key       | `"api_key"` + `developer_pda` + `key_index` |
| Usage Tracker | `"usage"` + `api_key_pda`                   |

---

## Project Structure

```
├── anchor-project/          # Solana Anchor program (Rust)
│   └── programs/solkey/src/
│       ├── lib.rs           # Program entry point
│       ├── state.rs         # Account structs & enums
│       ├── errors.rs        # Custom error codes
│       └── instructions/    # All instruction handlers
│
├── src/                     # Frontend (React + Vite + Tailwind)
│   ├── pages/
│   │   ├── Index.tsx        # Blueprint documentation
│   │   └── Demo.tsx         # Interactive demo (connect wallet)
│   ├── components/
│   │   ├── sections/        # Blueprint content sections
│   │   └── demo/            # Demo UI components
│   └── lib/
│       └── solana-config.ts # Program ID & cluster config
```

---

## Quick Start

### Frontend (already deployed)

Visit [soldevkey.lovable.app](https://soldevkey.lovable.app) — no setup needed.

Or run locally:

```bash
npm install
npm run dev
```

### Anchor Program (deploy from local)

```bash
cd anchor-project
solana config set --url devnet
solana airdrop 2
anchor build
anchor deploy --provider.cluster devnet
anchor test --skip-deploy
```

> After deploying, update the Program ID in `src/lib/solana-config.ts` to match your deployed program.

See [anchor-project/README.md](./anchor-project/README.md) for full program documentation.

---

## Tech Stack

| Layer    | Technology                                      |
|----------|--------------------------------------------------|
| Blockchain | Solana (Devnet), Anchor Framework             |
| Frontend | React, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| Wallet   | Solana Wallet Adapter (Phantom, Solflare, etc.)  |
| Hashing  | SHA-256 (js-sha256)                              |

---

## Program Instructions

| Instruction            | Description                              |
|------------------------|------------------------------------------|
| `initialize_developer` | Register developer PDA                   |
| `create_api_key`       | Create API key with perms & rate limits  |
| `track_usage`          | Record usage, enforce rate limits        |
| `update_permissions`   | Update permission bitfield on active key |
| `revoke_api_key`       | Permanently disable an API key           |

---

## License

MIT
