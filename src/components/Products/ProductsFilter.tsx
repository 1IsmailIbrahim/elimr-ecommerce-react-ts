import { useState, useEffect } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { IBrand, ICategory, IProduct } from "@/interfaces";
import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";
import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import { filterProductsByFilters } from "@/utils/functions";
import ProductsFilterSkeleton from "../skeleton/ProductsFilterSkeleton";

interface Filters {
  category: string[];
  brand: string[];
  priceRange: [number, number];
}

interface ProductsFilterProps {
  products: IProduct[];
  onFilterProducts: (filteredProducts: IProduct[]) => void;
  Category?: boolean;
  brand?: boolean;
}

const ProductsFilter = ({
  products,
  onFilterProducts,
  Category,
  brand,
}: ProductsFilterProps) => {
  const [selectedFilters, setSelectedFilters] = useState<Filters>({
    category: [],
    brand: [],
    priceRange: [0, 10000],
  });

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

  useEffect(() => {
    const filteredProducts = filterProductsByFilters(
      products,
      selectedFilters,
      categoriesData?.data || [],
      brandsData?.data || []
    );
    onFilterProducts(filteredProducts);
  }, [selectedFilters, products, categoriesData, brandsData, onFilterProducts]);

  const handleFilterChange = (
    type: keyof Filters,
    value: string | [number, number]
  ) => {
    const updatedFilters = { ...selectedFilters };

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

    setSelectedFilters(updatedFilters);
  };

  if (loadingCategories || loadingBrands) {
    return <ProductsFilterSkeleton custom={Category || brand} />;
  }

  if (errorCategories || errorBrands) {
    return <div>Error loading filters.</div>;
  }

  return (
    <div className="rounded-lg p-2 md:p-6">
      <h2 className="text-xl font-bold mb-4">Filters</h2>
      <Accordion type="single" collapsible>
        {/* Category Filter */}
        {!Category && (
          <AccordionItem value="category">
            <AccordionTrigger className="text-base">Category</AccordionTrigger>
            <AccordionContent>
              <div className="grid gap-2">
                {categoriesData?.data?.map((category: ICategory) => (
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
        )}

        {/* Brand Filter */}
        {!brand && (
          <AccordionItem value="brand">
            <AccordionTrigger className="text-base">Brand</AccordionTrigger>
            <AccordionContent>
              <div className="grid gap-2">
                {brandsData?.data?.map((brand: IBrand) => (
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
        )}

        {/* Price Range Filter */}
        <AccordionItem value="priceRange">
          <AccordionTrigger className="text-base">Price Range</AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="grid gap-4">
              <Slider
                id="priceRange"
                min={0}
                max={10000}
                step={100}
                defaultValue={[0, 10000]}
                onValueChange={(value) => {
                  if (value.length === 2) {
                    handleFilterChange("priceRange", value as [number, number]);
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
  );
};

export default ProductsFilter;
