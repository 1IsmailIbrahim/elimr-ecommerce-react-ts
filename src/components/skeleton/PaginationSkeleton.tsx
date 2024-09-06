import { Skeleton } from "@/components/ui/skeleton";

const PaginationSkeleton = () => (
  <div className="flex justify-center space-x-2">
    {[1, 2, 3, 4, 5].map((i) => (
      <Skeleton key={i} className="h-10 w-10 rounded-md" />
    ))}
  </div>
);

export default PaginationSkeleton;
