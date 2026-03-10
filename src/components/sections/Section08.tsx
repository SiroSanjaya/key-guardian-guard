import BlueprintSection from "@/components/BlueprintSection";
import CodeBlock from "@/components/CodeBlock";
import { InfoCard } from "@/components/BlueprintParts";

const PROGRAM_ID = "3ZsEJhkZViMSXiQqYoG6pNzb5o2gKP66iLhxyPbBjuNH";

const Section08 = () => (
  <BlueprintSection id="deploy" number="08" title="Deployment Flow (Devnet)">
    <h3 className="font-heading font-semibold text-lg text-foreground">1. Local Setup</h3>
    <CodeBlock language="bash" title="Prerequisites" code={`# Install Solana CLI + Anchor
sh -c "$(curl -sSfL https://release.anza.xyz/stable/install)"
cargo install --git https://github.com/coral-xyz/anchor anchor-cli
solana --version && anchor --version

# Create project
anchor init solkey && cd solkey

# Configure for Devnet
solana config set --url https://api.devnet.solana.com
solana-keygen new --outfile ~/.config/solana/devnet.json
solana config set --keypair ~/.config/solana/devnet.json
solana airdrop 2`} />

    <h3 className="font-heading font-semibold text-lg text-foreground mt-6">2. Build & Deploy</h3>
    <CodeBlock language="bash" title="Build and Deploy" code={`# Build the program
anchor build

# Get program ID (update declare_id! and Anchor.toml)
solana address -k target/deploy/solkey-keypair.json

# Deploy to Devnet
anchor deploy --provider.cluster devnet

# Verify deployment
solana program show ${PROGRAM_ID}`} />

    <h3 className="font-heading font-semibold text-lg text-foreground mt-6">3. Run Tests & Generate TX Links</h3>
    <CodeBlock language="bash" title="Run Tests Against Devnet" code={`# Run full test suite against Devnet
anchor test --provider.cluster devnet

# Test output logs TX signatures for each instruction:
# Register TX: 5Uj...xyz  → view at explorer.solana.com/tx/5Uj...xyz?cluster=devnet
# Create Key TX: 3Ka...abc
# Track Usage TX: 2Rm...def
# Update Perms TX: 4Wn...ghi
# Revoke TX: 1Ls...jkl

# Or run specific test
anchor test --provider.cluster devnet -- --grep "Creates an API key"`} />

    <h3 className="font-heading font-semibold text-lg text-foreground mt-6">4. Devnet Explorer Links</h3>
    <InfoCard title="🔗 Live Devnet Verification">
      <div className="space-y-3 text-sm">
        <div>
          <span className="text-muted-foreground font-mono text-xs">Program Account</span>
          <a
            href={`https://explorer.solana.com/address/${PROGRAM_ID}?cluster=devnet`}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-primary hover:underline font-mono text-xs break-all mt-1"
          >
            {PROGRAM_ID}
          </a>
        </div>
        <div className="border-t border-border pt-3">
          <span className="text-muted-foreground font-mono text-xs">How to get TX links</span>
          <p className="text-muted-foreground text-xs mt-1">
            Run <code className="text-primary">anchor test --skip-deploy</code> and each test logs its TX signature.
            Paste any signature into:
          </p>
          <code className="text-primary text-xs block mt-1">
            https://explorer.solana.com/tx/&lt;TX_SIG&gt;?cluster=devnet
          </code>
        </div>
        <div className="border-t border-border pt-3">
          <span className="text-muted-foreground font-mono text-xs">Expected Test Output</span>
          <pre className="text-xs text-foreground/80 mt-1 font-mono leading-relaxed">{`solkey
  ✓ Registers a developer          (Register TX: logged)
  ✓ Creates an API key             (Create Key TX: logged)
  ✓ Tracks usage and enforces rate limits  (Track Usage TX: logged)
  ✓ Updates permissions on an active key   (Update Perms TX: logged)
  ✓ Revokes an API key             (Revoke TX: logged)
  ✓ Blocks usage on revoked key    (error case, no TX)

6 passing`}</pre>
        </div>
      </div>
    </InfoCard>
  </BlueprintSection>
);

export default Section08;
