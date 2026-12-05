import { NavLink, Outlet } from "react-router-dom";
import { Heart, MapPin, Package, UserRound } from "lucide-react";
import PageHeader from "@/components/utils/PageHeader";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";

const tabs = [
  { to: "/profile", label: "Profile", icon: UserRound, end: true },
  { to: "/profile/order-history", label: "Orders", icon: Package },
  { to: "/profile/wishlist", label: "Wishlist", icon: Heart },
  { to: "/profile/shipping", label: "Addresses", icon: MapPin },
];

export default function UserProfile() {
  const { user } = useSession();
  const firstName = user?.name?.split(" ")[0];

  return (
    <>
      <PageHeader title={firstName ? `Hello, ${firstName}` : "My account"} description="Manage your details, orders and saved items." crumbs={[{ label: "Account" }]} />
      <div className="container grid gap-8 lg:grid-cols-[220px_1fr] lg:gap-14">
        <nav className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto border-b px-5 lg:mx-0 lg:flex-col lg:border-0 lg:px-0">
          {tabs.map((t) => (
            <NavLink
              key={t.to}
              to={t.to}
              end={t.end}
              className={({ isActive }) =>
                cn(
                  "flex shrink-0 items-center gap-3 border-b-2 px-3 py-3 text-sm font-medium transition-colors lg:rounded-md lg:border-0 lg:py-2.5",
                  isActive
                    ? "border-foreground text-foreground lg:bg-secondary"
                    : "border-transparent text-muted-foreground hover:text-foreground lg:hover:bg-accent"
                )
              }
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </NavLink>
          ))}
        </nav>
        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </>
  );
}
