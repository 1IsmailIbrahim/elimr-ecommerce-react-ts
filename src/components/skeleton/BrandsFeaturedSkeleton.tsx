import { Skeleton } from "@/components/ui/skeleton";
import SubTitleSkeleton from "./SubTitleSkeleton";

const BrandsFeaturedSkeleton = ({ noLink = false }: { noLink?: boolean }) => (
  <div className="w-full container py-8 lg:py-10">
    <section className="w-full">
      <SubTitleSkeleton noLink={noLink} />
    </section>
    <section className="w-full py-8">
      <div className="container grid grid-cols-1 gap-4 px-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6 lg:grid-cols-5 lg:gap-8">
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-40 w-full rounded-lg" />
        ))}
      </div>
    </section>
  </div>
);

export default BrandsFeaturedSkeleton;
