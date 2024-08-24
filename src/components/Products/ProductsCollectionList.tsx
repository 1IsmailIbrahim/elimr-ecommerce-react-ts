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

  const products: IProduct[] = productsData?.data ?? [];

  if (isLoading)
    return <p className="container min-h-[calc(100vh-189px)]">Loading...</p>;
  if (error)
    return (
      <p className="container min-h-[calc(100vh-189px)]">
        There was an error loading the products.
      </p>
    );

  return (
    <section className="container bg-background py-8 lg:py-10">
      <div className="">
        <SubTitle title={title} btn="View More" link="/products" />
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
