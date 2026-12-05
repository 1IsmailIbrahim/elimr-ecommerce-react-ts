import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarsProps {
  value?: number;
  size?: "sm" | "md";
  className?: string;
}

const Stars = ({ value = 0, size = "sm", className }: StarsProps) => {
  const rounded = Math.round(value);
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-label={`${value.toFixed(1)} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn(
            size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5",
            i < rounded ? "fill-foreground text-foreground" : "fill-transparent text-muted-foreground/50"
          )}
        />
      ))}
    </span>
  );
};

export default Stars;
