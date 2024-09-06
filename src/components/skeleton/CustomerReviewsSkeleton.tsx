import { Skeleton } from "@/components/ui/skeleton";
import { Star } from "lucide-react";

const ReviewSkeleton = () => (
  <div className="flex gap-4">
    <Skeleton className="w-10 h-10 rounded-full" />
    <div className="grid gap-2 w-full">
      <div className="flex items-center gap-2">
        <Skeleton className="h-5 w-24" />
        <div className="flex items-center gap-0.5 text-primary">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 text-muted" />
          ))}
        </div>
      </div>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  </div>
);

const ReviewFormSkeleton = () => (
  <div className="mt-8">
    <Skeleton className="h-8 w-48 mb-4" />
    <div className="grid gap-4">
      <div className="flex items-center gap-2">
        <Skeleton className="h-6 w-16" />
        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 text-muted" />
          ))}
        </div>
      </div>
      <div className="grid gap-2">
        <Skeleton className="h-6 w-20" />
        <Skeleton className="h-24 w-full" />
      </div>
      <Skeleton className="h-10 md:w-40" />
    </div>
  </div>
);

export default function CustomerReviewsSkeleton() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-7">
      <div className="mt-12 md:mt-16">
        <Skeleton className="h-8 w-48 mb-6" />
        <div className="grid gap-8">
          {[...Array(2)].map((_, index) => (
            <ReviewSkeleton key={index} />
          ))}
        </div>
        <ReviewFormSkeleton />
      </div>
    </div>
  );
}
