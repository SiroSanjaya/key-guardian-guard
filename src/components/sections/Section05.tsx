import BlueprintSection from "@/components/BlueprintSection";
import CodeBlock from "@/components/CodeBlock";

const Section05 = () => (
  <BlueprintSection id="structs" number="05" title="Account Structs (Anchor Code-Ready)">
    <CodeBlock language="rust" title="state.rs — All Account Definitions" code={`use anchor_lang::prelude::*;

#[account]
#[derive(InitSpace)]
pub struct Developer {
    pub authority: Pubkey,      // 32
    #[max_len(32)]
    pub name: String,           // 4 + 32 = 36
    pub key_count: u16,         // 2
    pub created_at: i64,        // 8
    pub bump: u8,               // 1
}
// Total: 8 (discriminator) + 32 + 36 + 2 + 8 + 1 = 87 bytes

#[account]
#[derive(InitSpace)]
pub struct ApiKey {
    pub developer: Pubkey,      // 32
    #[max_len(32)]
    pub name: String,           // 4 + 32 = 36
    pub key_hash: [u8; 32],     // 32 — SHA-256 of the actual key
    pub permissions: u16,       // 2  — bitfield
    pub rate_limit: u32,        // 4  — max requests per window
    pub rate_window_slots: u64, // 8  — window size in Solana slots
    pub expires_at: Option<i64>,// 1 + 8 = 9
    pub status: KeyStatus,      // 1
    pub created_at: i64,        // 8
    pub key_index: u16,         // 2
    pub bump: u8,               // 1
}
// Total: 8 + 32 + 36 + 32 + 2 + 4 + 8 + 9 + 1 + 8 + 2 + 1 = 143 bytes

#[account]
#[derive(InitSpace)]
pub struct UsageTracker {
    pub api_key: Pubkey,        // 32
    pub request_count: u32,     // 4  — current window count
    pub window_start_slot: u64, // 8
    pub total_requests: u64,    // 8  — lifetime counter
    pub last_used_slot: u64,    // 8
    pub bump: u8,               // 1
}
// Total: 8 + 32 + 4 + 8 + 8 + 8 + 1 = 69 bytes

#[derive(AnchorSerialize, AnchorDeserialize, Clone, PartialEq, Eq, InitSpace)]
pub enum KeyStatus {
    Active,     // 0
    Suspended,  // 1
    Revoked,    // 2
    Expired,    // 3
}

// Permission bitfield constants
pub mod permissions {
    pub const READ: u16       = 0b0000_0001;
    pub const WRITE: u16      = 0b0000_0010;
    pub const DELETE: u16     = 0b0000_0100;
    pub const ADMIN: u16      = 0b0000_1000;
    pub const TRANSFER: u16   = 0b0001_0000;
}`} />

    <CodeBlock language="rust" title="errors.rs — Custom Error Codes" code={`use anchor_lang::prelude::*;

#[error_code]
pub enum SolKeyError {
    #[msg("API key is not in Active status")]
    KeyNotActive,

    #[msg("Rate limit exceeded for current window")]
    RateLimitExceeded,

    #[msg("API key has expired")]
    KeyExpired,

    #[msg("Unauthorized: signer does not own this key")]
    Unauthorized,

    #[msg("API key is already revoked")]
    AlreadyRevoked,

    #[msg("Name exceeds 32 characters")]
    NameTooLong,

    #[msg("Invalid permission flags")]
    InvalidPermissions,

    #[msg("Rate limit must be greater than 0")]
    InvalidRateLimit,

    #[msg("Rate window must be greater than 0")]
    InvalidWindow,
}`} />
  </BlueprintSection>
);

export default Section05;
