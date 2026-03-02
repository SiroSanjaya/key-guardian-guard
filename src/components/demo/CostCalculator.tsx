import { useState } from "react";

const RENT_PER_BYTE = 0.00000696; // SOL per byte (rent-exempt minimum)
const DISCRIMINATOR = 8;

const accounts = [
  { name: "Developer", bytes: 87, icon: "👤" },
  { name: "API Key", bytes: 143, icon: "🔑" },
  { name: "Usage Tracker", bytes: 69, icon: "📊" },
];

const CostCalculator = () => {
  const [keyCount, setKeyCount] = useState(1);
  const [solPrice, setSolPrice] = useState(150);

  const devRent = accounts[0].bytes * RENT_PER_BYTE;
  const perKeyRent = (accounts[1].bytes + accounts[2].bytes) * RENT_PER_BYTE;
  const totalSol = devRent + perKeyRent * keyCount;
  const totalUsd = totalSol * solPrice;

  // AWS comparison: API Gateway + DynamoDB + Lambda
  const awsMonthly = 3.5 + keyCount * 0.05; // ~$3.50 base + $0.05/key/month
  const breakEvenDays = totalUsd > 0 ? Math.ceil(totalUsd / (awsMonthly / 30)) : 0;

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="px-4 py-3 border-b border-border bg-muted/30">
        <h3 className="font-heading font-semibold text-sm text-foreground flex items-center gap-2">
          💰 Rent Cost Calculator
          <span className="font-mono text-xs text-muted-foreground font-normal">vs AWS pricing</span>
        </h3>
      </div>

      <div className="p-4 space-y-4">
        {/* Inputs */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-muted-foreground block mb-1">Number of API Keys</label>
            <input
              type="range"
              min={1}
              max={100}
              value={keyCount}
              onChange={(e) => setKeyCount(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <span className="font-mono text-sm text-primary font-semibold">{keyCount} keys</span>
          </div>
          <div>
            <label className="text-xs text-muted-foreground block mb-1">SOL Price (USD)</label>
            <input
              type="number"
              min={1}
              max={1000}
              value={solPrice}
              onChange={(e) => setSolPrice(Number(e.target.value) || 1)}
              className="w-full px-3 py-1.5 rounded border border-border bg-background text-foreground font-mono text-sm"
            />
          </div>
        </div>

        {/* Account breakdown */}
        <div className="space-y-1.5">
          {accounts.map((acc) => {
            const count = acc.name === "Developer" ? 1 : keyCount;
            const rent = acc.bytes * RENT_PER_BYTE * count;
            return (
              <div key={acc.name} className="flex items-center justify-between text-xs font-mono py-1 px-2 rounded bg-muted/30">
                <span className="flex items-center gap-2">
                  <span>{acc.icon}</span>
                  <span className="text-foreground">{acc.name}</span>
                  <span className="text-muted-foreground">× {count}</span>
                  <span className="text-muted-foreground">({acc.bytes}B each)</span>
                </span>
                <span className="text-primary">{rent.toFixed(5)} SOL</span>
              </div>
            );
          })}
        </div>

        {/* Totals */}
        <div className="border-t border-border pt-3 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-foreground">SolKey Total (one-time)</span>
            <div className="text-right">
              <span className="font-mono text-primary font-bold">{totalSol.toFixed(5)} SOL</span>
              <span className="text-muted-foreground text-xs ml-2">(${totalUsd.toFixed(2)})</span>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">AWS Equivalent (monthly)</span>
            <span className="font-mono text-destructive text-sm">${awsMonthly.toFixed(2)}/mo</span>
          </div>
        </div>

        {/* Break-even */}
        <div className="rounded bg-primary/10 border border-primary/20 p-3 text-center">
          <p className="text-xs text-muted-foreground">Break-even vs AWS</p>
          <p className="font-heading font-bold text-2xl text-primary">{breakEvenDays} days</p>
          <p className="text-xs text-muted-foreground mt-1">
            After {breakEvenDays} days, SolKey is <span className="text-primary font-semibold">free forever</span> — AWS keeps charging
          </p>
        </div>

        {/* Reclaim note */}
        <p className="text-xs text-muted-foreground text-center">
          💡 Revoked keys can be closed to <span className="text-primary">reclaim 100% rent</span> — 
          effective cost approaches $0
        </p>
      </div>
    </div>
  );
};

export default CostCalculator;
