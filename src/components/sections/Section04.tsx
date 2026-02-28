import BlueprintSection from "@/components/BlueprintSection";
import CodeBlock from "@/components/CodeBlock";

const Section04 = () => (
  <BlueprintSection id="program" number="04" title="Anchor Program Design">
    <p>Complete Anchor program skeleton with all instructions, context structs, and validation logic.</p>

    <CodeBlock language="rust" title="lib.rs — Program Module" code={`use anchor_lang::prelude::*;

declare_id!("SoLKeyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX");

pub mod state;
pub mod instructions;
pub mod errors;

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
use crate::state::DeveloperAccount;

#[derive(Accounts)]
pub struct InitializeDeveloper<'info> {
    #[account(
        init,
        payer = authority,
        space = DeveloperAccount::SIZE,
        seeds = [b"developer", authority.key().as_ref()],
        bump,
    )]
    pub developer: Account<'info, DeveloperAccount>,

    #[account(mut)]
    pub authority: Signer<'info>,

    pub system_program: Program<'info, System>,
}

pub fn handler(ctx: Context<InitializeDeveloper>, name: String) -> Result<()> {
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

#[derive(Accounts)]
#[instruction(name: String, key_hash: [u8; 32])]
pub struct CreateApiKey<'info> {
    #[account(
        mut,
        seeds = [b"developer", authority.key().as_ref()],
        bump = developer.bump,
        has_one = authority,
    )]
    pub developer: Account<'info, DeveloperAccount>,

    #[account(
        init,
        payer = authority,
        space = ApiKeyAccount::SIZE,
        seeds = [
            b"api_key",
            developer.key().as_ref(),
            &developer.key_count.to_le_bytes(),
        ],
        bump,
    )]
    pub api_key: Account<'info, ApiKeyAccount>,

    #[account(
        init,
        payer = authority,
        space = UsageTracker::SIZE,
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
    let key = &mut ctx.accounts.api_key;
    key.developer = ctx.accounts.developer.key();
    key.key_hash = key_hash;
    key.name = name;
    key.status = KeyStatus::Active;
    key.permissions = permissions;
    key.rate_limit = rate_limit;
    key.rate_window_slots = rate_window_slots;
    key.created_at = Clock::get()?.unix_timestamp;
    key.expires_at = expires_at;
    key.key_index = ctx.accounts.developer.key_count;
    key.bump = ctx.bumps.api_key;

    // Init usage tracker
    let tracker = &mut ctx.accounts.usage_tracker;
    tracker.api_key = key.key();
    tracker.request_count = 0;
    tracker.window_start_slot = Clock::get()?.slot;
    tracker.total_requests = 0;
    tracker.last_used_slot = 0;
    tracker.bump = ctx.bumps.usage_tracker;

    // Increment developer key count
    ctx.accounts.developer.key_count += 1;
    Ok(())
}`} />

    <CodeBlock language="rust" title="instructions/track_usage.rs" code={`use anchor_lang::prelude::*;
use crate::state::*;
use crate::errors::SolKeyError;

#[derive(Accounts)]
pub struct TrackUsage<'info> {
    #[account(
        seeds = [b"api_key", api_key.developer.as_ref(),
                 &api_key.key_index.to_le_bytes()],
        bump = api_key.bump,
        constraint = api_key.status == KeyStatus::Active
            @ SolKeyError::KeyNotActive,
    )]
    pub api_key: Account<'info, ApiKeyAccount>,

    #[account(
        mut,
        seeds = [b"usage", api_key.key().as_ref()],
        bump = usage_tracker.bump,
    )]
    pub usage_tracker: Account<'info, UsageTracker>,
}

pub fn handler(ctx: Context<TrackUsage>) -> Result<()> {
    let tracker = &mut ctx.accounts.usage_tracker;
    let key = &ctx.accounts.api_key;
    let current_slot = Clock::get()?.slot;

    // Check expiry
    if let Some(exp) = key.expires_at {
        require!(
            Clock::get()?.unix_timestamp < exp,
            SolKeyError::KeyExpired
        );
    }

    // Reset window if elapsed
    if current_slot >= tracker.window_start_slot + key.rate_window_slots {
        tracker.request_count = 0;
        tracker.window_start_slot = current_slot;
    }

    // Enforce rate limit
    require!(
        tracker.request_count < key.rate_limit,
        SolKeyError::RateLimitExceeded
    );

    tracker.request_count += 1;
    tracker.total_requests += 1;
    tracker.last_used_slot = current_slot;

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
    pub developer: Account<'info, DeveloperAccount>,

    #[account(
        mut,
        seeds = [b"api_key", developer.key().as_ref(),
                 &api_key.key_index.to_le_bytes()],
        bump = api_key.bump,
        constraint = api_key.developer == developer.key()
            @ SolKeyError::Unauthorized,
    )]
    pub api_key: Account<'info, ApiKeyAccount>,

    pub authority: Signer<'info>,
}

pub fn handler(ctx: Context<RevokeApiKey>) -> Result<()> {
    let key = &mut ctx.accounts.api_key;
    require!(
        key.status != KeyStatus::Revoked,
        SolKeyError::AlreadyRevoked
    );
    key.status = KeyStatus::Revoked;
    Ok(())
}`} />
  </BlueprintSection>
);

export default Section04;
