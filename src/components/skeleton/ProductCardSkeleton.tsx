import { Skeleton } from "@/components/ui/skeleton";

const ProductCardSkeleton = ({ isWishlist }: { isWishlist?: boolean }) => (
  <div className="bg-card dark:border rounded-lg overflow-hidden shadow-lg group h-96 md:h-80">
    <div className="relative pt-2 h-2/3">
      <Skeleton className="w-4/5 h-full mx-auto" />
      {!isWishlist && (
        <div className="absolute top-4 right-4">
          <Skeleton className="h-10 w-10 rounded-lg" />
        </div>
      )}
    </div>
    <div className="p-4 h-1/3 flex flex-col justify-between">
      <Skeleton className="h-6 w-3/4" />
      <div className="flex items-center justify-between mt-2">
        <Skeleton className="h-5 w-5" />
        <div className="flex flex-col items-end">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-6 w-24 mt-1" />
        </div>
      </div>
    </div>
  </div>
);
export default ProductCardSkeleton;
