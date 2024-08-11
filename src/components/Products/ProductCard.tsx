import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { Heart, StarIcon } from "lucide-react";

interface IProductCard {
  id: number;
  name: string;
  originalPrice: number;
  discountedPrice: number;
  rating: number;
  imageUrl: string;
}

const ProductCard = ({
  id,
  name,
  originalPrice,
  discountedPrice,
  rating,
  imageUrl,
}: IProductCard) => {
  return (
    <div className="bg-card dark:border rounded-lg overflow-hidden shadow-lg group h-80">
      <Link to={`/product/${id}`} className="block h-full">
        <div className="relative h-2/3">
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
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
          <h3 className="text-lg font-semibold">{name}</h3>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1">
              <StarIcon className="w-5 h-5 fill-primary" />
              <span className="text-sm text-muted-foreground">{rating}</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-sm text-muted-foreground line-through">
                ${originalPrice}
              </span>
              <span className="text-lg font-semibold">${discountedPrice}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
