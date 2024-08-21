import { IProduct, ICategory, IBrand } from "../interfaces";

// function to filter products by selected filters
export const filterProductsByFilters = (
  products: IProduct[],
  selectedFilters: {
    category: string[];
    brand: string[];
    priceRange: [number, number];
  },
  categoriesData: ICategory[],
  brandsData: IBrand[]
) => {
  return products.filter((product) => {
    // Filter by category ID
    if (
      selectedFilters.category.length > 0 &&
      !selectedFilters.category.includes(
        categoriesData.find((cat) => cat._id === product.category)?._id ?? ""
      )
    ) {
      return false;
    }

    // Filter by brand ID
    if (
      selectedFilters.brand.length > 0 &&
      !selectedFilters.brand.includes(
        brandsData.find((brand) => brand._id === product.brand)?._id ?? ""
      )
    ) {
      return false;
    }

    // Filter by price range
    if (
      product.price < selectedFilters.priceRange[0] ||
      product.price > selectedFilters.priceRange[1]
    ) {
      return false;
    }

    return true;
  });
};
