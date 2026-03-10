import { useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { Link } from "react-router-dom";
import RegisterDeveloper from "@/components/demo/RegisterDeveloper";
import CreateApiKey from "@/components/demo/CreateApiKey";
import TrackUsage from "@/components/demo/TrackUsage";
import RevokeKey from "@/components/demo/RevokeKey";
import TxHistory, { TxRecord } from "@/components/demo/TxHistory";
import CostCalculator from "@/components/demo/CostCalculator";
import { NETWORK } from "@/lib/solana-config";

const Demo = () => {
  const { publicKey, connected } = useWallet();
  const [transactions, setTransactions] = useState<TxRecord[]>([]);

  const addTx = (tx: TxRecord) => {
    setTransactions((prev) => [tx, ...prev]);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="font-heading font-bold text-lg gradient-text hover:opacity-80 transition-opacity">
              SolKey
            </Link>
            <span className="font-mono text-xs bg-primary/15 text-primary px-2 py-0.5 rounded-full">{NETWORK}</span>
            <span className="font-mono text-xs text-muted-foreground">Interactive Client</span>
          </div>
          <WalletMultiButton className="!bg-primary !text-primary-foreground !rounded-md !font-semibold !text-sm !h-9" />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        {/* Hero */}
        <div className="mb-10">
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-2">
            <span className="gradient-text-accent">Live Demo</span> — Devnet Client
          </h1>
          <p className="text-muted-foreground max-w-2xl mb-4">
            Connect your Phantom or Solflare wallet to interact with the SolKey program deployed on Devnet. 
            Every action creates a real on-chain transaction.
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            <span className="px-2 py-1 rounded bg-muted border border-border text-muted-foreground">Step 1: Register Developer</span>
            <span className="text-muted-foreground">→</span>
            <span className="px-2 py-1 rounded bg-muted border border-border text-muted-foreground">Step 2: Create API Key</span>
            <span className="text-muted-foreground">→</span>
            <span className="px-2 py-1 rounded bg-muted border border-border text-muted-foreground">Step 3: Track Usage</span>
            <span className="text-muted-foreground">→</span>
            <span className="px-2 py-1 rounded bg-muted border border-border text-muted-foreground">Step 4: Revoke Key</span>
          </div>
          <a
            href={`https://explorer.solana.com/address/3ZsEJhkZViMSXiQqYoG6pNzb5o2gKP66iLhxyPbBjuNH?cluster=devnet`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-xs font-mono text-primary hover:underline"
          >
            📋 Program: 3ZsEJhkZViMSXiQqYoG6pNzb5o2gKP66iLhxyPbBjuNH ↗
          </a>
        </div>

        {!connected ? (
          <div className="space-y-6">
            {/* Setup Guide */}
            <div className="rounded-lg border border-border bg-card p-6 md:p-8">
              <h2 className="font-heading font-semibold text-xl text-foreground mb-1">🛠️ Setup Guide</h2>
              <p className="text-muted-foreground text-sm mb-6">Follow these steps to start testing SolKey on Devnet — no real SOL needed.</p>

              <div className="grid gap-4">
                {/* Step 1 */}
                <div className="flex gap-4 items-start rounded-md border border-border bg-muted/50 p-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/15 text-primary font-bold text-sm flex items-center justify-center font-mono">1</span>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">Install a Solana Wallet</h3>
                    <p className="text-muted-foreground text-xs mb-2">Download Phantom or Solflare browser extension and create a wallet.</p>
                    <div className="flex flex-wrap gap-2">
                      <a href="https://phantom.app/download" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-mono text-primary hover:underline">👻 Phantom ↗</a>
                      <a href="https://solflare.com/download" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-mono text-primary hover:underline">🔥 Solflare ↗</a>
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex gap-4 items-start rounded-md border border-border bg-muted/50 p-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/15 text-primary font-bold text-sm flex items-center justify-center font-mono">2</span>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">Switch to Devnet</h3>
                    <p className="text-muted-foreground text-xs">
                      <strong>Phantom:</strong> Settings → Developer Settings → Enable Testnet Mode → select <code className="text-primary">Devnet</code><br />
                      <strong>Solflare:</strong> Settings → General → Network → select <code className="text-primary">Devnet</code>
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex gap-4 items-start rounded-md border border-border bg-muted/50 p-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/15 text-primary font-bold text-sm flex items-center justify-center font-mono">3</span>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">Get Free Devnet SOL</h3>
                    <p className="text-muted-foreground text-xs mb-2">Airdrop free SOL to your wallet — you need ~0.1 SOL to run all demo actions.</p>
                    <div className="flex flex-wrap gap-2">
                      <a href="https://faucet.solana.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-mono text-primary hover:underline">🚰 faucet.solana.com ↗</a>
                    </div>
                    <p className="text-muted-foreground text-xs mt-1.5 font-mono">Or via CLI: <code className="text-primary">solana airdrop 2</code></p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="flex gap-4 items-start rounded-md border border-border bg-muted/50 p-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/15 text-primary font-bold text-sm flex items-center justify-center font-mono">4</span>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">Connect & Start Testing</h3>
                    <p className="text-muted-foreground text-xs mb-3">Click the button below to connect your wallet, then follow the 4-step lifecycle.</p>
                    <WalletMultiButton className="!bg-primary !text-primary-foreground !rounded-md !font-semibold !text-sm !h-9" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Wallet Info */}
            <div className="rounded-lg border border-primary/20 bg-card p-4 mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Connected Wallet</p>
                <p className="font-mono text-sm text-foreground">
                  {publicKey?.toBase58().slice(0, 8)}...{publicKey?.toBase58().slice(-8)}
                </p>
              </div>
              <span className="flex items-center gap-2 text-xs text-primary font-mono">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Live on Devnet
              </span>
            </div>

            {/* Action Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              <RegisterDeveloper onTx={addTx} />
              <CreateApiKey onTx={addTx} />
              <TrackUsage onTx={addTx} />
              <RevokeKey onTx={addTx} />
            </div>

            {/* Cost Calculator */}
            <div className="mb-10">
              <CostCalculator />
            </div>

            {/* Transaction History */}
            <TxHistory transactions={transactions} />
          </>
        )}
      </main>

      <footer className="text-center py-8 text-muted-foreground text-xs font-mono border-t border-border">
        <p>SolKey Interactive Client — All transactions on Solana Devnet</p>
      </footer>
    </div>
  );
};

export default Demo;
