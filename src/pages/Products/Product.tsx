import { useState, useMemo } from "react";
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

interface Product {
  id: number;
  name: string;
  originalPrice: number;
  discountedPrice: number;
  rating: number;
  imageUrl: string;
  category: string;
  brand: string;
}

interface Filters {
  category: string[];
  brand: string[];
  priceRange: [number, number];
}

const ProductPage = () => {
  const products: Product[] = [
    {
      id: 1,
      name: "Luxury Leather Briefcase",
      originalPrice: 3499.99,
      discountedPrice: 2999.99,
      rating: 4.5,
      imageUrl: "/src/assets/about-1.jpeg",
      category: "Accessories",
      brand: "Acme",
    },
    {
      id: 2,
      name: "Artisan Ceramic Vase",
      originalPrice: 599.99,
      discountedPrice: 499.99,
      rating: 4.2,
      imageUrl: "/src/assets/about-2.jpeg",
      category: "Decor",
      brand: "Artisan",
    },
    {
      id: 3,
      name: "Executive Ergonomic Chair",
      originalPrice: 1799.99,
      discountedPrice: 1499.99,
      rating: 4.7,
      imageUrl: "/src/assets/about-3.jpeg",
      category: "Furniture",
      brand: "Ergo",
    },
    {
      id: 4,
      name: "Luxury Chandelier",
      originalPrice: 5999.99,
      discountedPrice: 4999.99,
      rating: 4.9,
      imageUrl: "/src/assets/application-1.png",
      category: "Lighting",
      brand: "Glow",
    },
  ];

  const [selectedFilters, setSelectedFilters] = useState<Filters>({
    category: [],
    brand: [],
    priceRange: [0, 10000],
  });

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

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (
        selectedFilters.category.length > 0 &&
        !selectedFilters.category.includes(product.category)
      ) {
        return false;
      }
      if (
        selectedFilters.brand.length > 0 &&
        !selectedFilters.brand.includes(product.brand)
      ) {
        return false;
      }
      if (
        product.discountedPrice < selectedFilters.priceRange[0] ||
        product.discountedPrice > selectedFilters.priceRange[1]
      ) {
        return false;
      }
      return true;
    });
  }, [selectedFilters, products]);

  return (
    <div className="w-full h-screen">
      <div className="container grid md:grid-cols-[280px_1fr] gap-8 p-4 md:p-8">
        {/* Filters Section */}
        <div className="rounded-lg p-4 md:p-6">
          <h2 className="text-xl font-bold mb-4">Filters</h2>
          <Accordion type="single" collapsible>
            <AccordionItem value="category">
              <AccordionTrigger className="text-base">
                Category
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-2">
                  {["Accessories", "Decor", "Furniture", "Lighting"].map(
                    (category) => (
                      <Label
                        key={category}
                        className="flex items-center gap-2 font-normal"
                      >
                        <Checkbox
                          onCheckedChange={() =>
                            handleFilterChange("category", category)
                          }
                        />
                        {category}
                      </Label>
                    )
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="brand">
              <AccordionTrigger className="text-base">Brand</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-2">
                  {["Acme", "Artisan", "Ergo", "Glow"].map((brand) => (
                    <Label
                      key={brand}
                      className="flex items-center gap-2 font-normal"
                    >
                      <Checkbox
                        onCheckedChange={() =>
                          handleFilterChange("brand", brand)
                        }
                      />
                      {brand}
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

        {/* Products Section */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 ">
          {filteredProducts.map((product) => (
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
    </div>
  );
};

export default ProductPage;
