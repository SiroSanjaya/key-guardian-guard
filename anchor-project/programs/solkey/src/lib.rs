use anchor_lang::prelude::*;

declare_id!("J5rjjxVQnWgPyt7t7QHKZcbe5fKzirjpZksHpspiHGBM");
// ⬆️ GANTI dengan output dari: solana-keygen pubkey target/deploy/solkey-keypair.json

#[program]
pub mod solkey {
    use super::*;

    /// Register a new developer account (PDA)
    pub fn initialize_developer(ctx: Context<InitializeDeveloper>, name: String) -> Result<()> {
        require!(name.len() <= 32, SolKeyError::NameTooLong);

        let developer = &mut ctx.accounts.developer;
        developer.authority = ctx.accounts.authority.key();
        developer.name = name;
        developer.key_count = 0;
        developer.created_at = Clock::get()?.unix_timestamp;

        msg!("Developer registered: {}", developer.name);
        Ok(())
    }

    /// Create a new API key with permissions and rate limits
    pub fn create_api_key(
        ctx: Context<CreateApiKey>,
        name: String,
        key_hash: [u8; 32],
        rate_limit: u32,
        rate_window_slots: u64,
        permissions: u16,
        expires_at: Option<i64>,
    ) -> Result<()> {
        require!(name.len() <= 32, SolKeyError::NameTooLong);
        require!(rate_limit > 0, SolKeyError::InvalidRateLimit);
        require!(rate_window_slots > 0, SolKeyError::InvalidWindow);

        let developer = &mut ctx.accounts.developer;
        let api_key = &mut ctx.accounts.api_key;
        let usage_tracker = &mut ctx.accounts.usage_tracker;

        // Initialize API key
        api_key.developer = developer.key();
        api_key.name = name;
        api_key.key_hash = key_hash;
        api_key.permissions = permissions;
        api_key.rate_limit = rate_limit;
        api_key.rate_window_slots = rate_window_slots;
        api_key.expires_at = expires_at;
        api_key.is_revoked = false;
        api_key.created_at = Clock::get()?.unix_timestamp;
        api_key.key_index = developer.key_count;

        // Initialize usage tracker
        usage_tracker.api_key = api_key.key();
        usage_tracker.request_count = 0;
        usage_tracker.window_start_slot = Clock::get()?.slot;
        usage_tracker.total_requests = 0;

        // Increment developer key count
        developer.key_count = developer.key_count.checked_add(1).unwrap();

        msg!(
            "API Key created: {} [perms: {:016b}, rate: {}/{}slots]",
            api_key.name,
            permissions,
            rate_limit,
            rate_window_slots
        );
        Ok(())
    }

    /// Track API usage and enforce rate limits
    pub fn track_usage(ctx: Context<TrackUsage>) -> Result<()> {
        let api_key = &ctx.accounts.api_key;
        let usage = &mut ctx.accounts.usage_tracker;

        // Check if key is revoked
        require!(!api_key.is_revoked, SolKeyError::KeyRevoked);

        // Check expiration
        if let Some(expires_at) = api_key.expires_at {
            let now = Clock::get()?.unix_timestamp;
            require!(now < expires_at, SolKeyError::KeyExpired);
        }

        // Check rate limit window
        let current_slot = Clock::get()?.slot;
        let slots_elapsed = current_slot.saturating_sub(usage.window_start_slot);

        if slots_elapsed >= api_key.rate_window_slots {
            // Reset window
            usage.request_count = 0;
            usage.window_start_slot = current_slot;
        }

        // Check rate limit
        require!(
            usage.request_count < api_key.rate_limit,
            SolKeyError::RateLimitExceeded
        );

        // Increment counters
        usage.request_count = usage.request_count.checked_add(1).unwrap();
        usage.total_requests = usage.total_requests.checked_add(1).unwrap();

        msg!(
            "Usage tracked: {}/{} in window (total: {})",
            usage.request_count,
            api_key.rate_limit,
            usage.total_requests
        );
        Ok(())
    }

    /// Revoke an API key permanently
    pub fn revoke_api_key(ctx: Context<RevokeApiKey>) -> Result<()> {
        let api_key = &mut ctx.accounts.api_key;

        require!(!api_key.is_revoked, SolKeyError::AlreadyRevoked);

        api_key.is_revoked = true;

        msg!("API Key revoked: {}", api_key.name);
        Ok(())
    }
}

// ============================================================
// Accounts
// ============================================================

#[derive(Accounts)]
pub struct InitializeDeveloper<'info> {
    #[account(
        init,
        payer = authority,
        space = 8 + Developer::INIT_SPACE,
        seeds = [b"developer", authority.key().as_ref()],
        bump
    )]
    pub developer: Account<'info, Developer>,
    #[account(mut)]
    pub authority: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct CreateApiKey<'info> {
    #[account(
        mut,
        seeds = [b"developer", authority.key().as_ref()],
        bump,
        has_one = authority
    )]
    pub developer: Account<'info, Developer>,
    #[account(
        init,
        payer = authority,
        space = 8 + ApiKey::INIT_SPACE,
        seeds = [b"api_key", developer.key().as_ref(), &developer.key_count.to_le_bytes()],
        bump
    )]
    pub api_key: Account<'info, ApiKey>,
    #[account(
        init,
        payer = authority,
        space = 8 + UsageTracker::INIT_SPACE,
        seeds = [b"usage", api_key.key().as_ref()],
        bump
    )]
    pub usage_tracker: Account<'info, UsageTracker>,
    #[account(mut)]
    pub authority: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct TrackUsage<'info> {
    pub api_key: Account<'info, ApiKey>,
    #[account(
        mut,
        seeds = [b"usage", api_key.key().as_ref()],
        bump,
        has_one = api_key
    )]
    pub usage_tracker: Account<'info, UsageTracker>,
    pub authority: Signer<'info>,
}

#[derive(Accounts)]
pub struct RevokeApiKey<'info> {
    #[account(
        seeds = [b"developer", authority.key().as_ref()],
        bump,
        has_one = authority
    )]
    pub developer: Account<'info, Developer>,
    #[account(
        mut,
        has_one = developer
    )]
    pub api_key: Account<'info, ApiKey>,
    pub authority: Signer<'info>,
}

// ============================================================
// State
// ============================================================

#[account]
#[derive(InitSpace)]
pub struct Developer {
    pub authority: Pubkey,      // 32
    #[max_len(32)]
    pub name: String,           // 4 + 32
    pub key_count: u16,         // 2
    pub created_at: i64,        // 8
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
    pub is_revoked: bool,       // 1
    pub created_at: i64,        // 8
    pub key_index: u16,         // 2
}

#[account]
#[derive(InitSpace)]
pub struct UsageTracker {
    pub api_key: Pubkey,        // 32
    pub request_count: u32,     // 4
    pub window_start_slot: u64, // 8
    pub total_requests: u64,    // 8
}

// ============================================================
// Errors
// ============================================================

#[error_code]
pub enum SolKeyError {
    #[msg("Name exceeds 32 characters")]
    NameTooLong,
    #[msg("Rate limit must be greater than 0")]
    InvalidRateLimit,
    #[msg("Rate window must be greater than 0")]
    InvalidWindow,
    #[msg("API key has been revoked")]
    KeyRevoked,
    #[msg("API key has expired")]
    KeyExpired,
    #[msg("Rate limit exceeded, try again later")]
    RateLimitExceeded,
    #[msg("API key is already revoked")]
    AlreadyRevoked,
}
