import * as React from "react";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const images = [
  "/src/assets/about-1.jpeg",
  "/src/assets/about-2.jpeg",
  "/src/assets/about-3.jpeg",
  "/src/assets/application-1.png",
];

// Clone the first image to enable a smooth transition
const clonedImages = [...images, images[0]];

const CustomCarousel = () => {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );

  return (
    <div className="flex justify-center w-full">
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent>
          {clonedImages.map((image, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <img
                  src={image}
                  alt={`Carousel Image ${index + 1}`}
                  className="object-cover w-full h-[470px] rounded"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default CustomCarousel;
