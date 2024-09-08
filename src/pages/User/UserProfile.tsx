import { User, MapPin, CreditCard, Package, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Outlet, NavLink } from "react-router-dom";

export default function UserProfile() {
  return (
    <div className="min-h-[calc(100vh-189px)] container">
      <div className="py-4">
        <div className="flex space-x-2">
          <NavLink to="/profile" end>
            {({ isActive }) => (
              <Button variant={isActive ? "default" : "outline"}>
                <User className="mr-2 h-4 w-4" /> Personal Information
              </Button>
            )}
          </NavLink>
          <NavLink to="shipping">
            {({ isActive }) => (
              <Button variant={isActive ? "default" : "outline"}>
                <MapPin className="mr-2 h-4 w-4" /> Shipping Address
              </Button>
            )}
          </NavLink>
          <NavLink to="payment">
            {({ isActive }) => (
              <Button variant={isActive ? "default" : "outline"}>
                <CreditCard className="mr-2 h-4 w-4" /> Payment Methods
              </Button>
            )}
          </NavLink>
          <NavLink to="order-history">
            {({ isActive }) => (
              <Button variant={isActive ? "default" : "outline"}>
                <Package className="mr-2 h-4 w-4" /> Order History
              </Button>
            )}
          </NavLink>
          <NavLink to="wishlist">
            {({ isActive }) => (
              <Button variant={isActive ? "default" : "outline"}>
                <Heart className="mr-2 h-4 w-4" /> Wishlist
              </Button>
            )}
          </NavLink>
        </div>
        <div className="mt-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
