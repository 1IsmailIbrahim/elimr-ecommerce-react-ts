import { Skeleton } from "@/components/ui/skeleton";
import ProductsCollectionItemSkeleton from "./ProductsCollectionItemSkeleton";
import CustomerReviewsSkeleton from "./CustomerReviewsSkeleton";

const ProductImageSkeleton = () => (
  <Skeleton className="w-full h-full aspect-square" />
);

const StarRatingSkeleton = () => (
  <div className="flex items-center space-x-1">
    {[1, 2, 3, 4, 5].map((i) => (
      <Skeleton key={i} className="w-4 h-4" />
    ))}
    <Skeleton className="w-16 h-4 ml-2" />
  </div>
);

const ProductInfoSkeleton = () => (
  <div className="grid gap-4 md:gap-10 items-start space-y-2">
    <div className="grid gap-2 space-y-2">
      <Skeleton className="w-20 h-6" />
      <Skeleton className="w-3/4 h-10" />
      <StarRatingSkeleton />
      <div className="flex items-center gap-2">
        <Skeleton className="w-12 h-6" />
        <Skeleton className="w-24 h-6" />
      </div>
      <div className="flex items-center gap-2">
        <Skeleton className="w-12 h-6" />
        <Skeleton className="w-24 h-10" />
      </div>
      <div className="grid gap-2">
        <Skeleton className="w-36 h-6" />
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="w-8 h-8 rounded-full" />
          ))}
        </div>
      </div>
      {/* <div className="grid gap-2">
        <Skeleton className="w-12 h-6" />
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="w-16 h-8 rounded-md" />
          ))}
        </div>
      </div> */}
      {/* <Skeleton className="w-32 h-10" /> */}
    </div>
    <div className="grid gap-4">
      <Skeleton className="w-48 h-8" />
      <Skeleton className="w-full h-24" />
    </div>
  </div>
);

export default function ProductPageInfoSkeleton() {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 items-start max-w-6xl px-4 mx-auto py-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-start">
          <div className="col-span-5 md:col-span-4">
            <ProductImageSkeleton />
          </div>
          <div className="flex md:grid gap-3 col-span-5 md:col-span-1">
            {[1, 2, 3, 4].map((i) => (
              <ProductImageSkeleton key={i} />
            ))}
          </div>
        </div>
        <ProductInfoSkeleton />
      </div>
      <CustomerReviewsSkeleton />
      <ProductsCollectionItemSkeleton />
    </>
  );
}
