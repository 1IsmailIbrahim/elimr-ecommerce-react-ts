import { IProduct, ICategory, IBrand } from "../interfaces";

// function to add an item to the cart
export const addItemToCart = (
  cartProducts: IProduct[],
  selectedProduct: IProduct
) => {
  const exists = cartProducts.find(
    (item: IProduct) => item._id === selectedProduct._id
  );

  if (exists) {
    return cartProducts.map((item: IProduct) =>
      item._id === selectedProduct._id
        ? { ...item, quantity: (item.quantity ?? 0) + 1 }
        : item
    );
  }

  return [...cartProducts, { ...selectedProduct, quantity: 1 }];
};

// function to remove an item from the cart
export const removeItemFromCart = (
  cartItems: IProduct[],
  selectedProduct: IProduct
) => {
  if (selectedProduct.quantity && selectedProduct.quantity > 1) {
    return cartItems.map((item: IProduct) =>
      item._id === selectedProduct._id
        ? { ...item, quantity: (item.quantity ?? 0) - 1 }
        : item
    );
  }
  if (selectedProduct.quantity === 1) {
    return cartItems.filter(
      (item: IProduct) => item._id !== selectedProduct._id
    );
  }
  return cartItems;
};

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
