import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import image1 from "@/images/carousel-image-1.jpg";
import image2 from "@/images/carousel-image-2.jpg";
import image3 from "@/images/carousel-image-3.jpg";
import image4 from "@/images/carousel-image-4.jpg";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import CarouselSkeleton from "../skeleton/CarouselSkeleton";

const images = [
  {
    src: image1,
    title: "Up to 30% Off Laptops",
    description:
      "Upgrade your computing experience with our best-selling laptops.",
  },
  {
    src: image2,
    title: "Home Appliances Sale",
    description: "Top-quality appliances at unbeatable prices.",
  },
  {
    src: image3,
    title: "Latest Fashion Trends",
    description: "Stay ahead of the curve with our trending fashion items.",
  },
  {
    src: image4,
    title: "Stylish Furniture Collection",
    description:
      "Transform your living space with our exclusive furniture designs.",
  },
];

const clonedImages = [...images, images[0]];

const CustomCarousel = () => {
  const [showCarousel, setShowCarousel] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowCarousel(true);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const plugin = React.useRef(Autoplay({ delay: 3000 }));

  return (
    <>
      {!showCarousel ? (
        <CarouselSkeleton />
      ) : (
        <div className="container flex justify-center w-full">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[plugin.current]}
            className="w-full"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
          >
            <CarouselContent>
              {clonedImages.map((item, index) => (
                <CarouselItem key={index}>
                  <div className="relative">
                    <img
                      src={item.src}
                      alt={`Carousel Image ${index + 1}`}
                      className="object-cover w-full h-[470px]"
                    />
                    <div className="absolute bottom-10 left-10 text-white bg-black bg-opacity-50 p-4 rounded">
                      <h2 className="text-2xl font-bold">{item.title}</h2>
                      <p className="text-lg">{item.description}</p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      )}
    </>
  );
};

export default CustomCarousel;
