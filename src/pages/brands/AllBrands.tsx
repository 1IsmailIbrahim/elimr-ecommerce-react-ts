import { Link } from "react-router-dom";
import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";
import { IBrand } from "@/interfaces";
import SubTitle from "@/components/utils/SubTitle";

const BrandsItem = ({ image }: { image: string }) => (
  <div className="relative group grid overflow-hidden">
    <Link to="#" className="absolute inset-0 z-10">
      <span className="sr-only">View brand</span>
    </Link>
    <img src={image} alt="Brand" className="object-contain w-full h-32" />
  </div>
);

const AllBrands = () => {
  const { data, isLoading, error } = useGetBrandListQuery({
    limit: 100,
    page: 1,
  });

  // Handle loading and error states
  if (isLoading)
    return (
      <div className="container min-h-[calc(100vh-189px)]">Loading...</div>
    );
  if (error)
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        Error loading product data.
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
            <BrandsItem key={brand._id} image={brand.image} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default AllBrands;
