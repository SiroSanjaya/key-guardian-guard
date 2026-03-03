# 🎬 SolKey Demo Video Script (3–4 minutes)

> **Tujuan:** Tunjukkan ke judges bahwa SolKey adalah protocol on-chain yang beneran jalan di Devnet, bukan cuma mockup.

---

## 🎞️ SCENE 1 — Intro & Problem Statement (0:00 – 0:30)

**[Screen: Landing page soldevkey.lovable.app]**

**Narasi:**
> "Halo, perkenalkan — ini **SolKey**, sebuah on-chain API key management protocol di Solana."
>
> "Masalahnya sekarang, developer Web3 masih pakai API key management yang centralized — disimpan di database biasa, gampang bocor, dan ga ada transparency."
>
> "SolKey solves this. Semua lifecycle API key — dari create, set permissions, track usage, sampai revoke — semuanya terjadi **on-chain**, immutable, dan verifiable."

**[Action: Scroll landing page, tunjukkan architecture diagram / blueprint section]**

---

## 🎞️ SCENE 2 — Architecture Overview (0:30 – 1:00)

**[Screen: Landing page — Architecture / How It Works section]**

**Narasi:**
> "Ini architecture-nya. SolKey dibangun pakai **Anchor framework** di Solana."
>
> "Ada 4 instruksi utama di smart contract:
> 1. **Initialize Developer** — bikin developer account sebagai PDA
> 2. **Create API Key** — generate key on-chain dengan permissions dan rate limit
> 3. **Track Usage** — setiap API call di-record on-chain
> 4. **Revoke Key** — permanently disable key, immutable"
>
> "Semua data disimpan sebagai **Program Derived Addresses (PDAs)**, jadi ga bisa di-tamper."

**[Action: Hover/scroll ke bagian yang relevan di landing page]**

---

## 🎞️ SCENE 3 — Live Demo Setup (1:00 – 1:30)

**[Screen: Navigate ke /demo page]**

**Narasi:**
> "Sekarang kita coba langsung. Ini halaman interactive demo kita."
>
> "Sebelum mulai, ada **Setup Guide** di sini buat yang belum pernah pakai Solana:
> - Install Phantom wallet
> - Switch ke Devnet
> - Airdrop free SOL dari faucet"
>
> "Saya sudah setup, jadi langsung connect wallet."

**[Action: Klik "Select Wallet" → pilih Phantom → approve connection]**

---

## 🎞️ SCENE 4 — Register Developer (1:30 – 1:50)

**[Screen: Demo page — wallet connected, action panels visible]**

**Narasi:**
> "Step pertama: **Register Developer**. Ini bikin PDA account di Solana yang nyimpen identitas developer kita."

**[Action: Ketik nama developer → klik "Register on Devnet" → approve tx di Phantom]**

> "Done! Lihat — PDA address-nya muncul, dan transaksinya bisa di-verify langsung di Solana Explorer."

---

## 🎞️ SCENE 5 — Create API Key (1:50 – 2:15)

**[Screen: Create API Key panel]**

**Narasi:**
> "Sekarang kita **Create API Key**. Di sini kita set:
> - **Permissions** — misalnya Read + Write
> - **Rate limit** — misalnya 100 calls per window
> - **Expiry** — kapan key ini expired"

**[Action: Set permissions, rate limit → klik "Create Key" → approve tx]**

> "Key berhasil dibuat on-chain. Sekarang key ini punya rate limit yang enforced **by the protocol**, bukan by our server."

---

## 🎞️ SCENE 6 — Track Usage & Rate Limiting (2:15 – 2:45)

**[Screen: Track Usage panel]**

**Narasi:**
> "Fitur yang paling keren: **Track Usage**. Setiap kali API key dipakai, usage counter di-increment on-chain."

**[Action: Klik "Track Usage" beberapa kali → tunjukkan counter naik]**

> "Lihat counter-nya naik. Dan kalau kita terus klik sampai exceed rate limit..."

**[Action: Klik sampai rate limit hit → tunjukkan error message]**

> "Boom — **RateLimitExceeded**! Ini bukan server-side check, ini di-enforce langsung oleh smart contract. Ga bisa di-bypass."

---

## 🎞️ SCENE 7 — Revoke Key (2:45 – 3:00)

**[Screen: Revoke Key panel]**

**Narasi:**
> "Terakhir, kita **Revoke** key ini. Sekali revoke, key permanently disabled — ga ada yang bisa un-revoke."

**[Action: Klik "Revoke Key" → approve tx]**

> "Done. Dan semua history-nya ada di **Transaction History** di bawah — setiap action punya link ke Solana Explorer untuk full transparency."

**[Action: Scroll ke Transaction History, klik salah satu link Explorer]**

---

## 🎞️ SCENE 8 — Closing (3:00 – 3:20)

**[Screen: Landing page / Program address on Explorer]**

**Narasi:**
> "Jadi itu tadi **SolKey** — fully on-chain API key management di Solana.
>
> - ✅ Real smart contract deployed di Devnet
> - ✅ Interactive demo yang bisa langsung dicoba
> - ✅ Rate limiting enforced by protocol
> - ✅ Full lifecycle: create, track, revoke — semuanya on-chain
>
> Program address-nya public, bisa di-verify di Explorer. Thank you!"

---

## 📝 Tips Recording

1. **Resolusi:** Rekam di 1080p, fullscreen browser
2. **Wallet:** Pastikan sudah ada SOL di Devnet sebelum record
3. **Speed:** Jangan terlalu cepat klik — kasih waktu viewer baca
4. **Explorer:** Buka Solana Explorer di tab baru buat nunjukkin tx details
5. **Narasi:** Bisa voiceover atau pakai subtitle/text overlay
6. **Fallback:** Kalau tx lambat, cut pas loading dan sambung pas success
