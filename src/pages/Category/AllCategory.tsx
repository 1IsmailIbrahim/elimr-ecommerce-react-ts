import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import CategoryCard from "@/components/Category/CategoryCard";
import HomeCategoriesSkeleton from "@/components/skeleton/HomeCategoriesSkeleton";
import SubTitle from "@/components/utils/SubTitle";

const AllCategoryPage = () => {
  const { data, isLoading, isError } = useGetCategoryListQuery({
    limit: 30,
    page: 1,
  });

  if (isLoading)
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        <HomeCategoriesSkeleton noLink />
      </div>
    );
  if (isError)
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        Error loading product data.
      </div>
    );

  return (
    <div className="min-h-[calc(100vh-189px)] container w-full">
      <section className="w-full pt-4 lg:pt-6">
        <SubTitle title="All Categories" />
      </section>
      <section className="w-full py-12">
        <div className="flex flex-wrap gap-8 justify-center sm:justify-start">
          {data?.data.map((category) => (
            <CategoryCard
              _id={category._id}
              key={category._id}
              name={category.name}
              image={category.image}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default AllCategoryPage;
