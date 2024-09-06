import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { IProduct } from "@/interfaces";
import {
  useGetProductListByCategoryQuery,
  useGetProductQuery,
} from "@/app/services/productsApiSlice";
import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";
import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import StarRating from "@/components/utils/StarRating";
import CustomerReviews from "@/components/utils/CustomerReviews";
import { useAddProductToCartMutation } from "@/app/services/cartApiSlice";
import { useToast } from "@/components/ui/use-toast";
import Spinner from "@/components/utils/Spinner";
import ProductsCollectionItem from "@/components/Products/ProductsCollectionItem";
import ProductPageInfoSkeleton from "@/components/skeleton/ProductPageInfoSkeleton";

interface IUser {
  role: string;
}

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
    className="aspect-[2/3] object-contain border rounded-lg overflow-hidden cursor-pointer"
    onClick={onClick}
  />
);

const ProductPageInfo = () => {
  const { id } = useParams<{ id: string }>();
  const productId = id as string;
  const [mainImage, setMainImage] = useState<string>("");
  const [indexColor, setIndexColor] = useState<number>(0);
  const [user, setUser] = useState<IUser | null>(null);
  const { toast } = useToast();
  const [addToCart, { isLoading: cartLoading }] = useAddProductToCartMutation();
  const { data, error, isLoading } = useGetProductQuery({ id: productId });
  const categoryId = data?.data.category || "";

  const { data: productsCategoryData } = useGetProductListByCategoryQuery({
    id: categoryId,
    limit: 4,
    page: 1,
  });

  const productsCategory: IProduct[] = productsCategoryData?.data ?? [];

  const { data: categoryData } = useGetCategoryListQuery({
    limit: 10,
    page: 1,
  });
  const { data: brandData } = useGetBrandListQuery({
    limit: 50,
    page: 1,
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser: IUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("Failed to parse user data:", error);
        setUser(null);
      }
    }
  }, []);

  useEffect(() => {
    if (data) {
      setMainImage(data.data.imageCover);
    }
  }, [data]);

  if (isLoading)
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        <ProductPageInfoSkeleton />
      </div>
    );
  if (error)
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        Error loading product data.
      </div>
    );

  if (data) {
    const product: IProduct = data.data;
    const productImages = product.images;

    const getBrandNameById = (id: string) => {
      const brand = brandData?.data.find((b) => b._id === id);
      return brand ? brand.name : "Unknown Brand";
    };

    const getCategoryNameById = (id: string) => {
      const category = categoryData?.data.find((c) => c._id === id);
      return category ? category.name : "Unknown Category";
    };

    const addToCartHandler = async () => {
      if (!user) {
        console.error("At first login please");
        return;
      }
      if (product.availableColors && product.availableColors.length > 0) {
        if (indexColor === null) {
          toast({
            title: "Please choose the color of product",
            variant: "destructive",
          });
          return;
        }
      }
      const result = await addToCart({
        productId: product._id,
        color: product.availableColors
          ? product.availableColors[indexColor]
          : "",
      });
      if (result.error) {
        toast({
          description: `Failed to add ${product.title} to the cart.`,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Product added",
          description: `${product.title} has been added to your cart.`,
          variant: "success",
        });
      }
    };

    return (
      <>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 items-start max-w-6xl px-4 mx-auto py-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-start">
            <div className="col-span-5 md:col-span-4">
              <ProductImage src={mainImage} alt="Main Product Image" />
            </div>
            <div className="flex md:grid gap-3 col-span-5 md:col-span-1">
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
          <div className="grid gap-4 md:gap-10 items-start space-y-2">
            <div className="grid gap-2 space-y-2">
              <Badge variant="outline" className="w-fit">
                {getCategoryNameById(product.category)}
              </Badge>
              <h1 className="font-bold text-3xl lg:text-4xl">
                {product.title}
              </h1>
              <div>
                {product.ratingsAverage !== undefined &&
                product.ratingsQuantity !== undefined ? (
                  <StarRating
                    ratingsAverage={product.ratingsAverage}
                    ratingsQuantity={product.ratingsQuantity}
                  />
                ) : (
                  <p className="font-semibold">No ratings available</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Brand:</span>
                <span>{getBrandNameById(product.brand)}</span>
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
                        onClick={() => setIndexColor(index)}
                        className={`w-8 h-8 rounded-full cursor-pointer ${
                          indexColor === index ? "ring-2 ring-primary" : ""
                        }`}
                        style={{
                          backgroundColor: color,
                          border:
                            color === "#FFFFFF"
                              ? "0.5px solid gray"
                              : color === "#000000"
                              ? "0.5px solid gray"
                              : "none",
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
              {product.sizes && (
                <div className="grid gap-2">
                  <span className="font-semibold">Size:</span>
                  <div className="flex items-center gap-2">
                    {product.sizes.map((size) => (
                      <Button key={size} variant="outline" size="sm">
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
              {user?.role &&
                user.role !== "admin" &&
                (product.quantity >= 1 && user.role === "user" ? (
                  <Button
                    size="lg"
                    onClick={addToCartHandler}
                    disabled={cartLoading}
                  >
                    {cartLoading ? <Spinner /> : "Add to cart"}
                  </Button>
                ) : (
                  <div className="product-cart-remove px-3 py-2 d-inline mx-3">
                    Out of Stock
                  </div>
                ))}
            </div>
            <div className="grid gap-4">
              <h2 className="font-bold text-2xl">Product Description</h2>
              <div className="prose">
                <p>{product.description}</p>
              </div>
            </div>
          </div>
        </div>
        <CustomerReviews id={{ id: productId }} />
        <ProductsCollectionItem
          products={productsCategory}
          title="Products you may like"
          link={`/category/${product.category}`}
        />
      </>
    );
  }

  return null;
};

export default ProductPageInfo;
