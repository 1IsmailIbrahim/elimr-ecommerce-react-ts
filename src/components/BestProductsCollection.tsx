import { ChevronRightIcon } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

const BestProduct = ({ title }: { title: string }) => {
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
      <div className="container px-4 md:px-6">
        <div className="flex items-center justify-between py-8 lg:py-10">
          <h2 className="text-xl font-bold tracking-tight md:text-3xl">
            {title}
          </h2>
          <Link
            to="products"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            View More
            <ChevronRightIcon className="h-4 w-4" />
          </Link>
        </div>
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

export default BestProduct;
