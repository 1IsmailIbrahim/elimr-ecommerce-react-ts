import { Checkbox } from "@/components/ui/checkbox";
import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";
import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import { cn } from "@/lib/utils";
import { FilterState, PRICE_RANGES } from "@/lib/catalog";

interface ProductsFilterProps {
  value: FilterState;
  onChange: (next: FilterState) => void;
  hideCategory?: boolean;
  hideBrand?: boolean;
}

const Group = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="border-b py-6 first:pt-0 last:border-0">
    <h3 className="mb-4 text-sm font-semibold">{title}</h3>
    {children}
  </div>
);

const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

const ProductsFilter = ({ value, onChange, hideCategory, hideBrand }: ProductsFilterProps) => {
  const { data: categories } = useGetCategoryListQuery({ limit: 100, page: 1 });
  const { data: brands } = useGetBrandListQuery({ limit: 200, page: 1 });
  const sortedBrands = [...(brands?.data ?? [])].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div>
      {!hideCategory && (
        <Group title="Category">
          <div className="grid gap-3">
            {categories?.data.map((c) => (
              <label key={c._id} className="flex cursor-pointer items-center gap-3 text-sm">
                <Checkbox
                  checked={value.category.includes(c._id)}
                  onCheckedChange={() => onChange({ ...value, category: toggle(value.category, c._id) })}
                />
                {c.name}
              </label>
            ))}
          </div>
        </Group>
      )}

      <Group title="Price">
        <div className="grid gap-3" role="radiogroup" aria-label="Price">
          {PRICE_RANGES.map((r) => {
            const active = value.price === r.id;
            return (
              <button
                key={r.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onChange({ ...value, price: active ? "" : r.id })}
                className="group flex items-center gap-3 text-left text-sm"
              >
                <span
                  className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-primary transition-colors",
                    active && "bg-primary"
                  )}
                >
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />}
                </span>
                <span className={cn(active ? "font-medium" : "group-hover:text-foreground/80")}>{r.label}</span>
              </button>
            );
          })}
        </div>
      </Group>

      {!hideBrand && (
        <Group title="Brand">
          <div className="grid max-h-72 gap-3 overflow-y-auto pr-2">
            {sortedBrands.map((b) => (
              <label key={b._id} className="flex cursor-pointer items-center gap-3 text-sm">
                <Checkbox
                  checked={value.brand.includes(b._id)}
                  onCheckedChange={() => onChange({ ...value, brand: toggle(value.brand, b._id) })}
                />
                {b.name}
              </label>
            ))}
          </div>
        </Group>
      )}
    </div>
  );
};

export default ProductsFilter;
