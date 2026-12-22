use crate::errors::SolKeyError;
use crate::state::{Developer, DeveloperRegistered};
use anchor_lang::prelude::*;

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
    dev.name = name.clone();
    dev.key_count = 0;
    dev.created_at = Clock::get()?.unix_timestamp;
    dev.bump = ctx.bumps.developer;

    emit!(DeveloperRegistered {
        developer: dev.key(),
        authority: ctx.accounts.authority.key(),
        name,
    });

    msg!("Developer registered: {}", dev.name);
    Ok(())
}
