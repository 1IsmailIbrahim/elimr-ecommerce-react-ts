import { useState } from "react";
import { Link, NavLink, Outlet, ScrollRestoration, useNavigate } from "react-router-dom";
import { BarChart3, Boxes, ExternalLink, LogOut, Menu, Package, Shapes, Tags, Users } from "lucide-react";
import { resetApis } from "@/app/store";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import Logo from "@/components/utils/Logo";
import ModeToggle from "@/components/utils/mode-toggle";
import { clearSession, initials, useSession } from "@/lib/session";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/dashboard", label: "Overview", icon: BarChart3, end: true },
  { to: "/dashboard/orders", label: "Orders", icon: Package },
  { to: "/dashboard/products", label: "Products", icon: Boxes },
  { to: "/dashboard/categories", label: "Categories", icon: Shapes },
  { to: "/dashboard/brands", label: "Brands", icon: Tags },
  { to: "/dashboard/customers", label: "Customers", icon: Users },
];

const AdminLayout = () => {
  const { user } = useSession();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const signOut = () => {
    clearSession();
    resetApis();
    navigate("/");
  };

  const links = (
    <nav className="grid gap-0.5" onClick={() => setOpen(false)}>
      {nav.map((n) => (
        <NavLink
          key={n.to}
          to={n.to}
          end={n.end}
          className={({ isActive }) =>
            cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              isActive ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground"
            )
          }
        >
          <n.icon className="h-4 w-4" />
          {n.label}
        </NavLink>
      ))}
    </nav>
  );

  const footer = (
    <div className="border-t p-3">
      <div className="flex items-center gap-3 px-2 py-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
          {initials(user?.name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{user?.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
        </div>
        <button onClick={signOut} className="rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-foreground" aria-label="Sign out">
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="sticky top-0 hidden h-dvh flex-col border-r bg-card lg:flex">
        <div className="flex h-16 items-center gap-2 px-5">
          <Logo to="/dashboard" className="text-2xl" />
          <span className="rounded-sm bg-secondary px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Admin</span>
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-4">{links}</div>
        {footer}
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/90 px-5 backdrop-blur md:px-8">
          <Button variant="ghost" size="icon" className="-ml-2 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu className="!size-5" />
          </Button>
          <Logo to="/dashboard" className="text-2xl lg:hidden" />
          <div className="ml-auto flex items-center gap-1">
            <Button asChild variant="ghost" size="sm">
              <Link to="/">
                View store <ExternalLink />
              </Link>
            </Button>
            <ModeToggle />
          </div>
        </header>
        <main className="px-5 py-8 md:px-8 md:py-10">
          <Outlet />
        </main>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="gap-0 p-0">
          <div className="flex h-16 items-center px-5">
            <SheetTitle asChild>
              <span>
                <Logo to="/dashboard" />
              </span>
            </SheetTitle>
            <SheetDescription className="sr-only">Dashboard navigation</SheetDescription>
          </div>
          <div className="flex-1 px-3 py-2">{links}</div>
          {footer}
        </SheetContent>
      </Sheet>
      <ScrollRestoration />
    </div>
  );
};

export default AdminLayout;
