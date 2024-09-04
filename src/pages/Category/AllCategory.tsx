import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import CategoryCard from "@/components/Category/CategoryCard";
import SubTitle from "@/components/utils/SubTitle";

const AllCategoryPage = () => {
  const { data, isLoading, isError } = useGetCategoryListQuery({
    limit: 30,
    page: 1,
  });

  // Handle loading and error states
  if (isLoading)
    return (
      <div className="container min-h-[calc(100vh-189px)]">Loading...</div>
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
        <div className="grid grid-cols-2 gap-4 px-4 md:grid-cols-3 md:gap-6 lg:grid-cols-5 lg:gap-8">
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
