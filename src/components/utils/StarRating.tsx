import { Star } from "lucide-react";

const StarRating = ({
  ratingsAverage = 0, // Default to 0 if undefined
  ratingsQuantity = 0, // Default to 0 if undefined
}: {
  ratingsAverage?: number; // Mark as optional to handle undefined
  ratingsQuantity?: number; // Mark as optional to handle undefined
}) => {
  const maxStars = 5;
  const filledStars = Math.round(ratingsAverage);
  const unfilledStars = maxStars - filledStars;

  return (
    <div className="flex items-center gap-0.5">
      {[...Array(filledStars)].map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-primary" />
      ))}
      {[...Array(unfilledStars)].map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-muted stroke-muted-foreground" />
      ))}
      <span className="text-muted-foreground ml-2">
        {ratingsQuantity} reviews
      </span>
    </div>
  );
};

export default StarRating;
