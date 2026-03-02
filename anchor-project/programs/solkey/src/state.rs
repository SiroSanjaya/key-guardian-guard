use anchor_lang::prelude::*;

#[account]
#[derive(InitSpace)]
pub struct Developer {
    pub authority: Pubkey,      // 32
    #[max_len(32)]
    pub name: String,           // 4 + 32
    pub key_count: u16,         // 2
    pub created_at: i64,        // 8
    pub bump: u8,               // 1
}

#[account]
#[derive(InitSpace)]
pub struct ApiKey {
    pub developer: Pubkey,      // 32
    #[max_len(32)]
    pub name: String,           // 4 + 32
    pub key_hash: [u8; 32],     // 32
    pub permissions: u16,       // 2
    pub rate_limit: u32,        // 4
    pub rate_window_slots: u64, // 8
    pub expires_at: Option<i64>,// 1 + 8
    pub status: KeyStatus,      // 1
    pub created_at: i64,        // 8
    pub key_index: u16,         // 2
    pub bump: u8,               // 1
}

#[account]
#[derive(InitSpace)]
pub struct UsageTracker {
    pub api_key: Pubkey,        // 32
    pub request_count: u32,     // 4
    pub window_start_slot: u64, // 8
    pub total_requests: u64,    // 8
    pub last_used_slot: u64,    // 8
    pub bump: u8,               // 1
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, PartialEq, Eq, InitSpace)]
pub enum KeyStatus {
    Active,     // 0
    Suspended,  // 1
    Revoked,    // 2
    Expired,    // 3
}

/// Permission bitfield constants
pub mod permissions {
    pub const READ: u16       = 0b0000_0001;
    pub const WRITE: u16      = 0b0000_0010;
    pub const DELETE: u16     = 0b0000_0100;
    pub const ADMIN: u16      = 0b0000_1000;
    pub const TRANSFER: u16   = 0b0001_0000;
}
