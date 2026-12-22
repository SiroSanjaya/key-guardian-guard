use crate::errors::SolKeyError;
use crate::state::*;
use anchor_lang::prelude::*;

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
    let api_key = &mut ctx.accounts.api_key;
    let old_permissions = api_key.permissions;
    api_key.permissions = new_permissions;

    emit!(PermissionsUpdated {
        api_key: api_key.key(),
        old_permissions,
        new_permissions,
    });

    msg!(
        "Permissions updated: {:016b} -> {:016b}",
        old_permissions,
        new_permissions
    );
    Ok(())
}
