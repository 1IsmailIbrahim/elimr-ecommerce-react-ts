import { ReactNode } from "react";

interface SectionProps {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
}

const Section = ({ title, description, action, children }: SectionProps) => (
  <section className="rounded-lg border bg-card">
    <header className="flex items-start justify-between gap-4 border-b px-5 py-4 md:px-6">
      <div>
        <h2 className="text-base font-semibold">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
      </div>
      {action}
    </header>
    <div className="p-5 md:p-6">{children}</div>
  </section>
);

export default Section;
