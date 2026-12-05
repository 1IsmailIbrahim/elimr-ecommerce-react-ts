import { Skeleton } from "@/components/ui/skeleton";

const ProductPageInfoSkeleton = () => (
  <div className="container pt-6 md:pt-10">
    <Skeleton className="mb-6 h-3 w-48" />
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
      <Skeleton className="aspect-square w-full rounded-lg" />
      <div className="space-y-4">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-10 w-4/5" />
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-8 w-32" />
        <Skeleton className="mt-8 h-12 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    </div>
  </div>
);

export default ProductPageInfoSkeleton;
