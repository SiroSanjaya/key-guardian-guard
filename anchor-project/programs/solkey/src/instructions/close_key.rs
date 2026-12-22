use crate::errors::SolKeyError;
use crate::state::*;
use anchor_lang::prelude::*;

#[derive(Accounts)]
pub struct CloseApiKey<'info> {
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
        constraint = api_key.status == KeyStatus::Revoked
            @ SolKeyError::KeyNotActive,
        close = authority,
    )]
    pub api_key: Account<'info, ApiKey>,

    #[account(
        mut,
        seeds = [b"usage", api_key.key().as_ref()],
        bump = usage_tracker.bump,
        has_one = api_key,
        close = authority,
    )]
    pub usage_tracker: Account<'info, UsageTracker>,

    #[account(mut)]
    pub authority: Signer<'info>,
}

pub fn handler(ctx: Context<CloseApiKey>) -> Result<()> {
    let rent_reclaimed = ctx.accounts.api_key.to_account_info().lamports()
        + ctx.accounts.usage_tracker.to_account_info().lamports();

    emit!(ApiKeyClosed {
        api_key: ctx.accounts.api_key.key(),
        developer: ctx.accounts.developer.key(),
        rent_reclaimed,
    });

    msg!(
        "API Key closed: {} — {} lamports reclaimed",
        ctx.accounts.api_key.name,
        rent_reclaimed
    );
    Ok(())
}
