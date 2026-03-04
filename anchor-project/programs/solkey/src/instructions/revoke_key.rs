use anchor_lang::prelude::*;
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
    let api_key = &mut ctx.accounts.api_key;
    require!(
        api_key.status != KeyStatus::Revoked,
        SolKeyError::AlreadyRevoked
    );
    api_key.status = KeyStatus::Revoked;

    emit!(ApiKeyRevoked {
        api_key: api_key.key(),
        developer: ctx.accounts.developer.key(),
        name: api_key.name.clone(),
    });

    msg!("API Key revoked: {}", api_key.name);
    Ok(())
}
