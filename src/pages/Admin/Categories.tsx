import {
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
  useGetCategoryListQuery,
  useUpdateCategoryMutation,
} from "@/app/services/categoriesApiSlice";
import { useGetProductListQuery } from "@/app/services/productsApiSlice";
import TaxonomyManager from "@/components/admin/TaxonomyManager";

const DashboardCategories = () => {
  const { data, isLoading } = useGetCategoryListQuery({ limit: 200, page: 1 });
  const { data: products } = useGetProductListQuery({ limit: 500, page: 1 });
  const [create, { isLoading: c }] = useCreateCategoryMutation();
  const [update, { isLoading: u }] = useUpdateCategoryMutation();
  const [remove] = useDeleteCategoryMutation();

  const counts = new Map<string, number>();
  products?.data.forEach((p) => counts.set(p.category, (counts.get(p.category) ?? 0) + 1));

  return (
    <TaxonomyManager
      title="Categories"
      singular="Category"
      description="How products are grouped in the store."
      items={data?.data ?? []}
      counts={counts}
      isLoading={isLoading}
      busy={c || u}
      onCreate={(fd) => create(fd).unwrap()}
      onUpdate={(id, fd) => update({ id, body: fd }).unwrap()}
      onDelete={(id) => remove(id).unwrap()}
    />
  );
};

export default DashboardCategories;
