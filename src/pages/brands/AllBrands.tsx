import { Link } from "react-router-dom";
import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";
import { useGetProductListQuery } from "@/app/services/productsApiSlice";
import { Skeleton } from "@/components/ui/skeleton";
import PageHeader from "@/components/utils/PageHeader";

const AllBrands = () => {
  const { data, isLoading, isError } = useGetBrandListQuery({ limit: 200, page: 1 });
  const { data: products } = useGetProductListQuery({ limit: 500, page: 1 });

  const counts = new Map<string, number>();
  products?.data.forEach((p) => counts.set(p.brand, (counts.get(p.brand) ?? 0) + 1));

  const groups = new Map<string, typeof brands>();
  const brands = [...(data?.data ?? [])].sort((a, b) => a.name.localeCompare(b.name));
  for (const b of brands) {
    const letter = /[a-z]/i.test(b.name[0]) ? b.name[0].toUpperCase() : "#";
    groups.set(letter, [...(groups.get(letter) ?? []), b]);
  }

  return (
    <>
      <PageHeader
        title="Brands"
        description={`${brands.length || "All"} makers we stock, from independent studios to the houses you already know.`}
        crumbs={[{ label: "Brands" }]}
      />
      <div className="container">
        {isError ? (
          <p className="text-sm text-muted-foreground">We couldn't load brands right now.</p>
        ) : isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 12 }, (_, i) => (
              <Skeleton key={i} className="h-6 w-2/3" />
            ))}
          </div>
        ) : (
          <div className="divide-y border-y">
            {[...groups.entries()].map(([letter, list]) => (
              <div key={letter} className="grid gap-4 py-6 sm:grid-cols-[80px_1fr]">
                <p className="font-display text-3xl text-muted-foreground">{letter}</p>
                <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((b) => (
                    <li key={b._id}>
                      <Link to={`/brand/${b._id}`} className="group flex items-baseline justify-between gap-3 text-[15px]">
                        <span className="font-medium group-hover:underline group-hover:underline-offset-4">{b.name}</span>
                        {counts.get(b._id) ? (
                          <span className="text-xs text-muted-foreground">
                            {counts.get(b._id)} {counts.get(b._id) === 1 ? "item" : "items"}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default AllBrands;
