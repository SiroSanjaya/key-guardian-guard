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

    <InfoCard title="Demo Checklist">
      <ol className="list-decimal list-inside space-y-1">
        <li>✅ Register developer on Devnet (show Explorer link)</li>
        <li>✅ Create 2 API keys with different permissions</li>
        <li>✅ Hit rate limit live → show error on-chain</li>
        <li>✅ Revoke key → show blocked usage attempt</li>
        <li>✅ Show Express middleware validating against Devnet</li>
        <li>✅ Display account data on Solana Explorer</li>
      </ol>
    </InfoCard>
  </BlueprintSection>
);

export default Section10;
