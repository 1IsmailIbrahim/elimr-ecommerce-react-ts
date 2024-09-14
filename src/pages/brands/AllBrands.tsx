import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";
import { IBrand } from "@/interfaces";
import SubTitle from "@/components/utils/SubTitle";
import BrandsItem from "@/components/Brand/BrandsItem";
import BrandsFeaturedSkeleton from "@/components/skeleton/BrandsFeaturedSkeleton";

const AllBrands = () => {
  const { data, isLoading, error } = useGetBrandListQuery({
    limit: 100,
    page: 1,
  });

  if (isLoading)
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        <BrandsFeaturedSkeleton noLink />
      </div>
    );
  if (error)
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        Error loading Brands data.
      </div>
    );

  return (
    <div className="min-h-[calc(100vh-189px)] container w-full py-8 lg:py-10">
      <section className="w-full">
        <SubTitle title="All Brands" />
      </section>
      <section className="w-full py-8">
        <div className="container grid grid-cols-1 gap-4 px-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6 lg:grid-cols-5 lg:gap-8">
          {data?.data.map((brand: IBrand) => (
            <BrandsItem _id={brand._id} key={brand._id} image={brand.image} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default AllBrands;
