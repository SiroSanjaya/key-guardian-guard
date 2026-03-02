import { ReactNode } from "react";
import { motion } from "framer-motion";

interface BlueprintSectionProps {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
}

const BlueprintSection = ({ id, number, title, children }: BlueprintSectionProps) => {
  return (
    <motion.section
      id={id}
      className="scroll-mt-8 mb-16"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <motion.div
        className="flex items-center gap-4 mb-6"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <span className="font-mono text-sm text-primary bg-primary/10 px-3 py-1 rounded-md">{number}</span>
        <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground">{title}</h2>
      </motion.div>
      <div className="text-secondary-foreground leading-relaxed space-y-4">{children}</div>
      <div className="section-divider mt-12" />
    </motion.section>
  );
};

export default BlueprintSection;
