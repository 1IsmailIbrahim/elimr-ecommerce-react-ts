import { Link } from "react-router-dom";
import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";

const featured = ["Apple", "Rolex", "Chanel", "Dior", "Knoll", "Samsung", "Longines", "Prada", "Nike", "Gucci"];

const BrandsFeatured = () => {
  const { data } = useGetBrandListQuery({ limit: 100, page: 1 });
  const brands = (data?.data ?? []).filter((b) => featured.includes(b.name)).sort((a, b) => featured.indexOf(a.name) - featured.indexOf(b.name));

  if (!brands.length) return null;

  return (
    <section className="border-y bg-card">
      <div className="container py-12 md:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-12">
          <div className="shrink-0">
            <p className="eyebrow">Brands we carry</p>
            <Link to="/brands" className="mt-2 inline-block text-sm font-semibold underline-offset-4 hover:underline">
              See all brands
            </Link>
          </div>
          <ul className="grid flex-1 grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-5">
            {brands.map((b) => (
              <li key={b._id}>
                <Link
                  to={`/brand/${b._id}`}
                  className="font-display text-xl text-muted-foreground transition-colors hover:text-foreground md:text-2xl"
                >
                  {b.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default BrandsFeatured;
