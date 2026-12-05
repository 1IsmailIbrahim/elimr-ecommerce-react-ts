import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useGetWishlistQuery } from "@/app/services/wishlistSlice";
import ProductGrid from "@/components/Products/ProductGrid";
import { Button } from "@/components/ui/button";
import EmptyState from "@/components/utils/EmptyState";

const Wishlist = () => {
  const { data, isLoading } = useGetWishlistQuery();
  const items = data?.data ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold">Wishlist</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {items.length ? `${items.length} saved ${items.length === 1 ? "item" : "items"}` : "Things you've saved for later."}
        </p>
      </div>
      <ProductGrid
        products={items}
        isLoading={isLoading}
        skeletons={3}
        className="lg:grid-cols-3"
        empty={
          <EmptyState
            icon={Heart}
            title="Nothing saved yet"
            text="Tap the heart on any product to keep it here."
            action={
              <Button asChild variant="outline">
                <Link to="/products">Browse products</Link>
              </Button>
            }
          />
        }
      />
    </div>
  );
};

export default Wishlist;
