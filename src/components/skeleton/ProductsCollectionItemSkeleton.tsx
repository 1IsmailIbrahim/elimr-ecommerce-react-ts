import ProductCardSkeleton from "./ProductCardSkeleton";
import SubTitleSkeleton from "./SubTitleSkeleton";

const ProductsCollectionItemSkeleton = () => (
  <section className="container bg-background py-8 lg:py-10">
    <SubTitleSkeleton />
    <div className="grid gap-4 lg:gap-8 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4">
      {[1, 2, 3, 4].map((i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  </section>
);
export default ProductsCollectionItemSkeleton;
