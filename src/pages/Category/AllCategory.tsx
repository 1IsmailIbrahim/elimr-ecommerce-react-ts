import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import { Skeleton } from "@/components/ui/skeleton";
import CategoryCard from "@/components/Category/CategoryCard";
import PageHeader from "@/components/utils/PageHeader";

const AllCategoryPage = () => {
  const { data, isLoading, isError } = useGetCategoryListQuery({ limit: 100, page: 1 });

  return (
    <>
      <PageHeader
        title="Categories"
        description="Everything in the shop, grouped the way you'd look for it."
        crumbs={[{ label: "Categories" }]}
      />
      <div className="container">
        {isError ? (
          <p className="text-sm text-muted-foreground">We couldn't load categories right now.</p>
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {isLoading
              ? Array.from({ length: 10 }, (_, i) => (
                  <div key={i}>
                    <Skeleton className="aspect-square w-full rounded-lg" />
                    <Skeleton className="mt-3 h-4 w-2/3" />
                  </div>
                ))
              : data?.data.map((c) => <CategoryCard key={c._id} _id={c._id} name={c.name} image={c.image} />)}
          </div>
        )}
      </div>
    </>
  );
};

export default AllCategoryPage;
