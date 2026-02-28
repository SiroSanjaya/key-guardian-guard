import { ReactNode } from "react";

interface Props {
  title: string;
  description: string;
  icon: string;
  children: ReactNode;
  status?: "idle" | "loading" | "success" | "error";
}

const ActionPanel = ({ title, description, icon, children, status = "idle" }: Props) => {
  return (
    <div className={`rounded-lg border bg-card p-6 transition-all ${
      status === "loading" ? "border-primary/50 glow-green" :
      status === "success" ? "border-primary/30" :
      status === "error" ? "border-destructive/30" :
      "border-border"
    }`}>
      <div className="flex items-start gap-3 mb-4">
        <span className="text-2xl">{icon}</span>
        <div>
          <h3 className="font-heading font-semibold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="space-y-3">
        {children}
      </div>
    </div>
  );
};

export default ActionPanel;
