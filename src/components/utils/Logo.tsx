import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const Logo = ({ className, to = "/" }: { className?: string; to?: string }) => (
  <Link to={to} className={cn("font-display text-[26px] font-medium leading-none tracking-tight", className)}>
    elimr<span className="text-brand">.</span>
  </Link>
);

export default Logo;
