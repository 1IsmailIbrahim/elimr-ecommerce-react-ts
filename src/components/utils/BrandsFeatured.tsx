import { Link } from "react-router-dom";
import SubTitle from "./SubTitle";
import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";
import { IBrand } from "@/interfaces";

const BrandsItem = ({ image }: { image: string }) => (
  <div className="relative group grid overflow-hidden">
    <Link to="#" className="absolute inset-0 z-10">
      <span className="sr-only">View brand</span>
    </Link>
    <img src={image} alt="Brand" className="object-contain w-full h-32" />
  </div>
);

const BrandsFeatured = () => {
  const { data, isLoading, error } = useGetBrandListQuery({
    limit: 5,
    page: 1,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading brands</p>;

  return (
    <div className="w-full py-8 lg:py-10">
      <section className="w-full">
        <SubTitle title="Brands" btn="View More" link="/brands" />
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

export default BrandsFeatured;
