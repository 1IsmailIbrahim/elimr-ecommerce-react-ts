import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const AdminHeader = ({ title, description, children }: { title: string; description?: string; children?: ReactNode }) => (
  <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <h1 className="font-display text-3xl font-normal tracking-tight">{title}</h1>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
    </div>
    {children && <div className="flex flex-wrap gap-2">{children}</div>}
  </div>
);

export const Panel = ({ title, action, children, className }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) => (
  <section className={cn("min-w-0 rounded-lg border bg-card", className)}>
    {title && (
      <header className="flex items-center justify-between border-b px-5 py-3.5">
        <h2 className="text-sm font-semibold">{title}</h2>
        {action}
      </header>
    )}
    {children}
  </section>
);

export const Table = ({ children }: { children: ReactNode }) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[640px] text-sm [&_td]:px-5 [&_td]:py-3 [&_th]:px-5 [&_th]:py-3 [&_th]:text-left [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground [&_tbody_tr]:border-t [&_tbody_tr:hover]:bg-accent/40">
      {children}
    </table>
  </div>
);

export const Pill = ({ tone = "neutral", children }: { tone?: "neutral" | "success" | "warning"; children: ReactNode }) => (
  <span
    className={cn(
      "inline-flex rounded-sm px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
      tone === "success" && "bg-success/15 text-success",
      tone === "warning" && "bg-warning/15 text-warning",
      tone === "neutral" && "bg-secondary text-muted-foreground"
    )}
  >
    {children}
  </span>
);
