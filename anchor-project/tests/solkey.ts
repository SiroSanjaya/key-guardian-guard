import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Solkey } from "../target/types/solkey";
import { expect } from "chai";
import { createHash } from "crypto";

describe("solkey", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.Solkey as Program<Solkey>;
  const authority = provider.wallet;

  it("Registers a developer", async () => {
    const [developerPda] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("developer"), authority.publicKey.toBuffer()],
      program.programId
    );

    const tx = await program.methods
      .initializeDeveloper("TestDev")
      .accounts({
        developer: developerPda,
        authority: authority.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .rpc();

    console.log("Register TX:", tx);

    const dev = await program.account.developer.fetch(developerPda);
    expect(dev.name).to.equal("TestDev");
    expect(dev.keyCount).to.equal(0);
  });

  it("Creates an API key", async () => {
    const [developerPda] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("developer"), authority.publicKey.toBuffer()],
      program.programId
    );

    const keyIndexBuf = Buffer.alloc(2);
    keyIndexBuf.writeUInt16LE(0, 0);

    const [apiKeyPda] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("api_key"), developerPda.toBuffer(), keyIndexBuf],
      program.programId
    );

    const [usagePda] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("usage"), apiKeyPda.toBuffer()],
      program.programId
    );

    const rawKey = "test-api-key-12345";
    const keyHash = Array.from(
      createHash("sha256").update(rawKey).digest()
    );

    const tx = await program.methods
      .createApiKey(
        "prod-key",
        keyHash,
        100,          // rate limit
        new anchor.BN(150), // window slots
        0b0000_0011,  // READ | WRITE
        null          // no expiration
      )
      .accounts({
        developer: developerPda,
        apiKey: apiKeyPda,
        usageTracker: usagePda,
        authority: authority.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .rpc();

    console.log("Create Key TX:", tx);

    const key = await program.account.apiKey.fetch(apiKeyPda);
    expect(key.name).to.equal("prod-key");
    expect(key.rateLimit).to.equal(100);
    expect(key.isRevoked).to.equal(false);
  });

  it("Tracks usage and enforces rate limits", async () => {
    const [developerPda] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("developer"), authority.publicKey.toBuffer()],
      program.programId
    );

    const keyIndexBuf = Buffer.alloc(2);
    keyIndexBuf.writeUInt16LE(0, 0);

    const [apiKeyPda] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("api_key"), developerPda.toBuffer(), keyIndexBuf],
      program.programId
    );

    const [usagePda] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("usage"), apiKeyPda.toBuffer()],
      program.programId
    );

    const tx = await program.methods
      .trackUsage()
      .accounts({
        apiKey: apiKeyPda,
        usageTracker: usagePda,
        authority: authority.publicKey,
      })
      .rpc();

    console.log("Track Usage TX:", tx);

    const usage = await program.account.usageTracker.fetch(usagePda);
    expect(usage.requestCount).to.equal(1);
    expect(usage.totalRequests.toNumber()).to.equal(1);
  });

  it("Revokes an API key", async () => {
    const [developerPda] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("developer"), authority.publicKey.toBuffer()],
      program.programId
    );

    const keyIndexBuf = Buffer.alloc(2);
    keyIndexBuf.writeUInt16LE(0, 0);

    const [apiKeyPda] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("api_key"), developerPda.toBuffer(), keyIndexBuf],
      program.programId
    );

    const tx = await program.methods
      .revokeApiKey()
      .accounts({
        developer: developerPda,
        apiKey: apiKeyPda,
        authority: authority.publicKey,
      })
      .rpc();

    console.log("Revoke TX:", tx);

    const key = await program.account.apiKey.fetch(apiKeyPda);
    expect(key.isRevoked).to.equal(true);
  });
});
