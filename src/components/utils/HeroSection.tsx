import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetProductListQuery } from "@/app/services/productsApiSlice";
import { effectivePrice, formatPrice } from "@/lib/format";
import heroImage from "@/images/hero-rail.webp";

export default function HeroSection() {
  const { data, isLoading } = useGetProductListQuery({ limit: 1, page: 1, sort: "-price" });
  const pick = data?.data[0];

  return (
    <section className="container pb-12 pt-10 md:pb-20 md:pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="max-w-xl">
          <p className="eyebrow">The autumn edit</p>
          <h1 className="mt-5 font-display text-[44px] font-normal leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-[68px]">
            Fewer, better things for everyday life.
          </h1>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted-foreground">
            Laptops, watches, furniture and small comforts, picked for how well they're made and how long they last.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/products">
                Shop the collection <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/categories">Browse categories</Link>
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li>Free delivery</li>
            <li aria-hidden className="hidden sm:block">·</li>
            <li>30-day returns</li>
            <li aria-hidden className="hidden sm:block">·</li>
            <li>Two-year warranty</li>
          </ul>
        </div>

        <div className="relative">
          <img
            src={heroImage}
            alt="Linen and cotton pieces hanging on a rail"
            className="aspect-[4/3] w-full rounded-lg object-cover lg:aspect-[5/4]"
          />
          <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-72 md:-left-8 md:bottom-8">
            {isLoading || !pick ? (
              <Skeleton className="h-[92px] w-full rounded-lg" />
            ) : (
              <Link
                to={`/product/${pick._id}`}
                className="group flex items-center gap-4 rounded-lg border bg-card/95 p-3 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)] backdrop-blur transition-colors hover:bg-card"
              >
                <img src={pick.imageCover} alt="" className="h-16 w-16 shrink-0 rounded-md bg-secondary object-contain p-1.5" />
                <div className="min-w-0">
                  <p className="eyebrow text-[10px]">Editor's pick</p>
                  <p className="mt-1 truncate text-sm font-semibold group-hover:underline">{pick.title}</p>
                  <p className="price text-sm text-muted-foreground">{formatPrice(effectivePrice(pick))}</p>
                </div>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
