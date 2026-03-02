use anchor_lang::prelude::*;

#[error_code]
pub enum SolKeyError {
    #[msg("API key is not in Active status")]
    KeyNotActive,

    #[msg("Rate limit exceeded for current window")]
    RateLimitExceeded,

    #[msg("API key has expired")]
    KeyExpired,

    #[msg("Unauthorized: signer does not own this key")]
    Unauthorized,

    #[msg("API key is already revoked")]
    AlreadyRevoked,

    #[msg("Name exceeds 32 characters")]
    NameTooLong,

    #[msg("Invalid permission flags")]
    InvalidPermissions,

    #[msg("Rate limit must be greater than 0")]
    InvalidRateLimit,

    #[msg("Rate window must be greater than 0")]
    InvalidWindow,
}
