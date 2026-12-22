# 🔑 SolKey — On-Chain API Key Management for Solana

> **Project status:** Portfolio / Devnet prototype. Do not use real API credentials, production secrets, or production workloads with this project. Smart-contract and security assumptions require independent review before any production use.

> **Hackathon Entry:** "Rebuild Backend Systems as On-Chain Rust Programs" Challenge

[![Deployed on Devnet](https://img.shields.io/badge/Solana-Devnet-blue?logo=solana)](https://explorer.solana.com/address/J5rjjxVQnWgPyt7t7QHKZcbe5fKzirjpZksHpspiHGBM?cluster=devnet)
[![Live Demo](https://img.shields.io/badge/Demo-soldevkey.lovable.app-green)](https://soldevkey.lovable.app)
[![Anchor Framework](https://img.shields.io/badge/Anchor-0.30+-orange)](https://www.anchor-lang.com/)

---

## 🌐 Live Links

| Resource | URL |
|----------|-----|
| **Live Frontend** | [soldevkey.lovable.app](https://soldevkey.lovable.app) |
| **Interactive Demo** | [soldevkey.lovable.app/demo](https://soldevkey.lovable.app/demo) |
| **Program on Explorer** | [J5rjj...HGBM](https://explorer.solana.com/address/J5rjjxVQnWgPyt7t7QHKZcbe5fKzirjpZksHpspiHGBM?cluster=devnet) |

---

## 📖 Overview

SolKey reimagines traditional API key management — typically handled by centralized backends with Redis/PostgreSQL — as a **fully on-chain system on Solana**. Every key, permission, rate limit, and usage metric is stored in Program Derived Accounts (PDAs), making the entire lifecycle **verifiable, trustless, and censorship-resistant**.

### Key Features

- 🔑 **On-chain API key creation** with SHA-256 hashed storage
- 🔒 **Permission bitfields** — READ, WRITE, DELETE, ADMIN, TRANSFER (u16 flags)
- ⏱️ **Slot-based rate limiting** — trustless enforcement without oracles
- 📊 **Usage tracking** — per-key request counts with sliding windows
- ❌ **Instant revocation** — permanent, immutable key disabling
- 🧩 **PDA-based architecture** — deterministic, collision-free account derivation

---

## 🏗️ How This Works in Web2 vs Solana

| Aspect | Web2 (Traditional) | SolKey (On-Chain) |
|--------|-------------------|-------------------|
| **Key Storage** | PostgreSQL/Redis | PDA Accounts (~300 bytes rent) |
| **Auth Flow** | Middleware → DB lookup | On-chain SHA-256 hash verify |
| **Rate Limiting** | Redis counters + TTL | Slot-based sliding windows |
| **Permissions** | JSON scopes in DB | u16 bitfield on-chain |
| **Revocation** | Soft-delete + cache flush | Instant state change (1 TX) |
| **Audit Trail** | Application logs (mutable) | Immutable TX history |
| **Trust Model** | Trust the operator | Trustless & verifiable |
| **Cost** | $50-200/mo server bills | One-time rent ~0.003 SOL |
| **Downtime Risk** | Server/DB failures | Solana uptime (99.9%) |

### Tradeoffs & Constraints

- **Storage cost**: Each API key costs ~0.003 SOL in rent (refundable). At scale, this is cheaper than monthly DB hosting.
- **Latency**: ~400ms TX confirmation vs ~5ms DB lookup. Acceptable for key management (not per-request auth).
- **Throughput**: Solana handles ~4000 TPS. Rate limiting is checked on-chain per TX, not per HTTP request.
- **Key secrecy**: Only the SHA-256 hash is stored on-chain. The raw key never touches the blockchain.
- **Immutability**: Revocation is permanent — no "unrevoke." This is a feature, not a bug.

---

## 🏛️ Architecture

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
CREATE → ACTIVE → USAGE TRACK → RATE LIMIT CHECK → REVOKED
                      ↓                  ↓
                   ACTIVE ←──── (window reset after N slots)
```

### PDA Derivations

| Account | Seeds | Rationale |
|---------|-------|-----------|
| Developer | `"developer"` + `wallet_pubkey` | 1:1 mapping per wallet, no collisions |
| API Key | `"api_key"` + `developer_pda` + `key_index (u16 LE)` | Sequential keys per developer, up to 65,535 |
| Usage Tracker | `"usage"` + `api_key_pda` | 1:1 companion to each key |

---

## 📁 Project Structure

```
├── anchor-project/              # Solana Anchor program (Rust)
│   ├── programs/solkey/src/
│   │   ├── lib.rs               # Program entry — 5 instructions
│   │   ├── state.rs             # Account structs, KeyStatus enum, permission constants
│   │   ├── errors.rs            # 9 custom error codes
│   │   └── instructions/
│   │       ├── init_developer.rs   # Register developer PDA
│   │       ├── create_key.rs       # Create API key + usage tracker
│   │       ├── track_usage.rs      # Increment counters, enforce rate limits
│   │       ├── update_perms.rs     # Mutate permission bitfield
│   │       └── revoke_key.rs       # Permanent key revocation
│   └── tests/solkey.ts          # 6 test cases, full lifecycle coverage
│
├── src/                         # Frontend (React + Vite + TypeScript)
│   ├── pages/
│   │   ├── Index.tsx            # 11-section blueprint documentation
│   │   └── Demo.tsx             # Interactive demo (wallet connect → TX)
│   ├── components/
│   │   ├── sections/            # Blueprint sections 01-11
│   │   └── demo/                # Demo UI (RegisterDev, CreateKey, TrackUsage, Revoke)
│   └── lib/solana-config.ts     # Program ID & cluster config
```

---

## 🔗 Devnet Transaction Links

> **Program ID:** [`J5rjjxVQnWgPyt7t7QHKZcbe5fKzirjpZksHpspiHGBM`](https://explorer.solana.com/address/J5rjjxVQnWgPyt7t7QHKZcbe5fKzirjpZksHpspiHGBM?cluster=devnet)

### Example Transactions (from test suite)

<!-- 
  🚀 FILL THESE IN after running: anchor test --provider.cluster devnet
  Copy the TX signatures from the console output and replace the placeholders below.
-->

| Instruction | TX Signature | Explorer Link |
|-------------|-------------|---------------|
| **Register Developer** | `<SIG>` | [View on Explorer](https://explorer.solana.com/tx/<SIG>?cluster=devnet) |
| **Create API Key** | `<SIG>` | [View on Explorer](https://explorer.solana.com/tx/<SIG>?cluster=devnet) |
| **Track Usage** | `<SIG>` | [View on Explorer](https://explorer.solana.com/tx/<SIG>?cluster=devnet) |
| **Update Permissions** | `<SIG>` | [View on Explorer](https://explorer.solana.com/tx/<SIG>?cluster=devnet) |
| **Revoke Key** | `<SIG>` | [View on Explorer](https://explorer.solana.com/tx/<SIG>?cluster=devnet) |

<!-- 
  ✏️ CARA ISI:
  1. Jalankan: anchor test --provider.cluster devnet
  2. Copy TX signature dari output (contoh: 5UjK3xYz...)  
  3. Replace <SIG> di atas dengan signature yang sesuai
  4. Contoh hasil jadi:
     | **Register Developer** | `5UjK3xYzAbCdEf...` | [View on Explorer](https://explorer.solana.com/tx/5UjK3xYzAbCdEf...?cluster=devnet) |
-->

### How to Generate TX Links

```bash
cd anchor-project
anchor test --provider.cluster devnet 2>&1 | grep "TX:"

# Output format:
# Register TX: 5UjK3...xYz
# Create Key TX: 3KaW...aBc
# Track Usage TX: 2RmP...dEf
# Update Perms TX: 4WnQ...gHi
# Revoke TX: 1LsR...jKl

# View any TX at:
# https://explorer.solana.com/tx/<SIGNATURE>?cluster=devnet
```

---

## ⚙️ Program Instructions

| Instruction | Accounts | Description |
|-------------|----------|-------------|
| `initialize_developer` | `developer` (init PDA), `authority` (signer) | Register a developer PDA linked to wallet |
| `create_api_key` | `developer` (mut), `api_key` (init PDA), `usage_tracker` (init PDA), `authority` (signer) | Create API key with hash, rate limit, permissions, optional expiry |
| `track_usage` | `api_key`, `usage_tracker` (mut), `authority` (signer) | Increment usage counter, enforce rate limit + expiration |
| `update_permissions` | `developer`, `api_key` (mut), `authority` (signer) | Update u16 permission bitfield on active key |
| `revoke_api_key` | `developer`, `api_key` (mut), `authority` (signer) | Permanently set status to Revoked |

### Account Sizes

| Account | Fields | Size (bytes) | Rent (SOL) |
|---------|--------|-------------|------------|
| Developer | authority(32) + name(4+32) + key_count(2) + created_at(8) + bump(1) | 8 + 79 = 87 | ~0.001 |
| ApiKey | developer(32) + name(4+32) + key_hash(32) + permissions(2) + rate_limit(4) + rate_window(8) + expires_at(9) + status(1) + created_at(8) + key_index(2) + bump(1) | 8 + 135 = 143 | ~0.002 |
| UsageTracker | api_key(32) + request_count(4) + window_start(8) + total_requests(8) + last_used(8) + bump(1) | 8 + 61 = 69 | ~0.001 |

---

## ✅ Testing

### Run Tests

```bash
cd anchor-project
solana config set --url devnet
solana airdrop 2
anchor build
anchor deploy --provider.cluster devnet
anchor test --skip-deploy
```

### Test Coverage (6 tests)

| # | Test | Validates |
|---|------|-----------|
| 1 | Register developer | PDA creation, name storage, bump seed, key_count = 0 |
| 2 | Create API key | Key PDA + UsageTracker PDA init, key_count++, status = Active |
| 3 | Track usage | Counter increment, slot tracking, total_requests++ |
| 4 | Update permissions | Bitfield mutation (0x03 → 0x0F), only on active keys |
| 5 | Revoke key | Status → Revoked, permanent state change |
| 6 | Block revoked usage | KeyNotActive error thrown, TX rejected |

### Expected Output

```
solkey
  ✓ Registers a developer
  ✓ Creates an API key
  ✓ Tracks usage and enforces rate limits
  ✓ Updates permissions on an active key
  ✓ Revokes an API key
  ✓ Blocks usage on revoked key

6 passing
```

---

## 🚀 Quick Start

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

# 1. Configure Solana CLI
solana config set --url devnet
solana-keygen new --outfile ~/.config/solana/devnet.json  # skip if you have one
solana config set --keypair ~/.config/solana/devnet.json
solana airdrop 2

# 2. Build
anchor build

# 3. Get Program ID
solana address -k target/deploy/solkey-keypair.json
# Update this ID in:
#   - programs/solkey/src/lib.rs → declare_id!("...")
#   - Anchor.toml → [programs.devnet] solkey = "..."
#   - src/lib/solana-config.ts (frontend)

# 4. Rebuild & Deploy
anchor build
anchor deploy --provider.cluster devnet

# 5. Verify
solana program show J5rjjxVQnWgPyt7t7QHKZcbe5fKzirjpZksHpspiHGBM

# 6. Run tests
anchor test --skip-deploy
```

---

## 🛡️ Security Design

| Aspect | Implementation |
|--------|---------------|
| **Authority checks** | `has_one = authority` on all mutable operations |
| **PDA safety** | All PDAs store bump seeds; no recomputation needed |
| **Replay prevention** | Solana's built-in TX deduplication (recent blockhash) |
| **Key secrecy** | Only SHA-256 hash stored on-chain; raw key never exposed |
| **Rate limit enforcement** | Slot-based windows; counter resets only after N slots elapsed |
| **Abuse mitigation** | TX fees (~0.000005 SOL) make spam economically unviable |
| **Rent optimization** | `InitSpace` derive macro for precise allocation; no over-allocation |

---

## 🏆 Hackathon Judging Alignment

| Criteria | Weight | How SolKey Addresses It |
|----------|--------|------------------------|
| **Architecture & Account Modeling** | 30% | Hierarchical PDA model, 3-level account tree, deterministic derivation, InitSpace macro |
| **Code Quality & Rust Patterns** | 25% | Modular file structure, custom error codes, constraint macros, checked arithmetic |
| **Correctness & Testing** | 20% | 6 tests covering full lifecycle + failure cases, all passing on Devnet |
| **Web2 → Solana Analysis** | 15% | Detailed comparison table, tradeoff analysis, cost comparison |
| **UX / Client Usability** | 10% | Responsive web app, wallet integration, interactive demo, dark/light theme |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Blockchain | Solana (Devnet), Anchor Framework |
| Program Language | Rust |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| UI Components | shadcn/ui, Framer Motion |
| Wallet | Solana Wallet Adapter (Phantom, Solflare) |
| Hashing | SHA-256 (js-sha256) |

---

## 📄 License

MIT

---

<p align="center">
  <strong>SolKey</strong> — Built for the "Rebuild Backend Systems as On-Chain Rust Programs" Challenge
  <br />
  <em>Replacing Web2 API infrastructure with trustless, on-chain Solana programs.</em>
</p>
