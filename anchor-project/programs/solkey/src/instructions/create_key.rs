use crate::errors::SolKeyError;
use crate::state::*;
use anchor_lang::prelude::*;

#[derive(Accounts)]
pub struct CreateApiKey<'info> {
    #[account(
        mut,
        seeds = [b"developer", authority.key().as_ref()],
        bump = developer.bump,
        has_one = authority,
    )]
    pub developer: Account<'info, Developer>,

    #[account(
        init,
        payer = authority,
        space = 8 + ApiKey::INIT_SPACE,
        seeds = [
            b"api_key",
            developer.key().as_ref(),
            &developer.key_count.to_le_bytes(),
        ],
        bump,
    )]
    pub api_key: Account<'info, ApiKey>,

    #[account(
        init,
        payer = authority,
        space = 8 + UsageTracker::INIT_SPACE,
        seeds = [b"usage", api_key.key().as_ref()],
        bump,
    )]
    pub usage_tracker: Account<'info, UsageTracker>,

    #[account(mut)]
    pub authority: Signer<'info>,
    pub system_program: Program<'info, System>,
}

pub fn handler(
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
    api_key.status = KeyStatus::Active;
    api_key.created_at = Clock::get()?.unix_timestamp;
    api_key.key_index = developer.key_count;
    api_key.bump = ctx.bumps.api_key;

    // Initialize usage tracker
    usage_tracker.api_key = api_key.key();
    usage_tracker.request_count = 0;
    usage_tracker.window_start_slot = Clock::get()?.slot;
    usage_tracker.total_requests = 0;
    usage_tracker.last_used_slot = 0;
    usage_tracker.bump = ctx.bumps.usage_tracker;

    // Increment developer key count
    developer.key_count = developer.key_count.checked_add(1).unwrap();

    emit!(ApiKeyCreated {
        api_key: api_key.key(),
        developer: developer.key(),
        name: api_key.name.clone(),
        permissions,
        rate_limit,
        key_index: api_key.key_index,
    });

    msg!(
        "API Key created: {} [perms: {:016b}, rate: {}/{}slots]",
        api_key.name,
        permissions,
        rate_limit,
        rate_window_slots
    );
    Ok(())
}
