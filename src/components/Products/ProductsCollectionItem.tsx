import ProductCard from "./ProductCard";
import SubTitle from "../utils/SubTitle";
import { IProduct } from "@/interfaces";
import ProductsCollectionItemSkeleton from "../skeleton/ProductsCollectionItemSkeleton";

const ProductsCollectionItem = ({
  title,
  products,
  link = "/products",
  isLoading,
}: {
  title: string;
  products: IProduct[];
  link?: string;
  isLoading?: boolean;
}) => {
  if (isLoading) return <ProductsCollectionItemSkeleton />;

  return (
    <section className="container bg-background py-8 lg:py-10">
      <div className="">
        <SubTitle title={title} btn="View More" link={link} />
        <div className="grid gap-4 lg:gap-8 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsCollectionItem;
