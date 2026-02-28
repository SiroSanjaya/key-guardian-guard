import BlueprintSection from "@/components/BlueprintSection";
import CodeBlock from "@/components/CodeBlock";
import { InfoCard, Badge } from "@/components/BlueprintParts";

const Section02 = () => (
  <BlueprintSection id="accounts" number="02" title="Account Modeling">
    <p>Every entity maps to a Solana account with deterministic PDA addresses. Below is the complete account design.</p>

    <InfoCard title="1. Developer Account">
      <p className="mb-2">Registered developer identity — the root authority for all keys.</p>
      <ul className="list-disc list-inside space-y-1 mb-3">
        <li><Badge variant="green">PDA</Badge> Seeds: <code className="font-mono text-primary">"developer" + wallet_pubkey</code></li>
        <li><strong>Authority:</strong> Developer wallet (signer)</li>
      </ul>
      <table className="w-full text-xs">
        <thead><tr className="border-b border-border"><th className="text-left py-1">Field</th><th className="text-left py-1">Type</th><th className="text-left py-1">Size</th></tr></thead>
        <tbody>
          <tr><td className="py-1 font-mono">authority</td><td>Pubkey</td><td>32</td></tr>
          <tr><td className="py-1 font-mono">name</td><td>String(32)</td><td>36</td></tr>
          <tr><td className="py-1 font-mono">key_count</td><td>u16</td><td>2</td></tr>
          <tr><td className="py-1 font-mono">created_at</td><td>i64</td><td>8</td></tr>
          <tr><td className="py-1 font-mono">bump</td><td>u8</td><td>1</td></tr>
        </tbody>
      </table>
      <p className="mt-2 text-xs text-muted-foreground">Total: 8 (discriminator) + 32 + 36 + 2 + 8 + 1 = <strong>87 bytes</strong></p>
    </InfoCard>

    <InfoCard title="2. API Key Account">
      <p className="mb-2">Individual API key with metadata, status, and usage config.</p>
      <ul className="list-disc list-inside space-y-1 mb-3">
        <li><Badge variant="green">PDA</Badge> Seeds: <code className="font-mono text-primary">"api_key" + developer_pubkey + key_index.to_le_bytes()</code></li>
        <li><strong>Authority:</strong> Developer Account PDA</li>
      </ul>
      <table className="w-full text-xs">
        <thead><tr className="border-b border-border"><th className="text-left py-1">Field</th><th className="text-left py-1">Type</th><th className="text-left py-1">Size</th></tr></thead>
        <tbody>
          <tr><td className="py-1 font-mono">developer</td><td>Pubkey</td><td>32</td></tr>
          <tr><td className="py-1 font-mono">key_hash</td><td>[u8; 32]</td><td>32</td></tr>
          <tr><td className="py-1 font-mono">name</td><td>String(32)</td><td>36</td></tr>
          <tr><td className="py-1 font-mono">status</td><td>KeyStatus (enum)</td><td>1</td></tr>
          <tr><td className="py-1 font-mono">permissions</td><td>u16 (bitfield)</td><td>2</td></tr>
          <tr><td className="py-1 font-mono">rate_limit</td><td>u32</td><td>4</td></tr>
          <tr><td className="py-1 font-mono">rate_window_slots</td><td>u64</td><td>8</td></tr>
          <tr><td className="py-1 font-mono">created_at</td><td>i64</td><td>8</td></tr>
          <tr><td className="py-1 font-mono">expires_at</td><td>Option&lt;i64&gt;</td><td>9</td></tr>
          <tr><td className="py-1 font-mono">key_index</td><td>u16</td><td>2</td></tr>
          <tr><td className="py-1 font-mono">bump</td><td>u8</td><td>1</td></tr>
        </tbody>
      </table>
      <p className="mt-2 text-xs text-muted-foreground">Total: 8 + 32 + 32 + 36 + 1 + 2 + 4 + 8 + 8 + 9 + 2 + 1 = <strong>143 bytes</strong></p>
    </InfoCard>

    <InfoCard title="3. Usage Tracker Account">
      <p className="mb-2">Sliding window rate limiter per key — resets each window.</p>
      <ul className="list-disc list-inside space-y-1 mb-3">
        <li><Badge variant="green">PDA</Badge> Seeds: <code className="font-mono text-primary">"usage" + api_key_pda</code></li>
      </ul>
      <table className="w-full text-xs">
        <thead><tr className="border-b border-border"><th className="text-left py-1">Field</th><th className="text-left py-1">Type</th><th className="text-left py-1">Size</th></tr></thead>
        <tbody>
          <tr><td className="py-1 font-mono">api_key</td><td>Pubkey</td><td>32</td></tr>
          <tr><td className="py-1 font-mono">request_count</td><td>u32</td><td>4</td></tr>
          <tr><td className="py-1 font-mono">window_start_slot</td><td>u64</td><td>8</td></tr>
          <tr><td className="py-1 font-mono">total_requests</td><td>u64</td><td>8</td></tr>
          <tr><td className="py-1 font-mono">last_used_slot</td><td>u64</td><td>8</td></tr>
          <tr><td className="py-1 font-mono">bump</td><td>u8</td><td>1</td></tr>
        </tbody>
      </table>
      <p className="mt-2 text-xs text-muted-foreground">Total: 8 + 32 + 4 + 8 + 8 + 8 + 1 = <strong>69 bytes</strong></p>
    </InfoCard>

    <h3 className="font-heading font-semibold text-lg text-foreground mt-6">Ownership Graph</h3>
    <CodeBlock language="text" title="Account Relationships" code={`
Wallet (Signer)
  └── Developer Account (PDA)
        ├── API Key Account #0 (PDA)
        │     └── Usage Tracker (PDA)
        ├── API Key Account #1 (PDA)
        │     └── Usage Tracker (PDA)
        └── API Key Account #N ...
    `} />
  </BlueprintSection>
);

export default Section02;
