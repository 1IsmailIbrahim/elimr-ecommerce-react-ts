import { Skeleton } from "../ui/skeleton";

const BannerSkeleton = () => {
  return (
    <section className="container relative w-full h-[400px] overflow-hidden my-6 md:my-8 rounded">
      <Skeleton className="w-full h-full" />
    </section>
  );
};

export default BannerSkeleton;
