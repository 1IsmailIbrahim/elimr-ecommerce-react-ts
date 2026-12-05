import { ReactNode } from "react";
import { ICartData } from "@/interfaces";
import { formatPrice } from "@/lib/format";

interface OrderSummaryProps {
  cart: ICartData;
  children?: ReactNode;
}

const Row = ({ label, value, muted }: { label: string; value: string; muted?: boolean }) => (
  <div className="flex justify-between text-sm">
    <dt className="text-muted-foreground">{label}</dt>
    <dd className={muted ? "text-muted-foreground" : "price"}>{value}</dd>
  </div>
);

const OrderSummary = ({ cart, children }: OrderSummaryProps) => {
  const subtotal = cart.totalCartPrice ?? 0;
  const discounted = cart.totalAfterDiscount && cart.totalAfterDiscount < subtotal ? Number(cart.totalAfterDiscount) : undefined;
  const items = cart.products.reduce((n, p) => n + p.count, 0);

  return (
    <div className="rounded-lg border bg-card p-6">
      <h2 className="text-base font-semibold">Order summary</h2>
      <dl className="mt-5 space-y-3">
        <Row label={`Subtotal (${items} ${items === 1 ? "item" : "items"})`} value={formatPrice(subtotal)} />
        {discounted !== undefined && <Row label={`Promo ${cart.coupon ?? ""}`.trim()} value={`−${formatPrice(subtotal - discounted)}`} />}
        <Row label="Delivery" value="Free" muted />
      </dl>
      <div className="mt-5 flex items-baseline justify-between border-t pt-5">
        <span className="font-semibold">Total</span>
        <span className="price text-xl font-semibold">{formatPrice(discounted ?? subtotal)}</span>
      </div>
      {children}
    </div>
  );
};

export default OrderSummary;
