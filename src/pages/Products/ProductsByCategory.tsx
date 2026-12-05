import { useParams } from "react-router-dom";
import { useGetCategoryQuery } from "@/app/services/categoriesApiSlice";
import Catalog from "@/components/Products/Catalog";

const ProductsByCategory = () => {
  const { id = "" } = useParams<{ id: string }>();
  const { data } = useGetCategoryQuery({ id });
  const name = data?.name ?? (data as unknown as { data?: { name: string } })?.data?.name ?? "Category";

  return (
    <Catalog
      key={id}
      title={name}
      categoryId={id}
      crumbs={[{ label: "Categories", to: "/categories" }, { label: name }]}
    />
  );
};

export default ProductsByCategory;
