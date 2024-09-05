import { useState, useEffect } from "react";
import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import SubTitle from "../utils/SubTitle";
import CategoryCard from "./CategoryCard";
interface Breakpoint {
  width: number;
  limit: number;
}
const HomeCategories = () => {
  const [limit, setLimit] = useState<number>(9);

  const breakpoints: Breakpoint[] = [
    { width: 1920, limit: 15 },
    { width: 1440, limit: 10 },
    { width: 1024, limit: 5 },
    { width: 768, limit: 3 },
    { width: 0, limit: 2 },
  ];

  const updateLimit = () => {
    const screenWidth = window.innerWidth;
    const breakpoint = breakpoints.find(
      (breakpoint) => screenWidth >= breakpoint.width
    );
    if (breakpoint) {
      setLimit(breakpoint.limit);
    }
  };

  // Set up event listener to watch for screen resizing
  useEffect(() => {
    updateLimit();
    window.addEventListener("resize", updateLimit);

    return () => {
      window.removeEventListener("resize", updateLimit);
    };
  }, []);

  const { data, isLoading, isError } = useGetCategoryListQuery({
    limit: limit,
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
