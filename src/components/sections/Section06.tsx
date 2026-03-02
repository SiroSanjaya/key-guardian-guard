import BlueprintSection from "@/components/BlueprintSection";
import { InfoCard } from "@/components/BlueprintParts";

const Section06 = () => (
  <BlueprintSection id="security" number="06" title="Security Design">
    <InfoCard title="Authority Checks">
      <ul className="list-disc list-inside space-y-2">
        <li><strong>has_one = authority:</strong> Every mutating instruction validates the signer matches the stored authority pubkey</li>
        <li><strong>Developer → Key chain:</strong> Key creation checks <code>api_key.developer == developer.key()</code></li>
        <li><strong>No delegated signing:</strong> Only the original wallet can manage its keys — no proxy authority</li>
      </ul>
    </InfoCard>

    <InfoCard title="Replay Attack Prevention">
      <ul className="list-disc list-inside space-y-2">
        <li>Solana's transaction deduplication (blockhash-based) prevents same-TX replays</li>
        <li><code>track_usage</code> uses monotonic slot counter — cannot replay a past window state</li>
        <li>All state transitions are one-way or controlled: Active → Revoked is irreversible</li>
      </ul>
    </InfoCard>

    <InfoCard title="Abuse & Spam Mitigation">
      <ul className="list-disc list-inside space-y-2">
        <li><strong>Account creation cost:</strong> Rent-exempt deposits (~0.002 SOL per key) make mass creation expensive</li>
        <li><strong>Rate limit enforcement:</strong> Slot-based windows are trustless — cannot be bypassed by fast clients</li>
        <li><strong>key_count cap:</strong> Developer's u16 key_count limits to 65,535 keys per wallet</li>
      </ul>
    </InfoCard>

    <InfoCard title="Rate Limit Logic (Detailed)">
      <ul className="list-disc list-inside space-y-2">
        <li>Window defined in Solana slots (~400ms each). Example: 2500 slots ≈ ~1000 seconds ≈ ~16.6 min</li>
        <li>On each <code>track_usage</code> call: if <code>current_slot ≥ window_start + window_size</code>, reset counter</li>
        <li>Check: <code>request_count &lt; rate_limit</code> — fails with <code>RateLimitExceeded</code> if over</li>
        <li>Atomic: counter increment + validation in single instruction = no race conditions</li>
      </ul>
    </InfoCard>

    <InfoCard title="PDA Signing Safety">
      <ul className="list-disc list-inside space-y-2">
        <li>All PDAs store their bump seed — no recomputation needed</li>
        <li>PDAs cannot sign arbitrary transactions — only the program can invoke CPI with PDA seeds</li>
        <li>Cross-program invocation security: no external program can modify SolKey accounts</li>
      </ul>
    </InfoCard>

    <InfoCard title="Rent Optimization">
      <ul className="list-disc list-inside space-y-2">
        <li>Precise space calculations: no over-allocation (saves SOL)</li>
        <li>String fields capped at 32 bytes — enforced at instruction level</li>
        <li>Usage tracker is compact (69 bytes) — one per key, includes <code>last_used_slot</code> for audit</li>
        <li>Future: closed/revoked keys could be closed to reclaim rent via <code>close = authority</code></li>
      </ul>
    </InfoCard>
  </BlueprintSection>
);

export default Section06;
