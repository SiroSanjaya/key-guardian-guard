import BlueprintSection from "@/components/BlueprintSection";
import CodeBlock from "@/components/CodeBlock";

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
solana program show <PROGRAM_ID>`} />

    <h3 className="font-heading font-semibold text-lg text-foreground mt-6">3. Initialize & Test</h3>
    <CodeBlock language="bash" title="Run Tests Against Devnet" code={`# Run full test suite against Devnet
anchor test --provider.cluster devnet

# Or run specific test
anchor test --provider.cluster devnet -- --grep "Creates an API key"`} />

    <h3 className="font-heading font-semibold text-lg text-foreground mt-6">4. Generate Explorer Links</h3>
    <CodeBlock language="bash" title="Devnet Transaction Links" code={`# After any transaction, get the signature and view on explorer:
# https://explorer.solana.com/tx/<TX_SIG>?cluster=devnet

# View program:
# https://explorer.solana.com/address/<PROGRAM_ID>?cluster=devnet

# View specific account (e.g., developer PDA):
# https://explorer.solana.com/address/<PDA_ADDRESS>?cluster=devnet`} />
  </BlueprintSection>
);

export default Section08;
