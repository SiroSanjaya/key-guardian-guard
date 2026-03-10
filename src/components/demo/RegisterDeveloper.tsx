import { useState } from "react";
import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import { AnchorProvider, Program, Idl } from "@coral-xyz/anchor";
import { PublicKey, SystemProgram } from "@solana/web3.js";
import { PROGRAM_ID } from "@/lib/solana-config";
import idl from "@/lib/solkey.json";
import ActionPanel from "./ActionPanel";
import { TxRecord } from "./TxHistory";

interface Props { onTx: (tx: TxRecord) => void; }

const RegisterDeveloper = ({ onTx }: Props) => {
  const { publicKey, sendTransaction, signTransaction, signAllTransactions } = useWallet();
  const { connection } = useConnection();
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [pda, setPda] = useState<string | null>(null);

  const handleRegister = async () => {
    if (!publicKey || !name || !signTransaction || !signAllTransactions) return;
    setStatus("loading");
    try {
      const provider = new AnchorProvider(connection, { publicKey, sendTransaction, signTransaction, signAllTransactions }, { commitment: "confirmed" });
      const program = new Program(idl as Idl, provider);
      const [developerPda] = PublicKey.findProgramAddressSync([Buffer.from("developer"), publicKey.toBuffer()], PROGRAM_ID);
      const tx = await (program.methods as any).initializeDeveloper(name).accounts({ developer: developerPda, authority: publicKey, systemProgram: SystemProgram.programId }).rpc();
      setPda(developerPda.toBase58());
      setStatus("success");
      onTx({ signature: tx, action: `Register Developer: "${name}"`, timestamp: Date.now(), status: "success" });
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      onTx({ signature: err?.message?.slice(0, 44) || "error", action: `Failed: Register Developer`, timestamp: Date.now(), status: "error" });
    }
  };

  return (
    <ActionPanel title="Register Developer" description="Create your on-chain developer account (PDA)" icon="👤" status={status}>
      <input type="text" placeholder="Developer name (max 32 chars)" maxLength={32} value={name} onChange={(e) => setName(e.target.value)}
        className="w-full px-3 py-2 rounded-md bg-muted border border-border text-foreground text-sm font-mono placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary" />
      <button onClick={handleRegister} disabled={!publicKey || !name || status === "loading"}
        className="w-full px-4 py-2.5 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed">
        {status === "loading" ? "Registering..." : "Register on Devnet"}
      </button>
      {pda && <p className="text-xs text-muted-foreground font-mono break-all">✅ Developer PDA: {pda}</p>}
    </ActionPanel>
  );
};
export default RegisterDeveloper;
