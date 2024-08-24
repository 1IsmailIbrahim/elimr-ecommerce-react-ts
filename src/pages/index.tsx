import Banner from "@/components/utils/Banner";
import ProductsCollectionList from "@/components/Products/ProductsCollectionList";
import BrandsFeatured from "@/components/utils/BrandsFeatured";
import CustomCarousel from "@/components/utils/Carousel";
import HomeCategories from "@/components/Category/HomeCategory";

const HomePage = () => {
  return (
    <>
      <CustomCarousel />
      <div className="container mt-8">
        <HomeCategories />
        <ProductsCollectionList title="Best Product" />
        <Banner />
        <ProductsCollectionList title="Latest fashion" />
        <BrandsFeatured />
      </div>
    </>
  );
};
export default HomePage;
