import useDynamicLimit from "@/hook/useDynamicLimit";
import { Skeleton } from "../ui/skeleton";
import SubTitleSkeleton from "./SubTitleSkeleton";

const HomeCategoriesSkeleton = () => {
  const limit = useDynamicLimit();

  return (
    <div className="w-full container">
      <SubTitleSkeleton />
      <section className="w-full pt-12 flex justify-center md:justify-start">
        <div className="grid grid-cols-1 gap-4 px-4 md:grid-cols-3 md:gap-6 lg:grid-cols-5 lg:gap-8">
          {Array.from({ length: limit }, (_, i) => (
            <Skeleton
              key={i}
              className="relative w-[250px] h-[250px] sm:w-[180px] sm:h-[180px] group grid [grid-template-areas:stack] overflow-hidden rounded-full"
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeCategoriesSkeleton;
