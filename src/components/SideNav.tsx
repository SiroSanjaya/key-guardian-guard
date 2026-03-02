import { useState, useEffect } from "react";

interface Section {
  id: string;
  number: string;
  title: string;
}

const sections: Section[] = [
  { id: "overview", number: "01", title: "System Architecture" },
  { id: "accounts", number: "02", title: "Account Modeling" },
  { id: "pdas", number: "03", title: "PDA Derivations" },
  { id: "program", number: "04", title: "Anchor Program" },
  { id: "structs", number: "05", title: "Account Structs" },
  { id: "security", number: "06", title: "Security Design" },
  { id: "tests", number: "07", title: "Test Design" },
  { id: "deploy", number: "08", title: "Deployment Flow" },
  { id: "client", number: "09", title: "Client UX" },
  { id: "judging", number: "10", title: "Judging Optimization" },
  { id: "tradeoffs", number: "11", title: "Tradeoff Analysis" },
];

interface SideNavProps {
  activeSection: string;
}

const SideNav = ({ activeSection }: SideNavProps) => {
  return (
    <nav className="fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-sidebar-border p-6 overflow-y-auto hidden lg:block z-50">
      <div className="mb-8">
        <h2 className="font-heading font-bold text-lg gradient-text">SolKey</h2>
        <p className="text-xs text-muted-foreground mt-1 font-mono">On-Chain API Key Mgmt</p>
      </div>
      <ul className="space-y-1">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all ${
                activeSection === s.id
                  ? "bg-sidebar-accent text-primary font-medium"
                  : "text-sidebar-foreground hover:text-foreground hover:bg-sidebar-accent"
              }`}
            >
              <span className="font-mono text-xs text-muted-foreground w-5">{s.number}</span>
              <span>{s.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export { SideNav, sections };
export type { Section };
