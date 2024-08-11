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
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
} from "@/components/ui/table";
import { Link } from "react-router-dom";
import {
  Home,
  LineChart,
  Package,
  Package2,
  ShoppingCart,
  Users,
} from "lucide-react";
import { AvatarFallback, Avatar, AvatarImage } from "@/components/ui/avatar";
import ModeToggle from "@/components/utils/mode-toggle";

const Dashboard = () => {
  const [activePage, setActivePage] = useState("dashboard");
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
                  activePage === "dashboard"
                    ? "bg-muted text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
                onClick={() => handlePageChange("dashboard")}
              >
                <Home className="h-4 w-4" />
                Dashboard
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
              {activePage === "dashboard"
                ? "Dashboard"
                : activePage === "orders"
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
        {activePage === "dashboard" && (
          <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
            <div className="border shadow-sm rounded-lg p-2">
              <Card x-chunk="dashboard-06-chunk-0">
                <CardHeader>
                  <CardTitle>Dashboard</CardTitle>
                  <CardDescription>
                    Manage your business and view performance metrics.
                  </CardDescription>
                </CardHeader>
                <CardContent />
              </Card>
            </div>
          </main>
        )}
        {activePage === "orders" && (
          <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
            <div className="border shadow-sm rounded-lg p-2">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">Order</TableHead>
                    <TableHead className="min-w-[150px]">Customer</TableHead>
                    <TableHead className="hidden md:table-cell">
                      Channel
                    </TableHead>
                    <TableHead className="hidden md:table-cell">Date</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="hidden sm:table-cell">
                      Status
                    </TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody />
              </Table>
            </div>
          </main>
        )}
        {activePage === "products" && (
          <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
            <div className="border shadow-sm rounded-lg p-2">
              <Card x-chunk="dashboard-06-chunk-0">
                <CardHeader>
                  <CardTitle>Products</CardTitle>
                  <CardDescription>
                    Manage your products and view their sales performance.
                  </CardDescription>
                </CardHeader>
                <CardContent />
              </Card>
            </div>
          </main>
        )}
        {activePage === "customers" && (
          <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
            <div className="border shadow-sm rounded-lg p-2">
              <Card x-chunk="dashboard-06-chunk-0">
                <CardHeader>
                  <CardTitle>Customers</CardTitle>
                  <CardDescription>
                    Manage your customers and view their order history.
                  </CardDescription>
                </CardHeader>
                <CardContent />
              </Card>
            </div>
          </main>
        )}
        {activePage === "analytics" && (
          <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
            <div className="border shadow-sm rounded-lg p-2">
              <Card x-chunk="dashboard-06-chunk-0">
                <CardHeader>
                  <CardTitle>Analytics</CardTitle>
                  <CardDescription>
                    View performance metrics and insights for your business.
                  </CardDescription>
                </CardHeader>
                <CardContent />
              </Card>
            </div>
          </main>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
