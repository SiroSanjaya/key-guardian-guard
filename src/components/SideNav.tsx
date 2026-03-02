import { useState } from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import ThemeToggle from "./ThemeToggle";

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

const NavList = ({ activeSection, onNavigate }: { activeSection: string; onNavigate?: () => void }) => (
  <ul className="space-y-1">
    {sections.map((s) => (
      <li key={s.id}>
        <a
          href={`#${s.id}`}
          onClick={onNavigate}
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
);

const SideNav = ({ activeSection }: SideNavProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <nav className="fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-sidebar-border p-6 overflow-y-auto hidden lg:block z-50">
        <div className="mb-8">
          <h2 className="font-heading font-bold text-lg gradient-text">SolKey</h2>
          <p className="text-xs text-muted-foreground mt-1 font-mono">On-Chain API Key Mgmt</p>
        </div>
        <NavList activeSection={activeSection} />
        <div className="mt-6 pt-4 border-t border-sidebar-border flex items-center gap-2">
          <ThemeToggle />
          <span className="text-xs text-muted-foreground font-mono">Theme</span>
        </div>
      </nav>

      {/* Mobile header + sheet */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 flex items-center gap-3 px-4 py-3 bg-sidebar/95 backdrop-blur-md border-b border-sidebar-border">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button className="p-2 rounded-md hover:bg-sidebar-accent text-sidebar-foreground transition-colors" aria-label="Open navigation">
              <Menu className="h-5 w-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 bg-sidebar border-sidebar-border p-6">
            <SheetTitle className="font-heading font-bold text-lg gradient-text mb-1">SolKey</SheetTitle>
            <p className="text-xs text-muted-foreground font-mono mb-6">On-Chain API Key Mgmt</p>
            <NavList activeSection={activeSection} onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
        <h2 className="font-heading font-bold text-sm gradient-text">SolKey</h2>
        <span className="font-mono text-xs text-muted-foreground flex-1">#{activeSection}</span>
        <ThemeToggle />
      </div>
    </>
  );
};

export { SideNav, sections };
export type { Section };
