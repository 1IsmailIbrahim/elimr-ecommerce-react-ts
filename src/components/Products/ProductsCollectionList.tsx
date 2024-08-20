import ProductCard from "./ProductCard";
import SubTitle from "../utils/SubTitle";
import { IProduct } from "@/interfaces";
import { useGetProductListQuery } from "@/app/services/productsApiSlice";

const ProductsCollectionList = ({ title }: { title: string }) => {
  const {
    data: productsData,
    isLoading,
    error,
  } = useGetProductListQuery({
    limit: 4,
    page: 1,
  });

  // Check if productsData is defined and extract products array
  const products: IProduct[] = productsData?.data ?? [];

  // Display loading or error messages if necessary
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>There was an error loading the products.</p>;

  return (
    <section className="container bg-background py-8 lg:py-10">
      <div className="">
        <SubTitle title={title} btn="View More" />
        <div className="grid gap-4 lg:gap-8 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsCollectionList;
