import HomeCategories from "@/components/Category/HomeCategory";
import BrandsFeatured from "@/components/Brand/BrandsFeatured";
import {
  useGetProductListByCategoryQuery,
  useGetProductListQuery,
} from "@/app/services/productsApiSlice";
import { IProduct } from "@/interfaces";
import ProductsCollectionItem from "@/components/Products/ProductsCollectionItem";
import { getRandomItems } from "@/utils/functions";
import HeroSection from "@/components/utils/HeroSection";
import CustomCarousel from "@/components/utils/Carousel";

const HomePage = () => {
  const productId = "66d72627879b2db3f140104e";

  const { data: productsCategoryData, isLoading: productCategoryLoding } =
    useGetProductListByCategoryQuery({
      id: productId,
      limit: 4,
      page: 1,
    });

  const { data: productsData, isLoading: productLoding } =
    useGetProductListQuery({
      limit: 20,
      page: 1,
    });

  const productsCategory: IProduct[] = productsCategoryData?.data ?? [];
  const products: IProduct[] = productsData?.data ?? [];

  const randomProducts = getRandomItems(products, 4);

  return (
    <>
      <HeroSection />
      <div className="mt-8">
        <HomeCategories />
        <ProductsCollectionItem
          products={randomProducts}
          title="Our Products"
          isLoading={productLoding}
        />
        <CustomCarousel />
        <ProductsCollectionItem
          products={productsCategory}
          title="Latest Furniture"
          link={`/category/${productId}`}
          isLoading={productCategoryLoding}
        />
        <BrandsFeatured />
      </div>
    </>
  );
};
export default HomePage;
