import { Skeleton } from "../ui/skeleton";

const SubTitleSkeleton = () => {
  return (
    <div className="w-full flex justify-between pt-8 lg:pt-10">
      <Skeleton className="h-10 w-48 mb-4" />
      <Skeleton className="h-5 w-24 mb-4" />
    </div>
  );
};

export default SubTitleSkeleton;
