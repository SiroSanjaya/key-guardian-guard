import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, type Easing } from "framer-motion";
import solkeyPreview from "@/assets/solkey-demo-preview.jpg";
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
import Section11 from "@/components/sections/Section11";

const ease: Easing = [0.25, 0.1, 0.25, 1];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease } },
};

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

      <main className="lg:ml-64 max-w-4xl mx-auto px-4 sm:px-6 pt-20 lg:pt-12 pb-12">
        {/* Hero */}
        <motion.header
          className="mb-16"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4">
            {["Solana Hackathon", "Anchor Framework", "Devnet Live"].map((label, i) => {
              const colors = ["bg-primary/15 text-primary", "bg-accent/15 text-accent", "bg-destructive/15 text-destructive"];
              return (
                <motion.span
                  key={label}
                  className={`font-mono text-xs ${colors[i]} px-3 py-1 rounded-full`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * i, duration: 0.4 }}
                >
                  {label}
                </motion.span>
              );
            })}
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-4"
          >
            <span className="gradient-text-accent">SolKey</span>
            <br />
            <span className="text-foreground">On-Chain API Key Management</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
            A production-grade system that replaces Web2 backend API authentication infrastructure with trustless, 
            transparent, on-chain Rust programs on Solana. Rate limiting, permissions, revocation — all verifiable.
          </motion.p>

          {/* Web2 vs Solana Comparison */}
          <motion.div variants={scaleIn} className="rounded-lg border border-border bg-card overflow-hidden mb-8">
            <div className="px-4 py-3 border-b border-border bg-muted/30">
              <h3 className="font-heading font-semibold text-sm text-foreground">⚡ Why On-Chain? — Web2 vs SolKey</h3>
            </div>
            <div className="grid grid-cols-3 text-[10px] sm:text-xs font-mono overflow-x-auto">
              <div className="px-4 py-2.5 border-b border-border text-muted-foreground font-semibold">Feature</div>
              <div className="px-4 py-2.5 border-b border-l border-border text-destructive/80 font-semibold">Web2 (Traditional)</div>
              <div className="px-4 py-2.5 border-b border-l border-border text-primary font-semibold">SolKey (On-Chain)</div>
              
              {[
                ["Key Storage", "PostgreSQL/Redis", "PDA Accounts"],
                ["Auth Flow", "Middleware → DB lookup", "On-chain hash verify"],
                ["Rate Limiting", "Redis counters", "Slot-based windows"],
                ["Permissions", "JSON scopes in DB", "u16 bitfield on-chain"],
                ["Revocation", "Soft-delete + cache flush", "Instant state change"],
                ["Audit Trail", "Application logs", "Immutable TX history"],
                ["Trust Model", "Trust the operator", "Trustless & verifiable"],
                ["Downtime Risk", "Server/DB failures", "Solana uptime (99.9%)"],
              ].map(([feature, web2, solana], i) => (
                <motion.div
                  key={i}
                  className="contents"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.05, duration: 0.3 }}
                >
                  <div className="px-4 py-2 border-b border-border text-foreground">{feature}</div>
                  <div className="px-4 py-2 border-b border-l border-border text-muted-foreground">{web2}</div>
                  <div className="px-4 py-2 border-b border-l border-border text-primary/90">{solana}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Demo Preview Image */}
          <motion.div variants={scaleIn} className="rounded-lg border border-border overflow-hidden mb-8 glow-green">
            <img
              src={solkeyPreview}
              alt="SolKey Demo — On-Chain API Key Management workflow showing Register Developer, Create API Key, and Revoke steps"
              className="w-full h-auto"
              loading="eager"
            />
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <Link
              to="/demo"
              className="px-6 py-2.5 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity text-center"
            >
              🚀 Try Interactive Demo
            </Link>
            <a
              href={`https://explorer.solana.com/address/J5rjjxVQnWgPyt7t7QHKZcbe5fKzirjpZksHpspiHGBM?cluster=devnet`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-md border border-primary/30 text-primary font-semibold text-sm hover:bg-primary/10 transition-colors text-center"
            >
              🔍 View Program on Explorer
            </a>
          </motion.div>
          <motion.div variants={fadeUp} className="font-mono text-[10px] sm:text-xs text-muted-foreground flex flex-wrap gap-2 sm:gap-4 mt-4">
            <span>11 sections</span>
            <span className="text-border">•</span>
            <span>~300 bytes total account rent</span>
            <span className="text-border">•</span>
            <span>6 instructions</span>
            <span className="text-border">•</span>
            <span>Program ID: J5rjj...HGBMs</span>
          </motion.div>
          <div className="section-divider mt-10" />
        </motion.header>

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
        <Section11 />

        {/* Footer */}
        <footer className="text-center py-12 text-muted-foreground text-sm font-mono">
          <p>SolKey — Built for the "Rebuild Backend Systems as On-Chain Rust Programs" Challenge</p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
