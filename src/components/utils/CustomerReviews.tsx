import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Star } from "lucide-react";
import { IReview } from "@/interfaces";
import { useGetReviewListQuery } from "@/app/services/reviewsApiSlice";

interface IProps {
  id: { id: string };
}
const CustomerReviews = (id: IProps) => {
  // Replace static data with API call
  const { data, isLoading, isError } = useGetReviewListQuery({
    limit: 10,
    page: 1,
    productId: id.id.id,
  });

  if (isLoading)
    return (
      <div className="container min-h-[calc(100vh-189px)]">Loading...</div>
    );
  if (isError)
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        Error loading product data.
      </div>
    );
  const reviews: IReview[] = data?.data || [];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-7">
      <div className="mt-12 md:mt-16">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
        {reviews.length > 0 ? (
          <div className="grid gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="flex gap-4">
                <Avatar className="w-10 h-10 border">
                  <AvatarImage
                    src="/placeholder-user.jpg"
                    alt={review.user.name}
                  />
                  <AvatarFallback>{review.user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="grid gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{review.user.name}</h3>
                    <div className="flex items-center gap-0.5 text-primary">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? "fill-current" : "text-muted"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {review.review}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No reviews available for this product.</p>
        )}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Leave a Review</h2>
          <form className="grid gap-4">
            <div className="flex items-center gap-2">
              <Label htmlFor="rating" className="text-base">
                Rating:
              </Label>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 cursor-pointer ${
                      i < 3
                        ? "fill-primary"
                        : "fill-muted stroke-muted-foreground"
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="comment" className="text-base">
                Comment:
              </Label>
              <Textarea
                id="comment"
                placeholder="Share your thoughts about the product..."
                className="resize-none"
              />
            </div>
            <Button
              type="submit"
              onClick={(e) => e.preventDefault()}
              className="w-full md:w-auto"
            >
              Submit Review
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CustomerReviews;
