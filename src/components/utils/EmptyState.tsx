import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  text?: string;
  action?: ReactNode;
}

const EmptyState = ({ icon: Icon, title, text, action }: EmptyStateProps) => (
  <div className="flex flex-col items-center rounded-lg border border-dashed px-6 py-16 text-center">
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
      <Icon className="h-5 w-5" strokeWidth={1.75} />
    </div>
    <h3 className="mt-5 text-base font-semibold">{title}</h3>
    {text && <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">{text}</p>}
    {action && <div className="mt-6">{action}</div>}
  </div>
);

export default EmptyState;
