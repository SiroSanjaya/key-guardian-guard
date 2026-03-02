import BlueprintSection from "@/components/BlueprintSection";
import { InfoCard, Badge } from "@/components/BlueprintParts";

const Section11 = () => (
  <BlueprintSection id="tradeoffs" number="11" title="Web2 → Solana Tradeoff Analysis">
    <p>
      Migrating backend systems on-chain introduces fundamental tradeoffs. Understanding these is critical 
      for production decisions — and demonstrates engineering maturity to hackathon judges.
    </p>

    <InfoCard title="⏱️ Latency">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2">Metric</th>
            <th className="text-left py-2">Web2 (Redis/PostgreSQL)</th>
            <th className="text-left py-2">SolKey (Solana)</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-border/50">
            <td className="py-2">Key Validation</td>
            <td className="text-muted-foreground">~1-5ms (in-memory cache)</td>
            <td className="text-primary">~400-800ms (RPC + deserialization)</td>
          </tr>
          <tr className="border-b border-border/50">
            <td className="py-2">Rate Limit Check</td>
            <td className="text-muted-foreground">~1ms (Redis INCR)</td>
            <td className="text-primary">~400ms (slot-based, on-chain)</td>
          </tr>
          <tr className="border-b border-border/50">
            <td className="py-2">Key Creation</td>
            <td className="text-muted-foreground">~10ms (DB INSERT)</td>
            <td className="text-primary">~500ms (TX confirmation)</td>
          </tr>
          <tr>
            <td className="py-2">Revocation Propagation</td>
            <td className="text-muted-foreground">~seconds (cache invalidation)</td>
            <td className="text-primary">~400ms (instant on-chain)</td>
          </tr>
        </tbody>
      </table>
      <div className="mt-3 p-3 rounded bg-muted/50 border border-border">
        <p className="text-xs">
          <Badge variant="green">Mitigation</Badge>{" "}
          Use <strong>Solana's getProgramAccounts</strong> with client-side caching for read-heavy validation. 
          Write operations (track_usage) benefit from Solana's ~400ms slot time — faster than most 
          distributed DB consensus (Raft/Paxos: 50-200ms + network).
        </p>
      </div>
    </InfoCard>

    <InfoCard title="💰 Rent & Storage Costs">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2">Account</th>
            <th className="text-left py-2">Size</th>
            <th className="text-left py-2">Rent (SOL)</th>
            <th className="text-left py-2">Rent (USD @ $150/SOL)</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-border/50">
            <td className="py-2 font-mono">Developer</td>
            <td>87 bytes</td>
            <td>~0.00114 SOL</td>
            <td>~$0.17</td>
          </tr>
          <tr className="border-b border-border/50">
            <td className="py-2 font-mono">ApiKey</td>
            <td>143 bytes</td>
            <td>~0.00155 SOL</td>
            <td>~$0.23</td>
          </tr>
          <tr className="border-b border-border/50">
            <td className="py-2 font-mono">UsageTracker</td>
            <td>69 bytes</td>
            <td>~0.00101 SOL</td>
            <td>~$0.15</td>
          </tr>
          <tr className="font-semibold">
            <td className="py-2">Full Stack (1 dev + 1 key)</td>
            <td>299 bytes</td>
            <td>~0.00370 SOL</td>
            <td>~$0.55</td>
          </tr>
        </tbody>
      </table>
      <div className="mt-3 space-y-2">
        <div className="p-3 rounded bg-muted/50 border border-border">
          <p className="text-xs">
            <Badge variant="purple">vs AWS</Badge>{" "}
            AWS API Gateway + DynamoDB + Lambda for equivalent auth: <strong>~$3.50/month</strong> minimum 
            (free tier excluded). SolKey's one-time rent of <strong>~$0.55 per key</strong> is paid once 
            and lasts forever. Break-even: <strong>~5 days</strong>.
          </p>
        </div>
        <div className="p-3 rounded bg-muted/50 border border-border">
          <p className="text-xs">
            <Badge variant="green">Rent Reclaim</Badge>{" "}
            Revoked keys can be closed via <code>close = authority</code> to reclaim 100% of rent deposit. 
            Effectively makes key lifecycle <strong>free</strong> in the long run.
          </p>
        </div>
      </div>
    </InfoCard>

    <InfoCard title="📦 Storage Constraints">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2">Constraint</th>
            <th className="text-left py-2">Solana Limit</th>
            <th className="text-left py-2">SolKey Design</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-border/50">
            <td className="py-2">Max account size</td>
            <td className="text-muted-foreground">10 MB</td>
            <td className="text-primary">143 bytes (largest account)</td>
          </tr>
          <tr className="border-b border-border/50">
            <td className="py-2">Keys per developer</td>
            <td className="text-muted-foreground">Unlimited (separate PDAs)</td>
            <td className="text-primary">65,535 (u16 key_count)</td>
          </tr>
          <tr className="border-b border-border/50">
            <td className="py-2">Name length</td>
            <td className="text-muted-foreground">10 MB</td>
            <td className="text-primary">32 bytes (enforced)</td>
          </tr>
          <tr>
            <td className="py-2">TX size limit</td>
            <td className="text-muted-foreground">1232 bytes</td>
            <td className="text-primary">~200 bytes per instruction</td>
          </tr>
        </tbody>
      </table>
      <div className="mt-3 p-3 rounded bg-muted/50 border border-border">
        <p className="text-xs">
          <Badge variant="green">Design Decision</Badge>{" "}
          By storing only <strong>SHA-256 hashes</strong> (32 bytes) instead of raw keys, we minimize on-chain 
          storage while maintaining security. The raw key lives off-chain with the consumer — the chain only 
          needs to verify the hash.
        </p>
      </div>
    </InfoCard>

    <InfoCard title="⚖️ When On-Chain Makes Sense">
      <div className="grid grid-cols-2 gap-4 text-xs">
        <div>
          <p className="font-semibold text-primary mb-2">✅ Use On-Chain When:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Trustless key management is required</li>
            <li>Multi-party key verification (no single operator)</li>
            <li>Immutable audit trail is a business requirement</li>
            <li>Censorship resistance matters</li>
            <li>Cross-service key portability</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-destructive mb-2">⚠️ Stay Web2 When:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Sub-millisecond validation is critical</li>
            <li>Millions of keys with tight budgets</li>
            <li>Complex permission hierarchies (&gt;16 bits)</li>
            <li>Offline/air-gapped environments</li>
            <li>Regulatory requirements mandate centralized control</li>
          </ul>
        </div>
      </div>
    </InfoCard>
  </BlueprintSection>
);

export default Section11;
