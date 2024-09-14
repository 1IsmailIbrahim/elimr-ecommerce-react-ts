import useDynamicLimit from "@/hook/useDynamicLimit";
import { Skeleton } from "../ui/skeleton";
import SubTitleSkeleton from "./SubTitleSkeleton";

const HomeCategoriesSkeleton = ({ noLink = false }: { noLink?: boolean }) => {
  const limit = useDynamicLimit();

  return (
    <div className="w-full container">
      <SubTitleSkeleton noLink={noLink} />
      <section className="w-full pt-12 flex justify-center md:justify-start">
        <div className="flex flex-wrap gap-8 justify-center md:justify-start">
          {Array.from({ length: limit }, (_, i) => (
            <Skeleton
              key={i}
              className="relative md:h-[180px] md:w-[180px] w-[250px] h-[250px] group grid [grid-template-areas:stack] overflow-hidden rounded-full"
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeCategoriesSkeleton;
