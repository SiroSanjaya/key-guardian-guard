import BlueprintSection from "@/components/BlueprintSection";
import CodeBlock from "@/components/CodeBlock";

const Section04 = () => (
  <BlueprintSection id="program" number="04" title="Anchor Program Design">
    <p>Complete Anchor program with modular file structure: <code>state.rs</code>, <code>errors.rs</code>, and <code>instructions/</code> modules.</p>

    <CodeBlock language="rust" title="lib.rs — Program Module (slim entry point)" code={`use anchor_lang::prelude::*;

declare_id!("J5rjjxVQnWgPyt7t7QHKZcbe5fKzirjpZksHpspiHGBM");

pub mod state;
pub mod errors;
pub mod instructions;

use instructions::*;

#[program]
pub mod solkey {
    use super::*;

    pub fn initialize_developer(
        ctx: Context<InitializeDeveloper>,
        name: String,
    ) -> Result<()> {
        instructions::init_developer::handler(ctx, name)
    }

    pub fn create_api_key(
        ctx: Context<CreateApiKey>,
        name: String,
        key_hash: [u8; 32],
        rate_limit: u32,
        rate_window_slots: u64,
        permissions: u16,
        expires_at: Option<i64>,
    ) -> Result<()> {
        instructions::create_key::handler(
            ctx, name, key_hash, rate_limit,
            rate_window_slots, permissions, expires_at,
        )
    }

    pub fn track_usage(ctx: Context<TrackUsage>) -> Result<()> {
        instructions::track_usage::handler(ctx)
    }

    pub fn update_permissions(
        ctx: Context<UpdatePermissions>,
        new_permissions: u16,
    ) -> Result<()> {
        instructions::update_perms::handler(ctx, new_permissions)
    }

    pub fn revoke_api_key(ctx: Context<RevokeApiKey>) -> Result<()> {
        instructions::revoke_key::handler(ctx)
    }
}`} />

    <CodeBlock language="rust" title="instructions/init_developer.rs" code={`use anchor_lang::prelude::*;
use crate::state::Developer;
use crate::errors::SolKeyError;

#[derive(Accounts)]
pub struct InitializeDeveloper<'info> {
    #[account(
        init,
        payer = authority,
        space = 8 + Developer::INIT_SPACE,
        seeds = [b"developer", authority.key().as_ref()],
        bump,
    )]
    pub developer: Account<'info, Developer>,

    #[account(mut)]
    pub authority: Signer<'info>,

    pub system_program: Program<'info, System>,
}

pub fn handler(ctx: Context<InitializeDeveloper>, name: String) -> Result<()> {
    require!(name.len() <= 32, SolKeyError::NameTooLong);
    let dev = &mut ctx.accounts.developer;
    dev.authority = ctx.accounts.authority.key();
    dev.name = name;
    dev.key_count = 0;
    dev.created_at = Clock::get()?.unix_timestamp;
    dev.bump = ctx.bumps.developer;
    Ok(())
}`} />

    <CodeBlock language="rust" title="instructions/create_key.rs" code={`use anchor_lang::prelude::*;
use crate::state::*;
use crate::errors::SolKeyError;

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

    usage_tracker.api_key = api_key.key();
    usage_tracker.request_count = 0;
    usage_tracker.window_start_slot = Clock::get()?.slot;
    usage_tracker.total_requests = 0;
    usage_tracker.last_used_slot = 0;
    usage_tracker.bump = ctx.bumps.usage_tracker;

    developer.key_count = developer.key_count.checked_add(1).unwrap();
    Ok(())
}`} />

    <CodeBlock language="rust" title="instructions/track_usage.rs" code={`use anchor_lang::prelude::*;
use crate::state::*;
use crate::errors::SolKeyError;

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
    let current_slot = Clock::get()?.slot;

    // Check expiry
    if let Some(exp) = api_key.expires_at {
        require!(Clock::get()?.unix_timestamp < exp, SolKeyError::KeyExpired);
    }

    // Reset window if elapsed
    if current_slot >= usage.window_start_slot + api_key.rate_window_slots {
        usage.request_count = 0;
        usage.window_start_slot = current_slot;
    }

    // Enforce rate limit
    require!(
        usage.request_count < api_key.rate_limit,
        SolKeyError::RateLimitExceeded
    );

    usage.request_count += 1;
    usage.total_requests += 1;
    usage.last_used_slot = current_slot;
    Ok(())
}`} />

    <CodeBlock language="rust" title="instructions/update_perms.rs" code={`use anchor_lang::prelude::*;
use crate::state::*;
use crate::errors::SolKeyError;

#[derive(Accounts)]
pub struct UpdatePermissions<'info> {
    #[account(
        seeds = [b"developer", authority.key().as_ref()],
        bump = developer.bump,
        has_one = authority,
    )]
    pub developer: Account<'info, Developer>,

    #[account(
        mut,
        constraint = api_key.developer == developer.key()
            @ SolKeyError::Unauthorized,
        constraint = api_key.status == KeyStatus::Active
            @ SolKeyError::KeyNotActive,
    )]
    pub api_key: Account<'info, ApiKey>,

    pub authority: Signer<'info>,
}

pub fn handler(ctx: Context<UpdatePermissions>, new_permissions: u16) -> Result<()> {
    ctx.accounts.api_key.permissions = new_permissions;
    msg!("Permissions updated: {:016b}", new_permissions);
    Ok(())
}`} />

    <CodeBlock language="rust" title="instructions/revoke_key.rs" code={`use anchor_lang::prelude::*;
use crate::state::*;
use crate::errors::SolKeyError;

#[derive(Accounts)]
pub struct RevokeApiKey<'info> {
    #[account(
        seeds = [b"developer", authority.key().as_ref()],
        bump = developer.bump,
        has_one = authority,
    )]
    pub developer: Account<'info, Developer>,

    #[account(
        mut,
        constraint = api_key.developer == developer.key()
            @ SolKeyError::Unauthorized,
    )]
    pub api_key: Account<'info, ApiKey>,

    pub authority: Signer<'info>,
}

pub fn handler(ctx: Context<RevokeApiKey>) -> Result<()> {
    let key = &mut ctx.accounts.api_key;
    require!(key.status != KeyStatus::Revoked, SolKeyError::AlreadyRevoked);
    key.status = KeyStatus::Revoked;
    Ok(())
}`} />
  </BlueprintSection>
);

export default Section04;
