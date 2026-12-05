import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import { Skeleton } from "@/components/ui/skeleton";
import SubTitle from "../utils/SubTitle";
import CategoryCard from "./CategoryCard";

const HomeCategories = () => {
  const { data, isLoading, isError } = useGetCategoryListQuery({ limit: 12, page: 1 });

  if (isError) return null;

  return (
    <section className="container py-12 md:py-16">
      <SubTitle eyebrow="Browse" title="Shop by category" btn="All categories" link="/categories" />
      <div className="no-scrollbar -mx-5 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-9 lg:gap-4">
        {isLoading
          ? Array.from({ length: 9 }, (_, i) => (
              <div key={i} className="w-36 shrink-0 sm:w-auto">
                <Skeleton className="aspect-square w-full rounded-lg" />
                <Skeleton className="mt-3 h-4 w-3/4" />
              </div>
            ))
          : data?.data.map((category) => (
              <div key={category._id} className="w-36 shrink-0 snap-start sm:w-auto">
                <CategoryCard name={category.name} image={category.image} _id={category._id} />
              </div>
            ))}
      </div>
    </section>
  );
};

export default HomeCategories;
