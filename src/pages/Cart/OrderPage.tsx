import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CreditCard, Truck } from "lucide-react";
import { useGetAddressListQuery } from "@/app/services/addressesSlice";
import {
  useClearCartMutation,
  useGetCartQuery,
} from "@/app/services/cartApiSlice";
import {
  useCreateCardOrderMutation,
  useCreateCashOrderMutation,
} from "@/app/services/orederSlice";
import { CreateOrderPayload } from "@/interfaces";
import { useToast } from "@/components/ui/use-toast";
import OrderPageSkeleton from "@/components/skeleton/OrderPageSkeleton";
import { useNavigate } from "react-router-dom";

const OrderPage = () => {
  const { toast } = useToast();
  const [clearCart] = useClearCartMutation();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("visa");
  const [selectedAddress, setSelectedAddress] = useState("");
  const [shippingCost, setShippingCost] = useState(7);
  const [totalPrice, setTotalPrice] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const {
    data: addressData,
    isLoading: addressLoading,
    isError: addressError,
  } = useGetAddressListQuery();

  const {
    data: cartData,
    isLoading: cartLoading,
    isError: cartError,
  } = useGetCartQuery();

  const [createCashOrder] = useCreateCashOrderMutation();
  const [createCardOrder] = useCreateCardOrderMutation();

  useEffect(() => {
    if (paymentMethod === "cash") {
      setShippingCost(10);
    } else {
      setShippingCost(7);
    }
  }, [paymentMethod]);

  useEffect(() => {
    if (cartData && cartData.data) {
      const discountedTotal = cartData.data.totalAfterDiscount ?? 0;
      const total =
        discountedTotal > 0
          ? discountedTotal + shippingCost
          : (cartData.data.totalCartPrice ?? 0) + shippingCost;
      setTotalPrice(total);
    }
  }, [cartData, shippingCost]);

  if (addressLoading || cartLoading) {
    return <OrderPageSkeleton />;
  }

  if (addressError || cartError) {
    setError("Error loading data. Please try again later.");
    return <p>{error}</p>;
  }

  const handleComplete = async () => {
    if (!cartData?.data._id || !selectedAddress) {
      toast({
        title: "Cart ID or address is missing.",
        variant: "destructive",
      });
      return;
    }

    const address = addressData?.data.find(
      (address) => address._id === selectedAddress
    );
    if (!address) {
      toast({
        title: "Selected address not found.",
        variant: "destructive",
      });
      return;
    }

    const payload: CreateOrderPayload = {
      productId: cartData.data._id,
      body: {
        alias: address.alias,
        details: address.details,
        phone: address.phone,
        city: address.city,
      },
    };

    try {
      if (paymentMethod === "cash") {
        await createCashOrder({
          id: cartData.data._id,
          body: payload,
        }).unwrap();
        toast({
          title: "Cash order created successfully",
          variant: "success",
        });
        setTimeout(() => {
          clearCart().unwrap();
          navigate("/profile/order-history");
        }, 2000);
      } else {
        const result = await createCardOrder({
          id: cartData.data._id,
        }).unwrap();
        window.open(result.session.url, "_blank");
        toast({
          title: "Card order initiated successfully",
          variant: "success",
        });
        setTimeout(() => {
          clearCart().unwrap();
        }, 2000);
      }
    } catch (error) {
      toast({
        title: "Error completing the purchase",
        variant: "destructive",
      });
      console.error("Error completing the purchase", error);
    }
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="container mx-auto p-4 min-h-[calc(100vh-(189px))]">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            Order Confirmation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">Payment Method</h3>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="visa" id="visa" />
                <Label htmlFor="visa" className="flex items-center">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Visa
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="cash" id="cash" />
                <Label htmlFor="cash" className="flex items-center">
                  <Truck className="mr-2 h-4 w-4" />
                  Cash on Delivery
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Delivery Address</h3>
            <Select value={selectedAddress} onValueChange={setSelectedAddress}>
              <SelectTrigger>
                <SelectValue placeholder="Select a delivery address" />
              </SelectTrigger>
              <SelectContent>
                {addressData?.data?.map((address) => (
                  <SelectItem key={address._id} value={address._id}>
                    {`${address.city}, ${address.alias}, ${address.details}`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Products</h3>
            <div className="bg-muted/10 p-4 rounded-md">
              {cartData?.data?.products.length ? (
                cartData.data.products.map((product) => (
                  <p key={product._id} className="text-md font-medium">
                    {product.product.title}
                  </p>
                ))
              ) : (
                <p>No products found.</p>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Order Summary</h3>
            <div className=" p-4 rounded-md">
              {cartData?.data ? (
                <>
                  <p>
                    Subtotal:{" "}
                    {cartData.data.totalCartPrice !== undefined ? (
                      <span
                        className={`${
                          cartData.data.totalAfterDiscount !== undefined &&
                          cartData.data.totalAfterDiscount > 0
                            ? "line-through text-slate-600/70 dark:text-white/15"
                            : ""
                        }`}
                      >
                        ${cartData.data.totalCartPrice.toFixed(2)}
                      </span>
                    ) : (
                      "Not available"
                    )}
                  </p>
                  {cartData.data.totalAfterDiscount !== undefined &&
                  cartData.data.totalAfterDiscount > 0 ? (
                    <p>
                      Discounted Subtotal: $
                      {cartData.data.totalAfterDiscount.toFixed(2)}
                    </p>
                  ) : null}
                  <p>Shipping: ${shippingCost}</p>
                  <p className="font-semibold">
                    Total: ${totalPrice.toFixed(2)}
                  </p>
                </>
              ) : (
                <p>Loading...</p>
              )}
            </div>
          </div>

          {error && <p className="text-red-500">{error}</p>}
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleComplete}>Complete Purchase</Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default OrderPage;
