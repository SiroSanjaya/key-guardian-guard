import { useState } from "react";
import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import { AnchorProvider, Program, Idl } from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";
import { PROGRAM_ID } from "@/lib/solana-config";
import idl from "@/lib/solkey.json";
import ActionPanel from "./ActionPanel";
import { TxRecord } from "./TxHistory";

interface Props { onTx: (tx: TxRecord) => void; }

const TrackUsage = ({ onTx }: Props) => {
  const { publicKey, sendTransaction, signTransaction, signAllTransactions } = useWallet();
  const { connection } = useConnection();
  const [keyIndex, setKeyIndex] = useState("0");
  const [usageCount, setUsageCount] = useState(0);
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleTrackUsage = async () => {
    if (!publicKey || !signTransaction || !signAllTransactions) return;
    setStatus("loading");
    setErrorMsg(null);
    try {
      const provider = new AnchorProvider(connection, { publicKey, sendTransaction, signTransaction, signAllTransactions }, { commitment: "confirmed" });
      const program = new Program(idl as Idl, provider);
      const [developerPda] = PublicKey.findProgramAddressSync([Buffer.from("developer"), publicKey.toBuffer()], PROGRAM_ID);
      const idxBuf = Buffer.alloc(2);
      idxBuf.writeUInt16LE(parseInt(keyIndex), 0);
      const [apiKeyPda] = PublicKey.findProgramAddressSync([Buffer.from("api_key"), developerPda.toBuffer(), idxBuf], PROGRAM_ID);
      const [usageTrackerPda] = PublicKey.findProgramAddressSync([Buffer.from("usage"), apiKeyPda.toBuffer()], PROGRAM_ID);
      const tx = await (program.methods as any).trackUsage().accounts({ apiKey: apiKeyPda, usageTracker: usageTrackerPda, authority: publicKey }).rpc();
      const newCount = usageCount + 1;
      setUsageCount(newCount);
      setStatus("success");
      onTx({ signature: tx, action: `Track Usage (key #${keyIndex}) — count: ${newCount}`, timestamp: Date.now(), status: "success" });
    } catch (err: any) {
      console.error(err);
      const msg = err?.message || "";
      const isRateLimit = msg.includes("RateLimitExceeded");
      setErrorMsg(isRateLimit ? "🚫 Rate limit exceeded!" : msg.slice(0, 100));
      setStatus("error");
      onTx({ signature: err?.message?.slice(0, 44) || "error", action: isRateLimit ? `Rate Limit Hit (key #${keyIndex})` : `Failed: Track Usage`, timestamp: Date.now(), status: "error" });
    }
  };

  return (
    <ActionPanel title="Track Usage" description="Simulate API calls and hit rate limits" icon="📊" status={status}>
      <div className="flex gap-3 items-end">
        <div className="flex-1">
          <label className="text-xs text-muted-foreground mb-1 block">Key Index</label>
          <input type="number" value={keyIndex} onChange={(e) => setKeyIndex(e.target.value)}
            className="w-full px-3 py-2 rounded-md bg-muted border border-border text-foreground text-sm font-mono focus:outline-none focus:ring-1 focus:ring-primary" />
        </div>
        <button onClick={handleTrackUsage} disabled={!publicKey || status === "loading"}
          className="px-4 py-2.5 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed">
          {status === "loading" ? "Sending..." : "Track Usage"}
        </button>
      </div>
      <div className="flex items-center justify-between px-3 py-2 rounded-md bg-muted/50 border border-border">
        <span className="text-xs text-muted-foreground">Local usage count:</span>
        <span className="font-mono text-sm text-primary font-bold">{usageCount}</span>
      </div>
      {errorMsg && <p className="text-xs text-destructive font-mono">{errorMsg}</p>}
    </ActionPanel>
  );
};
export default TrackUsage;
