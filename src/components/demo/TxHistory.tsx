import { getExplorerLink } from "@/lib/solana-config";

export interface TxRecord {
  signature: string;
  action: string;
  timestamp: number;
  status: "success" | "error";
}

interface Props {
  transactions: TxRecord[];
}

const TxHistory = ({ transactions }: Props) => {
  if (transactions.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-6 text-center">
        <p className="text-muted-foreground text-sm font-mono">No transactions yet. Connect your wallet and start interacting!</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="px-4 py-3 border-b border-border bg-muted/30">
        <h3 className="font-heading font-semibold text-sm text-foreground">Transaction History</h3>
      </div>
      <div className="divide-y divide-border max-h-80 overflow-y-auto">
        {transactions.map((tx, i) => (
          <div key={i} className="px-4 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span
                className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  tx.status === "success" ? "bg-primary" : "bg-destructive"
                }`}
              />
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">{tx.action}</p>
                <p className="text-xs text-muted-foreground font-mono truncate">
                  {tx.signature.slice(0, 20)}...{tx.signature.slice(-8)}
                </p>
              </div>
            </div>
            <a
              href={getExplorerLink("tx", tx.signature)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-primary hover:underline flex-shrink-0"
            >
              Explorer ↗
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TxHistory;
