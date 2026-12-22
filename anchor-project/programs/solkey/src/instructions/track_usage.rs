use crate::errors::SolKeyError;
use crate::state::*;
use anchor_lang::prelude::*;

#[derive(Accounts)]
pub struct TrackUsage<'info> {
    #[account(
        constraint = api_key.status == KeyStatus::Active
            @ SolKeyError::KeyNotActive,
    )]
    pub api_key: Account<'info, ApiKey>,

    #[account(
        mut,
        seeds = [b"usage", api_key.key().as_ref()],
        bump = usage_tracker.bump,
        has_one = api_key,
    )]
    pub usage_tracker: Account<'info, UsageTracker>,

    pub authority: Signer<'info>,
}

pub fn handler(ctx: Context<TrackUsage>) -> Result<()> {
    let api_key = &ctx.accounts.api_key;
    let usage = &mut ctx.accounts.usage_tracker;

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

    // Enforce rate limit
    require!(
        usage.request_count < api_key.rate_limit,
        SolKeyError::RateLimitExceeded
    );

    // Increment counters
    usage.request_count = usage.request_count.checked_add(1).unwrap();
    usage.total_requests = usage.total_requests.checked_add(1).unwrap();
    usage.last_used_slot = current_slot;

    emit!(UsageTracked {
        api_key: api_key.key(),
        request_count: usage.request_count,
        total_requests: usage.total_requests,
        slot: current_slot,
    });

    msg!(
        "Usage tracked: {}/{} in window (total: {})",
        usage.request_count,
        api_key.rate_limit,
        usage.total_requests
    );
    Ok(())
}
