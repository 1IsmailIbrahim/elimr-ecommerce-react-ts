import SubTitle from "../utils/SubTitle";
import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";
import { IBrand } from "@/interfaces";
import BrandsItem from "./BrandsItem";
import { getRandomItems } from "@/utils/functions";
import BrandsFeaturedSkeleton from "../skeleton/BrandsFeaturedSkeleton";

const BrandsFeatured = () => {
  const { data, isLoading, error } = useGetBrandListQuery({
    limit: 20,
    page: 1,
  });

  if (isLoading) return <BrandsFeaturedSkeleton />;
  if (error) return <p>Error loading brands</p>;
  const limitedBrands = getRandomItems(data?.data ?? [], 5);

  return (
    <div className="w-full container py-8 lg:py-10">
      <section className="w-full">
        <SubTitle title="Brands" btn="View More" link="/brands" />
      </section>
      <section className="w-full py-8">
        <div className="container grid grid-cols-1 gap-4 px-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6 lg:grid-cols-5 lg:gap-8">
          {limitedBrands.map((brand: IBrand) => (
            <BrandsItem _id={brand._id} key={brand._id} image={brand.image} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default BrandsFeatured;
