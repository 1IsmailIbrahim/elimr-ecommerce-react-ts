import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Heart, PackageX, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { useGetProductListQuery, useGetProductQuery } from "@/app/services/productsApiSlice";
import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";
import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import { Button } from "@/components/ui/button";
import CustomerReviews from "@/components/utils/CustomerReviews";
import ProductsCollectionItem from "@/components/Products/ProductsCollectionItem";
import ProductPageInfoSkeleton from "@/components/skeleton/ProductPageInfoSkeleton";
import EmptyState from "@/components/utils/EmptyState";
import Stars from "@/components/utils/StarRating";
import { useAddToCart, useWishlist } from "@/hook/useShopActions";
import { discountPercent, effectivePrice, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

const perks = [
  { icon: Truck, text: "Free, tracked delivery on every order" },
  { icon: RotateCcw, text: "Free 30-day returns" },
  { icon: ShieldCheck, text: "Two-year warranty included" },
];

const ProductPageInfo = () => {
  const { id = "" } = useParams<{ id: string }>();
  const { data, isLoading, isError } = useGetProductQuery({ id });
  const product = data?.data;
  const [activeImage, setActiveImage] = useState(0);
  const [colorIndex, setColorIndex] = useState(0);
  const cart = useAddToCart();
  const wishlist = useWishlist(id);

  const { data: categories } = useGetCategoryListQuery({ limit: 100, page: 1 });
  const { data: brands } = useGetBrandListQuery({ limit: 200, page: 1 });
  const { data: related, isLoading: loadingRelated } = useGetProductListQuery(
    { limit: 5, page: 1, category: product ? [product.category] : [], sort: "-sold" },
    { skip: !product }
  );

  useEffect(() => {
    setActiveImage(0);
    setColorIndex(0);
  }, [id]);

  if (isLoading) return <ProductPageInfoSkeleton />;
  if (isError || !product)
    return (
      <div className="container py-16">
        <EmptyState
          icon={PackageX}
          title="This product isn't available"
          text="It may have been removed or the link is wrong."
          action={
            <Button asChild variant="outline">
              <Link to="/products">Back to the shop</Link>
            </Button>
          }
        />
      </div>
    );

  const gallery = product.images?.length ? product.images : [product.imageCover];
  const category = categories?.data.find((c) => c._id === product.category);
  const brand = brands?.data.find((b) => b._id === product.brand);
  const off = discountPercent(product);
  const colors = product.availableColors ?? [];
  const inStock = product.quantity > 0;
  const lowStock = inStock && product.quantity <= 10;
  const relatedItems = (related?.data ?? []).filter((p) => p._id !== product._id).slice(0, 4);

  return (
    <>
      <div className="container pt-6 md:pt-10">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span>/</span>
          <Link to="/products" className="hover:text-foreground">
            Shop
          </Link>
          {category && (
            <>
              <span>/</span>
              <Link to={`/category/${category._id}`} className="hover:text-foreground">
                {category.name}
              </Link>
            </>
          )}
        </nav>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <div className="flex flex-col-reverse gap-4 md:flex-row">
            {gallery.length > 1 && (
              <div className="no-scrollbar flex gap-3 overflow-x-auto md:w-20 md:flex-col md:overflow-visible">
                {gallery.map((src, i) => (
                  <button
                    key={src + i}
                    onClick={() => setActiveImage(i)}
                    aria-label={`Show image ${i + 1}`}
                    className={cn(
                      "aspect-square w-20 shrink-0 overflow-hidden rounded-md border-2 bg-secondary/70 p-1.5 transition-colors",
                      i === activeImage ? "border-foreground" : "border-transparent hover:border-border"
                    )}
                  >
                    <img src={src} alt="" className="h-full w-full object-contain mix-blend-multiply dark:mix-blend-normal" />
                  </button>
                ))}
              </div>
            )}
            <div className="relative aspect-square flex-1 overflow-hidden rounded-lg bg-secondary/70">
              <img
                src={gallery[activeImage]}
                alt={product.title}
                className="h-full w-full object-contain p-8 mix-blend-multiply dark:mix-blend-normal md:p-14"
              />
              {off > 0 && (
                <span className="absolute left-4 top-4 rounded-sm bg-brand px-2 py-1 text-xs font-bold text-brand-foreground">
                  Save {off}%
                </span>
              )}
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            {brand && (
              <Link to={`/brand/${brand._id}`} className="eyebrow hover:text-foreground">
                {brand.name}
              </Link>
            )}
            <h1 className="mt-3 font-display text-3xl font-normal leading-tight tracking-tight md:text-4xl">{product.title}</h1>

            {product.ratingsQuantity > 0 && (
              <a href="#reviews" className="mt-4 inline-flex items-center gap-2 text-sm">
                <Stars value={product.ratingsAverage} />
                <span className="font-medium">{product.ratingsAverage.toFixed(1)}</span>
                <span className="text-muted-foreground underline-offset-4 hover:underline">
                  {product.ratingsQuantity} {product.ratingsQuantity === 1 ? "review" : "reviews"}
                </span>
              </a>
            )}

            <div className="price mt-6 flex items-baseline gap-3">
              <span className={cn("text-3xl font-semibold", off > 0 && "text-brand")}>{formatPrice(effectivePrice(product))}</span>
              {off > 0 && <span className="text-lg text-muted-foreground line-through">{formatPrice(product.price)}</span>}
            </div>

            {colors.length > 0 && (
              <div className="mt-8">
                <p className="text-sm font-semibold">Colour</p>
                <div className="mt-3 flex gap-2.5">
                  {colors.map((c, i) => (
                    <button
                      key={c}
                      onClick={() => setColorIndex(i)}
                      aria-label={`Colour ${i + 1}`}
                      aria-pressed={i === colorIndex}
                      className={cn(
                        "h-9 w-9 rounded-full p-0.5 ring-offset-background transition",
                        i === colorIndex ? "ring-2 ring-foreground ring-offset-2" : "ring-1 ring-border hover:ring-foreground/40"
                      )}
                    >
                      <span className="block h-full w-full rounded-full border border-black/10" style={{ backgroundColor: c }} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className={cn("mt-8 flex items-center gap-2 text-sm", !inStock && "text-destructive")}>
              <span className={cn("h-2 w-2 rounded-full", inStock ? (lowStock ? "bg-warning" : "bg-success") : "bg-destructive")} />
              {inStock ? (lowStock ? `Only ${product.quantity} left in stock` : "In stock, ready to ship") : "Out of stock"}
            </p>

            <div className="mt-4 flex gap-3">
              {cart.visible ? (
                <Button
                  size="lg"
                  className="flex-1"
                  disabled={!inStock || cart.isLoading}
                  onClick={() => cart.add(product._id, colors[colorIndex])}
                >
                  {cart.isLoading ? "Adding…" : inStock ? "Add to bag" : "Sold out"}
                </Button>
              ) : (
                <p className="rounded-md bg-secondary px-4 py-3 text-sm text-muted-foreground">You're signed in as an admin. Switch to a customer account to shop.</p>
              )}
              {wishlist.visible && (
                <Button
                  size="lg"
                  variant="outline"
                  className="px-4"
                  onClick={wishlist.toggle}
                  disabled={wishlist.busy}
                  aria-label={wishlist.saved ? "Remove from wishlist" : "Save to wishlist"}
                >
                  <Heart className={cn(wishlist.saved && "fill-brand text-brand")} />
                </Button>
              )}
            </div>

            <ul className="mt-8 space-y-3 border-t pt-6">
              {perks.map((p) => (
                <li key={p.text} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <p.icon className="h-4 w-4 text-foreground" strokeWidth={1.75} />
                  {p.text}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t pt-6">
              <h2 className="text-sm font-semibold">Details</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{product.description}</p>
              <dl className="mt-5 grid grid-cols-2 gap-y-2 text-sm">
                {category && (
                  <>
                    <dt className="text-muted-foreground">Category</dt>
                    <dd>{category.name}</dd>
                  </>
                )}
                {brand && (
                  <>
                    <dt className="text-muted-foreground">Brand</dt>
                    <dd>{brand.name}</dd>
                  </>
                )}
                <dt className="text-muted-foreground">Sold</dt>
                <dd>{product.sold} units</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <CustomerReviews productId={product._id} average={product.ratingsAverage} />

      {(loadingRelated || relatedItems.length > 0) && (
        <ProductsCollectionItem
          eyebrow="More to explore"
          title={category ? `More in ${category.name}` : "You may also like"}
          products={relatedItems}
          isLoading={loadingRelated}
          link={`/category/${product.category}`}
        />
      )}
    </>
  );
};

export default ProductPageInfo;
