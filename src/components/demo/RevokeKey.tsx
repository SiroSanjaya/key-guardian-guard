import { useState } from "react";
import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import {
  PublicKey,
  Transaction,
  TransactionInstruction,
} from "@solana/web3.js";
import { PROGRAM_ID } from "@/lib/solana-config";
import ActionPanel from "./ActionPanel";
import { TxRecord } from "./TxHistory";

interface Props {
  onTx: (tx: TxRecord) => void;
}

const RevokeKey = ({ onTx }: Props) => {
  const { publicKey, sendTransaction } = useWallet();
  const { connection } = useConnection();
  const [keyIndex, setKeyIndex] = useState("0");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleRevoke = async () => {
    if (!publicKey) return;
    setStatus("loading");

    try {
      const [developerPda] = PublicKey.findProgramAddressSync(
        [Buffer.from("developer"), publicKey.toBuffer()],
        PROGRAM_ID
      );

      const idxBuf = Buffer.alloc(2);
      idxBuf.writeUInt16LE(parseInt(keyIndex), 0);

      const [apiKeyPda] = PublicKey.findProgramAddressSync(
        [Buffer.from("api_key"), developerPda.toBuffer(), idxBuf],
        PROGRAM_ID
      );

      // Anchor discriminator for "revoke_api_key"
      const discriminator = Buffer.from([
        0x27, 0xc0, 0x5f, 0x56, 0xb2, 0x9e, 0x4c, 0xa5,
      ]);

      const ix = new TransactionInstruction({
        keys: [
          { pubkey: developerPda, isSigner: false, isWritable: false },
          { pubkey: apiKeyPda, isSigner: false, isWritable: true },
          { pubkey: publicKey, isSigner: true, isWritable: false },
        ],
        programId: PROGRAM_ID,
        data: discriminator,
      });

      const tx = new Transaction().add(ix);
      const sig = await sendTransaction(tx, connection);
      await connection.confirmTransaction(sig, "confirmed");

      setStatus("success");
      onTx({
        signature: sig,
        action: `Revoke API Key #${keyIndex}`,
        timestamp: Date.now(),
        status: "success",
      });
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      onTx({
        signature: err?.message?.slice(0, 44) || "error",
        action: `Failed: Revoke Key #${keyIndex}`,
        timestamp: Date.now(),
        status: "error",
      });
    }
  };

  return (
    <ActionPanel
      title="Revoke API Key"
      description="Permanently disable an API key on-chain"
      icon="🚫"
      status={status}
    >
      <div className="flex gap-3 items-end">
        <div className="flex-1">
          <label className="text-xs text-muted-foreground mb-1 block">Key Index to Revoke</label>
          <input
            type="number"
            value={keyIndex}
            onChange={(e) => setKeyIndex(e.target.value)}
            className="w-full px-3 py-2 rounded-md bg-muted border border-border text-foreground text-sm font-mono focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <button
          onClick={handleRevoke}
          disabled={!publicKey || status === "loading"}
          className="px-4 py-2.5 rounded-md bg-destructive text-destructive-foreground font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {status === "loading" ? "Revoking..." : "Revoke Key"}
        </button>
      </div>
      {status === "success" && (
        <p className="text-xs text-primary font-mono">✅ Key revoked successfully — any future usage will be blocked.</p>
      )}
    </ActionPanel>
  );
};

export default RevokeKey;
