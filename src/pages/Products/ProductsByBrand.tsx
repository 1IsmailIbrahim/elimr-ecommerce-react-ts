import { useParams } from "react-router-dom";
import { useGetBrandQuery } from "@/app/services/brandsApiSlice";
import Catalog from "@/components/Products/Catalog";

const ProductsByBrand = () => {
  const { id = "" } = useParams<{ id: string }>();
  const { data } = useGetBrandQuery({ id });
  const name = data?.name ?? (data as unknown as { data?: { name: string } })?.data?.name ?? "Brand";

  return (
    <Catalog
      key={id}
      title={name}
      description={`Everything we stock from ${name}.`}
      brandId={id}
      crumbs={[{ label: "Brands", to: "/brands" }, { label: name }]}
    />
  );
};

export default ProductsByBrand;
