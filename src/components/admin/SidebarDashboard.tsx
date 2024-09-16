import { SetStateAction } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import {
  LineChart,
  Package,
  Package2,
  Shapes,
  ShoppingCart,
  Users,
  Menu,
  Trello,
  LogOut,
  Home,
} from "lucide-react";
import { AvatarFallback, Avatar, AvatarImage } from "@/components/ui/avatar";
import ModeToggle from "@/components/utils/mode-toggle";

interface SidebarLayoutProps {
  children: React.ReactNode;
  activePage: string;
  setActivePage: (page: SetStateAction<string>) => void;
}

const SidebarDashboard = ({
  children,
  activePage,
  setActivePage,
}: SidebarLayoutProps) => {
  const navigate = useNavigate();

  const handlePageChange = (page: SetStateAction<string>) => {
    setActivePage(page);
  };

  const handleSignOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="grid min-h-screen w-full overflow-hidden lg:grid-cols-[280px_1fr]">
      {/* Sidebar */}
      <div className="hidden border-r lg:block">
        <div className="flex flex-col gap-2">
          <div className="flex h-[60px] items-center px-6">
            <Link to="/" className="flex items-center gap-2 font-semibold">
              <Package2 className="h-6 w-6" />
              <span>Elimr Store</span>
            </Link>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-4 text-sm font-medium">
              {[
                "products",
                "orders",
                "categories",
                "brands",
                "customers",
                "analytics",
              ].map((page) => (
                <Link
                  key={page}
                  to="#"
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all ${
                    activePage === page
                      ? "bg-muted text-primary"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                  onClick={() => handlePageChange(page)}
                >
                  {page === "products" && <Package className="h-4 w-4" />}
                  {page === "orders" && (
                    <>
                      <ShoppingCart className="h-4 w-4" />
                    </>
                  )}
                  {page === "categories" && <Shapes className="h-4 w-4" />}
                  {page === "brands" && <Trello className="h-4 w-4" />}
                  {page === "customers" && <Users className="h-4 w-4" />}
                  {page === "analytics" && <LineChart className="h-4 w-4" />}
                  {page.charAt(0).toUpperCase() + page.slice(1)}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col">
        <header className="flex h-14 lg:h-[60px] items-center gap-4 border-b px-6">
          <div className="flex-1">
            <h1 className="font-semibold text-lg">
              {activePage.charAt(0).toUpperCase() + activePage.slice(1)}
            </h1>
          </div>
          <div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="rounded-full lg:hidden">
                  <Menu className="h-6 w-6" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="lg:hidden" align="start">
                {[
                  "products",
                  "orders",
                  "customers",
                  "analytics",
                  "categories",
                ].map((page) => (
                  <DropdownMenuItem key={page} asChild>
                    <Link
                      to="#"
                      onClick={() => handlePageChange(page)}
                      className="flex items-center gap-3"
                    >
                      {page === "products" && <Package className="h-4 w-4" />}
                      {page === "orders" && (
                        <ShoppingCart className="h-4 w-4" />
                      )}
                      {page === "customers" && <Users className="h-4 w-4" />}
                      {page === "analytics" && (
                        <LineChart className="h-4 w-4" />
                      )}
                      {page === "categories" && <Shapes className="h-4 w-4" />}
                      {page.charAt(0).toUpperCase() + page.slice(1)}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="flex items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
            <ModeToggle />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder-user.jpg" alt="User" />
                    <AvatarFallback>ER</AvatarFallback>
                  </Avatar>
                  <span className="sr-only">Toggle user menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-full justify-start font-medium"
                  >
                    <Link to={"/"} className="flex items-center gap-2">
                      <Home className="h-5 w-5" />
                      Home
                    </Link>
                  </Button>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-full justify-start font-medium"
                    onClick={handleSignOut}
                  >
                    <LogOut className="h-5 w-5" />
                    <span className="ml-2">Sign out</span>
                  </Button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
};

export default SidebarDashboard;
