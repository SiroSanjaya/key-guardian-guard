import BlueprintSection from "@/components/BlueprintSection";
import CodeBlock from "@/components/CodeBlock";
import { InfoCard } from "@/components/BlueprintParts";

const Section09 = () => (
  <BlueprintSection id="client" number="09" title="Client UX Design">
    <InfoCard title="CLI Interaction Flow">
      <ol className="list-decimal list-inside space-y-2 text-sm">
        <li><strong>Register:</strong> <code>solkey register --name "My App"</code> → Creates developer PDA</li>
        <li><strong>Generate Key:</strong> <code>solkey create-key --name "prod" --rate-limit 1000 --window 60s --perms read,write</code></li>
        <li><strong>List Keys:</strong> <code>solkey list-keys</code> → Shows all keys with status, usage stats</li>
        <li><strong>Use Key:</strong> <code>solkey use --key-index 0</code> → Calls track_usage instruction</li>
        <li><strong>Revoke:</strong> <code>solkey revoke --key-index 0</code> → Permanently disables key</li>
      </ol>
    </InfoCard>

    <h3 className="font-heading font-semibold text-lg text-foreground mt-6">Web2 Backend Integration Pattern</h3>
    <p>A traditional backend validates API keys by calling the Solana program:</p>
    <CodeBlock language="typescript" title="Middleware — solana-key-validator.ts" code={`import { Connection, PublicKey } from "@solana/web3.js";
import { Program, AnchorProvider } from "@coral-xyz/anchor";
import { sha256 } from "js-sha256";

const PROGRAM_ID = new PublicKey("SoLKey...");
const connection = new Connection("https://api.devnet.solana.com");

export async function validateApiKey(
  rawKey: string,
  developerPubkey: PublicKey,
  keyIndex: number
): Promise<{ valid: boolean; permissions: number }> {
  const keyHash = sha256(rawKey);

  // Derive PDAs
  const [developerPda] = PublicKey.findProgramAddressSync(
    [Buffer.from("developer"), developerPubkey.toBuffer()],
    PROGRAM_ID
  );
  const [apiKeyPda] = PublicKey.findProgramAddressSync(
    [Buffer.from("api_key"), developerPda.toBuffer(),
     Buffer.from(new Uint16Array([keyIndex]).buffer)],
    PROGRAM_ID
  );

  // Fetch on-chain state
  const accountInfo = await connection.getAccountInfo(apiKeyPda);
  if (!accountInfo) return { valid: false, permissions: 0 };

  // Deserialize and validate
  const program = /* ... anchor program instance ... */;
  const keyAccount = await program.account.apiKeyAccount.fetch(apiKeyPda);

  const hashMatch = Buffer.from(keyAccount.keyHash)
    .equals(Buffer.from(keyHash, "hex"));
  const isActive = JSON.stringify(keyAccount.status).includes("active");

  return {
    valid: hashMatch && isActive,
    permissions: keyAccount.permissions,
  };
}

// Express middleware example:
app.use(async (req, res, next) => {
  const apiKey = req.headers["x-api-key"];
  const devKey = req.headers["x-developer-key"];

  const result = await validateApiKey(apiKey, new PublicKey(devKey), 0);
  if (!result.valid) return res.status(401).json({ error: "Invalid key" });

  // Also call track_usage instruction to enforce rate limits on-chain
  await trackUsageOnChain(apiKeyPda, usageTrackerPda);

  req.permissions = result.permissions;
  next();
});`} />

    <InfoCard title="Developer Usage Pattern">
      <ol className="list-decimal list-inside space-y-1 text-sm">
        <li>Developer registers once on-chain (pays ~0.001 SOL rent)</li>
        <li>Creates API keys with specific rate limits and permissions</li>
        <li>Distributes raw key to consumers (stored off-chain, hash stored on-chain)</li>
        <li>Backend middleware validates key + tracks usage via Solana RPC</li>
        <li>Developer monitors usage via on-chain account reads (no dashboard needed)</li>
        <li>Revokes compromised keys instantly — takes effect next validation</li>
      </ol>
    </InfoCard>
  </BlueprintSection>
);

export default Section09;
