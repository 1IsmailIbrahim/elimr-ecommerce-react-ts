import { Link } from "react-router-dom";
import { Heart, Star } from "lucide-react";
import { IProduct } from "@/interfaces";
import { cn } from "@/lib/utils";
import { discountPercent, effectivePrice, formatPrice } from "@/lib/format";
import { useAddToCart, useWishlist } from "@/hook/useShopActions";

interface ProductCardProps extends IProduct {
  isWishlist?: boolean;
}

const ProductCard = ({ _id, title, price, priceAfterDiscount, ratingsAverage, ratingsQuantity, imageCover, availableColors, quantity }: ProductCardProps) => {
  const wishlist = useWishlist(_id);
  const cart = useAddToCart();
  const off = discountPercent({ price, priceAfterDiscount });
  const soldOut = quantity === 0;

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-secondary/70">
        <Link to={`/product/${_id}`} aria-label={title} className="absolute inset-0">
          <img
            src={imageCover}
            alt={title}
            loading="lazy"
            className="h-full w-full object-contain p-6 mix-blend-multiply sm:p-8 transition-transform duration-500 ease-out group-hover:scale-[1.04] dark:mix-blend-normal"
          />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex gap-1.5">
          {off > 0 && <span className="rounded-sm bg-brand px-1.5 py-0.5 text-[11px] font-bold text-brand-foreground">-{off}%</span>}
          {soldOut && <span className="rounded-sm bg-foreground px-1.5 py-0.5 text-[11px] font-bold text-background">Sold out</span>}
        </div>

        {wishlist.visible && (
          <button
            onClick={wishlist.toggle}
            disabled={wishlist.busy}
            aria-label={wishlist.saved ? "Remove from wishlist" : "Save to wishlist"}
            aria-pressed={wishlist.saved}
            className={cn(
              "absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 shadow-sm transition-all hover:scale-105 disabled:opacity-60",
              !wishlist.saved && "md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
            )}
          >
            <Heart className={cn("h-4 w-4", wishlist.saved && "fill-brand text-brand")} />
          </button>
        )}

        {cart.visible && !soldOut && (
          <button
            onClick={() => cart.add(_id, availableColors?.[0])}
            disabled={cart.isLoading}
            className="absolute inset-x-3 bottom-3 hidden h-10 translate-y-2 items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground opacity-0 transition-all duration-200 hover:bg-primary/90 focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 disabled:opacity-60 md:flex"
          >
            {cart.isLoading ? "Adding…" : "Add to bag"}
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-1.5">
        <Link to={`/product/${_id}`} className="line-clamp-2 text-[15px] font-medium leading-snug hover:underline hover:underline-offset-4">
          {title}
        </Link>
        {ratingsQuantity > 0 && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-3.5 w-3.5 fill-foreground text-foreground" />
            <span className="font-medium text-foreground">{ratingsAverage?.toFixed(1)}</span>
            <span>({ratingsQuantity})</span>
          </div>
        )}
        <div className="price mt-auto flex items-baseline gap-2 pt-1">
          <span className={cn("text-[15px] font-semibold", off > 0 && "text-brand")}>{formatPrice(effectivePrice({ price, priceAfterDiscount }))}</span>
          {off > 0 && <span className="text-sm text-muted-foreground line-through">{formatPrice(price)}</span>}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
