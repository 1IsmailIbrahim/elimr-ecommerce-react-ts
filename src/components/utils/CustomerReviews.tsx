import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { useCreateReviewMutation, useGetReviewListQuery } from "@/app/services/reviewsApiSlice";
import { productsApiSlice } from "@/app/services/productsApiSlice";
import { useAppDispatch } from "@/app/store";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { formatDate, getErrorMessage } from "@/lib/format";
import { initials, useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import Stars from "./StarRating";

interface CustomerReviewsProps {
  productId: string;
  average: number;
}

const CustomerReviews = ({ productId, average }: CustomerReviewsProps) => {
  const { isCustomer, isLoggedIn, user } = useSession();
  const { toast } = useToast();
  const dispatch = useAppDispatch();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const { data, isLoading } = useGetReviewListQuery({ limit: 50, page: 1, productId });
  const [createReview, { isLoading: submitting }] = useCreateReviewMutation();

  const reviews = data?.data ?? [];
  const total = reviews.length;
  const alreadyReviewed = reviews.some((r) => r.user?._id === user?._id);
  const counts = [5, 4, 3, 2, 1].map((star) => ({ star, n: reviews.filter((r) => Math.round(r.rating) === star).length }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!rating) return toast({ title: "Pick a star rating first", variant: "warning" });
    if (comment.trim().length < 3) return toast({ title: "Add a few words about the product", variant: "warning" });
    try {
      await createReview({ rating, review: comment.trim(), product: productId }).unwrap();
      dispatch(productsApiSlice.util.invalidateTags([{ type: "Products", id: productId }]));
      toast({ title: "Thanks, your review is live", variant: "success" });
      setRating(0);
      setComment("");
    } catch (err) {
      toast({ title: getErrorMessage(err, "Couldn't post your review"), variant: "destructive" });
    }
  };

  return (
    <section id="reviews" className="container scroll-mt-24 py-16 md:py-20">
      <div className="grid gap-12 border-t pt-12 lg:grid-cols-[300px_1fr] lg:gap-16">
        <div>
          <h2 className="font-display text-3xl font-normal">Reviews</h2>
          {total > 0 && (
            <>
              <div className="mt-6 flex items-end gap-3">
                <span className="font-display text-5xl leading-none">{average.toFixed(1)}</span>
                <div className="pb-1">
                  <Stars value={average} />
                  <p className="mt-1 text-xs text-muted-foreground">
                    Based on {total} {total === 1 ? "review" : "reviews"}
                  </p>
                </div>
              </div>
              <ul className="mt-6 space-y-2">
                {counts.map(({ star, n }) => (
                  <li key={star} className="flex items-center gap-3 text-xs">
                    <span className="w-3 text-muted-foreground">{star}</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                      <div className="h-full rounded-full bg-foreground" style={{ width: `${total ? (n / total) * 100 : 0}%` }} />
                    </div>
                    <span className="w-4 text-right text-muted-foreground">{n}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="mt-8">
            {!isLoggedIn ? (
              <p className="text-sm text-muted-foreground">
                <Link to="/login" className="font-semibold text-foreground underline underline-offset-4">
                  Sign in
                </Link>{" "}
                to write a review.
              </p>
            ) : isCustomer && !alreadyReviewed ? (
              <form onSubmit={submit} className="space-y-4 rounded-lg border bg-card p-5">
                <p className="text-sm font-semibold">Write a review</p>
                <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      type="button"
                      key={n}
                      onClick={() => setRating(n)}
                      onMouseEnter={() => setHover(n)}
                      aria-label={`${n} star${n > 1 ? "s" : ""}`}
                    >
                      <Star
                        className={cn(
                          "h-6 w-6 transition-colors",
                          n <= (hover || rating) ? "fill-foreground text-foreground" : "text-muted-foreground/50"
                        )}
                      />
                    </button>
                  ))}
                </div>
                <Textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="What did you like or dislike?"
                  className="min-h-24 resize-none"
                />
                <Button type="submit" disabled={submitting} className="w-full">
                  {submitting ? "Posting…" : "Post review"}
                </Button>
              </form>
            ) : alreadyReviewed ? (
              <p className="text-sm text-muted-foreground">You've already reviewed this product. Thank you!</p>
            ) : null}
          </div>
        </div>

        <div>
          {isLoading ? (
            <div className="space-y-8">
              {Array.from({ length: 3 }, (_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          ) : total === 0 ? (
            <p className="rounded-lg border border-dashed px-6 py-10 text-center text-sm text-muted-foreground">
              No reviews yet. Be the first to share what you think.
            </p>
          ) : (
            <ul className="divide-y">
              {reviews.map((r) => (
                <li key={r._id} className="flex gap-4 py-6 first:pt-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold">
                    {initials(r.user?.name)}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <p className="text-sm font-semibold">{r.user?.name}</p>
                      <Stars value={r.rating} />
                      {r.createdAt && <span className="text-xs text-muted-foreground">{formatDate(r.createdAt)}</span>}
                    </div>
                    <p className="mt-2 text-[15px] leading-relaxed text-foreground/85">{r.review}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
