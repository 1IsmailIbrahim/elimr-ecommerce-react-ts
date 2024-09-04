import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import SubTitle from "../utils/SubTitle";
import CategoryCard from "./CategoryCard";

const HomeCategories = () => {
  // Fetch categories data from the API
  const { data, isLoading, isError } = useGetCategoryListQuery({
    limit: 9,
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
    <div className="w-full">
      <section className="w-full pt-8 lg:pt-10">
        <SubTitle title="Category" btn="View More" link="/categories" />
      </section>
      <section className="w-full pt-12">
        <div className="grid grid-cols-2 gap-4 px-4 md:grid-cols-3 md:gap-6 lg:grid-cols-5 lg:gap-8">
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
