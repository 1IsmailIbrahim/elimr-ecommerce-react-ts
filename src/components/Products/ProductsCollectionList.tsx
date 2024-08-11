import ProductCard from "./ProductCard";
import SubTitle from "../utils/SubTitle";

const ProductsCollectionList = ({ title }: { title: string }) => {
  const bestSellingProducts = [
    {
      id: 1,
      name: "Cozy Cashmere Sweater",
      originalPrice: 99.99,
      discountedPrice: 79.99,
      rating: 4.8,
      imageUrl: "/src/assets/about-1.jpeg",
    },
    {
      id: 2,
      name: "Sleek Leather Backpack",
      originalPrice: 149.99,
      discountedPrice: 119.99,
      rating: 4.6,
      imageUrl: "/src/assets/about-1.jpeg",
    },
    {
      id: 3,
      name: "Stylish Sunglasses",
      originalPrice: 59.99,
      discountedPrice: 39.99,
      rating: 4.7,
      imageUrl: "/src/assets/about-1.jpeg",
    },
    {
      id: 4,
      name: "Plush Memory Foam Pillow",
      originalPrice: 49.99,
      discountedPrice: 39.99,
      rating: 4.9,
      imageUrl: "/src/assets/about-1.jpeg",
    },
  ];

  return (
    <section className="bg-background py-8 lg:py-10">
      <div className="">
        <SubTitle title={title} btn="View More" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {bestSellingProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              originalPrice={product.originalPrice}
              discountedPrice={product.discountedPrice}
              rating={product.rating}
              imageUrl={product.imageUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsCollectionList;
