import BlueprintSection from "@/components/BlueprintSection";
import CodeBlock from "@/components/CodeBlock";
import { InfoCard, Diagram } from "@/components/BlueprintParts";

const Section01 = () => (
  <BlueprintSection id="overview" number="01" title="System Architecture Overview">
    <h3 className="font-heading font-semibold text-xl text-foreground">Web2 API Key Authentication</h3>
    <p>Traditional API key management relies on centralized backend services:</p>
    <InfoCard title="Web2 Flow">
      <ul className="list-disc list-inside space-y-1">
        <li><strong>Key Storage:</strong> Hashed keys in PostgreSQL/Redis with associated metadata</li>
        <li><strong>Auth Flow:</strong> Client sends key in header → middleware validates against DB → grants/denies access</li>
        <li><strong>Rate Limiting:</strong> Redis-based sliding window counters (e.g., 100 req/min per key)</li>
        <li><strong>Permissions:</strong> JSON scopes stored alongside key (read, write, admin)</li>
        <li><strong>Revocation:</strong> Soft-delete or status flag update in database</li>
      </ul>
    </InfoCard>

    <h3 className="font-heading font-semibold text-xl text-foreground mt-8">Solana Redesign</h3>
    <InfoCard title="On-Chain Paradigm Shift">
      <ul className="list-disc list-inside space-y-1">
        <li><strong>Account Model → Database Tables:</strong> Each API key is a PDA-derived account storing all metadata on-chain</li>
        <li><strong>Stateless Execution:</strong> Programs are pure functions — state lives in accounts, logic in instructions</li>
        <li><strong>State Machine:</strong> Key status transitions enforced by program logic, not application code</li>
        <li><strong>Verifiability:</strong> All operations auditable via on-chain transaction history</li>
      </ul>
    </InfoCard>

    <h3 className="font-heading font-semibold text-xl text-foreground mt-8">Lifecycle State Machine</h3>
    <Diagram>
      <pre className="text-left inline-block">{`
  ┌──────────┐     ┌──────────┐     ┌───────────────┐     ┌────────────┐     ┌─────────┐
  │ CREATE   │────▶│ ACTIVE   │────▶│ USAGE TRACK   │────▶│ RATE LIMIT │────▶│ REVOKED │
  │          │     │          │     │               │     │ (cooldown) │     │         │
  └──────────┘     └──────────┘     └───────────────┘     └────────────┘     └─────────┘
       │                │                   │                    │
       │                │                   ▼                    │
       │                │            ┌─────────────┐             │
       │                └───────────▶│  ACTIVE     │◀────────────┘
       │                             │  (reset)    │   (after cooldown)
       │                             └─────────────┘
       │
       ▼
  On-chain PDA created with initial config
      `}</pre>
    </Diagram>

    <p>Each state transition is an Anchor instruction that atomically updates the API key account. Rate limits use <strong>slot-based</strong> windowing (Solana slots ≈ 400ms), providing trustless, on-chain enforcement without oracles.</p>
  </BlueprintSection>
);

export default Section01;
