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
    limit: 4, // Limit to 4 products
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
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product._id} // Assuming _id is the unique identifier from the API
              _id={product._id}
              title={product.title}
              price={product.price}
              priceAfterDiscount={product.priceAfterDiscount}
              ratingsQuantity={product.ratingsQuantity} // Assuming you have a rating field
              imageCover={product.imageCover} // Adjust this field based on the API response
              slug={""}
              description={""}
              quantity={0}
              sold={0}
              availableColors={[]}
              images={[]}
              category={""}
              subcategory={[]}
              reviews={[]}
              brand={""}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsCollectionList;
