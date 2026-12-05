import { Skeleton } from "@/components/ui/skeleton";

const ProductCardSkeleton = () => (
  <div className="flex flex-col">
    <Skeleton className="aspect-[4/5] w-full rounded-lg" />
    <Skeleton className="mt-4 h-4 w-4/5" />
    <Skeleton className="mt-2 h-3 w-16" />
    <Skeleton className="mt-3 h-4 w-20" />
  </div>
);

export default ProductCardSkeleton;
