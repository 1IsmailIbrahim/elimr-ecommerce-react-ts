import { Skeleton } from "@/components/ui/skeleton";

const ProductsFilterSkeleton = ({ custom }: { custom?: boolean }) => {
  return (
    <div className="rounded-lg p-2 md:p-6 space-y-6">
      <Skeleton className="h-8 w-1/3" />
      <div className="space-y-4">
        {/* Category Skeleton */}
        <div className="space-y-4">
          <div className="flex justify-between">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-4" />
          </div>
          <Skeleton className="h-0.5" />
        </div>
        {/* Brand Skeleton */}
        <div className="space-y-4">
          <div className="flex justify-between">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-4" />
          </div>
          <Skeleton className="h-0.5" />
        </div>
        {/* Price Skeleton */}
        {!custom && (
          <div className="space-y-4">
            <div className="flex justify-between">
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-4 w-4" />
            </div>
            <Skeleton className="h-0.5" />
          </div>
        )}
      </div>
    </div>
  );
};
export default ProductsFilterSkeleton;
