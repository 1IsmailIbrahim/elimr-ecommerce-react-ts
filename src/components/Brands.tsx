import { useTheme } from "@/providers/theme-provider";
import { ChevronRightIcon } from "lucide-react";
import { Link } from "react-router-dom";

const BrandsItem = ({ image }: { image: string }) => (
  <div className="relative group grid overflow-hidden">
    <Link to="#" className="absolute inset-0 z-10">
      <span className="sr-only">View brand</span>
    </Link>
    <img src={image} alt="Brand" className="object-contain w-full h-32" />
  </div>
);

const Brands = () => {
  const { theme } = useTheme();

  const brandsImages = [
    "/src/assets/brands/cannon.png",
    "/src/assets/brands/apple.png",
    "/src/assets/brands/huawei.png",
    "/src/assets/brands/Xiaomi.png",
    theme === "dark"
      ? "/src/assets/brands/polo-white.png"
      : "/src/assets/brands/polo.png",
  ];

  return (
    <div className="w-full py-8 lg:py-10">
      <section className="w-full">
        <div className="container flex items-center justify-between px-4 md:px-6">
          <h2 className="py-0 text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
            Brands
          </h2>
          <Link
            to="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            View More
            <ChevronRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <section className="w-full py-8">
        <div className="container grid grid-cols-1 gap-4 px-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6 lg:grid-cols-5 lg:gap-8">
          {brandsImages.map((image, index) => (
            <BrandsItem key={index} image={image} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Brands;
