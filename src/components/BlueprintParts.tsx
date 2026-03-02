import { motion } from "framer-motion";

const InfoCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <motion.div
    className="bg-card border border-border rounded-lg p-5 my-4"
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.4, ease: "easeOut" }}
  >
    <h4 className="font-heading font-semibold text-foreground mb-2">{title}</h4>
    <div className="text-sm text-secondary-foreground">{children}</div>
  </motion.div>
);

const Diagram = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    className="bg-secondary border border-border rounded-lg p-6 my-4 font-mono text-sm text-center text-foreground overflow-x-auto"
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.45, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const Badge = ({ children, variant = "default" }: { children: React.ReactNode; variant?: "default" | "green" | "purple" }) => {
  const styles = {
    default: "bg-secondary text-secondary-foreground",
    green: "bg-primary/15 text-primary",
    purple: "bg-accent/15 text-accent",
  };
  return <span className={`inline-block px-2 py-0.5 rounded text-xs font-mono ${styles[variant]}`}>{children}</span>;
};

export { InfoCard, Diagram, Badge };
