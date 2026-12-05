import { ReactNode } from "react";
import { IProduct } from "@/interfaces";
import { cn } from "@/lib/utils";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "../skeleton/ProductCardSkeleton";

interface ProductGridProps {
  products: IProduct[];
  isLoading?: boolean;
  skeletons?: number;
  className?: string;
  empty?: ReactNode;
}

const ProductGrid = ({ products, isLoading, skeletons = 8, className, empty }: ProductGridProps) => {
  if (!isLoading && products.length === 0 && empty) return <>{empty}</>;
  return (
    <div className={cn("grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4", className)}>
      {isLoading
        ? Array.from({ length: skeletons }, (_, i) => <ProductCardSkeleton key={i} />)
        : products.map((p) => <ProductCard key={p._id} {...p} />)}
    </div>
  );
};

export default ProductGrid;
