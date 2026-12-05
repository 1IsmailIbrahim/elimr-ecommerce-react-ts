import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Order } from "@/interfaces";
import { formatDate, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export const OrderStatus = ({ order }: { order: Order }) => (
  <div className="flex flex-wrap gap-1.5">
    <span
      className={cn(
        "rounded-sm px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        order.isDelivered ? "bg-success/15 text-success" : "bg-secondary text-muted-foreground"
      )}
    >
      {order.isDelivered ? "Delivered" : "Processing"}
    </span>
    <span
      className={cn(
        "rounded-sm px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        order.isPaid ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
      )}
    >
      {order.isPaid ? "Paid" : "Unpaid"}
    </span>
  </div>
);

const OrderCard = ({ order, highlight }: { order: Order; highlight?: boolean }) => {
  const [open, setOpen] = useState(!!highlight);
  const items = order.cartItems ?? [];
  const count = items.reduce((n, i) => n + i.count, 0);

  return (
    <li className={cn("overflow-hidden rounded-lg border bg-card", highlight && "ring-1 ring-foreground")}>
      <button onClick={() => setOpen((o) => !o)} className="flex w-full flex-wrap items-center gap-x-6 gap-y-3 p-5 text-left" aria-expanded={open}>
        <div className="min-w-[140px]">
          <p className="text-xs text-muted-foreground">Order</p>
          <p className="font-mono text-sm font-semibold">#{order._id.slice(-6).toUpperCase()}</p>
        </div>
        <div className="min-w-[110px]">
          <p className="text-xs text-muted-foreground">Placed</p>
          <p className="text-sm font-medium">{formatDate(order.createdAt)}</p>
        </div>
        <div className="min-w-[90px]">
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="price text-sm font-semibold">{formatPrice(order.totalOrderPrice)}</p>
        </div>
        <OrderStatus order={order} />
        <div className="ml-auto flex items-center gap-3">
          <div className="hidden -space-x-2 sm:flex">
            {items.slice(0, 3).map((i) => (
              <img key={i._id} src={i.product?.imageCover} alt="" className="h-9 w-9 rounded-full border-2 border-card bg-secondary object-contain p-1" />
            ))}
          </div>
          <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", open && "rotate-180")} />
        </div>
      </button>

      {open && (
        <div className="border-t bg-background/50 px-5 py-4">
          <ul className="divide-y">
            {items.map((i) => (
              <li key={i._id} className="flex items-center gap-4 py-3 text-sm">
                <img src={i.product?.imageCover} alt="" className="h-12 w-12 rounded bg-secondary object-contain p-1" />
                <span className="flex-1">
                  {i.product?.title ?? "Product"}
                  <span className="text-muted-foreground"> × {i.count}</span>
                </span>
                <span className="price">{formatPrice((i.priceAfterDiscount || i.price) * i.count)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap justify-between gap-2 border-t pt-3 text-xs text-muted-foreground">
            <span>
              {count} {count === 1 ? "item" : "items"} · paid by {String(order.paymentMethodType).toLowerCase() === "card" ? "card" : "cash on delivery"}
            </span>
            {order.shippingAddress?.city && (
              <span>
                Ships to {order.shippingAddress.details}, {order.shippingAddress.city}
              </span>
            )}
          </div>
        </div>
      )}
    </li>
  );
};

export default OrderCard;
