import Banner from "@/components/Banner";
import BestProduct from "@/components/BestProductsCollection";
import CustomCarousel from "@/components/Carousel";
import Categories from "@/components/Categories";

export const HomePage = () => {
  return (
    <div className="container mt-8">
      <CustomCarousel />
      <Categories />
      <BestProduct title="Best Product" />
      <Banner />
      <BestProduct title="Latest fashion" />
    </div>
  );
};
