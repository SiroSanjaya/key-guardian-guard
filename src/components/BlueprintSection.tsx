import { ReactNode } from "react";

interface BlueprintSectionProps {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
}

const BlueprintSection = ({ id, number, title, children }: BlueprintSectionProps) => {
  return (
    <section id={id} className="scroll-mt-8 mb-16 animate-fade-in">
      <div className="flex items-center gap-4 mb-6">
        <span className="font-mono text-sm text-primary bg-primary/10 px-3 py-1 rounded-md">{number}</span>
        <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground">{title}</h2>
      </div>
      <div className="text-secondary-foreground leading-relaxed space-y-4">{children}</div>
      <div className="section-divider mt-12" />
    </section>
  );
};

export default BlueprintSection;
