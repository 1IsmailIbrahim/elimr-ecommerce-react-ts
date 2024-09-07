import { useGetProductListByCategoryQuery } from "@/app/services/productsApiSlice";
import ProductCard from "@/components/Products/ProductCard";
import ProductsFilter from "@/components/Products/ProductsFilter";
import PaginationSkeleton from "@/components/skeleton/PaginationSkeleton";
import ProductCardSkeleton from "@/components/skeleton/ProductCardSkeleton";
import ProductsFilterSkeleton from "@/components/skeleton/ProductsFilterSkeleton";
import { CustomPagination } from "@/components/utils/CustomPagination";
import { IProduct } from "@/interfaces";
import { useState } from "react";
import { useParams } from "react-router-dom";

const ProductsByCategory = () => {
  const { id } = useParams<{ id: string }>();
  const productId = id as string;
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const {
    data: productsData,
    isLoading: loadingProducts,
    error: errorProducts,
  } = useGetProductListByCategoryQuery({
    id: productId,
    limit: itemsPerPage,
    page: currentPage,
  });
  const products: IProduct[] = productsData ? productsData.data : [];
  const [filteredProducts, setFilteredProducts] = useState<IProduct[]>([]);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  if (loadingProducts) {
    return (
      <div className="w-full min-h-[calc(100vh-(189px))]">
        <div className="container grid md:grid-cols-[280px_1fr] gap-4 lg:gap-8 p-4 md:p-8">
          <ProductsFilterSkeleton custom />
          <div className="space-y-28">
            <div className="grid gap-4 lg:gap-8 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
            <PaginationSkeleton />
          </div>
        </div>
      </div>
    );
  }

  if (errorProducts) {
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        Error loading data.
      </div>
    );
  }
  return (
    <div className="w-full min-h-[calc(100vh-(189px))]">
      <div className="container grid md:grid-cols-[280px_1fr] gap-4 lg:gap-8 p-4 md:p-8">
        <ProductsFilter
          products={products}
          onFilterProducts={setFilteredProducts}
          Category={true}
        />
        <div className="space-y-28">
          <div className=" grid gap-4 lg:gap-8 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 ">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id} {...product} />
            ))}
          </div>
          <CustomPagination
            currentPage={currentPage}
            totalPages={productsData?.paginationResult.numberOfPages || 0}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductsByCategory;
