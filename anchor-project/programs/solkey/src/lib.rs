use anchor_lang::prelude::*;

declare_id!("J5rjjxVQnWgPyt7t7QHKZcbe5fKzirjpZksHpspiHGBM");

pub mod errors;
pub mod instructions;
pub mod state;

use instructions::*;

#[program]
pub mod solkey {
    use super::*;

    /// Register a new developer account (PDA)
    pub fn initialize_developer(ctx: Context<InitializeDeveloper>, name: String) -> Result<()> {
        instructions::init_developer::handler(ctx, name)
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
        instructions::create_key::handler(
            ctx,
            name,
            key_hash,
            rate_limit,
            rate_window_slots,
            permissions,
            expires_at,
        )
    }

    /// Track API usage and enforce rate limits
    pub fn track_usage(ctx: Context<TrackUsage>) -> Result<()> {
        instructions::track_usage::handler(ctx)
    }

    /// Update permission flags on an active API key
    pub fn update_permissions(ctx: Context<UpdatePermissions>, new_permissions: u16) -> Result<()> {
        instructions::update_perms::handler(ctx, new_permissions)
    }

    /// Revoke an API key permanently
    pub fn revoke_api_key(ctx: Context<RevokeApiKey>) -> Result<()> {
        instructions::revoke_key::handler(ctx)
    }

    /// Close a revoked API key and reclaim rent
    pub fn close_api_key(ctx: Context<CloseApiKey>) -> Result<()> {
        instructions::close_key::handler(ctx)
    }
}
