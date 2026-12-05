import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useApplyCouponMutation, useClearCartMutation, useGetCartQuery } from "@/app/services/cartApiSlice";
import { isDemo } from "@/app/baseQuery";
import CartItem from "@/components/Cart/CartItem";
import OrderSummary from "@/components/Cart/OrderSummary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/use-toast";
import EmptyState from "@/components/utils/EmptyState";
import PageHeader from "@/components/utils/PageHeader";
import { getErrorMessage } from "@/lib/format";

const CartPage = () => {
  const { toast } = useToast();
  const [coupon, setCoupon] = useState("");
  const { data, isLoading, isError } = useGetCartQuery();
  const [clearCart, { isLoading: clearing }] = useClearCartMutation();
  const [applyCoupon, { isLoading: applying }] = useApplyCouponMutation();
  const cart = data?.data;
  const lines = cart?.products ?? [];

  const submitCoupon = async (e: FormEvent) => {
    e.preventDefault();
    if (!coupon.trim()) return;
    try {
      await applyCoupon({ couponName: coupon.trim() }).unwrap();
      toast({ title: "Promo code applied", variant: "success" });
      setCoupon("");
    } catch (err) {
      toast({ title: getErrorMessage(err, "That code didn't work"), variant: "destructive" });
    }
  };

  return (
    <>
      <PageHeader title="Your bag" crumbs={[{ label: "Bag" }]}>
        {lines.length > 0 && (
          <Button variant="ghost" size="sm" onClick={() => clearCart()} disabled={clearing} className="text-muted-foreground">
            Remove all
          </Button>
        )}
      </PageHeader>

      <div className="container">
        {isLoading ? (
          <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
            <div className="space-y-6">
              {Array.from({ length: 3 }, (_, i) => (
                <Skeleton key={i} className="h-32 w-full" />
              ))}
            </div>
            <Skeleton className="h-72 w-full" />
          </div>
        ) : isError && !cart ? (
          // the API returns 404 when the user has no cart yet
          <EmptyBag />
        ) : lines.length === 0 ? (
          <EmptyBag />
        ) : (
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
            <ul className="divide-y border-y">
              {lines.map((line) => (
                <CartItem key={line._id} product={line} />
              ))}
            </ul>

            <div className="space-y-4 lg:sticky lg:top-24">
              <OrderSummary cart={cart!}>
                <form onSubmit={submitCoupon} className="mt-6 flex gap-2">
                  <Input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Promo code" aria-label="Promo code" />
                  <Button type="submit" variant="outline" disabled={applying || !coupon.trim()}>
                    Apply
                  </Button>
                </form>
                {isDemo && !cart?.coupon && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    Try <span className="font-semibold text-foreground">WELCOME10</span> for 10% off.
                  </p>
                )}
                <Button asChild size="lg" className="mt-6 w-full">
                  <Link to="/order">Checkout</Link>
                </Button>
              </OrderSummary>
              <Link to="/products" className="block text-center text-sm font-medium underline-offset-4 hover:underline">
                Continue shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

const EmptyBag = () => (
  <EmptyState
    icon={ShoppingBag}
    title="Your bag is empty"
    text="Anything you add will show up here, ready for checkout."
    action={
      <Button asChild>
        <Link to="/products">Start shopping</Link>
      </Button>
    }
  />
);

export default CartPage;
