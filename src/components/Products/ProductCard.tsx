import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { Heart, StarIcon, Trash } from "lucide-react";
import { IProduct } from "@/interfaces";
import {
  useAddToWishlistMutation,
  useGetWishlistQuery,
  useRemoveFromWishlistMutation,
} from "@/app/services/wishlistSlice";
import { useToast } from "../ui/use-toast";

interface ProductCardProps extends IProduct {
  isWishlist?: boolean;
}
const ProductCard = ({
  _id,
  title,
  price,
  ratingsAverage,
  imageCover,
  priceAfterDiscount,
  isWishlist,
}: ProductCardProps) => {
  const { toast } = useToast();

  const [addToWishlist, { isLoading }] = useAddToWishlistMutation();
  const [deleteFromWishlist, { isLoading: isDeleting }] =
    useRemoveFromWishlistMutation();
  const { data: wishlist, isFetching } = useGetWishlistQuery();

  const handleAddToWishlist = async () => {
    if (isFetching) return;

    const productExists = wishlist?.data?.some((item) => item._id === _id);

    if (productExists) {
      toast({
        title: "Product is already in your wishlist",
        variant: "warning",
      });
    } else {
      try {
        const response = await addToWishlist({ productId: _id }).unwrap();

        toast({
          title: response.message || "Product added to wishlist",
          variant: "success",
        });
      } catch (error) {
        toast({
          title: "Failed to add product to wishlist",
          variant: "destructive",
        });
      }
    }
  };

  const handleRemoveFromWishlist = async () => {
    if (isFetching) return;

    try {
      const response = await deleteFromWishlist({ productId: _id }).unwrap();
      toast({
        title: response.message || "Product removed from wishlist",
        variant: "success",
      });
    } catch (error) {
      toast({
        title: "Failed to remove product from wishlist",
        variant: "destructive",
      });
    }
  };

  const truncatedTitle =
    title.length > 18 ? title.substring(0, 18) + ".." : title;

  return (
    <div className="bg-card dark:border rounded-lg overflow-hidden shadow-lg group h-96 md:h-80">
      <Link to={`/product/${_id}`} className="block h-full">
        <div className="relative pt-2 h-2/3">
          <img
            src={imageCover}
            alt={title}
            className="w-full h-full object-contain"
          />
          {!isWishlist ? (
            <div className="absolute top-4 right-4">
              <Button
                variant="ghost"
                size="icon"
                className="bg-background/50 hover:bg-background"
                onClick={(e) => {
                  e.preventDefault();
                  handleAddToWishlist();
                }}
                disabled={isLoading || isFetching}
              >
                <Heart
                  className={`w-5 h-5 ${
                    isLoading || isFetching ? "animate-pulse" : "fill-primary"
                  }`}
                />
                <span className="sr-only">Add to favorites</span>
              </Button>
            </div>
          ) : (
            <div className="absolute top-4 right-4">
              <Button
                variant="ghost"
                size="icon"
                className="bg-background/50 hover:bg-background"
                onClick={(e) => {
                  e.preventDefault();
                  handleRemoveFromWishlist();
                }}
                disabled={isDeleting || isFetching}
              >
                <Trash
                  className={`w-5 h-5 ${
                    isDeleting || isFetching ? "animate-pulse" : "fill-primary"
                  }`}
                />
                <span className="sr-only">Delete item</span>
              </Button>
            </div>
          )}
        </div>
        <div className="p-4 h-1/3 flex flex-col justify-between">
          <h3 className="text-md lg:text-lg font-semibold">{truncatedTitle}</h3>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1">
              <StarIcon className="w-5 h-5 fill-primary" />
              <span className="text-sm text-muted-foreground">
                {ratingsAverage}
              </span>
            </div>
            <div className="flex flex-col items-end">
              {!priceAfterDiscount ? (
                <span className="text-lg font-semibold">${price}</span>
              ) : (
                <>
                  <span className="text-sm text-muted-foreground line-through">
                    ${price}
                  </span>
                  <span className="text-lg font-semibold">
                    ${priceAfterDiscount}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
