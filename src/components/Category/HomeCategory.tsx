import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import SubTitle from "../utils/SubTitle";
import CategoryCard from "./CategoryCard";
import useDynamicLimit from "../../hook/useDynamicLimit";
import HomeCategoriesSkeleton from "../skeleton/HomeCategoriesSkeleton";

const HomeCategories = () => {
  const limit = useDynamicLimit();

  const { data, isLoading, isError } = useGetCategoryListQuery({
    limit: limit,
    page: 1,
  });

  if (isLoading) return <HomeCategoriesSkeleton />;
  if (isError)
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        Error loading product data.
      </div>
    );

  return (
    <div className="w-full container">
      <section className="w-full pt-8 lg:pt-10">
        <SubTitle title="Category" btn="View More" link="/categories" />
      </section>
      <section className="w-full pt-12 flex justify-center md:justify-start">
        <div className="grid grid-cols-1 gap-4 px-4 md:grid-cols-3 md:gap-6 lg:grid-cols-5 lg:gap-8">
          {data?.data.map((category) => (
            <CategoryCard
              key={category._id}
              name={category.name}
              image={category.image}
              _id={category._id}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeCategories;
