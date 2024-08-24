import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import image1 from "@/images/carousel-image-1.jpg";
import image2 from "@/images/carousel-image-2.jpg";
import image3 from "@/images/carousel-image-3.jpg";
import image4 from "@/images/carousel-image-4.jpg";
import image5 from "@/images/carousel-image-5.jpg";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const images = [image1, image2, image3, image4, image5];

const clonedImages = [...images, images[0]];

const CustomCarousel = () => {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );

  return (
    <div className="flex justify-center w-full">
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
          {clonedImages.map((image, index) => (
            <CarouselItem key={index}>
              <div>
                <img
                  src={image}
                  alt={`Carousel Image ${index + 1}`}
                  className="object-cover w-full h-[470px]"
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
