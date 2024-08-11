import Banner from "@/components/Banner";
import BestProduct from "@/components/BestProductsCollection";
import Brands from "@/components/Brands";
import CustomCarousel from "@/components/Carousel";
import Categories from "@/components/Categories";

export const HomePage = () => {
  return (
    <>
      <CustomCarousel />
      <div className="container mt-8">
        <Categories />
        <BestProduct title="Best Product" />
        <Banner />
        <BestProduct title="Latest fashion" />
        <Brands />
      </div>
    </>
  );
};
