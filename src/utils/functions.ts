import { IProduct, ICategory, IBrand } from "../interfaces";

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
    if (
      selectedFilters.brand.length > 0 &&
      !selectedFilters.brand.includes(
        brandsData.find((brand) => brand._id === product.brand)?._id ?? ""
      )
    ) {
      return false;
    }
    if (
      product.price < selectedFilters.priceRange[0] ||
      product.price > selectedFilters.priceRange[1]
    ) {
      return false;
    }

    return true;
  });
};

export const getRandomItems = <T>(items: T[], count: number): T[] => {
  const shuffled = [...items].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};
