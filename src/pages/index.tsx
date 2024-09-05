import Banner from "@/components/utils/Banner";
import CustomCarousel from "@/components/utils/Carousel";
import HomeCategories from "@/components/Category/HomeCategory";
import BrandsFeatured from "@/components/Brand/BrandsFeatured";
import {
  useGetProductListByCategoryQuery,
  useGetProductListQuery,
} from "@/app/services/productsApiSlice";
import { IProduct } from "@/interfaces";
import ProductsCollectionItem from "@/components/Products/ProductsCollectionItem";

const HomePage = () => {
  const productId = "66d72627879b2db3f140104e";

  const { data: productsCategoryData } = useGetProductListByCategoryQuery({
    id: productId,
    limit: 4,
    page: 1,
  });

  const { data: productsData } = useGetProductListQuery({
    limit: 20,
    page: 1,
  });

  const productsCategory: IProduct[] = productsCategoryData?.data ?? [];
  const products: IProduct[] = productsData?.data ?? [];

  const getRandomProducts = (items: IProduct[], count: number) => {
    const shuffled = [...items].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  const randomProducts = getRandomProducts(products, 4);

  return (
    <>
      <CustomCarousel />
      <div className="mt-8">
        <HomeCategories />
        <ProductsCollectionItem
          products={randomProducts}
          title="Our Products"
        />
        <Banner />
        <ProductsCollectionItem
          products={productsCategory}
          title="Latest Furniture"
          link={`/category/${productId}`}
        />
        <BrandsFeatured />
      </div>
    </>
  );
};
export default HomePage;
