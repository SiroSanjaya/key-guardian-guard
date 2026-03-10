/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/solkey.json`.
 */
export type Solkey = {
  "address": "3ZsEJhkZViMSXiQqYoG6pNzb5o2gKP66iLhxyPbBjuNH",
  "metadata": {
    "name": "solkey",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "On-chain API Key Management System for Solana"
  },
  "instructions": [
    {
      "name": "closeApiKey",
      "docs": [
        "Close a revoked API key and reclaim rent"
      ],
      "discriminator": [
        23,
        150,
        32,
        107,
        194,
        98,
        36,
        209
      ],
      "accounts": [
        {
          "name": "developer",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  118,
                  101,
                  108,
                  111,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "authority"
              }
            ]
          }
        },
        {
          "name": "apiKey",
          "writable": true,
          "relations": [
            "usageTracker"
          ]
        },
        {
          "name": "usageTracker",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  97,
                  103,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "apiKey"
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true,
          "relations": [
            "developer"
          ]
        }
      ],
      "args": []
    },
    {
      "name": "createApiKey",
      "docs": [
        "Create a new API key with permissions and rate limits"
      ],
      "discriminator": [
        239,
        195,
        250,
        230,
        153,
        63,
        174,
        174
      ],
      "accounts": [
        {
          "name": "developer",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  118,
                  101,
                  108,
                  111,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "authority"
              }
            ]
          }
        },
        {
          "name": "apiKey",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  112,
                  105,
                  95,
                  107,
                  101,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "developer"
              },
              {
                "kind": "account",
                "path": "developer.key_count",
                "account": "developer"
              }
            ]
          }
        },
        {
          "name": "usageTracker",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  97,
                  103,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "apiKey"
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true,
          "relations": [
            "developer"
          ]
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "keyHash",
          "type": {
            "array": [
              "u8",
              32
            ]
          }
        },
        {
          "name": "rateLimit",
          "type": "u32"
        },
        {
          "name": "rateWindowSlots",
          "type": "u64"
        },
        {
          "name": "permissions",
          "type": "u16"
        },
        {
          "name": "expiresAt",
          "type": {
            "option": "i64"
          }
        }
      ]
    },
    {
      "name": "initializeDeveloper",
      "docs": [
        "Register a new developer account (PDA)"
      ],
      "discriminator": [
        222,
        26,
        93,
        220,
        36,
        178,
        243,
        118
      ],
      "accounts": [
        {
          "name": "developer",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  118,
                  101,
                  108,
                  111,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "authority"
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "name",
          "type": "string"
        }
      ]
    },
    {
      "name": "revokeApiKey",
      "docs": [
        "Revoke an API key permanently"
      ],
      "discriminator": [
        243,
        12,
        2,
        136,
        215,
        55,
        213,
        183
      ],
      "accounts": [
        {
          "name": "developer",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  118,
                  101,
                  108,
                  111,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "authority"
              }
            ]
          }
        },
        {
          "name": "apiKey",
          "writable": true
        },
        {
          "name": "authority",
          "signer": true,
          "relations": [
            "developer"
          ]
        }
      ],
      "args": []
    },
    {
      "name": "trackUsage",
      "docs": [
        "Track API usage and enforce rate limits"
      ],
      "discriminator": [
        51,
        9,
        214,
        2,
        154,
        176,
        79,
        148
      ],
      "accounts": [
        {
          "name": "apiKey",
          "relations": [
            "usageTracker"
          ]
        },
        {
          "name": "usageTracker",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  97,
                  103,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "apiKey"
              }
            ]
          }
        },
        {
          "name": "authority",
          "signer": true
        }
      ],
      "args": []
    },
    {
      "name": "updatePermissions",
      "docs": [
        "Update permission flags on an active API key"
      ],
      "discriminator": [
        190,
        35,
        201,
        204,
        193,
        197,
        109,
        69
      ],
      "accounts": [
        {
          "name": "developer",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  118,
                  101,
                  108,
                  111,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "authority"
              }
            ]
          }
        },
        {
          "name": "apiKey",
          "writable": true
        },
        {
          "name": "authority",
          "signer": true,
          "relations": [
            "developer"
          ]
        }
      ],
      "args": [
        {
          "name": "newPermissions",
          "type": "u16"
        }
      ]
    }
  ],
  "accounts": [
    {
      "name": "apiKey",
      "discriminator": [
        145,
        206,
        208,
        16,
        27,
        179,
        228,
        163
      ]
    },
    {
      "name": "developer",
      "discriminator": [
        114,
        120,
        215,
        201,
        25,
        169,
        43,
        173
      ]
    },
    {
      "name": "usageTracker",
      "discriminator": [
        49,
        121,
        145,
        232,
        205,
        60,
        233,
        187
      ]
    }
  ],
  "events": [
    {
      "name": "apiKeyClosed",
      "discriminator": [
        238,
        126,
        190,
        173,
        178,
        191,
        184,
        238
      ]
    },
    {
      "name": "apiKeyCreated",
      "discriminator": [
        64,
        2,
        19,
        158,
        93,
        200,
        123,
        42
      ]
    },
    {
      "name": "apiKeyRevoked",
      "discriminator": [
        91,
        214,
        0,
        145,
        95,
        139,
        234,
        194
      ]
    },
    {
      "name": "developerRegistered",
      "discriminator": [
        134,
        157,
        231,
        37,
        127,
        89,
        67,
        109
      ]
    },
    {
      "name": "permissionsUpdated",
      "discriminator": [
        55,
        108,
        73,
        30,
        34,
        215,
        188,
        1
      ]
    },
    {
      "name": "usageTracked",
      "discriminator": [
        194,
        151,
        217,
        132,
        147,
        20,
        70,
        213
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "keyNotActive",
      "msg": "API key is not in Active status"
    },
    {
      "code": 6001,
      "name": "rateLimitExceeded",
      "msg": "Rate limit exceeded for current window"
    },
    {
      "code": 6002,
      "name": "keyExpired",
      "msg": "API key has expired"
    },
    {
      "code": 6003,
      "name": "unauthorized",
      "msg": "Unauthorized: signer does not own this key"
    },
    {
      "code": 6004,
      "name": "alreadyRevoked",
      "msg": "API key is already revoked"
    },
    {
      "code": 6005,
      "name": "nameTooLong",
      "msg": "Name exceeds 32 characters"
    },
    {
      "code": 6006,
      "name": "invalidPermissions",
      "msg": "Invalid permission flags"
    },
    {
      "code": 6007,
      "name": "invalidRateLimit",
      "msg": "Rate limit must be greater than 0"
    },
    {
      "code": 6008,
      "name": "invalidWindow",
      "msg": "Rate window must be greater than 0"
    }
  ],
  "types": [
    {
      "name": "apiKey",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "developer",
            "type": "pubkey"
          },
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "keyHash",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "permissions",
            "type": "u16"
          },
          {
            "name": "rateLimit",
            "type": "u32"
          },
          {
            "name": "rateWindowSlots",
            "type": "u64"
          },
          {
            "name": "expiresAt",
            "type": {
              "option": "i64"
            }
          },
          {
            "name": "status",
            "type": {
              "defined": {
                "name": "keyStatus"
              }
            }
          },
          {
            "name": "createdAt",
            "type": "i64"
          },
          {
            "name": "keyIndex",
            "type": "u16"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "apiKeyClosed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "apiKey",
            "type": "pubkey"
          },
          {
            "name": "developer",
            "type": "pubkey"
          },
          {
            "name": "rentReclaimed",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "apiKeyCreated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "apiKey",
            "type": "pubkey"
          },
          {
            "name": "developer",
            "type": "pubkey"
          },
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "permissions",
            "type": "u16"
          },
          {
            "name": "rateLimit",
            "type": "u32"
          },
          {
            "name": "keyIndex",
            "type": "u16"
          }
        ]
      }
    },
    {
      "name": "apiKeyRevoked",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "apiKey",
            "type": "pubkey"
          },
          {
            "name": "developer",
            "type": "pubkey"
          },
          {
            "name": "name",
            "type": "string"
          }
        ]
      }
    },
    {
      "name": "developer",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "keyCount",
            "type": "u16"
          },
          {
            "name": "createdAt",
            "type": "i64"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "developerRegistered",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "developer",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "name",
            "type": "string"
          }
        ]
      }
    },
    {
      "name": "keyStatus",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "active"
          },
          {
            "name": "suspended"
          },
          {
            "name": "revoked"
          },
          {
            "name": "expired"
          }
        ]
      }
    },
    {
      "name": "permissionsUpdated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "apiKey",
            "type": "pubkey"
          },
          {
            "name": "oldPermissions",
            "type": "u16"
          },
          {
            "name": "newPermissions",
            "type": "u16"
          }
        ]
      }
    },
    {
      "name": "usageTracked",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "apiKey",
            "type": "pubkey"
          },
          {
            "name": "requestCount",
            "type": "u32"
          },
          {
            "name": "totalRequests",
            "type": "u64"
          },
          {
            "name": "slot",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "usageTracker",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "apiKey",
            "type": "pubkey"
          },
          {
            "name": "requestCount",
            "type": "u32"
          },
          {
            "name": "windowStartSlot",
            "type": "u64"
          },
          {
            "name": "totalRequests",
            "type": "u64"
          },
          {
            "name": "lastUsedSlot",
            "type": "u64"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      }
    }
  ]
};
