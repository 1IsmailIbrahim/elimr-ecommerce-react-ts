import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PackageSearch, SlidersHorizontal, X } from "lucide-react";
import { useGetProductListQuery } from "@/app/services/productsApiSlice";
import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";
import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { CustomPagination } from "@/components/utils/CustomPagination";
import EmptyState from "@/components/utils/EmptyState";
import PageHeader from "@/components/utils/PageHeader";
import ProductGrid from "./ProductGrid";
import ProductsFilter from "./ProductsFilter";
import { FilterState, PRICE_RANGES } from "@/lib/catalog";

const SORTS = [
  { value: "-createdAt", label: "Newest" },
  { value: "-sold", label: "Best selling" },
  { value: "price", label: "Price: low to high" },
  { value: "-price", label: "Price: high to low" },
  { value: "-ratingsAverage", label: "Top rated" },
];

const PAGE_SIZE = 12;

interface CatalogProps {
  title: string;
  description?: string;
  crumbs: { label: string; to?: string }[];
  categoryId?: string;
  brandId?: string;
}

const list = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);

const Catalog = ({ title, description, crumbs, categoryId, brandId }: CatalogProps) => {
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filters: FilterState = {
    category: list(params.get("category")),
    brand: list(params.get("brand")),
    price: params.get("price") ?? "",
  };
  const sort = params.get("sort") ?? "-createdAt";
  const keyword = params.get("q") ?? "";
  const page = Number(params.get("page")) || 1;
  const range = PRICE_RANGES.find((r) => r.id === filters.price);

  const { data, isFetching, isLoading, isError } = useGetProductListQuery({
    limit: PAGE_SIZE,
    page,
    sort,
    keyword: keyword || undefined,
    category: categoryId ? [categoryId] : filters.category,
    brand: brandId ? [brandId] : filters.brand,
    priceFrom: range?.min || undefined,
    priceTo: range?.max || undefined,
  });

  const { data: categories } = useGetCategoryListQuery({ limit: 100, page: 1 });
  const { data: brands } = useGetBrandListQuery({ limit: 200, page: 1 });

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    if (!("page" in patch)) next.delete("page");
    setParams(next, { replace: true });
  };

  const setFilters = (f: FilterState) =>
    update({ category: f.category.join(","), brand: f.brand.join(","), price: f.price });

  const chips = useMemo(() => {
    const out: { label: string; remove: () => void }[] = [];
    if (keyword) out.push({ label: `“${keyword}”`, remove: () => update({ q: null }) });
    filters.category.forEach((id) => {
      const c = categories?.data.find((x) => x._id === id);
      if (c) out.push({ label: c.name, remove: () => setFilters({ ...filters, category: filters.category.filter((x) => x !== id) }) });
    });
    filters.brand.forEach((id) => {
      const b = brands?.data.find((x) => x._id === id);
      if (b) out.push({ label: b.name, remove: () => setFilters({ ...filters, brand: filters.brand.filter((x) => x !== id) }) });
    });
    if (range) out.push({ label: range.label, remove: () => setFilters({ ...filters, price: "" }) });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, categories, brands]);

  const total = data?.results ?? 0;
  const products = data?.data ?? [];
  const filterPanel = (
    <ProductsFilter value={filters} onChange={setFilters} hideCategory={!!categoryId} hideBrand={!!brandId} />
  );

  return (
    <>
      <PageHeader title={title} description={description} crumbs={crumbs} />

      <div className="container">
        <div className="sticky top-16 z-20 -mx-5 mb-8 flex items-center gap-3 border-y bg-background/95 px-5 py-3 backdrop-blur sm:mx-0 sm:rounded-md sm:border sm:px-4">
          <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setFiltersOpen(true)}>
            <SlidersHorizontal /> Filters
            {chips.length > 0 && <span className="ml-0.5 rounded-sm bg-primary px-1.5 text-[11px] text-primary-foreground">{chips.length}</span>}
          </Button>
          <p className="hidden text-sm text-muted-foreground sm:block">
            {isLoading ? "Loading…" : `${total} ${total === 1 ? "product" : "products"}`}
          </p>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden text-sm text-muted-foreground sm:inline">Sort by</span>
            <Select value={sort} onValueChange={(v) => update({ sort: v })}>
              <SelectTrigger className="h-9 w-[170px] text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="end">
                {SORTS.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[220px_1fr] xl:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">{filterPanel}</aside>

          <div className="min-w-0">
            {chips.length > 0 && (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                {chips.map((c) => (
                  <button
                    key={c.label}
                    onClick={c.remove}
                    className="inline-flex items-center gap-1.5 rounded-full border bg-card py-1 pl-3 pr-2 text-xs font-medium hover:border-foreground/40"
                  >
                    {c.label} <X className="h-3.5 w-3.5" />
                  </button>
                ))}
                <button
                  onClick={() => update({ q: null, category: null, brand: null, price: null })}
                  className="ml-1 text-xs font-semibold underline-offset-4 hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}

            {isError ? (
              <EmptyState icon={PackageSearch} title="Couldn't load products" text="Please refresh the page and try again." />
            ) : (
              <div className={isFetching && !isLoading ? "opacity-60 transition-opacity" : "transition-opacity"}>
                <ProductGrid
                  products={products}
                  isLoading={isLoading}
                  skeletons={9}
                  className="lg:grid-cols-3"
                  empty={
                    <EmptyState
                      icon={PackageSearch}
                      title="No products match"
                      text="Try removing a filter or searching for something else."
                      action={
                        <Button asChild variant="outline">
                          <Link to="/products">See all products</Link>
                        </Button>
                      }
                    />
                  }
                />
              </div>
            )}

            <div className="mt-14">
              <CustomPagination
                currentPage={page}
                totalPages={data?.paginationResult.numberOfPages ?? 1}
                onPageChange={(p) => {
                  update({ page: String(p) });
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
        <SheetContent side="left" className="gap-0 p-0">
          <div className="flex h-16 items-center border-b px-5">
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription className="sr-only">Narrow down the products</SheetDescription>
          </div>
          <div className="flex-1 overflow-y-auto p-5">{filterPanel}</div>
          <div className="border-t p-4">
            <Button className="w-full" onClick={() => setFiltersOpen(false)}>
              Show {total} {total === 1 ? "result" : "results"}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default Catalog;
