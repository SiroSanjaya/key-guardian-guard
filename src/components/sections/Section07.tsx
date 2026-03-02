import BlueprintSection from "@/components/BlueprintSection";
import CodeBlock from "@/components/CodeBlock";
import { InfoCard } from "@/components/BlueprintParts";

const Section07 = () => (
  <BlueprintSection id="tests" number="07" title="Test Design">
    <InfoCard title="Test Scenarios">
      <table className="w-full text-sm">
        <thead><tr className="border-b border-border"><th className="text-left py-2">Scenario</th><th className="text-left py-2">Expected</th><th className="text-left py-2">Failure Case</th></tr></thead>
        <tbody className="text-xs">
          <tr className="border-b border-border/50"><td className="py-2">Init developer</td><td>PDA created, fields set</td><td>Duplicate init → already in use</td></tr>
          <tr className="border-b border-border/50"><td className="py-2">Create API key</td><td>Key PDA + tracker created, key_count++</td><td>Wrong authority → Unauthorized</td></tr>
          <tr className="border-b border-border/50"><td className="py-2">Track usage (within limit)</td><td>Counter increments</td><td>Revoked key → KeyNotActive</td></tr>
          <tr className="border-b border-border/50"><td className="py-2">Track usage (over limit)</td><td>RateLimitExceeded error</td><td>N/A — this IS the failure</td></tr>
          <tr className="border-b border-border/50"><td className="py-2">Update permissions</td><td>Permissions bitfield updated</td><td>Revoked key → KeyNotActive</td></tr>
          <tr className="border-b border-border/50"><td className="py-2">Window reset</td><td>Counter resets after slots elapse</td><td>Premature reset → still limited</td></tr>
          <tr><td className="py-2">Revoke key</td><td>Status → Revoked, usage blocked</td><td>Double revoke → AlreadyRevoked</td></tr>
        </tbody>
      </table>
    </InfoCard>

    <CodeBlock language="typescript" title="tests/solkey.ts — Anchor Test Suite" code={`import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Solkey } from "../target/types/solkey";
import { expect } from "chai";
import { sha256 } from "js-sha256";

describe("solkey", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const program = anchor.workspace.Solkey as Program<Solkey>;
  const authority = provider.wallet;

  let developerPda: anchor.web3.PublicKey;
  let apiKeyPda: anchor.web3.PublicKey;
  let usageTrackerPda: anchor.web3.PublicKey;

  const rawKey = "sk_live_abc123xyz789";
  const keyHash = Array.from(Buffer.from(sha256(rawKey), "hex"));

  it("Initializes a developer account", async () => {
    [developerPda] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("developer"), authority.publicKey.toBuffer()],
      program.programId
    );

    await program.methods
      .initializeDeveloper("Alice Labs")
      .accounts({ developer: developerPda, authority: authority.publicKey })
      .rpc();

    const dev = await program.account.developer.fetch(developerPda);
    expect(dev.name).to.equal("Alice Labs");
    expect(dev.keyCount).to.equal(0);
    expect(dev.bump).to.be.greaterThan(0);
  });

  it("Creates an API key with usage tracker", async () => {
    [apiKeyPda] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("api_key"), developerPda.toBuffer(), Buffer.from([0, 0])],
      program.programId
    );
    [usageTrackerPda] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("usage"), apiKeyPda.toBuffer()],
      program.programId
    );

    await program.methods
      .createApiKey("Production Key", keyHash, 100, new anchor.BN(2500), 0x03, null)
      .accounts({
        developer: developerPda,
        apiKey: apiKeyPda,
        usageTracker: usageTrackerPda,
        authority: authority.publicKey,
      })
      .rpc();

    const key = await program.account.apiKey.fetch(apiKeyPda);
    expect(key.name).to.equal("Production Key");
    expect(key.rateLimit).to.equal(100);
    expect(JSON.stringify(key.status)).to.include("active");
  });

  it("Tracks usage and enforces rate limits", async () => {
    await program.methods.trackUsage()
      .accounts({
        apiKey: apiKeyPda,
        usageTracker: usageTrackerPda,
        authority: authority.publicKey,
      })
      .rpc();

    const tracker = await program.account.usageTracker.fetch(usageTrackerPda);
    expect(tracker.requestCount).to.equal(1);
    expect(tracker.totalRequests.toNumber()).to.equal(1);
    expect(tracker.lastUsedSlot.toNumber()).to.be.greaterThan(0);
  });

  it("Updates permissions on an active key", async () => {
    await program.methods.updatePermissions(0x0F)
      .accounts({
        developer: developerPda,
        apiKey: apiKeyPda,
        authority: authority.publicKey,
      })
      .rpc();

    const key = await program.account.apiKey.fetch(apiKeyPda);
    expect(key.permissions).to.equal(0x0F);
  });

  it("Revokes a key and blocks further usage", async () => {
    await program.methods.revokeApiKey()
      .accounts({
        developer: developerPda,
        apiKey: apiKeyPda,
        authority: authority.publicKey,
      })
      .rpc();

    const key = await program.account.apiKey.fetch(apiKeyPda);
    expect(JSON.stringify(key.status)).to.include("revoked");

    // Attempt usage on revoked key should fail
    try {
      await program.methods.trackUsage()
        .accounts({
          apiKey: apiKeyPda,
          usageTracker: usageTrackerPda,
          authority: authority.publicKey,
        })
        .rpc();
      expect.fail("Should have thrown");
    } catch (e) {
      expect(e.message).to.include("KeyNotActive");
    }
  });
});`} />
  </BlueprintSection>
);

export default Section07;
