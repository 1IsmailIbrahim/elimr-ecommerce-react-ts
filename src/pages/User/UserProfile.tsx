import { User, MapPin, Package, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Outlet, NavLink } from "react-router-dom";

export default function UserProfile() {
  return (
    <div className="min-h-[calc(100vh-189px)] container mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="flex flex-col space-y-4 md:space-y-0 md:flex-row md:space-x-4">
          <NavLink to="/profile" end>
            {({ isActive }) => (
              <Button
                variant={isActive ? "default" : "outline"}
                className="w-full text-left"
              >
                <span className="hidden lg:inline">
                  <User className="mr-2 h-4 w-4" />
                </span>
                Personal Information
              </Button>
            )}
          </NavLink>
          <NavLink to="shipping">
            {({ isActive }) => (
              <Button
                variant={isActive ? "default" : "outline"}
                className="w-full text-left"
              >
                <span className="hidden lg:inline">
                  <MapPin className="mr-2 h-4 w-4" />
                </span>
                Shipping Address
              </Button>
            )}
          </NavLink>
          <NavLink to="order-history">
            {({ isActive }) => (
              <Button
                variant={isActive ? "default" : "outline"}
                className="w-full text-left"
              >
                <span className="hidden lg:inline">
                  <Package className="mr-2 h-4 w-4" />
                </span>
                Order History
              </Button>
            )}
          </NavLink>
          <NavLink to="wishlist">
            {({ isActive }) => (
              <Button
                variant={isActive ? "default" : "outline"}
                className="w-full text-left"
              >
                <span className="hidden lg:inline">
                  <Heart className="mr-2 h-4 w-4" />
                </span>
                Wishlist
              </Button>
            )}
          </NavLink>
        </div>
        <div className="col-span-1 md:col-span-2 lg:col-span-3 mt-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
