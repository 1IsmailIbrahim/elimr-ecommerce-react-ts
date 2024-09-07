import { useState, useEffect } from "react";
import image from "@/images/bannar-2.jpg";
import CarouselSkeleton from "../skeleton/CarouselSkeleton";

const Banner = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBanner(true);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {!showBanner ? (
        <carouselSkeleton />
      ) : (
        <section className="container text-center md:text-start relative w-full h-[400px] overflow-hidden my-6 md:my-8 rounded">
          <img
            src={image}
            alt="Banner"
            width={1920}
            height={270}
            className="w-full h-full object-cover"
            style={{ aspectRatio: "1920/400", objectFit: "cover" }}
          />
          <div className="absolute inset-0 dark:bg-background/50 flex flex-col items-center justify-center text-white p-6 md:p-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Up to 30% Off Laptops
            </h2>
            <p className="text-lg md:text-xl mb-6">
              Upgrade your computing experience with our best-selling laptops.
            </p>
          </div>
        </section>
      )}
    </>
  );
};

export default Banner;
