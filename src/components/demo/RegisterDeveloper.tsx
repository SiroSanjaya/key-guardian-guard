import { useState } from "react";
import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import {
  PublicKey,
  SystemProgram,
  Transaction,
  TransactionInstruction,
} from "@solana/web3.js";
import { PROGRAM_ID } from "@/lib/solana-config";
import ActionPanel from "./ActionPanel";
import { TxRecord } from "./TxHistory";

interface Props {
  onTx: (tx: TxRecord) => void;
}

const RegisterDeveloper = ({ onTx }: Props) => {
  const { publicKey, sendTransaction } = useWallet();
  const { connection } = useConnection();
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [pda, setPda] = useState<string | null>(null);

  const handleRegister = async () => {
    if (!publicKey || !name) return;
    setStatus("loading");

    try {
      const [developerPda, bump] = PublicKey.findProgramAddressSync(
        [Buffer.from("developer"), publicKey.toBuffer()],
        PROGRAM_ID
      );

      // Build instruction data: discriminator + name
      const nameBuffer = Buffer.from(name);
      const nameLenBuffer = Buffer.alloc(4);
      nameLenBuffer.writeUInt32LE(nameBuffer.length, 0);

      // Anchor discriminator for "initialize_developer"
      const discriminator = Buffer.from([
        0x49, 0xc5, 0xfe, 0x7e, 0x3d, 0x07, 0xac, 0x0a,
      ]);

      const data = Buffer.concat([discriminator, nameLenBuffer, nameBuffer]);

      const ix = new TransactionInstruction({
        keys: [
          { pubkey: developerPda, isSigner: false, isWritable: true },
          { pubkey: publicKey, isSigner: true, isWritable: true },
          { pubkey: SystemProgram.programId, isSigner: false, isWritable: false },
        ],
        programId: PROGRAM_ID,
        data,
      });

      const tx = new Transaction().add(ix);
      const sig = await sendTransaction(tx, connection);
      await connection.confirmTransaction(sig, "confirmed");

      setPda(developerPda.toBase58());
      setStatus("success");
      onTx({
        signature: sig,
        action: `Register Developer: "${name}"`,
        timestamp: Date.now(),
        status: "success",
      });
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      onTx({
        signature: err?.message?.slice(0, 44) || "error",
        action: `Failed: Register Developer`,
        timestamp: Date.now(),
        status: "error",
      });
    }
  };

  return (
    <ActionPanel
      title="Register Developer"
      description="Create your on-chain developer account (PDA)"
      icon="👤"
      status={status}
    >
      <input
        type="text"
        placeholder="Developer name (max 32 chars)"
        maxLength={32}
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-3 py-2 rounded-md bg-muted border border-border text-foreground text-sm font-mono placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
      />
      <button
        onClick={handleRegister}
        disabled={!publicKey || !name || status === "loading"}
        className="w-full px-4 py-2.5 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Registering..." : "Register on Devnet"}
      </button>
      {pda && (
        <p className="text-xs text-muted-foreground font-mono break-all">
          ✅ Developer PDA: {pda}
        </p>
      )}
    </ActionPanel>
  );
};

export default RegisterDeveloper;
