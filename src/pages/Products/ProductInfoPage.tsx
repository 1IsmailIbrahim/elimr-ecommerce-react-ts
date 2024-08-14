import { Star } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { useState } from "react";
import ProductsCollectionList from "../../components/Products/ProductsCollectionList";
import { IProduct } from "@/interfaces";
import { useGetProductQuery } from "@/app/services/productsApiSlice";
import { useParams } from "react-router-dom"; // Import useParams

const ProductImage = ({
  src,
  alt,
  onClick,
}: {
  src: string;
  alt: string;
  onClick?: () => void;
}) => (
  <img
    src={src}
    alt={alt}
    className="aspect-[2/3] object-cover border rounded-lg overflow-hidden cursor-pointer"
    onClick={onClick}
  />
);

const ProductPageInfo = () => {
  const { id } = useParams<{ id: string }>(); // Get the product ID from URL parameters
  const productId = id as string;
  console.log({ id: productId });
  const { data, error, isLoading } = useGetProductQuery({ id: productId });
  const [mainImage, setMainImage] = useState<string>("");

  // Handle loading and error states
  if (isLoading)
    return (
      <div className="container min-h-[calc(100vh-189px)]">Loading...</div>
    );
  if (error)
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        Error loading product data.
      </div>
    );

  // Check if data is available and update state with the main image
  if (data) {
    const product: IProduct = data.data;
    const productImages = product.images;

    // Set the main image once the data is loaded
    if (!mainImage) {
      setMainImage(product.imageCover);
    }

    return (
      <>
        <div className="grid md:grid-cols-2 gap-6 lg:gap-12 items-start max-w-6xl px-4 mx-auto py-6">
          <div className="grid md:grid-cols-5 gap-3 items-start">
            <div className="md:col-span-4">
              <ProductImage src={mainImage} alt="Main Product Image" />
            </div>
            <div className="grid gap-3 md:col-span-1">
              {productImages?.map((src, index) => (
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
                {product.category}
              </Badge>
              <h1 className="font-bold text-3xl lg:text-4xl">
                {product.title}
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
                  {product.ratingsQuantity} reviews
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Brand:</span>
                <span>{product.brand}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Price:</span>
                <span className="text-4xl font-bold">${product.price}</span>
              </div>
              {product.availableColors.length > 0 && (
                <div className="grid gap-2">
                  <span className="font-semibold">Available Colors:</span>
                  <div className="flex items-center gap-2">
                    {product.availableColors.map((color, index) => (
                      <div
                        key={index}
                        className="w-8 h-8 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              )}
              {product.sizes && (
                <div className="grid gap-2">
                  <span className="font-semibold">Size:</span>
                  <div className="flex items-center gap-2">
                    {product.sizes?.map((size) => (
                      <Button key={size} variant="outline" size="sm">
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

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
                <p>{product.description}</p>
              </div>
            </div>
          </div>
        </div>
        <ProductsCollectionList title="Products you may like" />
      </>
    );
  }

  return null; // Fallback if there's no product data
};

export default ProductPageInfo;
