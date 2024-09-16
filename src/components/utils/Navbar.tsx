import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Search as SearchIcon,
  ShoppingBag,
  ShoppingCart,
  Menu,
  User,
  LogOut,
  LogIn,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import ModeToggle from "./mode-toggle";
import Search from "./Search";

interface User {
  name: string;
  role?: string;
}

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hasToken, setHasToken] = useState(!!localStorage.getItem("token"));
  const [user, setUser] = useState<User | null>(null);

  const navigate = useNavigate();

  // Handle token and user changes in localStorage
  useEffect(() => {
    const updateUserData = () => {
      const token = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");

      setHasToken(!!token);

      if (storedUser) {
        try {
          const parsedUser: User = JSON.parse(storedUser);
          setUser(parsedUser);
        } catch (error) {
          console.error("Failed to parse user data:", error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    updateUserData();

    window.addEventListener("storage", updateUserData);

    return () => {
      window.removeEventListener("storage", updateUserData);
    };
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setHasToken(false);
    setUser(null);
    navigate("/login");
  };

  const closeDropdown = () => {
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      closeDropdown();
    };

    const handleScroll = () => {
      closeDropdown();
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="w-full bg-slate-200  dark:bg-background">
      <div className="container flex h-16 w-full items-center justify-between px-4 md:px-6">
        <Link to="/" className="flex items-center gap-2">
          <ShoppingBag className="h-6 w-6" />
          <span className="text-lg font-semibold">Elimr Store</span>
        </Link>
        <div className="flex items-center gap-2 md:gap-4">
          {/* SM Dropdown Menu */}
          <div className="items-center gap-4 flex md:hidden">
            <DropdownMenu
              open={isDropdownOpen}
              onOpenChange={setIsDropdownOpen}
            >
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-[90vw] max-w-xs p-4 rounded-lg"
              >
                <DropdownMenuSeparator />
                <DropdownMenuItem className="py-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-full justify-start text-lg font-medium"
                    onClick={() => setIsSearchOpen(true)}
                  >
                    <SearchIcon className="h-5 w-5" />
                    <span className="ml-2">Search</span>
                  </Button>
                </DropdownMenuItem>
                <DropdownMenuItem className="py-2 hover:bg-muted">
                  <Link
                    to={hasToken ? "/cart" : "/register"}
                    className="w-full"
                  >
                    <NavLink
                      to="/cart"
                      className="w-full flex items-center justify-start text-lg font-medium"
                    >
                      {hasToken && user?.role !== "admin" && (
                        <>
                          <ShoppingCart className="h-5 w-5" />
                          <span className="ml-2">Cart</span>
                        </>
                      )}
                    </NavLink>
                  </Link>
                </DropdownMenuItem>
                {user?.role && user.role !== "admin" && (
                  <DropdownMenuItem className="py-2 hover:bg-muted">
                    <NavLink
                      to="/profile"
                      className="w-full flex items-center justify-start text-lg font-medium"
                    >
                      <User className="h-5 w-5" />
                      <span className="ml-2">Profile</span>
                    </NavLink>
                  </DropdownMenuItem>
                )}
                {user?.role && user.role == "admin" && (
                  <>
                    <DropdownMenuItem>
                      <NavLink
                        to="/Dashboard"
                        className="w-full flex items-center justify-start text-lg font-medium"
                      >
                        <LayoutDashboard className="h-5 w-5" />
                        <span className="ml-2">Dashboard</span>
                      </NavLink>
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuItem className="py-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-full justify-start text-lg font-medium"
                    onClick={handleSignOut}
                  >
                    <LogOut className="h-5 w-5" />
                    <span className="ml-2">Sign out</span>
                  </Button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          {/* MD+ Buttons */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden md:flex rounded-full"
            onClick={() => setIsSearchOpen(true)}
          >
            <SearchIcon className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </Button>
          {/* Conditionally render Cart or Register button */}
          {hasToken && user?.role !== "admin" && (
            <Link to="/cart">
              <Button
                variant="ghost"
                size="icon"
                className="hidden md:flex rounded-full"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="sr-only">Cart</span>
              </Button>
            </Link>
          )}
          <ModeToggle />
          {/* User Avatar or Register Button */}
          {hasToken ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="hidden md:flex rounded-full"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder-user.jpg" alt="User" />
                    <AvatarFallback>
                      {`${user?.name[0].toUpperCase()}${user?.name
                        .slice(-1)
                        .toUpperCase()}` || "UN"}
                    </AvatarFallback>
                  </Avatar>
                  <span className="sr-only">Toggle user menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {user?.role && user.role !== "admin" && (
                  <>
                    <DropdownMenuItem>
                      <NavLink
                        to="/profile"
                        className="flex items-center gap-2"
                      >
                        <User className="h-4 w-4" />
                        <span>Profile</span>
                      </NavLink>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                  </>
                )}
                {user?.role && user.role == "admin" && (
                  <>
                    <DropdownMenuItem>
                      <NavLink
                        to="/Dashboard"
                        className="flex items-center gap-2"
                      >
                        <ShieldCheck className="h-4 w-4" />
                        <span>Dashboard</span>
                      </NavLink>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                  </>
                )}
                <DropdownMenuItem>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-full justify-center font-medium"
                    onClick={handleSignOut}
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="ml-2">Sign out</span>
                  </Button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link to="/register">
              <Button
                variant="ghost"
                size="icon"
                className="hidden md:flex rounded-full"
              >
                <LogIn className="h-5 w-5" />
                <span className="sr-only">Register</span>
              </Button>
            </Link>
          )}
        </div>
      </div>
      <Search isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </header>
  );
};

export default Navbar;
