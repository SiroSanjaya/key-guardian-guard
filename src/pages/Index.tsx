import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { SideNav, sections } from "@/components/SideNav";
import Section01 from "@/components/sections/Section01";
import Section02 from "@/components/sections/Section02";
import Section03 from "@/components/sections/Section03";
import Section04 from "@/components/sections/Section04";
import Section05 from "@/components/sections/Section05";
import Section06 from "@/components/sections/Section06";
import Section07 from "@/components/sections/Section07";
import Section08 from "@/components/sections/Section08";
import Section09 from "@/components/sections/Section09";
import Section10 from "@/components/sections/Section10";

const Index = () => {
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SideNav activeSection={activeSection} />

      <main className="lg:ml-64 max-w-4xl mx-auto px-6 py-12">
        {/* Hero */}
        <header className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs bg-primary/15 text-primary px-3 py-1 rounded-full">Solana Hackathon</span>
            <span className="font-mono text-xs bg-accent/15 text-accent px-3 py-1 rounded-full">Anchor Framework</span>
          </div>
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            <span className="gradient-text-accent">SolKey</span>
            <br />
            <span className="text-foreground">On-Chain API Key Management</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            A production-grade system that replaces Web2 backend API authentication infrastructure with trustless, 
            transparent, on-chain Rust programs on Solana. Rate limiting, permissions, revocation — all verifiable.
          </p>
          <div className="flex items-center gap-4 mt-6">
            <Link
              to="/demo"
              className="px-6 py-2.5 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              🚀 Try Interactive Demo
            </Link>
            <div className="font-mono text-xs text-muted-foreground flex gap-4">
              <span>10 sections</span>
              <span className="text-border">•</span>
              <span>~300 bytes total account rent</span>
              <span className="text-border">•</span>
              <span>6 instructions</span>
            </div>
          </div>
          <div className="section-divider mt-10" />
        </header>

        {/* Sections */}
        <Section01 />
        <Section02 />
        <Section03 />
        <Section04 />
        <Section05 />
        <Section06 />
        <Section07 />
        <Section08 />
        <Section09 />
        <Section10 />

        {/* Footer */}
        <footer className="text-center py-12 text-muted-foreground text-sm font-mono">
          <p>SolKey — Built for the "Rebuild Backend Systems as On-Chain Rust Programs" Challenge</p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
