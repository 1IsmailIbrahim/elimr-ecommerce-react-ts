import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Heart, LayoutDashboard, LogOut, Menu, Package, Search as SearchIcon, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetDescription } from "@/components/ui/sheet";
import { useGetCartQuery } from "@/app/services/cartApiSlice";
import { resetApis } from "@/app/store";
import { clearSession, initials, useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import ModeToggle from "./mode-toggle";
import Search from "./Search";
import Logo from "./Logo";
import DemoBar from "./DemoBar";

const links = [
  { to: "/products", label: "Shop all" },
  { to: "/categories", label: "Categories" },
  { to: "/brands", label: "Brands" },
];

const navClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
    isActive && "text-foreground after:absolute after:-bottom-[22px] after:left-0 after:h-px after:w-full after:bg-foreground"
  );

const Navbar = () => {
  const { user, isLoggedIn, isAdmin, isCustomer } = useSession();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { data: cart } = useGetCartQuery(undefined, { skip: !isCustomer });
  const cartCount = cart?.data?.products?.reduce((n, item) => n + item.count, 0) ?? 0;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const signOut = () => {
    clearSession();
    resetApis();
    navigate("/");
  };

  return (
    <>
      <DemoBar />
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="container flex h-16 items-center gap-4">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="-ml-2 md:hidden" aria-label="Open menu">
                <Menu className="!size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="gap-0 p-0">
              <div className="flex h-16 items-center border-b px-5">
                <SheetTitle asChild>
                  <span>
                    <Logo />
                  </span>
                </SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
              </div>
              <nav className="flex flex-col p-2" onClick={() => setMenuOpen(false)}>
                <Link to="/" className="rounded-md px-3 py-3 text-[15px] font-medium hover:bg-accent">
                  Home
                </Link>
                {links.map((l) => (
                  <Link key={l.to} to={l.to} className="rounded-md px-3 py-3 text-[15px] font-medium hover:bg-accent">
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto border-t p-4 text-sm" onClick={() => setMenuOpen(false)}>
                {isLoggedIn ? (
                  <div className="flex flex-col gap-1">
                    <p className="px-3 pb-2 text-muted-foreground">
                      Signed in as <span className="font-medium text-foreground">{user?.name}</span>
                    </p>
                    {isCustomer && (
                      <Link to="/profile" className="rounded-md px-3 py-2.5 hover:bg-accent">
                        My account
                      </Link>
                    )}
                    {isAdmin && (
                      <Link to="/dashboard" className="rounded-md px-3 py-2.5 hover:bg-accent">
                        Dashboard
                      </Link>
                    )}
                    <button onClick={signOut} className="rounded-md px-3 py-2.5 text-left hover:bg-accent">
                      Sign out
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Button asChild variant="outline">
                      <Link to="/login">Sign in</Link>
                    </Button>
                    <Button asChild>
                      <Link to="/register">Create account</Link>
                    </Button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>

          <Logo className="md:mr-6" />

          <nav className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={navClass}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <button
              onClick={() => setSearchOpen(true)}
              className="mr-2 hidden h-9 w-56 items-center gap-2 rounded-md border bg-card px-3 text-sm text-muted-foreground transition-colors hover:border-foreground/30 lg:flex"
            >
              <SearchIcon className="h-4 w-4" />
              Search products
              <kbd className="ml-auto rounded border px-1.5 font-sans text-[10px] font-medium">Ctrl K</kbd>
            </button>
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSearchOpen(true)} aria-label="Search">
              <SearchIcon className="!size-[18px]" />
            </Button>
            <ModeToggle />

            {isLoggedIn ? (
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Account menu">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                      {initials(user?.name)}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="font-normal">
                    <p className="text-sm font-semibold">{user?.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {isCustomer && (
                    <>
                      <DropdownMenuItem asChild>
                        <Link to="/profile">
                          <User className="mr-2 h-4 w-4" /> Account
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/profile/order-history">
                          <Package className="mr-2 h-4 w-4" /> Orders
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/profile/wishlist">
                          <Heart className="mr-2 h-4 w-4" /> Wishlist
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  {isAdmin && (
                    <DropdownMenuItem asChild>
                      <Link to="/dashboard">
                        <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={signOut}>
                    <LogOut className="mr-2 h-4 w-4" /> Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                <Link to="/login">Sign in</Link>
              </Button>
            )}

            {!isAdmin && (
              <Button asChild variant="ghost" size="icon" className="relative" aria-label="Cart">
                <Link to={isLoggedIn ? "/cart" : "/login"}>
                  <ShoppingBag className="!size-[18px]" />
                  {cartCount > 0 && (
                    <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-brand-foreground">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </Button>
            )}
          </div>
        </div>
      </header>
      <Search isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

export default Navbar;
