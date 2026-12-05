import { useCreateBrandMutation, useDeleteBrandMutation, useGetBrandListQuery, useUpdateBrandMutation } from "@/app/services/brandsApiSlice";
import { useGetProductListQuery } from "@/app/services/productsApiSlice";
import TaxonomyManager from "@/components/admin/TaxonomyManager";

const DashboardBrands = () => {
  const { data, isLoading } = useGetBrandListQuery({ limit: 200, page: 1 });
  const { data: products } = useGetProductListQuery({ limit: 500, page: 1 });
  const [create, { isLoading: c }] = useCreateBrandMutation();
  const [update, { isLoading: u }] = useUpdateBrandMutation();
  const [remove] = useDeleteBrandMutation();

  const counts = new Map<string, number>();
  products?.data.forEach((p) => counts.set(p.brand, (counts.get(p.brand) ?? 0) + 1));

  return (
    <TaxonomyManager
      title="Brands"
      singular="Brand"
      description="The makers behind the catalog."
      items={data?.data ?? []}
      counts={counts}
      isLoading={isLoading}
      busy={c || u}
      onCreate={(fd) => create(fd).unwrap()}
      onUpdate={(id, fd) => update({ id, body: fd }).unwrap()}
      onDelete={(id) => remove({ id }).unwrap()}
    />
  );
};

export default DashboardBrands;
