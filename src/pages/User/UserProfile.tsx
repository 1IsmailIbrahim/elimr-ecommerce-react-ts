import { useState } from "react";
import { User, MapPin, CreditCard, Package, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import PersonalInformation from "./PersonalInformation";
import ShippingAddress from "./ShippingAddress";
import PaymentMethods from "./PaymentMethods";
import OrderHistory from "./OrderHistory";
import ProductReviews from "./ProductReviews";

export default function UserProfile() {
  const [activeTab, setActiveTab] = useState<string>("information");

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <div className="min-h-[calc(100vh-189px)] container">
      <div className="py-4">
        <div className="flex space-x-2">
          <Button
            variant={activeTab === "information" ? "default" : "outline"}
            onClick={() => handleTabClick("information")}
          >
            <User className="mr-2 h-4 w-4" /> Personal Information
          </Button>
          <Button
            variant={activeTab === "shipping" ? "default" : "outline"}
            onClick={() => handleTabClick("shipping")}
          >
            <MapPin className="mr-2 h-4 w-4" /> Shipping Address
          </Button>
          <Button
            variant={activeTab === "payment" ? "default" : "outline"}
            onClick={() => handleTabClick("payment")}
          >
            <CreditCard className="mr-2 h-4 w-4" /> Payment Methods
          </Button>
          <Button
            variant={activeTab === "order" ? "default" : "outline"}
            onClick={() => handleTabClick("order")}
          >
            <Package className="mr-2 h-4 w-4" /> Order History
          </Button>
          <Button
            variant={activeTab === "reviews" ? "default" : "outline"}
            onClick={() => handleTabClick("reviews")}
          >
            <Star className="mr-2 h-4 w-4" /> Product Reviews
          </Button>
        </div>
        <div className="mt-4">
          {activeTab === "information" && <PersonalInformation />}
          {activeTab === "shipping" && <ShippingAddress />}
          {activeTab === "payment" && <PaymentMethods />}
          {activeTab === "order" && <OrderHistory />}
          {activeTab === "reviews" && <ProductReviews />}
        </div>
      </div>
    </div>
  );
}
