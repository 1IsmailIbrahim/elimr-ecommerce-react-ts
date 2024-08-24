import { useGetReviewListQuery } from "@/app/services/reviewsApiSlice";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ProductReviews = () => {
  const productId = "someProductId"; // Replace with actual logic to get productId
  const { data: reviewsData, error: reviewsError } = useGetReviewListQuery({
    limit: 10,
    page: 1,
    productId: productId,
  });

  if (reviewsError) return <div>Error loading reviews.</div>;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Reviews</CardTitle>
      </CardHeader>
      <CardContent>
        <div>
          {reviewsData && reviewsData.data.length > 0 ? (
            reviewsData.data.map((review) => (
              <div key={review._id} className="border-b py-4">
                <div className="font-medium">{review.review}</div>
                <div className="text-muted-foreground">{review.rating}</div>
              </div>
            ))
          ) : (
            <div>No reviews available.</div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductReviews;
