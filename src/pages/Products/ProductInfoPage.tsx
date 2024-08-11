import { Star } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { useState } from "react";
import ProductsCollectionList from "../../components/Products/ProductsCollectionList";

interface ProductImageProps {
  src: string;
  alt: string;
  onClick?: () => void;
}

const ProductImage = ({ src, alt, onClick }: ProductImageProps) => (
  <img
    src={src}
    alt={alt}
    className="aspect-[2/3] object-cover border rounded-lg overflow-hidden cursor-pointer"
    onClick={onClick}
  />
);

const ProductPageInfo = () => {
  const [mainImage, setMainImage] = useState("/src/assets/about-1.jpeg");
  const productImages = [
    "/src/assets/about-1.jpeg",
    "/src/assets/about-2.jpeg",
    "/src/assets/about-3.jpeg",
    "/src/assets/application-1.png",
  ];

  return (
    <>
      <div className="grid md:grid-cols-2 gap-6 lg:gap-12 items-start max-w-6xl px-4 mx-auto py-6">
        <div className="grid md:grid-cols-5 gap-3 items-start">
          <div className="md:col-span-4">
            <ProductImage src={mainImage} alt="Main Product Image" />
          </div>
          <div className="grid gap-3 md:col-span-1">
            {productImages.map((src, index) => (
              <ProductImage
                key={index}
                src={src}
                alt={`Product Image ${index + 1}`}
                onClick={() => setMainImage(src)}
              />
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:gap-10 items-start">
          <div className="grid gap-2">
            <Badge variant="outline" className="w-fit">
              Clothing
            </Badge>
            <h1 className="font-bold text-3xl lg:text-4xl">
              Acme Circles T-Shirt
            </h1>
            <div className="flex items-center gap-0.5">
              {[...Array(3)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary" />
              ))}
              {[...Array(2)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-muted stroke-muted-foreground"
                />
              ))}
              <span className="text-muted-foreground ml-2">
                4.3 (120 reviews)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">Brand:</span>
              <span>Acme Inc.</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">Price:</span>
              <span className="text-4xl font-bold">$99</span>
            </div>
            <div className="grid gap-2">
              <span className="font-semibold">Available Colors:</span>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-black" />
                <div className="w-8 h-8 rounded-full bg-white border" />
                <div className="w-8 h-8 rounded-full bg-blue-500" />
              </div>
            </div>
            <div className="grid gap-2">
              <span className="font-semibold">Size:</span>
              <div className="flex items-center gap-2">
                {["S", "M", "L", "XL"].map((size) => (
                  <Button key={size} variant="outline" size="sm">
                    {size}
                  </Button>
                ))}
              </div>
            </div>
            <div className="grid gap-2">
              <span className="font-semibold">Quantity:</span>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  -
                </Button>
                <span>1</span>
                <Button variant="outline" size="sm">
                  +
                </Button>
              </div>
            </div>
            <Button size="lg">Add to cart</Button>
          </div>

          <div className="grid gap-4">
            <h2 className="font-bold text-2xl">Product Description</h2>
            <div className="prose">
              <p>
                The Acme Circles T-Shirt is a stylish and comfortable addition
                to your wardrobe. Crafted with high-quality materials, this
                t-shirt features a unique circular pattern that adds a modern
                touch to your casual look.
              </p>
            </div>
          </div>
        </div>
      </div>
      <ProductsCollectionList title="Products you may like" />
    </>
  );
};

export default ProductPageInfo;
