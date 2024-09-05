import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { Heart, StarIcon } from "lucide-react";
import { IProduct } from "@/interfaces";

const ProductCard = ({
  _id,
  title,
  price,
  ratingsAverage,
  imageCover,
  priceAfterDiscount,
}: IProduct) => {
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
          <div className="absolute top-4 right-4">
            <Button
              variant="ghost"
              size="icon"
              className="bg-background/50 hover:bg-background"
            >
              <Heart className="w-5 h-5 fill-primary" />
              <span className="sr-only">Add to favorites</span>
            </Button>
          </div>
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
