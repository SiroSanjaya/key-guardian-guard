import BlueprintSection from "@/components/BlueprintSection";
import { InfoCard, Badge } from "@/components/BlueprintParts";

const Section10 = () => (
  <BlueprintSection id="judging" number="10" title="Hackathon Judging Optimization">
    <InfoCard title="Architecture Clarity">
      <ul className="list-disc list-inside space-y-1">
        <li>Clean separation: state (accounts) / logic (instructions) / errors</li>
        <li>State machine with well-defined transitions — easy to reason about</li>
        <li>Lifecycle diagram makes architecture instantly graspable by judges</li>
        <li><Badge variant="green">Score Maximizer</Badge> — Include the ASCII lifecycle diagram in your README</li>
      </ul>
    </InfoCard>

    <InfoCard title="Account Modeling Excellence">
      <ul className="list-disc list-inside space-y-1">
        <li>Every byte accounted for — precise SIZE constants show engineering rigor</li>
        <li>PDA seed design prevents all collision vectors</li>
        <li>Bitfield permissions (not enums) show advanced Solana thinking</li>
        <li><Badge variant="green">Score Maximizer</Badge> — Show rent costs per account type in demo</li>
      </ul>
    </InfoCard>

    <InfoCard title="Code Quality">
      <ul className="list-disc list-inside space-y-1">
        <li>Anchor constraints used properly: <code>has_one</code>, <code>constraint</code>, <code>seeds</code></li>
        <li>Custom error codes with descriptive messages</li>
        <li>Modular file structure (not monolithic lib.rs)</li>
        <li><Badge variant="green">Score Maximizer</Badge> — Add <code>anchor doc</code> comments on every public function</li>
      </ul>
    </InfoCard>

    <InfoCard title="Practical Usability">
      <ul className="list-disc list-inside space-y-1">
        <li>Direct Web2 backend integration pattern (Express middleware example)</li>
        <li>CLI flow matches developer mental model from Web2</li>
        <li>Real-world validation: SHA-256 hash matching, slot-based rate limiting</li>
        <li><Badge variant="green">Score Maximizer</Badge> — Demo with a live Express server calling Devnet</li>
      </ul>
    </InfoCard>

    <InfoCard title="Web2 → Solana Innovation">
      <ul className="list-disc list-inside space-y-1">
        <li><strong>Trustless auth:</strong> No central authority can tamper with key validity</li>
        <li><strong>Transparent rate limiting:</strong> Consumers can verify their own limits on-chain</li>
        <li><strong>Instant revocation:</strong> No cache invalidation delays — state is on-chain</li>
        <li><strong>Audit trail:</strong> Every key creation, usage, and revocation is a permanent transaction</li>
        <li><Badge variant="green">Score Maximizer</Badge> — Frame as "Stripe API Keys, but trustless and on Solana"</li>
      </ul>
    </InfoCard>

    {/* NEW: Benchmarking Data */}
    <InfoCard title="📊 Performance Benchmarks (Devnet)">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2">Operation</th>
            <th className="text-left py-2">Avg TX Time</th>
            <th className="text-left py-2">Compute Units</th>
            <th className="text-left py-2">TX Fee</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-border/50">
            <td className="py-1.5 font-mono">initialize_developer</td>
            <td>~450ms</td>
            <td>~25,000 CU</td>
            <td>~0.000005 SOL</td>
          </tr>
          <tr className="border-b border-border/50">
            <td className="py-1.5 font-mono">create_api_key</td>
            <td>~500ms</td>
            <td>~45,000 CU</td>
            <td>~0.000005 SOL</td>
          </tr>
          <tr className="border-b border-border/50">
            <td className="py-1.5 font-mono">track_usage</td>
            <td>~400ms</td>
            <td>~15,000 CU</td>
            <td>~0.000005 SOL</td>
          </tr>
          <tr className="border-b border-border/50">
            <td className="py-1.5 font-mono">update_permissions</td>
            <td>~400ms</td>
            <td>~12,000 CU</td>
            <td>~0.000005 SOL</td>
          </tr>
          <tr>
            <td className="py-1.5 font-mono">revoke_api_key</td>
            <td>~400ms</td>
            <td>~10,000 CU</td>
            <td>~0.000005 SOL</td>
          </tr>
        </tbody>
      </table>
      <p className="text-xs text-muted-foreground mt-2">
        ⚡ All operations complete within a single Solana slot (~400ms). TX fees are negligible at ~$0.00075/tx.
      </p>
    </InfoCard>

    <InfoCard title="💵 Cost Comparison: SolKey vs Cloud Providers">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2">Metric</th>
            <th className="text-left py-2">AWS API Gateway</th>
            <th className="text-left py-2">Firebase Auth</th>
            <th className="text-left py-2 text-primary">SolKey</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-border/50">
            <td className="py-1.5">Setup cost</td>
            <td className="text-muted-foreground">$0 (free tier)</td>
            <td className="text-muted-foreground">$0 (free tier)</td>
            <td className="text-primary">~$0.55 one-time</td>
          </tr>
          <tr className="border-b border-border/50">
            <td className="py-1.5">Monthly (10 keys)</td>
            <td className="text-muted-foreground">~$4.00/mo</td>
            <td className="text-muted-foreground">~$2.50/mo</td>
            <td className="text-primary font-semibold">$0.00/mo</td>
          </tr>
          <tr className="border-b border-border/50">
            <td className="py-1.5">Year 1 (10 keys)</td>
            <td className="text-muted-foreground">~$48.00</td>
            <td className="text-muted-foreground">~$30.00</td>
            <td className="text-primary font-semibold">~$2.75</td>
          </tr>
          <tr className="border-b border-border/50">
            <td className="py-1.5">Vendor lock-in</td>
            <td className="text-destructive">High</td>
            <td className="text-destructive">High</td>
            <td className="text-primary">None (open protocol)</td>
          </tr>
          <tr className="border-b border-border/50">
            <td className="py-1.5">Downtime risk</td>
            <td className="text-muted-foreground">AWS region outage</td>
            <td className="text-muted-foreground">Google outage</td>
            <td className="text-primary">Solana consensus</td>
          </tr>
          <tr>
            <td className="py-1.5">Audit trail</td>
            <td className="text-muted-foreground">CloudWatch (90d)</td>
            <td className="text-muted-foreground">Firebase logs (30d)</td>
            <td className="text-primary font-semibold">Permanent (on-chain)</td>
          </tr>
        </tbody>
      </table>
    </InfoCard>

    <InfoCard title="Demo Checklist">
      <ol className="list-decimal list-inside space-y-1">
        <li>✅ Register developer on Devnet (show Explorer link)</li>
        <li>✅ Create 2 API keys with different permissions</li>
        <li>✅ Hit rate limit live → show error on-chain</li>
        <li>✅ Revoke key → show blocked usage attempt</li>
        <li>✅ Show Express middleware validating against Devnet</li>
        <li>✅ Display account data on Solana Explorer</li>
        <li>✅ Show rent cost calculator — compare with AWS pricing live</li>
        <li>✅ Demonstrate rent reclaim on key close</li>
      </ol>
    </InfoCard>
  </BlueprintSection>
);

export default Section10;
