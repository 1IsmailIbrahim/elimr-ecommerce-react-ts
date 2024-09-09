import { Button } from "@/components/ui/button";
import { ChevronLeft, ShoppingCart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  useClearCartMutation,
  useGetCartQuery,
  useApplyCouponMutation,
} from "@/app/services/cartApiSlice";
import CartItem from "@/components/Cart/CartItem";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { ICartProduct } from "@/interfaces";
import { useToast } from "@/components/ui/use-toast";

const CartPage = () => {
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState<string>("");
  const { data: cartData, isLoading, isError } = useGetCartQuery();
  const [clearCart] = useClearCartMutation();
  const [applyCoupon] = useApplyCouponMutation();
  const { toast } = useToast();
  const [totalAfterDiscount, setTotalAfterDiscount] = useState<
    number | undefined
  >(0);

  const cartProducts: ICartProduct[] = cartData?.data?.products || [];

  const handleApplyCoupon = async () => {
    try {
      const res = await applyCoupon({ couponName: coupon });
      if (res.data?.data.totalAfterDiscount) {
        const discountedPrice = parseFloat(
          res.data?.data.totalAfterDiscount.toFixed(2)
        );
        const roundedPrice = Math.round(discountedPrice);
        setTotalAfterDiscount(roundedPrice);
      }
      toast({
        title: "Promo code applied successfully!",
        variant: "success",
      });
    } catch (error) {
      toast({
        title: "Error applying promo code",
        variant: "destructive",
      });
      console.error("Error applying promo code:", error);
    }
  };

  const goBack = () => navigate(-1);
  if (isLoading)
    return (
      <div className="container min-h-[calc(100vh-189px)]">Loading...</div>
    );
  if (isError)
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        Error loading Cart data.
      </div>
    );

  return (
    <section className="min-h-[calc(100vh-189px)] container mx-auto space-y-4 py-12 px-4 md:px-6">
      <Button
        className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        variant={"outline"}
        onClick={goBack}
      >
        <ChevronLeft className="h-4 w-4" />
        Back
      </Button>
      <div className="bg-background border rounded-lg shadow-md p-6">
        <div className="flex justify-between">
          <h2 className="text-2xl font-semibold mb-4">Your Cart</h2>
          {cartProducts.length > 0 && (
            <Button variant={"outline"} onClick={() => clearCart()}>
              Clear All
            </Button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {cartProducts.length > 0 ? (
            cartProducts.map((product) => (
              <CartItem key={product._id} product={product} />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-10 px-6">
              <ShoppingCart className="h-12 w-12 text-green-500" />
              <h2 className="text-2xl font-semibold mt-6 mb-2">
                Your cart is empty
              </h2>
              <p className="text-muted-foreground">
                It seems like you haven't added any items to your cart yet.
                Explore our products and start adding items to your cart now!
              </p>
            </div>
          )}
        </div>
        <div className="mt-6">
          <label htmlFor="coupon" className="block text-lg font-semibold">
            Promo Code
          </label>
          <div className="flex items-center gap-2 mt-2">
            <Input
              type="text"
              id="coupon"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              className="w-1/3 border rounded-lg p-2"
              placeholder="Enter promo code"
            />
            <Button onClick={handleApplyCoupon}>Apply</Button>
          </div>
        </div>
        <div className="mt-6 flex justify-between items-center">
          <div className="flex flex-col md:flex-row gap-4">
            <p className="text-lg font-semibold">Total:</p>
            <span className="text-lg font-semibold">
              $
              {(totalAfterDiscount ?? 0) >= 1
                ? totalAfterDiscount?.toFixed(2)
                : cartData?.data.totalCartPrice.toFixed(2)}
            </span>
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <Link to="/products">
              <Button variant="outline">Continue Shopping</Button>
            </Link>
            <Link to={"/order"}>
              <Button>Proceed to Checkout</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CartPage;
