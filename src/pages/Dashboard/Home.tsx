import { SetStateAction, useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  LineChart,
  Package,
  Package2,
  ShoppingCart,
  Users,
} from "lucide-react";
import { AvatarFallback, Avatar, AvatarImage } from "@/components/ui/avatar";
import ModeToggle from "@/components/utils/mode-toggle";
import DashboardOrders from "./Orders";
import DashboardProducts from "./Products";
import DashboardCustomers from "./Customers";

const Dashboard = () => {
  const [activePage, setActivePage] = useState("products"); // Set initial active page to products
  const handlePageChange = (page: SetStateAction<string>) => {
    setActivePage(page);
  };

  return (
    <div className="grid min-h-screen w-full overflow-hidden lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r lg:block">
        <div className="flex flex-col gap-2">
          <div className="flex h-[60px] items-center px-6">
            <Link to="/" className="flex items-center gap-2 font-semibold">
              <Package2 className="h-6 w-6" />
              <span className="">Elimr Store</span>
            </Link>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-4 text-sm font-medium">
              <Link
                to="#"
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all ${
                  activePage === "products"
                    ? "bg-muted text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
                onClick={() => handlePageChange("products")}
              >
                <Package className="h-4 w-4" />
                Products
              </Link>
              <Link
                to="#"
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all ${
                  activePage === "orders"
                    ? "bg-muted text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
                onClick={() => handlePageChange("orders")}
              >
                <ShoppingCart className="h-4 w-4" />
                Orders
                <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                  12
                </Badge>
              </Link>
              <Link
                to="#"
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all ${
                  activePage === "customers"
                    ? "bg-muted text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
                onClick={() => handlePageChange("customers")}
              >
                <Users className="h-4 w-4" />
                Customers
              </Link>
              <Link
                to="#"
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all ${
                  activePage === "analytics"
                    ? "bg-muted text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
                onClick={() => handlePageChange("analytics")}
              >
                <LineChart className="h-4 w-4" />
                Analytics
              </Link>
            </nav>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 lg:h-[60px] items-center gap-4 border-b px-6">
          <Link to="#" className="lg:hidden">
            <Package2 className="h-6 w-6" />
            <span className="sr-only">Home</span>
          </Link>
          <div className="flex-1">
            <h1 className="font-semibold text-lg">
              {activePage === "orders"
                ? "Recent Orders"
                : activePage === "products"
                ? "Products"
                : activePage === "customers"
                ? "Customers"
                : "Analytics"}
            </h1>
          </div>
          <div className="flex items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
            <DropdownMenu>
              <ModeToggle />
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
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Support</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        {activePage === "orders" && <DashboardOrders />}
        {activePage === "products" && <DashboardProducts />}
        {activePage === "customers" && <DashboardCustomers />}
      </div>
    </div>
  );
};

export default Dashboard;
