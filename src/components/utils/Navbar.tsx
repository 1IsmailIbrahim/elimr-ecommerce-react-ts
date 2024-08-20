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
} from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import ModeToggle from "./mode-toggle";
import Search from "./Search";

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hasToken, setHasToken] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setHasToken(!!token);
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setHasToken(false);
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
    <header className="w-full bg-slate-200 dark:bg-black">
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
                {/* Conditionally render Cart or Register icon */}
                <DropdownMenuItem className="py-2">
                  <Link
                    to={hasToken ? "/cart" : "/register"}
                    className="w-full"
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-full justify-start text-lg font-medium"
                    >
                      {hasToken ? (
                        <>
                          <ShoppingCart className="h-5 w-5" />
                          <span className="ml-2">Cart</span>
                        </>
                      ) : (
                        <>
                          <LogIn className="h-5 w-5" />
                          <span className="ml-2">Register</span>
                        </>
                      )}
                    </Button>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="py-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-full justify-start text-lg font-medium"
                  >
                    <User className="h-5 w-5" />
                    <span className="ml-2">Profile</span>
                  </Button>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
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
          <Link to={hasToken ? "/cart" : "/register"}>
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:flex rounded-full"
            >
              {hasToken ? (
                <ShoppingCart className="h-5 w-5" />
              ) : (
                <LogIn className="h-5 w-5" />
              )}
              <span className="sr-only">{hasToken ? "Cart" : "Register"}</span>
            </Button>
          </Link>
          <ModeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="hidden md:flex rounded-full"
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder-user.jpg" alt="User" />
                  <AvatarFallback>ER</AvatarFallback>
                </Avatar>
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <NavLink to="/profile" className="flex items-center gap-2">
                  <div className="h-4 w-4" />
                  <span>Profile</span>
                </NavLink>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <NavLink to="/settings" className="flex items-center gap-2">
                  <div className="h-4 w-4" />
                  <span>Settings</span>
                </NavLink>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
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
        </div>
      </div>
      <Search isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </header>
  );
};

export default Navbar;
