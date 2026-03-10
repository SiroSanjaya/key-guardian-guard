import { useState } from "react";
import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import { AnchorProvider, Program, Idl, BN } from "@coral-xyz/anchor";
import { PublicKey, SystemProgram } from "@solana/web3.js";
import { sha256 } from "js-sha256";
import { PROGRAM_ID } from "@/lib/solana-config";
import idl from "@/lib/solkey.json";
import ActionPanel from "./ActionPanel";
import { TxRecord } from "./TxHistory";

interface Props { onTx: (tx: TxRecord) => void; }

const PERMISSION_FLAGS = [
  { label: "READ", value: 0b0000_0001 },
  { label: "WRITE", value: 0b0000_0010 },
  { label: "DELETE", value: 0b0000_0100 },
  { label: "ADMIN", value: 0b0000_1000 },
  { label: "TRANSFER", value: 0b0001_0000 },
];

const CreateApiKey = ({ onTx }: Props) => {
  const { publicKey, sendTransaction, signTransaction, signAllTransactions } = useWallet();
  const { connection } = useConnection();
  const [keyName, setKeyName] = useState("");
  const [rateLimit, setRateLimit] = useState("100");
  const [windowSlots, setWindowSlots] = useState("150");
  const [permissions, setPermissions] = useState<number[]>([0b0000_0001]);
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [generatedKey, setGeneratedKey] = useState<string | null>(null);

  const togglePermission = (val: number) => {
    setPermissions((prev) => prev.includes(val) ? prev.filter((p) => p !== val) : [...prev, val]);
  };
  const permBitfield = permissions.reduce((acc, p) => acc | p, 0);

  const handleCreate = async () => {
    if (!publicKey || !keyName || !signTransaction || !signAllTransactions) return;
    setStatus("loading");
    try {
      const provider = new AnchorProvider(connection, { publicKey, sendTransaction, signTransaction, signAllTransactions }, { commitment: "confirmed" });
      const program = new Program(idl as Idl, provider);
      const rawKey = Array.from(crypto.getRandomValues(new Uint8Array(32))).map((b) => b.toString(16).padStart(2, "0")).join("");
      const keyHash = sha256.array(rawKey);
      const [developerPda] = PublicKey.findProgramAddressSync([Buffer.from("developer"), publicKey.toBuffer()], PROGRAM_ID);
      const devAccountInfo = await connection.getAccountInfo(developerPda);
      let keyCount = 0;
      if (devAccountInfo && devAccountInfo.data.length >= 44) {
        const nameLen = devAccountInfo.data.readUInt32LE(40);
        const keyCountOffset = 44 + nameLen;
        if (devAccountInfo.data.length >= keyCountOffset + 2) {
          keyCount = devAccountInfo.data.readUInt16LE(keyCountOffset);
        }
      }
      const keyIndexBuffer = Buffer.alloc(2);
      keyIndexBuffer.writeUInt16LE(keyCount, 0);
      const [apiKeyPda] = PublicKey.findProgramAddressSync([Buffer.from("api_key"), developerPda.toBuffer(), keyIndexBuffer], PROGRAM_ID);
      const [usageTrackerPda] = PublicKey.findProgramAddressSync([Buffer.from("usage"), apiKeyPda.toBuffer()], PROGRAM_ID);
      const tx = await (program.methods as any)
        .createApiKey(keyName, keyHash, parseInt(rateLimit), new BN(windowSlots), permBitfield, null)
        .accounts({ developer: developerPda, apiKey: apiKeyPda, usageTracker: usageTrackerPda, authority: publicKey, systemProgram: SystemProgram.programId })
        .rpc();
      setGeneratedKey(rawKey);
      setStatus("success");
      onTx({ signature: tx, action: `Create API Key: "${keyName}" [perms: 0b${permBitfield.toString(2).padStart(5, "0")}]`, timestamp: Date.now(), status: "success" });
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      onTx({ signature: err?.message?.slice(0, 44) || "error", action: `Failed: Create API Key`, timestamp: Date.now(), status: "error" });
    }
  };

  return (
    <ActionPanel title="Create API Key" description="Generate a new API key with permissions and rate limits" icon="🔑" status={status}>
      <input type="text" placeholder="Key name (e.g., 'production')" maxLength={32} value={keyName} onChange={(e) => setKeyName(e.target.value)}
        className="w-full px-3 py-2 rounded-md bg-muted border border-border text-foreground text-sm font-mono placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary" />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Rate Limit (req/window)</label>
          <input type="number" value={rateLimit} onChange={(e) => setRateLimit(e.target.value)}
            className="w-full px-3 py-2 rounded-md bg-muted border border-border text-foreground text-sm font-mono focus:outline-none focus:ring-1 focus:ring-primary" />
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Window (slots)</label>
          <input type="number" value={windowSlots} onChange={(e) => setWindowSlots(e.target.value)}
            className="w-full px-3 py-2 rounded-md bg-muted border border-border text-foreground text-sm font-mono focus:outline-none focus:ring-1 focus:ring-primary" />
        </div>
      </div>
      <div>
        <label className="text-xs text-muted-foreground mb-2 block">Permissions</label>
        <div className="flex flex-wrap gap-2">
          {PERMISSION_FLAGS.map((p) => (
            <button key={p.label} onClick={() => togglePermission(p.value)}
              className={`px-3 py-1 rounded-full text-xs font-mono transition-all ${permissions.includes(p.value) ? "bg-primary/20 text-primary border border-primary/40" : "bg-muted text-muted-foreground border border-border hover:border-primary/20"}`}>
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <button onClick={handleCreate} disabled={!publicKey || !keyName || status === "loading"}
        className="w-full px-4 py-2.5 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed">
        {status === "loading" ? "Creating..." : "Create API Key on Devnet"}
      </button>
      {generatedKey && (
        <div className="p-3 rounded-md bg-muted/50 border border-primary/20">
          <p className="text-xs text-primary font-semibold mb-1">⚠️ Save this key — it won't be shown again!</p>
          <p className="text-xs font-mono text-foreground break-all select-all">{generatedKey}</p>
        </div>
      )}
    </ActionPanel>
  );
};
export default CreateApiKey;
