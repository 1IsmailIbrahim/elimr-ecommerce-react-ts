import { Link } from "react-router-dom";
import { Minus, Plus, X } from "lucide-react";
import { ICartProduct } from "@/interfaces";
import { useRemoveProductFromCartMutation, useUpdateQuantityMutation } from "@/app/services/cartApiSlice";
import { useToast } from "@/components/ui/use-toast";
import { formatPrice } from "@/lib/format";

const CartItem = ({ product: line }: { product: ICartProduct }) => {
  const { toast } = useToast();
  const [remove, { isLoading: removing }] = useRemoveProductFromCartMutation();
  const [updateQuantity] = useUpdateQuantityMutation();
  const unit = line.priceAfterDiscount || line.price;
  const p = line.product;

  const setCount = async (count: number) => {
    if (count < 1) return;
    try {
      await updateQuantity({ id: line._id, body: { count } }).unwrap();
    } catch {
      toast({ title: "Couldn't update the quantity", variant: "destructive" });
    }
  };

  return (
    <li className={`flex gap-4 py-6 transition-opacity sm:gap-6 ${removing ? "opacity-40" : ""}`}>
      <Link to={`/product/${p?._id}`} className="h-28 w-24 shrink-0 overflow-hidden rounded-md bg-secondary/70 sm:h-32 sm:w-28">
        <img src={p?.imageCover} alt={p?.title} className="h-full w-full object-contain p-3 mix-blend-multiply dark:mix-blend-normal" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <Link to={`/product/${p?._id}`} className="line-clamp-2 font-medium hover:underline hover:underline-offset-4">
              {p?.title}
            </Link>
            <div className="mt-1.5 flex items-center gap-2 text-sm text-muted-foreground">
              {line.color && (
                <>
                  <span className="mr-1 h-3 w-3 rounded-full border border-foreground/25" style={{ backgroundColor: line.color }} title="Selected colour" />

                </>
              )}
              <span className="price">{formatPrice(unit)} each</span>
            </div>
          </div>
          <button
            onClick={() => remove(line._id)}
            disabled={removing}
            aria-label={`Remove ${p?.title}`}
            className="-mr-1 -mt-1 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4">
          <div className="flex h-9 items-center rounded-md border">
            <button
              onClick={() => setCount(line.count - 1)}
              disabled={line.count <= 1}
              aria-label="Decrease quantity"
              className="flex h-full w-9 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="price w-8 text-center text-sm font-medium">{line.count}</span>
            <button
              onClick={() => setCount(line.count + 1)}
              aria-label="Increase quantity"
              className="flex h-full w-9 items-center justify-center text-muted-foreground hover:text-foreground"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="price font-semibold">{formatPrice(unit * line.count)}</p>
        </div>
      </div>
    </li>
  );
};

export default CartItem;
