import { useGetWishlistQuery } from "@/app/services/wishlistSlice";
import ProductCard from "@/components/Products/ProductCard";
import ProductCardSkeleton from "@/components/skeleton/ProductCardSkeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Wishlist = () => {
  const { data, isLoading, error } = useGetWishlistQuery();
  if (isLoading)
    return (
      <Card>
        <CardHeader>
          <CardTitle>Product wishlist</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 lg:gap-8 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <ProductCardSkeleton key={i} isWishlist={true} />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  if (error) return <div>Error loading wishlist.</div>;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Product wishlist</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 lg:gap-8 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3">
          {data && data.data.length > 0 ? (
            data.data.map((product) => (
              <ProductCard key={product._id} {...product} isWishlist />
            ))
          ) : (
            <div>No wishlist available.</div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default Wishlist;
