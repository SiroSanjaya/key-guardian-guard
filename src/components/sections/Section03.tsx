import BlueprintSection from "@/components/BlueprintSection";
import CodeBlock from "@/components/CodeBlock";
import { InfoCard, Badge } from "@/components/BlueprintParts";

const Section03 = () => (
  <BlueprintSection id="pdas" number="03" title="PDA Derivations">
    <p>PDAs are the backbone of this system. Every seed is chosen for <strong>determinism</strong>, <strong>collision avoidance</strong>, and <strong>authority security</strong>.</p>

    <InfoCard title="Developer Account PDA">
      <CodeBlock language="rust" code={`seeds = [b"developer", authority.key().as_ref()]`} />
      <ul className="list-disc list-inside space-y-1 mt-2">
        <li><Badge variant="green">b"developer"</Badge> — Namespace prefix prevents cross-account type collisions</li>
        <li><Badge variant="purple">authority.key()</Badge> — Ensures 1:1 mapping per wallet. No two wallets can share a developer account</li>
        <li><strong>Security:</strong> Only the wallet that derived this PDA can sign instructions against it</li>
      </ul>
    </InfoCard>

    <InfoCard title="API Key Account PDA">
      <CodeBlock language="rust" code={`seeds = [b"api_key", developer.key().as_ref(), &key_index.to_le_bytes()]`} />
      <ul className="list-disc list-inside space-y-1 mt-2">
        <li><Badge variant="green">b"api_key"</Badge> — Distinct namespace from developer accounts</li>
        <li><Badge variant="purple">developer.key()</Badge> — Binds key to specific developer, prevents unauthorized key creation</li>
        <li><Badge variant="green">key_index</Badge> — Sequential u16 counter enables deterministic lookup of all keys for a developer (0..key_count)</li>
        <li><strong>Collision:</strong> Triple-seed ensures uniqueness across all developers and their keys</li>
        <li><strong>Enumeration:</strong> Client can derive all key PDAs by iterating index 0 to key_count-1</li>
      </ul>
    </InfoCard>

    <InfoCard title="Usage Tracker PDA">
      <CodeBlock language="rust" code={`seeds = [b"usage", api_key_account.key().as_ref()]`} />
      <ul className="list-disc list-inside space-y-1 mt-2">
        <li><Badge variant="green">b"usage"</Badge> — Separate namespace for usage data</li>
        <li><Badge variant="purple">api_key_account.key()</Badge> — 1:1 with API key. Cannot create orphaned trackers</li>
        <li><strong>Security:</strong> Usage can only be incremented through the program's <code>track_usage</code> instruction</li>
      </ul>
    </InfoCard>

    <h3 className="font-heading font-semibold text-lg text-foreground mt-6">Derivation Summary</h3>
    <CodeBlock language="text" title="All PDA Seeds" code={`
Account            | Seeds                                          | Bump
───────────────────|────────────────────────────────────────────────|──────
DeveloperAccount   | "developer" + wallet_pubkey                   | stored
ApiKeyAccount      | "api_key" + developer_pda + key_index (u16)   | stored
UsageTracker       | "usage" + api_key_pda                         | stored
    `} />
  </BlueprintSection>
);

export default Section03;
