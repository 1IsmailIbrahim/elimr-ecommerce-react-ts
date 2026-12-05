import { Link } from "react-router-dom";
import { ArrowRight, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import HeroSection from "@/components/utils/HeroSection";
import HomeCategories from "@/components/Category/HomeCategory";
import ProductsCollectionItem from "@/components/Products/ProductsCollectionItem";
import BrandsFeatured from "@/components/Brand/BrandsFeatured";
import { useGetProductListQuery } from "@/app/services/productsApiSlice";
import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import showroom from "@/images/showroom.webp";
import workspace from "@/images/workspace.webp";

const services = [
  { icon: Truck, title: "Free delivery", text: "On every order, tracked to your door." },
  { icon: RotateCcw, title: "30-day returns", text: "Changed your mind? Send it back, no questions asked." },
  { icon: ShieldCheck, title: "Secure checkout", text: "Pay by card or cash on delivery." },
];

const HomePage = () => {
  const { data: bestSellers, isLoading: loadingBest } = useGetProductListQuery({ limit: 4, page: 1, sort: "-sold" });
  const { data: newArrivals, isLoading: loadingNew } = useGetProductListQuery({ limit: 8, page: 1, sort: "-createdAt" });
  const { data: categories } = useGetCategoryListQuery({ limit: 50, page: 1 });
  const categoryLink = (name: string) => {
    const c = categories?.data.find((x) => x.name === name);
    return c ? `/category/${c._id}` : "/categories";
  };

  const campaigns = [
    {
      image: showroom,
      eyebrow: "Home",
      title: "Pieces that make a room",
      text: "Sofas, beds and lighting with honest materials.",
      to: categoryLink("Furniture"),
    },
    {
      image: workspace,
      eyebrow: "Work",
      title: "A quieter desk setup",
      text: "Thin, fast laptops and the accessories around them.",
      to: categoryLink("Laptops"),
    },
  ];

  return (
    <>
      <HeroSection />
      <HomeCategories />
      <ProductsCollectionItem
        eyebrow="Most loved"
        title="Best sellers"
        products={bestSellers?.data ?? []}
        isLoading={loadingBest}
        link="/products?sort=-sold"
      />

      <section className="container py-12 md:py-16">
        <div className="grid gap-5 md:grid-cols-2">
          {campaigns.map((c) => (
            <Link key={c.title} to={c.to} className="group relative isolate overflow-hidden rounded-lg">
              <img
                src={c.image}
                alt=""
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] md:aspect-[5/4]"
              />
              <div className="absolute inset-0 -z-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">{c.eyebrow}</p>
                <h3 className="mt-2 font-display text-3xl font-normal md:text-4xl">{c.title}</h3>
                <p className="mt-2 max-w-sm text-sm text-white/80">{c.text}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
                  Shop now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ProductsCollectionItem
        eyebrow="Just in"
        title="New arrivals"
        products={newArrivals?.data ?? []}
        isLoading={loadingNew}
        link="/products?sort=-createdAt"
      />

      <BrandsFeatured />

      <section className="container pt-16 md:pt-20">
        <div className="grid gap-8 sm:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="flex gap-4">
              <s.icon className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-semibold">{s.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default HomePage;
