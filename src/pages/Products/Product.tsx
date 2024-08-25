import { useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import ProductCard from "@/components/Products/ProductCard";
import { IBrand, ICategory, IProduct } from "@/interfaces";
import { useGetProductListQuery } from "@/app/services/productsApiSlice";
import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";
import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import { filterProductsByFilters } from "@/utils/functions";
import { CustomPagination } from "@/components/ui/CustomPagination";

interface Filters {
  category: string[];
  brand: string[];
  priceRange: [number, number];
}

const ProductPage = () => {
  const [selectedFilters, setSelectedFilters] = useState<Filters>({
    category: [],
    brand: [],
    priceRange: [0, 10000],
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const {
    data: productsData,
    isLoading: loadingProducts,
    error: errorProducts,
  } = useGetProductListQuery({ limit: itemsPerPage, page: currentPage });

  const {
    data: categoriesData,
    isLoading: loadingCategories,
    error: errorCategories,
  } = useGetCategoryListQuery({ limit: 100, page: 1 });

  const {
    data: brandsData,
    isLoading: loadingBrands,
    error: errorBrands,
  } = useGetBrandListQuery({ limit: 100, page: 1 });

  const products: IProduct[] = productsData ? productsData.data : [];

  if (loadingProducts || loadingCategories || loadingBrands) {
    return (
      <div className="container min-h-[calc(100vh-189px)]">Loading...</div>
    );
  }

  if (errorProducts || errorCategories || errorBrands) {
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        Error loading data.
      </div>
    );
  }

  const filteredProducts = filterProductsByFilters(
    products,
    selectedFilters,
    categoriesData?.data || [],
    brandsData?.data || []
  );

  const handleFilterChange = (
    type: keyof Filters,
    value: string | [number, number]
  ) => {
    setSelectedFilters((prevFilters) => {
      const updatedFilters = { ...prevFilters };

      if (type === "category" || type === "brand") {
        const selectedList = updatedFilters[type] as string[];
        updatedFilters[type] = selectedList.includes(value as string)
          ? selectedList.filter((item) => item !== value)
          : [...selectedList, value as string];
      } else if (
        type === "priceRange" &&
        Array.isArray(value) &&
        value.length === 2
      ) {
        updatedFilters.priceRange = value as [number, number];
      }

      return updatedFilters;
    });
  };

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="w-full min-h-[calc(100vh-(189px))]">
      <div className="container grid md:grid-cols-[280px_1fr] gap-4 lg:gap-8 p-4 md:p-8">
        <div className="rounded-lg p-2 md:p-6">
          <h2 className="text-xl font-bold mb-4">Filters</h2>
          <Accordion type="single" collapsible>
            <AccordionItem value="category">
              <AccordionTrigger className="text-base">
                Category
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-2">
                  {categoriesData?.data.map((category: ICategory) => (
                    <Label
                      key={category._id}
                      className="flex items-center gap-2 font-normal"
                    >
                      <Checkbox
                        onCheckedChange={() =>
                          handleFilterChange("category", category._id)
                        }
                      />
                      {category.name}
                    </Label>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="brand">
              <AccordionTrigger className="text-base">Brand</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-2">
                  {brandsData?.data.map((brand: IBrand) => (
                    <Label
                      key={brand._id}
                      className="flex items-center gap-2 font-normal"
                    >
                      <Checkbox
                        onCheckedChange={() =>
                          handleFilterChange("brand", brand._id)
                        }
                      />
                      {brand.name}
                    </Label>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="priceRange">
              <AccordionTrigger className="text-base">
                Price Range
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4">
                  <Slider
                    id="priceRange"
                    min={0}
                    max={10000}
                    step={100}
                    defaultValue={[0, 10000]}
                    onValueChange={(value) => {
                      if (value.length === 2) {
                        handleFilterChange(
                          "priceRange",
                          value as [number, number]
                        );
                      }
                    }}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>${selectedFilters.priceRange[0]}</span>
                    <span>${selectedFilters.priceRange[1]}</span>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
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

export default ProductPage;
